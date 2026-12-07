const PLUGIN_CSS = 'taichi-dsh-media'

export const STYLES = `
.tdm-root {
  display: flex;
  height: 100%;
  min-height: 0;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  container-type: inline-size;
  container-name: tdm-root;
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
  --tdm-qd-page: #e6e1d6;
  --tdm-qd-paper: #f0ece3;
  --tdm-qd-ink: #333333;
  --tdm-qd-muted: #8a8174;
  --tdm-qd-rail: #ffffff;
  --tdm-qd-rail-ink: #4a4a4a;
  --tdm-qd-accent: #ed4259;
  --tdm-qd-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  --tdm-qd-font: "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Segoe UI", sans-serif;
  position: absolute;
  inset: 0;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--tdm-qd-page);
  color: var(--tdm-qd-ink);
  font-family: var(--tdm-qd-font);
}

.tdm-or-shell[data-narrow="true"] {
  --tdm-frame: 100%;
}

.tdm-or-page {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: var(--tdm-frame, 800px);
  max-width: min(100%, calc(100% - 96px));
  transform: translateX(-50%);
  overflow-x: hidden;
  overflow-y: auto;
  box-sizing: border-box;
  background: var(--tdm-qd-paper);
  color: var(--tdm-qd-ink);
  border: 0;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.tdm-or-shell[data-narrow="true"] .tdm-or-page {
  left: 0;
  width: 100%;
  max-width: 100%;
  bottom: 0;
  transform: none;
  box-shadow: none;
}

.tdm-or-shell[data-narrow="true"][data-chrome="true"] .tdm-or-page {
  bottom: 64px;
}

.tdm-or-column {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 48px 64px 96px;
  box-sizing: border-box;
  font-family: var(--tdm-qd-font);
}

.tdm-or-shell[data-narrow="true"] .tdm-or-column {
  padding: 28px 20px 72px;
}

.tdm-or-shell[data-paper="soft"] {
  --tdm-qd-page: #dfcc9e;
  --tdm-qd-paper: #eadebc;
  --tdm-qd-ink: #332f24;
  --tdm-qd-muted: #7a715c;
  --tdm-qd-rail: #f7efd6;
  --tdm-qd-rail-ink: #4a4334;
}

.tdm-or-shell[data-paper="dark"] {
  --tdm-qd-page: #111214;
  --tdm-qd-paper: #1d1f21;
  --tdm-qd-ink: #c8c9cc;
  --tdm-qd-muted: #8a8d94;
  --tdm-qd-rail: #2a2c2f;
  --tdm-qd-rail-ink: #c8c9cc;
  --tdm-qd-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
}

.tdm-or-shell[data-paper="dark"] .tdm-muted,
.tdm-or-shell[data-paper="dark"] .tdm-dimmed {
  color: var(--tdm-qd-muted);
}

.tdm-or-shell[data-paper="dark"] .tdm-qd-drawer,
.tdm-or-shell[data-paper="dark"] .tdm-or-drawer,
.tdm-or-shell[data-paper="dark"] .tdm-or-workspace__head,
.tdm-or-shell[data-paper="dark"] .tdm-section-title {
  color: var(--tdm-qd-ink);
}

.tdm-or-shell[data-paper="dark"] .tdm-qd-chapter-nav__btn {
  border-color: color-mix(in srgb, var(--tdm-qd-ink) 28%, transparent);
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
  border-bottom: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 10%, transparent);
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
  border-bottom: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 10%, transparent);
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
  border-bottom: 1px solid color-mix(in srgb, var(--tdm-qd-ink) 8%, transparent);
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.tdm-or-toc__item:hover {
  background: color-mix(in srgb, var(--tdm-qd-accent) 8%, transparent);
}

.tdm-or-toc__item[aria-current="true"] {
  font-weight: 700;
  color: var(--tdm-qd-accent);
  background: color-mix(in srgb, var(--tdm-qd-accent) 10%, transparent);
}

.tdm-or-settings__row {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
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
  border-color: var(--tdm-qd-accent);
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

.tdm-book-info {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.tdm-book-info__cover {
  position: relative;
  isolation: isolate;
}

.tdm-book-info__wash {
  position: absolute;
  inset: 8% -12% auto;
  height: 78%;
  z-index: 0;
  border-radius: 12px;
  background-position: center;
  background-size: cover;
  filter: blur(16px);
  opacity: 0.45;
}

.tdm-book-info__cover .tdm-cover {
  position: relative;
  z-index: 1;
}

.tdm-book-info__body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.tdm-book-info__name {
  margin: 0 0 4px;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.tdm-book-info__body > p {
  margin: 0;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}

.tdm-rail {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 0 0 88px;
  width: 88px;
  padding: 12px 8px;
  border-right: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  overflow: auto;
  box-sizing: border-box;
}

.tdm-rail__brand {
  margin: 4px 0 12px;
  padding: 0 4px;
  font-size: 13px;
  font-weight: 650;
  letter-spacing: -0.02em;
  color: var(--dsw-alias-label-primary);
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
  border-radius: var(--dsw-radius-md, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 1.2;
  cursor: pointer;
}

.tdm-rail__item-label {
  display: block;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tdm-rail__item:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.tdm-rail__item[aria-current="page"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
  color: var(--dsw-alias-brand-primary);
  font-weight: 650;
}

.tdm-rail__item:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 1px;
}

.tdm-shell {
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

.tdm-conversation {
  display: flex;
  flex-direction: column;
  flex: 0 0 48%;
  min-width: 320px;
  max-width: 70%;
  border-left: 1px solid var(--dsw-alias-border-l2);
  min-height: 0;
  overflow: hidden;
  background: var(--dsw-alias-bg-layer-1);
}

.tdm-conversation[hidden] {
  display: none;
}

.tdm-conversation > * {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
}

.tdm-conversation-empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 12px;
  box-sizing: border-box;
  width: 100%;
  max-width: 440px;
  margin: 0 auto;
  padding: 24px;
  overflow: auto;
}

.tdm-conversation-empty h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 650;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary);
}

.tdm-conversation-empty p {
  margin: 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
}

.tdm-conversation-empty__workspace {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  min-width: 0;
}

.tdm-conversation-empty__workspace label {
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

.tdm-conversation-empty__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}

.tdm-conversation-empty__row select {
  flex: 1 1 160px;
  min-width: 0;
  max-width: 100%;
  height: 34px;
  padding: 5px 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 6px);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
}

.tdm-conversation-empty__new {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: 8px;
  padding-top: 16px;
  border-top: 1px solid var(--dsw-alias-border-l2);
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

.tdm-chapter-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.tdm-chapter-list--novel .tdm-chapter {
  padding: 14px 8px;
}

.tdm-chapter-list--novel .tdm-chapter__title > span:first-child {
  font-variant-numeric: tabular-nums;
  opacity: 0.55;
  min-width: 1.6em;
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

.tdm-catalog-sticky {
  position: sticky;
  bottom: 0;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: auto;
  padding: 12px 0 4px;
  background:
    linear-gradient(to top, var(--dsw-alias-bg-base) 72%, color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent));
}

.tdm-catalog-sticky__progress {
  margin: 0;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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

.tdm-source-row__test-msg {
  color: var(--dsw-alias-state-error-primary);
}

.tdm-source-row {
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
  font-family: var(--tdm-qd-font);
  font-size: 26px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--tdm-qd-ink);
  overflow-wrap: anywhere;
  text-align: left;
}

.tdm-novel-body {
  margin-top: 0;
  font-family: var(--tdm-qd-font);
  color: var(--tdm-qd-ink);
  letter-spacing: 0.02em;
  text-align: left;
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

.tdm-media-stage {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 88%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-bg-base);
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
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 92%, var(--dsw-alias-bg-base));
}

.tdm-media-stage--audio {
  padding: 8px 12px;
}

.tdm-immerse-title {
  margin: 0;
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.tdm-range {
  appearance: none;
  width: min(220px, 100%);
  height: 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
  outline: none;
  cursor: pointer;
}

.tdm-range::-webkit-slider-thumb {
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
  border: 0;
}

.tdm-range::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
  border: 0;
}

.tdm-range:focus-visible {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 4px;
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
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent);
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
  .tdm-rail {
    flex: 0 0 56px;
    width: 56px;
    padding: 10px 6px;
  }

  .tdm-rail__brand {
    font-size: 11px;
    margin-bottom: 8px;
  }

  .tdm-rail__item {
    padding: 10px 4px;
  }

  .tdm-rail__item-label {
    display: none;
  }

  .tdm-conversation:not([hidden]) {
    flex: 0 0 56%;
    min-width: 260px;
    max-width: none;
  }

  .tdm-page-slot {
    padding: 0 14px 20px;
  }

  .tdm-page {
    padding-top: 12px;
  }

  .tdm-toolbar {
    padding: 10px 14px 0;
  }

  .tdm-catalog-hero,
  .tdm-book-info {
    grid-template-columns: 1fr;
    flex-direction: column;
  }
}

@container tdm-root (max-width: 520px) {
  .tdm-cover-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(108px, 100%), 1fr));
    gap: 12px;
  }
}
`

export function ensureStyles(): void {
  if (typeof document === 'undefined') return
  let tag = document.querySelector(`style[data-plugin-css="${PLUGIN_CSS}"]`) as HTMLStyleElement | null
  if (!tag) {
    tag = document.createElement('style')
    tag.dataset.plugin = PLUGIN_CSS
    tag.dataset.pluginCss = PLUGIN_CSS
    document.head.appendChild(tag)
  }
  tag.textContent = STYLES
}
