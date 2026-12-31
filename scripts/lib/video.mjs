import { faqPageLd, ldScript } from './product-faq.mjs';
import { PERSON_LD, VIDEO_ID, SITE_URL, personRef } from './entity.mjs';
import { iconArrowRight, iconArrowLeft, iconArrowUpRight, iconArrowDown } from './icons.mjs';
export const videoVersion='0.5.1';
export const videoZipSize='10.3 MiB';
export const videoZipSha256='8bdfcdc5d6862cfce1d09b3e9c0a28f69c0d9dc6165b58f761478d043530b793';
export const videoRepo='https://github.com/CarGod/luffy-video-download-helper';
export const videoDownload=`${videoRepo}/releases/download/v${videoVersion}/Luffy-Video-Download-Helper-${videoVersion}.zip`;
export const videoPath=locale=>['zh-CN','zh-TW'].includes(locale)?'/luffy-video-download-helper/':'/en/luffy-video-download-helper/';
export const videoAlternates={'zh-CN':'https://luffyliu.com/luffy-video-download-helper/',en:'https://luffyliu.com/en/luffy-video-download-helper/'};
const home={
 'zh-CN':['Luffy 视频下载','在网页里发现、预览和下载视频、音频与字幕，也能让本地 Agent 通过 MCP 调用。开源、无账号，下载压缩包后手动安装。','安装与使用','查看源码'],
 'zh-TW':['Luffy 影片下載','在網頁中發現、預覽與下載影片、音訊與字幕，也能讓本機 Agent 透過 MCP 呼叫。開源、無帳號，下載壓縮檔後手動安裝。','安裝與使用','查看原始碼'],
 en:['Luffy Video Downloader','Discover, preview and download videos, audio and subtitles, or use a local Agent through MCP. Open source, no account; install manually from a ZIP.','Install & use','Source code'],
 ja:['Luffy 動画ダウンローダー','ページの動画・音声・字幕を検出・プレビュー・保存。ローカル Agent から MCP でも利用できます。アカウント不要、ZIP から手動インストール。','インストール方法','ソースコード'],
 ko:['Luffy 동영상 다운로더','웹페이지의 동영상·오디오·자막을 찾고 미리 보고 저장하세요. 로컬 Agent에서 MCP로도 사용할 수 있습니다. 계정 없이 ZIP으로 수동 설치합니다.','설치 및 사용','소스 코드'],
 es:['Luffy Video Downloader','Encuentra, previsualiza y descarga vídeos, audio y subtítulos, también desde un Agent local mediante MCP. Código abierto, sin cuenta; instalación manual desde ZIP.','Instalar y usar','Código fuente']
};
export function videoHomeCard(locale='zh-CN', number = '05'){
 const [name,description,cta,source]=home[locale];const url=videoPath(locale);
 const download = { 'zh-CN': '下载 ZIP', 'zh-TW': '下載 ZIP', en: 'Download ZIP', ja: 'ZIP をダウンロード', ko: 'ZIP 다운로드', es: 'Descargar ZIP' };
 const siteTags=['zh-CN','zh-TW'].includes(locale)?'B 站 / YouTube / X':'Bilibili / YouTube / X';
 const escAttr = (s) => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return `<article class="work-bento-card work-bento-half video-home">
  <div class="work-bento-stage video-bento-stage">
    <img src="/assets/video/videos.png" width="440" height="634" loading="lazy" decoding="async" alt="${escAttr(name)}">
  </div>
  <div class="work-bento-body">
    <div class="work-bento-head">
      <img class="work-bento-icon" src="/assets/video/icon.png" width="44" height="44" alt="">
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">${number}</span> · Chrome / Edge · v${videoVersion} · MCP</span>
        <h3><a class="work-card-primary-hit" href="${url}">${escAttr(name)}</a></h3>
      </div>
    </div>
    <p class="work-bento-summary" title="${escAttr(description)}">${escAttr(description)}</p>
    <div class="work-meta"><span>MP4 / HLS / M4A</span><span>${siteTags}</span><span>Local MCP</span></div>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${url}"><span>${escAttr(cta)}</span>${iconArrowRight()}</a>
      <a class="work-link-secondary" href="${videoDownload}" target="_blank" rel="noreferrer"><span>${download[locale]}</span>${iconArrowDown()}</a>
      <a class="work-link-secondary" href="${videoRepo}" target="_blank" rel="noreferrer"><span>${escAttr(source)}</span>${iconArrowUpRight()}</a>
    </div>
  </div>
 </article>`;
}
export const videoCopy={
 'zh-CN':{
 title:'Luffy 视频下载插件：下载与手动安装教程',description:'Luffy 开源视频下载插件 v0.5.1，支持 Chrome / Edge、B 站 DASH、YouTube、X、音频/字幕多模式下载与本地 MCP。',all:'全部项目',name:'Luffy 视频下载',hero:'网页视频，<br>下载到本机。',lede:'在浏览器里预览视频，单独保存音频和字幕，或交给本地 Agent 处理。无需注册，默认不读取 Cookie。',download:`下载插件 ZIP`,guide:'查看安装教程',source:'GitHub 源码',distribution:`手动安装 · 暂未上架扩展商店 · ${videoZipSize}`,platform:'B 站 DASH、YouTube、X、音频/字幕模式与 MCP 的本机助手目前仅支持 macOS。',shot:'合成视频演示 · 截图为早期版本',
 matrixTitle:'支持哪些内容和下载模式？',columns:['来源或任务','处理方式','保存结果与限制'],rows:[
  ['MP4 / WebM 直链','浏览器下载管理器','按原格式保存文件。'],
  ['HLS 点播','浏览器或本机助手','浏览器逐个任务合并分片，保存为 MP4。没有预设体积上限，实际大小受可用内存限制。'],
  ['B 站 BV/av（含分 P）、YouTube、X','macOS 本机助手调用 yt-dlp 与 FFmpeg','可选视频 <code>video</code>、M4A 音频 <code>audio</code>、SRT 或 VTT 字幕 <code>subtitles</code>、音频加字幕 <code>audio_subtitles</code>。组合模式缺字幕时仍保留音频。'],
  ['本地 Agent','在插件里开启 MCP','列出候选视频，指定下载模式，通过 <code>get_jobs.paths</code> 查看所有已保存文件的路径。'],
  ['隐私','本机处理','在线解析站会收到你提交的链接。Luffy 直接访问媒体来源，默认不读取浏览器 Cookie，只有明确选择登录来源后才读取。']
 ],limits:'不支持 DRM、SAMPLE-AES 和直播。登录状态和地区限制可能影响下载。',
 install:'从压缩包安装',installIntro:'不需要自己编译，零新增扩展权限。按下面四步，将插件加载到浏览器。首次安装约需几分钟。',steps:[
 ['下载并解压',`点击上方「下载插件 ZIP」，核对并解压 <code>Luffy-Video-Download-Helper-${videoVersion}.zip</code>（${videoZipSize}，SHA-256 见 Release 内 <code>SHA256SUMS.txt</code>）。里面有 <code>extension/</code>、<code>native/</code> 和安装说明。不要选择 GitHub 自动生成的 Source code 压缩包，它需要自行构建。`],
 ['打开扩展管理页','在 Chrome 地址栏粘贴 <code>chrome://extensions</code>；Edge 使用 <code>edge://extensions</code>。打开页面上的「开发者模式」。'],
 ['加载 extension 文件夹','点击「加载已解压的扩展程序」，选择解压目录里的 <strong>extension</strong> 文件夹，不是 ZIP，也不是最外层文件夹。把这个目录保留在固定位置，浏览器之后仍会读取它。'],
 ['固定插件，播放视频','在工具栏扩展菜单中固定 Luffy。打开目标网页并播放视频（B 站 BV/av 页会自动显示「当前视频」卡片），再点击 Luffy。没有结果时点击「重新扫描」或刷新原网页。']
 ],tree:'解压后选择这一层',helper:'B 站 / YouTube / X / 音频字幕 / MCP：安装本机助手',helperIntro:'只下载普通直链或浏览器内 HLS 视频时，可跳过这一步。B 站（BV/av 含分 P）DASH 音视频合并、YouTube、X、独立音频/字幕模式与 MCP 需要本机助手；安装器目前支持 macOS，需要 Python 3.10+、Node.js、FFmpeg（含 ffprobe）。',helperSteps:'如果尚未安装依赖，可先用 Homebrew 运行下面的命令。然后在解压后的目录双击 <code>Install-Luffy-Helper.command</code>，等待「安装完成」。也可在终端进入该目录运行 <code>python3 native/install.py</code>。首次安装需要联网。',helperAfter:`安装后刷新扩展；更新至 v${videoVersion} 后如仍提示「未知操作」或版本过旧，请重启浏览器。v${videoVersion} 零新增扩展权限，默认匿名不读浏览器 Cookie。普通浏览器下载遵循浏览器保存设置；本机下载默认保存在 <code>~/Downloads/Luffy/</code>。`,mcp:'让本地 Agent 来下载',mcpSteps:['打开「MCP 服务」Tab，点击「开启服务」。','点击「复制安装说明，发给 Agent」，把完整说明粘贴给你的本地 Agent。','手动配置时，直接查看下方 JSON 框并点击「复制 JSON」。按客户端提示重新连接。','让 Agent 调用 <code>list_videos</code> 查看当前页面候选，通过 <code>download_video</code> 选择 <code>mode</code>（<code>video</code> / <code>audio</code> / <code>subtitles</code> / <code>audio_subtitles</code>）与可选 <code>output_directory</code>，再从 <code>get_jobs.paths</code> 获取全部保存文件路径。'],mcpStatus:'绿色：正常运行 · 灰色：未开启 · 红色：异常。服务默认关闭，开关会记住选择；组合模式若无可用字幕会保留音频并说明原因。',mcpSample:'“用 Luffy 查看当前页面的视频，按音频+字幕模式下载我选中的那个，完成后告诉我全部保存路径。”',faq:'v0.5.1 更新与常见问题',faqs:[['v0.5.1 更新了什么？','新增 B 站（bilibili）BV/av 详情页（含分 P）发现与 DASH 音视频合并下载；UI 与 MCP <code>download_video(mode)</code> 统一支持 <code>video</code>、<code>audio</code>（M4A）、<code>subtitles</code>（SRT/VTT）与 <code>audio_subtitles</code> 四种模式，覆盖 B 站、YouTube 与 X（含 X 的 HLS 与 MP4 卡片）。YouTube 仅请求一条原语言人工/自动字幕并排除 <code>live_chat</code> 与机翻；X 支持 HLS/外挂字幕及推文/原帖同素材 ID 匹配；无字幕友好提示且组合模式保留音频。<code>get_jobs.paths</code> 返回全部输出路径；浏览器 HLS 取消体积上限并优化内存与队列恢复；默认不读 Cookie 且零新增扩展权限。'],['更新时怎么做？','等待正在进行的下载结束，下载新版 ZIP 并解压到原固定目录，重新运行 <code>Install-Luffy-Helper.command</code>，在扩展管理页刷新插件并刷新视频页，再重连 MCP 客户端。如仍提示助手过旧，请重启浏览器。更换路径后需移除旧扩展再加载新目录（设置可能重置）。'],['为什么不能直接从商店安装？','当前采用 GitHub 压缩包分发，尚未提供商店安装入口。这里提供的是手动安装方式，不代表已经收到商店拒绝。'],['所有视频和字幕都能下载吗？','不支持 DRM、SAMPLE-AES 和直播。浏览器 HLS 已取消体积上限（受本机可用内存限制）。B 站、YouTube、X 的音频/字幕模式均依赖本机助手；无可用字幕时会给出原因说明，不自动进行语音转写。源站登录、地区、签名与限流仍可能影响下载。'],['会读取浏览器登录状态吗？','默认不读取 Cookie，v0.5.1 零新增扩展权限。仅在下载设置或本机助手里明确选择 Chrome、Edge 或 Firefox 登录来源（或 MCP 获明确授权传入 <code>cookies</code>）后，yt-dlp 才在本机读取相应浏览器 Cookie。'],['关闭弹窗或 MCP，下载会停止吗？','关闭弹窗不影响下载。关闭 MCP 会停止新的 Agent 调用，已开始的任务继续运行；任务记录保留至浏览器会话结束。']]
 },
 en:{
 title:'Luffy Video Downloader — ZIP & Installation Guide',description:'Open-source Chrome & Edge extension v0.5.1 with Bilibili DASH, YouTube, X, video/audio/subtitle modes and local MCP. Manual ZIP install.',all:'All projects',name:'Luffy Video Downloader',hero:'Keep the video.<br>Keep control.',lede:'Discover, preview and download video, audio and subtitles. Use it from your browser or a local Agent. No account, no default cookie access.',download:`Download ZIP`,guide:'Installation guide',source:'Source on GitHub',distribution:`Manual installation · Not currently listed in an extension store · ${videoZipSize}`,platform:'The native helper for Bilibili DASH, YouTube, X, audio/subtitle modes and MCP currently supports macOS only.',shot:'Synthetic video in an earlier build of the extension',
 matrixTitle:'What can I download?',columns:['Source or task','How it works','What you get'],rows:[
  ['MP4 / WebM links','Browser download manager','Keep the original file format.'],
  ['On-demand HLS','Browser or native helper','Merge segments into MP4 in the browser, one job at a time. No fixed size cap. Available memory limits file size.'],
  ['Bilibili BV/av (including multi-part), YouTube and X','macOS helper with yt-dlp and FFmpeg','Choose <code>video</code>, <code>audio</code> (M4A), <code>subtitles</code> (SRT or VTT) or <code>audio_subtitles</code>. If captions are missing, the combined mode still saves the audio.'],
  ['Local Agent','Enable MCP in the extension','List videos, choose a mode and check <code>get_jobs.paths</code> for all saved files.'],
  ['Privacy','Local processing','An online parser receives the URL you submit. Luffy contacts the media source directly and reads no browser cookies unless you explicitly choose a login source.']
 ],limits:'DRM, SAMPLE-AES and live streams are unsupported. Login and regional restrictions may limit access.',
 install:'Install from a ZIP',installIntro:'No build tools needed and zero new extension permissions. Follow these four steps to load it into your browser.',steps:[
 ['Download and extract',`Use the ZIP button above and extract <code>Luffy-Video-Download-Helper-${videoVersion}.zip</code> (${videoZipSize}; SHA-256 checksums are in <code>SHA256SUMS.txt</code> on the release). It contains <code>extension/</code>, <code>native/</code> and instructions. GitHub’s automatic Source code archives require a separate build.`],
 ['Open extension settings','Paste <code>chrome://extensions</code> into Chrome’s address bar, or <code>edge://extensions</code> in Edge. Enable <strong>Developer mode</strong>.'],
 ['Load the extension folder','Click <strong>Load unpacked</strong> and select the <strong>extension</strong> folder inside the extracted directory, not the ZIP or its outer folder. Keep it in a permanent location: the browser continues to read it.'],
 ['Pin Luffy and play a video','Pin Luffy in the toolbar’s extensions menu. Open the target page and play a video (Bilibili BV/av pages show a single current-video card), then open Luffy. Rescan or reload if empty.']
 ],tree:'Select this folder after extracting',helper:'Bilibili / YouTube / X / Audio & Captions / MCP: add the native helper',helperIntro:'Skip this step for ordinary direct downloads or browser HLS video. Bilibili DASH merging, YouTube, X, standalone audio/subtitle modes and MCP require the native helper; the installer currently supports macOS and needs Python 3.10+, Node.js and FFmpeg (with ffprobe).',helperSteps:'If needed, install prerequisites with Homebrew using the command below. Then double-click <code>Install-Luffy-Helper.command</code> in the extracted directory and wait for completion. Alternatively, run <code>python3 native/install.py</code> from that directory in Terminal. Initial setup requires internet access.',helperAfter:`Reload the extension after installation. Restart the browser if an updated helper still reports an unknown operation or outdated version. v${videoVersion} adds zero new permissions and keeps downloads anonymous by default. Browser downloads follow browser settings; native output goes to <code>~/Downloads/Luffy/</code>.`,mcp:'Let your local Agent download it',mcpSteps:['Open the MCP 服务 tab and enable the service.','Choose 复制安装说明，发给 Agent and send the copied setup instructions to your local Agent.','For manual setup, use the visible JSON box and 复制 JSON. Reconnect as instructed by your client.','Ask your Agent to inspect candidates via <code>list_videos</code>, call <code>download_video</code> with <code>mode</code> (<code>video</code> / <code>audio</code> / <code>subtitles</code> / <code>audio_subtitles</code>) and optional <code>output_directory</code>, then read all saved files from <code>get_jobs.paths</code>.'],mcpStatus:'Green: running · Gray: off · Red: error. The service starts disabled and remembers your choice. Combined mode keeps the audio and explains if captions are unavailable.',mcpSample:'“Use Luffy to list videos on the current page, download the one I choose in audio_subtitles mode, and tell me all saved paths.”',faq:'v0.5.1 Updates & FAQ',faqs:[['What is new in v0.5.1?','Adds Bilibili BV/av detail page discovery (including multi-part videos) with DASH audio/video merging; extends UI and MCP <code>download_video(mode)</code> with <code>video</code>, <code>audio</code> (M4A), <code>subtitles</code> (SRT/VTT), and <code>audio_subtitles</code> across Bilibili, YouTube, and X (including X HLS and MP4 cards). YouTube fetches a single manual or original automatic caption track while excluding <code>live_chat</code> and machine translations; X supports HLS/external captions and asset-ID matching from the post or attributed source; missing captions report clearly and combined mode keeps the audio. <code>get_jobs.paths</code> returns all output files, browser HLS removes the size cap, and v0.5.1 reads no cookies by default with zero new extension permissions.'],['How do updates work?','Let active jobs finish, download the new ZIP, extract to your permanent folder, rerun <code>Install-Luffy-Helper.command</code>, reload the extension and video tab, then reconnect MCP. Restart the browser if the old host stays active. Moving folders requires removing the old extension first.'],['Why no store install button?','The current distribution method is a GitHub ZIP. There is no store installation entry yet; this does not mean a store rejection has been confirmed.'],['What videos and captions are supported?','DRM, SAMPLE-AES and live streams are unsupported. Browser HLS has no configured size cap (bounded by available memory). Bilibili, YouTube and X audio/subtitle modes require the native helper; missing captions report a reason without speech transcription. Login, region, expiring URLs and rate limits may affect downloads.'],['Does it read browser cookies?','Not by default, and v0.5.1 adds zero new permissions. Local yt-dlp reads Chrome, Edge or Firefox cookies only after you explicitly select a login source in settings (or authorize MCP <code>cookies</code>).'],['Will closing the popup or MCP stop a download?','Closing the popup leaves downloads running. Disabling MCP blocks new Agent calls while existing jobs continue. Job records last for the browser session.']]
 }
};
export function videoLd(locale){
 const t=videoCopy[locale];const url=videoAlternates[locale];const lang=locale==='en'?'en':'zh-CN';
 return {'@context':'https://schema.org','@graph':[
  {
   '@type':'WebPage', '@id':url+'#webpage', url, name:t.title, description:t.description, inLanguage:lang,
   mainEntity:{'@id':VIDEO_ID}, author:personRef, breadcrumb:{'@id':url+'#breadcrumb'}
  },
  {
   '@type':'BreadcrumbList', '@id':url+'#breadcrumb', itemListElement:[
    {'@type':'ListItem',position:1,name:t.all,item:SITE_URL+(locale==='en'?'/en/':'/')+'#work'},
    {'@type':'ListItem',position:2,name:t.name,item:url}
   ]
  },
  {'@type':'SoftwareApplication','@id':VIDEO_ID,name:t.name,alternateName:locale==='en'?'Luffy 视频下载':'Luffy Video Downloader',url,description:t.description,inLanguage:lang,image:'https://luffyliu.com/assets/video/videos.png',applicationCategory:'MultimediaApplication',applicationSubCategory:'Browser extension',operatingSystem:'Chrome, Edge; native helper: macOS',browserRequirements:'Requires Google Chrome or Microsoft Edge',softwareVersion:videoVersion,downloadUrl:videoDownload,installUrl:url,isAccessibleForFree:true,license:videoRepo,offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},author:personRef,sameAs:[videoRepo]},
  faqPageLd(t.faqs,url,lang),
  PERSON_LD
 ]};
}
export function renderVideo({locale,head,header,footer}){
 const t=videoCopy[locale];
 return `<!doctype html><html lang="${locale}" data-theme="light"><head>${head}${ldScript(videoLd(locale))}<link rel="stylesheet" href="/assets/css/video.css"></head><body class="video-page">${header}<main id="main" class="video-shell" data-pagefind-body><nav class="video-crumb"><a class="inline-icon-link" href="${locale==='en'?'/en/':'/'}#work">${iconArrowLeft()}<span>${t.all}</span></a><span>/ ${t.name}</span></nav>
<section class="video-hero"><div><p class="video-kicker"><img src="/assets/video/icon.png" width="28" height="28" alt=""> Chrome / Edge <span>v${videoVersion}</span></p><h1>${t.hero}</h1><p class="video-lede">${t.lede}</p><div class="video-actions"><a class="video-primary inline-icon-link" href="${videoDownload}"><span>${t.download}</span>${iconArrowDown()}</a><a class="inline-icon-link" href="#install"><span>${t.guide}</span>${iconArrowDown()}</a></div><p class="video-distribution">${t.distribution}</p><p class="video-platform">${t.platform}</p><a class="video-source inline-icon-link" href="${videoRepo}" target="_blank" rel="noreferrer"><span>${t.source}</span>${iconArrowUpRight()}</a></div><figure class="video-shot"><img src="/assets/video/videos.png" width="440" height="634" alt="${t.shot}" fetchpriority="high"><figcaption>${t.shot}</figcaption></figure></section>
<section id="compare" class="video-compare" aria-labelledby="video-compare-title">
  <h2 id="video-compare-title">${t.matrixTitle}</h2>
  <table aria-labelledby="video-compare-title">
    <thead><tr>${t.columns.map(label=>`<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map(([source,method,result])=>`<tr><th scope="row">${source}</th><td>${method}</td><td>${result}</td></tr>`).join('')}</tbody>
  </table>
  <p class="video-platform">${t.limits}</p>
