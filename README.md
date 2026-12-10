# LangNote 与 project

两个站点共用 Astro 模板。文章通过 frontmatter 中的 `site: LangNote` 或 `site: project` 指定发布站点。未指定的文章属于 iNote。

## 本地开发

```bash
corepack enable
pnpm install
pnpm dev
```

## 构建

```bash
pnpm build
```

构建产物位于 `dist/`。

## GitHub Pages

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动检查、构建并部署站点。

首次部署前，请在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中选择 **GitHub Actions**。

将代码分别推送到 `SHgzg/LangNote` 和 `SHgzg/project` 的 `main` 分支。工作流会按仓库名选择构建目标，发布到 `https://shgzg.github.io/LangNote/` 和 `https://shgzg.github.io/project/`。

在 PowerShell 中设置 `$env:NOTE_SITE = 'LangNote'` 或 `$env:NOTE_SITE = 'project'`，然后运行 `pnpm dev` 或 `pnpm build`。
