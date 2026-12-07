export const TAICHI_MEDIA_SKILL_NAME = 'taichi-media'

export const TAICHI_MEDIA_SKILL_DESCRIPTION =
  '配置和使用多阅。用户给出网站或亦搜规则，希望添加、创建或导入书籍、漫画、影视、音频源时使用；读完后用 taichi_media_import_sources 写入多阅。'

export const TAICHI_MEDIA_SKILL = {
  name: TAICHI_MEDIA_SKILL_NAME,
  description: TAICHI_MEDIA_SKILL_DESCRIPTION,
  // Match oil-creator / runtime skill registrations: source must be "runtime".
  source: 'runtime' as const,
  invocation: { modelInvocable: true, userInvocable: true },
  content: `# 多阅的源

多阅是 DSH 里的阅读工作台，源覆盖四类：书籍（小说）、漫画（含图集和壁纸）、影视、音频。

一条源是亦搜规则，用来告诉多阅：这个站怎么搜索、怎么列目录、怎么取出正文或媒体。它存在多阅自己的源列表里，规则页能看到，之后可以搜索和打开。它不是浏览器书签，也不是当前代码项目里的文件。

用户给出一个网站，并说「帮我添加这个源」「创建成源」「导入这个站」时，意思是：识别这个站属于哪一类，为它写好规则，导入多阅。例如 \`https://m.shubiquge.com/\` 是书籍站，对应 novel。漫画站对应 manga，影视站对应 video，音乐或有声站对应 audio。看不准时问这四类里的哪一种。用户已经贴了亦搜 JSON、\`eso://\` 或规则文件链接时，那就是现成规则，直接导入。

## 怎么做

1. 看这个站的搜索或分类、列表里的名称和链接、目录，以及正文或播放地址。
2. 写成规则：\`name\`、\`host\`、\`contentType\`（0 漫画，1 或 5 书籍，2 影视，3 音频），再加上 \`searchUrl\` 或 \`discoverUrl\`，以及列表字段。第一次可以不写 \`id\`，系统会生成。
3. 调用 \`taichi_media_import_sources\`。\`text\` 是整段规则 JSON（不是单独再传 id）。网站首页要先写成规则再传入。
4. 工具会自动测源，返回 \`import.saved\`、\`summary\`、\`tests\`。测源失败时：改规则后**必须沿用** \`import.saved[].id\`（或 \`tests[].id\`）写回 JSON 再导入，这样是更新同一条。即使忘了写 id，只要 \`host\` + 类型不变，也会更新已有源，不会重复创建。

## 参数

- \`text\`：规则 JSON、数组、\`eso://\`，或规则文件 URL
- \`kind\`：规则里没有 \`contentType\` 时填写，manga / novel / video / audio
- \`confirmed\`：规则里有 \`@js:\` 或 \`loadJs\` 时，向用户说明脚本会在服务端执行，同意后再传 true
- \`keyword\`：用来试搜索的词，可以不传

## 返回里在说什么

\`needsKind\`：还没写入，补上类型再调。\`needsConfirm\`：规则含脚本，还没写入。\`rejected\`：这条没被接受，看 \`reason\`。

\`tested: true\` 时每条有 \`status\`：ok、fail、skip。\`stage\` 为 search 或 discover 且失败，或命中数为 0，说明搜索、发现或列表字段还对不上。\`skip\` 且规则含 \`@web:\`，表示它依赖浏览器渲染，多阅会保存并默认停用。

改到测试能对上之后，再告诉用户这四类里的这条源已经在多阅里。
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
