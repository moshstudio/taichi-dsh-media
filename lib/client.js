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
var import_react13 = __toESM(require("react"), 1);
var primitives = __toESM(require("@deepseek-ai/dsh-client-ui-primitives"), 1);

// src/client/api.ts
var ApiError = class extends Error {
  code;
  constructor(message, code) {
    super(message);
    this.name = "ApiError";
    this.code = code;
  }
};
async function api(path, init) {
  const response = await fetch(`/api/taichi-dsh-media${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      ...init?.body ? { "content-type": "application/json" } : {},
      ...init?.headers || {}
    }
  });
  const body = await response.json();
  if (!response.ok || body.error) throw new ApiError(body.error || `\u8BF7\u6C42\u5931\u8D25\uFF08${response.status}\uFF09`, body.code);
  return body;
}

// src/client/locale-context.tsx
var import_react = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
var LocaleContext = import_react.default.createContext(null);
function LocaleProvider({
  t,
  children
}) {
  const [toast, setToast] = import_react.default.useState(null);
  const seq = import_react.default.useRef(0);
  const pushToast = import_react.default.useCallback((text, tone) => {
    seq.current += 1;
    setToast({ id: seq.current, text, tone });
  }, []);
  const value = import_react.default.useMemo(() => ({ t, pushToast }), [t, pushToast]);
  return /* @__PURE__ */ import_react.default.createElement(LocaleContext.Provider, { value }, children, toast ? /* @__PURE__ */ import_react.default.createElement(
    import_dsh_client_ui_primitives.Toast,
    {
      key: toast.id,
      text: toast.text,
      tone: toast.tone,
      holdMs: 2400,
      onDone: () => setToast((current) => current?.id === toast.id ? null : current)
    }
  ) : null);
}
function useLocale() {
  const value = import_react.default.useContext(LocaleContext);
  if (!value) throw new Error("LocaleProvider missing");
  return value;
}

// src/client/locale/en.ts
var en = {
  brand: "Duoyue",
  brandDescription: "Library, search, discover, and reading. Manga, galleries, and wallpapers share one category, plus novels, video, and music.",
  primitivesMissing: "Required UI components are missing from this host. Upgrade Desktop and try again.",
  navLibrary: "Library",
  navSearch: "Search",
  navNovel: "Novels",
  navManga: "Manga",
  navVideo: "Video",
  navAudio: "Music",
  navRules: "Sources",
  navSettings: "Settings",
  navAria: "Duoyue navigation",
  titleLibrary: "Library / History",
  titleSearch: "Search",
  titleNovel: "Novels",
  titleManga: "Manga",
  titleVideo: "Video",
  titleAudio: "Music",
  titleRules: "Source rules",
  titleSettings: "Settings",
  titleCatalog: "Chapters",
  titleReadNovel: "Novel reader",
  titleReadManga: "Manga reader",
  titlePlayVideo: "Video player",
  titlePlayAudio: "Audio player",
  back: "Back",
  close: "Close",
  cancel: "Cancel",
  confirm: "Confirm",
  delete: "Delete",
  open: "Open",
  resume: "Resume",
  loading: "Loading\u2026",
  aiAssist: "AI assist",
  aiAssistHide: "Hide AI",
  goSearch: "Go to search",
  goRules: "Manage sources",
  kindAll: "All",
  kindManga: "Manga",
  kindNovel: "Novel",
  kindVideo: "Video",
  kindAudio: "Music",
  libraryTabs: "Favorites and history",
  libraryFavorites: "Favorites",
  libraryHistory: "History",
  libraryClearHistory: "Clear history",
  libraryClearTitle: "Clear reading history?",
  libraryClearDescription: "This removes all history. Favorites are kept.",
  libraryClearConfirm: "Clear",
  libraryEmptyFavorites: "No favorites yet. Try search or discover.",
  libraryEmptyHistory: "No reading history yet.",
  libraryUnknownSource: "Unknown source",
  libraryProgress: "At {name}",
  libraryDeleteHistory: "Remove history",
  searchKeyword: "Search keyword",
  searchPlaceholder: "Search enabled sources",
  searchSubmit: "Search",
  searchSearching: "Searching\u2026",
  searchScope: "Search scope",
  searchHint: "Enter a keyword to search. Results are grouped by novels, manga, video, and music.",
  searchNeedKeyword: "Enter a keyword.",
  searchEmptyGroup: "None",
  searchGroupCount: "{kind} ({count})",
  searchNextPage: "Next page",
  searchLoadingMore: "Loading\u2026",
  searchSourceError: "{source}: {message}",
  discoverSource: "Source",
  discoverCategory: "Category",
  discoverLoadingSources: "Loading {kind} sources\u2026",
  discoverNoSources: "No available {kind} sources.",
  discoverNoCategory: "No categories",
  discoverNoMap: "This source has no discover pages.",
  discoverEmpty: "This category is empty.",
  discoverNextPage: "Next page",
  discoverLoadingMore: "Loading\u2026",
  rulesImport: "Import",
  rulesImportPlaceholder: "Paste ESO JSON, a JSON array, an eso:// rule, or a rule URL",
  rulesImportLabel: "Rule text",
  rulesImportAction: "Import",
  rulesImportFile: "Choose file",
  rulesImportShow: "Import rules",
  rulesImportHide: "Hide",
  rulesImportConfirm: "Confirm import",
  rulesKindGroup: "Rule type",
  rulesScriptWarning: "Scripts in these rules run on this machine and can make network requests. Confirm to save.",
  rulesScriptTitle: "Import rules that contain scripts?",
  rulesPendingKind: "Type required",
  rulesHasScript: "Has script",
  rulesUnsupported: "Unsupported now",
  rulesMorePreview: "{count} more",
  rulesImported: "Imported",
  rulesFilter: "Filter by type",
  rulesSearchLabel: "Search imported sources",
  rulesSearchPlaceholder: "Search by name, site, or author",
  rulesStatus: "Filter by status",
  rulesStatusAll: "Any status",
  rulesCountLabel: "{label} {count}",
  rulesLoading: "Loading sources\u2026",
  rulesEmptyAll: "No sources imported yet.",
  rulesEmptyKind: "No sources in this category.",
  rulesEmptyFilter: "No sources match.",
  rulesEnabled: "Enabled",
  rulesDisabled: "Disabled",
  rulesToggleEnable: "Enable {name}",
  rulesWillReplace: "Will replace",
  rulesWillAdd: "Will add",
  rulesSelect: "Select {name}",
  rulesSelectAll: "Select visible sources",
  rulesSelected: "{count} selected",
  rulesEnableSelected: "Enable selected",
  rulesDisableSelected: "Disable selected",
  rulesExport: "Export",
  rulesExported: "Exported {count} rules.",
  rulesDetail: "Details",
  rulesGoDiscover: "Open discover",
  rulesDeleteTitle: "Delete source?",
  rulesDeleteDescription: "Delete \u201C{name}\u201D. Matching favorites and history are removed too.",
  rulesDeleteMany: "Delete {count} sources. Matching favorites and history are removed too.",
  rulesDeleteNamed: "Delete {name}",
  rulesDeleteConfirm: "Delete",
  rulesSaved: "Imported {count} rules.",
  rulesUpdated: "Updated {count} rules.",
  rulesSavedMixed: "Imported {created} and updated {updated}.",
  rulesNothingSaved: "No new rules were saved.",
  rulesDeleted: "Deleted {name}.",
  rulesBatchEnabled: "Enabled {count}.",
  rulesBatchDisabled: "Disabled {count}.",
  rulesBatchDeleted: "Deleted {count}.",
  rulesKindChanged: "Changed \u201C{name}\u201D to {kind}.",
  rulesRetry: "Retry",
  rulesRejected: "{name}: {reason}",
  errNO_RULE: "No rules found. Paste ESO JSON, a JSON array, or an eso:// rule.",
  errEMPTY_PASTE: "Paste a rule first.",
  errBAD_FORMAT: "Unsupported format. Paste ESO JSON, a JSON array, or an eso:// rule.",
  errBAD_JSON: "Could not parse JSON. Paste ESO JSON, a JSON array, or an eso:// rule.",
  errNOT_RULE: "Not an ESO rule.",
  errESO_DECODE: "Could not decode the eso:// rule.",
  errUNSUPPORTED_TYPE: "Content type {type} is not supported yet.",
  errURL_INVALID: "Invalid link.",
  errURL_PROTOCOL: "Only http or https links are supported.",
  errURL_DOWNLOAD: "Could not download the rule.",
  errURL_HTTP: "Could not download the rule.",
  errRULE_TOO_LARGE: "The rule is too large.",
  errURL_EMPTY: "The link had no rule content.",
  errSOURCE_NOT_FOUND: "Source not found.",
  errRULE_UNREADABLE: "Could not read this rule.",
  errMISSING_TEXT: "Submit the rule text to import.",
  errBAD_KIND: "Choose manga, novel, video, or music.",
  errMISSING_ID: "Choose a source.",
  errBAD_ENABLED: "Choose whether to enable or disable the source.",
  errBAD_ACTION: "Choose enable, disable, or delete.",
  errBAD_IDS: "Choose a source.",
  errBAD_REQUEST: "The request format is invalid.",
  errLIST_FAILED: "Could not load sources.",
  errIMPORT_FAILED: "Could not import rules.",
  errDELETE_FAILED: "Could not delete the rule.",
  errENABLE_FAILED: "Could not update the source.",
  errBATCH_FAILED: "Could not update these sources.",
  errKIND_FAILED: "Could not change the rule type.",
  errEXPORT_FAILED: "Could not export rules.",
  settingsSearch: "Search",
  settingsConcurrency: "Concurrency {value}",
  settingsConcurrencyLabel: "Search concurrency",
  settingsDefaultKind: "Default search type",
  settingsReading: "Reading",
  settingsFontSize: "Font size",
  settingsFontSmall: "S",
  settingsFontMedium: "M",
  settingsFontLarge: "L",
  settingsBackground: "Background",
  settingsBgDefault: "Default",
  settingsBgSoft: "Soft",
  settingsBgDark: "Dark",
  settingsPlayback: "Playback",
  settingsRate: "Default speed",
  settingsData: "Data",
  settingsDataHint: "Rules, library, and settings live in this folder. Uninstalling the plugin does not delete them.",
  settingsDataFallback: "Data folder is provided by the host.",
  catalogFavorite: "Favorite",
  catalogFavorited: "Favorited",
  catalogLoading: "Loading chapters\u2026",
  catalogEmpty: "No chapters.",
  catalogResumeMarker: "Resume",
  catalogResumeLater: "The resume chapter is further down. Load more to reach it.",
  catalogLoadMore: "Load more",
  catalogLoadingMore: "Loading\u2026",
  catalogContinueNovel: "Continue reading",
  catalogContinueManga: "Continue",
  catalogContinueVideo: "Continue watching",
  catalogContinueAudio: "Continue listening",
  catalogStartNovel: "Start reading",
  catalogStartManga: "Start",
  catalogStartVideo: "Start watching",
  catalogStartAudio: "Start listening",
  catalogOrder: "Order",
  catalogOrderAsc: "Oldest",
  catalogOrderDesc: "Newest",
  catalogFilter: "Filter chapters",
  catalogFilterPlaceholder: "Search chapters",
  catalogFilterEmpty: "No matching chapters.",
  catalogJumpProgress: "Back to progress",
  catalogExpand: "More",
  catalogCollapse: "Less",
  novelFontSize: "Font size",
  novelLoading: "Loading text\u2026",
  novelEmpty: "This chapter has no text.",
  novelPrev: "Previous",
  novelNext: "Next",
  mangaLoading: "Loading images\u2026",
  mangaEmpty: "This chapter has no images.",
  mangaImageFailed: "Image {index} failed to load",
  mangaRetry: "Retry",
  mangaPage: "{current} / {total}",
  mangaEnd: "This is the last chapter.",
  mangaPrev: "Previous",
  mangaNext: "Next",
  mediaLoading: "Fetching playback URL\u2026",
  mediaEmpty: "No playable URL.",
  mediaLines: "Streams",
  mediaLine: "Stream {index}",
  videoPrev: "Previous",
  videoNext: "Next",
  audioPrev: "Previous",
  audioNext: "Next",
  audioFallbackInitial: "A",
  chapterOf: "{current} / {total}",
  coverFallback: "D",
  dateAt: "{month}/{day} {hour}:{minute}"
};

// src/client/locale/zh.ts
var zh = {
  brand: "\u591A\u9605",
  brandDescription: "\u6536\u85CF\u3001\u641C\u7D22\u3001\u53D1\u73B0\u4E0E\u9605\u8BFB\u3002\u6F2B\u753B\u3001\u56FE\u96C6\u548C\u58C1\u7EB8\u4E3A\u540C\u4E00\u7C7B\uFF0C\u53E6\u6709\u5C0F\u8BF4\u3001\u89C6\u9891\u4E0E\u97F3\u4E50\u3002",
  primitivesMissing: "\u5F53\u524D\u5BBF\u4E3B\u7F3A\u5C11\u5FC5\u8981\u7684\u754C\u9762\u7EC4\u4EF6\uFF0C\u591A\u9605\u65E0\u6CD5\u542F\u52A8\u3002\u8BF7\u5347\u7EA7 Desktop \u540E\u91CD\u8BD5\u3002",
  navLibrary: "\u6536\u85CF",
  navSearch: "\u641C\u7D22",
  navNovel: "\u5C0F\u8BF4",
  navManga: "\u6F2B\u753B",
  navVideo: "\u89C6\u9891",
  navAudio: "\u97F3\u4E50",
  navRules: "\u89C4\u5219",
  navSettings: "\u8BBE\u7F6E",
  navAria: "\u591A\u9605\u5BFC\u822A",
  titleLibrary: "\u6536\u85CF/\u5386\u53F2",
  titleSearch: "\u641C\u7D22",
  titleNovel: "\u5C0F\u8BF4",
  titleManga: "\u6F2B\u753B",
  titleVideo: "\u89C6\u9891",
  titleAudio: "\u97F3\u4E50",
  titleRules: "\u89C4\u5219\u7BA1\u7406",
  titleSettings: "\u8BBE\u7F6E",
  titleCatalog: "\u76EE\u5F55",
  titleReadNovel: "\u5C0F\u8BF4\u9605\u8BFB",
  titleReadManga: "\u6F2B\u753B\u6D4F\u89C8",
  titlePlayVideo: "\u89C6\u9891\u64AD\u653E",
  titlePlayAudio: "\u97F3\u9891\u64AD\u653E",
  back: "\u8FD4\u56DE",
  close: "\u5173\u95ED",
  cancel: "\u53D6\u6D88",
  confirm: "\u786E\u8BA4",
  delete: "\u5220\u9664",
  open: "\u6253\u5F00",
  resume: "\u7EED\u8BFB",
  loading: "\u6B63\u5728\u52A0\u8F7D\u2026",
  aiAssist: "AI \u534F\u52A9",
  aiAssistHide: "\u6536\u8D77 AI",
  goSearch: "\u53BB\u641C\u7D22",
  goRules: "\u53BB\u89C4\u5219\u7BA1\u7406",
  kindAll: "\u5168\u90E8",
  kindManga: "\u6F2B\u753B",
  kindNovel: "\u5C0F\u8BF4",
  kindVideo: "\u89C6\u9891",
  kindAudio: "\u97F3\u4E50",
  libraryTabs: "\u6536\u85CF\u4E0E\u5386\u53F2",
  libraryFavorites: "\u6536\u85CF",
  libraryHistory: "\u5386\u53F2",
  libraryClearHistory: "\u6E05\u7A7A\u5386\u53F2",
  libraryClearTitle: "\u6E05\u7A7A\u5386\u53F2\u8BB0\u5F55\uFF1F",
  libraryClearDescription: "\u5C06\u5220\u9664\u5168\u90E8\u9605\u8BFB\u5386\u53F2\uFF0C\u6536\u85CF\u4E0D\u53D7\u5F71\u54CD\u3002",
  libraryClearConfirm: "\u6E05\u7A7A",
  libraryEmptyFavorites: "\u8FD8\u6CA1\u6709\u6536\u85CF\u3002\u53BB\u641C\u7D22\u6216\u53D1\u73B0\u770B\u770B\u3002",
  libraryEmptyHistory: "\u8FD8\u6CA1\u6709\u9605\u8BFB\u8BB0\u5F55\u3002",
  libraryUnknownSource: "\u672A\u77E5\u6E90",
  libraryProgress: "\u8BFB\u5230 {name}",
  libraryDeleteHistory: "\u5220\u9664\u5386\u53F2",
  searchKeyword: "\u641C\u7D22\u5173\u952E\u8BCD",
  searchPlaceholder: "\u641C\u7D22\u5DF2\u542F\u7528\u7684\u6E90",
  searchSubmit: "\u641C\u7D22",
  searchSearching: "\u641C\u7D22\u4E2D\u2026",
  searchScope: "\u641C\u7D22\u8303\u56F4",
  searchHint: "\u8F93\u5165\u5173\u952E\u8BCD\u540E\u641C\u7D22\u3002\u7ED3\u679C\u6309\u5C0F\u8BF4\u3001\u6F2B\u753B\u3001\u89C6\u9891\u3001\u97F3\u4E50\u5206\u7EC4\u3002",
  searchNeedKeyword: "\u8BF7\u8F93\u5165\u5173\u952E\u8BCD\u3002",
  searchEmptyGroup: "\u6682\u65E0",
  searchGroupCount: "{kind}\uFF08{count}\uFF09",
  searchNextPage: "\u4E0B\u4E00\u9875",
  searchLoadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  searchSourceError: "{source}\uFF1A{message}",
  discoverSource: "\u6E90",
  discoverCategory: "\u5206\u7C7B",
  discoverLoadingSources: "\u6B63\u5728\u52A0\u8F7D{kind}\u6E90\u2026",
  discoverNoSources: "\u6CA1\u6709\u53EF\u7528\u7684{kind}\u6E90\u3002",
  discoverNoCategory: "\u6CA1\u6709\u5206\u7C7B",
  discoverNoMap: "\u8BE5\u6E90\u6CA1\u6709\u53D1\u73B0\u9875\u3002",
  discoverEmpty: "\u8FD9\u4E00\u7C7B\u662F\u7A7A\u7684\u3002",
  discoverNextPage: "\u4E0B\u4E00\u9875",
  discoverLoadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  rulesImport: "\u5BFC\u5165",
  rulesImportPlaceholder: "\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u3001eso:// \u89C4\u5219\uFF0C\u6216\u4E00\u6761\u89C4\u5219\u94FE\u63A5",
  rulesImportLabel: "\u89C4\u5219\u6587\u672C",
  rulesImportAction: "\u5BFC\u5165",
  rulesImportFile: "\u9009\u62E9\u6587\u4EF6",
  rulesImportShow: "\u5BFC\u5165\u89C4\u5219",
  rulesImportHide: "\u6536\u8D77",
  rulesImportConfirm: "\u786E\u8BA4\u5E76\u5BFC\u5165",
  rulesKindGroup: "\u89C4\u5219\u7C7B\u578B",
  rulesScriptWarning: "\u8FD9\u4E9B\u89C4\u5219\u91CC\u7684\u811A\u672C\u4F1A\u5728\u672C\u673A\u6267\u884C\uFF0C\u5E76\u80FD\u53D1\u8D77\u7F51\u7EDC\u8BF7\u6C42\u3002\u786E\u8BA4\u540E\u624D\u4F1A\u4FDD\u5B58\u3002",
  rulesScriptTitle: "\u786E\u8BA4\u5BFC\u5165\u542B\u811A\u672C\u7684\u89C4\u5219",
  rulesPendingKind: "\u5F85\u9009\u7C7B\u578B",
  rulesHasScript: "\u542B\u811A\u672C",
  rulesUnsupported: "\u5F53\u524D\u4E0D\u652F\u6301",
  rulesMorePreview: "\u8FD8\u6709 {count} \u6761",
  rulesImported: "\u5DF2\u5BFC\u5165",
  rulesFilter: "\u6309\u7C7B\u578B\u7B5B\u9009",
  rulesSearchLabel: "\u641C\u7D22\u5DF2\u5BFC\u5165\u7684\u6E90",
  rulesSearchPlaceholder: "\u6309\u540D\u79F0\u3001\u7AD9\u70B9\u6216\u4F5C\u8005\u641C\u7D22",
  rulesStatus: "\u6309\u72B6\u6001\u7B5B\u9009",
  rulesStatusAll: "\u5168\u90E8\u72B6\u6001",
  rulesCountLabel: "{label} {count}",
  rulesLoading: "\u6B63\u5728\u52A0\u8F7D\u6E90\u5217\u8868\u2026",
  rulesEmptyAll: "\u8FD8\u6CA1\u6709\u5BFC\u5165\u4EFB\u4F55\u6E90\u3002",
  rulesEmptyKind: "\u8FD9\u4E00\u7C7B\u8FD8\u6CA1\u6709\u6E90\u3002",
  rulesEmptyFilter: "\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u6E90\u3002",
  rulesEnabled: "\u542F\u7528",
  rulesDisabled: "\u505C\u7528",
  rulesToggleEnable: "\u542F\u7528 {name}",
  rulesWillReplace: "\u5C06\u66FF\u6362",
  rulesWillAdd: "\u5C06\u65B0\u589E",
  rulesSelect: "\u9009\u62E9 {name}",
  rulesSelectAll: "\u9009\u62E9\u5F53\u524D\u5217\u8868",
  rulesSelected: "\u5DF2\u9009 {count} \u6761",
  rulesEnableSelected: "\u542F\u7528\u6240\u9009",
  rulesDisableSelected: "\u505C\u7528\u6240\u9009",
  rulesExport: "\u5BFC\u51FA",
  rulesExported: "\u5DF2\u5BFC\u51FA {count} \u6761\u89C4\u5219\u3002",
  rulesDetail: "\u8BE6\u60C5",
  rulesGoDiscover: "\u53BB\u53D1\u73B0",
  rulesDeleteTitle: "\u5220\u9664\u89C4\u5219\uFF1F",
  rulesDeleteDescription: "\u5C06\u5220\u9664\u300C{name}\u300D\u3002\u4E66\u67B6\u91CC\u5BF9\u5E94\u7684\u6536\u85CF\u548C\u5386\u53F2\u4E5F\u4F1A\u5220\u9664\u3002",
  rulesDeleteMany: "\u5C06\u5220\u9664 {count} \u6761\u89C4\u5219\u3002\u4E66\u67B6\u91CC\u5BF9\u5E94\u7684\u6536\u85CF\u548C\u5386\u53F2\u4E5F\u4F1A\u5220\u9664\u3002",
  rulesDeleteNamed: "\u5220\u9664 {name}",
  rulesDeleteConfirm: "\u5220\u9664",
  rulesSaved: "\u5DF2\u5BFC\u5165 {count} \u6761\u89C4\u5219\u3002",
  rulesUpdated: "\u5DF2\u66F4\u65B0 {count} \u6761\u89C4\u5219\u3002",
  rulesSavedMixed: "\u5DF2\u5BFC\u5165 {created} \u6761\uFF0C\u66F4\u65B0 {updated} \u6761\u3002",
  rulesNothingSaved: "\u6CA1\u6709\u65B0\u7684\u89C4\u5219\u88AB\u4FDD\u5B58\u3002",
  rulesDeleted: "\u5DF2\u5220\u9664 {name}\u3002",
  rulesBatchEnabled: "\u5DF2\u542F\u7528 {count} \u6761\u3002",
  rulesBatchDisabled: "\u5DF2\u505C\u7528 {count} \u6761\u3002",
  rulesBatchDeleted: "\u5DF2\u5220\u9664 {count} \u6761\u3002",
  rulesKindChanged: "\u5DF2\u628A\u300C{name}\u300D\u6539\u4E3A{kind}\u3002",
  rulesRetry: "\u91CD\u8BD5",
  rulesRejected: "{name}\uFF1A{reason}",
  errNO_RULE: "\u6CA1\u6709\u8BC6\u522B\u5230\u89C4\u5219\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002",
  errEMPTY_PASTE: "\u8BF7\u5148\u7C98\u8D34\u89C4\u5219\u3002",
  errBAD_FORMAT: "\u5BFC\u5165\u683C\u5F0F\u4E0D\u652F\u6301\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002",
  errBAD_JSON: "JSON \u65E0\u6CD5\u89E3\u6790\u3002\u8BF7\u7C98\u8D34\u4EA6\u641C JSON\u3001JSON \u6570\u7EC4\u6216 eso:// \u89C4\u5219\u3002",
  errNOT_RULE: "\u4E0D\u662F\u4EA6\u641C\u89C4\u5219\u3002",
  errESO_DECODE: "eso:// \u89C4\u5219\u65E0\u6CD5\u89E3\u7801\u3002",
  errUNSUPPORTED_TYPE: "\u5185\u5BB9\u7C7B\u578B {type} \u7B2C\u4E00\u7248\u4E0D\u652F\u6301\u3002",
  errURL_INVALID: "\u94FE\u63A5\u65E0\u6548\u3002",
  errURL_PROTOCOL: "\u53EA\u652F\u6301 http \u6216 https \u94FE\u63A5\u3002",
  errURL_DOWNLOAD: "\u65E0\u6CD5\u4E0B\u8F7D\u89C4\u5219\u3002",
  errURL_HTTP: "\u65E0\u6CD5\u4E0B\u8F7D\u89C4\u5219\u3002",
  errRULE_TOO_LARGE: "\u89C4\u5219\u5185\u5BB9\u8FC7\u5927\u3002",
  errURL_EMPTY: "\u94FE\u63A5\u91CC\u6CA1\u6709\u89C4\u5219\u5185\u5BB9\u3002",
  errSOURCE_NOT_FOUND: "\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002",
  errRULE_UNREADABLE: "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u6761\u89C4\u5219\u3002",
  errMISSING_TEXT: "\u8BF7\u63D0\u4EA4\u8981\u5BFC\u5165\u7684\u89C4\u5219\u6587\u672C\u3002",
  errBAD_KIND: "\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u89C6\u9891\u3001\u97F3\u4E50\u91CC\u9009\u62E9\u7C7B\u578B\u3002",
  errMISSING_ID: "\u8BF7\u6307\u5B9A\u6E90\u3002",
  errBAD_ENABLED: "\u8BF7\u6307\u5B9A\u8981\u542F\u7528\u6216\u505C\u7528\u7684\u6E90\u3002",
  errBAD_ACTION: "\u8BF7\u9009\u62E9\u542F\u7528\u3001\u505C\u7528\u6216\u5220\u9664\u3002",
  errBAD_IDS: "\u8BF7\u6307\u5B9A\u6E90\u3002",
  errBAD_REQUEST: "\u8BF7\u6C42\u683C\u5F0F\u4E0D\u6B63\u786E\u3002",
  errLIST_FAILED: "\u65E0\u6CD5\u8BFB\u53D6\u6E90\u5217\u8868\u3002",
  errIMPORT_FAILED: "\u65E0\u6CD5\u5BFC\u5165\u89C4\u5219\u3002",
  errDELETE_FAILED: "\u65E0\u6CD5\u5220\u9664\u89C4\u5219\u3002",
  errENABLE_FAILED: "\u65E0\u6CD5\u66F4\u65B0\u6E90\u7684\u542F\u7528\u72B6\u6001\u3002",
  errBATCH_FAILED: "\u65E0\u6CD5\u66F4\u65B0\u8FD9\u4E9B\u6E90\u3002",
  errKIND_FAILED: "\u65E0\u6CD5\u66F4\u65B0\u89C4\u5219\u7C7B\u578B\u3002",
  errEXPORT_FAILED: "\u65E0\u6CD5\u5BFC\u51FA\u89C4\u5219\u3002",
  settingsSearch: "\u641C\u7D22",
  settingsConcurrency: "\u5E76\u53D1\u6570 {value}",
  settingsConcurrencyLabel: "\u641C\u7D22\u5E76\u53D1\u6570",
  settingsDefaultKind: "\u9ED8\u8BA4\u641C\u7D22\u7C7B\u578B",
  settingsReading: "\u9605\u8BFB",
  settingsFontSize: "\u6B63\u6587\u5B57\u53F7",
  settingsFontSmall: "\u5C0F",
  settingsFontMedium: "\u4E2D",
  settingsFontLarge: "\u5927",
  settingsBackground: "\u80CC\u666F",
  settingsBgDefault: "\u9ED8\u8BA4",
  settingsBgSoft: "\u67D4\u548C",
  settingsBgDark: "\u6697\u8272",
  settingsPlayback: "\u64AD\u653E",
  settingsRate: "\u9ED8\u8BA4\u500D\u901F",
  settingsData: "\u6570\u636E",
  settingsDataHint: "\u89C4\u5219\u3001\u4E66\u67B6\u548C\u8BBE\u7F6E\u4FDD\u5B58\u5728\u8FD9\u4E2A\u76EE\u5F55\u3002\u5378\u8F7D\u63D2\u4EF6\u65F6\u4E0D\u4F1A\u5220\u9664\u8FD9\u4E9B\u6587\u4EF6\u3002",
  settingsDataFallback: "\u6570\u636E\u76EE\u5F55\u7531\u5BBF\u4E3B\u63D0\u4F9B\u3002",
  catalogFavorite: "\u6536\u85CF",
  catalogFavorited: "\u5DF2\u6536\u85CF",
  catalogLoading: "\u6B63\u5728\u52A0\u8F7D\u76EE\u5F55\u2026",
  catalogEmpty: "\u6CA1\u6709\u7AE0\u8282\u3002",
  catalogResumeMarker: "\u7EED\u8BFB",
  catalogResumeLater: "\u7EED\u8BFB\u7684\u7AE0\u8282\u8FD8\u5728\u540E\u9762\uFF0C\u53EF\u4EE5\u52A0\u8F7D\u66F4\u591A\u3002",
  catalogLoadMore: "\u52A0\u8F7D\u66F4\u591A",
  catalogLoadingMore: "\u52A0\u8F7D\u4E2D\u2026",
  catalogContinueNovel: "\u7EE7\u7EED\u9605\u8BFB",
  catalogContinueManga: "\u7EE7\u7EED\u7FFB\u770B",
  catalogContinueVideo: "\u7EE7\u7EED\u89C2\u770B",
  catalogContinueAudio: "\u7EE7\u7EED\u6536\u542C",
  catalogStartNovel: "\u5F00\u59CB\u9605\u8BFB",
  catalogStartManga: "\u5F00\u59CB\u7FFB\u770B",
  catalogStartVideo: "\u5F00\u59CB\u89C2\u770B",
  catalogStartAudio: "\u5F00\u59CB\u6536\u542C",
  catalogOrder: "\u6392\u5E8F",
  catalogOrderAsc: "\u6B63\u5E8F",
  catalogOrderDesc: "\u5012\u5E8F",
  catalogFilter: "\u7B5B\u9009\u7AE0\u8282",
  catalogFilterPlaceholder: "\u641C\u7D22\u7AE0\u8282",
  catalogFilterEmpty: "\u6CA1\u6709\u5339\u914D\u7684\u7AE0\u8282\u3002",
  catalogJumpProgress: "\u56DE\u5230\u8FDB\u5EA6",
  catalogExpand: "\u5C55\u5F00",
  catalogCollapse: "\u6536\u8D77",
  novelFontSize: "\u5B57\u53F7",
  novelLoading: "\u6B63\u5728\u52A0\u8F7D\u6B63\u6587\u2026",
  novelEmpty: "\u8FD9\u4E00\u7AE0\u6CA1\u6709\u6B63\u6587\u3002",
  novelPrev: "\u4E0A\u4E00\u7AE0",
  novelNext: "\u4E0B\u4E00\u7AE0",
  mangaLoading: "\u6B63\u5728\u52A0\u8F7D\u56FE\u7247\u2026",
  mangaEmpty: "\u8FD9\u4E00\u8BDD\u6CA1\u6709\u56FE\u7247\u3002",
  mangaImageFailed: "\u7B2C {index} \u5F20\u56FE\u7247\u52A0\u8F7D\u5931\u8D25",
  mangaRetry: "\u91CD\u8BD5",
  mangaPage: "{current} / {total}",
  mangaEnd: "\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u8BDD\u3002",
  mangaPrev: "\u4E0A\u4E00\u8BDD",
  mangaNext: "\u4E0B\u4E00\u8BDD",
  mediaLoading: "\u6B63\u5728\u83B7\u53D6\u64AD\u653E\u5730\u5740\u2026",
  mediaEmpty: "\u6CA1\u6709\u53EF\u64AD\u653E\u5730\u5740\u3002",
  mediaLines: "\u64AD\u653E\u7EBF\u8DEF",
  mediaLine: "\u7EBF\u8DEF {index}",
  videoPrev: "\u4E0A\u4E00\u96C6",
  videoNext: "\u4E0B\u4E00\u96C6",
  audioPrev: "\u4E0A\u4E00\u9996",
  audioNext: "\u4E0B\u4E00\u9996",
  audioFallbackInitial: "\u58F0",
  chapterOf: "{current} / {total}",
  coverFallback: "\u9605",
  dateAt: "{month}\u6708{day}\u65E5 {hour}:{minute}"
};

// src/client/pages/player-audio.tsx
var import_react4 = __toESM(require("react"), 1);

// src/client/pages/player-video.tsx
var import_react3 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives3 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/ui.tsx
var import_react2 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives2 = require("@deepseek-ai/dsh-client-ui-primitives");
function Cover({
  src,
  title,
  width,
  height,
  className
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: className ? `tdm-cover ${className}` : "tdm-cover", style: { width, height } }, src ? /* @__PURE__ */ import_react2.default.createElement("img", { alt: "", src }) : /* @__PURE__ */ import_react2.default.createElement("span", { style: { fontSize: Math.max(14, Math.floor(width / 4)) } }, title.slice(0, 1) || t("coverFallback")));
}
function Spinner({ size = 16, label }) {
  return /* @__PURE__ */ import_react2.default.createElement("span", { className: "tdm-spin", "aria-hidden": label ? void 0 : true, "aria-label": label, role: label ? "status" : void 0 }, /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives2.IconLoadingOutlineRegular, { size }));
}
function StateView({
  tone,
  label,
  action,
  layout = "block"
}) {
  const Icon = tone === "loading" ? import_dsh_client_ui_primitives2.IconLoadingOutlineRegular : tone === "error" ? import_dsh_client_ui_primitives2.IconWarningOutlineRegular : import_dsh_client_ui_primitives2.IconArchiveOutlineRegular;
  const iconClass = tone === "loading" ? "tdm-spin" : void 0;
  return /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: `tdm-state tdm-state--${tone} tdm-state--${layout}`,
      role: tone === "error" ? "alert" : "status",
      "aria-live": tone === "loading" ? "polite" : void 0,
      "aria-busy": tone === "loading" || void 0
    },
    /* @__PURE__ */ import_react2.default.createElement("span", { className: iconClass, "aria-hidden": "true" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { size: layout === "inline" ? 16 : 22 })),
    /* @__PURE__ */ import_react2.default.createElement("span", { className: "tdm-state__label" }, label),
    action
  );
}
function EmptyState({
  title,
  action,
  icon = "archive"
}) {
  const Icon = icon === "search" ? import_dsh_client_ui_primitives2.IconSearchOutlineRegular : import_dsh_client_ui_primitives2.IconArchiveOutlineRegular;
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-empty", role: "status" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "tdm-empty__icon", "aria-hidden": "true" }, /* @__PURE__ */ import_react2.default.createElement(Icon, { size: 28 })), /* @__PURE__ */ import_react2.default.createElement("p", { className: "tdm-empty__title" }, title), action);
}
function Fault({ children }) {
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-fault", role: "alert" }, /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives2.IconWarningOutlineRegular, { size: 16 }), /* @__PURE__ */ import_react2.default.createElement("span", null, children));
}
function SkeletonList({ rows = 4, plain = false, label }) {
  return /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: "tdm-skeleton-list",
      "aria-hidden": label ? void 0 : true,
      role: label ? "status" : void 0,
      "aria-label": label
    },
    Array.from({ length: rows }, (_, index) => /* @__PURE__ */ import_react2.default.createElement("div", { key: index, className: "tdm-skeleton-row" }, plain ? null : /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-block", style: { width: 56, height: 76 } }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-lines" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-block tdm-skeleton-block--line", style: { width: "62%" } }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-block tdm-skeleton-block--line", style: { width: plain ? "46%" : "40%" } }))))
  );
}
function SkeletonGrid({ cells = 8, tall = true }) {
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-grid", "aria-hidden": "true" }, Array.from({ length: cells }, (_, index) => /* @__PURE__ */ import_react2.default.createElement("div", { key: index, className: "tdm-skeleton-card" }, /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-block", style: { width: "100%", height: tall ? 160 : 84 } }), /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-skeleton-block tdm-skeleton-block--line", style: { width: "78%" } }))));
}
function FadeIn({ children, className }) {
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: ["tdm-fade-in", className].filter(Boolean).join(" ") }, children);
}
function toSegmentedTabs(id, options) {
  return options.map((option) => ({
    value: option.value,
    label: option.label,
    id: `${id}-${option.value}`,
    panelId: `${id}-${option.value}-panel`
  }));
}
function FixedTabs({
  id,
  label,
  value,
  options,
  onChange,
  size = "sm",
  className
}) {
  if (options.length === 0) return null;
  const items = toSegmentedTabs(id, options);
  return /* @__PURE__ */ import_react2.default.createElement(
    import_dsh_client_ui_primitives2.SegmentedTabs,
    {
      label,
      value,
      size,
      className: ["tdm-fixed-tabs", className].filter(Boolean).join(" "),
      items,
      onChange
    }
  );
}
function ScrollTabs({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
  level = "primary",
  showLabel = false
}) {
  const listRef = import_react2.default.useRef(null);
  import_react2.default.useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const active = root.querySelector('[role="tab"][aria-selected="true"]');
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    active?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [value]);
  import_react2.default.useEffect(() => {
    const root = listRef.current;
    if (!root) return;
    const onWheel = (event) => {
      if (root.scrollWidth <= root.clientWidth) return;
      const dominant = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      if (dominant === 0) return;
      const max = root.scrollWidth - root.clientWidth;
      const next = Math.min(max, Math.max(0, root.scrollLeft + dominant));
      if (next === root.scrollLeft) return;
      event.preventDefault();
      root.scrollLeft = next;
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [options.length]);
  if (options.length === 0) return null;
  function onKeyDown(event, index) {
    let next = index;
    if (event.key === "ArrowLeft") next = (index - 1 + options.length) % options.length;
    else if (event.key === "ArrowRight") next = (index + 1) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    const option = options[next];
    if (!option || option.disabled) return;
    onChange(option.value);
    listRef.current?.querySelectorAll('[role="tab"]').item(next)?.focus();
  }
  const tabs = /* @__PURE__ */ import_react2.default.createElement(
    "div",
    {
      className: level === "secondary" ? "tdm-tabs tdm-tabs--secondary" : "tdm-tabs tdm-tabs--primary",
      role: "tablist",
      "aria-label": label,
      id,
      ref: listRef
    },
    options.map((option, index) => {
      const selected = option.value === value;
      return /* @__PURE__ */ import_react2.default.createElement(
        "button",
        {
          key: option.value,
          type: "button",
          role: "tab",
          id: `${id}-${option.value}`,
          "aria-selected": selected,
          "aria-controls": `${id}-${option.value}-panel`,
          tabIndex: selected ? 0 : -1,
          disabled: disabled || option.disabled,
          className: level === "secondary" ? "tdm-tab tdm-tab--secondary" : "tdm-tab tdm-tab--primary",
          onClick: () => {
            if (!selected) onChange(option.value);
          },
          onKeyDown: (event) => onKeyDown(event, index)
        },
        option.label
      );
    })
  );
  if (!showLabel) return tabs;
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: level === "secondary" ? "tdm-tabs-row tdm-tabs-row--secondary" : "tdm-tabs-row" }, /* @__PURE__ */ import_react2.default.createElement("span", { className: "tdm-tabs-row__label", "aria-hidden": "true" }, label), tabs);
}
function IconButton({
  icon,
  label,
  onClick,
  variant = "outline",
  size = "sm",
  disabled,
  busy,
  pressed,
  type = "button",
  className
}) {
  return /* @__PURE__ */ import_react2.default.createElement(
    import_dsh_client_ui_primitives2.Button,
    {
      type,
      variant,
      size,
      disabled: disabled || busy,
      "aria-label": label,
      "aria-pressed": pressed,
      "aria-busy": busy || void 0,
      title: label,
      className: [
        "tdm-icon-btn",
        size === "md" ? "tdm-icon-btn--md" : "",
        pressed ? "tdm-icon-btn--liked" : "",
        className || ""
      ].filter(Boolean).join(" "),
      icon: busy ? /* @__PURE__ */ import_react2.default.createElement(Spinner, { size: size === "md" ? 16 : 14 }) : icon,
      onClick
    }
  );
}
function ChapterNav({
  index,
  total,
  prevLabel,
  nextLabel,
  onPrev,
  onNext
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "tdm-chapter-nav" }, /* @__PURE__ */ import_react2.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: prevLabel,
      disabled: index <= 0,
      icon: /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives2.IconChevronLeftOutlineRegular, { size: 14 }),
      onClick: onPrev
    }
  ), /* @__PURE__ */ import_react2.default.createElement("span", { className: "tdm-muted", "aria-live": "polite" }, t("chapterOf", { current: total === 0 ? 0 : index + 1, total })), /* @__PURE__ */ import_react2.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: nextLabel,
      disabled: index >= total - 1,
      icon: /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives2.IconChevronRightOutlineRegular, { size: 14 }),
      onClick: onNext
    }
  ));
}
function FavoriteButton({
  active,
  busy,
  label,
  onClick
}) {
  return /* @__PURE__ */ import_react2.default.createElement(
    IconButton,
    {
      variant: active ? "primary" : "outline",
      label,
      busy,
      pressed: active,
      icon: /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives2.IconLikeOutlineRegular, { size: 14 }),
      onClick
    }
  );
}
function ResumeMark({ label }) {
  return /* @__PURE__ */ import_react2.default.createElement("span", { className: "tdm-resume-mark", title: label, "aria-label": label }, /* @__PURE__ */ import_react2.default.createElement(import_dsh_client_ui_primitives2.IconPlayOutlineRegular, { size: 12 }));
}
function readingBackgroundClass(mode) {
  if (mode === "soft") return "tdm-root--bg-soft";
  if (mode === "dark") return "tdm-root--bg-dark";
  return "";
}

// src/client/pages/player-video.tsx
var RATES = ["0.75", "1", "1.25", "1.5", "2"];
function VideoPlayer({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react3.default.createElement(
    MediaPlayer,
    {
      shell,
      work,
      chapters,
      index,
      from,
      kind: "video",
      prevLabel: t("videoPrev"),
      nextLabel: t("videoNext")
    }
  );
}
function MediaPlayer({
  shell,
  work,
  chapters,
  index,
  from,
  kind,
  prevLabel,
  nextLabel
}) {
  const { t } = useLocale();
  const chapter = chapters[index];
  const media = import_react3.default.useRef(null);
  const currentRef = import_react3.default.useRef(null);
  const [items, setItems] = import_react3.default.useState(null);
  const [line, setLine] = import_react3.default.useState(0);
  const [error, setError] = import_react3.default.useState(null);
  const [ended, setEnded] = import_react3.default.useState(false);
  import_react3.default.useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    setItems(null);
    setLine(0);
    setError(null);
    setEnded(false);
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [work, chapter]);
  const src = items?.[line] || "";
  import_react3.default.useEffect(() => {
    if (media.current) media.current.playbackRate = shell.settings.playbackRate;
  }, [shell.settings.playbackRate, src]);
  import_react3.default.useEffect(() => {
    const node = currentRef.current;
    const list = node?.closest(".tdm-episode-list");
    if (!node || !(list instanceof HTMLElement)) return;
    const listRect = list.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    if (nodeRect.top < listRect.top) list.scrollTop -= listRect.top - nodeRect.top;
    else if (nodeRect.bottom > listRect.bottom) list.scrollTop += nodeRect.bottom - listRect.bottom;
  }, [index]);
  function openIndex(nextIndex) {
    const next = chapters[nextIndex];
    if (!next) return;
    shell.openChapter({ ...work, progressUrl: next.url, progressName: next.name }, chapters, nextIndex, from);
  }
  const lineOptions = (items || []).map((_, itemIndex) => ({
    value: String(itemIndex),
    label: t("mediaLine", { index: itemIndex + 1 })
  }));
  const rateValue = String(shell.settings.playbackRate);
  const rate = RATES.includes(rateValue) ? rateValue : "1";
  const rateOptions = RATES.map((item) => ({
    value: item,
    label: Number(item).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1")
  }));
  const lines = items && items.length > 1 ? items.length <= 5 ? /* @__PURE__ */ import_react3.default.createElement(
    FixedTabs,
    {
      id: "tdm-media-line",
      label: t("mediaLines"),
      size: "sm",
      value: String(line),
      options: lineOptions,
      onChange: (value) => setLine(Number(value))
    }
  ) : /* @__PURE__ */ import_react3.default.createElement(
    ScrollTabs,
    {
      id: "tdm-media-line-tabs",
      label: t("mediaLines"),
      value: String(line),
      options: lineOptions,
      onChange: (value) => setLine(Number(value))
    }
  ) : null;
  const episodes = /* @__PURE__ */ import_react3.default.createElement("ol", { className: "tdm-episode-list", "aria-label": t("chapterOf", { current: index + 1, total: chapters.length }) }, chapters.map((item, itemIndex) => {
    const current = itemIndex === index;
    return /* @__PURE__ */ import_react3.default.createElement("li", { key: `${item.url}-${itemIndex}` }, /* @__PURE__ */ import_react3.default.createElement(
      "button",
      {
        ref: current ? currentRef : void 0,
        type: "button",
        className: "tdm-chapter",
        "aria-current": current ? "true" : void 0,
        onClick: () => openIndex(itemIndex)
      },
      item.cover ? /* @__PURE__ */ import_react3.default.createElement(
        Cover,
        {
          src: item.cover,
          title: item.name,
          width: kind === "video" ? 72 : 40,
          height: kind === "video" ? 40 : 40
        }
      ) : null,
      /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-chapter__body" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-chapter__title" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-dimmed" }, itemIndex + 1), /* @__PURE__ */ import_react3.default.createElement("span", null, item.name)), item.time ? /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-chapter__time" }, item.time) : null)
    ));
  }));
  const stage = src ? /* @__PURE__ */ import_react3.default.createElement(FadeIn, null, /* @__PURE__ */ import_react3.default.createElement("div", { className: kind === "audio" ? "tdm-media-stage tdm-media-stage--audio" : "tdm-media-stage" }, kind === "video" ? /* @__PURE__ */ import_react3.default.createElement(
    "video",
    {
      key: src,
      ref: (node) => {
        media.current = node;
      },
      src,
      controls: true,
      autoPlay: true,
      onEnded: () => setEnded(true),
      onPlay: () => setEnded(false),
      onLoadedMetadata: (event) => {
        event.currentTarget.playbackRate = shell.settings.playbackRate;
      }
    }
  ) : /* @__PURE__ */ import_react3.default.createElement(
    "audio",
    {
      key: src,
      ref: (node) => {
        media.current = node;
      },
      src,
      controls: true,
      autoPlay: true,
      onLoadedMetadata: (event) => {
        event.currentTarget.playbackRate = shell.settings.playbackRate;
      }
    }
  ))) : null;
  if (kind === "audio") {
    return /* @__PURE__ */ import_react3.default.createElement("article", { className: "tdm-page tdm-page--listen" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-audio-hero" }, /* @__PURE__ */ import_react3.default.createElement(Cover, { src: work.cover, title: work.name || t("audioFallbackInitial"), width: 180, height: 180 }), /* @__PURE__ */ import_react3.default.createElement("h2", { className: "tdm-section-title", style: { fontSize: 18 } }, chapter?.name || work.name), /* @__PURE__ */ import_react3.default.createElement("p", { className: "tdm-muted", style: { margin: 0 } }, [work.name, work.author, work.sourceName].filter(Boolean).join(" \xB7 "))), error ? /* @__PURE__ */ import_react3.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react3.default.createElement(StateView, { tone: "loading", label: t("mediaLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react3.default.createElement(StateView, { tone: "empty", label: t("mediaEmpty") }) : null, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-transport" }, /* @__PURE__ */ import_react3.default.createElement(
      IconButton,
      {
        variant: "outline",
        label: prevLabel,
        disabled: index <= 0,
        icon: /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives3.IconChevronLeftOutlineRegular, { size: 14 }),
        onClick: () => openIndex(index - 1)
      }
    ), /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-transport__media" }, stage), /* @__PURE__ */ import_react3.default.createElement(
      IconButton,
      {
        variant: "outline",
        label: nextLabel,
        disabled: index >= chapters.length - 1,
        icon: /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives3.IconChevronRightOutlineRegular, { size: 14 }),
        onClick: () => openIndex(index + 1)
      }
    )), /* @__PURE__ */ import_react3.default.createElement(
      FixedTabs,
      {
        id: "tdm-player-rate",
        label: t("settingsRate"),
        size: "sm",
        value: rate,
        options: rateOptions,
        onChange: (value) => {
          void shell.updateSettings({ playbackRate: Number(value) });
        }
      }
    ), lines, episodes);
  }
  return /* @__PURE__ */ import_react3.default.createElement("article", { className: "tdm-page tdm-page--watch" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-player-layout tdm-player-layout--video" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-player-main" }, /* @__PURE__ */ import_react3.default.createElement("h2", { className: "tdm-section-title", style: { fontSize: 18 } }, chapter?.name || work.name), error ? /* @__PURE__ */ import_react3.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react3.default.createElement(StateView, { tone: "loading", label: t("mediaLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react3.default.createElement(StateView, { tone: "empty", label: t("mediaEmpty") }) : null, stage, /* @__PURE__ */ import_react3.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react3.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: prevLabel,
      disabled: index <= 0,
      icon: /* @__PURE__ */ import_react3.default.createElement(import_dsh_client_ui_primitives3.IconChevronLeftOutlineRegular, { size: 14 }),
      onClick: () => openIndex(index - 1)
    }
  ), /* @__PURE__ */ import_react3.default.createElement(
    import_dsh_client_ui_primitives3.Button,
    {
      variant: ended && index < chapters.length - 1 ? "primary" : "outline",
      className: ended && index < chapters.length - 1 ? "tdm-next-emphasis" : void 0,
      disabled: index >= chapters.length - 1,
      onClick: () => openIndex(index + 1)
    },
    nextLabel
  ), /* @__PURE__ */ import_react3.default.createElement("span", { className: "tdm-muted", "aria-live": "polite" }, t("chapterOf", { current: chapters.length === 0 ? 0 : index + 1, total: chapters.length }))), /* @__PURE__ */ import_react3.default.createElement(
    FixedTabs,
    {
      id: "tdm-player-rate",
      label: t("settingsRate"),
      size: "sm",
      value: rate,
      options: rateOptions,
      onChange: (value) => {
        void shell.updateSettings({ playbackRate: Number(value) });
      }
    }
  ), lines), episodes));
}

// src/client/pages/player-audio.tsx
function AudioPlayer({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  return /* @__PURE__ */ import_react4.default.createElement(
    MediaPlayer,
    {
      shell,
      work,
      chapters,
      index,
      from,
      kind: "audio",
      prevLabel: t("audioPrev"),
      nextLabel: t("audioNext")
    }
  );
}

// src/client/pages/catalog.tsx
var import_react5 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives4 = require("@deepseek-ai/dsh-client-ui-primitives");

// src/client/types.ts
var KIND_KEY = {
  manga: "kindManga",
  novel: "kindNovel",
  video: "kindVideo",
  audio: "kindAudio"
};
var TITLE_KEY = {
  library: "titleLibrary",
  search: "titleSearch",
  novel: "titleNovel",
  manga: "titleManga",
  video: "titleVideo",
  audio: "titleAudio",
  rules: "titleRules",
  settings: "titleSettings",
  catalog: "titleCatalog",
  "read-novel": "titleReadNovel",
  "read-manga": "titleReadManga",
  "play-video": "titlePlayVideo",
  "play-audio": "titlePlayAudio"
};
var FONT_PX = {
  small: 16,
  medium: 19,
  large: 23
};
function workFromHit(hit) {
  return {
    sourceId: hit.sourceId,
    sourceName: hit.sourceName,
    kind: hit.kind,
    url: hit.url,
    name: hit.name,
    author: hit.author,
    cover: hit.cover,
    host: hit.host,
    progressUrl: "",
    progressName: "",
    description: hit.description.trim() || void 0
  };
}

// src/client/pages/catalog.tsx
var CONTINUE_KEY = {
  novel: "catalogContinueNovel",
  manga: "catalogContinueManga",
  video: "catalogContinueVideo",
  audio: "catalogContinueAudio"
};
var START_KEY = {
  novel: "catalogStartNovel",
  manga: "catalogStartManga",
  video: "catalogStartVideo",
  audio: "catalogStartAudio"
};
function CatalogPage({
  shell,
  work,
  from,
  resume
}) {
  const { t } = useLocale();
  const [chapters, setChapters] = import_react5.default.useState(null);
  const [page, setPage] = import_react5.default.useState(1);
  const [hasMore, setHasMore] = import_react5.default.useState(false);
  const [error, setError] = import_react5.default.useState(null);
  const [favorite, setFavorite] = import_react5.default.useState(false);
  const [busy, setBusy] = import_react5.default.useState(false);
  const [loadingMore, setLoadingMore] = import_react5.default.useState(false);
  const [order, setOrder] = import_react5.default.useState("asc");
  const [query, setQuery] = import_react5.default.useState("");
  const [synopsisOpen, setSynopsisOpen] = import_react5.default.useState(false);
  const [synopsisOverflow, setSynopsisOverflow] = import_react5.default.useState(false);
  const resumed = import_react5.default.useRef(false);
  const progressRef = import_react5.default.useRef(null);
  const synopsisRef = import_react5.default.useRef(null);
  const [jumpToken, setJumpToken] = import_react5.default.useState(0);
  import_react5.default.useEffect(() => {
    api("/library", {
      method: "POST",
      body: JSON.stringify({ action: "visit", entry: work })
    }).catch(() => {
    });
  }, [work]);
  import_react5.default.useEffect(() => {
    let cancelled = false;
    api("/library").then((body) => {
      if (!cancelled) {
        setFavorite((body.favorites || []).some((item) => item.sourceId === work.sourceId && item.url === work.url));
      }
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [work.sourceId, work.url]);
  import_react5.default.useEffect(() => {
    let cancelled = false;
    setError(null);
    if (page === 1) setChapters(null);
    else setLoadingMore(true);
    api("/chapters", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: work.url, page })
    }).then((body) => {
      if (cancelled) return;
      const next = body.chapters || [];
      setChapters((current) => page === 1 ? next : dedupeChapters([...current || [], ...next]));
      setHasMore(Boolean(body.hasMore));
    }).catch((err) => {
      if (!cancelled) {
        if (page === 1) setChapters([]);
        setHasMore(false);
        setError(err instanceof Error ? err.message : String(err));
      }
    }).finally(() => {
      if (!cancelled) setLoadingMore(false);
    });
    return () => {
      cancelled = true;
    };
  }, [work.sourceId, work.url, page]);
  import_react5.default.useEffect(() => {
    if (!resume || resumed.current || !chapters || chapters.length === 0) return;
    const index = chapters.findIndex((chapter) => chapter.url === work.progressUrl);
    if (index < 0) return;
    resumed.current = true;
    shell.openChapter(work, chapters, index, from);
  }, [resume, chapters, work, from, shell]);
  const description = work.description?.trim() || "";
  import_react5.default.useLayoutEffect(() => {
    const node = synopsisRef.current;
    if (!node || !description || synopsisOpen) return;
    setSynopsisOverflow(node.scrollHeight > node.clientHeight + 1);
  }, [description, synopsisOpen]);
  import_react5.default.useEffect(() => {
    if (!jumpToken) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    progressRef.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
  }, [jumpToken]);
  async function toggleFavorite() {
    setBusy(true);
    setError(null);
    const next = !favorite;
    setFavorite(next);
    try {
      if (!next) {
        await api("/library", {
          method: "POST",
          body: JSON.stringify({ action: "unfavorite", sourceId: work.sourceId, url: work.url })
        });
      } else {
        await api("/library", {
          method: "POST",
          body: JSON.stringify({ action: "favorite", entry: work })
        });
      }
    } catch (err) {
      setFavorite(!next);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  function openAt(index) {
    if (!chapters || !chapters[index]) return;
    const chapter = chapters[index];
    shell.openChapter({ ...work, progressUrl: chapter.url, progressName: chapter.name }, chapters, index, from);
  }
  const progressIndex = chapters?.findIndex((chapter) => chapter.url === work.progressUrl) ?? -1;
  const progressChapter = progressIndex >= 0 ? chapters?.[progressIndex] : void 0;
  const cover = work.kind === "video" ? { width: 200, height: 112 } : work.kind === "audio" ? { width: 140, height: 140 } : { width: 120, height: 168 };
  const showThumb = work.kind === "video" || work.kind === "manga";
  const needle = query.trim().toLowerCase();
  const listed = import_react5.default.useMemo(() => {
    if (!chapters) return [];
    const rows = chapters.map((chapter, index) => ({ chapter, index })).filter((item) => {
      if (!needle) return true;
      return item.chapter.name.toLowerCase().includes(needle) || item.chapter.time.toLowerCase().includes(needle);
    });
    return order === "asc" ? rows : [...rows].reverse();
  }, [chapters, needle, order]);
  const actionLabel = progressChapter ? t(CONTINUE_KEY[work.kind]) : t(START_KEY[work.kind]);
  return /* @__PURE__ */ import_react5.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react5.default.createElement("div", { className: "tdm-catalog-hero" }, /* @__PURE__ */ import_react5.default.createElement(Cover, { src: work.cover, title: work.name, width: cover.width, height: cover.height }), /* @__PURE__ */ import_react5.default.createElement("div", { className: "tdm-catalog-hero__meta" }, /* @__PURE__ */ import_react5.default.createElement("h2", { className: "tdm-catalog-hero__title" }, work.name), /* @__PURE__ */ import_react5.default.createElement("p", { className: "tdm-muted", style: { margin: 0 } }, [work.author, work.sourceName, t(KIND_KEY[work.kind])].filter(Boolean).join(" \xB7 ")), description ? /* @__PURE__ */ import_react5.default.createElement("div", null, /* @__PURE__ */ import_react5.default.createElement(
    "p",
    {
      ref: synopsisRef,
      className: synopsisOpen ? "tdm-synopsis" : "tdm-synopsis tdm-synopsis--clamp"
    },
    description
  ), synopsisOverflow || synopsisOpen ? /* @__PURE__ */ import_react5.default.createElement(import_dsh_client_ui_primitives4.Button, { variant: "ghost", size: "sm", onClick: () => setSynopsisOpen((current) => !current) }, synopsisOpen ? t("catalogCollapse") : t("catalogExpand")) : null) : null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "tdm-catalog-actions" }, /* @__PURE__ */ import_react5.default.createElement(
    import_dsh_client_ui_primitives4.Button,
    {
      variant: "primary",
      disabled: !chapters || chapters.length === 0,
      onClick: () => openAt(progressChapter ? progressIndex : 0)
    },
    actionLabel
  ), /* @__PURE__ */ import_react5.default.createElement(
    FavoriteButton,
    {
      active: favorite,
      busy,
      label: favorite ? t("catalogFavorited") : t("catalogFavorite"),
      onClick: () => void toggleFavorite()
    }
  )), progressChapter ? /* @__PURE__ */ import_react5.default.createElement("p", { className: "tdm-muted", style: { margin: 0 } }, progressChapter.name) : null)), error ? /* @__PURE__ */ import_react5.default.createElement(Fault, null, error) : null, chapters === null ? /* @__PURE__ */ import_react5.default.createElement(SkeletonList, { rows: 6 }) : chapters.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(StateView, { tone: "empty", label: t("catalogEmpty") }) : /* @__PURE__ */ import_react5.default.createElement(FadeIn, null, /* @__PURE__ */ import_react5.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react5.default.createElement(
    FixedTabs,
    {
      id: "tdm-catalog-order",
      label: t("catalogOrder"),
      size: "sm",
      value: order,
      options: [
        { value: "asc", label: t("catalogOrderAsc") },
        { value: "desc", label: t("catalogOrderDesc") }
      ],
      onChange: setOrder
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    import_dsh_client_ui_primitives4.Input,
    {
      className: "tdm-grow",
      "aria-label": t("catalogFilter"),
      placeholder: t("catalogFilterPlaceholder"),
      value: query,
      onChange: (event) => setQuery(event.target.value)
    }
  ), /* @__PURE__ */ import_react5.default.createElement(
    import_dsh_client_ui_primitives4.Button,
    {
      variant: "outline",
      size: "sm",
      disabled: progressIndex < 0,
      onClick: () => {
        setQuery("");
        setOrder("asc");
        setJumpToken((token) => token + 1);
      }
    },
    t("catalogJumpProgress")
  )), listed.length === 0 ? /* @__PURE__ */ import_react5.default.createElement(StateView, { tone: "empty", label: t("catalogFilterEmpty") }) : /* @__PURE__ */ import_react5.default.createElement("ol", { className: "tdm-chapter-list" }, listed.map(({ chapter, index }) => {
    const current = index === progressIndex;
    const thumb = showThumb && chapter.cover ? { width: work.kind === "video" ? 72 : 40, height: work.kind === "video" ? 40 : 56 } : null;
    return /* @__PURE__ */ import_react5.default.createElement("li", { key: `${chapter.url}-${index}` }, /* @__PURE__ */ import_react5.default.createElement(
      "button",
      {
        ref: current ? progressRef : void 0,
        type: "button",
        className: "tdm-chapter",
        "aria-current": current ? "true" : void 0,
        onClick: () => openAt(index)
      },
      thumb ? /* @__PURE__ */ import_react5.default.createElement(Cover, { src: chapter.cover, title: chapter.name, width: thumb.width, height: thumb.height }) : null,
      /* @__PURE__ */ import_react5.default.createElement("span", { className: "tdm-chapter__body" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "tdm-chapter__title" }, /* @__PURE__ */ import_react5.default.createElement("span", { className: "tdm-dimmed" }, index + 1), /* @__PURE__ */ import_react5.default.createElement("span", null, chapter.name)), chapter.time ? /* @__PURE__ */ import_react5.default.createElement("span", { className: "tdm-chapter__time" }, chapter.time) : null),
      current ? /* @__PURE__ */ import_react5.default.createElement(ResumeMark, { label: t("catalogResumeMarker") }) : null
    ));
  }))), resume && work.progressUrl && chapters && progressIndex < 0 ? /* @__PURE__ */ import_react5.default.createElement(StateView, { tone: "loading", label: t("catalogResumeLater"), layout: "inline" }) : null, hasMore ? /* @__PURE__ */ import_react5.default.createElement(
    import_dsh_client_ui_primitives4.Button,
    {
      variant: "outline",
      disabled: loadingMore,
      "aria-busy": loadingMore || void 0,
      icon: loadingMore ? /* @__PURE__ */ import_react5.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => setPage((current) => current + 1)
    },
    t("catalogLoadMore")
  ) : null);
}
function dedupeChapters(chapters) {
  const seen = /* @__PURE__ */ new Set();
  return chapters.filter((chapter) => {
    if (seen.has(chapter.url)) return false;
    seen.add(chapter.url);
    return true;
  });
}

// src/client/pages/discover.tsx
var import_react6 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives5 = require("@deepseek-ai/dsh-client-ui-primitives");
function DiscoverPage({ kind, shell, from, active = true }) {
  const { t } = useLocale();
  const [sources, setSources] = import_react6.default.useState(null);
  const [sourceId, setSourceId] = import_react6.default.useState("");
  const [groups, setGroups] = import_react6.default.useState([]);
  const [value, setValue] = import_react6.default.useState("");
  const [items, setItems] = import_react6.default.useState(null);
  const [page, setPage] = import_react6.default.useState(1);
  const [hasMore, setHasMore] = import_react6.default.useState(false);
  const [error, setError] = import_react6.default.useState(null);
  const [busy, setBusy] = import_react6.default.useState(false);
  const shellRef = import_react6.default.useRef(shell);
  shellRef.current = shell;
  import_react6.default.useEffect(() => {
    if (!active) return;
    let cancelled = false;
    api("/sources").then((body) => {
      if (cancelled) return;
      const usable = (body.sources || []).filter((source) => source.enabled && source.kind === kind && !source.browserRequired);
      const pending = shellRef.current.pendingDiscoverId;
      setSources(usable);
      setSourceId((current) => {
        if (pending && usable.some((source) => source.id === pending)) return pending;
        if (current && usable.some((source) => source.id === current)) return current;
        return usable[0]?.id || "";
      });
    }).catch((err) => {
      if (!cancelled) {
        setSources([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [kind, active]);
  import_react6.default.useEffect(() => {
    if (!active || !sources) return;
    const pending = shell.pendingDiscoverId;
    if (!pending) return;
    if (sources.some((source) => source.id === pending)) setSourceId(pending);
    shell.clearPendingDiscover();
  }, [active, sources, shell]);
  import_react6.default.useEffect(() => {
    if (!sourceId) {
      setGroups([]);
      setValue("");
      setItems(null);
      return;
    }
    let cancelled = false;
    setBusy(true);
    setError(null);
    setValue("");
    setItems(null);
    setPage(1);
    setHasMore(false);
    api("/discover-map", {
      method: "POST",
      body: JSON.stringify({ sourceId })
    }).then((body) => {
      if (cancelled) return;
      const next = body.groups || [];
      setGroups(next);
      setValue(next[0]?.pairs[0]?.value || "");
      if (next.length === 0) setItems([]);
    }).catch((err) => {
      if (!cancelled) {
        setGroups([]);
        setValue("");
        setItems([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    }).finally(() => {
      if (!cancelled) setBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [sourceId]);
  import_react6.default.useEffect(() => {
    if (!sourceId || !value) return;
    let cancelled = false;
    setBusy(true);
    setError(null);
    if (page === 1) setItems(null);
    api("/discover", {
      method: "POST",
      body: JSON.stringify({ sourceId, value, page })
    }).then((body) => {
      if (cancelled) return;
      const next = body.items || [];
      setItems((current) => page === 1 ? next : [...current || [], ...next]);
      setHasMore(Boolean(body.hasMore));
    }).catch((err) => {
      if (!cancelled) {
        if (page === 1) setItems([]);
        setHasMore(false);
        setError(err instanceof Error ? err.message : String(err));
      }
    }).finally(() => {
      if (!cancelled) setBusy(false);
    });
    return () => {
      cancelled = true;
    };
  }, [sourceId, value, page]);
  const options = groups.flatMap((group) => group.pairs.map((pair) => ({
    label: groups.length > 1 ? `${group.name} / ${pair.name}` : pair.name,
    value: pair.value
  })));
  const coverHeight = kind === "video" ? 84 : kind === "audio" ? 132 : 186;
  const tall = kind !== "video";
  if (sources === null) {
    return /* @__PURE__ */ import_react6.default.createElement(StateView, { tone: "loading", label: t("discoverLoadingSources", { kind: t(KIND_KEY[kind]) }) });
  }
  if (sources.length === 0) {
    return /* @__PURE__ */ import_react6.default.createElement(
      EmptyState,
      {
        title: t("discoverNoSources", { kind: t(KIND_KEY[kind]) }),
        action: /* @__PURE__ */ import_react6.default.createElement(import_dsh_client_ui_primitives5.Button, { variant: "primary", size: "sm", onClick: () => shell.go("rules") }, t("goRules"))
      }
    );
  }
  return /* @__PURE__ */ import_react6.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react6.default.createElement("div", { className: "tdm-tabs-stack" }, /* @__PURE__ */ import_react6.default.createElement(
    ScrollTabs,
    {
      id: "tdm-discover-source",
      label: t("discoverSource"),
      value: sourceId,
      level: "primary",
      disabled: busy && items === null,
      onChange: setSourceId,
      options: sources.map((source) => ({ value: source.id, label: source.name }))
    }
  ), options.length > 0 ? /* @__PURE__ */ import_react6.default.createElement(
    ScrollTabs,
    {
      id: "tdm-discover-category",
      label: t("discoverCategory"),
      value,
      level: "secondary",
      disabled: busy && items === null,
      onChange: (next) => {
        setValue(next);
        setPage(1);
      },
      options
    }
  ) : null), error ? /* @__PURE__ */ import_react6.default.createElement(Fault, null, error) : null, /* @__PURE__ */ import_react6.default.createElement("div", { className: "tdm-content-shell", id: `tdm-discover-source-${sourceId}-panel` }, busy && items === null ? /* @__PURE__ */ import_react6.default.createElement(SkeletonGrid, { cells: 8, tall }) : null, items && items.length === 0 && !error ? /* @__PURE__ */ import_react6.default.createElement(
    StateView,
    {
      tone: "empty",
      label: groups.length === 0 ? t("discoverNoMap") : t("discoverEmpty")
    }
  ) : null, items && items.length > 0 ? /* @__PURE__ */ import_react6.default.createElement(FadeIn, null, /* @__PURE__ */ import_react6.default.createElement("ul", { className: "tdm-cover-grid" }, items.map((item, index) => /* @__PURE__ */ import_react6.default.createElement("li", { key: `${item.url}-${index}` }, /* @__PURE__ */ import_react6.default.createElement(
    "button",
    {
      type: "button",
      className: "tdm-cover-card",
      onClick: () => shell.openWork(workFromHit(item), from)
    },
    /* @__PURE__ */ import_react6.default.createElement(Cover, { src: item.cover, title: item.name, width: 140, height: coverHeight }),
    /* @__PURE__ */ import_react6.default.createElement("span", { className: "tdm-cover-card__title" }, item.name),
    item.author ? /* @__PURE__ */ import_react6.default.createElement("span", { className: "tdm-muted" }, item.author) : null
  ))))) : null), hasMore ? /* @__PURE__ */ import_react6.default.createElement(
    import_dsh_client_ui_primitives5.Button,
    {
      variant: "outline",
      disabled: busy,
      "aria-busy": busy || void 0,
      icon: busy ? /* @__PURE__ */ import_react6.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => setPage((current) => current + 1)
    },
    t("discoverNextPage")
  ) : null);
}

// src/client/pages/library.tsx
var import_react7 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives6 = require("@deepseek-ai/dsh-client-ui-primitives");
function LibraryPage({ shell, from, active = true }) {
  const { t } = useLocale();
  const [tab, setTab] = import_react7.default.useState("favorites");
  const [favorites, setFavorites] = import_react7.default.useState(null);
  const [history, setHistory] = import_react7.default.useState(null);
  const [error, setError] = import_react7.default.useState(null);
  const [pendingKey, setPendingKey] = import_react7.default.useState(null);
  const [clearing, setClearing] = import_react7.default.useState(false);
  const [confirmClear, setConfirmClear] = import_react7.default.useState(false);
  import_react7.default.useEffect(() => {
    if (!active) return;
    let cancelled = false;
    api("/library").then((body) => {
      if (cancelled) return;
      setFavorites(body.favorites);
      setHistory(body.history);
    }).catch((err) => {
      if (!cancelled) {
        setFavorites([]);
        setHistory([]);
        setError(err instanceof Error ? err.message : String(err));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [active]);
  async function removeHistory(entry) {
    const key = `${entry.sourceId}:${entry.url}`;
    setPendingKey(key);
    setError(null);
    try {
      const body = await api("/library", {
        method: "POST",
        body: JSON.stringify({ action: "remove-history", sourceId: entry.sourceId, url: entry.url })
      });
      setFavorites(body.favorites);
      setHistory(body.history);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setPendingKey(null);
    }
  }
  async function clearHistory() {
    setClearing(true);
    setError(null);
    try {
      const body = await api("/library", {
        method: "POST",
        body: JSON.stringify({ action: "clear-history" })
      });
      setFavorites(body.favorites);
      setHistory(body.history);
      setConfirmClear(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setClearing(false);
    }
  }
  const rows = tab === "favorites" ? favorites : history;
  return /* @__PURE__ */ import_react7.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react7.default.createElement(
    FixedTabs,
    {
      id: "tdm-library-tab",
      label: t("libraryTabs"),
      value: tab,
      onChange: setTab,
      size: "sm",
      className: "tdm-fixed-tabs--compact",
      options: [
        { value: "favorites", label: t("libraryFavorites") },
        { value: "history", label: t("libraryHistory") }
      ]
    }
  ), tab === "history" && (history?.length || 0) > 0 ? /* @__PURE__ */ import_react7.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: t("libraryClearHistory"),
      busy: clearing,
      icon: /* @__PURE__ */ import_react7.default.createElement(import_dsh_client_ui_primitives6.IconTrashOutlineRegular, { size: 14 }),
      onClick: () => setConfirmClear(true)
    }
  ) : null), error ? /* @__PURE__ */ import_react7.default.createElement(Fault, null, error) : null, /* @__PURE__ */ import_react7.default.createElement("div", { id: `tdm-library-tab-${tab}-panel`, role: "tabpanel", "aria-labelledby": `tdm-library-tab-${tab}` }, rows === null ? /* @__PURE__ */ import_react7.default.createElement(SkeletonList, { rows: 5 }) : rows.length === 0 ? /* @__PURE__ */ import_react7.default.createElement(
    EmptyState,
    {
      title: tab === "favorites" ? t("libraryEmptyFavorites") : t("libraryEmptyHistory"),
      icon: tab === "favorites" ? "archive" : "search",
      action: /* @__PURE__ */ import_react7.default.createElement(import_dsh_client_ui_primitives6.Button, { variant: "primary", size: "sm", onClick: () => shell.go("search") }, t("goSearch"))
    }
  ) : /* @__PURE__ */ import_react7.default.createElement(FadeIn, null, /* @__PURE__ */ import_react7.default.createElement("ul", { className: "tdm-row-list" }, rows.map((entry) => {
    const key = `${entry.sourceId}:${entry.url}`;
    const rowBusy = pendingKey === key;
    return /* @__PURE__ */ import_react7.default.createElement("li", { key }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-row tdm-row--static" }, /* @__PURE__ */ import_react7.default.createElement(Cover, { src: entry.cover, title: entry.name, width: 56, height: 76 }), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-row__body" }, /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-row__title" }, entry.name), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-row__meta" }, t(KIND_KEY[entry.kind]), " \xB7 ", entry.sourceName || t("libraryUnknownSource"), entry.progressName ? ` \xB7 ${t("libraryProgress", { name: entry.progressName })}` : ""), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-dimmed" }, formatWhen(entry.openedAt, t))), /* @__PURE__ */ import_react7.default.createElement("div", { className: "tdm-row__actions" }, /* @__PURE__ */ import_react7.default.createElement(
      IconButton,
      {
        variant: "primary",
        label: entry.progressUrl ? t("resume") : t("open"),
        icon: /* @__PURE__ */ import_react7.default.createElement(import_dsh_client_ui_primitives6.IconPlayOutlineRegular, { size: 14 }),
        onClick: () => shell.openWork(entry, from, Boolean(entry.progressUrl))
      }
    ), tab === "history" ? /* @__PURE__ */ import_react7.default.createElement(
      IconButton,
      {
        variant: "ghost",
        label: t("libraryDeleteHistory"),
        busy: rowBusy,
        icon: /* @__PURE__ */ import_react7.default.createElement(import_dsh_client_ui_primitives6.IconTrashOutlineRegular, { size: 14 }),
        onClick: () => void removeHistory(entry)
      }
    ) : null)));
  })))), /* @__PURE__ */ import_react7.default.createElement(
    import_dsh_client_ui_primitives6.Modal,
    {
      open: confirmClear,
      onClose: () => {
        if (!clearing) setConfirmClear(false);
      },
      title: t("libraryClearTitle"),
      closeLabel: t("close"),
      tone: "warning",
      description: t("libraryClearDescription"),
      footer: /* @__PURE__ */ import_react7.default.createElement(import_react7.default.Fragment, null, /* @__PURE__ */ import_react7.default.createElement(import_dsh_client_ui_primitives6.Button, { variant: "ghost", disabled: clearing, onClick: () => setConfirmClear(false) }, t("cancel")), /* @__PURE__ */ import_react7.default.createElement(
        import_dsh_client_ui_primitives6.Button,
        {
          variant: "primary",
          disabled: clearing,
          icon: clearing ? /* @__PURE__ */ import_react7.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => void clearHistory()
        },
        t("libraryClearConfirm")
      ))
    }
  ));
}
function formatWhen(iso, t) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return t("dateAt", {
    month: date.getMonth() + 1,
    day: date.getDate(),
    hour: String(date.getHours()).padStart(2, "0"),
    minute: String(date.getMinutes()).padStart(2, "0")
  });
}

// src/client/pages/reader-novel.tsx
var import_react8 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives7 = require("@deepseek-ai/dsh-client-ui-primitives");
function NovelReader({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  const chapter = chapters[index];
  const articleRef = import_react8.default.useRef(null);
  const scrollMemory = import_react8.default.useRef(0);
  const [items, setItems] = import_react8.default.useState(null);
  const [error, setError] = import_react8.default.useState(null);
  import_react8.default.useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    setItems(null);
    setError(null);
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [work, chapter]);
  import_react8.default.useEffect(() => {
    const scroller = articleRef.current?.closest(".tdm-page-slot");
    if (!(scroller instanceof HTMLElement)) return;
    scroller.scrollTop = 0;
    scrollMemory.current = 0;
    const onScroll = () => {
      scrollMemory.current = scroller.scrollTop;
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [chapter?.url]);
  import_react8.default.useEffect(() => {
    if (!items || scrollMemory.current <= 0) return;
    const scroller = articleRef.current?.closest(".tdm-page-slot");
    if (scroller instanceof HTMLElement) scroller.scrollTop = scrollMemory.current;
  }, [items]);
  function shift(delta) {
    const next = index + delta;
    if (!chapters[next]) return;
    shell.openChapter(work, chapters, next, from);
  }
  const fontOptions = [
    { value: "small", label: t("settingsFontSmall") },
    { value: "medium", label: t("settingsFontMedium") },
    { value: "large", label: t("settingsFontLarge") }
  ];
  const backgroundOptions = [
    { value: "default", label: t("settingsBgDefault") },
    { value: "soft", label: t("settingsBgSoft") },
    { value: "dark", label: t("settingsBgDark") }
  ];
  return /* @__PURE__ */ import_react8.default.createElement("article", { ref: articleRef, className: "tdm-page tdm-page--reader" }, /* @__PURE__ */ import_react8.default.createElement("div", { className: "tdm-read-tools" }, /* @__PURE__ */ import_react8.default.createElement(
    FixedTabs,
    {
      id: "tdm-novel-font",
      label: t("novelFontSize"),
      size: "sm",
      value: shell.settings.fontSize,
      options: fontOptions,
      onChange: (value) => {
        void shell.updateSettings({ fontSize: value });
      }
    }
  ), /* @__PURE__ */ import_react8.default.createElement(
    FixedTabs,
    {
      id: "tdm-novel-bg",
      label: t("settingsBackground"),
      size: "sm",
      value: shell.settings.readingBackground,
      options: backgroundOptions,
      onChange: (value) => {
        void shell.updateSettings({ readingBackground: value });
      }
    }
  )), error ? /* @__PURE__ */ import_react8.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react8.default.createElement(StateView, { tone: "loading", label: t("novelLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react8.default.createElement(StateView, { tone: "empty", label: t("novelEmpty") }) : null, items && items.length > 0 ? /* @__PURE__ */ import_react8.default.createElement(FadeIn, null, /* @__PURE__ */ import_react8.default.createElement("h2", { className: "tdm-novel-title" }, chapter?.name || work.name), /* @__PURE__ */ import_react8.default.createElement("div", { className: "tdm-novel-body", style: { fontSize: FONT_PX[shell.settings.fontSize] } }, items.map((paragraph, paragraphIndex) => /* @__PURE__ */ import_react8.default.createElement("p", { key: paragraphIndex }, paragraph))), /* @__PURE__ */ import_react8.default.createElement("div", { className: "tdm-chapter-end" }, /* @__PURE__ */ import_react8.default.createElement(
    import_dsh_client_ui_primitives7.Button,
    {
      variant: "primary",
      disabled: index >= chapters.length - 1,
      onClick: () => shift(1)
    },
    t("novelNext")
  ))) : null, /* @__PURE__ */ import_react8.default.createElement(
    ChapterNav,
    {
      index,
      total: chapters.length,
      prevLabel: t("novelPrev"),
      nextLabel: t("novelNext"),
      onPrev: () => shift(-1),
      onNext: () => shift(1)
    }
  ));
}

// src/client/pages/reader-manga.tsx
var import_react9 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives8 = require("@deepseek-ai/dsh-client-ui-primitives");
function MangaReader({
  shell,
  work,
  chapters,
  index,
  from
}) {
  const { t } = useLocale();
  const chapter = chapters[index];
  const nextChapter = chapters[index + 1];
  const articleRef = import_react9.default.useRef(null);
  const [items, setItems] = import_react9.default.useState(null);
  const [error, setError] = import_react9.default.useState(null);
  const [broken, setBroken] = import_react9.default.useState({});
  const [retries, setRetries] = import_react9.default.useState({});
  const [pageIndex, setPageIndex] = import_react9.default.useState(0);
  import_react9.default.useEffect(() => {
    if (!chapter) return;
    let cancelled = false;
    setItems(null);
    setError(null);
    setBroken({});
    setRetries({});
    setPageIndex(0);
    api("/content", {
      method: "POST",
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then((body) => {
      if (!cancelled) setItems(body.items || []);
    }).catch((err) => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err));
    });
    api("/library", {
      method: "POST",
      body: JSON.stringify({
        action: "open",
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, [work, chapter]);
  import_react9.default.useEffect(() => {
    const root = articleRef.current?.closest(".tdm-page-slot");
    const flow = articleRef.current?.querySelector(".tdm-manga-flow");
    if (!(root instanceof HTMLElement) || !flow || !items || items.length === 0) return;
    const pages = flow.querySelectorAll("[data-manga-page]");
    if (pages.length === 0) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (!visible) return;
      const next = Number(visible.target.dataset.mangaPage);
      if (!Number.isNaN(next)) setPageIndex(next);
    }, { root, threshold: [0.35, 0.6] });
    pages.forEach((page) => observer.observe(page));
    return () => observer.disconnect();
  }, [items, broken, retries]);
  function shift(delta) {
    const next = index + delta;
    if (!chapters[next]) return;
    shell.openChapter(work, chapters, next, from);
  }
  function retry(imageIndex) {
    setBroken((current) => ({ ...current, [imageIndex]: false }));
    setRetries((current) => ({ ...current, [imageIndex]: (current[imageIndex] || 0) + 1 }));
  }
  return /* @__PURE__ */ import_react9.default.createElement("article", { ref: articleRef, className: "tdm-page tdm-page--manga" }, items && items.length > 0 ? /* @__PURE__ */ import_react9.default.createElement("div", { className: "tdm-manga-pager", "aria-live": "polite" }, /* @__PURE__ */ import_react9.default.createElement("span", null, t("mangaPage", { current: pageIndex + 1, total: items.length }))) : null, /* @__PURE__ */ import_react9.default.createElement("h2", { className: "tdm-section-title", style: { fontSize: 18 } }, chapter?.name || work.name), error ? /* @__PURE__ */ import_react9.default.createElement(Fault, null, error) : null, items === null && !error ? /* @__PURE__ */ import_react9.default.createElement(StateView, { tone: "loading", label: t("mangaLoading") }) : null, items && items.length === 0 ? /* @__PURE__ */ import_react9.default.createElement(StateView, { tone: "empty", label: t("mangaEmpty") }) : null, items && items.length > 0 ? /* @__PURE__ */ import_react9.default.createElement(FadeIn, null, /* @__PURE__ */ import_react9.default.createElement("div", { className: "tdm-manga-flow" }, items.map((src, imageIndex) => broken[imageIndex] ? /* @__PURE__ */ import_react9.default.createElement("div", { key: `${src}-${imageIndex}`, className: "tdm-manga-fail", "data-manga-page": imageIndex }, /* @__PURE__ */ import_react9.default.createElement(
    StateView,
    {
      tone: "error",
      label: t("mangaImageFailed", { index: imageIndex + 1 }),
      layout: "inline"
    }
  ), /* @__PURE__ */ import_react9.default.createElement(import_dsh_client_ui_primitives8.Button, { variant: "outline", size: "sm", onClick: () => retry(imageIndex) }, t("mangaRetry"))) : /* @__PURE__ */ import_react9.default.createElement(
    "img",
    {
      key: `${src}-${retries[imageIndex] || 0}`,
      "data-manga-page": imageIndex,
      alt: "",
      src,
      onError: () => setBroken((current) => ({ ...current, [imageIndex]: true }))
    }
  ))), /* @__PURE__ */ import_react9.default.createElement("section", { className: "tdm-chapter-bridge", "aria-label": t("mangaNext") }, /* @__PURE__ */ import_react9.default.createElement("p", { className: "tdm-muted" }, chapter?.name || work.name), nextChapter ? /* @__PURE__ */ import_react9.default.createElement("p", { className: "tdm-row__title" }, nextChapter.name) : /* @__PURE__ */ import_react9.default.createElement("p", { className: "tdm-muted" }, t("mangaEnd")), nextChapter ? /* @__PURE__ */ import_react9.default.createElement(import_dsh_client_ui_primitives8.Button, { variant: "primary", onClick: () => shift(1) }, t("mangaNext")) : null)) : null, /* @__PURE__ */ import_react9.default.createElement(
    ChapterNav,
    {
      index,
      total: chapters.length,
      prevLabel: t("mangaPrev"),
      nextLabel: t("mangaNext"),
      onPrev: () => shift(-1),
      onNext: () => shift(1)
    }
  ));
}

// src/client/pages/rules.tsx
var import_react10 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives9 = require("@deepseek-ai/dsh-client-ui-primitives");
var KINDS = ["manga", "novel", "video", "audio"];
var STATUSES = ["all", "enabled", "disabled", "script", "unsupported"];
function RulesPage({ shell, active = true }) {
  const { t, pushToast } = useLocale();
  const [sources, setSources] = import_react10.default.useState(null);
  const [loadError, setLoadError] = import_react10.default.useState(null);
  const [filter, setFilter] = import_react10.default.useState("all");
  const [status, setStatus] = import_react10.default.useState("all");
  const [query, setQuery] = import_react10.default.useState("");
  const [text, setText] = import_react10.default.useState("");
  const [kind, setKind] = import_react10.default.useState("");
  const [pending, setPending] = import_react10.default.useState(null);
  const [importError, setImportError] = import_react10.default.useState(null);
  const [importBusy, setImportBusy] = import_react10.default.useState(false);
  const [actionBusy, setActionBusy] = import_react10.default.useState(false);
  const [rowBusy, setRowBusy] = import_react10.default.useState(null);
  const [scriptOpen, setScriptOpen] = import_react10.default.useState(false);
  const [importOpen, setImportOpen] = import_react10.default.useState(false);
  const [selected, setSelected] = import_react10.default.useState([]);
  const [deleteIds, setDeleteIds] = import_react10.default.useState(null);
  const [detail, setDetail] = import_react10.default.useState(null);
  const importTouched = import_react10.default.useRef(false);
  const fileRef = import_react10.default.useRef(null);
  const textRef = import_react10.default.useRef(null);
  const explain = import_react10.default.useCallback((err) => {
    if (err instanceof ApiError && err.code) {
      if (err.code === "UNSUPPORTED_TYPE") {
        const type = err.message.match(/\d+/)?.[0] ?? "";
        const translated2 = t("errUNSUPPORTED_TYPE", { type });
        if (translated2 !== "errUNSUPPORTED_TYPE") return translated2;
      }
      const key = `err${err.code}`;
      const translated = t(key);
      if (translated !== key) return translated;
    }
    return err instanceof Error ? err.message : String(err);
  }, [t]);
  const rejectionText = import_react10.default.useCallback((item) => {
    let reason = item.reason;
    if (item.code === "UNSUPPORTED_TYPE") {
      const type = item.reason.match(/\d+/)?.[0] ?? "";
      const translated = t("errUNSUPPORTED_TYPE", { type });
      if (translated !== "errUNSUPPORTED_TYPE") reason = translated;
    } else if (item.code) {
      const key = `err${item.code}`;
      const translated = t(key);
      if (translated !== key) reason = translated;
    }
    return t("rulesRejected", { name: item.name, reason });
  }, [t]);
  const load = import_react10.default.useCallback(() => {
    let cancelled = false;
    api("/sources").then((body) => {
      if (cancelled) return;
      setSources(Array.isArray(body.sources) ? body.sources : []);
      setLoadError(null);
    }).catch((err) => {
      if (!cancelled) setLoadError(explain(err));
    });
    return () => {
      cancelled = true;
    };
  }, [explain]);
  import_react10.default.useEffect(() => {
    if (!active) return;
    return load();
  }, [active, load]);
  import_react10.default.useEffect(() => {
    if (importTouched.current || sources === null) return;
    setImportOpen(sources.length === 0);
  }, [sources]);
  import_react10.default.useEffect(() => {
    if (!sources) return;
    const ids = new Set(sources.map((source) => source.id));
    setSelected((current) => current.filter((id) => ids.has(id)));
  }, [sources]);
  function openImport() {
    importTouched.current = true;
    setImportOpen(true);
    window.setTimeout(() => textRef.current?.focus(), 0);
  }
  function shownKind(item) {
    return item.kind ?? (kind || null);
  }
  function previewLine(item) {
    const picked = shownKind(item);
    const parts = [item.name];
    parts.push(picked ? t(KIND_KEY[picked]) : t("rulesPendingKind"));
    if (item.hasScript) parts.push(t("rulesHasScript"));
    if (item.browserRequired) parts.push(t("rulesUnsupported"));
    if (item.replacing) parts.push(t("rulesWillReplace"));
    if (item.willAdd) parts.push(t("rulesWillAdd"));
    return parts.join(" \xB7 ");
  }
  async function submitImport(confirmed, sourceText = text) {
    const payload = sourceText.replace(/^\uFEFF/, "");
    setText(payload);
    setImportBusy(true);
    setImportError(null);
    try {
      const body = await api("/sources/import", {
        method: "POST",
        body: JSON.stringify({ text: payload, kind: kind || void 0, confirmed })
      });
      const waiting = body.needsConfirm || body.needsKind;
      if (Array.isArray(body.sources)) setSources(body.sources);
      const updated = body.updated || 0;
      const created = body.saved.length - updated;
      if (body.saved.length > 0) {
        if (updated > 0 && created > 0) pushToast(t("rulesSavedMixed", { created, updated }), "success");
        else if (updated > 0) pushToast(t("rulesUpdated", { count: updated }), "success");
        else pushToast(t("rulesSaved", { count: body.saved.length }), "success");
      } else if (!waiting && body.rejected.length === 0) {
        pushToast(t("rulesNothingSaved"));
      }
      if (!waiting && body.rejected.length === 0 && body.saved.length > 0) {
        setText("");
        setKind("");
        setPending(null);
        setScriptOpen(false);
      } else {
        setPending(waiting || body.rejected.length > 0 ? body : null);
        setScriptOpen(Boolean(body.needsConfirm && !confirmed));
      }
    } catch (err) {
      setImportError(explain(err));
    } finally {
      setImportBusy(false);
    }
  }
  async function runBatch(action, ids) {
    setActionBusy(true);
    try {
      const body = await api("/sources/batch", {
        method: "POST",
        body: JSON.stringify({ action, ids })
      });
      setSources(body.sources);
      setSelected((current) => current.filter((id) => !ids.includes(id)));
      setDeleteIds(null);
      if (detail && ids.includes(detail.summary.id) && action === "delete") setDetail(null);
      const key = action === "enable" ? "rulesBatchEnabled" : action === "disable" ? "rulesBatchDisabled" : "rulesBatchDeleted";
      pushToast(t(key, { count: ids.length }), "success");
    } catch (err) {
      pushToast(explain(err));
      load();
    } finally {
      setActionBusy(false);
    }
  }
  async function toggle(source, enabled) {
    setRowBusy(source.id);
    setSources((current) => (current || []).map((item) => item.id === source.id ? { ...item, enabled } : item));
    try {
      const body = await api("/sources/enabled", {
        method: "POST",
        body: JSON.stringify({ id: source.id, enabled })
      });
      setSources(body.sources);
    } catch (err) {
      setSources((current) => (current || []).map((item) => item.id === source.id ? { ...item, enabled: !enabled } : item));
      pushToast(explain(err));
    } finally {
      setRowBusy(null);
    }
  }
  async function openDetail(source) {
    setDetail({ summary: source, rule: null });
    setActionBusy(true);
    try {
      const body = await api("/sources/rule", {
        method: "POST",
        body: JSON.stringify({ id: source.id })
      });
      setDetail(body);
    } catch (err) {
      setDetail(null);
      pushToast(explain(err));
    } finally {
      setActionBusy(false);
    }
  }
  async function changeKind(source, next) {
    if (next === source.kind) return;
    setActionBusy(true);
    try {
      const body = await api("/sources/kind", {
        method: "POST",
        body: JSON.stringify({ id: source.id, kind: next })
      });
      setSources(body.sources);
      const updated = body.sources.find((item) => item.id === source.id);
      setDetail((current) => current && current.summary.id === source.id ? { ...current, summary: updated || { ...current.summary, kind: next }, rule: current.rule ? { ...current.rule, contentType: contentTypeOf(next) } : current.rule } : current);
      pushToast(t("rulesKindChanged", { name: source.name, kind: t(KIND_KEY[next]) }), "success");
    } catch (err) {
      pushToast(explain(err));
    } finally {
      setActionBusy(false);
    }
  }
  async function exportSelected(ids) {
    setActionBusy(true);
    try {
      const body = await api("/sources/export", {
        method: "POST",
        body: JSON.stringify({ ids })
      });
      const blob = new Blob([`${JSON.stringify(body.rules, null, 2)}
`], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "rules.json";
      link.click();
      URL.revokeObjectURL(url);
      pushToast(t("rulesExported", { count: body.rules.length }), "success");
    } catch (err) {
      pushToast(explain(err));
    } finally {
      setActionBusy(false);
    }
  }
  function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === "string" ? reader.result : "";
      importTouched.current = true;
      setImportOpen(true);
      void submitImport(false, raw);
    };
    reader.readAsText(file);
  }
  const list = sources ?? [];
  const needle = query.trim().toLowerCase();
  const searched = list.filter((source) => {
    if (!needle) return true;
    return [source.name, source.host, source.author].some((value) => (value || "").toLowerCase().includes(needle));
  });
  const kindMatched = searched.filter((source) => filter === "all" || source.kind === filter);
  const visible = kindMatched.filter((source) => {
    if (status === "enabled") return source.enabled;
    if (status === "disabled") return !source.enabled;
    if (status === "script") return source.hasScript;
    if (status === "unsupported") return source.browserRequired;
    return true;
  });
  const kindCounts = countBy(searched, (source) => source.kind);
  const filterOptions = [
    { value: "all", label: t("rulesCountLabel", { label: t("kindAll"), count: searched.length }) },
    ...KINDS.map((item) => ({
      value: item,
      label: t("rulesCountLabel", { label: t(KIND_KEY[item]), count: kindCounts[item] || 0 })
    }))
  ];
  const statusCounts = {
    all: kindMatched.length,
    enabled: kindMatched.filter((source) => source.enabled).length,
    disabled: kindMatched.filter((source) => !source.enabled).length,
    script: kindMatched.filter((source) => source.hasScript).length,
    unsupported: kindMatched.filter((source) => source.browserRequired).length
  };
  const statusLabels = {
    all: t("rulesStatusAll"),
    enabled: t("rulesEnabled"),
    disabled: t("rulesDisabled"),
    script: t("rulesHasScript"),
    unsupported: t("rulesUnsupported")
  };
  const statusOptions = STATUSES.map((item) => ({
    value: item,
    label: t("rulesCountLabel", { label: statusLabels[item], count: statusCounts[item] })
  }));
  const allVisibleSelected = visible.length > 0 && visible.every((source) => selected.includes(source.id));
  const scriptItems = (pending?.preview || []).filter((item) => item.hasScript);
  const deleteNames = (deleteIds || []).map((id) => list.find((source) => source.id === id)?.name || id);
  function kindPicker(id) {
    return /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-tabs tdm-tabs--primary", role: "tablist", "aria-label": t("rulesKindGroup"), id }, KINDS.map((item) => /* @__PURE__ */ import_react10.default.createElement(
      "button",
      {
        key: item,
        type: "button",
        role: "tab",
        "aria-selected": kind === item,
        className: "tdm-tab tdm-tab--primary",
        onClick: () => setKind(item)
      },
      t(KIND_KEY[item])
    )));
  }
  return /* @__PURE__ */ import_react10.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-import" }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "tdm-section-title" }, t("rulesImport")), /* @__PURE__ */ import_react10.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      variant: "ghost",
      size: "sm",
      onClick: () => {
        importTouched.current = true;
        setImportOpen((current) => !current);
      }
    },
    importOpen ? t("rulesImportHide") : t("rulesImportShow")
  )), importOpen ? /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement(
    "textarea",
    {
      ref: textRef,
      className: "tdm-field",
      value: text,
      onChange: (event) => {
        const next = event.target.value;
        setText(next);
        setPending(null);
        setScriptOpen(false);
        setImportError(null);
        if (next.trim() === "") setKind("");
      },
      placeholder: t("rulesImportPlaceholder"),
      "aria-label": t("rulesImportLabel"),
      rows: 3
    }
  ), /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-read-tools" }, /* @__PURE__ */ import_react10.default.createElement(
    import_dsh_client_ui_primitives9.Button,
    {
      variant: "primary",
      disabled: importBusy || text.trim() === "",
      icon: importBusy ? /* @__PURE__ */ import_react10.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => {
        if (pending?.needsConfirm && !scriptOpen) {
          setScriptOpen(true);
          return;
        }
        void submitImport(pending?.needsConfirm === true);
      }
    },
    pending?.needsConfirm ? t("rulesImportConfirm") : t("rulesImportAction")
  ), /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "outline", disabled: importBusy, onClick: () => fileRef.current?.click() }, t("rulesImportFile")), /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      ref: fileRef,
      type: "file",
      accept: ".json,application/json,text/plain,.txt",
      hidden: true,
      onChange: onFile
    }
  )), pending && (pending.preview.length > 0 || pending.rejected.length > 0 || pending.needsKind) ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-preview" }, pending.needsKind ? kindPicker("tdm-rules-kind") : null, pending.preview.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("ul", { className: "tdm-muted", style: { margin: 0, paddingLeft: 18 } }, pending.preview.slice(0, 12).map((item, index) => /* @__PURE__ */ import_react10.default.createElement("li", { key: `${item.name}-${index}` }, previewLine(item))), pending.preview.length > 12 ? /* @__PURE__ */ import_react10.default.createElement("li", null, t("rulesMorePreview", { count: pending.preview.length - 12 })) : null) : null, pending.rejected.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("ul", { className: "tdm-error-list" }, pending.rejected.map((item, index) => /* @__PURE__ */ import_react10.default.createElement("li", { key: `${item.name}-${index}` }, rejectionText(item)))) : null) : null, importError ? /* @__PURE__ */ import_react10.default.createElement(Fault, null, importError) : null) : null), /* @__PURE__ */ import_react10.default.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12 } }, /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-toolbar-row" }, /* @__PURE__ */ import_react10.default.createElement("h2", { className: "tdm-section-title" }, t("rulesImported")), visible.length > 0 ? /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      className: "tdm-check",
      type: "checkbox",
      checked: allVisibleSelected,
      "aria-label": t("rulesSelectAll"),
      onChange: () => {
        setSelected((current) => {
          const visibleIds = visible.map((source) => source.id);
          if (allVisibleSelected) return current.filter((id) => !visibleIds.includes(id));
          return [.../* @__PURE__ */ new Set([...current, ...visibleIds])];
        });
      }
    }
  ) : null, /* @__PURE__ */ import_react10.default.createElement(
    "input",
    {
      className: "tdm-field tdm-field--line",
      type: "search",
      value: query,
      placeholder: t("rulesSearchPlaceholder"),
      "aria-label": t("rulesSearchLabel"),
      onChange: (event) => setQuery(event.target.value)
    }
  )), /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-tabs-stack" }, /* @__PURE__ */ import_react10.default.createElement(
    FixedTabs,
    {
      id: "tdm-rules-filter",
      label: t("rulesFilter"),
      value: filter,
      onChange: setFilter,
      options: filterOptions
    }
  ), /* @__PURE__ */ import_react10.default.createElement(
    FixedTabs,
    {
      id: "tdm-rules-status",
      label: t("rulesStatus"),
      value: status,
      onChange: setStatus,
      options: statusOptions
    }
  )), selected.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-read-tools" }, /* @__PURE__ */ import_react10.default.createElement("span", { className: "tdm-muted" }, t("rulesSelected", { count: selected.length })), /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", disabled: actionBusy, onClick: () => void runBatch("enable", selected) }, t("rulesEnableSelected")), /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", disabled: actionBusy, onClick: () => void runBatch("disable", selected) }, t("rulesDisableSelected")), /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", disabled: actionBusy, onClick: () => setDeleteIds(selected) }, t("delete")), /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", disabled: actionBusy, onClick: () => void exportSelected(selected) }, t("rulesExport"))) : null, loadError && sources ? /* @__PURE__ */ import_react10.default.createElement(Fault, null, loadError) : null, sources === null && loadError ? /* @__PURE__ */ import_react10.default.createElement(
    StateView,
    {
      tone: "error",
      label: loadError,
      action: /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", onClick: () => load() }, t("rulesRetry"))
    }
  ) : null, sources === null && !loadError ? /* @__PURE__ */ import_react10.default.createElement(SkeletonList, { rows: 4, plain: true, label: t("rulesLoading") }) : null, sources && visible.length === 0 ? /* @__PURE__ */ import_react10.default.createElement(
    EmptyState,
    {
      title: sources.length === 0 ? t("rulesEmptyAll") : query || status !== "all" ? t("rulesEmptyFilter") : t("rulesEmptyKind"),
      action: sources.length === 0 ? /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "primary", size: "sm", onClick: openImport }, t("rulesImportShow")) : void 0
    }
  ) : null, sources && visible.length > 0 ? /* @__PURE__ */ import_react10.default.createElement(FadeIn, null, /* @__PURE__ */ import_react10.default.createElement("ul", { className: "tdm-row-list" }, visible.map((source) => {
    const toggling = rowBusy === source.id;
    const meta = [source.host, source.author].filter(Boolean).join(" \xB7 ");
    return /* @__PURE__ */ import_react10.default.createElement("li", { key: source.id, className: source.enabled ? "tdm-source-row" : "tdm-source-row tdm-source-row--off" }, /* @__PURE__ */ import_react10.default.createElement(
      "input",
      {
        className: "tdm-check",
        type: "checkbox",
        checked: selected.includes(source.id),
        "aria-label": t("rulesSelect", { name: source.name }),
        onChange: () => {
          setSelected((current) => current.includes(source.id) ? current.filter((id) => id !== source.id) : [...current, source.id]);
        }
      }
    ), /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-source-row__main" }, /* @__PURE__ */ import_react10.default.createElement("button", { type: "button", className: "tdm-text-button", onClick: () => void openDetail(source) }, source.name), meta ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-source-row__meta" }, meta) : null), /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-source-row__tags" }, filter === "all" ? /* @__PURE__ */ import_react10.default.createElement("span", { className: "tdm-tag" }, t(KIND_KEY[source.kind])) : null, source.hasScript ? /* @__PURE__ */ import_react10.default.createElement("span", { className: "tdm-tag" }, t("rulesHasScript")) : null, source.browserRequired ? /* @__PURE__ */ import_react10.default.createElement("span", { className: "tdm-tag tdm-tag--warn" }, t("rulesUnsupported")) : null), /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-source-row__actions" }, source.enabled && !source.browserRequired ? /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "ghost", onClick: () => {
      setDetail(null);
      shell.openDiscover(source.kind, source.id);
    } }, t("rulesGoDiscover")) : null, toggling ? /* @__PURE__ */ import_react10.default.createElement(Spinner, { size: 14, label: t("loading") }) : /* @__PURE__ */ import_react10.default.createElement(
      import_dsh_client_ui_primitives9.Switch,
      {
        checked: source.enabled,
        disabled: Boolean(rowBusy) || actionBusy,
        label: `${t(source.enabled ? "rulesEnabled" : "rulesDisabled")} ${source.name}`,
        onChange: (enabled) => void toggle(source, enabled)
      }
    ), /* @__PURE__ */ import_react10.default.createElement(
      IconButton,
      {
        variant: "ghost",
        label: t("rulesDeleteNamed", { name: source.name }),
        disabled: actionBusy,
        icon: /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.IconTrashOutlineRegular, { size: 14 }),
        onClick: () => setDeleteIds([source.id])
      }
    )));
  }))) : null), /* @__PURE__ */ import_react10.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: scriptOpen,
      onClose: () => {
        if (!importBusy) setScriptOpen(false);
      },
      title: t("rulesScriptTitle"),
      closeLabel: t("close"),
      tone: "warning",
      description: t("rulesScriptWarning"),
      footer: /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", disabled: importBusy, onClick: () => setScriptOpen(false) }, t("cancel")), /* @__PURE__ */ import_react10.default.createElement(
        import_dsh_client_ui_primitives9.Button,
        {
          variant: "primary",
          disabled: importBusy,
          icon: importBusy ? /* @__PURE__ */ import_react10.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => void submitImport(true)
        },
        t("rulesImportConfirm")
      ))
    },
    /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-preview" }, pending?.needsKind ? kindPicker("tdm-rules-kind-modal") : null, scriptItems.length > 0 ? /* @__PURE__ */ import_react10.default.createElement("ul", { className: "tdm-muted", style: { margin: 0, paddingLeft: 18 } }, scriptItems.slice(0, 12).map((item, index) => /* @__PURE__ */ import_react10.default.createElement("li", { key: `${item.name}-${index}` }, previewLine(item))), scriptItems.length > 12 ? /* @__PURE__ */ import_react10.default.createElement("li", null, t("rulesMorePreview", { count: scriptItems.length - 12 })) : null) : null)
  ), /* @__PURE__ */ import_react10.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: Boolean(deleteIds),
      onClose: () => {
        if (!actionBusy) setDeleteIds(null);
      },
      title: t("rulesDeleteTitle"),
      closeLabel: t("close"),
      tone: "warning",
      description: deleteIds && deleteIds.length === 1 ? t("rulesDeleteDescription", { name: deleteNames[0] || "" }) : t("rulesDeleteMany", { count: deleteIds?.length || 0 }),
      footer: /* @__PURE__ */ import_react10.default.createElement(import_react10.default.Fragment, null, /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", disabled: actionBusy, onClick: () => setDeleteIds(null) }, t("cancel")), /* @__PURE__ */ import_react10.default.createElement(
        import_dsh_client_ui_primitives9.Button,
        {
          variant: "primary",
          disabled: actionBusy || !deleteIds?.length,
          icon: actionBusy ? /* @__PURE__ */ import_react10.default.createElement(Spinner, { size: 14 }) : void 0,
          onClick: () => deleteIds && void runBatch("delete", deleteIds)
        },
        t("rulesDeleteConfirm")
      ))
    }
  ), /* @__PURE__ */ import_react10.default.createElement(
    import_dsh_client_ui_primitives9.Modal,
    {
      open: Boolean(detail),
      onClose: () => {
        if (!actionBusy) setDetail(null);
      },
      title: detail?.summary.name || t("rulesDetail"),
      closeLabel: t("close"),
      footer: /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { variant: "ghost", disabled: actionBusy, onClick: () => setDetail(null) }, t("close"))
    },
    detail ? /* @__PURE__ */ import_react10.default.createElement("div", { className: "tdm-preview" }, detail.summary.host || detail.summary.author ? /* @__PURE__ */ import_react10.default.createElement("p", { className: "tdm-muted", style: { margin: 0 } }, [detail.summary.host, detail.summary.author].filter(Boolean).join(" \xB7 ")) : null, /* @__PURE__ */ import_react10.default.createElement(
      FixedTabs,
      {
        id: "tdm-rules-detail-kind",
        label: t("rulesKindGroup"),
        value: detail.summary.kind,
        onChange: (next) => void changeKind(detail.summary, next),
        options: KINDS.map((item) => ({ value: item, label: t(KIND_KEY[item]) }))
      }
    ), detail.summary.enabled && !detail.summary.browserRequired ? /* @__PURE__ */ import_react10.default.createElement(import_dsh_client_ui_primitives9.Button, { size: "sm", variant: "outline", onClick: () => {
      const target = detail.summary;
      setDetail(null);
      shell.openDiscover(target.kind, target.id);
    } }, t("rulesGoDiscover")) : null, detail.rule ? /* @__PURE__ */ import_react10.default.createElement("pre", { className: "tdm-rule-json" }, JSON.stringify(detail.rule, null, 2)) : /* @__PURE__ */ import_react10.default.createElement(Spinner, { size: 16, label: t("loading") })) : null
  ));
}
function countBy(sources, pick) {
  const counts = {};
  for (const source of sources) {
    const key = pick(source);
    counts[key] = (counts[key] || 0) + 1;
  }
  return counts;
}
function contentTypeOf(kind) {
  if (kind === "manga") return 0;
  if (kind === "novel") return 1;
  if (kind === "video") return 2;
  return 3;
}

// src/client/pages/search.tsx
var import_react11 = __toESM(require("react"), 1);
var import_dsh_client_ui_primitives10 = require("@deepseek-ai/dsh-client-ui-primitives");
var SCOPES = ["all", "novel", "manga", "video", "audio"];
var ORDER = ["novel", "manga", "video", "audio"];
function SearchPage({ shell, from }) {
  const { t } = useLocale();
  const [keyword, setKeyword] = import_react11.default.useState("");
  const [scope, setScope] = import_react11.default.useState(shell.settings.defaultSearchKind);
  const [groups, setGroups] = import_react11.default.useState(null);
  const [errors, setErrors] = import_react11.default.useState([]);
  const [page, setPage] = import_react11.default.useState(1);
  const [hasMore, setHasMore] = import_react11.default.useState(false);
  const [busy, setBusy] = import_react11.default.useState(false);
  const [error, setError] = import_react11.default.useState(null);
  async function runSearch(nextPage = 1) {
    const text = keyword.trim();
    if (!text) {
      setError(t("searchNeedKeyword"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const body = await api("/search", {
        method: "POST",
        body: JSON.stringify({ keyword: text, kind: scope === "all" ? void 0 : scope, page: nextPage })
      });
      setGroups((current) => nextPage === 1 || !current ? body.groups : mergeGroups(current, body.groups));
      setErrors((current) => nextPage === 1 ? body.errors || [] : [...current, ...body.errors || []]);
      setHasMore(Boolean(body.hasMore));
      setPage(nextPage);
    } catch (err) {
      if (nextPage === 1) setGroups(null);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }
  const visible = scope === "all" ? ORDER : ORDER.filter((kind) => kind === scope);
  const scopeOptions = SCOPES.map((item) => ({
    value: item,
    label: item === "all" ? t("kindAll") : t(KIND_KEY[item])
  }));
  const searching = busy && page === 1;
  return /* @__PURE__ */ import_react11.default.createElement("section", { className: "tdm-page" }, /* @__PURE__ */ import_react11.default.createElement(
    "form",
    {
      className: "tdm-search-form",
      onSubmit: (event) => {
        event.preventDefault();
        void runSearch(1);
      }
    },
    /* @__PURE__ */ import_react11.default.createElement(
      import_dsh_client_ui_primitives10.Input,
      {
        className: "tdm-grow",
        "aria-label": t("searchKeyword"),
        value: keyword,
        onChange: (event) => setKeyword(event.target.value),
        placeholder: t("searchPlaceholder"),
        disabled: busy,
        icon: /* @__PURE__ */ import_react11.default.createElement(import_dsh_client_ui_primitives10.IconSearchOutlineRegular, { size: 14 })
      }
    ),
    /* @__PURE__ */ import_react11.default.createElement(
      IconButton,
      {
        type: "submit",
        variant: "primary",
        label: t("searchSubmit"),
        busy: searching,
        disabled: busy,
        icon: /* @__PURE__ */ import_react11.default.createElement(import_dsh_client_ui_primitives10.IconSearchOutlineRegular, { size: 14 })
      }
    )
  ), /* @__PURE__ */ import_react11.default.createElement(
    FixedTabs,
    {
      id: "tdm-search-scope",
      label: t("searchScope"),
      value: scope,
      onChange: setScope,
      options: scopeOptions
    }
  ), error ? /* @__PURE__ */ import_react11.default.createElement(Fault, null, error) : null, groups === null && !busy ? /* @__PURE__ */ import_react11.default.createElement(EmptyState, { title: t("searchHint"), icon: "search" }) : null, searching ? /* @__PURE__ */ import_react11.default.createElement(SkeletonList, { rows: 4 }) : null, groups && !searching ? /* @__PURE__ */ import_react11.default.createElement(FadeIn, null, visible.map((kind) => {
    const rows = groups[kind] || [];
    return /* @__PURE__ */ import_react11.default.createElement("div", { key: kind, id: `tdm-search-scope-${scope}-panel`, style: { marginBottom: 16 } }, /* @__PURE__ */ import_react11.default.createElement("h2", { className: "tdm-section-title" }, t("searchGroupCount", { kind: t(KIND_KEY[kind]), count: rows.length })), rows.length === 0 ? /* @__PURE__ */ import_react11.default.createElement(StateView, { tone: "empty", label: t("searchEmptyGroup"), layout: "inline" }) : /* @__PURE__ */ import_react11.default.createElement("ul", { className: "tdm-row-list" }, rows.map((hit, index) => /* @__PURE__ */ import_react11.default.createElement("li", { key: `${hit.sourceId}-${hit.url}-${index}` }, /* @__PURE__ */ import_react11.default.createElement(
      "button",
      {
        type: "button",
        className: "tdm-row",
        onClick: () => shell.openWork(workFromHit(hit), from)
      },
      /* @__PURE__ */ import_react11.default.createElement(Cover, { src: hit.cover, title: hit.name, width: 48, height: 64 }),
      /* @__PURE__ */ import_react11.default.createElement("span", { className: "tdm-row__body" }, /* @__PURE__ */ import_react11.default.createElement("span", { className: "tdm-row__title" }, hit.name), /* @__PURE__ */ import_react11.default.createElement("span", { className: "tdm-row__meta" }, [hit.author, hit.sourceName, hit.chapter].filter(Boolean).join(" \xB7 ")))
    )))));
  })) : null, errors.length > 0 ? /* @__PURE__ */ import_react11.default.createElement("ul", { className: "tdm-error-list", "aria-live": "polite" }, errors.map((item, index) => /* @__PURE__ */ import_react11.default.createElement("li", { key: `${item.sourceName}-${index}` }, t("searchSourceError", { source: item.sourceName, message: item.message })))) : null, hasMore ? /* @__PURE__ */ import_react11.default.createElement(
    import_dsh_client_ui_primitives10.Button,
    {
      variant: "outline",
      disabled: busy,
      "aria-busy": busy || void 0,
      icon: busy ? /* @__PURE__ */ import_react11.default.createElement(Spinner, { size: 14 }) : void 0,
      onClick: () => void runSearch(page + 1)
    },
    t("searchNextPage")
  ) : null);
}
function mergeGroups(current, next) {
  const merged = { ...current };
  for (const kind of ORDER) merged[kind] = [...current[kind] || [], ...next?.[kind] || []];
  return merged;
}

// src/client/pages/settings.tsx
var import_react12 = __toESM(require("react"), 1);
var RATES2 = ["0.75", "1", "1.25", "1.5", "2"];
function SettingsPage({ shell }) {
  const { t } = useLocale();
  const { settings } = shell;
  const [error, setError] = import_react12.default.useState(null);
  async function patch(next) {
    setError(null);
    try {
      await shell.updateSettings(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }
  const scopeOptions = [
    { value: "all", label: t("kindAll") },
    { value: "novel", label: t(KIND_KEY.novel) },
    { value: "manga", label: t(KIND_KEY.manga) },
    { value: "video", label: t(KIND_KEY.video) },
    { value: "audio", label: t(KIND_KEY.audio) }
  ];
  const fontOptions = [
    { value: "small", label: t("settingsFontSmall") },
    { value: "medium", label: t("settingsFontMedium") },
    { value: "large", label: t("settingsFontLarge") }
  ];
  const backgroundOptions = [
    { value: "default", label: t("settingsBgDefault") },
    { value: "soft", label: t("settingsBgSoft") },
    { value: "dark", label: t("settingsBgDark") }
  ];
  const rateValue = String(settings.playbackRate);
  const rateOptions = RATES2.map((rate) => ({
    value: rate,
    label: Number(rate).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1")
  }));
  return /* @__PURE__ */ import_react12.default.createElement("section", { className: "tdm-page tdm-page--narrow" }, /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings" }, /* @__PURE__ */ import_react12.default.createElement("fieldset", { className: "tdm-settings__group" }, /* @__PURE__ */ import_react12.default.createElement("legend", { className: "tdm-settings__legend" }, t("settingsSearch")), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings__row" }, /* @__PURE__ */ import_react12.default.createElement("span", null, t("settingsConcurrency", { value: settings.concurrency })), /* @__PURE__ */ import_react12.default.createElement(
    "input",
    {
      "aria-label": t("settingsConcurrencyLabel"),
      type: "range",
      min: 1,
      max: 8,
      step: 1,
      value: settings.concurrency,
      onChange: (event) => void patch({ concurrency: Number(event.target.value) })
    }
  )), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings__row tdm-settings__row--stack" }, /* @__PURE__ */ import_react12.default.createElement("span", null, t("settingsDefaultKind")), /* @__PURE__ */ import_react12.default.createElement(
    FixedTabs,
    {
      id: "tdm-settings-scope",
      label: t("settingsDefaultKind"),
      value: settings.defaultSearchKind,
      options: scopeOptions,
      onChange: (value) => void patch({ defaultSearchKind: value })
    }
  ))), /* @__PURE__ */ import_react12.default.createElement("fieldset", { className: "tdm-settings__group" }, /* @__PURE__ */ import_react12.default.createElement("legend", { className: "tdm-settings__legend" }, t("settingsReading")), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings__row" }, /* @__PURE__ */ import_react12.default.createElement("span", null, t("settingsFontSize")), /* @__PURE__ */ import_react12.default.createElement(
    FixedTabs,
    {
      id: "tdm-settings-font",
      label: t("settingsFontSize"),
      value: settings.fontSize,
      options: fontOptions,
      onChange: (value) => void patch({ fontSize: value })
    }
  )), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings__row" }, /* @__PURE__ */ import_react12.default.createElement("span", null, t("settingsBackground")), /* @__PURE__ */ import_react12.default.createElement(
    FixedTabs,
    {
      id: "tdm-settings-bg",
      label: t("settingsBackground"),
      value: settings.readingBackground,
      options: backgroundOptions,
      onChange: (value) => void patch({ readingBackground: value })
    }
  ))), /* @__PURE__ */ import_react12.default.createElement("fieldset", { className: "tdm-settings__group" }, /* @__PURE__ */ import_react12.default.createElement("legend", { className: "tdm-settings__legend" }, t("settingsPlayback")), /* @__PURE__ */ import_react12.default.createElement("div", { className: "tdm-settings__row" }, /* @__PURE__ */ import_react12.default.createElement("span", null, t("settingsRate")), /* @__PURE__ */ import_react12.default.createElement(
    FixedTabs,
    {
      id: "tdm-settings-rate",
      label: t("settingsRate"),
      value: RATES2.includes(rateValue) ? rateValue : "1",
      options: rateOptions,
      onChange: (value) => void patch({ playbackRate: Number(value) })
    }
  ))), /* @__PURE__ */ import_react12.default.createElement("fieldset", { className: "tdm-settings__group" }, /* @__PURE__ */ import_react12.default.createElement("legend", { className: "tdm-settings__legend" }, t("settingsData")), /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-status" }, t("settingsDataHint")), /* @__PURE__ */ import_react12.default.createElement("p", { className: "tdm-muted", style: { marginTop: 8, overflowWrap: "anywhere" } }, shell.dataDir || t("settingsDataFallback")))), error ? /* @__PURE__ */ import_react12.default.createElement(Fault, null, error) : null);
}

// src/client/styles.ts
var PLUGIN_CSS = "taichi-dsh-media";
var STYLES = `
.tdm-root {
  display: flex;
  height: 100%;
  min-height: 0;
  min-width: 0;
  color: var(--dsw-alias-label-primary, #1a1a1a);
  background: var(--dsw-alias-bg-base, #fff);
  container-type: inline-size;
  container-name: tdm-root;
}

.tdm-root--bg-soft {
  background: var(--dsw-alias-bg-layer-1, #f5f5f5);
}

.tdm-root--bg-dark {
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 88%, var(--dsw-alias-bg-base, #fff));
  color: var(--dsw-alias-bg-base, #fff);
}

.tdm-rail {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 0 0 88px;
  width: 88px;
  padding: 12px 8px;
  border-right: 1px solid var(--dsw-alias-border-l2, rgba(0,0,0,.08));
  background: var(--dsw-alias-bg-layer-1, #f7f7f7);
  overflow: auto;
  box-sizing: border-box;
}

.tdm-rail__brand {
  margin: 4px 0 12px;
  padding: 0 4px;
  font-size: 13px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--dsw-alias-label-primary, #1a1a1a);
  text-align: center;
}

.tdm-rail__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 100%;
  margin: 0;
  padding: 8px 4px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #666);
  font: inherit;
  font-size: 11px;
  line-height: 1.2;
  cursor: pointer;
}

.tdm-rail__item:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,.04));
  color: var(--dsw-alias-label-primary, #1a1a1a);
}

.tdm-rail__item[aria-current="page"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2468f2) 12%, transparent);
  color: var(--dsw-alias-brand-primary, #2468f2);
  font-weight: 650;
}

.tdm-rail__item:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #1a1a1a);
  outline-offset: 1px;
}

.tdm-main {
  display: flex;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.tdm-stage {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.tdm-toolbar {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 12px 20px 0;
  min-height: 44px;
  box-sizing: border-box;
}

.tdm-toolbar__title {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
  min-width: 0;
  flex: 1 1 auto;
}

.tdm-toolbar__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.tdm-body {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.tdm-page-slot {
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: auto;
  padding: 14px 20px 24px;
  box-sizing: border-box;
}

.tdm-page-slot[hidden] {
  display: none;
}

.tdm-conversation {
  flex: 0 0 36%;
  min-width: 220px;
  max-width: 420px;
  border-left: 1px solid var(--dsw-alias-border-l2, rgba(0,0,0,.08));
  min-height: 0;
  overflow: auto;
  background: var(--dsw-alias-bg-layer-1, #f7f7f7);
}

.tdm-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 1100px;
}

.tdm-page--narrow {
  max-width: 560px;
}

.tdm-page--reader {
  max-width: 40rem;
}

.tdm-page--manga {
  max-width: 860px;
  width: 100%;
  margin-inline: auto;
}

.tdm-page--watch {
  max-width: none;
}

.tdm-page--listen {
  max-width: 720px;
}

.tdm-status {
  margin: 0;
  color: var(--dsw-alias-label-secondary, #666);
}


.tdm-muted {
  color: var(--dsw-alias-label-secondary, #666);
  font-size: 13px;
}

.tdm-dimmed {
  color: var(--dsw-alias-label-tertiary, #999);
  font-size: 12px;
}

.tdm-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 180px;
  padding: 28px 24px;
  border: 1px dashed var(--dsw-alias-border-l2, rgba(0,0,0,.16));
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 2%, transparent);
  box-sizing: border-box;
  color: var(--dsw-alias-label-tertiary, #999);
}

.tdm-empty__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 6%, transparent);
  color: var(--dsw-alias-label-secondary, #666);
}

.tdm-empty__title {
  margin: 0;
  max-width: 36rem;
  text-align: center;
  font-size: 14px;
  line-height: 1.5;
}

.tdm-state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--dsw-alias-label-secondary, #666);
}

.tdm-state--block {
  min-height: 120px;
}

.tdm-state--inline {
  min-height: 0;
  justify-content: flex-start;
}

.tdm-state--overlay {
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, var(--dsw-alias-bg-base, #fff) 72%, transparent);
  z-index: 1;
}

.tdm-state--error {
  color: var(--dsw-alias-state-error-primary, #c0392b);
}

.tdm-state__label {
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
}

.tdm-fault {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
  color: var(--dsw-alias-state-error-primary, #c0392b);
}

.tdm-tabs-row {
  display: flex;
  align-items: stretch;
  gap: 10px;
  min-width: 0;
}

.tdm-tabs-row__label {
  flex: 0 0 auto;
  align-self: center;
  min-width: 2em;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.02em;
  color: var(--dsw-alias-label-tertiary, #999);
  user-select: none;
}

.tdm-tabs-row--secondary .tdm-tabs-row__label {
  font-weight: 500;
  color: var(--dsw-alias-label-dimmed, #aaa);
}

.tdm-tabs {
  position: relative;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 2px;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow-x: auto;
  padding: 0 0 1px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.tdm-tabs--primary {
  border-bottom: 1px solid var(--dsw-alias-border-l2, rgba(0,0,0,.08));
}

.tdm-tabs--secondary {
  border-bottom: 0;
  gap: 4px;
  padding: 0;
}

.tdm-tabs::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}

.tdm-tab {
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  margin: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #5c6570);
  font: inherit;
  cursor: pointer;
  white-space: nowrap;
  transition: color 120ms ease, background-color 120ms ease, border-color 120ms ease;
}

.tdm-tab--primary {
  height: 34px;
  padding: 0 12px;
  border-radius: var(--dsw-radius-sm, 6px) var(--dsw-radius-sm, 6px) 0 0;
  font-size: 13px;
  line-height: 20px;
}

.tdm-tab--primary:hover:not(:disabled):not([aria-selected="true"]) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,.04));
  color: var(--dsw-alias-label-primary, #1f2328);
}

.tdm-tab--primary[aria-selected="true"] {
  color: var(--dsw-alias-label-primary, #1f2328);
  font-weight: 650;
}

.tdm-tab--primary[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: -1px;
  height: 2px;
  border-radius: 1px;
  background: var(--dsw-alias-label-primary, #1f2328);
}

.tdm-tab--secondary {
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 18px;
  border: 1px solid transparent;
  color: var(--dsw-alias-label-secondary, #666);
}

.tdm-tab--secondary:hover:not(:disabled):not([aria-selected="true"]) {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,.04));
  color: var(--dsw-alias-label-primary, #1f2328);
}

.tdm-tab--secondary[aria-selected="true"] {
  color: var(--dsw-alias-brand-primary, #2468f2);
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2468f2) 10%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary, #2468f2) 28%, transparent);
}

.tdm-tab:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tdm-tab:focus-visible {
  outline: none;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

.tdm-fixed-tabs {
  max-width: 100%;
  min-width: 0;
}

.tdm-fixed-tabs--grow {
  flex: 1 1 auto;
  min-width: 180px;
}

.tdm-fixed-tabs--compact {
  flex: 0 0 auto;
  width: max-content;
  max-width: 100%;
  min-width: 0;
}

.tdm-skeleton-list,
.tdm-skeleton-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
  gap: 16px;
}

.tdm-skeleton-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.tdm-skeleton-lines,
.tdm-skeleton-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.tdm-skeleton-block {
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 8%, transparent);
  animation: tdm-pulse 1.2s ease-in-out infinite;
}

.tdm-skeleton-block--line {
  height: 12px;
}

.tdm-fade-in {
  animation: tdm-fade-in 0.28s ease-out;
}

.tdm-content-shell {
  position: relative;
  min-height: 80px;
}

.tdm-icon-btn {
  box-sizing: border-box;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 28px !important;
  min-width: 28px !important;
  max-width: 28px;
  height: 28px !important;
  min-height: 28px;
  max-height: 28px;
  padding: 0 !important;
  gap: 0 !important;
  aspect-ratio: 1 / 1;
  border-radius: var(--dsw-radius-sm, 6px) !important;
  flex-shrink: 0;
}

.tdm-icon-btn--md {
  width: 36px !important;
  min-width: 36px !important;
  max-width: 36px;
  height: 36px !important;
  min-height: 36px;
  max-height: 36px;
  border-radius: var(--dsw-radius-md, 8px) !important;
}

.tdm-icon-btn.tdm-icon-btn--liked {
  animation: tdm-pop 0.28s ease;
}

@keyframes tdm-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.14); }
  100% { transform: scale(1); }
}

.tdm-resume-mark {
  display: inline-flex;
  align-items: center;
  color: var(--dsw-alias-brand-primary, #2468f2);
}

@keyframes tdm-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

@keyframes tdm-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}

.tdm-toolbar-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.tdm-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-search-form .tdm-grow {
  flex: 1 1 220px;
  min-width: 0;
}

.tdm-cover {
  flex: 0 0 auto;
  overflow: hidden;
  display: grid;
  place-items: center;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 8%, transparent);
  color: var(--dsw-alias-label-tertiary, #999);
}

.tdm-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tdm-cover-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
  gap: 16px;
}

.tdm-cover-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  border-radius: 8px;
}

.tdm-cover-card:hover .tdm-cover {
  outline: 1px solid var(--dsw-alias-border-l1, rgba(0,0,0,.12));
}

.tdm-cover-card:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #1a1a1a);
  outline-offset: 2px;
}

.tdm-cover-card__title {
  font-weight: 650;
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.tdm-row-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-row {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
  margin: 0;
  padding: 10px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;
}

.tdm-row:hover,
.tdm-row--static:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,.04));
}

.tdm-row:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #1a1a1a);
  outline-offset: 1px;
}

.tdm-row--static {
  cursor: default;
}

.tdm-row__body {
  min-width: 0;
  flex: 1;
}

.tdm-row__title {
  font-weight: 650;
  overflow-wrap: anywhere;
}

.tdm-row__meta {
  margin-top: 4px;
  color: var(--dsw-alias-label-secondary, #666);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.tdm-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  flex: 0 0 auto;
}

.tdm-chapter-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tdm-chapter {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0;
  padding: 10px 8px;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3, rgba(0,0,0,.06));
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tdm-chapter__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-chapter__title {
  display: flex;
  gap: 8px;
  min-width: 0;
}

.tdm-chapter__title > span:last-child {
  overflow-wrap: anywhere;
}

.tdm-chapter__time {
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #999);
}

.tdm-chapter:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,.04));
}

