# 开发环境

本仓库是 npm 包 `@memshare/sentence`。只做 React Native Web 预览，用 Vite 在浏览器里开发和构建。发布内容是 `src` 源码，不打 `dist`。

库代码用相对路径，不要引用预览应用里的 `@/`。预览从 `@memshare/sentence` 引入包入口。

依赖版本与 `/Users/travzhang/github.com/memshare-project/app/package.json` 对齐。

推到 `main` 会在组织自托管 Windows（`self-hosted` / `Windows` / `X64`）上发布 npm 包。同一版本已存在则跳过。

# 语言

代码注释、文档（`docs/`、`README`、`AGENT.md`、workflow 说明等）、用户可见的说明文案，一律用中文。标识符（变量名、函数名、类型名、文件名）继续用英文。
