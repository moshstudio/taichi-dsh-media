// dsh/index.ts
import Schema from "@deepseek-ai/schemastery";

// src/server/catalog.ts
import { createRuleManager } from "@any-reader/core";

// src/server/import-rule.ts
import { randomUUID } from "node:crypto";
import { createRule, decodeRule, isEsoStr } from "@any-reader/rule-utils";
var MEDIA_KINDS = ["manga", "novel", "video", "audio"];
var ImportError = class extends Error {
  status;
  code;
  constructor(message, status = 400, code = "") {
    super(message);
    this.name = "ImportError";
    this.status = status;
    this.code = code;
  }
};
var KIND_CONTENT_TYPE = {
  manga: 0,
  novel: 1,
  video: 2,
  audio: 3
};
function isMediaKind(value) {
  return typeof value === "string" && MEDIA_KINDS.includes(value);
}
function contentTypeForKind(kind) {
  return KIND_CONTENT_TYPE[kind];
}
function planImport(text, options) {
  const { rules, rejected: parseRejected } = parseRuleText(text);
  if (rules.length === 0 && parseRejected.length === 0) {
    throw new ImportError("\u6CA1\u6709\u8BC6\u522B\u5230\u89C4\u5219\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002", 400, "NO_RULE");
  }
  const rejected = [...parseRejected];
  const preview = [];
  const ready = [];
  let needsKind = false;
  let needsConfirm = false;
  const chosen = options.kind ?? null;
  const confirmed = options.confirmed === true;
  const existingIds = options.existingIds;
  if (rules.length === 0) {
    return { needsConfirm: false, needsKind: false, rejected, preview, ready };
  }
  for (const raw of rules) {
    const name2 = stringField(raw.name) || "\u672A\u547D\u540D\u6E90";
    const host = stringField(raw.host);
    const author = stringField(raw.author);
    const flags = ruleFlags(raw);
    const contentType = readContentType(raw.contentType);
    const mapped = contentType === null ? null : kindForContentType(contentType);
    if (mapped === "unsupported") {
      rejected.push({
        name: name2,
        reason: `\u5185\u5BB9\u7C7B\u578B ${contentType} \u7B2C\u4E00\u7248\u4E0D\u652F\u6301\u3002`,
        code: "UNSUPPORTED_TYPE"
      });
      continue;
    }
    const rawId = stringField(raw.id);
    const safeId = isSafeRuleId(rawId);
    const kind = mapped ?? chosen;
    const item = {
      name: name2,
      kind,
      host,
      author,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired,
      replacing: safeId && (existingIds?.has(rawId) ?? false),
      willAdd: !safeId
    };
    if (kind === null) {
      needsKind = true;
      preview.push(item);
      continue;
    }
    if (flags.hasScript && !confirmed) {
      needsConfirm = true;
      preview.push(item);
      continue;
    }
    const id = safeId ? rawId : randomUUID();
    const storedType = mapped === null ? KIND_CONTENT_TYPE[kind] : contentType;
    try {
      const rule = createRule({ ...raw, id, contentType: storedType ?? KIND_CONTENT_TYPE[kind] });
      preview.push(item);
      ready.push({
        id,
        kind,
        hasScript: flags.hasScript,
        browserRequired: flags.browserRequired,
        rule
      });
    } catch (error) {
      rejected.push({
        name: name2,
        reason: error instanceof Error && error.message ? error.message : "\u65E0\u6CD5\u4FDD\u5B58\u8FD9\u6761\u89C4\u5219\u3002",
        code: "RULE_BUILD"
      });
    }
  }
  return { needsConfirm, needsKind, rejected, preview, ready };
}
function parseRuleText(text) {
  const trimmed = stripBom(text).trim();
  if (!trimmed) throw new ImportError("\u8BF7\u5148\u7C98\u8D34\u89C4\u5219\u3002", 400, "EMPTY_PASTE");
  if (isEsoStr(trimmed)) return { rules: [decodeOne(trimmed)], rejected: [] };
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
    const lines = trimmed.split(/\s+/).filter((part) => isEsoStr(part));
    if (lines.length > 0) return { rules: lines.map(decodeOne), rejected: [] };
    throw new ImportError("\u5BFC\u5165\u683C\u5F0F\u4E0D\u652F\u6301\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002", 400, "BAD_FORMAT");
  }
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new ImportError("JSON \u65E0\u6CD5\u89E3\u6790\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002", 400, "BAD_JSON");
  }
  const items = Array.isArray(parsed) ? parsed : [parsed];
  const rules = [];
  const rejected = [];
  const soft = Array.isArray(parsed);
  for (const [index, item] of items.entries()) {
    try {
      if (typeof item === "string" && isEsoStr(item)) {
        rules.push(decodeOne(item));
        continue;
      }
      if (isRuleRecord(item)) {
        rules.push(item);
        continue;
      }
      throw new ImportError(`\u7B2C ${index + 1} \u6761\u4E0D\u662F\u4EA6\u641C\u89C4\u5219\u3002`, 400, "NOT_RULE");
    } catch (error) {
      const reason = error instanceof ImportError ? error.message : `\u7B2C ${index + 1} \u6761\u4E0D\u662F\u4EA6\u641C\u89C4\u5219\u3002`;
      const code = error instanceof ImportError && error.code ? error.code : "NOT_RULE";
      if (!soft) throw error instanceof ImportError ? error : new ImportError(reason, 400, code);
      rejected.push({ name: `\u7B2C ${index + 1} \u6761`, reason, code });
    }
  }
  return { rules, rejected };
}
function decodeOne(text) {
  try {
    const decoded = decodeRule(text);
    if (isRuleRecord(decoded)) return decoded;
  } catch {
  }
  throw new ImportError("eso:// \u89C4\u5219\u65E0\u6CD5\u89E3\u7801\u3002", 400, "ESO_DECODE");
}
function stripBom(text) {
  return text.charCodeAt(0) === 65279 ? text.slice(1) : text;
}
function isSafeRuleId(id) {
  return /^[\w.-]{1,200}$/.test(id);
}
function isRuleRecord(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value;
  return ["host", "name", "searchUrl", "discoverUrl", "contentItems", "contentType", "id"].some((key) => key in record);
}
function readContentType(value) {
  if (typeof value === "number" && Number.isInteger(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isInteger(Number(value))) return Number(value);
  return null;
}
function kindForContentType(contentType) {
  if (contentType === 0) return "manga";
  if (contentType === 1 || contentType === 5) return "novel";
  if (contentType === 2) return "video";
  if (contentType === 3) return "audio";
  return "unsupported";
}
function ruleFlags(rule) {
  let hasScript = stringField(rule.loadJs).trim().length > 0;
  let browserRequired = false;
  visitStrings(rule, (value) => {
    if (value.includes("@js:")) hasScript = true;
    if (value.includes("@web:")) browserRequired = true;
  });
  return { hasScript, browserRequired };
}
function visitStrings(value, visit) {
  if (typeof value === "string") {
    visit(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) visitStrings(item, visit);
    return;
  }
  if (value && typeof value === "object") {
    for (const item of Object.values(value)) visitStrings(item, visit);
  }
}
function stringField(value) {
  return typeof value === "string" ? value : "";
}

// src/server/media.ts
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

// src/server/sources.ts
import { mkdir as mkdir2, readFile as readFile2, unlink, writeFile as writeFile2 } from "node:fs/promises";
import { join as join2, relative, resolve } from "node:path";

// src/server/library.ts
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
var FILE = "library.json";
var HISTORY_LIMIT = 100;
async function readLibrary(root) {
  await mkdir(root, { recursive: true });
  try {
    const raw = await readFile(join(root, FILE), "utf8");
    const parsed = JSON.parse(raw);
    return {
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites.filter(isEntry) : [],
      history: Array.isArray(parsed.history) ? parsed.history.filter(isEntry) : []
    };
  } catch (error) {
    if (error.code === "ENOENT") return { favorites: [], history: [] };
    throw error;
  }
}
async function dropSourceEntries(root, sourceId) {
  const library = await readLibrary(root);
  library.favorites = library.favorites.filter((item) => item.sourceId !== sourceId);
  library.history = library.history.filter((item) => item.sourceId !== sourceId);
  await writeFile(join(root, FILE), `${JSON.stringify(library, null, 2)}
`, "utf8");
  return library;
}
async function updateLibrary(root, action, payload) {
  const library = await readLibrary(root);
  if (action === "clear-history") {
    library.history = [];
  } else if (action === "remove-history" || action === "unfavorite") {
    const key = entryKey(requireKey(payload));
    if (action === "remove-history") library.history = library.history.filter((item) => entryKey(item) !== key);
    else library.favorites = library.favorites.filter((item) => entryKey(item) !== key);
  } else if (action === "favorite" || action === "open" || action === "visit") {
    const incoming = normalizeEntry(payload);
    const key = entryKey(incoming);
    const previous = [...library.favorites, ...library.history].find((item) => entryKey(item) === key);
    const entry = action === "open" || incoming.progressUrl ? incoming : {
      ...incoming,
      progressName: previous?.progressName || "",
      progressUrl: previous?.progressUrl || ""
    };
    if (action === "favorite") library.favorites = upsert(library.favorites, entry);
    if (action === "open") {
      library.favorites = library.favorites.map((item) => entryKey(item) === key ? { ...item, ...incoming } : item);
    }
    library.history = upsert(library.history, entry).slice(0, HISTORY_LIMIT);
  } else {
    throw new ImportError("\u65E0\u6CD5\u66F4\u65B0\u4E66\u67B6\u3002");
  }
  await writeFile(join(root, FILE), `${JSON.stringify(library, null, 2)}
`, "utf8");
  return library;
}
function upsert(list, entry) {
  const key = entryKey(entry);
  return [entry, ...list.filter((item) => entryKey(item) !== key)];
}
function requireKey(payload) {
  const record = asRecord(payload);
  const sourceId = stringField2(record.sourceId);
  const url = stringField2(record.url);
  if (!sourceId || !url) throw new ImportError("\u8BF7\u6307\u5B9A\u6761\u76EE\u3002");
  return { sourceId, url };
}
function normalizeEntry(payload) {
  const record = asRecord(payload);
  const sourceId = stringField2(record.sourceId);
  const url = stringField2(record.url);
  const name2 = stringField2(record.name);
  if (!sourceId || !url || !name2) throw new ImportError("\u6536\u85CF\u6761\u76EE\u4E0D\u5B8C\u6574\u3002");
  if (!isMediaKind(record.kind)) throw new ImportError("\u6536\u85CF\u6761\u76EE\u7C7B\u578B\u4E0D\u6B63\u786E\u3002");
  return {
    sourceId,
    sourceName: stringField2(record.sourceName),
    kind: record.kind,
    url,
    name: name2,
    author: stringField2(record.author),
    cover: stringField2(record.cover),
    host: stringField2(record.host),
    progressName: stringField2(record.progressName),
    progressUrl: stringField2(record.progressUrl),
    openedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function asRecord(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new ImportError("\u4E66\u67B6\u6570\u636E\u4E0D\u6B63\u786E\u3002");
  return payload;
}
function stringField2(value) {
  return typeof value === "string" ? value.trim() : "";
}
function entryKey(entry) {
  return `${entry.sourceId}
${entry.url}`;
}
function isEntry(value) {
  if (!value || typeof value !== "object") return false;
  const entry = value;
  return typeof entry.sourceId === "string" && typeof entry.url === "string" && typeof entry.name === "string" && isMediaKind(entry.kind);
}

// src/server/sources.ts
var SOURCES_FILE = "sources.json";
async function listSources(root) {
  await ensureDataRoot(root);
  try {
    const raw = await readFile2(join2(root, SOURCES_FILE), "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSummary);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}
var RULE_TEXT_LIMIT = 8e6;
async function resolveImportText(text) {
  const trimmed = text.trim();
  if (!/^https?:\/\/\S+$/i.test(trimmed)) return text;
  let target;
  try {
    target = new URL(trimmed);
  } catch {
    throw new ImportError("\u94FE\u63A5\u65E0\u6548\u3002", 400, "URL_INVALID");
  }
  if (target.protocol !== "http:" && target.protocol !== "https:") {
    throw new ImportError("\u53EA\u652F\u6301 http \u6216 https \u94FE\u63A5\u3002", 400, "URL_PROTOCOL");
  }
  let response;
  try {
    response = await fetch(target, {
      redirect: "follow",
      headers: { "user-agent": "taichi-dsh-media" },
      signal: AbortSignal.timeout(2e4)
    });
  } catch {
    throw new ImportError("\u65E0\u6CD5\u4E0B\u8F7D\u89C4\u5219\u3002", 400, "URL_DOWNLOAD");
  }
  if (!response.ok) throw new ImportError(`\u65E0\u6CD5\u4E0B\u8F7D\u89C4\u5219\uFF08${response.status}\uFF09\u3002`, 400, "URL_HTTP");
  const body = await readLimitedText(response);
  if (!body.trim()) throw new ImportError("\u94FE\u63A5\u91CC\u6CA1\u6709\u89C4\u5219\u5185\u5BB9\u3002", 400, "URL_EMPTY");
  return body;
}
async function importSources(root, text, options) {
  const existing = await listSources(root);
  const existingIds = new Set(existing.map((source) => source.id));
  const plan = planImport(await resolveImportText(text), { ...options, existingIds });
  if (plan.ready.length === 0) {
    return { ...plan, saved: [], updated: 0, sources: existing };
  }
  const enabledById = new Map(existing.map((source) => [source.id, source.enabled]));
  const saved = [];
  for (const prepared of dedupeReady(plan.ready)) {
    const previous = enabledById.get(prepared.id);
    const enabled = previous ?? !prepared.browserRequired;
    const summary = summaryFrom(prepared, enabled);
    await writeRule(root, prepared.id, prepared.rule);
    saved.push(summary);
  }
  const savedIds = new Set(saved.map((source) => source.id));
  const sources = [
    ...existing.filter((source) => !savedIds.has(source.id)),
    ...saved
  ];
  await saveSources(root, sources);
  const updated = saved.filter((source) => existingIds.has(source.id)).length;
  return { ...plan, ready: dedupeReady(plan.ready), saved, updated, sources };
}
async function readStoredRule(root, id) {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  const sources = await listSources(root);
  const summary = sources.find((source) => source.id === id);
  if (!summary) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  try {
    const raw = await readFile2(join2(root, "rules", `${id}.json`), "utf8");
    const rule = JSON.parse(raw);
    if (!rule || typeof rule !== "object" || Array.isArray(rule)) throw new Error("invalid");
    return { summary, rule };
  } catch (error) {
    if (error instanceof ImportError) throw error;
    throw new ImportError("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u6761\u89C4\u5219\u3002", 500, "RULE_UNREADABLE");
  }
}
async function deleteSource(root, id) {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  const sources = await listSources(root);
  if (!sources.some((source) => source.id === id)) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  const next = sources.filter((source) => source.id !== id);
  await dropSourceEntries(root, id);
  await unlink(join2(root, "rules", `${id}.json`)).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  await saveSources(root, next);
  return next;
}
async function setSourceEnabled(root, id, enabled) {
  const sources = await listSources(root);
  const target = sources.find((source) => source.id === id);
  if (!target) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  target.enabled = enabled;
  await saveSources(root, sources);
  return sources;
}
async function batchSources(root, action, ids) {
  if (action !== "enable" && action !== "disable" && action !== "delete") {
    throw new ImportError("\u8BF7\u9009\u62E9\u542F\u7528\u3001\u505C\u7528\u6216\u5220\u9664\u3002", 400, "BAD_ACTION");
  }
  const unique = sourceIds(ids);
  if (action === "delete") {
    let latest = await listSources(root);
    for (const id of unique) {
      if (!latest.some((source) => source.id === id)) continue;
      latest = await deleteSource(root, id);
    }
    return latest;
  }
  const enabled = action === "enable";
  const sources = await listSources(root);
  const wanted = new Set(unique);
  for (const source of sources) {
    if (wanted.has(source.id)) source.enabled = enabled;
  }
  await saveSources(root, sources);
  return sources;
}
async function setSourceKind(root, id, kind) {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  const sources = await listSources(root);
  const target = sources.find((source) => source.id === id);
  if (!target) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  const stored = await readStoredRule(root, id);
  await writeRule(root, id, { ...stored.rule, contentType: contentTypeForKind(kind) });
  target.kind = kind;
  await saveSources(root, sources);
  return sources;
}
async function exportRules(root, ids) {
  const unique = sourceIds(ids);
  const rules = [];
  for (const id of unique) {
    try {
      rules.push((await readStoredRule(root, id)).rule);
    } catch (error) {
      if (error instanceof ImportError && error.status === 404) continue;
      throw error;
    }
  }
  if (rules.length === 0) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  return rules;
}
async function ensureDataRoot(root) {
  await mkdir2(join2(root, "rules"), { recursive: true });
}
async function saveSources(root, sources) {
  await ensureDataRoot(root);
  await writeFile2(join2(root, SOURCES_FILE), `${JSON.stringify(sources, null, 2)}
`, "utf8");
}
async function readLimitedText(response) {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > RULE_TEXT_LIMIT) {
    throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413, "RULE_TOO_LARGE");
  }
  if (!response.body) {
    const body = await response.text();
    if (body.length > RULE_TEXT_LIMIT) throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413, "RULE_TOO_LARGE");
    return body;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      size += value.byteLength;
      if (size > RULE_TEXT_LIMIT) throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413, "RULE_TOO_LARGE");
      chunks.push(value);
    }
  } catch (error) {
    await reader.cancel().catch(() => {
    });
    throw error;
  } finally {
    reader.releaseLock();
  }
  const merged = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(merged);
}
function sourceIds(ids) {
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== "string")) {
    throw new ImportError("\u8BF7\u6307\u5B9A\u6E90\u3002", 400, "BAD_IDS");
  }
  return [...new Set(ids.filter((id) => /^[\w.-]{1,200}$/.test(id)))];
}
async function writeRule(root, id, rule) {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new Error("\u89C4\u5219\u7F16\u53F7\u4E0D\u80FD\u4F5C\u4E3A\u6587\u4EF6\u540D\u3002");
  const directory = resolve(root, "rules");
  const file = resolve(directory, `${id}.json`);
  if (relative(directory, file) !== `${id}.json`) throw new Error("\u89C4\u5219\u7F16\u53F7\u4E0D\u80FD\u4F5C\u4E3A\u6587\u4EF6\u540D\u3002");
  await mkdir2(directory, { recursive: true });
  await writeFile2(file, `${JSON.stringify(rule, null, 2)}
`, "utf8");
}
function summaryFrom(prepared, enabled) {
  return {
    id: prepared.id,
    name: prepared.rule.name || "\u672A\u547D\u540D\u6E90",
    kind: prepared.kind,
    enabled,
    host: prepared.rule.host || "",
    author: prepared.rule.author || "",
    hasScript: prepared.hasScript,
    browserRequired: prepared.browserRequired
  };
}
function dedupeReady(rules) {
  const byId = /* @__PURE__ */ new Map();
  for (const rule of rules) byId.set(rule.id, rule);
  return [...byId.values()];
}
function isSummary(value) {
  if (!value || typeof value !== "object") return false;
  const source = value;
  return typeof source.id === "string" && typeof source.name === "string" && (source.kind === "manga" || source.kind === "novel" || source.kind === "video" || source.kind === "audio") && typeof source.enabled === "boolean";
}

