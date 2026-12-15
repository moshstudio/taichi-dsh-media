const PLUGIN_CSS = 'taichi-dsh-media'

export const STYLES = `
.tdm-root {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  container-type: inline-size;
  container-name: tdm-root;
}

.tdm-activity-glyph {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  color: currentColor;
  user-select: none;
}

.tdm-activity-glyph--on {
  font-weight: 700;
}

.tdm-reader-surface--soft {
  background: var(--dsw-alias-bg-layer-1);
  border-radius: var(--dsw-radius-md, 8px);
  padding: 12px 16px 20px;
  box-sizing: border-box;
}

.tdm-reader-surface--dark {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 88%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-bg-base);
  border-radius: var(--dsw-radius-md, 8px);
  padding: 12px 16px 20px;
  box-sizing: border-box;
}

.tdm-reader-surface--dark .tdm-muted,
.tdm-reader-surface--dark .tdm-dimmed {
  color: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
}

.tdm-root--reader-chrome-off .tdm-toolbar {
  display: none;
}

.tdm-or-shell {
  --tdm-frame: 800px;
  --tdm-paper-ink: var(--dsw-alias-label-primary);
  position: absolute;
  inset: 0;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}

.tdm-or-shell[data-paper="soft"] {
  --tdm-paper-ink: #333333;
  background: #eadebc;
}

.tdm-or-shell[data-paper="dark"] {
  --tdm-paper-ink: #c8c8c8;
  background: #1d1f21;
}

.tdm-or-shell[data-paper] .tdm-kr-bar {
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-l2);
}

.tdm-or-shell[data-paper] .tdm-or-toc-drawer {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
}

.tdm-or-shell[data-narrow="true"] {
  --tdm-frame: 100%;
}

.tdm-or-page {
  position: absolute;
  top: 52px;
  bottom: 0;
  left: 50%;
  width: min(var(--tdm-frame, 800px), 100%);
  max-width: 100%;
  transform: translateX(-50%);
  overflow-x: hidden;
  overflow-y: auto;
  box-sizing: border-box;
  background: transparent;
  color: var(--tdm-paper-ink);
  border: 0;
  padding-inline: 24px;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-page {
  left: 0;
  width: 100%;
  max-width: 100%;
  top: 52px;
  bottom: 0;
  transform: none;
}

.tdm-or-page--wide {
  width: min(860px, 100%);
  max-width: 100%;
  padding: 12px 0 48px;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-page--wide {
  padding-inline: 12px;
}

.tdm-or-page--theater {
  left: 0;
  width: 100%;
  max-width: 100%;
  transform: none;
  padding: 0;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  overflow: hidden;
  display: flex;
  align-items: stretch;
  background: #050505;
  color: #f3f3f3;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-page--theater {
  padding-inline: 0;
}

.tdm-or-shell[data-theater="true"] {
  background: #050505;
  color: #f3f3f3;
}

.tdm-or-shell[data-theater="true"] .tdm-or-page--theater {
  top: 0;
  z-index: 1;
  transition: none;
}

.tdm-or-shell[data-theater="true"] .tdm-kr-bar {
  z-index: 30;
  padding-right: 52px;
  background: rgba(5, 5, 5, 0.78);
  color: rgba(255, 255, 255, 0.92);
  border-color: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.tdm-or-shell[data-theater="true"] .tdm-kr-bar__chapter,
.tdm-or-shell[data-theater="true"] .tdm-kr-titles__book {
  color: rgba(255, 255, 255, 0.55);
}

.tdm-or-shell[data-theater="true"] .tdm-kr-titles__chapter {
  color: rgba(255, 255, 255, 0.92);
  font-weight: 600;
}

.tdm-or-shell[data-theater="true"] .tdm-kr-tool {
  color: rgba(255, 255, 255, 0.78);
}

.tdm-or-shell[data-theater="true"] .tdm-kr-tool:hover,
.tdm-or-shell[data-theater="true"] .tdm-kr-tool[aria-pressed="true"] {
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
}

.tdm-or-shell[data-theater="true"] .tdm-kr-tool:disabled {
  color: rgba(255, 255, 255, 0.28);
  background: transparent;
}

.tdm-or-shell[data-theater="true"] .tdm-kr-bar .tdm-icon-btn {
  color: rgba(255, 255, 255, 0.86) !important;
  border-color: rgba(255, 255, 255, 0.18) !important;
  background: rgba(255, 255, 255, 0.04) !important;
}

.tdm-or-shell[data-theater="true"] .tdm-kr-bar .tdm-icon-btn:hover {
  color: #fff !important;
  background: rgba(255, 255, 255, 0.1) !important;
}

.tdm-or-shell[data-theater="true"] .tdm-kr-bar .tdm-icon-btn[aria-pressed="true"],
.tdm-or-shell[data-theater="true"] .tdm-kr-bar .tdm-icon-btn[aria-pressed="true"]:hover {
  color: #fff !important;
  border-color: transparent !important;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #7aa2ff) 78%, #111214) !important;
}

.tdm-theater-stage {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}

.tdm-theater-toc {
  --tdm-theater-toc-width: min(320px, 42vw);
  --dsw-alias-bg-base: #1a1b1f;
  --dsw-alias-bg-layer-1: #141518;
  --dsw-alias-bg-layer-2: #1f2025;
  --dsw-alias-label-primary: rgba(255, 255, 255, 0.92);
  --dsw-alias-label-secondary: rgba(255, 255, 255, 0.72);
  --dsw-alias-label-tertiary: rgba(255, 255, 255, 0.48);
  --dsw-alias-border-l1: rgba(255, 255, 255, 0.16);
  --dsw-alias-border-l2: rgba(255, 255, 255, 0.12);
  --dsw-alias-border-l3: rgba(255, 255, 255, 0.08);
  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.08);
  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.12);
  color-scheme: dark;
  position: relative;
  z-index: 2;
  flex: 0 0 0;
  width: 0;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #111214;
  color: rgba(255, 255, 255, 0.92);
  border-left: 0 solid rgba(255, 255, 255, 0.08);
  opacity: 0;
  pointer-events: none;
  transition:
    flex-basis 0.22s ease,
    width 0.22s ease,
    opacity 0.18s ease,
    border-left-width 0.22s ease;
}

.tdm-or-page--theater[data-toc="open"] .tdm-theater-toc {
  flex-basis: var(--tdm-theater-toc-width);
  width: var(--tdm-theater-toc-width);
  border-left-width: 1px;
  opacity: 1;
  pointer-events: auto;
}

.tdm-or-page--theater[data-toc="open"] .tdm-theater-stage .art-video {
  cursor: pointer;
}

.tdm-or-page--theater[data-toc="open"] .tdm-media-theater .art-bottom {
  opacity: 1 !important;
}

.tdm-or-page--theater[data-toc="open"] .tdm-media-theater .art-bottom .art-controls,
.tdm-or-page--theater[data-toc="open"] .tdm-media-theater .art-bottom .art-progress {
  transform: translateY(0) !important;
}

.tdm-theater-toc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 0 0 auto;
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.tdm-theater-toc__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.92);
}

.tdm-theater-toc .tdm-or-panel__tools {
  border-bottom-color: rgba(255, 255, 255, 0.08);
}

.tdm-theater-toc .tdm-muted,
.tdm-theater-toc .tdm-dimmed,
.tdm-theater-toc .tdm-state,
.tdm-theater-toc .tdm-empty {
  color: rgba(255, 255, 255, 0.55);
}

.tdm-theater-toc .tdm-or-toc {
  padding: 6px 8px 12px;
}

.tdm-theater-toc .tdm-or-toc__item {
  align-items: center;
  gap: 10px;
  margin: 1px 0;
  padding: 8px 10px;
  border: 0;
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.88);
}

.tdm-theater-toc .tdm-or-toc__item > span:last-child {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-theater-toc .tdm-or-toc__item .tdm-dimmed {
  flex: 0 0 2.4em;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: rgba(255, 255, 255, 0.42);
}

.tdm-theater-toc .tdm-or-toc__item:hover {
  background: rgba(255, 255, 255, 0.06);
}

.tdm-theater-toc .tdm-or-toc__item[aria-current="true"],
.tdm-theater-toc .tdm-or-toc__item[aria-current="true"]:hover {
  font-weight: 650;
  color: #fff;
  background: var(--dsw-alias-brand-primary, #3b82f6);
  box-shadow: none;
}

.tdm-theater-toc .tdm-or-toc__item[aria-current="true"] .tdm-dimmed {
  color: rgba(255, 255, 255, 0.86);
}

.tdm-theater-fav {
  position: absolute;
  z-index: 40;
  top: var(--tdm-theater-fav-top, 8px);
  right: 12px;
  pointer-events: auto;
}

.tdm-or-shell[data-theater="true"][data-narrow="true"] .tdm-kr-bar {
  padding-right: 44px;
}

.tdm-or-shell[data-theater="true"][data-narrow="true"] .tdm-theater-fav {
  right: 8px;
}

.tdm-theater-fav .tdm-icon-btn {
  color: #fff !important;
  border-color: rgba(255, 255, 255, 0.28) !important;
  background: rgba(0, 0, 0, 0.62) !important;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}

.tdm-theater-fav .tdm-icon-btn:hover {
  color: #fff !important;
  background: rgba(0, 0, 0, 0.78) !important;
}

.tdm-theater-fav[data-on="true"] .tdm-icon-btn,
.tdm-theater-fav[data-on="true"] .tdm-icon-btn:hover {
  color: #fff !important;
  border-color: transparent !important;
  background: var(--dsw-alias-brand-primary, #3b82f6) !important;
}

.tdm-theater-toc input,
.tdm-theater-toc textarea {
  color: rgba(255, 255, 255, 0.92) !important;
  background: #1c1d22 !important;
  border-color: rgba(255, 255, 255, 0.14) !important;
  caret-color: rgba(255, 255, 255, 0.92);
}

.tdm-theater-toc input::placeholder,
.tdm-theater-toc textarea::placeholder {
  color: rgba(255, 255, 255, 0.4) !important;
  opacity: 1;
}

.tdm-theater-toc .tdm-fixed-tabs,
.tdm-theater-toc .tdm-fixed-tabs * {
  color: rgba(255, 255, 255, 0.72);
}

.tdm-theater-toc .tdm-fixed-tabs button,
.tdm-theater-toc .tdm-fixed-tabs [role="radio"],
.tdm-theater-toc .tdm-fixed-tabs [role="tab"] {
  color: rgba(255, 255, 255, 0.72) !important;
}

.tdm-theater-toc .tdm-fixed-tabs button[aria-checked="true"],
.tdm-theater-toc .tdm-fixed-tabs button[aria-pressed="true"],
.tdm-theater-toc .tdm-fixed-tabs button[aria-selected="true"],
.tdm-theater-toc .tdm-fixed-tabs [role="radio"][aria-checked="true"],
.tdm-theater-toc .tdm-fixed-tabs [role="tab"][aria-selected="true"],
.tdm-theater-toc .tdm-fixed-tabs [data-state="on"],
.tdm-theater-toc .tdm-fixed-tabs [data-state="checked"],
.tdm-theater-toc .tdm-fixed-tabs [data-selected="true"] {
  color: #fff !important;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #3b82f6) 72%, #111214) !important;
}

.tdm-theater-toc__head .tdm-icon-btn,
.tdm-theater-toc .tdm-or-panel__tools > button {
  color: rgba(255, 255, 255, 0.78) !important;
  border-color: rgba(255, 255, 255, 0.16) !important;
  background: transparent !important;
}

.tdm-theater-toc__head .tdm-icon-btn:hover,
.tdm-theater-toc .tdm-or-panel__tools > button:hover {
  color: #fff !important;
  background: rgba(255, 255, 255, 0.08) !important;
}

.tdm-or-shell[data-narrow="true"] .tdm-theater-toc {
  --tdm-theater-toc-width: min(240px, 46%);
}

@media (prefers-reduced-motion: reduce) {
  .tdm-theater-toc {
    transition: none;
  }
}

.tdm-media-theater,
.tdm-media-theater .art-video-player {
  width: 100%;
  height: 100%;
}

.tdm-media-theater {
  position: absolute;
  inset: 0;
  background: #050505;
}

.tdm-theater-dock {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  pointer-events: none;
}

.tdm-theater-episodes {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.55);
  color: rgba(255, 255, 255, 0.82);
  cursor: pointer;
  transition: color 120ms ease, background-color 120ms ease, opacity 120ms ease;
}

.tdm-theater-episodes:hover {
  color: #fff;
  background: rgba(0, 0, 0, 0.72);
}

.tdm-theater-episodes:focus-visible,
.tdm-theater-toc .tdm-or-toc__item:focus-visible,
.tdm-or-shell[data-theater="true"] .tdm-kr-tool:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #3b82f6);
  outline-offset: 2px;
}

.tdm-theater-episodes[aria-pressed="true"] {
  color: #fff;
  background: rgba(255, 255, 255, 0.18);
}

.tdm-media-theater .art-control-tdm-toc {
  color: #fff;
  opacity: 1;
  transition: opacity var(--art-transition-duration, 0.2s) ease, background-color 120ms ease;
}

.tdm-media-theater .art-control-tdm-toc:hover {
  opacity: 1;
  color: #fff;
}

.tdm-media-theater .art-control-tdm-toc.art-control-active,
.tdm-or-page--theater[data-toc="open"] .tdm-media-theater .art-control-tdm-toc {
  opacity: 1 !important;
  color: #fff !important;
  background: rgba(255, 255, 255, 0.16);
  border-radius: 8px;
}

.tdm-media-theater .art-control-tdm-toc .art-icon,
.tdm-media-theater .art-control-tdm-toc svg,
.tdm-media-theater .art-control-tdm-toc svg path,
.tdm-media-theater .art-control-tdm-toc.art-control-active .art-icon,
.tdm-media-theater .art-control-tdm-toc.art-control-active svg,
.tdm-media-theater .art-control-tdm-toc.art-control-active svg path {
  fill: #fff !important;
  opacity: 1 !important;
}

.tdm-media-theater .art-control-tdm-toc .tdm-art-toc-icon {
  pointer-events: none;
}

.tdm-theater-status {
  position: absolute;
  top: 16px;
  left: 50%;
  z-index: 3;
  max-width: min(36rem, calc(100% - 32px));
  transform: translateX(-50%);
  padding: 10px 14px;
  border-radius: 8px;
  background: rgba(5, 5, 5, 0.82);
}

.tdm-theater-status--note {
  top: 64px;
}

.tdm-theater-status--center {
  top: 0;
  left: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  transform: none;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: transparent;
}

.tdm-theater-status--center .tdm-state {
  flex-direction: column;
  gap: 12px;
}

.tdm-theater-status:not(.tdm-theater-status--center) .tdm-state {
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.tdm-or-page--theater .tdm-state,
.tdm-or-page--theater .tdm-fault {
  color: rgba(255, 255, 255, 0.82);
}

.tdm-or-page--theater .tdm-state--error,
.tdm-or-page--theater .tdm-fault {
  color: #ffb4b4;
}

.tdm-or-page--theater .tdm-theater-status .tdm-icon-btn,
.tdm-or-page--theater .tdm-theater-status button {
  color: rgba(255, 255, 255, 0.88) !important;
  border-color: rgba(255, 255, 255, 0.22) !important;
  background: rgba(255, 255, 255, 0.06) !important;
}

.tdm-or-page--theater .tdm-theater-status button:hover {
  color: #fff !important;
  background: rgba(255, 255, 255, 0.12) !important;
}

.tdm-or-column {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 48px 40px 96px;
  box-sizing: border-box;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-column {
  padding: 28px 12px 72px;
}

.tdm-qd-rail {
  position: absolute;
  z-index: 4;
  top: 72px;
  right: max(10px, calc(50% - var(--tdm-frame) / 2 - 78px));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 58px;
  pointer-events: none;
}

.tdm-qd-rail__stack,
.tdm-qd-rail__btn,
.tdm-qd-rail__top {
  pointer-events: auto;
}

.tdm-qd-rail__stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.tdm-qd-rail__btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 58px;
  min-height: 58px;
  margin: 0;
  padding: 8px 4px 6px;
  border: 0;
  border-radius: 8px;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-rail-ink);
  box-shadow: var(--tdm-qd-shadow);
  font: inherit;
  font-family: var(--tdm-qd-font);
  cursor: pointer;
  transition: color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.tdm-qd-rail__btn:hover,
.tdm-qd-rail__btn[aria-pressed="true"] {
  color: var(--tdm-qd-accent);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}

.tdm-qd-rail__icon {
  display: inline-flex;
  width: 20px;
  height: 20px;
  align-items: center;
  justify-content: center;
}

.tdm-qd-rail__label {
  max-width: 100%;
  font-size: 12px;
  line-height: 1.2;
  letter-spacing: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tdm-qd-rail__top {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 8px 0 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-rail-ink);
  box-shadow: var(--tdm-qd-shadow);
  cursor: pointer;
  animation: tdm-qd-top-in 0.18s ease;
}

@keyframes tdm-qd-top-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .tdm-qd-rail__top {
    animation: none;
  }
}

.tdm-qd-rail__top:hover {
  color: var(--tdm-qd-accent);
}

.tdm-qd-backdrop {
  position: absolute;
  inset: 0;
  z-index: 5;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(0, 0, 0, 0.18);
  cursor: pointer;
}

.tdm-qd-drawer {
  position: absolute;
  z-index: 6;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  box-sizing: border-box;
  overflow: auto;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.16);
}

.tdm-qd-drawer--toc {
  top: 0;
  bottom: 0;
  left: max(0px, calc(50% - var(--tdm-frame) / 2));
  width: min(360px, var(--tdm-frame));
}

.tdm-qd-drawer--settings {
  top: 72px;
  right: max(78px, calc(50% - var(--tdm-frame) / 2 + 12px));
  width: min(320px, calc(100% - 100px));
  max-height: calc(100% - 96px);
  border-radius: 10px;
}

.tdm-or-workspace,
.tdm-or-drawer {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  box-sizing: border-box;
  overflow: auto;
}

.tdm-or-workspace {
  position: absolute;
  z-index: 5;
  top: 0;
  bottom: 0;
  left: 50%;
  width: var(--tdm-frame, 800px);
  max-width: 100%;
  height: auto;
  transform: translateX(-50%);
  border: 1px solid rgba(0, 0, 0, 0.06);
}

.tdm-or-drawer {
  z-index: 8;
  box-shadow: 8px 0 24px rgba(0, 0, 0, 0.16);
  box-sizing: border-box;
}

.tdm-or-workspace__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-or-toc-backdrop {
  position: absolute;
  inset: 0;
  z-index: 9;
  margin: 0;
  padding: 0;
  border: 0;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
  cursor: pointer;
}

.tdm-or-toc-drawer {
  position: absolute;
  z-index: 10;
  top: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  width: min(360px, 92%);
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border-left: 1px solid var(--dsw-alias-border-l2);
  box-shadow: -8px 0 24px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  overflow: hidden;
}

.tdm-or-toc-drawer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-or-toc-drawer__title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}

.tdm-or-panel,
.tdm-or-settings {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}

.tdm-or-panel__tools,
.tdm-or-settings {
  gap: 10px;
  padding: 12px 14px;
}

.tdm-or-panel__tools {
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.tdm-or-toc {
  list-style: none;
  margin: 0;
  padding: 0;
  overflow: auto;
  flex: 1;
  min-height: 0;
}

.tdm-or-toc__item {
  display: flex;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  border: 0;
  border-bottom: 1px solid var(--dsw-alias-border-l3);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tdm-or-toc__item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-or-toc__item[aria-current="true"] {
  font-weight: 700;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}

.tdm-or-settings__row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
}

.tdm-or-settings__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tdm-or-settings__actions .tdm-field {
  flex: 1;
  min-width: 0;
}

.tdm-or-papers {
  display: flex;
  gap: 10px;
}

.tdm-or-paper {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 2px solid color-mix(in srgb, var(--tdm-qd-ink) 18%, transparent);
  padding: 0;
  cursor: pointer;
}

.tdm-or-paper[data-tone="default"] {
  background: #f0ece3;
}

.tdm-or-paper[data-tone="soft"] {
  background: #eadebc;
}

.tdm-or-paper[data-tone="dark"] {
  background: #1d1f21;
}

.tdm-or-paper[aria-pressed="true"] {
  border-color: var(--dsw-alias-brand-primary);
}

.tdm-or-toc-drawer .tdm-or-settings {
  overflow: auto;
}

.tdm-or-shell > * {
  min-width: 0;
}

.tdm-or-mobile {
  position: sticky;
  bottom: 0;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding: 8px 12px;
  border-top: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 12%, transparent);
  background: color-mix(in srgb, var(--tdm-qd-paper) 92%, transparent);
  color: var(--tdm-qd-ink);
}

.tdm-or-mobile__nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tdm-or-mobile__text {
  margin: 0;
  padding: 8px 10px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.tdm-or-backdrop {
  z-index: 7;
  border: 0;
  margin: 0;
  padding: 0;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent);
  cursor: pointer;
}

.tdm-kr-hover {
  position: absolute;
  z-index: 6;
  top: 56px;
  bottom: 56px;
  width: 18px;
}

.tdm-kr-hover--left { left: 0; }
.tdm-kr-hover--right { right: 0; }

.tdm-or-shell[data-panel="toc"] .tdm-kr-hover--left,
.tdm-or-shell[data-panel="settings"] .tdm-kr-hover--right {
  top: 0;
  bottom: 0;
  width: min(380px, 92%);
}

.tdm-kr-drawer {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  min-height: 0;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.16);
  box-sizing: border-box;
  overflow: auto;
}

.tdm-or-shell[data-chrome="true"] .tdm-kr-drawer {
  padding-top: 56px;
}

.tdm-kr-bar {
  position: absolute;
  z-index: 8;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  box-sizing: border-box;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.18s ease, opacity 0.18s ease;
}

.tdm-kr-bar--top {
  top: 0;
  justify-content: space-between;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
  transform: translateY(-100%);
}

.tdm-kr-bar__lead {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 auto;
}

.tdm-kr-bar__chapter {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-kr-bar__nav {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  margin-left: auto;
}

.tdm-kr-bar--bottom {
  bottom: 0;
  justify-content: center;
  border-top: 1px solid var(--dsw-alias-border-l2);
  transform: translateY(100%);
}

.tdm-or-shell[data-chrome="true"] .tdm-kr-bar {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.tdm-kr-titles {
  flex: 1 1 auto;
  min-width: 0;
}

.tdm-kr-titles__book,
.tdm-kr-titles__chapter {
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-kr-titles__book {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-kr-titles__chapter {
  font-size: 14px;
  font-weight: 650;
}

.tdm-kr-tool {
  flex: 0 0 auto;
  margin: 0;
  padding: 6px 10px;
  border: 0;
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.tdm-kr-tool:hover,
.tdm-kr-tool[aria-pressed="true"] {
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-kr-tool:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.tdm-kr-progress {
  min-width: 4.5em;
  font-size: 13px;
  text-align: center;
  color: var(--dsw-alias-label-secondary);
}

.tdm-kr-sheet {
  z-index: 9;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: auto;
  box-sizing: border-box;
  background: var(--tdm-qd-rail);
  color: var(--tdm-qd-ink);
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.16);
}

.tdm-or-shell[data-narrow="true"] .tdm-kr-bar--top {
  overflow-x: auto;
}

.tdm-or-shell[data-narrow="true"] .tdm-kr-bar {
  padding-inline: 8px;
}

.tdm-or-shell[data-narrow="true"] .tdm-kr-tool {
  padding: 6px 8px;
}

@media (prefers-reduced-motion: reduce) {
  .tdm-kr-bar {
    transition: none;
  }
}

.tdm-book-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}

.tdm-book-card__row {
  display: grid;
  grid-template-columns: 125px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.tdm-book-card__main {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tdm-book-card__name {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.tdm-book-card__author {
  margin: 6px 0 0;
  font-size: 14px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-book-card__meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
  margin: 14px 0 0;
}

.tdm-book-card__meta div {
  min-width: 0;
}

.tdm-book-card__meta dt,
.tdm-book-card__label {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-book-card__meta dd {
  margin: 2px 0 0;
  font-size: 13px;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-book-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-catalog-actions-slot {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-catalog-dock {
  display: none;
}

[data-tdm-sidebar-host] {
  display: none;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 0;
  padding: 8px 6px;
  overflow: hidden;
  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-base));
}

[data-tdm-sidebar-region] {
  position: relative;
  min-width: 0;
  min-height: 0;
}

[data-tdm-sidebar-host] {
  position: absolute;
  z-index: 20;
  inset: 0;
  display: none;
  min-width: 0;
  min-height: 0;
  padding: 8px 6px;
  overflow: hidden;
  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-base));
}

html[data-tdm-active] [data-tdm-sidebar-host] {
  display: flex;
}

html[data-tdm-active] [data-slot="sidebar.quickSwitcher"],
html[data-tdm-active] [data-slot="sidebar.primaryNavigation"],
html[data-tdm-active] [data-dsh-sidebar-new-session],
html[data-tdm-active] [data-tdm-sidebar-hide] {
  display: none !important;
}

html[data-tdm-active] [data-tdm-sidebar-root] [data-sidebar-scrollport] {
  grid-template-rows: 8px max-content 2px minmax(0, 1fr);
}

[data-sidebar-collapsed] [data-tdm-sidebar-host] {
  display: none !important;
}

[data-tdm-nav] {
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 8px 0;
  overflow: auto;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}

[data-tdm-nav] button {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 36px;
  padding: 7px 10px;
  border: 0;
  border-radius: var(--dsw-radius-md, 10px);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  line-height: 22px;
  text-align: start;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}

[data-tdm-nav] button:hover,
[data-tdm-nav] button[aria-current="page"] {
  background: var(--dsw-alias-interactive-bg-hover);
}

[data-tdm-nav] button[aria-current="page"] {
  color: var(--dsw-alias-brand-primary);
  font-weight: 650;
}

[data-tdm-nav] button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

[data-tdm-nav] svg {
  flex: none;
  width: 16px;
  height: 16px;
}

[data-tdm-nav] span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tdm-shell {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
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

.tdm-toolbar--immerse .tdm-toolbar__title {
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}

.tdm-toolbar--immerse-hide-title .tdm-toolbar__title {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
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
  /* Top spacing lives on .tdm-page so sticky headers can sit flush under the toolbar. */
  padding: 0 20px 24px;
  box-sizing: border-box;
}

.tdm-page-slot[hidden] {
  display: none;
}

.tdm-body > .ka-wrapper,
.tdm-keepalive.ka-wrapper {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tdm-body > .ka-wrapper > .ka-content,
.tdm-keepalive.ka-wrapper > .ka-content {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tdm-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 1100px;
  padding-top: 14px;
  box-sizing: border-box;
}

.tdm-page--narrow {
  max-width: 560px;
}

.tdm-page--reader {
  max-width: 40rem;
  margin-inline: auto;
  width: 100%;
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
  color: var(--dsw-alias-label-secondary);
}


.tdm-muted {
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
}

.tdm-list-end {
  margin: 0;
  padding: 4px 0 2px;
  text-align: center;
}

.tdm-dimmed {
  color: var(--dsw-alias-label-tertiary);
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
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 2%, transparent);
  box-sizing: border-box;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-empty__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  color: var(--dsw-alias-label-secondary);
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
  color: var(--dsw-alias-label-secondary);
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
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
  z-index: 1;
}

.tdm-state--error {
  color: var(--dsw-alias-state-error-primary);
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
  color: var(--dsw-alias-state-error-primary);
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
  color: var(--dsw-alias-label-tertiary);
  user-select: none;
}

.tdm-tabs-row--secondary .tdm-tabs-row__label {
  font-weight: 500;
  color: var(--dsw-alias-label-dimmed);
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
  border-bottom: 1px solid var(--dsw-alias-border-l2);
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
  color: var(--dsw-alias-label-secondary);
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
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.tdm-tab--primary[aria-selected="true"] {
  color: var(--dsw-alias-label-primary);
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
  background: var(--dsw-alias-label-primary);
}

.tdm-tab--secondary {
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 18px;
  border: 1px solid transparent;
  color: var(--dsw-alias-label-secondary);
}

.tdm-tab--secondary:hover:not(:disabled):not([aria-selected="true"]) {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.tdm-tab--secondary[aria-selected="true"] {
  color: var(--dsw-alias-brand-primary);
  font-weight: 600;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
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
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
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
  color: var(--dsw-alias-brand-primary);
}

@keyframes tdm-pulse {
  0%, 100% { opacity: 0.55; }
  50% { opacity: 1; }
}

@keyframes tdm-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}

.tdm-road-row {
  min-width: 0;
}

.tdm-catalog-toc .tdm-road-row {
  margin-bottom: 12px;
}

.tdm-theater-toc .tdm-road-row {
  flex: 0 0 auto;
  padding: 0 14px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.tdm-toolbar-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.tdm-toolbar-row .tdm-grow {
  flex: 1 1 220px;
  min-width: 0;
}

.tdm-select-all {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  cursor: pointer;
  user-select: none;
}

.tdm-list-head {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin: 0 -8px;
  padding: 8px 8px 4px;
}

.tdm-selection-actions {
  flex: 1 1 220px;
  justify-content: flex-start;
}

.tdm-rules-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tdm-rules-count {
  flex: 0 0 auto;
  white-space: nowrap;
}

.tdm-import-hint,
.tdm-detail-meta {
  margin: 0;
}

.tdm-kind-picker {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-kind-picker__label {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.tdm-preview-list {
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-label-secondary);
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
  border-radius: var(--dsw-radius-sm, 6px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  color: var(--dsw-alias-label-tertiary);
}

.tdm-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tdm-cover--fluid {
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 4;
}

.tdm-cover--fluid.tdm-cover--video {
  aspect-ratio: 16 / 9;
}

.tdm-cover--fluid.tdm-cover--audio,
.tdm-cover--fluid.tdm-cover--square {
  aspect-ratio: 1 / 1;
}

.tdm-cover-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(132px, 100%), 1fr));
  gap: 16px;
}

.tdm-cover-grid--video {
  grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr));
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
  outline: 1px solid var(--dsw-alias-border-l1);
}

.tdm-cover-card:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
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
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-row:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-row--static {
  cursor: default;
}

.tdm-row--action {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
  padding: 0;
  border-radius: 8px;
}

.tdm-row--action:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-row__hit {
  display: flex;
  gap: 12px;
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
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

.tdm-row__hit:disabled {
  opacity: 0.72;
  cursor: progress;
}

.tdm-row__hit:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-row__body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.tdm-row__headline {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
}

.tdm-row__title {
  font-weight: 650;
  overflow-wrap: anywhere;
}

.tdm-row__headline .tdm-row__title {
  flex: 1 1 auto;
  min-width: 0;
}

.tdm-row__time {
  flex: 0 0 auto;
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  white-space: nowrap;
}

.tdm-row__progress {
  margin-top: 2px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.tdm-row__meta {
  margin-top: 4px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.tdm-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  flex: 0 0 auto;
}

.tdm-library-grid,
.tdm-library-row,
.tdm-library-row__hit {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) 7.5rem 36px;
  column-gap: 12px;
  align-items: center;
}

.tdm-library-head__tabs {
  grid-column: 1 / 4;
  min-width: 0;
}

.tdm-library-head__action {
  grid-column: 4;
  display: flex;
  justify-content: center;
}

.tdm-library-tools {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tdm-library-tools .tdm-grow {
  width: 100%;
}

.tdm-library-groups {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tdm-library-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tdm-library-group .tdm-library-group__title {
  grid-column: 2 / 4;
  margin: 0;
  padding: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 650;
}

.tdm-library-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-library-row {
  grid-template-columns: minmax(0, 1fr) 36px;
  border-radius: 8px;
}

.tdm-library-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-library-row__hit {
  grid-column: 1;
  grid-template-columns: 48px minmax(0, 1fr) 7.5rem;
  margin: 0;
  padding: 6px 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  min-width: 0;
  box-sizing: border-box;
}

.tdm-library-row__hit:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-library-cover {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
}

.tdm-library-copy {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-library-row .tdm-row__title,
.tdm-library-row .tdm-row__sub-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tdm-library-row .tdm-row__sub {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin-top: 0;
}

.tdm-library-row .tdm-row__sub-text {
  min-width: 0;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-library-row .tdm-row__sub-text--progress {
  color: var(--dsw-alias-brand-primary);
  font-weight: 650;
}

.tdm-library-row .tdm-kind-chip {
  box-sizing: border-box;
  width: 40px;
  flex: 0 0 40px;
  padding: 0 2px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.6;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-library-time {
  font-size: 12px;
  line-height: 1.4;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-library-row__action {
  grid-column: 2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tdm-library-skeleton {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.tdm-library-skeleton__row {
  padding: 6px 0;
}

.tdm-library-skeleton__cover {
  width: 48px;
  height: 48px;
}

.tdm-library-skeleton__time {
  width: 4.5rem;
  justify-self: end;
}

.tdm-chapter-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tdm-chapter-list--grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
}

.tdm-chapter-list--grid > li {
  min-width: 0;
}

.tdm-chapter-list--grid .tdm-chapter {
  padding: 14px 8px;
  height: 100%;
  box-sizing: border-box;
}

.tdm-chapter-list--grid .tdm-chapter__title > span:first-child {
  font-variant-numeric: tabular-nums;
  opacity: 0.55;
  min-width: 1.6em;
}

.tdm-catalog-top-wrap {
  position: sticky;
  top: calc(100% - 72px);
  z-index: 5;
  display: flex;
  justify-content: flex-end;
  height: 0;
  margin: 0;
  pointer-events: none;
}

.tdm-catalog-top {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 0 4px 0 0;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  cursor: pointer;
}

.tdm-catalog-top:hover {
  color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-catalog-top:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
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
  border-bottom: 1px solid var(--dsw-alias-border-l3);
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
  color: var(--dsw-alias-label-tertiary);
}

.tdm-chapter:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-chapter[aria-current="true"] {
  font-weight: 700;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent);
}

.tdm-chapter:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: -2px;
}

.tdm-section-title {
  margin: 0;
  font-size: 15px;
  font-weight: 650;
}

.tdm-catalog-hero {
  position: relative;
  display: flex;
  gap: 16px;
  align-items: flex-start;
}

.tdm-catalog-hero__meta {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tdm-catalog-hero__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.tdm-catalog-hero__facts {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
}

.tdm-catalog-hero__facts p {
  margin: 0;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-catalog-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.tdm-catalog-toc {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tdm-catalog-toc__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.tdm-catalog-toc__count {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  flex: 0 0 auto;
}

.tdm-synopsis {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--dsw-alias-label-secondary);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-synopsis--clamp {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tdm-synopsis-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}


.tdm-field {
  font: inherit;
  color: inherit;
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  padding: 10px 12px;
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  resize: vertical;
}

.tdm-field:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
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

.tdm-rules-list .tdm-tabs-stack {
  position: sticky;
  top: 0;
  z-index: 2;
  margin: 0 -8px;
  padding: 4px 8px 8px;
  background: var(--dsw-alias-bg-base);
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
  border-bottom: 1px solid var(--dsw-alias-border-l3);
}

.tdm-settings__row--stack {
  flex-direction: column;
  align-items: stretch;
}

.tdm-settings__row .tdm-fixed-tabs {
  flex: 1 1 220px;
  max-width: 100%;
}

.tdm-settings__row--stack .tdm-fixed-tabs {
  flex: 0 0 auto;
  width: 100%;
}

.tdm-settings__row:last-child {
  border-bottom: 0;
}

.tdm-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: var(--dsw-radius-sm, 6px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  font-size: 12px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
}

.tdm-tag--warn {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
}

.tdm-tag--ok {
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
}

.tdm-tag--error {
  color: var(--dsw-alias-state-error-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
}

.tdm-tag--busy {
  gap: 6px;
}

.tdm-test-tools,
.tdm-test-summary,
.tdm-selection-actions {
  align-items: center;
}

.tdm-test-summary {
  flex-wrap: wrap;
  gap: 4px 8px;
}

.tdm-test-summary .tdm-import-hint {
  margin-right: 4px;
}

.tdm-settings__hint {
  margin: 0;
  font-size: 12px;
  line-height: 1.5;
}

.tdm-settings__select {
  min-width: 56px;
  justify-content: center;
}

.tdm-source-row__test-msg {
  color: var(--dsw-alias-state-error-primary);
}

.tdm-source-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px 8px;
  margin: 0 -8px;
  border-radius: var(--dsw-radius-sm, 6px);
  border-bottom: 1px solid var(--dsw-alias-border-l3);
}

.tdm-source-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-source-row[data-dragging='true'] {
  opacity: 0.46;
}

.tdm-source-row[data-drop-edge='before']::before,
.tdm-source-row[data-drop-edge='after']::after {
  content: '';
  position: absolute;
  z-index: 1;
  left: 8px;
  right: 8px;
  height: 2px;
  border-radius: 1px;
  background: var(--dsw-alias-label-primary);
  pointer-events: none;
}

.tdm-source-row[data-drop-edge='before']::before {
  top: -1px;
}

.tdm-source-row[data-drop-edge='after']::after {
  bottom: -1px;
}

.tdm-drag-handle {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 24px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-drag-handle:not(:disabled) {
  cursor: grab;
}

.tdm-drag-handle:hover:not(:disabled),
.tdm-drag-handle:focus-visible {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}

.tdm-drag-handle:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: -2px;
}

.tdm-drag-handle:active:not(:disabled) {
  cursor: grabbing;
}

.tdm-drag-handle:disabled {
  cursor: default;
  opacity: 0.35;
}

/* Background for DeepSeek useRowDragPreview (WebKit fills transparent pixels white). */
.tdm-source-row-drag-preview {
  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-1));
}

.tdm-source-row--off .tdm-source-row__main,
.tdm-source-row--off .tdm-source-row__tags {
  opacity: 0.55;
}

.tdm-source-row__main {
  flex: 1 1 180px;
  min-width: 0;
  transition: opacity 0.15s ease;
}

.tdm-source-row__meta {
  margin-top: 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  overflow-wrap: anywhere;
}

.tdm-source-row__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  transition: opacity 0.15s ease;
}

.tdm-source-row__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  flex: 1 1 auto;
  justify-content: flex-end;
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
  outline: 2px solid var(--dsw-alias-label-primary);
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
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
}

.tdm-rule-json {
  margin: 0;
  max-height: 240px;
  overflow: auto;
  padding: 10px 12px;
  border-radius: var(--dsw-radius-sm, 6px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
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
  margin: 12px 0 36px;
  font-size: 1.35em;
  font-weight: 700;
  line-height: 1.4;
  color: inherit;
  overflow-wrap: anywhere;
  text-align: left;
}

.tdm-novel-body {
  margin-top: 0;
  color: inherit;
  text-align: left;
  font-size: 1em;
}

.tdm-novel-body p {
  margin: 0 0 0.9em;
  text-indent: 2em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.tdm-qd-chapter-nav {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 40px;
  padding-top: 8px;
}

.tdm-qd-chapter-nav__btn {
  min-width: 120px;
  margin: 0;
  padding: 10px 22px;
  border: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 18%, transparent);
  border-radius: 4px;
  background: transparent;
  color: var(--tdm-qd-ink);
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.tdm-qd-chapter-nav__btn:hover:not(:disabled) {
  color: var(--tdm-qd-accent);
  border-color: var(--tdm-qd-accent);
}

.tdm-qd-chapter-nav__btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.tdm-chapter-end {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}

.tdm-page-slot--immerse:has(.tdm-or-shell) {
  position: relative;
  overflow: hidden;
  padding: 0;
  min-width: 0;
}

.tdm-or-shell[data-narrow="true"] .tdm-or-mobile {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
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
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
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
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 88%, transparent);
  color: var(--dsw-alias-label-primary);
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

.tdm-search-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.tdm-page-slot--immerse .tdm-page {
  padding-top: 8px;
}

.tdm-shell--music .tdm-main {
  padding-bottom: 8px;
}

.tdm-music-audio {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}

.tdm-music-stage {
  position: absolute;
  inset: 0;
  z-index: 4;
  display: flex;
  flex-direction: column;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}

.tdm-music-stage__bar {
  display: flex;
  align-items: center;
  padding: 12px 12px 0;
}

.tdm-music-stage__body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px 88px;
  text-align: center;
  overflow: auto;
}

.tdm-music-stage__title {
  margin: 12px 0 0;
  max-width: 36rem;
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.tdm-music-stage__work,
.tdm-music-stage__index {
  margin: 0;
}

.tdm-music-stage__work {
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
}

.tdm-music-stage__index {
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.tdm-music-dock {
  position: relative;
  z-index: 6;
  flex: 0 0 auto;
}

.tdm-music-queue {
  position: absolute;
  right: 8px;
  bottom: calc(100% + 8px);
  z-index: 2;
  display: flex;
  flex-direction: column;
  width: min(360px, calc(100% - 16px));
  max-height: min(420px, 70vh);
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  box-shadow: 0 12px 32px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
}

.tdm-music-queue__head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 12px 12px 8px;
}

.tdm-music-queue__title {
  font-size: 14px;
  font-weight: 650;
}

.tdm-music-queue__count {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.tdm-music-queue__clear {
  flex: 0 0 auto;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.tdm-music-queue__clear:hover {
  color: var(--dsw-alias-label-primary);
}

.tdm-music-queue__list {
  flex: 1 1 auto;
  min-height: 0;
  margin: 0;
  padding: 0 0 4px;
  list-style: none;
  overflow: auto;
  overscroll-behavior: contain;
}

.tdm-music-queue__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  margin: 0;
  padding: 8px 12px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  text-align: start;
  cursor: pointer;
}

.tdm-music-queue__item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-music-queue__index {
  flex: 0 0 2em;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: var(--dsw-alias-label-tertiary);
}

.tdm-music-queue__name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-music-queue__item[aria-current="true"] {
  color: var(--dsw-alias-brand-primary, #3b82f6);
  font-weight: 650;
}

.tdm-music-queue__item[aria-current="true"] .tdm-music-queue__index {
  color: inherit;
}

.tdm-music-queue__foot {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 12px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}

.tdm-music-queue__rate {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.tdm-music-queue__label {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.tdm-music-line {
  width: 100%;
  max-width: 100%;
  font: inherit;
  font-size: 12px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md, 8px);
  padding: 4px 6px;
}

.tdm-music-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr);
  align-items: center;
  column-gap: 12px;
  min-height: 72px;
  padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  box-sizing: border-box;
}

.tdm-music-lead,
.tdm-music-center,
.tdm-music-tools {
  min-width: 0;
}

.tdm-music-lead {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tdm-music-cover {
  flex: 0 0 auto;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  line-height: 0;
  cursor: pointer;
}

.tdm-music-cover .tdm-cover {
  border-radius: 6px;
}

.tdm-music-meta {
  min-width: 0;
  flex: 1 1 auto;
}

.tdm-music-name {
  display: flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
}

.tdm-music-title {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 13px;
  font-weight: 650;
  line-height: 1.3;
  text-align: start;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.tdm-music-like {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}

.tdm-music-like--on {
  color: var(--dsw-alias-brand-primary, #3b82f6);
}

.tdm-music-like:disabled {
  opacity: 0.45;
  cursor: default;
}

.tdm-music-sub {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin: 2px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.3;
}

.tdm-music-sub--error {
  color: var(--dsw-alias-state-error-primary);
}

.tdm-music-sub__text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-music-retry {
  flex: 0 0 auto;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-brand-primary, #3b82f6);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}

.tdm-music-center {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 2px;
}

.tdm-music-transport {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.tdm-music-icon,
.tdm-music-play {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  cursor: pointer;
}

.tdm-music-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  color: var(--dsw-alias-label-primary);
}

.tdm-music-icon:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.tdm-music-icon:disabled {
  opacity: 0.35;
  cursor: default;
  background: transparent;
}

.tdm-music-icon[aria-pressed="true"],
.tdm-music-icon--on {
  color: var(--dsw-alias-brand-primary, #3b82f6);
}

.tdm-music-play {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary, #3b82f6);
  color: #fff;
}

.tdm-music-play:hover {
  filter: brightness(1.06);
}

.tdm-music-play:disabled {
  opacity: 0.45;
  cursor: default;
}

.tdm-music-play__glyph {
  display: block;
  margin-left: 1px;
}

.tdm-music-play .tdm-spin {
  color: #fff;
}

.tdm-music-seek {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.tdm-music-time {
  flex: 0 0 auto;
  min-width: 2.6em;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
  text-align: center;
}

.tdm-music-range {
  -webkit-appearance: none;
  appearance: none;
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
  height: 16px;
  margin: 0;
  background: transparent;
  cursor: pointer;
}

.tdm-music-range:disabled {
  cursor: default;
  opacity: 0.4;
}

.tdm-music-range::-webkit-slider-runnable-track {
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--dsw-alias-brand-primary, #3b82f6) var(--tdm-pct, 0%),
    color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent) var(--tdm-pct, 0%)
  );
}

.tdm-music-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  margin-top: -4.5px;
  border: 0;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary, #3b82f6);
}

.tdm-music-range::-moz-range-track {
  height: 3px;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 16%, transparent);
}

.tdm-music-range::-moz-range-progress {
  height: 3px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary, #3b82f6);
}

.tdm-music-range::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 0;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary, #3b82f6);
}

.tdm-music-range:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #3b82f6);
  outline-offset: 2px;
}

.tdm-music-tools {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
}

.tdm-music-volume {
  display: flex;
  align-items: center;
  min-width: 0;
}

.tdm-music-volume__range {
  flex: 0 1 72px;
  width: 72px;
}

.tdm-music-cover:focus-visible,
.tdm-music-title:focus-visible,
.tdm-music-like:focus-visible,
.tdm-music-icon:focus-visible,
.tdm-music-play:focus-visible,
.tdm-music-retry:focus-visible,
.tdm-music-queue__clear:focus-visible,
.tdm-music-queue__item:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #3b82f6);
  outline-offset: 2px;
}

@container tdm-root (min-width: 720px) {
  .tdm-chapter-list--grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 12px;
  }
}

@container tdm-root (min-width: 980px) {
  .tdm-chapter-list--grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 16px;
  }
}

.tdm-error-list {
  margin: 0;
  padding-left: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.tdm-spin {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  line-height: 0;
  vertical-align: middle;
  transform-origin: center;
  animation: tdm-spin 0.9s linear infinite;
}

.tdm-spin svg {
  display: block;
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
  .tdm-page-slot {
    padding: 0 14px 20px;
  }

  .tdm-page {
    padding-top: 12px;
  }

  .tdm-toolbar {
    padding: 10px 14px 0;
  }

  .tdm-catalog-hero {
    grid-template-columns: 1fr;
    flex-direction: column;
  }

  .tdm-page-slot:not([hidden]):has(.tdm-page--catalog) {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding-bottom: 0;
  }

  .tdm-page--catalog {
    flex: 1 1 auto;
    min-height: 0;
    overflow: auto;
  }

  .tdm-page--catalog .tdm-catalog-actions-slot {
    display: none;
  }

  .tdm-music-volume__range {
    display: none;
  }

  .tdm-music-bar {
    column-gap: 8px;
    padding-right: 10px;
    padding-left: 10px;
  }

  .tdm-catalog-dock {
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
    border-top: 1px solid var(--dsw-alias-border-l2);
    background: var(--dsw-alias-bg-base);
  }

  .tdm-catalog-top-wrap {
    top: calc(100% - 128px);
  }

  .tdm-book-card__meta {
    grid-template-columns: 1fr;
  }
}

@container tdm-root (max-width: 520px) {
  .tdm-cover-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(108px, 100%), 1fr));
    gap: 12px;
  }
}
`

export function ensureStyles(): () => void {
  if (typeof document === 'undefined') return () => {}
  let tag = document.querySelector(`style[data-plugin-css="${PLUGIN_CSS}"]`) as HTMLStyleElement | null
  if (!tag) {
    tag = document.createElement('style')
    tag.dataset.plugin = PLUGIN_CSS
    tag.dataset.pluginCss = PLUGIN_CSS
    document.head.appendChild(tag)
  }
  tag.textContent = STYLES
  return () => tag?.remove()
}