</section>
<section id="install" class="video-install"><div class="video-section-title"><p class="video-kicker">01 / INSTALL</p><h2>${t.install}</h2><p>${t.installIntro}</p></div><div class="video-steps">${t.steps.map(([h,p],i)=>`<article><span class="video-step-number">0${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></article>`).join('')}</div><div class="video-tree"><p>${t.tree}</p><pre>Luffy-Video-Download-Helper-${videoVersion}/
├── <strong>extension/ — ${locale==='en'?'Load unpacked':'加载已解压的扩展程序'}</strong>
├── native/
├── Install-Luffy-Helper.command
├── docs/
└── README.md</pre></div></section>
<section id="helper" class="video-helper"><p class="video-kicker">02 / LOCAL HELPER</p><h2>${t.helper}</h2><p>${t.helperIntro}</p><p>${t.helperSteps}</p><pre><code>brew install python node ffmpeg</code></pre><p>${t.helperAfter}</p></section>
<section id="mcp" class="video-mcp"><div><p class="video-kicker">03 / AGENT ACCESS</p><h2>${t.mcp}</h2><ol>${t.mcpSteps.map(x=>`<li>${x}</li>`).join('')}</ol><p class="video-platform">${t.mcpStatus}</p><blockquote>${t.mcpSample}</blockquote></div><figure class="video-shot"><img src="/assets/video/mcp.png" width="440" height="762" loading="lazy" decoding="async" alt="MCP · JSON"><figcaption>${locale==='en'?'Illustrative status and example path; Chinese UI.':'状态和路径为演示配置；当前插件界面为中文。'}</figcaption></figure></section>
<section class="video-faq"><p class="video-kicker">04 / FAQ</p><h2>${t.faq}</h2>${t.faqs.map(([h,p])=>`<details><summary>${h}</summary><p>${p}</p></details>`).join('')}</section>
<div class="video-bottom"><a class="video-primary inline-icon-link" href="${videoDownload}"><span>${t.download}</span>${iconArrowDown()}</a><a class="inline-icon-link" href="${videoRepo}/releases/tag/v${videoVersion}" target="_blank" rel="noreferrer"><span>v${videoVersion} · GitHub Release</span>${iconArrowUpRight()}</a></div></main>${footer}</body></html>`;
}