// src/server/media.ts
var HOP_LIMIT = 4;
var DEFAULT_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
function mediaPath(sourceId, url) {
  return `/api/taichi-dsh-media/media?sourceId=${encodeURIComponent(sourceId)}&url=${encodeURIComponent(url)}`;
}
function exposeImage(sourceId, host, url) {
  const absolute = absoluteUrl(url, host);
  if (!/^https?:\/\//i.test(absolute)) return absolute;
  return mediaPath(sourceId, absolute);
}
async function proxyMedia(root, sourceId, target, range) {
  if (!sourceId || !target) throw new ImportError("\u7F3A\u5C11\u5A92\u4F53\u5730\u5740\u3002");
  const { summary, rule } = await readStoredRule(root, sourceId);
  if (!summary.enabled) throw new ImportError("\u8FD9\u4E2A\u6E90\u5DF2\u505C\u7528\u3002");
  const headers = headersFromRule(rule, summary.host);
  if (range) headers.range = range;
  let current = await publicUrl(target);
  for (let hop = 0; hop < HOP_LIMIT; hop += 1) {
    const response = await fetch(current, { headers, redirect: "manual" });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) throw new ImportError("\u5A92\u4F53\u5730\u5740\u8DF3\u8F6C\u65E0\u6548\u3002");
      current = await publicUrl(new URL(location, current).href);
      continue;
    }
    const outbound = new Headers();
    for (const name2 of ["content-type", "content-length", "content-range", "accept-ranges"]) {
      const value = response.headers.get(name2);
      if (value) outbound.set(name2, value);
    }
    outbound.set("cache-control", "private, max-age=300");
    return new Response(response.body, { status: response.status, headers: outbound });
  }
  throw new ImportError("\u5A92\u4F53\u5730\u5740\u8DF3\u8F6C\u8FC7\u591A\u3002");
}
function absoluteUrl(value, host) {
  if (!value) return "";
  if (/^(https?:|data:|blob:)/i.test(value)) return value;
  if (value.startsWith("//")) return `https:${value}`;
  if (!host) return value;
  try {
    return new URL(value, host.endsWith("/") ? host : `${host}/`).href;
  } catch {
    return value;
  }
}
async function publicUrl(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new ImportError("\u5A92\u4F53\u5730\u5740\u65E0\u6548\u3002");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") throw new ImportError("\u53EA\u652F\u6301 http \u6216 https \u5A92\u4F53\u3002");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (isBlockedHost(host)) throw new ImportError("\u4E0D\u80FD\u8BBF\u95EE\u8FD9\u4E2A\u5730\u5740\u3002");
  if (isIP(host)) return url;
  let records;
  try {
    records = await lookup(host, { all: true });
  } catch {
    throw new ImportError("\u65E0\u6CD5\u89E3\u6790\u5A92\u4F53\u5730\u5740\u3002");
  }
  if (records.length === 0 || records.some((record) => isBlockedHost(record.address))) {
    throw new ImportError("\u4E0D\u80FD\u8BBF\u95EE\u8FD9\u4E2A\u5730\u5740\u3002");
  }
  return url;
}
function isBlockedHost(host) {
  const name2 = host.toLowerCase();
  if (name2 === "localhost" || name2.endsWith(".localhost")) return true;
  if (name2.startsWith("::ffff:")) return isBlockedHost(name2.slice("::ffff:".length));
  const kind = isIP(name2);
  if (kind === 4) {
    const [a, b] = name2.split(".").map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (kind === 6) {
    if (name2 === "::1" || name2 === "::") return true;
    if (name2.startsWith("fe80:") || name2.startsWith("fc") || name2.startsWith("fd")) return true;
  }
  return false;
}
function headersFromRule(rule, host) {
  const headers = {};
  const raw = typeof rule.userAgent === "string" ? rule.userAgent.trim() : "";
  if (raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        for (const [key, value] of Object.entries(parsed)) {
          if (typeof value === "string" && key.trim()) headers[key] = value;
        }
      }
    } catch {
      headers["user-agent"] = raw;
    }
  } else if (raw) {
    headers["user-agent"] = raw;
  }
  if (!headerValue(headers, "user-agent")) headers["user-agent"] = DEFAULT_AGENT;
  if (!headerValue(headers, "referer") && host) headers.referer = host;
  return headers;
}
function headerValue(headers, name2) {
  const target = name2.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target && value) return value;
  }
  return "";
}

