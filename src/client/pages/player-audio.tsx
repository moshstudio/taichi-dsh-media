import React from 'react'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { MediaPlayer } from './player-video.tsx'

export function AudioPlayer({
  shell,
  work,
  chapters,
  index,
  from
}: {
  shell: Shell
  work: Work
  chapters: Chapter[]
  index: number
  from: PrimaryView
}) {
  const { t } = useLocale()
  return (
    <MediaPlayer
      shell={shell}
      work={work}
      chapters={chapters}
      index={index}
      from={from}
      kind="audio"
      prevLabel={t('audioPrev')}
      nextLabel={t('audioNext')}
    />
  )
}