.tdm-chapter[aria-current="true"] {
  font-weight: 700;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #2468f2) 8%, transparent);
}

.tdm-chapter:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #1a1a1a);
  outline-offset: -2px;
}

.tdm-section-title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}

.tdm-catalog-hero {
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.tdm-catalog-hero__meta {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-catalog-hero__title {
  margin: 0;
  font-size: 20px;
  font-weight: 650;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.tdm-catalog-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-synopsis {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary, #666);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-synopsis--clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}


.tdm-field {
  font: inherit;
  color: inherit;
  background: var(--dsw-alias-bg-base, #fff);
  border: 1px solid var(--dsw-alias-border-l2, rgba(0,0,0,.16));
  border-radius: 8px;
  padding: 10px 12px;
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  resize: vertical;
}

.tdm-field:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #1a1a1a);
  outline-offset: 1px;
}

.tdm-field:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.tdm-field--line {
  flex: 1 1 220px;
  width: auto;
  min-width: 180px;
  resize: none;
}

.tdm-tabs-stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-settings {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-settings__group {
  margin: 0;
  padding: 0;
  border: 0;
}

.tdm-settings__legend {
  margin: 0 0 8px;
  padding: 0;
  font-weight: 650;
  font-size: 14px;
}

.tdm-settings__row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3, rgba(0,0,0,.06));
}

.tdm-settings__row--stack {
  flex-direction: column;
  align-items: stretch;
}

.tdm-settings__row .tdm-fixed-tabs {
  flex: 1 1 220px;
  max-width: 100%;
}

.tdm-settings__row:last-child {
  border-bottom: 0;
}

.tdm-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 6%, transparent);
  font-size: 12px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary, #666);
}

.tdm-tag--warn {
  color: var(--dsw-alias-state-warn-primary, #b7791f);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #b7791f) 12%, transparent);
}

.tdm-source-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3, rgba(0,0,0,.06));
}