// src/server/settings.ts
import { mkdir as mkdir3, readFile as readFile3, writeFile as writeFile3 } from "node:fs/promises";
import { join as join3 } from "node:path";
var FILE2 = "settings.json";
var RATES = [0.75, 1, 1.25, 1.5, 2];
var FONTS = ["small", "medium", "large"];
var BACKGROUNDS = ["default", "soft", "dark"];
var DEFAULT_SETTINGS = {
  concurrency: 4,
  defaultSearchKind: "all",
  fontSize: "medium",
  readingBackground: "default",
  playbackRate: 1
};
async function readSettings(root) {
  await mkdir3(root, { recursive: true });
  try {
    const raw = await readFile3(join3(root, FILE2), "utf8");
    return sanitize(JSON.parse(raw));
  } catch (error) {
    if (error.code === "ENOENT") return { ...DEFAULT_SETTINGS };
    if (error instanceof SyntaxError) return { ...DEFAULT_SETTINGS };
    throw error;
  }
}
async function writeSettings(root, patch) {
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) throw new ImportError("\u8BBE\u7F6E\u683C\u5F0F\u4E0D\u6B63\u786E\u3002");
  const current = await readSettings(root);
  const next = sanitize({ ...current, ...patch });
  await writeFile3(join3(root, FILE2), `${JSON.stringify(next, null, 2)}
`, "utf8");
  return next;
}
function sanitize(value) {
  const record = value && typeof value === "object" ? value : {};
  const concurrency = Number(record.concurrency);
  const rate = Number(record.playbackRate);
  const scope = record.defaultSearchKind;
  const font = record.fontSize;
  const background = record.readingBackground;
  return {
    concurrency: Number.isInteger(concurrency) ? Math.min(8, Math.max(1, concurrency)) : DEFAULT_SETTINGS.concurrency,
    defaultSearchKind: scope === "all" || isMediaKind(scope) ? scope : DEFAULT_SETTINGS.defaultSearchKind,
    fontSize: FONTS.includes(font) ? font : DEFAULT_SETTINGS.fontSize,
    readingBackground: BACKGROUNDS.includes(background) ? background : DEFAULT_SETTINGS.readingBackground,
    playbackRate: RATES.includes(rate) ? rate : DEFAULT_SETTINGS.playbackRate
  };
}

