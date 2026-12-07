const PLUGIN_CSS = 'taichi-dsh-media'

export const STYLES = `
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
`

export function ensureStyles(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector(`style[data-plugin-css="${PLUGIN_CSS}"]`)) return
  const tag = document.createElement('style')
  tag.dataset.plugin = PLUGIN_CSS
  tag.dataset.pluginCss = PLUGIN_CSS
  tag.textContent = STYLES
  document.head.appendChild(tag)
}
