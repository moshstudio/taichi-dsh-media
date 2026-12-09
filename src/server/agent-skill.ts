import skillContent from './taichi-media.SKILL.md'

export const TAICHI_MEDIA_SKILL_NAME = 'taichi-media'

export const TAICHI_MEDIA_SKILL_DESCRIPTION =
  '配置和使用多阅。用户给出网站或亦搜规则，希望添加、创建或导入书籍、漫画、影视、音频源时使用；读完后按作品、章节、内容三层写成完整规则，再用 taichi_media_import_sources 写入多阅。要检查或修复已有源时，先用 taichi_media_list_sources 定位，再用 taichi_media_get_source 取出规则，改完后保留原 id 重新导入。'

export const TAICHI_MEDIA_SKILL = {
  name: TAICHI_MEDIA_SKILL_NAME,
  description: TAICHI_MEDIA_SKILL_DESCRIPTION,
  // Match oil-creator / runtime skill registrations: source must be "runtime".
  source: 'runtime' as const,
  invocation: { modelInvocable: true, userInvocable: true },
  content: skillContent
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
