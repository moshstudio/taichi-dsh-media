// dsh/index.ts
import { Readable } from "node:stream";
import { join as join5 } from "node:path";
import Schema from "@deepseek-ai/schemastery";

// src/server/taichi-media.SKILL.md
var taichi_media_SKILL_default = '# \u591A\u9605\u7684\u6E90\r\n\r\n\u591A\u9605\u662F taichi-dsh \u91CC\u7684\u9605\u8BFB\u63D2\u4EF6\uFF0C\u6E90\u8986\u76D6\u56DB\u7C7B\uFF1A\u4E66\u7C4D\uFF08\u5C0F\u8BF4\uFF09\u3001\u6F2B\u753B\uFF08\u542B\u56FE\u96C6\u548C\u58C1\u7EB8\uFF09\u3001\u5F71\u89C6\u3001\u97F3\u9891\u3002\r\n\r\n\u4E00\u6761\u6E90\u662F\u4EA6\u641C\u89C4\u5219\uFF0C\u7528\u6765\u544A\u8BC9\u591A\u9605\uFF1A\u8FD9\u4E2A\u7AD9\u600E\u4E48\u641C\u7D22\u3001\u600E\u4E48\u5217\u76EE\u5F55\u3001\u600E\u4E48\u53D6\u51FA\u6B63\u6587\u6216\u5A92\u4F53\u3002\u5B83\u5B58\u5728\u591A\u9605\u81EA\u5DF1\u7684\u6E90\u5217\u8868\u91CC\uFF0C\u89C4\u5219\u9875\u80FD\u770B\u5230\uFF0C\u4E4B\u540E\u53EF\u4EE5\u641C\u7D22\u548C\u6253\u5F00\u3002\u5B83\u4E0D\u662F\u6D4F\u89C8\u5668\u4E66\u7B7E\uFF0C\u4E5F\u4E0D\u662F\u5F53\u524D\u4EE3\u7801\u9879\u76EE\u91CC\u7684\u6587\u4EF6\u3002\r\n\r\n\u7528\u6237\u7ED9\u51FA\u4E00\u4E2A\u7F51\u7AD9\uFF0C\u5E76\u8BF4\u300C\u5E2E\u6211\u6DFB\u52A0\u8FD9\u4E2A\u6E90\u300D\u300C\u521B\u5EFA\u6210\u6E90\u300D\u300C\u5BFC\u5165\u8FD9\u4E2A\u7AD9\u300D\u65F6\uFF0C\u610F\u601D\u662F\uFF1A\u8BC6\u522B\u8FD9\u4E2A\u7AD9\u5C5E\u4E8E\u54EA\u4E00\u7C7B\uFF0C\u4E3A\u5B83\u5199\u597D\u89C4\u5219\uFF0C\u5BFC\u5165\u591A\u9605\u3002\u4F8B\u5982 `https://m.shubiquge.com/` \u662F\u4E66\u7C4D\u7AD9\uFF0C\u5BF9\u5E94 novel\u3002\u6F2B\u753B\u7AD9\u5BF9\u5E94 manga\uFF0C\u5F71\u89C6\u7AD9\u5BF9\u5E94 video\uFF0C\u97F3\u4E50\u6216\u6709\u58F0\u7AD9\u5BF9\u5E94 audio\u3002\u770B\u4E0D\u51C6\u65F6\u95EE\u8FD9\u56DB\u7C7B\u91CC\u7684\u54EA\u4E00\u79CD\u3002\u7528\u6237\u5DF2\u7ECF\u8D34\u4E86\u4EA6\u641C JSON\u3001`eso://` \u6216\u89C4\u5219\u6587\u4EF6\u94FE\u63A5\u65F6\uFF0C\u90A3\u5C31\u662F\u73B0\u6210\u89C4\u5219\uFF0C\u76F4\u63A5\u5BFC\u5165\uFF0C\u4E0D\u8981\u91CD\u5199\u3002\r\n\r\n\u4E00\u6B21\u5BFC\u5165\u5FC5\u987B\u4EA4\u51FA**\u80FD\u6253\u5F00\u8BE6\u60C5**\u7684\u5B8C\u6574\u89C4\u5219\u3002\u53EA\u5199\u641C\u7D22\u6216\u53D1\u73B0\u3001\u7559\u4E0B\u7A7A\u7684\u7AE0\u8282\uFF0C\u7528\u6237\u70B9\u8FDB\u53BB\u6CA1\u6709\u76EE\u5F55\uFF0C\u4E5F\u64AD\u4E0D\u4E86\u3001\u8BFB\u4E0D\u4E86\u3002\r\n\r\n## \u4E09\u5C42\uFF0C\u7F3A\u4E00\u4E0D\u53EF\r\n\r\n\u754C\u9762\u56FA\u5B9A\u8D70\u8FD9\u4E09\u5C42\uFF0C\u5B57\u6BB5\u5FC5\u987B\u5BF9\u4E0A\uFF1A\r\n\r\n1. **\u4F5C\u54C1**\uFF08\u641C\u7D22\u6216\u53D1\u73B0\u7684\u4E00\u5F20\u5361\u7247\uFF09\u3002\u70B9\u8FDB\u53BB\u6253\u5F00\u8BE6\u60C5\u3002\r\n2. **\u7AE0\u8282**\uFF08\u8BE6\u60C5\u91CC\u7684\u76EE\u5F55\uFF09\u3002\u4E66\u7C4D\u662F\u7AE0\uFF0C\u6F2B\u753B\u662F\u8BDD\uFF0C\u5F71\u89C6\u662F\u96C6\uFF0C\u97F3\u9891\u662F\u66F2\u76EE\u3002\r\n3. **\u5185\u5BB9**\uFF08\u70B9\u67D0\u4E00\u7AE0\u4E4B\u540E\u771F\u6B63\u9605\u8BFB\u6216\u64AD\u653E\u7684\u4E1C\u897F\uFF09\u3002\r\n\r\n| \u5C42 | \u4E66\u7C4D | \u6F2B\u753B | \u5F71\u89C6 | \u97F3\u9891 |\r\n| --- | --- | --- | --- | --- |\r\n| \u4F5C\u54C1 | \u4E00\u672C\u4E66 | \u4E00\u90E8\u6F2B\u753B\u3001\u56FE\u96C6\u6216\u58C1\u7EB8 | \u4E00\u90E8\u5F71\u89C6 | \u4E00\u5F20\u6B4C\u5355\u3001\u4E13\u8F91\u6216\u4E00\u90E8\u6709\u58F0\u4F5C\u54C1 |\r\n| \u7AE0\u8282 | \u4E00\u7AE0 | \u4E00\u8BDD\u6216\u4E00\u7EC4\u56FE | \u4E00\u96C6 | \u4E00\u9996\u6B4C\u6216\u4E00\u96C6 |\r\n| \u5185\u5BB9 | \u8FD9\u4E00\u7AE0\u7684\u6B63\u6587 | \u8FD9\u4E00\u8BDD\u7684\u56FE\u7247\u5730\u5740 | \u8FD9\u4E00\u96C6\u7684\u64AD\u653E\u5730\u5740 | \u8FD9\u4E00\u9996\u6216\u8FD9\u4E00\u96C6\u7684\u97F3\u9891\u5730\u5740 |\r\n\r\n\u56DB\u79CD\u6E90\u90FD\u6309\u8FD9\u5F20\u8868\u5199\u5B8C\u6574\uFF1A\r\n\r\n- \u4E66\u7C4D\uFF1A\u641C\u7D22\u548C\u53D1\u73B0\u5217\u51FA\u4E66\uFF0C\u8BE6\u60C5\u5217\u51FA\u7AE0\uFF0C\u5185\u5BB9\u53D6\u51FA\u8BE5\u7AE0\u6B63\u6587\u3002\r\n- \u6F2B\u753B\uFF1A\u641C\u7D22\u548C\u53D1\u73B0\u5217\u51FA\u6F2B\u753B\u3001\u56FE\u96C6\u6216\u58C1\u7EB8\uFF0C\u8BE6\u60C5\u5217\u51FA\u8BDD\u6216\u5206\u7EC4\uFF0C\u5185\u5BB9\u53D6\u51FA\u8BE5\u8BDD\u7684\u56FE\u7247\u5730\u5740\u3002\r\n- \u5F71\u89C6\uFF1A\u641C\u7D22\u548C\u53D1\u73B0\u5217\u51FA\u5F71\u89C6\uFF0C\u8BE6\u60C5\u5217\u51FA\u96C6\uFF0C\u5185\u5BB9\u53D6\u51FA\u8BE5\u96C6\u7684\u64AD\u653E\u5730\u5740\u3002\r\n- \u97F3\u9891\uFF1A\u641C\u7D22\u548C\u53D1\u73B0\u5217\u51FA\u6B4C\u5355\u3001\u4E13\u8F91\u6216\u6709\u58F0\u4F5C\u54C1\uFF0C\u8BE6\u60C5\u5217\u51FA\u6B4C\u66F2\u6216\u5355\u96C6\uFF0C\u5185\u5BB9\u53D6\u51FA\u8BE5\u9996\u6216\u8BE5\u96C6\u7684\u97F3\u9891\u5730\u5740\u3002\r\n\r\n## \u5199\u4E4B\u524D\u5148\u5BF9\u4E0A\u771F\u5B9E\u6570\u636E\r\n\r\n\u6253\u5F00\u641C\u7D22\u9875\u3001\u5206\u7C7B\u9875\u3001\u4E00\u90E8\u4F5C\u54C1\u7684\u76EE\u5F55\u3001\u4E00\u7AE0\u7684\u6B63\u6587\u6216\u64AD\u653E\u5730\u5740\uFF08\u6216\u5BF9\u5E94 JSON\uFF09\u3002\u6BCF\u4E00\u5C42\u7684\u9009\u62E9\u5668\u90FD\u8981\u4ECE\u8FD9\u4EFD\u54CD\u5E94\u91CC\u6284\uFF0C\u4E0D\u8981\u731C\u5B57\u6BB5\u540D\u3002JSON \u7528 `$.\u8DEF\u5F84`\uFF0CHTML \u7528 CSS\uFF08`\u9009\u62E9\u5668@text` / `@href` / `@src`\uFF09\u6216 `//` \u5F00\u5934\u7684 XPath\u3002\r\n\r\n## \u5B57\u6BB5\r\n\r\n`contentType`\uFF1A0 \u6F2B\u753B\uFF0C1 \u6216 5 \u4E66\u7C4D\uFF0C2 \u5F71\u89C6\uFF0C3 \u97F3\u9891\u3002`host` \u662F\u7AD9\u70B9\u6E90\u7AD9\u3002\u7B2C\u4E00\u6B21\u53EF\u4EE5\u4E0D\u5199 `id`\u3002\r\n\r\n\u641C\u7D22\u548C\u53D1\u73B0\u662F\u540C\u4E00\u5F62\u72B6\uFF0C\u7ED3\u679C\u90FD\u662F**\u4F5C\u54C1**\uFF1A\r\n\r\n- `searchUrl`\uFF1A\u542B `$keyword`\u3002\u8981\u7FFB\u9875\u5C31\u518D\u542B `$page`\uFF08\u65E7\u89C4\u5219\u91CC\u7684 `searchKey` / `searchPage` \u540C\u6837\u6709\u6548\uFF09\u3002POST \u65F6\u628A `searchUrl` \u5199\u6210 JSON \u5B57\u7B26\u4E32\uFF1A`{"url","method","data","headers"}`\u3002\r\n- `discoverUrl`\uFF1A\u6BCF\u884C\u4E00\u4E2A\u5206\u7C7B\uFF0C`\u540D\u79F0::\u5730\u5740`\uFF1B\u5206\u7EC4\u5199\u6210 `\u7EC4::\u540D\u79F0::\u5730\u5740`\u3002\u591A\u6761\u4E5F\u53EF\u4EE5\u7528 `&&` \u63A5\u5728\u4E00\u884C\u3002\u5730\u5740\u91CC\u7528 `$page` \u624D\u4F1A\u7FFB\u9875\u3002\r\n- `searchList` / `discoverList`\uFF1A\u4E00\u6761\u4F5C\u54C1\u3002\r\n- `searchName` / `discoverName`\u3001`Cover`\u3001`Author`\u3001`Description`\uFF1A\u5361\u7247\u4E0A\u7684\u5B57\u548C\u5C01\u9762\u3002\r\n- `searchResult` / `discoverResult`\uFF1A\u4F5C\u54C1\u8BE6\u60C5\u5730\u5740\u3002\u4E66\u7C4D\u662F\u4E66\u9875\uFF0C\u6F2B\u753B\u662F\u6F2B\u753B\u9875\u3001\u56FE\u96C6\u9875\u6216\u58C1\u7EB8\u9875\uFF0C\u5F71\u89C6\u662F\u5F71\u89C6\u9875\uFF0C\u97F3\u9891\u662F\u6B4C\u5355\u3001\u4E13\u8F91\u6216\u6709\u58F0\u4F5C\u54C1\u9875\u3002\u76F8\u5BF9\u8DEF\u5F84\u4F1A\u62FC\u5230 `host`\u3002\r\n\r\n\u8BE6\u60C5\u76EE\u5F55\uFF1A\r\n\r\n- `chapterUrl`\uFF1A\u62C9\u76EE\u5F55\u7684\u5730\u5740\u3002`$result` \u8868\u793A\u7528\u4E0A\u4E00\u5C42\u7684\u4F5C\u54C1\u5730\u5740\u3002\u9875\u9762\u672C\u8EAB\u5C31\u662F\u76EE\u5F55\u65F6\u7559\u7A7A\uFF0C\u76F4\u63A5\u5728\u90A3\u4EFD HTML \u4E0A\u53D6 `chapterList`\u3002\r\n- `chapterList`\uFF1A\u4ECE\u4F5C\u54C1\u8BE6\u60C5\u4E2D\u9009\u51FA\u5168\u90E8\u7AE0\u8282\u3002\u4E66\u7C4D\u662F\u7AE0\uFF0C\u6F2B\u753B\u662F\u8BDD\u6216\u5206\u7EC4\uFF0C\u5F71\u89C6\u662F\u96C6\uFF0C\u97F3\u9891\u662F\u6B4C\u66F2\u6216\u5355\u96C6\u3002\r\n- `chapterName`\uFF1A\u8FD9\u4E00\u7AE0\u7684\u540D\u79F0\u3002\u4E66\u7C4D\u662F\u7AE0\u540D\uFF0C\u6F2B\u753B\u662F\u8BDD\u540D\uFF0C\u5F71\u89C6\u662F\u96C6\u540D\uFF0C\u97F3\u9891\u662F\u66F2\u540D\u6216\u5355\u96C6\u540D\u3002\r\n- `chapterResult`\uFF1A\u8FD9\u4E00\u7AE0\u7684\u5185\u5BB9\u5730\u5740\uFF0C\u4EA4\u7ED9\u4E0B\u4E00\u5C42\u3002\u53EF\u4EE5\u662F\u7AE0\u8282\u9875\uFF0C\u4E5F\u53EF\u4EE5\u662F\u8FD4\u56DE\u64AD\u653E\u5730\u5740\u7684\u63A5\u53E3\u3002\r\n\r\n\u6B63\u6587\u6216\u5A92\u4F53\uFF1A\r\n\r\n- `contentUrl`\uFF1A`$result` \u8868\u793A\u8BF7\u6C42 `chapterResult`\u3002\r\n- `contentItems`\uFF1A\u4E66\u7C4D\u662F\u6B63\u6587\uFF0C\u6F2B\u753B\u662F\u56FE\u7247 URL \u5217\u8868\uFF0C\u5F71\u89C6\u548C\u97F3\u9891\u662F\u53EF\u64AD\u653E URL\u3002\r\n- \u5C0F\u8BF4\u6709\u4E0B\u4E00\u9875\u65F6\u5199 `contentNextUrl`\u3002\r\n\r\n`||` \u8868\u793A\u9009\u62E9\u5668\u56DE\u9000\u3002`##\u6B63\u5219##\u66FF\u6362` \u7528\u6765\u6E05\u6D17\u3002`{{$.id}}` \u6216 `{{\u9009\u62E9\u5668}}` \u7528\u6765\u62FC\u8FDB URL \u6216\u6807\u9898\u3002`@js:` \u548C `loadJs` \u4F1A\u5728\u670D\u52A1\u7AEF\u6267\u884C\uFF0C\u5411\u7528\u6237\u8BF4\u660E\u540E\u518D\u5BFC\u5165\u3002\r\n\r\n## \u89C4\u5219\u9AA8\u67B6\r\n\r\n\u56DB\u79CD\u6E90\u7528\u540C\u4E00\u4EFD\u7ED3\u6784\u3002`contentType` \u4E66\u7C4D\u4E3A 1\uFF0C\u6F2B\u753B\u4E3A 0\uFF0C\u5F71\u89C6\u4E3A 2\uFF0C\u97F3\u9891\u4E3A 3\u3002`discoverList`\u3001`searchList` \u9009\u4F5C\u54C1\uFF0C`chapterList` \u9009\u7AE0\u8282\uFF0C`contentItems` \u6309\u4E0A\u8868\u53D6\u6B63\u6587\u3001\u56FE\u7247\u5730\u5740\u3001\u64AD\u653E\u5730\u5740\u6216\u97F3\u9891\u5730\u5740\u3002\u9009\u62E9\u5668\u6362\u6210\u76EE\u6807\u7AD9\u7684\u771F\u5B9E\u5B57\u6BB5\u3002\r\n\r\n```json\r\n{\r\n  "name": "\u793A\u4F8B\u6E90",\r\n  "host": "https://example.com",\r\n  "contentType": 1,\r\n  "enableDiscover": true,\r\n  "discoverUrl": "\u5206\u7C7B::/list?page=$page",\r\n  "discoverList": "$.items[*]",\r\n  "discoverName": "$.name",\r\n  "discoverCover": "$.cover",\r\n  "discoverResult": "/work/{{$.id}}",\r\n  "enableSearch": true,\r\n  "searchUrl": "/search?keyword=$keyword&page=$page",\r\n  "searchList": "$.items[*]",\r\n  "searchName": "$.name",\r\n  "searchResult": "/work/{{$.id}}",\r\n  "chapterUrl": "$result",\r\n  "chapterList": "$.chapters[*]",\r\n  "chapterName": "$.name",\r\n  "chapterResult": "/chapter/{{$.id}}",\r\n  "contentUrl": "$result",\r\n  "contentItems": "$.content"\r\n}\r\n```\r\n\r\n## \u5BFC\u5165\u524D\u81EA\u68C0\r\n\r\n\u8C03\u7528\u5DE5\u5177\u524D\u9010\u6761\u6838\u5BF9\uFF0C\u6709\u4E00\u6761\u4E0D\u6210\u7ACB\u5C31\u5148\u6539\u89C4\u5219\uFF1A\r\n\r\n1. `searchResult` \u6216 `discoverResult` \u662F\u8BE5\u7C7B\u578B\u7684\u4F5C\u54C1\u8BE6\u60C5\uFF1A\u4E66\u9875\u3001\u6F2B\u753B\u9875\u3001\u5F71\u89C6\u9875\uFF0C\u6216\u6B4C\u5355\u3001\u4E13\u8F91\u3001\u6709\u58F0\u4F5C\u54C1\u9875\u3002\r\n2. `chapterList` \u4ECE\u8FD9\u4EFD\u8BE6\u60C5\u4E2D\u9009\u51FA\u7AE0\u8282\uFF1A\u7AE0\u3001\u8BDD\u3001\u96C6\uFF0C\u6216\u6B4C\u66F2\u3001\u5355\u96C6\u3002\r\n3. `chapterResult` \u80FD\u88AB `contentUrl` \u8BF7\u6C42\u5230\u3002\r\n4. `contentItems` \u5BF9\u5E94\u8BE5\u7C7B\u578B\uFF1A\u4E66\u7C4D\u662F\u6B63\u6587\uFF0C\u6F2B\u753B\u662F\u56FE\u7247\u5730\u5740\uFF0C\u5F71\u89C6\u662F\u64AD\u653E\u5730\u5740\uFF0C\u97F3\u9891\u662F\u97F3\u9891\u5730\u5740\u3002\r\n\r\n## \u600E\u4E48\u5BFC\u5165\r\n\r\n1. \u6309\u4E0A\u9762\u5199\u6210\u4E00\u6574\u4EFD\u89C4\u5219 JSON\u3002\u7F51\u7AD9\u9996\u9875\u4E0D\u80FD\u5F53\u4F5C `text`\u3002`keyword` \u8981\u6362\u6210\u8FD9\u4E2A\u7AD9\u4E0A\u771F\u5B9E\u5B58\u5728\u3001\u80FD\u641C\u51FA\u4F5C\u54C1\u7684\u8BCD\u3002\r\n2. \u8C03\u7528 `taichi_media_import_sources`\u3002`text` \u662F\u6574\u6BB5\u89C4\u5219 JSON\uFF08\u4E0D\u662F\u5355\u72EC\u518D\u4F20 id\uFF09\u3002\r\n3. \u5DE5\u5177\u5728\u5199\u5165\u524D\u8DD1\u5B8C\u6574\u94FE\u3002\u4EE5\u5F71\u89C6\u4E3A\u4F8B\uFF0C\u4E94\u6B65\u90FD\u6210\u529F\u624D\u521B\u5EFA\u6216\u8986\u76D6\uFF1A\u80FD\u641C\u7D22\u5230\u4F5C\u54C1\uFF0C\u6709\u5206\u7C7B\uFF0C\u5206\u7C7B\u4E2D\u6709\u5185\u5BB9\uFF0C\u8BE6\u60C5\u9875\u6709\u5267\u96C6\uFF0C\u5267\u96C6\u80FD\u64AD\u653E\u3002\u4E66\u7C4D\u3001\u6F2B\u753B\u3001\u97F3\u9891\u8D70\u540C\u4E00\u6761\u94FE\uFF0C\u53EA\u662F\u6700\u540E\u4E24\u6B65\u5206\u522B\u662F\u7AE0\u8282\u548C\u6B63\u6587\u3001\u8BDD\u548C\u56FE\u7247\u5730\u5740\u3001\u66F2\u76EE\u548C\u97F3\u9891\u5730\u5740\u3002\r\n4. \u4EFB\u4E00\u6B65\u5931\u8D25\u5C31\u4E0D\u4F1A\u5199\u5165\u3002`import.saved` \u91CC\u53EA\u6709\u901A\u8FC7\u7684\u6E90\uFF1B\u5931\u8D25\u539F\u56E0\u5728 `tests` \u548C `import.rejected`\u3002\u6539\u6B63\u540E\u518D\u5BFC\u5165\u3002\u65B0\u6E90\u6CBF\u7528\u8FD4\u56DE\u91CC\u7684 id\uFF1B\u8FD8\u6CA1\u521B\u5EFA\u51FA\u6765\u65F6\uFF0C\u4FDD\u6301 `host` \u548C\u7C7B\u578B\u4E0D\u53D8\u5373\u53EF\u5BF9\u4E0A\u540C\u4E00\u6761\u3002\u5DF2\u6709\u6E90\u6CA1\u901A\u8FC7\u6D4B\u8BD5\u65F6\u4FDD\u6301\u539F\u89C4\u5219\uFF0C\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002\r\n5. \u53EA\u6709 `status: ok` \u624D\u8868\u793A\u6574\u94FE\u901A\u8FC7\u5E76\u4E14\u5DF2\u7ECF\u5199\u5165\u3002\u5931\u8D25\u65F6\u4E0D\u8981\u544A\u8BC9\u7528\u6237\u6E90\u5DF2\u7ECF\u53EF\u7528\u3002\r\n\r\n## \u600E\u4E48\u4FEE\u5DF2\u6709\u6E90\r\n\r\n\u7528\u6237\u8981\u68C0\u67E5\u3001\u4FEE\u6539\u6216\u4FEE\u590D\u591A\u9605\u91CC\u5DF2\u7ECF\u5B58\u5728\u7684\u6E90\u65F6\uFF0C\u4E0D\u8981\u51ED\u8BB0\u5FC6\u91CD\u5199\u3002\u5148\u8BFB\u51FA\u539F\u89C4\u5219\uFF0C\u518D\u6539\uFF1A\r\n\r\n1. \u8C03\u7528 `taichi_media_list_sources`\u3002\u53EF\u7528 `kind`\uFF08manga / novel / video / audio\uFF09\u548C `query`\uFF08\u540D\u79F0\u6216 host\uFF09\u7F29\u5C0F\u8303\u56F4\uFF0C\u4ECE\u6458\u8981\u91CC\u62FF\u5230 `id`\u3002\r\n2. \u8C03\u7528 `taichi_media_get_source`\u3002`id` \u662F\u4E0A\u4E00\u6B65\u7684\u7F16\u53F7\u3002\u8FD4\u56DE\u91CC\u7684 `rule` \u662F\u5B8C\u6574\u4EA6\u641C\u89C4\u5219\u3002\r\n3. \u5728\u8FD9\u4EFD `rule` \u4E0A\u6539\u9009\u62E9\u5668\u6216\u5B57\u6BB5\u3002\u4E09\u5C42\u81EA\u68C0\u4ECD\u7136\u8981\u8FC7\u3002\r\n4. \u8C03\u7528 `taichi_media_import_sources`\u3002`text` \u5FC5\u987B\u4FDD\u7559\u539F\u6765\u7684 `id`\u3002\u6574\u94FE\u901A\u8FC7\u624D\u4F1A\u8986\u76D6\uFF1B\u5931\u8D25\u5219\u539F\u89C4\u5219\u8FD8\u5728\u3002\r\n\r\n\u65B0\u5EFA\u7F51\u7AD9\u6E90\u4ECD\u6309\u300C\u5199\u5B8C\u6574\u4E09\u5C42\u518D\u5BFC\u5165\u300D\u3002\u53EA\u6709\u4FEE\u5DF2\u6709\u6E90\u624D\u8D70 list \u2192 get \u2192 \u6539 \u2192 import\u3002\r\n\r\n## \u53C2\u6570\r\n\r\n- `text`\uFF1A\u89C4\u5219 JSON\u3001\u6570\u7EC4\u3001`eso://`\uFF0C\u6216\u89C4\u5219\u6587\u4EF6 URL\r\n- `kind`\uFF1A\u89C4\u5219\u91CC\u6CA1\u6709 `contentType` \u65F6\u586B\u5199\uFF0Cmanga / novel / video / audio\r\n- `confirmed`\uFF1A\u89C4\u5219\u91CC\u6709 `@js:` \u6216 `loadJs` \u65F6\uFF0C\u5411\u7528\u6237\u8BF4\u660E\u811A\u672C\u4F1A\u5728\u670D\u52A1\u7AEF\u6267\u884C\uFF0C\u540C\u610F\u540E\u518D\u4F20 true\r\n- `keyword`\uFF1A\u7528\u6765\u8BD5\u641C\u7D22\u7684\u8BCD\uFF0C\u53EF\u4EE5\u4E0D\u4F20\r\n\r\n## \u8FD4\u56DE\u91CC\u5728\u8BF4\u4EC0\u4E48\r\n\r\n`needsKind`\uFF1A\u8FD8\u6CA1\u5199\u5165\uFF0C\u8865\u4E0A\u7C7B\u578B\u518D\u8C03\u3002`needsConfirm`\uFF1A\u89C4\u5219\u542B\u811A\u672C\uFF0C\u8FD8\u6CA1\u5199\u5165\u3002`rejected`\uFF1A\u8FD9\u6761\u6CA1\u88AB\u63A5\u53D7\uFF0C\u770B `reason`\u3002\r\n\r\n`tested: true` \u65F6\u6BCF\u6761\u6709 `status`\uFF1Aok \u6216 fail\u3002`stage` \u662F\u7B2C\u4E00\u6B21\u5931\u8D25\u7684\u4F4D\u7F6E\uFF1Asearch\u3001discover\u3001chapter\u3001content\u3002`message` \u5217\u51FA\u6240\u6709\u6CA1\u901A\u8FC7\u7684\u6B65\u9AA4\u3002`fail` \u8868\u793A\u8FD9\u6761\u6CA1\u6709\u5199\u5165\u3002\r\n\r\n\u542B `@web:` \u7684\u89C4\u5219\u65E0\u6CD5\u5728\u670D\u52A1\u7AEF\u8DD1\u8FD9\u4E94\u6B65\uFF0C\u5DE5\u5177\u4F1A\u62D2\u7EDD\uFF0C\u4E0D\u4FDD\u5B58\u3002\r\n\r\n\u6574\u94FE\u901A\u8FC7\u5E76\u5199\u5165\u4E4B\u540E\uFF0C\u518D\u544A\u8BC9\u7528\u6237\u8FD9\u56DB\u7C7B\u91CC\u7684\u8FD9\u6761\u6E90\u5DF2\u7ECF\u5728\u591A\u9605\u91CC\u3002\r\n';

