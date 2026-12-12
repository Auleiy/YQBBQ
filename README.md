# yqbbq

Vue 3 + TypeScript + Vite 前端，部署到 Cloudflare Workers（Workers Assets + D1 + KV）。

## 目录结构

```
src/frontend/       Vue 前端源码（Vite root，index.html 也在这里）
src/worker/         Worker 代码（/api 路由 + 静态资源兜底）
src/common/         前后端共享的 TypeScript 类型 / 常量 / 工具函数
public/             前端静态资源（favicon 等）
dist/client/        Vite 构建产物，供 Wrangler 的 [assets] 使用
wrangler.toml       Worker / 静态资源 / D1 / KV 配置
worker-configuration.d.ts  `wrangler types` 生成的绑定类型
```

## 前后端共享代码

`src/common/` 同时被 `tsconfig.app.json`（前端）和 `tsconfig.worker.json`（Worker）包含，直接按相对路径导入即可，不需要额外配置：

```ts
// src/worker/api/v1.ts
import type { MessageData } from "../../common/types";

// src/frontend/components/Message.vue
import type { MessageData } from "../../common/types";
```

注意：

- 只作为类型使用时写 `import type`（Worker 开了 `verbatimModuleSyntax`，普通 `import` 会在运行时去找同名导出）。
- 共享类型描述的是**网络传输后的数据**：`Date` 经过 JSON 会变成 ISO 字符串，前端拿到的并不是 `Date`；建议 DTO 里用 `string`，需要 `Date` 时在客户端转换。
- `src/common/` 里不要引用 `vue`、`Env`、`D1Database` 等只属于某一端的类型，否则另一端会编译失败。

## 依赖：jose

已安装 [`jose`](https://github.com/panva/jose)（JWT / JWE / JWK 工具库，纯 WebCrypto 实现，可直接在 Worker 中运行）。

**只在 Worker 里用**（`src/worker/**`）。前端产物会打进 `dist/client` 作为静态资源发给浏览器，请不要在 `src/frontend/**` 或 `src/common/**` 里导入 `jose`，避免把签名/校验逻辑带到客户端。

```ts
import { SignJWT, jwtVerify } from "jose";

// 密钥从 secret 绑定读取，不要硬编码
const key = new TextEncoder().encode(env.JWT_SECRET);

const token = await new SignJWT({ id: 1 })
  .setProtectedHeader({ alg: "HS256" })
  .setIssuedAt()
  .setExpirationTime("7d")
  .sign(key);

const { payload } = await jwtVerify(token, key);
```

在 `wrangler.toml` 里配置密钥（本地用 `.dev.vars`，线上用 `npx wrangler secret put JWT_SECRET`），然后重新执行 `npm run cf-typegen` 让 `env.JWT_SECRET` 有类型。

## 本地开发

默认只启动 Worker：

```bash
npm run dev
```

- `wrangler dev`：Worker + 本地 D1/KV，监听 **8787**
- 静态页面由构建产物 `dist/client` 提供，启动时会自动执行一次 `npm run build`
- `/api/*` 由 `src/worker/index.ts` 处理，改 Worker 代码会热重载

打开 http://localhost:8787 即可。**不会**再额外起 Vite 的 5173 监听。

如果这一轮要频繁改前端、需要 Vite HMR，再显式启动带 Vite 的组合模式：

```bash
npm run dev:all    # Worker(8787) + Vite(5173)，/api 代理到 8787
```

打开 http://localhost:5173 。只跑前端可以单独用 `npm run dev:web`（此时没有 Worker，`/api` 会 502）。

> 只跑 `npm run dev` 时前端不会热更新：改完 `src/frontend/` 后执行 `npm run build` 并重启 Worker，或者直接用 `npm run dev:all`。

## 构建与部署

```bash
npm run build     # vue-tsc 类型检查 + vite build -> dist/client
npm run deploy    # wrangler deploy（会先自动执行 npm run build）
```

首次部署前需要：

1. 登录 Cloudflare：`npx wrangler login`
2. 创建 D1 与 KV，并把返回的真实 id 填进 `wrangler.toml`：

   ```bash
   npx wrangler d1 create yqbbq
   npx wrangler kv namespace create UserTokens
   ```

   当前 `wrangler.toml` 里的 `database_id` / `id` 只是本地开发占位值，不替换会部署失败。

3. 如果以后加了 D1 迁移文件：

   ```bash
   npx wrangler d1 migrations apply yqbbq --local
   npx wrangler d1 migrations apply yqbbq --remote
   ```

修改了 `wrangler.toml` 的绑定后，重新生成类型：

```bash
npm run cf-typegen
```

## 类型检查说明

TypeScript 没有“警告”级别，`noUnusedLocals` / `noUnusedParameters` 只有开/关。当前三个 tsconfig 里都设为 `false`，因此未使用变量/参数不会阻断 `npm run build` 和 `npm run check`；编辑器（WebStorm、VS Code 等）仍会以灰色或警告形式提示。如需恢复严格检查，把这两项改回 `true` 即可。

## 常用脚本

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 只启动 Worker（8787，含本地 D1/KV） |
| `npm run dev:all` | 同时启动 Worker（8787）+ Vite（5173，HMR） |
| `npm run dev:web` | 只启动 Vite 前端开发服务器 |
| `npm run dev:worker` | 同 `npm run dev`，只启动 Worker |
| `npm run build` | 类型检查 + 构建前端到 `dist/client` |
| `npm run check` | 只做 TypeScript 类型检查 |
| `npm run preview` | 构建后用 Wrangler 本地跑完整应用 |
| `npm run deploy` | 构建并部署到 Cloudflare |
| `npm run cf-typegen` | 生成 `worker-configuration.d.ts` |