// src/server/catalog.ts
var TIMEOUT_MS = 2e4;
var discoverSessions = /* @__PURE__ */ new Map();
async function searchCatalog(root, input) {
  const keyword = typeof input.keyword === "string" ? input.keyword.trim() : "";
  if (!keyword) throw new ImportError("\u8BF7\u8F93\u5165\u5173\u952E\u8BCD\u3002");
  if (keyword.length > 80) throw new ImportError("\u5173\u952E\u8BCD\u8FC7\u957F\u3002");
  const kind = input.kind == null || input.kind === "" || input.kind === "all" ? null : input.kind;
  if (kind !== null && !isMediaKind(kind)) throw new ImportError("\u8BF7\u9009\u62E9\u641C\u7D22\u7C7B\u578B\u3002");
  const page = clampPage(input.page);
  const settings = await readSettings(root);
  const concurrency = clampConcurrency(input.concurrency ?? settings.concurrency);
  const sources = (await listSources(root)).filter((source) => source.enabled && (kind === null || source.kind === kind));
  const groups = emptyGroups();
  const errors = [];
  let hasMore = false;
  await mapPool(sources, concurrency, async (source) => {
    if (source.browserRequired) return;
    try {
      const opened = await openManager(root, source);
      const searchable = usesPageToken(opened.rule.searchUrl);
      if (page > 1 && !searchable) return;
      const list = await withTimeout(opened.manager.search(keyword, page));
      let added = 0;
      for (const item of asList(list)) {
        const url = textOf(item.url);
        const name2 = textOf(item.name);
        if (!url || !name2) continue;
        added += 1;
        groups[source.kind].push({
          sourceId: source.id,
          sourceName: source.name,
          kind: source.kind,
          url,
          name: name2,
          author: textOf(item.author),
          cover: exposeImage(source.id, source.host, textOf(item.cover)),
          chapter: textOf(item.chapter),
          description: textOf(item.description),
          host: source.host
        });
      }
      if (searchable && added > 0) hasMore = true;
    } catch (error) {
      errors.push({ sourceId: source.id, sourceName: source.name, message: faultMessage(error) });
    }
  });
  return { groups, errors, page, hasMore };
}
async function loadDiscoverMap(root, sourceId) {
  const opened = await openReady(root, sourceId);
  const map = await withTimeout(opened.manager.discoverMap());
  const groups = asList(map).map((group) => ({
    name: textOf(group.name) || "\u5206\u7C7B",
    pairs: asList(group.pairs).map((pair) => ({
      name: textOf(pair.name) || "\u672A\u547D\u540D",
      value: textOf(pair.value)
    })).filter((pair) => pair.value)
  })).filter((group) => group.pairs.length > 0);
  return { groups };
}
async function loadDiscover(root, sourceId, value, pageValue) {
  const target = typeof value === "string" ? value.trim() : "";
  if (!target) throw new ImportError("\u8BF7\u9009\u62E9\u5206\u7C7B\u3002");
  const page = clampPage(pageValue);
  const opened = await openReady(root, sourceId);
  const canPage = usesPageToken(target) || usesPageToken(opened.rule.discoverUrl) || textOf(opened.rule.discoverNextUrl).length > 0;
  if (page > 1 && !canPage) return { items: [], page, hasMore: false };
  const key = `${root}
${opened.summary.id}
${target}`;
  const saved = page > 1 ? discoverSessions.get(key) : void 0;
  const manager = saved?.manager ?? opened.manager;
  if (page === 1) rememberDiscover(key, opened.manager);
  const list = await withTimeout(manager.discover(target, page));
  const items = [];
  for (const item of asList(list)) {
    const url = textOf(item.url);
    const name2 = textOf(item.name);
    if (!url || !name2) continue;
    items.push({
      sourceId: opened.summary.id,
      sourceName: opened.summary.name,
      kind: opened.summary.kind,
      url,
      name: name2,
      author: textOf(item.author),
      cover: exposeImage(opened.summary.id, opened.summary.host, textOf(item.cover)),
      chapter: textOf(item.chapter),
      description: textOf(item.description),
      host: opened.summary.host
    });
  }
  return { items, page, hasMore: canPage && items.length > 0 };
}
async function loadChapters(root, sourceId, url, pageValue) {
  const target = typeof url === "string" ? url.trim() : "";
  if (!target) throw new ImportError("\u7F3A\u5C11\u76EE\u5F55\u5730\u5740\u3002");
  const page = clampPage(pageValue);
  const opened = await openReady(root, sourceId);
  const canPage = usesPageToken(opened.rule.chapterUrl);
  if (page > 1 && !canPage) return { chapters: [], page, hasMore: false };
  const list = await withTimeout(opened.manager.getChapter(target, page));
  const chapters = asList(list).map((item) => ({
    url: absoluteUrl(textOf(item.url), opened.summary.host),
    name: textOf(item.name) || "\u672A\u547D\u540D",
    cover: exposeImage(opened.summary.id, opened.summary.host, textOf(item.cover)),
    time: textOf(item.time)
  })).filter((item) => item.url);
  return { chapters, page, hasMore: canPage && chapters.length > 0 };
}
async function loadContent(root, sourceId, url) {
  const target = typeof url === "string" ? url.trim() : "";
  if (!target) throw new ImportError("\u7F3A\u5C11\u5185\u5BB9\u5730\u5740\u3002");
  const opened = await openReady(root, sourceId);
  const list = await withTimeout(opened.manager.getContent(target));
  const items = [];
  for (const item of (Array.isArray(list) ? list : [list]).map(textOf).filter(Boolean)) {
    items.push(await presentContent(opened, item));
  }
  return { items, kind: opened.summary.kind };
}
async function openReady(root, sourceId) {
  if (typeof sourceId !== "string" || !sourceId) throw new ImportError("\u8BF7\u6307\u5B9A\u6E90\u3002");
  const { summary, rule } = await readStoredRule(root, sourceId);
  if (!summary.enabled) throw new ImportError("\u8FD9\u4E2A\u6E90\u5DF2\u505C\u7528\u3002");
  if (summary.browserRequired) throw new ImportError("\u5F53\u524D\u4E0D\u652F\u6301\uFF1A\u8FD9\u6761\u89C4\u5219\u9700\u8981\u6D4F\u89C8\u5668\u6E32\u67D3\u3002");
  return { summary, rule, manager: createRuleManager(rule) };
}
async function openManager(root, source) {
  const { rule } = await readStoredRule(root, source.id);
  return { summary: source, rule, manager: createRuleManager(rule) };
}
function rememberDiscover(key, manager) {
  discoverSessions.set(key, { manager, at: Date.now() });
  if (discoverSessions.size <= 40) return;
  const oldest = [...discoverSessions.entries()].sort((left, right) => left[1].at - right[1].at)[0];
  if (oldest) discoverSessions.delete(oldest[0]);
}
async function presentContent(opened, item) {
  if (opened.summary.kind === "novel") return item;
  let next = item;
  if (textOf(opened.rule.contentDecoder)) {
    try {
      const decoded = textOf(await withTimeout(opened.manager.contentDecoder(item)));
      if (/^(https?:|data:|\/\/|\/)/i.test(decoded)) next = decoded;
    } catch {
      next = item;
    }
  }
  if (next.startsWith("data:")) return next;
  const absolute = absoluteUrl(next, opened.summary.host);
  if (!/^https?:\/\//i.test(absolute)) return absolute;
  return exposeImage(opened.summary.id, opened.summary.host, absolute);
}
function usesPageToken(value) {
  return typeof value === "string" && /\$page|searchPage/.test(value);
}
function clampPage(value) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) return 1;
  return Math.min(50, number);
}
function emptyGroups() {
  return { manga: [], novel: [], video: [], audio: [] };
}
function clampConcurrency(value) {
  const number = Number(value);
  if (!Number.isInteger(number)) return 4;
  return Math.min(8, Math.max(1, number));
}
function withTimeout(promise) {
  return new Promise((resolve2, reject) => {
    const timer = setTimeout(() => reject(new Error("\u8BF7\u6C42\u8D85\u65F6\u3002")), TIMEOUT_MS);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve2(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}
async function mapPool(items, limit, run) {
  if (items.length === 0) return;
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next;
      next += 1;
      await run(items[index]);
    }
  });
  await Promise.all(workers);
}
function asList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item) => !!item && typeof item === "object");
}
function textOf(value) {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return "";
}
function faultMessage(error) {
  if (error instanceof Error && error.message) return error.message;
  return "\u8FD9\u4E2A\u6E90\u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C\u3002";
}