// src/server/agent-skill.ts
var TAICHI_MEDIA_SKILL_NAME = "taichi-media";
var TAICHI_MEDIA_SKILL_DESCRIPTION = "\u914D\u7F6E\u548C\u4F7F\u7528\u591A\u9605\u3002\u7528\u6237\u7ED9\u51FA\u7F51\u7AD9\u6216\u4EA6\u641C\u89C4\u5219\uFF0C\u5E0C\u671B\u6DFB\u52A0\u3001\u521B\u5EFA\u6216\u5BFC\u5165\u4E66\u7C4D\u3001\u6F2B\u753B\u3001\u5F71\u89C6\u3001\u97F3\u9891\u6E90\u65F6\u4F7F\u7528\uFF1B\u8BFB\u5B8C\u540E\u6309\u4F5C\u54C1\u3001\u7AE0\u8282\u3001\u5185\u5BB9\u4E09\u5C42\u5199\u6210\u5B8C\u6574\u89C4\u5219\uFF0C\u518D\u7528 taichi_media_import_sources \u5199\u5165\u591A\u9605\u3002\u8981\u68C0\u67E5\u6216\u4FEE\u590D\u5DF2\u6709\u6E90\u65F6\uFF0C\u5148\u7528 taichi_media_list_sources \u5B9A\u4F4D\uFF0C\u518D\u7528 taichi_media_get_source \u53D6\u51FA\u89C4\u5219\uFF0C\u6539\u5B8C\u540E\u4FDD\u7559\u539F id \u91CD\u65B0\u5BFC\u5165\u3002";
var TAICHI_MEDIA_SKILL = {
  name: TAICHI_MEDIA_SKILL_NAME,
  description: TAICHI_MEDIA_SKILL_DESCRIPTION,
  // Match oil-creator / runtime skill registrations: source must be "runtime".
  source: "runtime",
  invocation: { modelInvocable: true, userInvocable: true },
  content: taichi_media_SKILL_default
};
var TAICHI_MEDIA_SKILL_CONTENT = TAICHI_MEDIA_SKILL.content;
function registerMediaAgentSkill(ctx) {
  return ctx.skills.register(TAICHI_MEDIA_SKILL);
}

