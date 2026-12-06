# 多阅（taichi-dsh-media）

太极 DSH 桌面端工作台。用 `@any-reader/core` 导入并解析亦搜规则：漫画（含图集和壁纸）、小说、影视、音频。

`@any-reader/core` 与 `@any-reader/rule-utils` 是 GPL-3。本仓库的代码按 MIT 提供；安装后的运行时依赖仍按其自身许可证使用。

## 当前阶段

可以打包安装。打开「多阅」后能粘贴亦搜 JSON、JSON 数组或 `eso://` 规则，按四种类型筛选，并启用或停用。搜索和阅读还没做。

含 `@js:` 或 `loadJs` 的规则要先确认才会保存，脚本只在服务端执行。字段里出现 `@web:` 的规则会标成「当前不支持」。安装依赖时不要批准 puppeteer 的安装脚本，避免下载 Chromium。

规划见 [docs/规划.md](docs/规划.md)。

## 本地构建

```bash
pnpm install
pnpm build
pnpm pack
```

产物为 `taichi-dsh-media-0.1.0.tgz`。在本机 Desktop 会话内可用 `install_local_workbench` 安装；否则在工作台市场用「上传安装包安装」。