// dsh/index.ts
var name = "taichi-dsh-media";
var inject = ["connection"];
var Config = Schema.object({
  root: Schema.string().required()
});
var MAX_BODY = 8e6;
function apply(ctx, config) {
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources",
    methods: ["GET"],
    requestBody: "buffered",
    async fetch() {
      try {
        return json({ sources: await listSources(config.root) });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u6E90\u5217\u8868\u3002", "LIST_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/import",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.text !== "string") throw new ImportError("\u8BF7\u63D0\u4EA4\u8981\u5BFC\u5165\u7684\u89C4\u5219\u6587\u672C\u3002", 400, "MISSING_TEXT");
        const kind = body.kind == null || body.kind === "" ? null : body.kind;
        if (kind !== null && !isMediaKind(kind)) throw new ImportError("\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u5F71\u89C6\u3001\u97F3\u9891\u91CC\u9009\u62E9\u7C7B\u578B\u3002", 400, "BAD_KIND");
        const outcome = await importSources(config.root, body.text, {
          kind,
          confirmed: body.confirmed === true
        });
        const { ready: _ready, ...publicOutcome } = outcome;
        return json(publicOutcome);
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u5BFC\u5165\u89C4\u5219\u3002", "IMPORT_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/delete",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string") throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u5220\u9664\u7684\u6E90\u3002", 400, "MISSING_ID");
        return json({ sources: await deleteSource(config.root, body.id) });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u5220\u9664\u89C4\u5219\u3002", "DELETE_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/enabled",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string" || typeof body.enabled !== "boolean") {
          throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u542F\u7528\u6216\u505C\u7528\u7684\u6E90\u3002", 400, "BAD_ENABLED");
        }
        return json({ sources: await setSourceEnabled(config.root, body.id, body.enabled) });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u66F4\u65B0\u6E90\u7684\u542F\u7528\u72B6\u6001\u3002", "ENABLE_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/batch",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.action !== "string") throw new ImportError("\u8BF7\u9009\u62E9\u542F\u7528\u3001\u505C\u7528\u6216\u5220\u9664\u3002", 400, "BAD_ACTION");
        return json({ sources: await batchSources(config.root, body.action, body.ids) });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u66F4\u65B0\u8FD9\u4E9B\u6E90\u3002", "BATCH_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/rule",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string") throw new ImportError("\u8BF7\u6307\u5B9A\u6E90\u3002", 400, "MISSING_ID");
        return json(await readStoredRule(config.root, body.id));
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u6761\u89C4\u5219\u3002", "RULE_UNREADABLE");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/kind",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string") throw new ImportError("\u8BF7\u6307\u5B9A\u6E90\u3002", 400, "MISSING_ID");
        if (!isMediaKind(body.kind)) throw new ImportError("\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u5F71\u89C6\u3001\u97F3\u9891\u91CC\u9009\u62E9\u7C7B\u578B\u3002", 400, "BAD_KIND");
        return json({ sources: await setSourceKind(config.root, body.id, body.kind) });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u66F4\u65B0\u89C4\u5219\u7C7B\u578B\u3002", "KIND_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/sources/export",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json({ rules: await exportRules(config.root, body.ids) });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u5BFC\u51FA\u89C4\u5219\u3002", "EXPORT_FAILED");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/search",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await searchCatalog(config.root, body));
      } catch (error) {
        return fail(ctx, error, "\u641C\u7D22\u5931\u8D25\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/discover-map",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadDiscoverMap(config.root, body.sourceId));
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u53D1\u73B0\u5206\u7C7B\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/discover",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadDiscover(config.root, body.sourceId, body.value, body.page));
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u53D1\u73B0\u5217\u8868\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/chapters",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadChapters(config.root, body.sourceId, body.url, body.page));
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/content",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadContent(config.root, body.sourceId, body.url));
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u5185\u5BB9\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/library",
    methods: ["GET", "POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        if (request.method === "GET") return json(await readLibrary(config.root));
        const body = await readJson(request);
        const payload = body.action === "clear-history" ? null : body.action === "unfavorite" || body.action === "remove-history" ? body : body.entry;
        return json(await updateLibrary(config.root, body.action, payload));
      } catch (error) {
        return fail(ctx, error, request.method === "GET" ? "\u65E0\u6CD5\u8BFB\u53D6\u4E66\u67B6\u3002" : "\u65E0\u6CD5\u66F4\u65B0\u4E66\u67B6\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/media",
    methods: ["GET"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const current = requestUrl(request);
        return await proxyMedia(
          config.root,
          current.searchParams.get("sourceId") || "",
          current.searchParams.get("url") || "",
          request.headers.get("range")
        );
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u5A92\u4F53\u3002");
      }
    }
  });
  ctx.connection.fetch.register({
    path: "/api/taichi-dsh-media/settings",
    methods: ["GET", "POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        if (request.method === "GET") {
          return json({ settings: await readSettings(config.root), dataDir: config.root });
        }
        const body = await readJson(request);
        return json({ settings: await writeSettings(config.root, body), dataDir: config.root });
      } catch (error) {
        return fail(ctx, error, request.method === "GET" ? "\u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\u3002" : "\u65E0\u6CD5\u4FDD\u5B58\u8BBE\u7F6E\u3002");
      }
    }
  });
}
function requestUrl(request) {
  const raw = request.url || "";
  try {
    return new URL(raw);
  } catch {
    return new URL(raw || "/", "http://localhost");
  }
}
async function readJson(request) {
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > MAX_BODY) throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413, "RULE_TOO_LARGE");
  const text = await request.text();
  if (text.length > MAX_BODY) throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413, "RULE_TOO_LARGE");
  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
    return parsed;
  } catch (error) {
    if (error instanceof ImportError) throw error;
    throw new ImportError("\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002", 400, "BAD_REQUEST");
  }
}
function json(body, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}
function fail(ctx, error, fallback, code = "") {
  const status = typeof error.status === "number" ? error.status : 500;
  const message = error instanceof ImportError ? error.message : status === 404 && error instanceof Error ? error.message : fallback;
  if (status >= 500) ctx.logger?.warn?.("taichi-dsh-media: %s", error instanceof Error ? error.message : String(error));
  const resolved = error instanceof ImportError && error.code ? error.code : code;
  return json(resolved ? { error: message, code: resolved } : { error: message }, status);
}
export {
  Config,
  apply,
  batchSources,
  deleteSource,
  exportRules,
  importSources,
  inject,
  listSources,
  loadChapters,
  loadContent,
  loadDiscover,
  loadDiscoverMap,
  name,
  proxyMedia,
  readLibrary,
  readSettings,
  readStoredRule,
  searchCatalog,
  setSourceEnabled,
  setSourceKind,
  updateLibrary,
  writeSettings
};