// packages/any-reader-core/dist/shared/core.c7c5345a.mjs
import { camelCase as L } from "lodash-es";
import { ContentType as j } from "@any-reader/rule-utils";
import * as O from "cheerio";
import { load as f } from "cheerio";
import { JSONPath as U } from "jsonpath-plus";
import R from "crypto-js";
import C from "xpath.js";
import { DOMParser as N, MIME_TYPE as D } from "@xmldom/xmldom";
import W from "axios";
import P from "iconv-lite";
import T from "content-type";
import F from "chardet";
var I = Object.defineProperty;
var k = (r2, t, e) => t in r2 ? I(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var E = (r2, t, e) => (k(r2, typeof t != "symbol" ? t + "" : t, e), e);
function q(r2) {
  return r2.split("#EXTINF:").map((t) => Array.from(t.matchAll(/ (.*?)="(.*?)"/g)).reduce((e, n) => {
    e[L(n[1])] = n[2];
    const a = t.split(`
`).filter((s) => /^https?:\/\//.test(s));
    return a.length === 1 && (e.url = a[0]), e;
  }, {})).filter((t) => t.url && t.tvgId);
}
var B = class {
  constructor(t) {
    E(this, "_rule"), E(this, "_m3u", []), this._rule = t;
  }
  async contentDecoder(t) {
    return t;
  }
  async _getM3UList() {
    if (this._m3u.length) return;
    const t = await fetch(this._rule.host).then((e) => e.text());
    this._m3u = q(t);
  }
  async search() {
    return [];
  }
  async getChapter(t) {
    return [{ name: "\u64AD\u653E", url: t, cover: "", time: "" }];
  }
  async getContent(t) {
    return [t];
  }
  async discoverMap() {
    return await this._getM3UList(), this._m3u.reduce((t, e) => (t.find((n) => n.name === e.groupTitle) || t.push({ name: e.groupTitle, pairs: [{ name: "\u5168\u90E8", value: JSON.stringify(this._m3u.filter((n) => n.groupTitle === e.groupTitle).map((n) => ({ url: n.url, name: n.tvgId, cover: n.tvgLogo, author: "", chapter: "", description: "" }))) }] }), t), []);
  }
  async discover(t) {
    return JSON.parse(t);
  }
};
var z = class extends Error {
};
var H = W.create({ timeout: 6e3 });
function K(r2, t) {
  return r2.replace(/\$keyword|\$pageSize|\$page|\$host|\$result|searchKey|searchPage/g, (e) => t[e] || "");
}
function m(r2, t = "", e = "", n, a = 1, s = 20) {
  const i = { $keyword: t, searchKey: t, $host: n.host, $result: e, searchPage: a, $pageSize: s, $page: a };
  let l = { method: "get", url: r2 };
  typeof r2 == "object" && (l = r2), l.url = K(l.url, i), l.url.startsWith("{") && Object.assign(l, JSON.parse(l.url));
  const g = n.host.trim();
  l.url.startsWith("//") ? g.startsWith("https") ? l.url = `https:${l.url}` : l.url = `http:${l.url}` : !l.url.startsWith("http") && !l.url.startsWith("ftp") && (l.url = g + l.url), l.method === "post" && typeof l.body == "object" && Object.assign(l, { body: void 0, data: l.body }), l.headers || (l.headers = {});
  const o2 = n.userAgent || "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.80 Safari/537.36 Edg/98.0.1108.50";
  return typeof o2 == "string" ? o2.startsWith("{") && o2.endsWith("}") ? Object.assign(l.headers, JSON.parse(o2)) : l.headers["User-Agent"] = o2 : typeof o2 == "object" && Object.assign(l.headers, o2), l.encoding, Object.assign({ responseType: "arraybuffer", responseEncoding: void 0 }, l);
}
async function b(r2) {
  const t = await H(r2).then((e) => {
    const n = T.parse(e.headers["content-type"] || "");
    let a = n.parameters.charset;
    a || (a = F.detect(e.data));
    let s = P.decode(e.data, a || "utf8");
    return n.type === "text/html" && /<!doctype html>/i.test(s) && (s = f(s, null, true).html()), s;
  }).catch((e) => {
    throw new z(e.message);
  });
  return { params: r2, body: t };
}
async function A(r2, t) {
  return (await b(m(r2, "", "", t))).body;
}
var Z = class {
  log() {
  }
  trace() {
  }
  debug() {
  }
  info() {
  }
  warn() {
  }
  error() {
  }
};
var c = ((r2) => (r2[r2.Off = -1] = "Off", r2[r2.Fatal = 0] = "Fatal", r2[r2.Error = 1] = "Error", r2[r2.Warn = 2] = "Warn", r2[r2.Info = 3] = "Info", r2[r2.Debug = 4] = "Debug", r2[r2.Trace = 5] = "Trace", r2))(c || {});
var X = Object.defineProperty;
var G = (r2, t, e) => t in r2 ? X(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var w = (r2, t, e) => (G(r2, typeof t != "symbol" ? t + "" : t, e), e);
var _ = /(\$page)|((^|[^a-zA-Z'"_/-])page([^a-zA-Z0-9'"]|$))/;
var V = class {
  constructor(t, e) {
    w(this, "rule"), w(this, "_nextUrl"), w(this, "analyzerManager"), this.rule = t, this._nextUrl = /* @__PURE__ */ new Map(), this.analyzerManager = e, this.JSEngine.init(), this.JSEngine.setEnvironment({ host: this.rule.host, $host: this.rule.host, cookie: this.rule.cookies, rule: t, page: 1, $page: 1, $pageSize: 20, searchPage: 1 }), this.analyzerManager.logLevel >= c.Debug && this.analyzerManager.logger.debug(`[\u521D\u59CB\u5316\u89C4\u5219] ${t.id} ${t.name}`);
  }
  get JSEngine() {
    return this.analyzerManager.JSEngine;
  }
  async request(t) {
    this.analyzerManager.logLevel >= c.Debug && this.analyzerManager.logger.debug(`[\u7F51\u7EDC\u8BF7\u6C42] -> ${JSON.stringify(t || {})}`);
    const e = await b(t);
    return this.analyzerManager.logLevel >= c.Debug && this.analyzerManager.logger.debug(`[\u7F51\u7EDC\u8BF7\u6C42] <- ${String(e.body)}`), e;
  }
  async search(t, e = 1, n = 20) {
    this.analyzerManager.logLevel >= c.Debug && this.analyzerManager.logger.debug(`[\u641C\u7D22] ${t}`);
    let a = "", s = this.rule.searchUrl;
    const i = t.match(/url@.+?@url/s);
    if (i !== null && i[0].length > 0 && (s = i[0].substring(4, i[0].length - 4), t = t.substring(i[0].length)), (e === 1 || _.test(s)) && (a = s), a === null) return [];
    let l = "", g = "";
    if (this.JSEngine.setEnvironment({ page: e, $keyword: t, keyword: t, searchKey: t }), this.rule.searchUrl !== "null") {
      const h = await this.request(m(await this.analyzerManager.parseJsUrl(a), t, "", this.rule, e, n));
      g = h.body, l = h.params.url;
    }
    const o2 = await this.getList(g, this.rule.searchList), u = [];
    for (const h of o2) u.push({ searchUrl: l, cover: await this.analyzerManager.getString(this.rule.searchCover, h), name: (await this.analyzerManager.getString(this.rule.searchName, h)).trim(), author: await this.analyzerManager.getString(this.rule.searchAuthor, h), chapter: await this.analyzerManager.getString(this.rule.searchChapter, h), description: await this.analyzerManager.getString(this.rule.searchDescription, h), url: await this.analyzerManager.getUrl(this.rule.searchResult, this.rule.host, h) });
    return u;
  }
  async getList(t, e) {
    const n = e.startsWith("-"), a = await this.analyzerManager.getElements(n ? e.substring(1) : e, t);
    return n && a.reverse(), a;
  }
  async getChapter(t, e = 1) {
    if (this.analyzerManager.logLevel >= c.Debug && this.analyzerManager.logger.debug(`[getChapter] result:${t}`), this.JSEngine.setEnvironment({ result: t }), this.rule.chapterUrl === "\u6B63\u6587") return [{ url: t, name: this.rule.chapterUrl, cover: "", time: "" }];
    const n = this.rule.chapterUrl || t;
    let a = "";
    if (this.JSEngine.setEnvironment({ page: e }), n !== "null") {
      const l = await this.request(m(await this.analyzerManager.parseJsUrl(n), "", t, this.rule, e));
      a = l.body, this.JSEngine.setEnvironment({ baseUrl: l.params.url });
    }
    if (this.JSEngine.setEnvironment({ lastResult: t, result: a }), this.rule.enableMultiRoads && this.rule.chapterRoads) {
      const l = await this.analyzerManager.getElements(this.rule.chapterRoads, a), g = [];
      for (let o2 = 0; o2 < l.length; o2++) {
        const u = l[o2], h = (this.rule.chapterRoadName ? (await this.analyzerManager.getString(this.rule.chapterRoadName, u)).trim() : "") || `\u7EBF\u8DEF ${o2 + 1}`, v2 = await this.getList(u, this.rule.chapterList);
        for (const J2 of v2) g.push(await this.readChapter(J2, h));
      }
      if (g.length > 0) return g;
    }
    const s = await this.getList(a, this.rule.chapterList), i = [];
    for (const l of s) i.push(await this.readChapter(l));
    return i;
  }
  async readChapter(t, e = "") {
    const n = { cover: await this.analyzerManager.getString(this.rule.chapterCover, t), name: (await this.analyzerManager.getString(this.rule.chapterName, t)).trim(), time: await this.analyzerManager.getString(this.rule.chapterTime, t), url: await this.analyzerManager.getUrl(this.rule.chapterResult, this.rule.host, t) };
    return e && (n.road = e), n;
  }
  async getContent(t) {
    this.analyzerManager.logLevel >= c.Debug && this.analyzerManager.logger.debug(`[getChapter] result:${t}`), this.JSEngine.setEnvironment({ result: t });
    const e = !!this.rule.contentNextUrl, n = this.rule.contentUrl || t, a = [];
    let s = 1, i = "", l = "";
    do {
      if (i = "", s === 1 ? i = n : e ? l && (i = l) : _.test(n) && (i = n), !i) return a;
      try {
        let g = "", o2 = "";
        if (i !== "null") {
          const h = await this.request(m(await this.analyzerManager.parseJsUrl(i), "", t, this.rule));
          g = h.params.url, o2 = h.body;
        }
        this.JSEngine.setEnvironment({ page: s, lastResult: t, result: o2, baseUrl: g }), e ? l = await this.analyzerManager.getString(this.rule.contentNextUrl, o2) : l = "";
        let u = await this.analyzerManager.getStringList(this.rule.contentItems, o2);
        this.rule.contentType === j.NOVEL && (u = u.join(`
`).split(`
`).map((h) => h.trim()).filter((h) => h)), a.push(...u);
      } catch (g) {
        console.warn(g);
        break;
      }
      s++;
    } while (true);
    return a;
  }
  async discoverMap() {
    const t = [], e = /* @__PURE__ */ new Map();
    let n = this.rule.discoverUrl.trimStart();
    n.startsWith("@js:") && (this.JSEngine.setEnvironment({ page: 1, baseUrl: this.rule.host }), n = await this.JSEngine.evaluate(`${n.substring(4)};`));
    const a = Array.isArray(n) ? n.map((s) => s.toString()) : typeof n == "string" ? n.split(/\n\s*|&&/) : [];
    for (const s of a) {
      if (s.trim().length === 0) continue;
      const i = s.split("::"), l = i[i.length - 1].trim();
      let g = "\u5168\u90E8", o2 = "\u5168\u90E8";
      i.length === 2 ? (g = i[0].trim(), o2 = "\u5168\u90E8") : i.length === 3 && (g = i[0].trim(), o2 = i[1].trim()), e.has(g) ? t[e.get(g)].pairs.push({ name: o2, value: l }) : (e.set(g, t.length), t.push({ name: g, pairs: [{ name: o2, value: l }] }));
    }
    return t.length === 0 && (this.rule.host.startsWith("http") ? t.push({ name: "\u5168\u90E8", pairs: [{ name: "\u5168\u90E8", value: this.rule.host }] }) : t.push({ name: "example", pairs: [{ name: "example", value: "http://example.com/" }] })), t;
  }
  async discover(t, e = 1) {
    this.JSEngine.setEnvironment({ result: t });
    const n = this.rule.discoverNextUrl !== void 0 && this.rule.discoverNextUrl.length > 0;
    let a;
    if (e === 1) a = t;
    else if (n && e > 1) {
      const o2 = this._nextUrl.get(t);
      o2 !== void 0 && o2.length > 0 && (a = o2);
    } else /(\$page)|((^|[^a-zA-Z'"_/-])page([^a-zA-Z0-9'"]|$))/.test(t) && (a = t);
    if (!a) return [];
    const s = "";
    let i = "";
    if (a !== "null") {
      const { body: o2 } = await this.request(m(await this.analyzerManager.parseJsUrl(a), "", "", this.rule));
      i = o2;
    }
    this.JSEngine.setEnvironment({ page: 1, lastResult: t, result: i, baseUrl: this.rule.host }), n ? this._nextUrl.set(t, await this.analyzerManager.getString(this.rule.discoverNextUrl, i)) : this._nextUrl.delete(t);
    const l = await this.getList(i, this.rule.discoverList), g = [];
    for (const o2 of l) {
      const u = await this.analyzerManager.getString(this.rule.discoverTags, o2);
      let h = [];
      u !== void 0 && u.trim() !== "" && (h = u.split(" ").filter((v2) => v2 !== "")), g.push({ searchUrl: s, cover: await this.analyzerManager.getString(this.rule.discoverCover, o2), name: await this.analyzerManager.getString(this.rule.discoverName, o2), author: await this.analyzerManager.getString(this.rule.discoverAuthor, o2), chapter: await this.analyzerManager.getString(this.rule.discoverChapter, o2), description: await this.analyzerManager.getString(this.rule.discoverDescription, o2), url: await this.analyzerManager.getString(this.rule.discoverResult, o2), tags: h });
    }
    return g;
  }
  contentDecoder(t) {
    return this.analyzerManager.getString(this.rule.contentDecoder, t);
  }
};
var Y = Object.defineProperty;
var Q = (r2, t, e) => t in r2 ? Y(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var tt = (r2, t, e) => (Q(r2, typeof t != "symbol" ? t + "" : t, e), e);
var p = class {
  constructor(t) {
    tt(this, "JSEngine"), this.JSEngine = t.JSEngine;
  }
  parse(t) {
    throw new Error("Method not implemented.");
  }
  getString(t) {
    throw new Error("Method not implemented.");
  }
  getStringList(t) {
    throw new Error("Method not implemented.");
  }
  getElements(t) {
    throw new Error("Method not implemented.");
  }
};
var et = Object.defineProperty;
var rt = (r2, t, e) => t in r2 ? et(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var nt = (r2, t, e) => (rt(r2, typeof t != "symbol" ? t + "" : t, e), e);
function at(r2) {
  return r2.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/<br\/>/g, `
`);
}
function st(r2) {
  return at(r2.replaceAll(/<\/?(?:div|p|br|hr|h\d|article|b|dd|dl)[^>]*>/g, `
`).replace(/<!--[\w\W\r\n]*?-->/gim, ""));
}
var it = class extends p {
  constructor() {
    super(...arguments), nt(this, "_content");
  }
  parse(t) {
    Array.isArray(t) ? this._content = t.join(`
`) : this._content = t;
  }
  async getString(t) {
    return (await this.getStringList(t)).join("  ");
  }
  _getResult(t, e) {
    const n = f(e || this._content, null, false);
    switch (t) {
      case "text":
        return n.text() || "";
      case "textNodes":
        return n.root().children().map((a, s) => n(s).text()).get().join(`
`).trim() || "";
      case "outerHtml":
        return n.html() || "";
      case "innerHtml":
        return n.root().map((a, s) => n(s).html()).get().join(`
`).trim() || "";
      case "html":
        return st(n.html()) || "";
    }
    return t && n(e || this._content).attr(t)?.trim() || "";
  }
  async getStringList(t) {
    if (!t.includes("@")) return [this._getResult(t)];
    const [e, n] = t.split("@"), a = f(this._content, null, false);
    return a(e).map((s, i) => this._getResult(n, a(i).toString())).get();
  }
  async getElements(t) {
    const e = f(this._content, null, false);
    return e(`${t.trim()}`).map((n, a) => e(a).toString()).get();
  }
};
var lt = Object.defineProperty;
var ot = (r2, t, e) => t in r2 ? lt(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var gt = (r2, t, e) => (ot(r2, typeof t != "symbol" ? t + "" : t, e), e);
var d = class extends p {
  constructor() {
    super(...arguments), gt(this, "_content");
  }
  parse(t) {
    this._content = t;
  }
  async getString(t) {
    const e = await this.getElements(t);
    return Array.isArray(e) ? e.join("  ") : e;
  }
  async getStringList(t) {
    return this.getElements(t);
  }
  async getElements(t) {
    return await this.JSEngine.evaluate(t, { result: this._content });
  }
};
var ht = Object.defineProperty;
var ut = (r2, t, e) => t in r2 ? ht(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var ct = (r2, t, e) => (ut(r2, typeof t != "symbol" ? t + "" : t, e), e);
var pt = class extends p {
  constructor() {
    super(...arguments), ct(this, "_content");
  }
  parse(t) {
    typeof t == "string" ? this._content = JSON.parse(t) : this._content = t;
  }
  async getString(t) {
    const e = await this.getElements(t);
    return Array.isArray(e) ? e.join("  ") : e;
  }
  async getStringList(t) {
    return this.getElements(t);
  }
  async getElements(t) {
    const e = U({ path: t, json: this._content });
    return Array.isArray(e) && e.length === 1 ? e[0] : e;
  }
};
var yt = Object.defineProperty;
var mt = (r2, t, e) => t in r2 ? yt(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var ft = (r2, t, e) => (mt(r2, typeof t != "symbol" ? t + "" : t, e), e);
var dt = class extends p {
  constructor() {
    super(...arguments), ft(this, "_content");
  }
  parse(t) {
    this._content = t;
  }
  async getString(t) {
    const e = this.getElements(t);
    return Array.isArray(e) ? e.join("  ") : e;
  }
  _getResult() {
    return "";
  }
  async getStringList() {
    return [];
  }
  async getElements(t) {
    return t;
  }
};
var vt = Object.defineProperty;
var bt = (r2, t, e) => t in r2 ? vt(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var wt = (r2, t, e) => (bt(r2, typeof t != "symbol" ? t + "" : t, e), e);
var St = class extends p {
  constructor() {
    super(...arguments), wt(this, "_content");
  }
  replaceSmart(t) {
    function e(s) {
      return (...i) => s.replace(/\$(\d+)/, (...l) => i[+l[1]]);
    }
    if (!t) return (s) => s;
    const n = t.split("##"), a = RegExp(n[0], "g");
    if (n.length === 1) return (s) => s.replaceAll(a, "");
    {
      const s = n[1];
      return s.includes("$") ? n.length === 2 ? (i) => i.replace(a, e(s)) : (i) => i.replace(a, e(s)) : n.length === 2 ? (i) => i.replaceAll(a, s) : (i) => i.replace(a, s);
    }
  }
  parse(t) {
    Array.isArray(t) ? this._content = t.join(`
`) : this._content = t;
  }
  async getString(t) {
    return this.replaceSmart(t)(this._content);
  }
  async getStringList(t) {
    return [await this.getString(t)];
  }
  async getElements(t) {
    return this.getString(t);
  }
};
function $(r2, t) {
  const e = new N().parseFromString(r2, D.HTML);
  return C(e, t).map((n) => String(n));
}
var Et = Object.defineProperty;
var zt = (r2, t, e) => t in r2 ? Et(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var At = (r2, t, e) => (zt(r2, typeof t != "symbol" ? t + "" : t, e), e);
var _t = class extends p {
  constructor() {
    super(...arguments), At(this, "_content");
  }
  parse(t) {
    Array.isArray(t) ? this._content = t.join(`
`) : this._content = t;
  }
  async getString(t) {
    const e = await this.getElements(t);
    return Array.isArray(e) ? e.join("  ") : e;
  }
  async getStringList(t) {
    return this.getElements(t);
  }
  async getElements(t) {
    return $(this._content, t);
  }
};
var $t = Object.defineProperty;
var Mt = (r2, t, e) => t in r2 ? $t(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var xt = (r2, t, e) => (Mt(r2, typeof t != "symbol" ? t + "" : t, e), e);
var M = class {
  static init() {
  }
  static setEnvironment(t) {
  }
  static async evaluate(...t) {
    throw new Error("Method not implemented.");
  }
};
xt(M, "environment");
function Jt(r2) {
  const t = function(e) {
    return A(e, r2);
  };
  return t.get = (e) => t(e), { cheerio: O, CryptoJS: R, fetch: fetch.bind(globalThis), __http__: (e) => A(e, r2), http: t, xpath: $ };
}
var S = class extends Error {
};
var Lt = Object.defineProperty;
var jt = (r2, t, e) => t in r2 ? Lt(r2, t, { enumerable: true, configurable: true, writable: true, value: e }) : r2[t] = e;
var y = (r2, t, e) => (jt(r2, typeof t != "symbol" ? t + "" : t, e), e);
var Ot = /@js:|@hetu:|@web:|@webview:|@css:|@json:|@http:|@xpath:|@match:|@regex:|@regexp:|@filter:|@replace:|@encode:|@decode:|^/gi;
var x = class {
  constructor(t, e, n = "") {
    y(this, "analyzer"), y(this, "rule"), y(this, "replace"), this.analyzer = t, this.rule = e, this.replace = n;
  }
};
var Ut = class {
  constructor(t) {
    y(this, "analyzers"), y(this, "logger"), y(this, "logLevel"), y(this, "JSEngine"), this.analyzers = t.analyzers || [], this.logger = t.logger || console, this.logLevel = t.logLevel || c.Off, this.JSEngine = t.JSEngine;
  }
  getAnalyzer(t) {
    for (const e of this.analyzers) if (e.pattern.test(t)) return e;
    return this.analyzers[0];
  }
  splitRuleReversed(t) {
    const e = Array.from(t.matchAll(Ot)).reverse(), n = [];
    let a = t.length;
    for (const s of e) {
      const i = s.index;
      let l = t.substring(i, a);
      a = i;
      const g = this.getAnalyzer(l);
      l = l.replace(g.replace || g.pattern, "");
      const o2 = l.indexOf("##");
      o2 > -1 ? n.push(new x(new g.Analyzer({ JSEngine: this.JSEngine }), l.substring(0, o2), l.substring(o2 + 2))) : n.push(new x(new g.Analyzer({ JSEngine: this.JSEngine }), l, ""));
    }
    return n.reverse();
  }
  async _getElements(t, e) {
    if (e || (e = t.rule), t.analyzer instanceof d) try {
      return await t.analyzer.getElements(e);
    } catch (n) {
      throw new S(n?.message);
    }
    if (e.includes("&&")) {
      const n = [];
      for (const a in e.split("&&")) {
        const s = await this._getElements(t, a);
        s && n.push(s);
      }
      return n;
    } else if (e.includes("||")) for (const n in e.split("||")) {
      const a = await this._getElements(t, n);
      if (a) return a;
    }
    try {
      return await t.analyzer.getElements(e);
    } catch (n) {
      throw new S(n?.message);
    }
  }
  async getElements(t, e) {
    let n = e;
    for (const a of this.splitRuleReversed(t)) a.analyzer.parse(n), n = await this._getElements(a);
    return Array.isArray(n) ? n : [n];
  }
  replaceSmart(t) {
    function e(s) {
      return (...i) => s.replace(/\$(\d+)/, (...l) => i[+l[1]]);
    }
    if (!t) return (s) => s;
    const n = t.split("##"), a = RegExp(n[0], "g");
    if (n.length === 1) return (s) => s.replaceAll(a, "");
    {
      const s = n[1];
      return s.includes("$") ? n.length === 2 ? (i) => i.replace(a, e(s)) : (i) => i.replace(a, e(s)) : n.length === 2 ? (i) => i.replaceAll(a, s) : (i) => i.replace(a, s);
    }
  }
  async _getString(t, e) {
    if (e === void 0 && (e = t.rule), t.analyzer instanceof d) {
      const a = await t.analyzer.getString(e);
      return a === null ? "" : Array.isArray(a) ? a.map((s) => typeof s < "u" && String(s).trim()).filter((s) => s).join("  ") : String(a).trim();
    }
    let n = "";
    if (e.includes("&&")) {
      const a = [];
      for (const s of e.split("&&")) {
        const i = await this._getString(t, s);
        i.length > 0 && a.push(i);
      }
      return a.join("  ");
    } else if (e.includes("||")) for (const a of e.split("||")) {
      const s = await this._getString(t, a);
      if (s.length > 0) return s;
    }
    else {
      const a = await t.analyzer.getString(e);
      Array.isArray(a) ? n = a.map((s) => typeof s < "u" && String(s).trim()).filter((s) => s).join("  ") : a !== null && (n = String(a).trim());
    }
    return n.length === 0 ? "" : this.replaceSmart(t.replace)(n);
  }
  async getString(t, e) {
    if (!t) return "";
    const n = /\{\{(.*?)\}\}/g, a = t.lastIndexOf("{{"), s = t.lastIndexOf("}}");
    if (a > -1 && a < s) {
      let l = 0;
      const g = [];
      for (const o2 of t.matchAll(n)) g.push(t.substring(l, o2.index)), l = o2.index + o2[0].length, g.push(await this.getString(o2[1], e));
      return l < t.length && g.push(t.substring(l)), g.join("");
    }
    let i = e;
    for (const l of this.splitRuleReversed(t)) l.analyzer.parse(i), i = await this._getString(l), l.replace && (i = this.replaceSmart(l.replace)(i));
    return i;
  }
  async _getStringList(t, e) {
    if (e === void 0 && (e = t.rule), t.analyzer instanceof d) return await t.analyzer.getStringList(e);
    if (e.includes("&&")) {
      const n = [];
      for (const a of e.split("&&")) {
        const s = await this._getStringList(t, a);
        Array.isArray(s) ? n.push(...s.map((i) => i?.trim()).filter((i) => i)) : s && s.trim() && n.push(s.trim());
      }
      return n;
    } else if (e.includes("||")) {
      let n = [];
      for (const a of e.split("||")) {
        const s = await this._getStringList(t, a);
        if (Array.isArray(s) ? n = s.map((i) => i?.trim()).filter((i) => i) : s && s.trim() && (n = [s.trim()]), n.length > 0) return n;
      }
    } else return await t.analyzer.getStringList(e);
    return [];
  }
  async getStringList(t, e) {
    if (!t) return [];
    const n = /\{\{(.*?)\}\}/g, a = t.lastIndexOf("{{"), s = t.lastIndexOf("}}");
    if (a > -1 && a < s) {
      let l = 0;
      const g = [];
      for (const o2 of t.matchAll(n)) g.push(t.substring(l, o2.index)), l = o2.index + o2[0].length, g.push(await this.getString(o2[1], e));
      return l < t.length && g.push(t.substring(l)), g.filter((o2) => o2);
    }
    let i = e;
    for (const l of this.splitRuleReversed(t)) l.analyzer.parse(i), i = await this._getStringList(l), l.replace && (i = this.replaceSmart(l.replace)(Array.isArray(i) ? i.join(`
`) : i));
    return Array.isArray(i) ? i : [i];
  }
  async parseJsUrl(t) {
    return t.startsWith("@js:") ? await this.JSEngine.evaluate(t.substring(4)) : t;
  }
  async getUrl(t, e = "", n = "") {
    let a = await this.getString(t, n);
    return typeof a != "string" || (a.startsWith("//") ? e.startsWith("https") ? a = `https:${a}` : a = `http:${a}` : a.startsWith("/") && (a = e + a)), a;
  }
};

// packages/any-reader-core/dist/index.mjs
import v from "node:vm";
import "lodash-es";
import "@any-reader/rule-utils";
import "cheerio";
import "jsonpath-plus";
import "crypto-js";
import "xpath.js";
import "@xmldom/xmldom";
import "axios";
import "iconv-lite";
import "content-type";
import "chardet";
var F2 = Object.defineProperty;
var P2 = (t, e, n) => e in t ? F2(t, e, { enumerable: true, configurable: true, writable: true, value: n }) : t[e] = n;
var A2 = (t, e, n) => (P2(t, typeof e != "symbol" ? e + "" : e, n), n);
var z2 = class extends p {
  constructor() {
    super(...arguments), A2(this, "_content"), A2(this, "_url");
  }
  parse(e) {
    Array.isArray(e) ? this._content = e.join(`
`) : this._content = e, this._url = this._content;
  }
  async getString(e) {
    return (await this.getStringList(e)).join("");
  }
  async getStringList(e) {
    const n = e.split("@@");
    if (new RegExp(n[0]).test(this._url)) return [{ url: this._url }];
    throw new Error("\u591A\u9605\u4E0D\u652F\u6301 @filter: \u7684\u6D4F\u89C8\u5668\u55C5\u63A2\u3002");
  }
  async getElements(e) {
    return this.getStringList(e);
  }
};
var x2 = class extends Error {
};
var V2 = Object.defineProperty;
var $2 = (t, e, n) => e in t ? V2(t, e, { enumerable: true, configurable: true, writable: true, value: n }) : t[e] = n;
var d2 = (t, e, n) => ($2(t, typeof e != "symbol" ? e + "" : e, n), n);
var o = class r extends M {
  static setEnvironment(e) {
    Object.assign(r.environment || {}, e);
  }
  static init() {
    r.VMCtx = v.createContext(Object.assign(/* @__PURE__ */ Object.create(null), Jt(r.environment.rule), { window: {} }));
  }
  static async evaluate(e, n = {}) {
    r.VMCtx || r.init();
    const { rule: i } = r.environment;
    let s = "";
    i?.loadJs && (s += i.loadJs + ";"), s += e + ";";
    try {
      const a = v.runInContext(s, Object.assign(r.VMCtx, r.environment, n));
      return typeof a == "object" && typeof a.then == "function" ? await a : a;
    } catch (a) {
      throw new x2(String(a));
    }
  }
};
d2(o, "environment", {}), d2(o, "VMCtx");
var E2 = o;
async function N2(t) {
  return t.startsWith("@js:") && (t = await E2.evaluate(t.substring(4))), t;
}
async function j2(t, e = "", n = "", i) {
  return await b(m(await N2(t), e, n, i));
}
var D2 = Object.defineProperty;
var W2 = (t, e, n) => e in t ? D2(t, e, { enumerable: true, configurable: true, writable: true, value: n }) : t[e] = n;
var _2 = (t, e, n) => (W2(t, typeof e != "symbol" ? e + "" : e, n), n);
var S2 = class extends p {
  constructor() {
    super(...arguments), _2(this, "_content");
  }
  parse(e) {
    this._content = e;
  }
  async getString(e) {
    return (await j2(e, "", "", this.JSEngine.environment.rule)).body;
  }
  getStringList(e) {
    throw new Error("Method not implemented.");
  }
  getElements(e) {
    throw new Error("Method not implemented.");
  }
};
function J(t = {}) {
  return new Ut({ logger: t.logger || new Z(), logLevel: t.logLevel || c.Off, JSEngine: t.JSEngine || E2, analyzers: t.analyzers || [{ pattern: /^@css:/i, Analyzer: it }, { pattern: /^@json:|^\$/i, replace: /^@json:/i, Analyzer: pt }, { pattern: /^@xpath:|^\//i, replace: /^@xpath:/i, Analyzer: _t }, { pattern: /^@regexp:|^@regex:|^:/i, Analyzer: dt }, { pattern: /^@js:/i, Analyzer: d }, { pattern: /^@filter:/i, Analyzer: z2 }, { pattern: /^@replace:/i, Analyzer: St }, { pattern: /^@web:|@webview:/i, Analyzer: S2 }] });
}
function q2(t, e) {
  return t.loadJs === "// @any-reader/parser/iptv" ? new B(t) : new V(t, e || J({}));
}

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
  const existingByHostKind = hostKindIndex(options.existingSources);
  const batchByHostKind = /* @__PURE__ */ new Map();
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
    const resolvedId = kind === null ? safeId && existingIds?.has(rawId) ? rawId : null : resolveSourceId({
      rawId,
      safeId,
      host,
      kind,
      existingIds,
      existingByHostKind,
      batchByHostKind
    });
    const replacing = Boolean(resolvedId && existingIds?.has(resolvedId));
    const item = {
      name: name2,
      kind,
      host,
      author,
      hasScript: flags.hasScript,
      browserRequired: flags.browserRequired,
      replacing,
      willAdd: !replacing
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
    const id = resolvedId;
    const key = hostKindKey(host, kind);
    if (key && !batchByHostKind.has(key)) batchByHostKind.set(key, id);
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
function hostKindKey(host, kind) {
  const normalized = normalizeHost(host);
  return normalized ? `${kind}:${normalized}` : "";
}
function hostKindIndex(sources) {
  const index = /* @__PURE__ */ new Map();
  for (const source of sources ?? []) {
    const key = hostKindKey(source.host, source.kind);
    if (key && !index.has(key)) index.set(key, source.id);
  }
  return index;
}
function resolveSourceId(input) {
  const key = hostKindKey(input.host, input.kind);
  if (input.safeId && input.existingIds?.has(input.rawId)) return input.rawId;
  if (key) {
    const fromBatch = input.batchByHostKind.get(key);
    if (fromBatch) return fromBatch;
    const fromExisting = input.existingByHostKind.get(key);
    if (fromExisting) return fromExisting;
  }
  if (input.safeId) return input.rawId;
  return randomUUID();
}
function normalizeHost(host) {
  const trimmed = host.trim();
  if (!trimmed) return "";
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`);
    return `${url.protocol}//${url.host}`.toLowerCase();
  } catch {
    return trimmed.toLowerCase().replace(/\/+$/, "");
  }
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
var libraryQueue = Promise.resolve();
function updateLibrary(root, action, payload) {
  const run = libraryQueue.then(() => writeLibraryUpdate(root, action, payload));
  libraryQueue = run.then(() => void 0, () => void 0);
  return run;
}
async function writeLibraryUpdate(root, action, payload) {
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
    throw new ImportError("\u65E0\u6CD5\u66F4\u65B0\u6536\u85CF\u3002");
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
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new ImportError("\u6536\u85CF\u6570\u636E\u4E0D\u6B63\u786E\u3002");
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

// src/source-order.ts
function moveVisibleId(ids, fromId, targetId, edge) {
  if (fromId === targetId) return [...ids];
  const from = ids.indexOf(fromId);
  const target = ids.indexOf(targetId);
  if (from < 0 || target < 0) return [...ids];
  const next = ids.slice();
  next.splice(from, 1);
  let insert = next.indexOf(targetId);
  if (insert < 0) return [...ids];
  if (edge === "after") insert += 1;
  next.splice(insert, 0, fromId);
  return next;
}
function nudgeVisibleId(ids, id, delta) {
  const index = ids.indexOf(id);
  if (index < 0) return [...ids];
  const target = index + delta;
  if (target < 0 || target >= ids.length) return [...ids];
  const next = ids.slice();
  const [item] = next.splice(index, 1);
  if (item === void 0) return [...ids];
  next.splice(target, 0, item);
  return next;
}
function applySourceOrder(items, orderedIds) {
  const byId = new Map(items.map((item) => [item.id, item]));
  const queue = [...new Set(orderedIds.filter((id) => byId.has(id)))];
  if (queue.length === 0) return [...items];
  const inSubset = new Set(queue);
  const next = [];
  let cursor = 0;
  for (const item of items) {
    if (!inSubset.has(item.id)) {
      next.push(item);
      continue;
    }
    const id = queue[cursor++];
    const replacement = id === void 0 ? void 0 : byId.get(id);
    if (replacement) next.push(replacement);
  }
  return next;
}
function sameIdOrder(left, right) {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    if (left[index]?.id !== right[index]?.id) return false;
  }
  return true;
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
async function stageImport(root, text, options) {
  const { plan, ready, existing } = await planSources(root, text, options);
  return { ...plan, ready, saved: [], updated: 0, sources: existing };
}
async function commitPrepared(root, ready) {
  const existing = await listSources(root);
  const unique = dedupeReady(ready);
  if (unique.length === 0) {
    return {
      needsConfirm: false,
      needsKind: false,
      rejected: [],
      preview: [],
      ready: unique,
      saved: [],
      updated: 0,
      sources: existing
    };
  }
  const written = await writeReady(root, existing, unique);
  return {
    needsConfirm: false,
    needsKind: false,
    rejected: [],
    preview: [],
    ready: unique,
    ...written
  };
}
async function importSources(root, text, options) {
  const { plan, ready, existing } = await planSources(root, text, options);
  if (plan.needsConfirm || plan.needsKind || ready.length === 0) {
    return { ...plan, ready, saved: [], updated: 0, sources: existing };
  }
  const written = await writeReady(root, existing, ready);
  return { ...plan, ready, ...written };
}
async function planSources(root, text, options) {
  const existing = await listSources(root);
  const existingIds = new Set(existing.map((source) => source.id));
  const plan = planImport(await resolveImportText(text), {
    ...options,
    existingIds,
    existingSources: existing.map((source) => ({ id: source.id, host: source.host, kind: source.kind }))
  });
  return { plan, ready: dedupeReady(plan.ready), existing };
}
async function writeReady(root, existing, ready) {
  const existingIds = new Set(existing.map((source) => source.id));
  const enabledById = new Map(existing.map((source) => [source.id, source.enabled]));
  const saved = [];
  const writtenNew = [];
  try {
    for (const prepared2 of ready) {
      const previous = enabledById.get(prepared2.id);
      const enabled = previous ?? !prepared2.browserRequired;
      const summary = summaryFrom(prepared2, enabled);
      const isNew = !existingIds.has(prepared2.id);
      await writeRule(root, prepared2.id, prepared2.rule);
      if (isNew) writtenNew.push(prepared2.id);
      saved.push(summary);
    }
    const savedIds = new Set(saved.map((source) => source.id));
    const sources = [
      ...existing.filter((source) => !savedIds.has(source.id)),
      ...saved
    ];
    await saveSources(root, sources);
    const updated = saved.filter((source) => existingIds.has(source.id)).length;
    return { saved, updated, sources };
  } catch (error) {
    for (const id of writtenNew) {
      await unlink(join2(root, "rules", `${id}.json`)).catch(() => {
      });
    }
    throw error;
  }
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
async function reorderSources(root, ids) {
  const ordered = sourceIds(ids);
  if (ordered.length === 0) throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u8C03\u6574\u987A\u5E8F\u7684\u6E90\u3002", 400, "BAD_ORDER");
  const sources = await listSources(root);
  const known = new Set(sources.map((source) => source.id));
  for (const id of ordered) {
    if (!known.has(id)) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  }
  const next = applySourceOrder(sources, ordered);
  if (sameIdOrder(sources, next)) return sources;
  await saveSources(root, next);
  return next;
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
function summaryFrom(prepared2, enabled) {
  return {
    id: prepared2.id,
    name: prepared2.rule.name || "\u672A\u547D\u540D\u6E90",
    kind: prepared2.kind,
    enabled,
    host: prepared2.rule.host || "",
    author: prepared2.rule.author || "",
    hasScript: prepared2.hasScript,
    browserRequired: prepared2.browserRequired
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
var URI_ATTR = /URI="([^"]*)"/gi;
function rewritePlaylist(text, playlistUrl, sourceId) {
  return text.split(/\r?\n/).map((line) => rewritePlaylistLine(line, playlistUrl, sourceId)).join("\n");
}
async function proxyMedia(root, sourceId, target, range) {
  if (!sourceId || !target) throw new ImportError("\u7F3A\u5C11\u5A92\u4F53\u5730\u5740\u3002");
  const { summary, rule } = await readStoredRule(root, sourceId);
  if (!summary.enabled) throw new ImportError("\u8FD9\u4E2A\u6E90\u5DF2\u505C\u7528\u3002");
  const baseHeaders = headersFromRule(rule, summary.host);
  let current = await publicUrl(target);
  for (let hop = 0; hop < HOP_LIMIT; hop += 1) {
    const headers = { ...baseHeaders };
    if (range && !isPlaylistUrl(current.href)) headers.range = range;
    const response = await fetch(current, { headers, redirect: "manual" });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) throw new ImportError("\u5A92\u4F53\u5730\u5740\u8DF3\u8F6C\u65E0\u6548\u3002");
      current = await publicUrl(new URL(location, current).href);
      continue;
    }
    if (await shouldRewritePlaylist(current.href, response)) {
      if (response.status === 206) {
        await response.body?.cancel();
        const again = await fetch(current, { headers: { ...baseHeaders }, redirect: "manual" });
        if (again.status >= 300 && again.status < 400) {
          const location = again.headers.get("location");
          if (!location) throw new ImportError("\u5A92\u4F53\u5730\u5740\u8DF3\u8F6C\u65E0\u6548\u3002");
          current = await publicUrl(new URL(location, current).href);
          continue;
        }
        return playlistResponse(again, current.href, sourceId);
      }
      return playlistResponse(response, current.href, sourceId);
    }
    return mediaResponse(response, range);
  }
  throw new ImportError("\u5A92\u4F53\u5730\u5740\u8DF3\u8F6C\u8FC7\u591A\u3002");
}
function rewritePlaylistLine(line, playlistUrl, sourceId) {
  const trimmed = line.trim();
  if (!trimmed) return line;
  if (trimmed.startsWith("#")) {
    if (!/URI="/i.test(trimmed)) return line;
    return line.replace(URI_ATTR, (full, uri) => {
      const next = proxyPlaylistUri(uri, playlistUrl, sourceId);
      return next ? `URI="${next}"` : full;
    });
  }
  return proxyPlaylistUri(trimmed, playlistUrl, sourceId) || line;
}
function proxyPlaylistUri(raw, playlistUrl, sourceId) {
  const value = raw.trim();
  if (!value || /^(data:|blob:)/i.test(value)) return "";
  if (isMediaProxy(value)) return value;
  let absolute = "";
  try {
    absolute = new URL(value, playlistUrl).href;
  } catch {
    return "";
  }
  if (!/^https?:\/\//i.test(absolute) || isMediaProxy(absolute)) return absolute;
  return mediaPath(sourceId, absolute);
}
function isMediaProxy(url) {
  if (url.startsWith("/api/taichi-dsh-media/media?")) return true;
  try {
    return new URL(url, "http://local.invalid").pathname === "/api/taichi-dsh-media/media";
  } catch {
    return false;
  }
}
function isPlaylistUrl(url) {
  return /\.m3u8(?:$|[?#])/i.test(url);
}
function isPlaylistType(type) {
  return /mpegurl/i.test(type);
}
async function shouldRewritePlaylist(url, response) {
  const type = response.headers.get("content-type") || "";
  if (isPlaylistUrl(url) || isPlaylistType(type)) return true;
  if (!response.ok || !response.body) return false;
  if (type && !/^text\/plain\b/i.test(type)) return false;
  const lengthHeader = response.headers.get("content-length");
  if (!lengthHeader) return false;
  const length = Number(lengthHeader);
  if (!Number.isFinite(length) || length <= 0 || length > 1e6) return false;
  const head = await response.clone().text();
  return head.trimStart().startsWith("#EXTM3U");
}
function mediaResponse(response, range) {
  const outbound = new Headers();
  for (const name2 of ["content-type", "content-length", "content-range", "accept-ranges"]) {
    const value = response.headers.get(name2);
    if (value) outbound.set(name2, value);
  }
  outbound.set("cache-control", "private, no-store");
  outbound.set("vary", "Range");
  const lengthHeader = response.headers.get("content-length");
  const total = lengthHeader == null || lengthHeader === "" ? Number.NaN : Number(lengthHeader);
  const canSlice = range && response.status === 200 && Number.isFinite(total) && total > 0 && response.body;
  if (canSlice) {
    const span = parseByteRange(range, total);
    if (span === "invalid") {
      outbound.set("content-range", `bytes */${total}`);
      outbound.delete("content-length");
      outbound.set("accept-ranges", "bytes");
      return new Response(null, { status: 416, headers: outbound });
    }
    if (span) {
      const length = span.end - span.start + 1;
      outbound.set("content-range", `bytes ${span.start}-${span.end}/${total}`);
      outbound.set("content-length", String(length));
      outbound.set("accept-ranges", "bytes");
      return new Response(sliceBody(response.body, span.start, length), { status: 206, headers: outbound });
    }
  }
  if (response.status === 206 || Number.isFinite(total) && total > 0 || outbound.has("content-range")) {
    if (!outbound.has("accept-ranges")) outbound.set("accept-ranges", "bytes");
  } else {
    outbound.delete("accept-ranges");
  }
  return new Response(response.body, { status: response.status, headers: outbound });
}
function parseByteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || !match[1] && !match[2]) return null;
  const sizeEnd = Math.max(0, size - 1);
  let start = match[1] ? Number(match[1]) : Number.NaN;
  let end = match[2] ? Number(match[2]) : Number.NaN;
  if (!Number.isFinite(start)) {
    if (!Number.isFinite(end) || end <= 0) return "invalid";
    start = Math.max(0, size - end);
    end = sizeEnd;
  } else if (!Number.isFinite(end) || end > sizeEnd) {
    end = sizeEnd;
  }
  if (start > sizeEnd || end < start) return "invalid";
  return { start, end };
}
function sliceBody(body, start, length) {
  const reader = body.getReader();
  let skipped = 0;
  let sent = 0;
  return new ReadableStream({
    async pull(controller) {
      while (sent < length) {
        const { done, value } = await reader.read();
        if (done || !value) {
          controller.close();
          return;
        }
        let chunk = value;
        if (skipped < start) {
          const need = start - skipped;
          if (chunk.byteLength <= need) {
            skipped += chunk.byteLength;
            continue;
          }
          chunk = chunk.subarray(need);
          skipped = start;
        }
        const remain = length - sent;
        if (chunk.byteLength > remain) chunk = chunk.subarray(0, remain);
        sent += chunk.byteLength;
        controller.enqueue(chunk);
        if (sent >= length) {
          controller.close();
          await reader.cancel();
          return;
        }
      }
    },
    cancel() {
      return reader.cancel();
    }
  });
}
function playlistResponse(response, playlistUrl, sourceId) {
  return response.text().then((text) => {
    const outbound = new Headers();
    outbound.set("content-type", "application/vnd.apple.mpegurl; charset=utf-8");
    outbound.set("cache-control", "private, max-age=60");
    const status = response.status >= 400 ? response.status : 200;
    return new Response(rewritePlaylist(text, playlistUrl, sourceId), { status, headers: outbound });
  });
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
    const [a, b2] = name2.split(".").map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b2 === 254) return true;
    if (a === 172 && b2 >= 16 && b2 <= 31) return true;
    if (a === 192 && b2 === 168) return true;
    if (a === 100 && b2 >= 64 && b2 <= 127) return true;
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

// src/server/rule-runtime.ts
import { createRequire } from "node:module";
import { dirname, join as join3 } from "node:path";
var ANY_READER_TIMEOUT_MS = 6e3;
var RULE_HTTP_TIMEOUT_MS = 1e4;
var prepared = false;
function prepareRuleRuntime() {
  if (prepared) return;
  prepared = true;
  relaxAnyReaderTimeout();
  const probe = q2({
    id: "tdm-rule-runtime",
    name: "tdm-rule-runtime",
    host: "https://example.com"
  });
  const engine = probe.analyzerManager?.JSEngine;
  if (!engine || engine.__tdmPatched || typeof engine.init !== "function" || typeof engine.setEnvironment !== "function") return;
  const nativeInit = engine.init;
  const nativeSet = engine.setEnvironment;
  engine.init = function init() {
    nativeInit.call(engine);
    arm(engine.VMCtx);
  };
  engine.setEnvironment = function setEnvironment(env) {
    nativeSet.call(engine, env);
    if (env && Object.prototype.hasOwnProperty.call(env, "rule")) {
      nativeInit.call(engine);
      arm(engine.VMCtx);
    }
  };
  engine.__tdmPatched = true;
}
function arm(ctx) {
  if (!ctx) return;
  ctx.AbortSignal = AbortSignal;
  guardHttp(ctx);
}
function guardHttp(ctx) {
  const raw = asHttp(ctx.http);
  if (!raw || raw.__tdmGuarded) return;
  const guarded = guardFunction(raw);
  const get = asHttp(raw.get);
  guarded.get = get ? guardFunction(get) : guarded;
  guarded.__tdmGuarded = true;
  ctx.http = guarded;
  const internal = asHttp(ctx.__http__);
  if (internal && !internal.__tdmGuarded) {
    const wrapped = guardFunction(internal);
    wrapped.__tdmGuarded = true;
    ctx.__http__ = wrapped;
  }
}
function asHttp(value) {
  return typeof value === "function" ? value : null;
}
function guardFunction(fn) {
  const guarded = function guardedHttp(...args) {
    try {
      return hold(fn.apply(this, args));
    } catch (error) {
      return hold(Promise.reject(error));
    }
  };
  return guarded;
}
function hold(pending) {
  if (pending && typeof pending.then === "function") {
    ;
    pending.then(() => {
    }, () => {
    });
  }
  return pending;
}
function relaxAnyReaderTimeout() {
  let requireHere;
  try {
    requireHere = createRequire(import.meta.url);
  } catch {
    return;
  }
  const copies = [];
  try {
    const pkgPath = requireHere.resolve("axios/package.json");
    const loaded = requireHere(join3(dirname(pkgPath), "index.js"));
    copies.push(loaded);
    if (loaded?.default) copies.push(loaded.default);
  } catch {
  }
  try {
    copies.push(requireHere("axios"));
  } catch {
  }
  for (const axios of copies) patchAxiosTimeout(axios);
}
function patchAxiosTimeout(axios) {
  const proto = axios?.Axios?.prototype;
  if (!proto || proto.__tdmTimeout || typeof proto._request !== "function") return;
  const original = proto._request;
  proto._request = function request(configOrUrl, config) {
    const defaults = this?.defaults;
    if (defaults && defaults.timeout === ANY_READER_TIMEOUT_MS) defaults.timeout = RULE_HTTP_TIMEOUT_MS;
    const direct = typeof configOrUrl === "string" ? config : configOrUrl;
    if (direct && direct.timeout === ANY_READER_TIMEOUT_MS) direct.timeout = RULE_HTTP_TIMEOUT_MS;
    return original.call(this, configOrUrl, config);
  };
  proto.__tdmTimeout = true;
}

// src/server/settings.ts
import { mkdir as mkdir3, readFile as readFile3, writeFile as writeFile3 } from "node:fs/promises";
import { join as join4 } from "node:path";
var FILE2 = "settings.json";
var RATES = [0.75, 1, 1.25, 1.5, 2];
var FONTS = ["small", "medium", "large"];
var BACKGROUNDS = ["default", "soft", "dark"];
var LINE_HEIGHTS = ["compact", "normal", "relaxed"];
var WIDTHS = ["narrow", "regular", "wide"];
var DEFAULT_SETTINGS = {
  concurrency: 4,
  defaultSearchKind: "all",
  fontSize: "medium",
  readingBackground: "default",
  lineHeight: "normal",
  contentWidth: "regular",
  playbackRate: 1,
  testKeyword: "\u6D4B\u8BD5"
};
async function readSettings(root) {
  await mkdir3(root, { recursive: true });
  try {
    const raw = await readFile3(join4(root, FILE2), "utf8");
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
  await writeFile3(join4(root, FILE2), `${JSON.stringify(next, null, 2)}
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
  const lineHeight = record.lineHeight;
  const contentWidth = record.contentWidth;
  const testKeyword = typeof record.testKeyword === "string" ? record.testKeyword.trim().slice(0, 40) : DEFAULT_SETTINGS.testKeyword;
  return {
    concurrency: Number.isInteger(concurrency) ? Math.min(8, Math.max(1, concurrency)) : DEFAULT_SETTINGS.concurrency,
    defaultSearchKind: scope === "all" || isMediaKind(scope) ? scope : DEFAULT_SETTINGS.defaultSearchKind,
    fontSize: FONTS.includes(font) ? font : DEFAULT_SETTINGS.fontSize,
    readingBackground: BACKGROUNDS.includes(background) ? background : DEFAULT_SETTINGS.readingBackground,
    lineHeight: LINE_HEIGHTS.includes(lineHeight) ? lineHeight : DEFAULT_SETTINGS.lineHeight,
    contentWidth: WIDTHS.includes(contentWidth) ? contentWidth : DEFAULT_SETTINGS.contentWidth,
    playbackRate: RATES.includes(rate) ? rate : DEFAULT_SETTINGS.playbackRate,
    testKeyword: testKeyword || DEFAULT_SETTINGS.testKeyword
  };
}

// src/server/catalog.ts
var TIMEOUT_MS = 2e4;
var TEST_TIMEOUT_MS = 15e3;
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
async function testSources(root, input) {
  if (!Array.isArray(input.ids) || input.ids.some((id) => typeof id !== "string") || input.ids.length === 0) {
    throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u6D4B\u8BD5\u7684\u6E90\u3002", 400, "BAD_IDS");
  }
  const ids = [...new Set(input.ids.filter((id) => typeof id === "string" && /^[\w.-]{1,200}$/.test(id)))];
  if (ids.length === 0) throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u6D4B\u8BD5\u7684\u6E90\u3002", 400, "BAD_IDS");
  if (ids.length > 40) throw new ImportError("\u4E00\u6B21\u6700\u591A\u6D4B\u8BD5 40 \u4E2A\u6E90\u3002", 400, "TOO_MANY");
  const settings = await readSettings(root);
  const keyword = typeof input.keyword === "string" && input.keyword.trim() ? input.keyword.trim().slice(0, 40) : settings.testKeyword;
  const concurrency = clampConcurrency(input.concurrency ?? settings.concurrency);
  const listed = await listSources(root);
  const byId = new Map(listed.map((source) => [source.id, source]));
  const targets = ids.map((id) => byId.get(id)).filter((source) => Boolean(source));
  if (targets.length === 0) throw new ImportError("\u627E\u4E0D\u5230\u8FD9\u4E2A\u6E90\u3002", 404, "SOURCE_NOT_FOUND");
  const results = [];
  await mapPool(targets, concurrency, async (source) => {
    results.push(await probeSource(root, source, keyword));
  });
  results.sort((left, right) => ids.indexOf(left.id) - ids.indexOf(right.id));
  return { results };
}
async function probeSource(root, source, keyword) {
  const started = Date.now();
  const base = { id: source.id, name: source.name, keyword };
  if (source.browserRequired) {
    return {
      ...base,
      status: "skip",
      stage: "none",
      message: "\u5F53\u524D\u4E0D\u652F\u6301\uFF1A\u8FD9\u6761\u89C4\u5219\u9700\u8981\u6D4F\u89C8\u5668\u6E32\u67D3\u3002",
      ms: Date.now() - started
    };
  }
  let rule;
  let manager;
  try {
    const opened = await openManager(root, source);
    rule = opened.rule;
    manager = opened.manager;
  } catch (error) {
    return {
      ...base,
      status: "fail",
      stage: "open",
      message: faultMessage(error),
      ms: Date.now() - started
    };
  }
  const searchUrl = textOf(rule.searchUrl);
  const discoverUrl = textOf(rule.discoverUrl);
  if (!searchUrl && !discoverUrl) {
    return {
      ...base,
      status: "skip",
      stage: "none",
      message: "\u6CA1\u6709\u53EF\u6D4B\u7684\u641C\u7D22\u6216\u53D1\u73B0\u5165\u53E3\u3002",
      ms: Date.now() - started
    };
  }
  let searchHits;
  let searchSamples;
  let searchFault;
  if (searchUrl) {
    try {
      const list = await withTimeout(manager.search(keyword, 1), TEST_TIMEOUT_MS);
      const hits = namedHits(list);
      searchHits = hits.length;
      searchSamples = sampleNames(hits);
    } catch (error) {
      searchFault = faultMessage(error);
      if (!discoverUrl) {
        return {
          ...base,
          status: "fail",
          method: "search",
          stage: "search",
          message: searchFault,
          ms: Date.now() - started
        };
      }
    }
  }
  if (discoverUrl) {
    try {
      const probed = await probeDiscoverList(manager);
      if (searchFault) {
        return {
          ...base,
          status: "ok",
          method: "discover",
          stage: "discover",
          hits: probed.hits,
          samples: probed.samples,
          message: `\u641C\u7D22\u5931\u8D25\uFF0C\u5DF2\u6539\u6D4B\u53D1\u73B0\uFF1A${searchFault}`,
          ms: Date.now() - started
        };
      }
      const useSearch = searchHits !== void 0;
      return {
        ...base,
        status: "ok",
        method: useSearch ? "search" : "discover",
        stage: useSearch ? "search" : "discover",
        hits: searchHits ?? probed.hits,
        samples: useSearch ? searchSamples : probed.samples,
        ms: Date.now() - started
      };
    } catch (error) {
      if (searchHits !== void 0) {
        return {
          ...base,
          status: "fail",
          method: "discover",
          stage: "discover",
          hits: searchHits,
          samples: searchSamples,
          message: `\u641C\u7D22\u53EF\u7528\uFF0C\u53D1\u73B0\u5217\u8868\u5931\u8D25\uFF1A${faultMessage(error)}`,
          ms: Date.now() - started
        };
      }
      return {
        ...base,
        status: "fail",
        method: "discover",
        stage: "discover",
        message: faultMessage(error),
        ms: Date.now() - started
      };
    }
  }
  return {
    ...base,
    status: "ok",
    method: "search",
    stage: "search",
    hits: searchHits || 0,
    samples: searchSamples,
    ms: Date.now() - started
  };
}
async function verifyRuleChain(input) {
  const started = Date.now();
  const base = { id: input.id, name: input.name, keyword: input.keyword };
  if (input.browserRequired) {
    return {
      ...base,
      status: "fail",
      stage: "none",
      message: "\u8FD9\u6761\u89C4\u5219\u9700\u8981\u6D4F\u89C8\u5668\u6E32\u67D3\uFF0C\u670D\u52A1\u7AEF\u65E0\u6CD5\u9A8C\u8BC1\u641C\u7D22\u3001\u5206\u7C7B\u3001\u8BE6\u60C5\u548C\u64AD\u653E\uFF0C\u5DF2\u62D2\u7EDD\u3002",
      ms: Date.now() - started
    };
  }
  let manager;
  let rule;
  try {
    rule = alignDiscoverRule(input.rule);
    manager = openRule(rule);
  } catch (error) {
    return {
      ...base,
      status: "fail",
      stage: "open",
      message: faultMessage(error),
      ms: Date.now() - started
    };
  }
  const problems = [];
  let failedStage;
  const note = (stage, message) => {
    if (!failedStage) failedStage = stage;
    problems.push(message);
  };
  let searchHits = 0;
  let searchSamples = [];
  let workUrl = "";
  const searchUrl = textOf(rule.searchUrl);
  if (!searchUrl) {
    note("search", "\u6CA1\u6709\u641C\u7D22\u5165\u53E3\u3002");
  } else {
    try {
      const hits = namedHits(await withTimeout(manager.search(input.keyword, 1), TEST_TIMEOUT_MS));
      searchHits = hits.length;
      searchSamples = sampleNames(hits);
      workUrl = textOf(hits[0]?.url);
      if (searchHits === 0) note("search", `\u641C\u7D22\u300C${input.keyword}\u300D\u6CA1\u6709\u7ED3\u679C\u3002`);
    } catch (error) {
      note("search", `\u641C\u7D22\u5931\u8D25\uFF1A${faultMessage(error)}`);
    }
  }
  let discoverHits = 0;
  const discoverUrl = textOf(rule.discoverUrl);
  if (!discoverUrl) {
    note("discover", "\u6CA1\u6709\u5206\u7C7B\u3002");
  } else {
    try {
      const value = firstDiscoverValue(await withTimeout(manager.discoverMap(), TEST_TIMEOUT_MS));
      if (!value) {
        note("discover", "\u6CA1\u6709\u5206\u7C7B\u3002");
      } else {
        const hits = namedHits(await withTimeout(manager.discover(value, 1), TEST_TIMEOUT_MS));
        discoverHits = hits.length;
        if (!workUrl) workUrl = textOf(hits[0]?.url);
        if (discoverHits === 0) note("discover", "\u5206\u7C7B\u4E2D\u6CA1\u6709\u5185\u5BB9\u3002");
      }
    } catch (error) {
      note("discover", `\u5206\u7C7B\u8BFB\u53D6\u5931\u8D25\uFF1A${faultMessage(error)}`);
    }
  }
  let chapterCount = 0;
  if (!workUrl) {
    if (searchHits > 0 || discoverHits > 0) note("chapter", `\u8BE6\u60C5\u9875\u6CA1\u6709${chapterNoun(input.kind)}\u3002`);
  } else {
    try {
      const chapters = asList(await withTimeout(manager.getChapter(workUrl, 1), TEST_TIMEOUT_MS)).map((item) => textOf(item.url)).filter(Boolean);
      chapterCount = chapters.length;
      if (chapterCount === 0) {
        note("chapter", `\u8BE6\u60C5\u9875\u6CA1\u6709${chapterNoun(input.kind)}\u3002`);
      } else {
        try {
          const content = await withTimeout(manager.getContent(chapters[0]), TEST_TIMEOUT_MS);
          if (!contentReady(input.kind, content, input.host || textOf(rule.host))) {
            note("content", contentGap(input.kind));
          }
        } catch (error) {
          note("content", `\u5185\u5BB9\u8BFB\u53D6\u5931\u8D25\uFF1A${faultMessage(error)}`);
        }
      }
    } catch (error) {
      note("chapter", `\u8BE6\u60C5\u8BFB\u53D6\u5931\u8D25\uFF1A${faultMessage(error)}`);
    }
  }
  if (problems.length > 0) {
    return {
      ...base,
      status: "fail",
      method: "search",
      stage: failedStage,
      hits: searchHits,
      samples: searchSamples,
      message: problems.join("\uFF1B"),
      ms: Date.now() - started
    };
  }
  return {
    ...base,
    status: "ok",
    method: "search",
    stage: "content",
    hits: searchHits,
    samples: searchSamples,
    message: `\u6574\u94FE\u901A\u8FC7\uFF1A\u641C\u7D22 ${searchHits} \u6761\uFF0C\u5206\u7C7B ${discoverHits} \u6761\uFF0C${chapterNoun(input.kind)} ${chapterCount}\uFF0C${contentNoun(input.kind)}\u53EF\u7528\u3002`,
    ms: Date.now() - started
  };
}
function chapterNoun(kind) {
  if (kind === "video") return "\u5267\u96C6";
  if (kind === "manga") return "\u8BDD";
  if (kind === "audio") return "\u66F2\u76EE";
  return "\u7AE0\u8282";
}
function contentNoun(kind) {
  if (kind === "video") return "\u64AD\u653E";
  if (kind === "manga") return "\u56FE\u7247";
  if (kind === "audio") return "\u97F3\u9891";
  return "\u6B63\u6587";
}
function contentGap(kind) {
  if (kind === "video") return "\u5267\u96C6\u4E0D\u80FD\u64AD\u653E\uFF1A\u6CA1\u6709\u53D6\u51FA\u64AD\u653E\u5730\u5740\u3002";
  if (kind === "audio") return "\u66F2\u76EE\u4E0D\u80FD\u64AD\u653E\uFF1A\u6CA1\u6709\u53D6\u51FA\u97F3\u9891\u5730\u5740\u3002";
  if (kind === "manga") return "\u6CA1\u6709\u53D6\u51FA\u56FE\u7247\u5730\u5740\u3002";
  return "\u6CA1\u6709\u53D6\u51FA\u6B63\u6587\u3002";
}
function contentReady(kind, list, host) {
  const values = (Array.isArray(list) ? list : [list]).map(textOf).filter(Boolean);
  if (kind === "novel") return values.length > 0;
  return values.some((item) => item.startsWith("data:") || /^https?:\/\//i.test(absoluteUrl(item, host)));
}
async function probeDiscoverList(manager) {
  const map = await withTimeout(manager.discoverMap(), TEST_TIMEOUT_MS);
  const value = firstDiscoverValue(map);
  if (!value) {
    const groups = asList(map);
    return { hits: groups.length, samples: sampleNames(groups) };
  }
  const list = await withTimeout(manager.discover(value, 1), TEST_TIMEOUT_MS);
  const hits = namedHits(list);
  return { hits: hits.length, samples: sampleNames(hits) };
}
function namedHits(list) {
  return asList(list).filter((item) => textOf(item.url) && textOf(item.name));
}
function sampleNames(items, limit = 3) {
  const names = [];
  for (const item of items) {
    const name2 = textOf(item.name);
    if (!name2) continue;
    names.push(name2);
    if (names.length >= limit) break;
  }
  return names;
}
function firstDiscoverValue(map) {
  for (const group of asList(map)) {
    for (const pair of asList(group.pairs)) {
      const value = textOf(pair.value);
      if (value) return value;
    }
  }
  return "";
}
async function loadDiscoverMap(root, sourceId) {
  try {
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
  } catch (error) {
    if (error instanceof ImportError) throw error;
    throw new ImportError(faultMessage(error) || "\u65E0\u6CD5\u8BFB\u53D6\u53D1\u73B0\u5206\u7C7B\u3002", 502, "DISCOVER_MAP_FAILED");
  }
}
async function loadDiscover(root, sourceId, value, pageValue) {
  const target = typeof value === "string" ? value.trim() : "";
  if (!target) throw new ImportError("\u8BF7\u9009\u62E9\u5206\u7C7B\u3002");
  try {
    const page = clampPage(pageValue);
    const opened = await openReady(root, sourceId);
    const requestUrl2 = alignDiscoverTarget(target, opened.rule);
    const canPage = usesPageToken(requestUrl2) || usesPageToken(opened.rule.discoverUrl) || textOf(opened.rule.discoverNextUrl).length > 0;
    if (page > 1 && !canPage) return { items: [], page, hasMore: false };
    const key = `${root}
${opened.summary.id}
${requestUrl2}`;
    const saved = page > 1 ? discoverSessions.get(key) : void 0;
    const manager = saved?.manager ?? opened.manager;
    if (page === 1) rememberDiscover(key, opened.manager);
    const list = await withTimeout(manager.discover(requestUrl2, page));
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
  } catch (error) {
    if (error instanceof ImportError) throw error;
    throw new ImportError(faultMessage(error) || "\u65E0\u6CD5\u8BFB\u53D6\u53D1\u73B0\u5217\u8868\u3002", 502, "DISCOVER_FAILED");
  }
}
async function loadChapters(root, sourceId, url, pageValue) {
  const target = typeof url === "string" ? url.trim() : "";
  if (!target) throw new ImportError("\u7F3A\u5C11\u76EE\u5F55\u5730\u5740\u3002");
  const page = clampPage(pageValue);
  const opened = await openReady(root, sourceId);
  const canPage = usesPageToken(opened.rule.chapterUrl);
  if (page > 1 && !canPage) return { chapters: [], page, hasMore: false };
  const list = await withTimeout(opened.manager.getChapter(target, page));
  const chapters = asList(list).map((item) => {
    const road = textOf(item.road);
    return {
      url: absoluteUrl(textOf(item.url), opened.summary.host),
      name: textOf(item.name) || "\u672A\u547D\u540D",
      cover: exposeImage(opened.summary.id, opened.summary.host, textOf(item.cover)),
      time: textOf(item.time),
      ...road ? { road } : {}
    };
  }).filter((item) => item.url);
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
  const { summary, rule: stored } = await readStoredRule(root, sourceId);
  if (!summary.enabled) throw new ImportError("\u8FD9\u4E2A\u6E90\u5DF2\u505C\u7528\u3002");
  if (summary.browserRequired) throw new ImportError("\u5F53\u524D\u4E0D\u652F\u6301\uFF1A\u8FD9\u6761\u89C4\u5219\u9700\u8981\u6D4F\u89C8\u5668\u6E32\u67D3\u3002");
  const rule = alignDiscoverRule(stored);
  return { summary, rule, manager: openRule(rule) };
}
async function openManager(root, source) {
  const { rule: stored } = await readStoredRule(root, source.id);
  const rule = alignDiscoverRule(stored);
  return { summary: source, rule, manager: openRule(rule) };
}
function openRule(rule) {
  prepareRuleRuntime();
  return q2(rule);
}
function alignDiscoverRule(rule) {
  const discoverUrl = textOf(rule.discoverUrl);
  if (!discoverUrl || discoverUrl.startsWith("@js:")) return rule;
  const preferred = preferredOrigin(rule);
  if (!preferred) return rule;
  const origins = /* @__PURE__ */ new Set();
  for (const line of discoverUrl.split(/\n\s*|&&/)) {
    const part = (line.split("::").pop() || "").trim();
    if (!/^https?:\/\//i.test(part)) continue;
    try {
      origins.add(new URL(part).origin);
    } catch {
    }
  }
  if (origins.size !== 1) return rule;
  const [only] = origins;
  if (!only || only === preferred) return rule;
  return { ...rule, discoverUrl: discoverUrl.split(only).join(preferred) };
}
function preferredOrigin(rule) {
  const searchUrl = textOf(rule.searchUrl);
  if (/^https?:\/\//i.test(searchUrl)) {
    try {
      return new URL(searchUrl).origin;
    } catch {
    }
  }
  const host = textOf(rule.host);
  if (!host) return "";
  try {
    return new URL(/^https?:\/\//i.test(host) ? host : `http://${host}`).origin;
  } catch {
    return "";
  }
}
function alignDiscoverTarget(value, rule) {
  if (!/^https?:\/\//i.test(value)) return value;
  const preferred = preferredOrigin(rule);
  if (!preferred) return value;
  try {
    const target = new URL(value);
    const preferredUrl = new URL(preferred);
    if (target.hostname === preferredUrl.hostname) return value;
    target.protocol = preferredUrl.protocol;
    target.host = preferredUrl.host;
    return target.toString();
  } catch {
    return value;
  }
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
function withTimeout(promise, ms = TIMEOUT_MS) {
  return new Promise((resolve2, reject) => {
    const timer = setTimeout(() => reject(new Error("\u8BF7\u6C42\u8D85\u65F6\u3002")), ms);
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

// src/server/agent-tools.ts
var textOutput = {
  schema: { type: "string" },
  render: (_args, value) => [{ type: "text", text: value }]
};
function registerMediaAgentTools(ctx, root) {
  const disposeList = ctx.tools.register({
    name: "taichi_media_list_sources",
    description: "\u5217\u51FA\u591A\u9605\u91CC\u5DF2\u6709\u7684\u4E66\u7C4D\u3001\u6F2B\u753B\u3001\u5F71\u89C6\u3001\u97F3\u9891\u6E90\u6458\u8981\uFF08\u4E0D\u542B\u5B8C\u6574\u89C4\u5219\uFF09\u3002\u4FEE\u5DF2\u6709\u6E90\u65F6\u5148\u7528\u5B83\u6309\u540D\u79F0\u6216 host \u627E\u5230 id\uFF0C\u518D\u8C03\u7528 taichi_media_get_source\u3002",
    parameters: {
      type: "object",
      properties: {
        kind: {
          type: "string",
          enum: ["manga", "novel", "video", "audio"],
          description: "\u53EA\u770B\u8FD9\u4E00\u7C7B\uFF1Amanga \u6F2B\u753B\uFF0Cnovel \u4E66\u7C4D\uFF0Cvideo \u5F71\u89C6\uFF0Caudio \u97F3\u9891\u3002\u7701\u7565\u5219\u56DB\u7C7B\u90FD\u8FD4\u56DE\u3002"
        },
        query: {
          type: "string",
          description: "\u6309\u6E90\u540D\u79F0\u6216 host \u8FC7\u6EE4\uFF0C\u5927\u5C0F\u5199\u4E0D\u654F\u611F\u3002\u7701\u7565\u5219\u8FD4\u56DE\u5168\u90E8\u6458\u8981\u3002"
        }
      },
      additionalProperties: false
    },
    output: textOutput,
    timeoutMs: 3e4,
    isConcurrencySafe: () => true,
    presentCall: (args) => ({
      card: "generic",
      kind: "execute",
      title: "\u5217\u51FA\u591A\u9605\u6E90",
      rawInput: args
    }),
    async execute(args) {
      const result = await runMediaListSourcesTool(root, args);
      return JSON.stringify(result, null, 2);
    }
  });
  const disposeGet = ctx.tools.register({
    name: "taichi_media_get_source",
    description: "\u6309 id \u8BFB\u53D6\u591A\u9605\u91CC\u5DF2\u5B58\u6E90\u7684\u5B8C\u6574\u4EA6\u641C\u89C4\u5219\u3002\u7528\u4E8E\u68C0\u67E5\u6216\u4FEE\u6539\uFF1B\u6539\u5B8C\u540E\u4FDD\u7559 rule.id\uFF0C\u518D\u7528 taichi_media_import_sources \u5199\u56DE\u540C\u4E00\u6761\u3002\u4E0D\u77E5\u9053 id \u65F6\u5148\u8C03\u7528 taichi_media_list_sources\u3002",
    parameters: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "\u6E90\u7F16\u53F7\u3002\u6765\u81EA taichi_media_list_sources \u7684 sources[].id\uFF0C\u6216\u4E0A\u6B21\u5BFC\u5165\u7684 import.saved[].id\u3002"
        }
      },
      required: ["id"],
      additionalProperties: false
    },
    output: textOutput,
    timeoutMs: 3e4,
    isConcurrencySafe: () => true,
    presentCall: (args) => ({
      card: "generic",
      kind: "execute",
      title: "\u8BFB\u53D6\u591A\u9605\u6E90",
      rawInput: args
    }),
    async execute(args) {
      const result = await runMediaGetSourceTool(root, args);
      return JSON.stringify(result, null, 2);
    }
  });
  const disposeImport = ctx.tools.register({
    name: "taichi_media_import_sources",
    description: "\u628A\u4E66\u7C4D\u3001\u6F2B\u753B\u3001\u5F71\u89C6\u6216\u97F3\u9891\u7684\u4EA6\u641C\u89C4\u5219\u5199\u5165\u591A\u9605\u3002\u5199\u5165\u524D\u4F1A\u6574\u94FE\u6D4B\u8BD5\uFF0C\u4E94\u6B65\u5168\u90E8\u6210\u529F\u624D\u521B\u5EFA\u6216\u8986\u76D6\uFF0C\u5426\u5219\u62D2\u7EDD\uFF1A\u80FD\u641C\u7D22\u5230\u4F5C\u54C1\u3001\u6709\u5206\u7C7B\u3001\u5206\u7C7B\u4E2D\u6709\u5185\u5BB9\u3001\u8BE6\u60C5\u6709\u7AE0\u8282\uFF08\u5F71\u89C6\u662F\u5267\u96C6\uFF0C\u4E66\u7C4D\u662F\u7AE0\uFF0C\u6F2B\u753B\u662F\u8BDD\uFF0C\u97F3\u9891\u662F\u66F2\u76EE\uFF09\u3001\u7AE0\u8282\u80FD\u53D6\u51FA\u6B63\u6587\u3001\u56FE\u7247\u5730\u5740\u3001\u64AD\u653E\u5730\u5740\u6216\u97F3\u9891\u5730\u5740\u3002text \u662F\u89C4\u5219 JSON\u3001\u6570\u7EC4\u3001eso:// \u6216\u89C4\u5219\u6587\u4EF6\u5730\u5740\uFF1B\u7F51\u7AD9\u9996\u9875\u8981\u5148\u5199\u6210\u89C4\u5219\u518D\u4F20\u5165\u3002keyword \u8981\u7528\u8FD9\u4E2A\u7AD9\u4E0A\u80FD\u641C\u5230\u7684\u8BCD\u3002\u4FEE\u590D\u5DF2\u6709\u6E90\u65F6\uFF0Ctext \u91CC\u5FC5\u987B\u4FDD\u7559 taichi_media_get_source \u8FD4\u56DE\u7684\u539F id\uFF1B\u6D4B\u8BD5\u5931\u8D25\u4E0D\u4F1A\u8986\u76D6\u539F\u89C4\u5219\u3002",
    parameters: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "\u4EA6\u641C\u89C4\u5219\uFF1AJSON\u3001JSON \u6570\u7EC4\u3001eso://\uFF0C\u6216\u89C4\u5219\u6587\u4EF6\u7684\u4E0B\u8F7D\u5730\u5740\u3002\u7F51\u7AD9\u9996\u9875\u8981\u5148\u5199\u6210\u89C4\u5219 JSON\u3002\u66F4\u65B0\u5DF2\u6709\u6E90\u65F6 JSON \u91CC\u4FDD\u7559\u539F id\u3002"
        },
        kind: {
          type: "string",
          enum: ["manga", "novel", "video", "audio"],
          description: "\u56DB\u7C7B\u4E4B\u4E00\uFF1Amanga \u6F2B\u753B\uFF0Cnovel \u4E66\u7C4D\uFF0Cvideo \u5F71\u89C6\uFF0Caudio \u97F3\u9891\u3002\u89C4\u5219\u6CA1\u6709 contentType \u65F6\u5FC5\u586B\u3002"
        },
        confirmed: {
          type: "boolean",
          description: "\u89C4\u5219\u542B @js: \u6216 loadJs \u65F6\uFF0C\u7528\u6237\u540C\u610F\u540E\u624D\u4F20 true\u3002"
        },
        keyword: {
          type: "string",
          description: "\u6D4B\u6E90\u5173\u952E\u8BCD\uFF1B\u7701\u7565\u5219\u7528\u591A\u9605\u8BBE\u7F6E\u91CC\u7684\u6D4B\u8BD5\u8BCD\u3002"
        }
      },
      required: ["text"],
      additionalProperties: false
    },
    output: textOutput,
    timeoutMs: 12e4,
    isConcurrencySafe: () => false,
    presentCall: (args) => ({
      card: "generic",
      kind: "execute",
      title: "\u5BFC\u5165\u591A\u9605\u6E90",
      rawInput: args
    }),
    async execute(args) {
      const result = await runMediaImportTool(root, args);
      return JSON.stringify(result, null, 2);
    }
  });
  return () => {
    disposeList();
    disposeGet();
    disposeImport();
  };
}
async function runMediaListSourcesTool(root, args) {
  const kind = normalizeKind(args.kind);
  const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : "";
  const sources = (await listSources(root)).filter((source) => {
    if (kind && source.kind !== kind) return false;
    if (!query) return true;
    return source.name.toLowerCase().includes(query) || source.host.toLowerCase().includes(query);
  });
  return {
    sources,
    total: sources.length,
    summary: summarizeList(sources.length, kind, query)
  };
}
async function runMediaGetSourceTool(root, args) {
  const id = typeof args.id === "string" ? args.id.trim() : "";
  if (!id) {
    return {
      ok: false,
      message: "\u7F3A\u5C11 id\u3002\u8BF7\u5148\u8C03\u7528 taichi_media_list_sources \u5B9A\u4F4D\u6E90\u3002"
    };
  }
  try {
    const stored = await readStoredRule(root, id);
    return {
      ok: true,
      summary: stored.summary,
      rule: stored.rule,
      message: `\u5DF2\u8BFB\u53D6\u6E90 ${stored.summary.id}\u3002\u4FEE\u6539\u540E\u4FDD\u7559 rule.id\uFF0C\u518D\u7528 taichi_media_import_sources \u5199\u56DE\u3002`
    };
  } catch (error) {
    const message = error instanceof ImportError && error.message ? error.message : error instanceof Error && error.message ? error.message : "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u6761\u89C4\u5219\u3002";
    return {
      ok: false,
      message: `${message} \u8BF7\u5148\u8C03\u7528 taichi_media_list_sources \u786E\u8BA4 id\u3002`
    };
  }
}
async function runMediaImportTool(root, args) {
  const kind = normalizeKind(args.kind);
  const staged = await stageImport(root, args.text, {
    kind,
    confirmed: args.confirmed === true
  });
  if (staged.needsKind || staged.needsConfirm || staged.ready.length === 0) {
    return buildMediaImportToolResult(staged, null);
  }
  const settings = await readSettings(root);
  const keyword = typeof args.keyword === "string" && args.keyword.trim() ? args.keyword.trim().slice(0, 40) : settings.testKeyword;
  const tests = [];
  const accepted = [];
  const chainRejected = [];
  for (const prepared2 of staged.ready) {
    const result = await verifyRuleChain({
      id: prepared2.id,
      name: prepared2.rule.name || "\u672A\u547D\u540D\u6E90",
      kind: prepared2.kind,
      host: prepared2.rule.host || "",
      browserRequired: prepared2.browserRequired,
      rule: prepared2.rule,
      keyword
    });
    tests.push(result);
    if (result.status === "ok") {
      accepted.push(prepared2);
      continue;
    }
    chainRejected.push({
      name: result.name,
      reason: result.message || "\u6574\u94FE\u6D4B\u8BD5\u672A\u901A\u8FC7\u3002",
      code: "CHAIN_FAILED"
    });
  }
  const failedKeys = new Set(chainRejected.map((item) => item.name));
  const preview = staged.preview.map((item) => failedKeys.has(item.name) ? { ...item, willAdd: false } : item);
  const committed = accepted.length > 0 ? await commitPrepared(root, accepted) : {
    needsConfirm: false,
    needsKind: false,
    rejected: [],
    preview,
    ready: [],
    saved: [],
    updated: 0,
    sources: staged.sources
  };
  return buildMediaImportToolResult({
    ...committed,
    needsConfirm: false,
    needsKind: false,
    rejected: [...staged.rejected, ...chainRejected],
    preview
  }, tests);
}
function buildMediaImportToolResult(outcome, tests, testError) {
  const { ready: _ready, ...publicImport } = outcome;
  if (outcome.needsKind || outcome.needsConfirm) {
    return {
      import: publicImport,
      tested: false,
      tests: [],
      summary: summarizeGate(publicImport)
    };
  }
  if (tests) {
    return {
      import: publicImport,
      tested: true,
      tests,
      summary: summarizeChain(publicImport, tests)
    };
  }
  if (outcome.saved.length === 0) {
    return {
      import: publicImport,
      tested: false,
      tests: [],
      summary: summarizeGate(publicImport)
    };
  }
  return {
    import: publicImport,
    tested: false,
    tests: [],
    summary: `\u5DF2\u5BFC\u5165 ${outcome.saved.length} \u4E2A\u6E90\uFF0C\u4F46\u81EA\u52A8\u6D4B\u6E90\u5931\u8D25\uFF1A${testError || "\u672A\u77E5\u9519\u8BEF"}\u3002\u8BF7\u6839\u636E import.saved \u68C0\u67E5\u89C4\u5219\u540E\u91CD\u8BD5\u5BFC\u5165\u3002`
  };
}
function summarizeList(total, kind, query) {
  const filters = [
    kind ? `kind=${kind}` : "",
    query ? `query=${query}` : ""
  ].filter(Boolean);
  const head = filters.length > 0 ? `\u5171 ${total} \u4E2A\u6E90\uFF08${filters.join(" ")}\uFF09\u3002` : `\u5171 ${total} \u4E2A\u6E90\u3002`;
  if (total === 0) return `${head}\u6CA1\u6709\u5339\u914D\u7684\u6E90\u3002`;
  return `${head}\u7528 id \u8C03\u7528 taichi_media_get_source \u8BFB\u53D6\u5B8C\u6574\u89C4\u5219\u3002`;
}
function normalizeKind(value) {
  if (value == null || value === "") return null;
  if (!isMediaKind(value)) throw new Error("kind \u5FC5\u987B\u662F manga\u3001novel\u3001video \u6216 audio\u3002");
  return value;
}
function summarizeGate(outcome) {
  if (outcome.needsKind) {
    return "\u672A\u843D\u76D8\uFF1A\u7F3A\u5C11\u7C7B\u578B\u3002\u8BF7\u5411\u7528\u6237\u786E\u8BA4 manga / novel / video / audio\uFF0C\u7136\u540E\u5E26 kind \u91CD\u8BD5\u3002";
  }
  if (outcome.needsConfirm) {
    return "\u672A\u843D\u76D8\uFF1A\u89C4\u5219\u542B\u811A\u672C\uFF08@js: \u6216 loadJs\uFF09\u3002\u5411\u7528\u6237\u8BF4\u660E\u98CE\u9669\uFF0C\u660E\u786E\u540C\u610F\u540E\u518D\u5E26 confirmed: true \u91CD\u8BD5\u3002";
  }
  if (outcome.rejected.length > 0 && outcome.saved.length === 0) {
    const reasons = outcome.rejected.map((item) => `${item.name}: ${item.reason}`).join("\uFF1B");
    return `\u672A\u4FDD\u5B58\u4EFB\u4F55\u6E90\u3002\u62D2\u7EDD\u539F\u56E0\uFF1A${reasons}`;
  }
  return "\u672A\u4FDD\u5B58\u4EFB\u4F55\u6E90\u3002\u8BF7\u68C0\u67E5 text \u662F\u5426\u4E3A\u6709\u6548\u7684\u4EA6\u641C\u89C4\u5219 JSON\uFF08\u5185\u5BB9\u7AD9\u4E3B\u9875 URL \u4E0D\u80FD\u76F4\u63A5\u4F5C\u4E3A text\uFF09\u3002";
}
function summarizeChain(outcome, tests) {
  const failed = tests.filter((item) => item.status !== "ok");
  const lines = [];
  if (outcome.saved.length === 0) {
    lines.push("\u672A\u5199\u5165\uFF1A\u6574\u94FE\u6D4B\u8BD5\u672A\u901A\u8FC7\u3002\u5931\u8D25\u7684\u6E90\u6CA1\u6709\u521B\u5EFA\uFF0C\u5DF2\u6709\u6E90\u4E0D\u4F1A\u88AB\u8986\u76D6\u3002");
  } else if (failed.length > 0) {
    lines.push(`\u5DF2\u5199\u5165 ${outcome.saved.length} \u4E2A\u6E90\uFF08\u66F4\u65B0 ${outcome.updated}\uFF09\u3002\u53E6\u6709 ${failed.length} \u6761\u672A\u901A\u8FC7\uFF0C\u6CA1\u6709\u5199\u5165\u3002`);
  } else {
    lines.push(`\u5DF2\u5199\u5165 ${outcome.saved.length} \u4E2A\u6E90\uFF08\u66F4\u65B0 ${outcome.updated}\uFF09\u3002\u6574\u94FE\u6D4B\u8BD5\u901A\u8FC7\u3002`);
  }
  for (const item of failed) {
    lines.push(`- ${item.name} [${item.stage || "unknown"}] ${item.message || "\u65E0\u8BE6\u60C5"}`);
  }
  if (failed.length > 0) {
    lines.push("\u8BF7\u6309\u5931\u8D25\u6B65\u9AA4\u6539\u6B63\u89C4\u5219\u540E\u518D\u5BFC\u5165\u3002");
  }
  return lines.join("\n");
}

// dsh/index.ts
var name = "taichi-dsh-media";
var Config = Schema.object({
  root: Schema.string()
});
var MAX_BODY = 8e6;
var PLUGIN_DATA_DIR = "taichi-dsh-media";
function resolvePluginRoot(config) {
  if (typeof config?.root === "string" && config.root !== "") return config.root;
  const home = process.env.DSH_HOME;
  if (typeof home === "string" && home !== "") return join5(home, PLUGIN_DATA_DIR);
  throw new TypeError("taichi-dsh-media: config.root or DSH_HOME is required");
}
function explicitDisposer(dispose, label, logger) {
  if (typeof dispose === "function") return dispose;
  logger?.warn?.("taichi-dsh-media: %s did not return a disposer", label);
  return () => {
    logger?.warn?.("taichi-dsh-media: %s stayed registered after disable", label);
  };
}
function bindRoute(ctx, isDisposed, route) {
  ctx.effect(() => {
    const dispose = ctx.webServer.register({
      kind: "exact",
      path: route.path,
      handler: async (req, res) => {
        if (isDisposed()) return;
        const method = req.method || "GET";
        if (!route.methods.includes(method)) {
          if (isDisposed() || res.headersSent) return;
          res.writeHead(405, { allow: route.methods.join(", "), "cache-control": "no-store" });
          res.end();
          return;
        }
        const response = await route.fetch(incomingRequest(req));
        if (isDisposed() || response == null || res.headersSent || res.writableEnded) return;
        await writeFetchResponse(res, response);
      }
    });
    return explicitDisposer(dispose, `route ${route.path}`, ctx.logger);
  }, `taichi-dsh-media: ${route.path}`);
}
function incomingRequest(req) {
  return {
    method: req.method,
    url: req.url,
    headers: {
      get(name2) {
        const value = req.headers[name2.toLowerCase()];
        if (Array.isArray(value)) return value.join(", ");
        return value ?? null;
      }
    },
    async text() {
      const chunks = [];
      for await (const chunk of req) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      return Buffer.concat(chunks).toString("utf8");
    }
  };
}
async function writeFetchResponse(res, response) {
  const headers = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });
  res.writeHead(response.status, headers);
  if (!response.body) {
    res.end();
    return;
  }
  const body = Readable.fromWeb(response.body);
  await new Promise((resolve2, reject) => {
    body.on("error", reject);
    res.on("error", reject);
    res.on("finish", () => resolve2());
    body.pipe(res);
  });
}
function apply(ctx, config) {
  const root = resolvePluginRoot(config);
  ctx.inject(["skills"], (scoped) => {
    scoped.effect(() => {
      try {
        const dispose = registerMediaAgentSkill(scoped);
        scoped.logger?.info?.("taichi-dsh-media: registered skill taichi-media");
        return explicitDisposer(dispose, "skill taichi-media", scoped.logger);
      } catch (error) {
        scoped.logger?.warn?.(
          "taichi-dsh-media: skill registration failed: %s",
          error instanceof Error ? error.message : String(error)
        );
      }
    }, "taichi-dsh-media: skill");
  });
  ctx.inject(["tools"], (scoped) => {
    scoped.effect(() => {
      try {
        const dispose = registerMediaAgentTools(scoped, root);
        scoped.logger?.info?.("taichi-dsh-media: registered tools taichi_media_list_sources, taichi_media_get_source, taichi_media_import_sources");
        return explicitDisposer(dispose, "tools taichi_media_list_sources, taichi_media_get_source, taichi_media_import_sources", scoped.logger);
      } catch (error) {
        scoped.logger?.warn?.(
          "taichi-dsh-media: tool registration failed: %s",
          error instanceof Error ? error.message : String(error)
        );
      }
    }, "taichi-dsh-media: tools");
  });
  ctx.inject(["webServer"], (scoped) => {
    registerMediaRoutes(scoped, root);
  });
}
function registerMediaRoutes(ctx, root) {
  let disposed = false;
  const finish = (value) => disposed ? void 0 : value;
  function json(body, status = 200) {
    if (disposed) return;
    return Response.json(body, { status, headers: { "cache-control": "no-store" } });
  }
  function fail(error, fallback, code = "") {
    const status = typeof error.status === "number" ? error.status : 500;
    const message = error instanceof ImportError ? error.message : status === 404 && error instanceof Error ? error.message : fallback;
    if (status >= 500) ctx.logger?.warn?.("taichi-dsh-media: %s", error instanceof Error ? error.message : String(error));
    const resolved = error instanceof ImportError && error.code ? error.code : code;
    return json(resolved ? { error: message, code: resolved } : { error: message }, status);
  }
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources",
    methods: ["GET"],
    requestBody: "buffered",
    async fetch() {
      try {
        return json({ sources: await listSources(root) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u6E90\u5217\u8868\u3002", "LIST_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/import",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.text !== "string") throw new ImportError("\u8BF7\u63D0\u4EA4\u8981\u5BFC\u5165\u7684\u89C4\u5219\u6587\u672C\u3002", 400, "MISSING_TEXT");
        const kind = body.kind == null || body.kind === "" ? null : body.kind;
        if (kind !== null && !isMediaKind(kind)) throw new ImportError("\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u5F71\u89C6\u3001\u97F3\u9891\u91CC\u9009\u62E9\u7C7B\u578B\u3002", 400, "BAD_KIND");
        const outcome = await importSources(root, body.text, {
          kind,
          confirmed: body.confirmed === true
        });
        const { ready: _ready, ...publicOutcome } = outcome;
        return json(publicOutcome);
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u5BFC\u5165\u89C4\u5219\u3002", "IMPORT_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/delete",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string") throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u5220\u9664\u7684\u6E90\u3002", 400, "MISSING_ID");
        return json({ sources: await deleteSource(root, body.id) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u5220\u9664\u89C4\u5219\u3002", "DELETE_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/enabled",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string" || typeof body.enabled !== "boolean") {
          throw new ImportError("\u8BF7\u6307\u5B9A\u8981\u542F\u7528\u6216\u505C\u7528\u7684\u6E90\u3002", 400, "BAD_ENABLED");
        }
        return json({ sources: await setSourceEnabled(root, body.id, body.enabled) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u66F4\u65B0\u6E90\u7684\u542F\u7528\u72B6\u6001\u3002", "ENABLE_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/batch",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.action !== "string") throw new ImportError("\u8BF7\u9009\u62E9\u542F\u7528\u3001\u505C\u7528\u6216\u5220\u9664\u3002", 400, "BAD_ACTION");
        return json({ sources: await batchSources(root, body.action, body.ids) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u66F4\u65B0\u8FD9\u4E9B\u6E90\u3002", "BATCH_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/rule",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string") throw new ImportError("\u8BF7\u6307\u5B9A\u6E90\u3002", 400, "MISSING_ID");
        return json(await readStoredRule(root, body.id));
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u6761\u89C4\u5219\u3002", "RULE_UNREADABLE");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/kind",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        if (typeof body.id !== "string") throw new ImportError("\u8BF7\u6307\u5B9A\u6E90\u3002", 400, "MISSING_ID");
        if (!isMediaKind(body.kind)) throw new ImportError("\u8BF7\u5728\u6F2B\u753B\u3001\u5C0F\u8BF4\u3001\u5F71\u89C6\u3001\u97F3\u9891\u91CC\u9009\u62E9\u7C7B\u578B\u3002", 400, "BAD_KIND");
        return json({ sources: await setSourceKind(root, body.id, body.kind) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u66F4\u65B0\u89C4\u5219\u7C7B\u578B\u3002", "KIND_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/export",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json({ rules: await exportRules(root, body.ids) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u5BFC\u51FA\u89C4\u5219\u3002", "EXPORT_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/order",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json({ sources: await reorderSources(root, body.ids) });
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8C03\u6574\u6E90\u987A\u5E8F\u3002", "ORDER_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/sources/test",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await testSources(root, body));
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u6D4B\u8BD5\u8FD9\u4E9B\u6E90\u3002", "TEST_FAILED");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/search",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await searchCatalog(root, body));
      } catch (error) {
        return fail(error, "\u641C\u7D22\u5931\u8D25\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/discover-map",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadDiscoverMap(root, body.sourceId));
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u53D1\u73B0\u5206\u7C7B\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/discover",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadDiscover(root, body.sourceId, body.value, body.page));
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u53D1\u73B0\u5217\u8868\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/chapters",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadChapters(root, body.sourceId, body.url, body.page));
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u76EE\u5F55\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/content",
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const body = await readJson(request);
        return json(await loadContent(root, body.sourceId, body.url));
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u5185\u5BB9\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/library",
    methods: ["GET", "POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        if (request.method === "GET") return json(await readLibrary(root));
        const body = await readJson(request);
        const payload = body.action === "clear-history" ? null : body.action === "unfavorite" || body.action === "remove-history" ? body : body.entry;
        return json(await updateLibrary(root, body.action, payload));
      } catch (error) {
        return fail(error, request.method === "GET" ? "\u65E0\u6CD5\u8BFB\u53D6\u4E66\u67B6\u3002" : "\u65E0\u6CD5\u66F4\u65B0\u4E66\u67B6\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/media",
    methods: ["GET"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        const current = requestUrl(request);
        const media = await proxyMedia(
          root,
          current.searchParams.get("sourceId") || "",
          current.searchParams.get("url") || "",
          request.headers.get("range")
        );
        return finish(media);
      } catch (error) {
        return fail(error, "\u65E0\u6CD5\u8BFB\u53D6\u5A92\u4F53\u3002");
      }
    }
  });
  bindRoute(ctx, () => disposed, {
    path: "/api/taichi-dsh-media/settings",
    methods: ["GET", "POST"],
    requestBody: "buffered",
    async fetch(request) {
      try {
        if (request.method === "GET") {
          return json({ settings: await readSettings(root), dataDir: root });
        }
        const body = await readJson(request);
        return json({ settings: await writeSettings(root, body), dataDir: root });
      } catch (error) {
        return fail(error, request.method === "GET" ? "\u65E0\u6CD5\u8BFB\u53D6\u8BBE\u7F6E\u3002" : "\u65E0\u6CD5\u4FDD\u5B58\u8BBE\u7F6E\u3002");
      }
    }
  });
  ctx.effect(() => () => {
    disposed = true;
  }, "taichi-dsh-media: requests");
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
export {
  Config,
  TAICHI_MEDIA_SKILL,
  TAICHI_MEDIA_SKILL_CONTENT,
  TAICHI_MEDIA_SKILL_DESCRIPTION,
  TAICHI_MEDIA_SKILL_NAME,
  apply,
  applySourceOrder,
  batchSources,
  buildMediaImportToolResult,
  q2 as createRuleManager,
  deleteSource,
  exportRules,
  importSources,
  listSources,
  loadChapters,
  loadContent,
  loadDiscover,
  loadDiscoverMap,
  moveVisibleId,
  name,
  nudgeVisibleId,
  prepareRuleRuntime,
  proxyMedia,
  readLibrary,
  readSettings,
  readStoredRule,
  registerMediaAgentSkill,
  registerMediaAgentTools,
  reorderSources,
  rewritePlaylist,
  runMediaGetSourceTool,
  runMediaImportTool,
  runMediaListSourcesTool,
  sameIdOrder,
  searchCatalog,
  setSourceEnabled,
  setSourceKind,
  testSources,
  updateLibrary,
  writeSettings
};
