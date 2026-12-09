export const TAICHI_MEDIA_SKILL_NAME = 'taichi-media'

export const TAICHI_MEDIA_SKILL_DESCRIPTION =
  '配置和使用多阅。用户给出网站或亦搜规则，希望添加、创建或导入书籍、漫画、影视、音频源时使用；读完后按作品、章节、内容三层写成完整规则，再用 taichi_media_import_sources 写入多阅。'

export const TAICHI_MEDIA_SKILL = {
  name: TAICHI_MEDIA_SKILL_NAME,
  description: TAICHI_MEDIA_SKILL_DESCRIPTION,
  // Match oil-creator / runtime skill registrations: source must be "runtime".
  source: 'runtime' as const,
  invocation: { modelInvocable: true, userInvocable: true },
  content: `# 多阅的源

多阅是 DSH 里的阅读工作台，源覆盖四类：书籍（小说）、漫画（含图集和壁纸）、影视、音频。

一条源是亦搜规则，用来告诉多阅：这个站怎么搜索、怎么列目录、怎么取出正文或媒体。它存在多阅自己的源列表里，规则页能看到，之后可以搜索和打开。它不是浏览器书签，也不是当前代码项目里的文件。

用户给出一个网站，并说「帮我添加这个源」「创建成源」「导入这个站」时，意思是：识别这个站属于哪一类，为它写好规则，导入多阅。例如 \`https://m.shubiquge.com/\` 是书籍站，对应 novel。漫画站对应 manga，影视站对应 video，音乐或有声站对应 audio。看不准时问这四类里的哪一种。用户已经贴了亦搜 JSON、\`eso://\` 或规则文件链接时，那就是现成规则，直接导入，不要重写。

一次导入必须交出**能打开详情**的完整规则。只写搜索或发现、留下空的章节，用户点进去没有目录，也播不了、读不了。

## 三层，缺一不可

界面固定走这三层，字段必须对上：

1. **作品**（搜索或发现的一张卡片）。点进去打开详情。
2. **章节**（详情里的目录）。书籍是章，漫画是话，影视是集，音频是曲目。
3. **内容**（点某一章之后真正阅读或播放的东西）。

| 层 | 书籍 | 漫画 | 影视 | 音频 |
| --- | --- | --- | --- | --- |
| 作品 | 一本书 | 一部漫画、图集或壁纸 | 一部影视 | 一张歌单、专辑或一部有声作品 |
| 章节 | 一章 | 一话或一组图 | 一集 | 一首歌或一集 |
| 内容 | 这一章的正文 | 这一话的图片地址 | 这一集的播放地址 | 这一首或这一集的音频地址 |

四种源都按这张表写完整：

- 书籍：搜索和发现列出书，详情列出章，内容取出该章正文。
- 漫画：搜索和发现列出漫画、图集或壁纸，详情列出话或分组，内容取出该话的图片地址。
- 影视：搜索和发现列出影视，详情列出集，内容取出该集的播放地址。
- 音频：搜索和发现列出歌单、专辑或有声作品，详情列出歌曲或单集，内容取出该首或该集的音频地址。

## 写之前先对上真实数据

打开搜索页、分类页、一部作品的目录、一章的正文或播放地址（或对应 JSON）。每一层的选择器都要从这份响应里抄，不要猜字段名。JSON 用 \`$.路径\`，HTML 用 CSS（\`选择器@text\` / \`@href\` / \`@src\`）或 \`//\` 开头的 XPath。

## 字段

\`contentType\`：0 漫画，1 或 5 书籍，2 影视，3 音频。\`host\` 是站点源站。第一次可以不写 \`id\`。

搜索和发现是同一形状，结果都是**作品**：

- \`searchUrl\`：含 \`$keyword\`。要翻页就再含 \`$page\`（旧规则里的 \`searchKey\` / \`searchPage\` 同样有效）。POST 时把 \`searchUrl\` 写成 JSON 字符串：\`{"url","method","data","headers"}\`。
- \`discoverUrl\`：每行一个分类，\`名称::地址\`；分组写成 \`组::名称::地址\`。多条也可以用 \`&&\` 接在一行。地址里用 \`$page\` 才会翻页。
- \`searchList\` / \`discoverList\`：一条作品。
- \`searchName\` / \`discoverName\`、\`Cover\`、\`Author\`、\`Description\`：卡片上的字和封面。
- \`searchResult\` / \`discoverResult\`：作品详情地址。书籍是书页，漫画是漫画页、图集页或壁纸页，影视是影视页，音频是歌单、专辑或有声作品页。相对路径会拼到 \`host\`。

详情目录：

- \`chapterUrl\`：拉目录的地址。\`$result\` 表示用上一层的作品地址。页面本身就是目录时留空，直接在那份 HTML 上取 \`chapterList\`。
- \`chapterList\`：从作品详情中选出全部章节。书籍是章，漫画是话或分组，影视是集，音频是歌曲或单集。
- \`chapterName\`：这一章的名称。书籍是章名，漫画是话名，影视是集名，音频是曲名或单集名。
- \`chapterResult\`：这一章的内容地址，交给下一层。可以是章节页，也可以是返回播放地址的接口。

正文或媒体：

- \`contentUrl\`：\`$result\` 表示请求 \`chapterResult\`。
- \`contentItems\`：书籍是正文，漫画是图片 URL 列表，影视和音频是可播放 URL。
- 小说有下一页时写 \`contentNextUrl\`。

\`||\` 表示选择器回退。\`##正则##替换\` 用来清洗。\`{{$.id}}\` 或 \`{{选择器}}\` 用来拼进 URL 或标题。\`@js:\` 和 \`loadJs\` 会在服务端执行，向用户说明后再导入。

## 规则骨架

四种源用同一份结构。\`contentType\` 书籍为 1，漫画为 0，影视为 2，音频为 3。\`discoverList\`、\`searchList\` 选作品，\`chapterList\` 选章节，\`contentItems\` 按上表取正文、图片地址、播放地址或音频地址。选择器换成目标站的真实字段。

\`\`\`json
{
  "name": "示例源",
  "host": "https://example.com",
  "contentType": 1,
  "enableDiscover": true,
  "discoverUrl": "分类::/list?page=$page",
  "discoverList": "$.items[*]",
  "discoverName": "$.name",
  "discoverCover": "$.cover",
  "discoverResult": "/work/{{$.id}}",
  "enableSearch": true,
  "searchUrl": "/search?keyword=$keyword&page=$page",
  "searchList": "$.items[*]",
  "searchName": "$.name",
  "searchResult": "/work/{{$.id}}",
  "chapterUrl": "$result",
  "chapterList": "$.chapters[*]",
  "chapterName": "$.name",
  "chapterResult": "/chapter/{{$.id}}",
  "contentUrl": "$result",
  "contentItems": "$.content"
}
\`\`\`

## 导入前自检

调用工具前逐条核对，有一条不成立就先改规则：

1. \`searchResult\` 或 \`discoverResult\` 是该类型的作品详情：书页、漫画页、影视页，或歌单、专辑、有声作品页。
2. \`chapterList\` 从这份详情中选出章节：章、话、集，或歌曲、单集。
3. \`chapterResult\` 能被 \`contentUrl\` 请求到。
4. \`contentItems\` 对应该类型：书籍是正文，漫画是图片地址，影视是播放地址，音频是音频地址。

## 怎么导入

1. 按上面写成一整份规则 JSON。网站首页不能当作 \`text\`。
2. 调用 \`taichi_media_import_sources\`。\`text\` 是整段规则 JSON（不是单独再传 id）。
3. 工具返回 \`import.saved\`、\`summary\`、\`tests\`。测源失败时，改规则后**必须沿用** \`import.saved[].id\`（或 \`tests[].id\`）再导入，这样是更新同一条。忘了写 id 时，只要 \`host\` + 类型不变，也会更新已有源。
4. \`status: ok\` 只说明搜索或发现抽出了带名称和地址的作品，**不检查章节和内容**。ok 之后仍以自检为准；自检没过就继续改，不要告诉用户已经可用。

## 参数

- \`text\`：规则 JSON、数组、\`eso://\`，或规则文件 URL
- \`kind\`：规则里没有 \`contentType\` 时填写，manga / novel / video / audio
- \`confirmed\`：规则里有 \`@js:\` 或 \`loadJs\` 时，向用户说明脚本会在服务端执行，同意后再传 true
- \`keyword\`：用来试搜索的词，可以不传

## 返回里在说什么

\`needsKind\`：还没写入，补上类型再调。\`needsConfirm\`：规则含脚本，还没写入。\`rejected\`：这条没被接受，看 \`reason\`。

\`tested: true\` 时每条有 \`status\`：ok、fail、skip。\`stage\` 为 search 或 discover 且失败，或命中数为 0，说明搜索、发现或列表字段还对不上。\`skip\` 且规则含 \`@web:\`，表示它依赖浏览器渲染，多阅会保存并默认停用。

自检通过、测试也能对上之后，再告诉用户这四类里的这条源已经在多阅里。
`
}

export const TAICHI_MEDIA_SKILL_CONTENT = TAICHI_MEDIA_SKILL.content

type SkillHost = {
  skills: {
    register: (skill: {
      name: string
      description: string
      content: string
      source: 'runtime'
      invocation: { modelInvocable: boolean, userInvocable: boolean }
    }) => () => void
  }
}

/** Register the static 多阅 skill. Same shape as oil-creator's creator-workbench skill. */
export function registerMediaAgentSkill(ctx: SkillHost): () => void {
  return ctx.skills.register(TAICHI_MEDIA_SKILL)
}
