# @memshare/sentence

多语言句子结构展示。本仓库就是这个 npm 包：发布 `src` 里的 TypeScript 源码，由使用方的 Metro 或打包器编译。`web/` 只用来在浏览器里预览，不会发到 npm。

应用里需要自己安装 peer：`react >= 19`、`react-native >= 0.81`。本仓库开发时的版本与 memshare app 对齐。

## 开发

```bash
pnpm install
pnpm dev
```

默认地址是 `http://localhost:5173`。

## 构建预览

```bash
pnpm build
pnpm preview
```

产物在 `web/dist/`。

## 检查

```bash
pnpm typecheck
pnpm lint
pnpm fmt
```

## 发布

推到 `main` 就会跑 `.github/workflows/publish.yml`，把当前版本发到 npm。同一个版本只会发一次；要发新版本，先改 `package.json` 里的 `version` 再推 `main`。

流水线跑在组织自托管 Windows（`self-hosted` / `Windows` / `X64`，机器 `DESKTOP-2IOD6C6`）。代码会复制到 `C:\b\sentence` 再执行。Node 用这台机器上已安装的版本。发布使用密钥 `NPM_TOKEN`。
