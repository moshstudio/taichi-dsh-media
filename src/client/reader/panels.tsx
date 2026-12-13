import React from "react";
import { Button, Input } from "@deepseek-ai/dsh-client-ui-primitives";
import { useLocale } from "../locale-context.tsx";
import type {
  Chapter,
  ContentWidth,
  FontSize,
  LineHeight,
  MediaKind,
  ReadingBackground,
  Shell,
} from "../types.ts";
import {
  CATALOG_FILTER_EMPTY_KEY,
  CATALOG_FILTER_PLACEHOLDER_KEY,
  TOC_JUMP_CURRENT_KEY,
} from "../types.ts";
import { FixedTabs, StateView } from "../ui.tsx";

const RATES = ["0.75", "1", "1.25", "1.5", "2"] as const;

export function TocPanel({
  chapters,
  index,
  kind,
  onJump,
}: {
  chapters: Chapter[];
  index: number;
  kind: MediaKind;
  onJump: (index: number) => void;
}) {
  const { t } = useLocale();
  const currentRef = React.useRef<HTMLButtonElement>(null);
  const [query, setQuery] = React.useState("");
  const [order, setOrder] = React.useState<"asc" | "desc">("asc");
  const [focusToken, setFocusToken] = React.useState(0);
  const needle = query.trim().toLowerCase();
  const rows = React.useMemo(() => {
    const listed = chapters
      .map((chapter, chapterIndex) => ({ chapter, chapterIndex }))
      .filter(
        (item) => !needle || item.chapter.name.toLowerCase().includes(needle),
      );
    return order === "asc" ? listed : [...listed].reverse();
  }, [chapters, needle, order]);

  React.useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    currentRef.current?.scrollIntoView({
      block: "center",
      behavior: reduce ? "auto" : "smooth",
    });
  }, [index, order, focusToken, needle]);

  return (
    <div className='tdm-or-panel'>
      <div className='tdm-or-panel__tools'>
        <FixedTabs
          id='tdm-or-toc-order'
          label={t("catalogOrder")}
          size='sm'
          value={order}
          options={[
            { value: "asc", label: t("catalogOrderAsc") },
            { value: "desc", label: t("catalogOrderDesc") },
          ]}
          onChange={setOrder}
        />
        <Input
          aria-label={t(CATALOG_FILTER_PLACEHOLDER_KEY[kind])}
          placeholder={t(CATALOG_FILTER_PLACEHOLDER_KEY[kind])}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Button
          variant='outline'
          size='sm'
          onClick={() => {
            setQuery("");
            setOrder("asc");
            setFocusToken((token) => token + 1);
          }}
        >
          {t(TOC_JUMP_CURRENT_KEY[kind])}
        </Button>
      </div>
      {rows.length === 0 ? (
        <StateView
          tone='empty'
          label={t(CATALOG_FILTER_EMPTY_KEY[kind])}
        />
      ) : (
        <ol className='tdm-or-toc'>
          {rows.map(({ chapter, chapterIndex }) => {
            const current = chapterIndex === index;
            const label = String(chapterIndex + 1);
            return (
              <li key={`${chapter.url}-${chapterIndex}`}>
                <button
                  ref={current ? currentRef : undefined}
                  type='button'
                  className='tdm-or-toc__item'
                  aria-current={current ? "true" : undefined}
                  title={chapter.name}
                  onClick={() => onJump(chapterIndex)}
                >
                  <span className='tdm-dimmed'>{label}</span>
                  <span>{chapter.name}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

/** Novel-only: font, line height, column width, paper tone. */
export function NovelSettingsPanel({ shell }: { shell: Shell }) {
  const { t } = useLocale();
  const fontOptions: Array<{ value: FontSize; label: string }> = [
    { value: "small", label: t("settingsFontSmall") },
    { value: "medium", label: t("settingsFontMedium") },
    { value: "large", label: t("settingsFontLarge") },
  ];
  const lineOptions: Array<{ value: LineHeight; label: string }> = [
    { value: "compact", label: t("settingsLineCompact") },
    { value: "normal", label: t("settingsLineNormal") },
    { value: "relaxed", label: t("settingsLineRelaxed") },
  ];
  const widthOptions: Array<{ value: ContentWidth; label: string }> = [
    { value: "narrow", label: t("settingsWidthNarrow") },
    { value: "regular", label: t("settingsWidthRegular") },
    { value: "wide", label: t("settingsWidthWide") },
  ];
  const papers: Array<{ value: ReadingBackground; label: string }> = [
    { value: "default", label: t("settingsBgDefault") },
    { value: "soft", label: t("settingsBgSoft") },
    { value: "dark", label: t("settingsBgDark") },
  ];

  return (
    <div className='tdm-or-settings'>
      <label className='tdm-or-settings__row'>
        <span>{t("novelFontSize")}</span>
        <FixedTabs
          id='tdm-or-font'
          label={t("novelFontSize")}
          size='sm'
          value={shell.settings.fontSize}
          options={fontOptions}
          onChange={(value) => {
            void shell.updateSettings({ fontSize: value });
          }}
        />
      </label>
      <label className='tdm-or-settings__row'>
        <span>{t("settingsLineHeight")}</span>
        <FixedTabs
          id='tdm-or-line'
          label={t("settingsLineHeight")}
          size='sm'
          value={shell.settings.lineHeight}
          options={lineOptions}
          onChange={(value) => {
            void shell.updateSettings({ lineHeight: value });
          }}
        />
      </label>
      <label className='tdm-or-settings__row'>
        <span>{t("settingsContentWidth")}</span>
        <FixedTabs
          id='tdm-or-width'
          label={t("settingsContentWidth")}
          size='sm'
          value={shell.settings.contentWidth}
          options={widthOptions}
          onChange={(value) => {
            void shell.updateSettings({ contentWidth: value });
          }}
        />
      </label>
      <div className='tdm-or-settings__row'>
        <span>{t("novelBackground")}</span>
        <div
          className='tdm-or-papers'
          role='group'
          aria-label={t("novelBackground")}
        >
          {papers.map((paper) => (
            <button
              key={paper.value}
              type='button'
              className='tdm-or-paper'
              data-tone={paper.value}
              aria-label={paper.label}
              aria-pressed={shell.settings.readingBackground === paper.value}
              title={paper.label}
              onClick={() => {
                void shell.updateSettings({ readingBackground: paper.value });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** @deprecated Prefer NovelSettingsPanel. */
export const SettingsPanel = NovelSettingsPanel;

/** Manga-only: jump to a page within the current chapter. */
export function MangaPagePanel({
  pageIndex,
  pageCount,
  onJump,
}: {
  pageIndex: number;
  pageCount: number;
  onJump: (pageIndex: number) => void;
}) {
  const { t } = useLocale();
  const [draft, setDraft] = React.useState(String(pageIndex + 1));

  React.useEffect(() => {
    setDraft(String(pageIndex + 1));
  }, [pageIndex]);

  function commit() {
    if (pageCount <= 0) return;
    const parsed = Number.parseInt(draft, 10);
    if (!Number.isFinite(parsed)) {
      setDraft(String(pageIndex + 1));
      return;
    }
    const next = Math.min(pageCount, Math.max(1, parsed)) - 1;
    setDraft(String(next + 1));
    onJump(next);
  }

  return (
    <div className='tdm-or-settings'>
      <p
        className='tdm-muted'
        style={{ margin: "0 0 12px" }}
      >
        {pageCount > 0
          ? t("mangaPage", { current: pageIndex + 1, total: pageCount })
          : t("mangaPageEmpty")}
      </p>
      <label className='tdm-or-settings__row'>
        <span>{t("mangaPageJump")}</span>
        <div className='tdm-or-settings__actions'>
          <Input
            className='tdm-field tdm-field--line'
            type='number'
            min={1}
            max={Math.max(1, pageCount)}
            inputMode='numeric'
            disabled={pageCount <= 0}
            aria-label={t("mangaPageJump")}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commit();
              }
            }}
          />
          <Button
            variant='primary'
            size='sm'
            disabled={pageCount <= 0}
            onClick={commit}
          >
            {t("mangaPageGo")}
          </Button>
        </div>
      </label>
    </div>
  );
}

/** Video/audio: playback speed only (stream lines stay in the player body). */
export function PlaybackRatePanel({ shell }: { shell: Shell }) {
  const { t } = useLocale();
  const rateValue = String(shell.settings.playbackRate);
  const rate = (RATES as readonly string[]).includes(rateValue)
    ? rateValue
    : "1";
  const rateOptions = RATES.map((item) => ({
    value: item,
    label: Number(item)
      .toFixed(2)
      .replace(/\.00$/, "")
      .replace(/(\.\d)0$/, "$1"),
  }));

  return (
    <div className='tdm-or-settings'>
      <label className='tdm-or-settings__row'>
        <span>{t("settingsRate")}</span>
        <FixedTabs
          id='tdm-or-rate'
          label={t("settingsRate")}
          size='sm'
          value={rate as (typeof RATES)[number]}
          options={rateOptions}
          onChange={(value) => {
            void shell.updateSettings({ playbackRate: Number(value) });
          }}
        />
      </label>
    </div>
  );
}