.tdm-source-row--off .tdm-source-row__main {
  opacity: 0.55;
}

.tdm-source-row__main {
  flex: 1 1 180px;
  min-width: 0;
}

.tdm-source-row__meta {
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary, #999);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.tdm-source-row__tags,
.tdm-source-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-source-row__actions {
  margin-left: auto;
}

.tdm-text-button {
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-weight: 650;
  text-align: left;
  cursor: pointer;
  overflow-wrap: anywhere;
}

.tdm-text-button:hover {
  text-decoration: underline;
}

.tdm-text-button:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary, #1a1a1a);
  outline-offset: 2px;
}

.tdm-check {
  width: 16px;
  height: 16px;
  margin: 0;
  flex: 0 0 auto;
}

.tdm-import,
.tdm-preview {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-preview {
  padding: 12px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(0,0,0,.12));
  border-radius: 8px;
}

.tdm-rule-json {
  margin: 0;
  max-height: 240px;
  overflow: auto;
  padding: 10px 12px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 4%, transparent);
  font-size: 12px;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-read-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-novel-title {
  margin: 8px 0 0;
  font-size: 22px;
  font-weight: 650;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.tdm-novel-body {
  margin-top: 16px;
  font-family: "Iowan Old Style", "Palatino Linotype", "Songti SC", "Noto Serif SC", serif;
  line-height: 1.9;
}

.tdm-novel-body p {
  margin: 0 0 1em;
  text-indent: 2em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-chapter-end {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}

.tdm-manga-flow {
  display: flex;
  flex-direction: column;
  gap: 3px;
  align-items: center;
  width: 100%;
}

.tdm-manga-flow img,
.tdm-manga-fail {
  width: 100%;
  max-width: 860px;
  height: auto;
  display: block;
}

.tdm-manga-fail {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: center;
  min-height: 72px;
  padding: 12px;
  box-sizing: border-box;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 6%, transparent);
}

.tdm-manga-pager {
  position: sticky;
  top: calc(100% - 44px);
  z-index: 2;
  align-self: flex-end;
  height: 0;
  margin-bottom: 0;
}

.tdm-manga-pager span {
  display: inline-block;
  transform: translateY(-100%);
  padding: 4px 8px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base, #fff) 88%, transparent);
  color: var(--dsw-alias-label-primary, #1a1a1a);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.tdm-chapter-bridge {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  max-width: 860px;
  margin-top: 8px;
  padding-top: 12px;
}

.tdm-chapter-bridge p {
  margin: 0;
}

.tdm-chapter-nav {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 16px;
  align-items: center;
}

.tdm-media-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #1a1a1a) 88%, var(--dsw-alias-bg-base, #fff));
  color: var(--dsw-alias-bg-base, #fff);
}

.tdm-media-stage video,
.tdm-media-stage audio {
  width: 100%;
}

.tdm-media-stage video {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  max-height: 70vh;
  object-fit: contain;
  background: #000;
}

.tdm-media-stage--audio {
  padding: 8px 12px;
}

.tdm-audio-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 12px 0 4px;
  text-align: center;
}

.tdm-transport {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tdm-transport__media {
  flex: 1;
  min-width: 0;
}

.tdm-player-layout {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: stretch;
}

.tdm-player-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-episode-list {
  list-style: none;
  margin: 0;
  padding: 0;
  min-width: 0;
  max-height: 70vh;
  overflow: auto;
}

.tdm-next-emphasis {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary, #2468f2) 35%, transparent);
}

@container tdm-root (min-width: 980px) {
  .tdm-player-layout--video {
    flex-direction: row;
    align-items: flex-start;
  }

  .tdm-player-layout--video .tdm-episode-list {
    flex: 0 0 280px;
    width: 280px;
  }
}

.tdm-error-list {
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-state-error-primary, #c0392b);
}

.tdm-spin {
  display: inline-block;
  animation: tdm-spin 0.9s linear infinite;
}

@keyframes tdm-spin {
  to { transform: rotate(360deg); }
}

@media (prefers-reduced-motion: reduce) {
  .tdm-spin,
  .tdm-skeleton-block,
  .tdm-fade-in,
  .tdm-icon-btn.tdm-icon-btn--liked,
  .tdm-tab {
    animation: none;
    transition: none;
  }
}

@container tdm-root (max-width: 720px) {
  .tdm-rail {
    flex: 0 0 72px;
    width: 72px;
    padding: 10px 6px;
  }

  .tdm-rail__brand {
    font-size: 12px;
  }

  .tdm-conversation {
    display: none;
  }

  .tdm-page-slot {
    padding: 12px 14px 20px;
  }

  .tdm-toolbar {
    padding: 10px 14px 0;
  }
}
`;
function ensureStyles() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`style[data-plugin-css="${PLUGIN_CSS}"]`)) return;
  const tag = document.createElement("style");
  tag.dataset.plugin = PLUGIN_CSS;
  tag.dataset.pluginCss = PLUGIN_CSS;
  tag.textContent = STYLES;
  document.head.appendChild(tag);
}

// src/client/index.tsx
var DEFAULT_SETTINGS = {
  concurrency: 4,
  defaultSearchKind: "all",
  fontSize: "medium",
  readingBackground: "default",
  playbackRate: 1
};
var NS = "taichi-dsh-media";
var REQUIRED_PRIMITIVES = [
  "Button",
  "Input",
  "Modal",
  "Switch",
  "Toast",
  "SegmentedTabs",
  "IconLikeOutlineRegular",
  "IconSearchOutlineRegular",
  "IconListPenOutlineRegular",
  "IconBrowseOutlineRegular",
  "IconPlayOutlineRegular",
  "IconMicrophoneOutlineRegular",
  "IconCodeOutlineRegular",
  "IconSettingsOutlineRegular",
  "IconChevronLeftOutlineRegular",
  "IconChevronRightOutlineRegular",
  "IconNewChatOutlineRegular",
  "IconLoadingOutlineRegular",
  "IconWarningOutlineRegular",
  "IconArchiveOutlineRegular",
  "IconTrashOutlineRegular"
];
var PRIMARY_PAGES = ["library", "search", "novel", "manga", "video", "audio", "rules", "settings"];
function navItems() {
  return [
    { id: "library", labelKey: "navLibrary", Icon: primitives.IconLikeOutlineRegular },
    { id: "search", labelKey: "navSearch", Icon: primitives.IconSearchOutlineRegular },
    { id: "novel", labelKey: "navNovel", Icon: primitives.IconListPenOutlineRegular },
    { id: "manga", labelKey: "navManga", Icon: primitives.IconBrowseOutlineRegular },
    { id: "video", labelKey: "navVideo", Icon: primitives.IconPlayOutlineRegular },
    { id: "audio", labelKey: "navAudio", Icon: primitives.IconMicrophoneOutlineRegular },
    { id: "rules", labelKey: "navRules", Icon: primitives.IconCodeOutlineRegular },
    { id: "settings", labelKey: "navSettings", Icon: primitives.IconSettingsOutlineRegular }
  ];
}
function missingPrimitives(mod) {
  return REQUIRED_PRIMITIVES.filter((name) => mod[name] === void 0);
}
function rememberPrimary(visited, page) {
  if (visited.has(page)) return visited;
  const next = new Set(visited);
  next.add(page);
  return next;
}
function BusinessPanel({ conversation }) {
  const { t } = useLocale();
  const [view, setView] = import_react13.default.useState({ page: "library" });
  const [visited, setVisited] = import_react13.default.useState(() => /* @__PURE__ */ new Set(["library"]));
  const [catalogKeep, setCatalogKeep] = import_react13.default.useState(null);
  const [settings, setSettings] = import_react13.default.useState(DEFAULT_SETTINGS);
  const [dataDir, setDataDir] = import_react13.default.useState("");
  const [showAi, setShowAi] = import_react13.default.useState(false);
  const [pendingDiscoverId, setPendingDiscoverId] = import_react13.default.useState(null);
  const viewRef = import_react13.default.useRef(view);
  viewRef.current = view;
  import_react13.default.useEffect(() => {
    let cancelled = false;
    api("/settings").then((body) => {
      if (cancelled || !body.settings) return;
      setSettings(body.settings);
      setDataDir(body.dataDir || "");
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const shell = import_react13.default.useMemo(() => ({
    settings,
    dataDir,
    pendingDiscoverId,
    async updateSettings(patch) {
      const body = await api("/settings", {
        method: "POST",
        body: JSON.stringify(patch)
      });
      setSettings(body.settings);
      if (body.dataDir) setDataDir(body.dataDir);
    },
    openWork(work, from, resume = false) {
      setVisited((current) => rememberPrimary(current, from));
      setCatalogKeep({ work, from, resume });
      setView({ page: "catalog", work, from, resume });
    },
    openChapter(work, chapters, index, from) {
      const page = work.kind === "manga" ? "read-manga" : work.kind === "video" ? "play-video" : work.kind === "audio" ? "play-audio" : "read-novel";
      setCatalogKeep({ work, from, resume: false });
      setView({ page, work, chapters, index, from });
    },
    back() {
      const current = viewRef.current;
      if (current.page === "catalog") {
        setCatalogKeep(null);
        setView({ page: current.from });
        return;
      }
      if (current.page === "read-novel" || current.page === "read-manga" || current.page === "play-video" || current.page === "play-audio") {
        setCatalogKeep({ work: current.work, from: current.from, resume: false });
        setView({ page: "catalog", work: current.work, from: current.from, resume: false });
      }
    },
    go(page) {
      setCatalogKeep(null);
      setVisited((current) => rememberPrimary(current, page));
      setView({ page });
    },
    openDiscover(kind, sourceId) {
      setPendingDiscoverId(sourceId);
      setCatalogKeep(null);
      setVisited((current) => rememberPrimary(current, kind));
      setView({ page: kind });
    },
    clearPendingDiscover() {
      setPendingDiscoverId(null);
    }
  }), [settings, dataDir, pendingDiscoverId]);
  const primary = isPrimary(view) ? view.page : null;
  const railCurrent = primary ?? (view.page === "catalog" || isReader(view) ? view.from : null);
  const reading = view.page === "read-novel" || view.page === "read-manga";
  const bgClass = reading ? readingBackgroundClass(settings.readingBackground) : "";
  const heading = view.page === "catalog" ? view.work.name : isReader(view) ? view.chapters[view.index]?.name || view.work.name : t(TITLE_KEY[view.page]);
  const canShowAi = Boolean(conversation);
  const items = navItems();
  const showCatalog = Boolean(catalogKeep) && (view.page === "catalog" || isReader(view));
  const catalogActive = view.page === "catalog";
  return /* @__PURE__ */ import_react13.default.createElement("div", { className: ["tdm-root", bgClass].filter(Boolean).join(" ") }, /* @__PURE__ */ import_react13.default.createElement("nav", { className: "tdm-rail", "aria-label": t("navAria") }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-rail__brand" }, t("brand")), items.map((item) => /* @__PURE__ */ import_react13.default.createElement(
    "button",
    {
      key: item.id,
      type: "button",
      className: "tdm-rail__item",
      "aria-current": railCurrent === item.id ? "page" : void 0,
      onClick: () => shell.go(item.id)
    },
    /* @__PURE__ */ import_react13.default.createElement(item.Icon, { size: 18 }),
    /* @__PURE__ */ import_react13.default.createElement("span", null, t(item.labelKey))
  ))), /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-main" }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-stage" }, /* @__PURE__ */ import_react13.default.createElement("header", { className: "tdm-toolbar", "data-dsh-workbench-toolbar": "" }, primary === null ? /* @__PURE__ */ import_react13.default.createElement(
    IconButton,
    {
      variant: "outline",
      label: t("back"),
      icon: /* @__PURE__ */ import_react13.default.createElement(primitives.IconChevronLeftOutlineRegular, { size: 14 }),
      onClick: () => shell.back()
    }
  ) : null, /* @__PURE__ */ import_react13.default.createElement("h1", { className: "tdm-toolbar__title" }, heading), /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-toolbar__actions" }, canShowAi ? /* @__PURE__ */ import_react13.default.createElement(
    IconButton,
    {
      variant: showAi ? "primary" : "outline",
      label: showAi ? t("aiAssistHide") : t("aiAssist"),
      pressed: showAi,
      icon: /* @__PURE__ */ import_react13.default.createElement(primitives.IconNewChatOutlineRegular, { size: 14 }),
      onClick: () => setShowAi((current) => !current)
    }
  ) : null)), /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-body" }, visited.has("library") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "library" }, /* @__PURE__ */ import_react13.default.createElement(LibraryPage, { shell, from: "library", active: primary === "library" })) : null, visited.has("search") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "search" }, /* @__PURE__ */ import_react13.default.createElement(SearchPage, { shell, from: "search" })) : null, visited.has("novel") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "novel" }, /* @__PURE__ */ import_react13.default.createElement(DiscoverPage, { kind: "novel", shell, from: "novel", active: primary === "novel" })) : null, visited.has("manga") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "manga" }, /* @__PURE__ */ import_react13.default.createElement(DiscoverPage, { kind: "manga", shell, from: "manga", active: primary === "manga" })) : null, visited.has("video") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "video" }, /* @__PURE__ */ import_react13.default.createElement(DiscoverPage, { kind: "video", shell, from: "video", active: primary === "video" })) : null, visited.has("audio") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "audio" }, /* @__PURE__ */ import_react13.default.createElement(DiscoverPage, { kind: "audio", shell, from: "audio", active: primary === "audio" })) : null, visited.has("rules") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "rules" }, /* @__PURE__ */ import_react13.default.createElement(RulesPage, { shell, active: primary === "rules" })) : null, visited.has("settings") ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot", hidden: primary !== "settings" }, /* @__PURE__ */ import_react13.default.createElement(SettingsPage, { shell })) : null, showCatalog && catalogKeep ? /* @__PURE__ */ import_react13.default.createElement(
    "div",
    {
      className: "tdm-page-slot",
      hidden: !catalogActive
    },
    /* @__PURE__ */ import_react13.default.createElement(
      CatalogPage,
      {
        key: `${catalogKeep.work.sourceId}:${catalogKeep.work.url}`,
        shell,
        work: catalogKeep.work,
        from: catalogKeep.from,
        resume: catalogActive ? catalogKeep.resume : false
      }
    )
  ) : null, view.page === "read-novel" ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot" }, /* @__PURE__ */ import_react13.default.createElement(NovelReader, { shell, work: view.work, chapters: view.chapters, index: view.index, from: view.from })) : null, view.page === "read-manga" ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot" }, /* @__PURE__ */ import_react13.default.createElement(MangaReader, { shell, work: view.work, chapters: view.chapters, index: view.index, from: view.from })) : null, view.page === "play-video" ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot" }, /* @__PURE__ */ import_react13.default.createElement(VideoPlayer, { shell, work: view.work, chapters: view.chapters, index: view.index, from: view.from })) : null, view.page === "play-audio" ? /* @__PURE__ */ import_react13.default.createElement("div", { className: "tdm-page-slot" }, /* @__PURE__ */ import_react13.default.createElement(AudioPlayer, { shell, work: view.work, chapters: view.chapters, index: view.index, from: view.from })) : null)), showAi && conversation ? /* @__PURE__ */ import_react13.default.createElement("aside", { className: "tdm-conversation" }, conversation) : null));
}
function PanelHost(props) {
  return /* @__PURE__ */ import_react13.default.createElement(LocaleProvider, { t: props.t }, /* @__PURE__ */ import_react13.default.createElement(BusinessPanel, { ...props }));
}
function isPrimary(view) {
  return PRIMARY_PAGES.includes(view.page);
}
function isReader(view) {
  return view.page === "read-novel" || view.page === "read-manga" || view.page === "play-video" || view.page === "play-audio";
}
var inject = ["desktopWorkbenches", "locale"];
function apply(ctx) {
  ensureStyles();
  const gaps = missingPrimitives(primitives);
  if (gaps.length > 0) {
    console.error(`[taichi-dsh-media] missing primitives: ${gaps.join(", ")}`);
    return;
  }
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "taichi-dsh-media: dictionaries");
  const t = ctx.locale.bind(NS);
  ctx.effect(() => ctx.desktopWorkbenches.register({
    title: t("brand"),
    description: t("brandDescription"),
    customFrame: true,
    headerLayout: "compact"
  }, (props) => /* @__PURE__ */ import_react13.default.createElement(PanelHost, { ...props, t })), "taichi-dsh-media: workbench");
}
return module.exports;
}});
