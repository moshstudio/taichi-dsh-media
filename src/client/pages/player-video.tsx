import React from 'react'
import {
  Button,
  IconChevronLeftOutlineRegular,
  IconChevronRightOutlineRegular
} from '@deepseek-ai/dsh-client-ui-primitives'
import { api } from '../api.ts'
import { useLocale } from '../locale-context.tsx'
import type { Chapter, PrimaryView, Shell, Work } from '../types.ts'
import { Cover, FadeIn, Fault, FixedTabs, IconButton, ScrollTabs, StateView } from '../ui.tsx'

const RATES = ['0.75', '1', '1.25', '1.5', '2'] as const

export function VideoPlayer({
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
      kind="video"
      prevLabel={t('videoPrev')}
      nextLabel={t('videoNext')}
    />
  )
}

export function MediaPlayer({
  shell,
  work,
  chapters,
  index,
  from,
  kind,
  prevLabel,
  nextLabel
}: {
  shell: Shell
  work: Work
  chapters: Chapter[]
  index: number
  from: PrimaryView
  kind: 'video' | 'audio'
  prevLabel: string
  nextLabel: string
}) {
  const { t } = useLocale()
  const chapter = chapters[index]
  const media = React.useRef<HTMLVideoElement | HTMLAudioElement | null>(null)
  const currentRef = React.useRef<HTMLButtonElement>(null)
  const [items, setItems] = React.useState<string[] | null>(null)
  const [line, setLine] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)
  const [ended, setEnded] = React.useState(false)

  React.useEffect(() => {
    if (!chapter) return
    let cancelled = false
    setItems(null)
    setLine(0)
    setError(null)
    setEnded(false)
    api<{ items: string[] }>('/content', {
      method: 'POST',
      body: JSON.stringify({ sourceId: work.sourceId, url: chapter.url })
    }).then(body => {
      if (!cancelled) setItems(body.items || [])
    }).catch(err => {
      if (!cancelled) setError(err instanceof Error ? err.message : String(err))
    })
    api('/library', {
      method: 'POST',
      body: JSON.stringify({
        action: 'open',
        entry: { ...work, progressUrl: chapter.url, progressName: chapter.name }
      })
    }).catch(() => {})
    return () => { cancelled = true }
  }, [work, chapter])

  const src = items?.[line] || ''
  React.useEffect(() => {
    if (media.current) media.current.playbackRate = shell.settings.playbackRate
  }, [shell.settings.playbackRate, src])

  React.useEffect(() => {
    const node = currentRef.current
    const list = node?.closest('.tdm-episode-list')
    if (!node || !(list instanceof HTMLElement)) return
    const listRect = list.getBoundingClientRect()
    const nodeRect = node.getBoundingClientRect()
    if (nodeRect.top < listRect.top) list.scrollTop -= listRect.top - nodeRect.top
    else if (nodeRect.bottom > listRect.bottom) list.scrollTop += nodeRect.bottom - listRect.bottom
  }, [index])

  function openIndex(nextIndex: number) {
    const next = chapters[nextIndex]
    if (!next) return
    shell.openChapter({ ...work, progressUrl: next.url, progressName: next.name }, chapters, nextIndex, from)
  }

  const lineOptions = (items || []).map((_, itemIndex) => ({
    value: String(itemIndex),
    label: t('mediaLine', { index: itemIndex + 1 })
  }))
  const rateValue = String(shell.settings.playbackRate)
  const rate = (RATES as readonly string[]).includes(rateValue) ? rateValue : '1'
  const rateOptions = RATES.map(item => ({
    value: item,
    label: Number(item).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')
  }))
  const lines = items && items.length > 1 ? (
    items.length <= 5 ? (
      <FixedTabs
        id="tdm-media-line"
        label={t('mediaLines')}
        size="sm"
        value={String(line)}
        options={lineOptions}
        onChange={value => setLine(Number(value))}
      />
    ) : (
      <ScrollTabs
        id="tdm-media-line-tabs"
        label={t('mediaLines')}
        value={String(line)}
        options={lineOptions}
        onChange={value => setLine(Number(value))}
      />
    )
  ) : null
  const episodes = (
    <ol className="tdm-episode-list" aria-label={t('chapterOf', { current: index + 1, total: chapters.length })}>
      {chapters.map((item, itemIndex) => {
        const current = itemIndex === index
        return (
          <li key={`${item.url}-${itemIndex}`}>
            <button
              ref={current ? currentRef : undefined}
              type="button"
              className="tdm-chapter"
              aria-current={current ? 'true' : undefined}
              onClick={() => openIndex(itemIndex)}
            >
              {item.cover ? (
                <Cover
                  src={item.cover}
                  title={item.name}
                  width={kind === 'video' ? 72 : 40}
                  height={kind === 'video' ? 40 : 40}
                />
              ) : null}
              <span className="tdm-chapter__body">
                <span className="tdm-chapter__title">
                  <span className="tdm-dimmed">{itemIndex + 1}</span>
                  <span>{item.name}</span>
                </span>
                {item.time ? <span className="tdm-chapter__time">{item.time}</span> : null}
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
  const stage = src ? (
    <FadeIn>
      <div className={kind === 'audio' ? 'tdm-media-stage tdm-media-stage--audio' : 'tdm-media-stage'}>
        {kind === 'video' ? (
          <video
            key={src}
            ref={node => { media.current = node }}
            src={src}
            controls
            autoPlay
            onEnded={() => setEnded(true)}
            onPlay={() => setEnded(false)}
            onLoadedMetadata={event => { event.currentTarget.playbackRate = shell.settings.playbackRate }}
          />
        ) : (
          <audio
            key={src}
            ref={node => { media.current = node }}
            src={src}
            controls
            autoPlay
            onLoadedMetadata={event => { event.currentTarget.playbackRate = shell.settings.playbackRate }}
          />
        )}
      </div>
    </FadeIn>
  ) : null

  if (kind === 'audio') {
    return (
      <article className="tdm-page tdm-page--listen">
        <div className="tdm-audio-hero">
          <Cover src={work.cover} title={work.name || t('audioFallbackInitial')} width={180} height={180} />
          <h2 className="tdm-section-title" style={{ fontSize: 18 }}>{chapter?.name || work.name}</h2>
          <p className="tdm-muted" style={{ margin: 0 }}>
            {[work.name, work.author, work.sourceName].filter(Boolean).join(' · ')}
          </p>
        </div>
        {error ? <Fault>{error}</Fault> : null}
        {items === null && !error ? <StateView tone="loading" label={t('mediaLoading')} /> : null}
        {items && items.length === 0 ? <StateView tone="empty" label={t('mediaEmpty')} /> : null}
        <div className="tdm-transport">
          <IconButton
            variant="outline"
            label={prevLabel}
            disabled={index <= 0}
            icon={<IconChevronLeftOutlineRegular size={14} />}
            onClick={() => openIndex(index - 1)}
          />
          <div className="tdm-transport__media">
            {stage}
          </div>
          <IconButton
            variant="outline"
            label={nextLabel}
            disabled={index >= chapters.length - 1}
            icon={<IconChevronRightOutlineRegular size={14} />}
            onClick={() => openIndex(index + 1)}
          />
        </div>
        <FixedTabs
          id="tdm-player-rate"
          label={t('settingsRate')}
          size="sm"
          value={rate as typeof RATES[number]}
          options={rateOptions}
          onChange={value => { void shell.updateSettings({ playbackRate: Number(value) }) }}
        />
        {lines}
        {episodes}
      </article>
    )
  }

  return (
    <article className="tdm-page tdm-page--watch">
      <div className="tdm-player-layout tdm-player-layout--video">
        <div className="tdm-player-main">
          <h2 className="tdm-section-title" style={{ fontSize: 18 }}>{chapter?.name || work.name}</h2>
          {error ? <Fault>{error}</Fault> : null}
          {items === null && !error ? <StateView tone="loading" label={t('mediaLoading')} /> : null}
          {items && items.length === 0 ? <StateView tone="empty" label={t('mediaEmpty')} /> : null}
          {stage}
          <div className="tdm-toolbar-row">
            <IconButton
              variant="outline"
              label={prevLabel}
              disabled={index <= 0}
              icon={<IconChevronLeftOutlineRegular size={14} />}
              onClick={() => openIndex(index - 1)}
            />
            <Button
              variant={ended && index < chapters.length - 1 ? 'primary' : 'outline'}
              className={ended && index < chapters.length - 1 ? 'tdm-next-emphasis' : undefined}
              disabled={index >= chapters.length - 1}
              onClick={() => openIndex(index + 1)}
            >
              {nextLabel}
            </Button>
            <span className="tdm-muted" aria-live="polite">
              {t('chapterOf', { current: chapters.length === 0 ? 0 : index + 1, total: chapters.length })}
            </span>
          </div>
          <FixedTabs
            id="tdm-player-rate"
            label={t('settingsRate')}
            size="sm"
            value={rate as typeof RATES[number]}
            options={rateOptions}
            onChange={value => { void shell.updateSettings({ playbackRate: Number(value) }) }}
          />
          {lines}
        </div>
        {episodes}
      </div>
    </article>
  )
}
