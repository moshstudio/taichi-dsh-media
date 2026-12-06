window.__ModuleLoader__.load({ id: "taichi-dsh-media", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react = __toESM(require("react"), 1);
var KINDS = ["manga", "novel", "video", "audio"];
var KIND_LABEL = {
  manga: "\u6F2B\u753B",
  novel: "\u5C0F\u8BF4",
  video: "\u5F71\u89C6",
  audio: "\u97F3\u9891"
};
async function readJson(response) {
  const body = await response.json();
  if (!response.ok || body.error) throw new Error(body.error || `\u8BF7\u6C42\u5931\u8D25\uFF08${response.status}\uFF09`);
  return body;
}
function BusinessPanel(_props) {
  const [sources, setSources] = import_react.default.useState(null);
  const [filter, setFilter] = import_react.default.useState("all");
  const [text, setText] = import_react.default.useState("");
  const [kind, setKind] = import_react.default.useState("");
  const [pending, setPending] = import_react.default.useState(null);
  const [error, setError] = import_react.default.useState(null);
  const [notice, setNotice] = import_react.default.useState(null);
  const [busy, setBusy] = import_react.default.useState(false);
  const reload = import_react.default.useCallback(() => {
    let cancelled = false;
    fetch("/api/taichi-dsh-media/sources", { cache: "no-store" }).then((response) => readJson(response)).then((body) => {
      if (!cancelled) {
        setSources(Array.isArray(body.sources) ? body.sources : []);
        setError(null);
      }
    }).catch((err) => {
      if (!cancelled) {
        setSources([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);
  import_react.default.useEffect(() => reload(), [reload]);
  async function submitImport(confirmed) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const body = await readJson(await fetch("/api/taichi-dsh-media/sources/import", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, kind: kind || void 0, confirmed })
      }));
      const waiting = body.needsConfirm || body.needsKind;
      setPending(waiting ? body : null);
      if (body.saved.length > 0) {
        setSources(body.sources);
        setText("");
        setNotice(`\u5DF2\u5BFC\u5165 ${body.saved.length} \u6761\u89C4\u5219\u3002`);
      } else if (!waiting && body.rejected.length === 0) {
        setNotice("\u6CA1\u6709\u65B0\u7684\u89C4\u5219\u88AB\u4FDD\u5B58\u3002");
      }
      if (!waiting && body.rejected.length > 0) {
        setError(body.rejected.map((item) => `${item.name}\uFF1A${item.reason}`).join(" "));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  async function toggle(source) {
    setBusy(true);
    setError(null);
    try {
      const body = await readJson(await fetch("/api/taichi-dsh-media/sources/enabled", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: source.id, enabled: !source.enabled })
      }));
      setSources(body.sources);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  const visible = (sources ?? []).filter((source) => filter === "all" || source.kind === filter);
  const needsChoice = pending?.needsKind || pending?.needsConfirm;
  return /* @__PURE__ */ import_react.default.createElement("main", { style: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    minHeight: 0,
    boxSizing: "border-box",
    padding: "20px 24px",
    gap: 16,
    overflow: "auto"
  } }, /* @__PURE__ */ import_react.default.createElement("header", { "data-dsh-workbench-toolbar": "", style: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 12,
    flexWrap: "wrap"
  } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { minWidth: 0 } }, /* @__PURE__ */ import_react.default.createElement("h1", { style: { margin: 0, fontSize: 22, fontWeight: 600 } }, "\u591A\u9605"), /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: "6px 0 0", opacity: 0.72, fontSize: 13 } }, "\u5BFC\u5165 any-reader / \u4EA6\u641C\u89C4\u5219\u3002\u56FE\u96C6\u548C\u58C1\u7EB8\u4E0E\u6F2B\u753B\u540C\u5C5E\u4E00\u7C7B\u3002"))), /* @__PURE__ */ import_react.default.createElement("section", { style: { display: "flex", flexDirection: "column", gap: 10, minWidth: 0 } }, /* @__PURE__ */ import_react.default.createElement("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600 } }, "\u5BFC\u5165"), /* @__PURE__ */ import_react.default.createElement(
    "textarea",
    {
      value: text,
      onChange: (event) => {
        setText(event.target.value);
        setPending(null);
      },
      placeholder: "\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219",
      "aria-label": "\u89C4\u5219\u6587\u672C",
      style: {
        width: "100%",
        minHeight: 120,
        boxSizing: "border-box",
        resize: "vertical",
        padding: 10,
        font: "inherit"
      }
    }
  ), needsChoice ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, pending?.needsKind ? /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, role: "group", "aria-label": "\u89C4\u5219\u7C7B\u578B" }, KINDS.map((item) => /* @__PURE__ */ import_react.default.createElement("button", { key: item, type: "button", "aria-pressed": kind === item, disabled: busy, onClick: () => setKind(item) }, KIND_LABEL[item]))) : null, pending?.needsConfirm ? /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: 0 } }, "\u8FD9\u4E9B\u89C4\u5219\u91CC\u7684\u811A\u672C\u4F1A\u5728\u672C\u673A\u6267\u884C\uFF0C\u5E76\u80FD\u53D1\u8D77\u7F51\u7EDC\u8BF7\u6C42\u3002\u786E\u8BA4\u540E\u624D\u4F1A\u4FDD\u5B58\u3002") : null, pending && pending.preview.length > 0 ? /* @__PURE__ */ import_react.default.createElement("ul", { style: { margin: 0, paddingLeft: 18 } }, pending.preview.map((item, index) => /* @__PURE__ */ import_react.default.createElement("li", { key: `${item.name}-${index}` }, item.name, item.kind ? ` \xB7 ${KIND_LABEL[item.kind]}` : " \xB7 \u5F85\u9009\u7C7B\u578B"))) : null) : null, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement(
    "button",
    {
      type: "button",
      disabled: busy || text.trim() === "" || pending?.needsKind === true && kind === "",
      onClick: () => submitImport(pending?.needsConfirm === true)
    },
    pending?.needsConfirm ? "\u786E\u8BA4\u5E76\u5BFC\u5165" : "\u5BFC\u5165"
  )), pending && pending.rejected.length > 0 ? /* @__PURE__ */ import_react.default.createElement("ul", { style: { margin: 0, paddingLeft: 18, color: "var(--dsh-color-danger, #c23)" } }, pending.rejected.map((item, index) => /* @__PURE__ */ import_react.default.createElement("li", { key: `${item.name}-${index}` }, item.name, "\uFF1A", item.reason))) : null, error ? /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: 0, color: "var(--dsh-color-danger, #c23)" } }, error) : null, notice ? /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: 0 } }, notice) : null), /* @__PURE__ */ import_react.default.createElement("section", { style: { minWidth: 0 } }, /* @__PURE__ */ import_react.default.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 8 } }, /* @__PURE__ */ import_react.default.createElement("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600 } }, "\u6E90"), /* @__PURE__ */ import_react.default.createElement("div", { role: "group", "aria-label": "\u6309\u7C7B\u578B\u7B5B\u9009", style: { display: "flex", flexWrap: "wrap", gap: 8 } }, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", "aria-pressed": filter === "all", onClick: () => setFilter("all") }, "\u5168\u90E8"), KINDS.map((item) => /* @__PURE__ */ import_react.default.createElement("button", { key: item, type: "button", "aria-pressed": filter === item, onClick: () => setFilter(item) }, KIND_LABEL[item])))), sources === null ? /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: 0, opacity: 0.72 } }, "\u6B63\u5728\u52A0\u8F7D\u6E90\u5217\u8868\u2026") : visible.length === 0 ? /* @__PURE__ */ import_react.default.createElement("p", { style: { margin: 0, opacity: 0.72 } }, sources.length === 0 ? "\u8FD8\u6CA1\u6709\u5BFC\u5165\u4EFB\u4F55\u6E90\u3002" : "\u8FD9\u4E00\u7C7B\u8FD8\u6CA1\u6709\u6E90\u3002") : /* @__PURE__ */ import_react.default.createElement("ul", { style: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 8 } }, visible.map((source) => /* @__PURE__ */ import_react.default.createElement("li", { key: source.id, style: { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", minWidth: 0 } }, /* @__PURE__ */ import_react.default.createElement("span", { style: { fontWeight: 600, minWidth: 0, overflowWrap: "anywhere" } }, source.name), /* @__PURE__ */ import_react.default.createElement("span", { style: { opacity: 0.72 } }, KIND_LABEL[source.kind]), source.author ? /* @__PURE__ */ import_react.default.createElement("span", { style: { opacity: 0.72, overflowWrap: "anywhere" } }, source.author) : null, source.browserRequired ? /* @__PURE__ */ import_react.default.createElement("span", null, "\u5F53\u524D\u4E0D\u652F\u6301") : null, !source.enabled ? /* @__PURE__ */ import_react.default.createElement("span", { style: { opacity: 0.72 } }, "\u5DF2\u505C\u7528") : null, /* @__PURE__ */ import_react.default.createElement("button", { type: "button", disabled: busy, "aria-pressed": source.enabled, onClick: () => toggle(source) }, source.enabled ? "\u505C\u7528" : "\u542F\u7528"))))));
}
var inject = ["desktopWorkbenches"];
function apply(ctx) {
  ctx.effect(() => ctx.desktopWorkbenches.register({
    title: "\u591A\u9605",
    description: "\u5BFC\u5165 any-reader / \u4EA6\u641C\u89C4\u5219\u3002\u6F2B\u753B\u3001\u56FE\u96C6\u548C\u58C1\u7EB8\u4E3A\u540C\u4E00\u7C7B\uFF0C\u53E6\u6709\u5C0F\u8BF4\u3001\u5F71\u89C6\u4E0E\u97F3\u9891\u3002",
    customFrame: true,
    headerLayout: "compact"
  }, BusinessPanel));
}
return module.exports;
}});
