// dsh/index.ts
import Schema from "@deepseek-ai/schemastery";

// src/server/sources.ts
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

// src/server/import-rule.ts
import { randomUUID } from "node:crypto";
import { createRule, decodeRule, isEsoStr } from "@any-reader/rule-utils";
var MEDIA_KINDS = ["manga", "novel", "video", "audio"];
var ImportError = class extends Error {
  status;
  constructor(message, status = 400) {
    super(message);
    this.name = "ImportError";
    this.status = status;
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
function planImport(text, options) {
  const rules = parseRuleText(text);
  if (rules.length === 0) throw new ImportError("\u6CA1\u6709\u8BC6\u522B\u5230\u89C4\u5219\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002");
  const rejected = [];
  const preview = [];
  const ready = [];
  let needsKind = false;
  let needsConfirm = false;
  const chosen = options.kind ?? null;
  const confirmed = options.confirmed === true;
  for (const raw of rules) {
    const name2 = stringField(raw.name) || "\u672A\u547D\u540D\u6E90";
    const host = stringField(raw.host);
    const author = stringField(raw.author);
    const flags = ruleFlags(raw);
    const contentType = readContentType(raw.contentType);
    const mapped = contentType === null ? null : kindForContentType(contentType);
    if (mapped === "unsupported") {
      rejected.push({ name: name2, reason: `\u5185\u5BB9\u7C7B\u578B ${contentType} \u7B2C\u4E00\u7248\u4E0D\u652F\u6301\u3002` });
      continue;
    }
    const kind = mapped ?? chosen;
    preview.push({
      name: name2,
      kind,
      host,
      author,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired
    });
    if (kind === null) {
      needsKind = true;
      continue;
    }
    if (flags.hasScript && !confirmed) {
      needsConfirm = true;
      continue;
    }
    const id = safeRuleId(stringField(raw.id));
    const storedType = mapped === null ? KIND_CONTENT_TYPE[kind] : contentType;
    ready.push({
      id,
      kind,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired,
      rule: createRule({ ...raw, id, contentType: storedType ?? KIND_CONTENT_TYPE[kind] })
    });
  }
  if (needsKind || needsConfirm) ready.length = 0;
  return { needsConfirm, needsKind, rejected, preview, ready };
}
function parseRuleText(text) {
  const trimmed = text.trim();
  if (!trimmed) throw new ImportError("\u8BF7\u5148\u7C98\u8D34\u89C4\u5219\u3002");
  if (/^https?:\/\//i.test(trimmed)) {
    throw new ImportError("\u8BF7\u7C98\u8D34\u89C4\u5219 JSON \u6216 eso:// \u6587\u672C\uFF0C\u4E0D\u8981\u53EA\u7C98\u8D34\u94FE\u63A5\u3002");
  }
  if (isEsoStr(trimmed)) return [decodeOne(trimmed)];
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
    const lines = trimmed.split(/\s+/).filter((part) => isEsoStr(part));
    if (lines.length > 0) return lines.map(decodeOne);
    throw new ImportError("\u5BFC\u5165\u683C\u5F0F\u4E0D\u652F\u6301\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002");
  }
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new ImportError("JSON \u65E0\u6CD5\u89E3\u6790\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002");
  }
  const items = Array.isArray(parsed) ? parsed : [parsed];
  return items.map((item, index) => {
    if (typeof item === "string" && isEsoStr(item)) return decodeOne(item);
    if (isRuleRecord(item)) return item;
    throw new ImportError(`\u7B2C ${index + 1} \u6761\u4E0D\u662F\u4EA6\u641C\u89C4\u5219\u3002`);
  });
}
function decodeOne(text) {
  try {
    const decoded = decodeRule(text);
    if (isRuleRecord(decoded)) return decoded;
  } catch {
  }
  throw new ImportError("eso:// \u89C4\u5219\u65E0\u6CD5\u89E3\u7801\u3002");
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
function safeRuleId(id) {
  if (/^[\w.-]{1,200}$/.test(id)) return id;
  return randomUUID();
}

// src/server/sources.ts
var SOURCES_FILE = "sources.json";
async function listSources(root) {
  await ensureDataRoot(root);
  try {
    const raw = await readFile(join(root, SOURCES_FILE), "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSummary);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}
async function importSources(root, text, options) {
  const plan = planImport(text, options);
  if (plan.needsConfirm || plan.needsKind || plan.ready.length === 0) {
    return { ...plan, saved: [], sources: await listSources(root) };
  }
  const existing = await listSources(root);
  const enabledById = new Map(existing.map((source) => [source.id, source.enabled]));
  const saved = [];
  for (const prepared of dedupeReady(plan.ready)) {
    const summary = summaryFrom(prepared, enabledById.get(prepared.id) ?? true);
    await writeRule(root, prepared.id, prepared.rule);
    saved.push(summary);
  }
  const savedIds = new Set(saved.map((source) => source.id));
  const sources = [
    ...existing.filter((source) => !savedIds.has(source.id)),
    ...saved
  ];
  await saveSources(root, sources);
  return { ...plan, ready: dedupeReady(plan.ready), saved, sources };
}
async function setSourceEnabled(root, id, enabled) {
  const sources = await listSources(root);
  const target = sources.find((source) => source.id === id);
  if (!target) {
    const error = new Error("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002");
    error.status = 404;
    throw error;
  }
  target.enabled = enabled;
  await saveSources(root, sources);
  return sources;
}
async function ensureDataRoot(root) {
  await mkdir(join(root, "rules"), { recursive: true });
}
async function saveSources(root, sources) {
  await ensureDataRoot(root);
  await writeFile(join(root, SOURCES_FILE), `${JSON.stringify(sources, null, 2)}
`, "utf8");
}
async function writeRule(root, id, rule) {
  if (!/^[\w.-]{1,200}$/.test(id)) throw new Error("\u89C4\u5219\u7F16\u53F7\u4E0D\u80FD\u4F5C\u4E3A\u6587\u4EF6\u540D\u3002");
  const directory = resolve(root, "rules");
  const file = resolve(directory, `${id}.json`);
  if (relative(directory, file) !== `${id}.json`) throw new Error("\u89C4\u5219\u7F16\u53F7\u4E0D\u80FD\u4F5C\u4E3A\u6587\u4EF6\u540D\u3002");
  await mkdir(directory, { recursive: true });
  await writeFile(file, `${JSON.stringify(rule, null, 2)}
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
        const sources = await listSources(config.root);
        return json({ sources });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u8BFB\u53D6\u6E90\u5217\u8868\u3002");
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
        if (typeof body.text !== "string") throw new ImportError("\u8BF7\u63D0\u4EA4\u8981\u5BFC\u5165\u7684\u89C4\u5219\u6587\u672C\u3002");
        const kind = body.kind == null || body.kind === "" ? null : body.kind;
        if (kind !== null && !isMediaKind(kind)) throw new ImportError("\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u5F71\u89C6\u3001\u97F3\u9891\u91CC\u9009\u62E9\u7C7B\u578B\u3002");
        const outcome = await importSources(config.root, body.text, {
          kind,
          confirmed: body.confirmed === true
        });
        const { ready: _ready, ...publicOutcome } = outcome;
        return json(publicOutcome);
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u5BFC\u5165\u89C4\u5219\u3002");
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
          throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u542F\u7528\u6216\u505C\u7528\u7684\u6E90\u3002");
        }
        const sources = await setSourceEnabled(config.root, body.id, body.enabled);
        return json({ sources });
      } catch (error) {
        return fail(ctx, error, "\u65E0\u6CD5\u66F4\u65B0\u6E90\u7684\u542F\u7528\u72B6\u6001\u3002");
      }
    }
  });
}
async function readJson(request) {
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > MAX_BODY) throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413);
  const text = await request.text();
  if (text.length > MAX_BODY) throw new ImportError("\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002", 413);
  try {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
    return parsed;
  } catch {
    throw new ImportError("\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002");
  }
}
function json(body, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}
function fail(ctx, error, fallback) {
  const status = typeof error.status === "number" ? error.status : 500;
  const message = error instanceof ImportError ? error.message : status === 404 && error instanceof Error ? error.message : fallback;
  if (status >= 500) ctx.logger?.warn?.("taichi-dsh-media: %s", error instanceof Error ? error.message : String(error));
  return json({ error: message }, status);
}
export {
  Config,
  apply,
  importSources,
  inject,
  listSources,
  name,
  setSourceEnabled
};
