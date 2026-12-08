# 搜索引擎收录与提交

站点的公开发现入口：

- Sitemap：`https://luffyliu.com/sitemap.xml`
- RSS：`https://luffyliu.com/index.xml`
- Robots：`https://luffyliu.com/robots.txt`
- IndexNow key：`https://luffyliu.com/f12ccf366cb74427b4136826edc61235.txt`

## Google

部署后在 Google Search Console 验证 `luffyliu.com` 域名资源，并提交 `https://luffyliu.com/sitemap.xml`。Google 已停止支持 sitemap ping，普通博客/教程也不应使用只面向特定内容类型的 Indexing API。

## Bing 与 IndexNow

在 Bing Webmaster Tools 验证站点并提交 sitemap。

`main` 每次成功部署 GitHub Pages 后，`.github/workflows/pages.yml` 的 `indexnow` 任务读取本次构建的 `sitemap.xml`（含全部分片），与缓存里上次成功提交时的 `loc → lastmod` 状态对比，只把新增、`lastmod` 变化或已移除的 URL 批量 POST 到 `https://api.indexnow.org/indexnow`；没有变化时不发请求。首次运行（没有缓存）提交全量；手动运行工作流时勾选 `indexnow_full` 可强制全量。该任务在 job 级设置 `continue-on-error`：失败会标红，但不影响发布结果；失败时不更新状态，下次部署自动重试。

需要手动补交时，先 `npm run build`，再运行：

```sh
sh scripts/submit-indexnow.sh                 # 读取 _site/sitemap.xml 全量提交
sh scripts/submit-indexnow.sh --dry-run       # 只统计，不提交、不写状态
sh scripts/submit-indexnow.sh --prev-state s.json --save-state s.json  # 只提交与 s.json 相比有变化的 URL
sh scripts/submit-indexnow.sh --sitemap https://luffyliu.com/sitemap.xml
sh scripts/submit-indexnow.sh https://luffyliu.com/blog/  # 只提交指定站内 URL
```

提交前应先确认新版本和根目录 key 文件已经在线；脚本拒绝提交站外 URL。

## AI 搜索与训练爬虫

`robots.txt` 对搜索引擎（Googlebot、Bingbot、Baiduspider 等）、AI 搜索与用户触发抓取（OAI-SearchBot、ChatGPT-User、Claude-SearchBot、Claude-User、PerplexityBot、Perplexity-User）以及 AI 训练爬虫（GPTBot、ClaudeBot、Google-Extended、Applebot-Extended、CCBot）逐一显式放行。站点经 Cloudflare 代理时，还需在 Cloudflare 的 AI 爬虫设置里确认没有拦截这些爬虫。

## 百度

在百度搜索资源平台验证站点。根 `sitemap.xml` 是 sitemap index；若百度提交界面要求直接 URL 集，应从根 index 中选择对应的 `sitemaps/sitemap-zh-cn-*.xml` 分片逐一提交。使用快速收录/普通收录 API 时，只从本地环境或 CI Secret 注入 token：

```sh
BAIDU_SITE_TOKEN='从百度搜索资源平台获取' sh scripts/submit-baidu.sh
```

不要把 token 写入脚本、文档、URL 清单或 Git 历史。

## 豆包与其他抓取系统

本站保持公开抓取、语义化 HTML、sitemap 和 RSS。当前没有在项目中配置或虚构“豆包站长提交 API”；若未来出现经过验证的官方入口，再单独接入。
