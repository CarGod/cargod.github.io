#!/bin/sh
set -eu

# 手动运行（先 npm run build）：sh scripts/submit-indexnow.sh
# 默认读取 _site/sitemap.xml 全量 URL，按 IndexNow 协议批量提交；也可传入一个或多个站内绝对 URL，
# 或用 --sitemap https://luffyliu.com/sitemap.xml 读取线上 sitemap、--dry-run 只打印不提交；
# --prev-state/--save-state 只提交有变化的 URL，--full 强制全量。
# 部署后的自动提交由 .github/workflows/pages.yml 的 indexnow 任务完成。

exec node "$(dirname "$0")/submit-indexnow.mjs" "$@"
