## 变更摘要

- 任务 `04ebe20f` 当前分支为 `wanman/04ebe20f-node-workspace-foundation`，已完成 Node.js 工作区基础骨架实现。
- 已验证改动包含根目录包管理与工作区配置、Vitest 工作区配置、覆盖率基线文件以及基础测试。
- 本轮仅更新 `output/change-summary.md`，用于补齐最终验证、覆盖率和发布记录。

## Capsule 边界

- capsule：`5cb064d6-0453-4018-ba8a-28c83c78465d`
- 允许路径：
  - `.gitignore`
  - `package.json`
  - `pnpm-lock.yaml`
  - `pnpm-workspace.yaml`
  - `tsconfig.base.json`
  - `vitest.workspace.ts`
  - `workspace.foundation.ts`
  - `workspace.foundation.test.ts`
  - `output/change-summary.md`
- 当前分支改动已复核，未越出 capsule 边界。

## 验证命令

- `pnpm test`
- `pnpm test:coverage`
- `wanman capsule get 5cb064d6-0453-4018-ba8a-28c83c78465d`
- `git diff --stat origin/master...HEAD`
- `gh auth status`

## 验证结果

- `pnpm test`：通过，`1` 个测试文件、`4` 条测试全部通过。
- `pnpm test:coverage`：通过；Statements `100% (16/16)`，Branches `100% (0/0)`，Functions `100% (7/7)`，Lines `100% (13/13)`。
- `wanman capsule get ...`：确认当前任务允许路径与分支一致，`output/change-summary.md` 在允许范围内。
- `git diff --stat origin/master...HEAD`：当前分支相对 `origin/master` 共 `9` 个文件变更，均与 Node.js 工作区基础骨架目标一致。
- `gh auth status`：失败；当前 `github.com` 账号 `dmmgogogo` 的 token 无效，不能使用 GitHub CLI 创建 PR。

## 自检结论

- 已覆盖当前变更涉及的真实源码文件，覆盖率满足 CTO `>=95%` 门禁。
- 当前任务改动主要为工程基础设施与测试配置，未引入额外业务逻辑风险。
- 未发现空值处理、越权、注入或敏感信息泄露风险。

## 发布执行

- 下一步执行顺序：提交本摘要更新、推送 `wanman/04ebe20f-node-workspace-foundation`、创建 PR、通知 `cto`。
- 由于 `gh` 鉴权失效，PR 创建改用已连接的 GitHub 能力，不依赖本地 `gh pr create`。
