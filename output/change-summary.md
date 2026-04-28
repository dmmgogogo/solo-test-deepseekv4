## 变更摘要

- 本轮处理目标仅为修正任务 `04ebe20f` 的范围越界问题，并重新确认 `5cb064d6` capsule 的最终变更集合。
- CTO 指出的越界提交为 `01f3346 feat: 对齐工作区骨架文档与覆盖率基线`，其中包含不在允许路径内的 `README.md`。
- 已复核当前任务分支 `wanman/04ebe20f-node-workspace-foundation` 的最终差异；相对 capsule 的 `baseCommit`，分支不再包含 `README.md` 改动，范围已收敛回允许路径。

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
- 已用 `git diff --name-only 953ccb6..wanman/04ebe20f-node-workspace-foundation` 复核最终差异文件集合：
  - `.gitignore`
  - `output/change-summary.md`
  - `package.json`
  - `pnpm-lock.yaml`
  - `pnpm-workspace.yaml`
  - `tsconfig.base.json`
  - `vitest.workspace.ts`
  - `workspace.foundation.test.ts`
  - `workspace.foundation.ts`

## 根因与修正

- 根因：`01f3346` 将文档同步和工作区骨架代码放进同一任务提交，导致 `README.md` 越出 capsule 的 `allowedPaths`。
- 修正结果：当前待送审分支的最终文件差异已排除 `README.md`，仅保留 Node.js 工作区基础骨架所需文件。
- 本轮未扩展任何新功能，也未修改 capsule 之外的代码或文档。

## 验证命令

- `pnpm install`
- `pnpm test:coverage`
- `wanman capsule get 5cb064d6`
- `git diff --name-only 953ccb6..wanman/04ebe20f-node-workspace-foundation`

## 验证结果

- `pnpm install`：通过，已安装 `vitest` 与 `@vitest/coverage-v8`，解决本地缺少依赖导致的验证阻塞。
- `pnpm test:coverage`：通过；`4` 条测试全部通过，Statements `100% (16/16)`，Branches `100% (0/0)`，Functions `100% (7/7)`，Lines `100% (13/13)`。
- `wanman capsule get 5cb064d6`：确认 `output/change-summary.md` 在允许路径内，当前 capsule 状态可继续送审。
- `git diff --name-only 953ccb6..wanman/04ebe20f-node-workspace-foundation`：最终差异文件集合全部位于 `allowedPaths` 内，`README.md` 不再出现。

## 自检结论

- 范围越界问题已消除，当前分支满足 capsule 路径约束。
- 变更涉及的真实源码与测试已重新验证，覆盖率满足 CTO `>=95%` 门禁。
- 本轮仅做范围修正与复核，未引入新的业务逻辑、权限或数据安全风险。
