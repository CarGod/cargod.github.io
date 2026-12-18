import { faqFor, faqPageLd, faqSection } from './product-faq.mjs';
import { councilSeo, councilBreadcrumb } from './council-seo.mjs';
import { council, councilLocales, localizedCouncil, councilPath, format, esc, clientConfig, installPrompt } from './council-i18n.mjs';
import { iconArrowRight, iconArrowUpRight, iconArrowDown } from './icons.mjs';
import { PERSON_LD, personRef } from './entity.mjs';
export { council } from './council-i18n.mjs';
const repo=council.source;
const img=(a,size=88,ui=localizedCouncil('zh-CN').ui)=>`<img src="/assets/council/${a.id}.png" width="${size}" height="${size}" alt="${esc(a.name)} · ${esc(ui.illustration)}" loading="lazy" decoding="async">`;
const homeCopy = {
 'zh-CN':['产品顾问团','把一个产品问题，交给不同的思考方式。18 位产品与 AI 顾问视角，帮你拆解假设、保留分歧，把建议变成可以验证的下一步。','认识顾问团','公开仓库'],
 'zh-TW':['產品顧問團','把一個產品問題，交給不同的思考方式。18 位產品與 AI 顧問視角，幫你拆解假設、保留分歧，把建議變成可以驗證的下一步。','認識顧問團','公開儲存庫'],
 en:['Product Advisory Council','Explore a product decision through 18 product and AI perspectives. Challenge assumptions, preserve disagreement, and turn advice into a testable next step.','Meet the council','Public repository'],
 ja:['プロダクト顧問団','18のプロダクト・AIの視点から、仮説と選択肢を検討。意見の違いを残し、検証できる次の一歩へつなげます。','顧問団を見る','公開リポジトリ'],
 ko:['제품 자문단','18가지 제품·AI 관점으로 가정과 선택지를 검토합니다. 서로 다른 의견을 살리고 검증 가능한 다음 행동으로 연결합니다.','자문단 보기','공개 저장소'],
 es:['Consejo de producto','Explora tus decisiones desde 18 perspectivas de producto e IA. Contrasta supuestos, conserva los desacuerdos y define un siguiente paso que puedas comprobar.','Conoce el consejo','Repositorio público']
};
export function councilHomeCard(locale='zh-CN', number = '04') {
 const [title,desc,cta,source]=homeCopy[locale];
 const {ui,advisors}=localizedCouncil(locale);
 return `<article class="work-bento-card work-bento-half council-home">
  <div class="work-bento-stage council-bento-stage">
    <span class="council-home-portraits">${advisors.map(a=>img(a,56,ui)).join('')}</span>
  </div>
  <div class="work-bento-body">
    <div class="work-bento-head">
      <img class="work-bento-icon" src="/assets/council/council.png" width="44" height="44" alt="">
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">${number}</span> · AI Skill</span>
        <h3><a class="work-card-primary-hit" href="${councilPath(locale)}" hreflang="${locale}">${esc(title)}</a></h3>
      </div>
    </div>
    <p class="work-bento-summary" title="${esc(desc)}">${esc(desc)}</p>
    <div class="work-meta"><span><b class="tnum">${advisors.length}</b> ${esc(ui.perspectives)}</span><span><b class="tnum">${council.methodCount}</b> ${esc(ui.methods)}</span><span>GitHub</span></div>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${councilPath(locale)}" hreflang="${locale}"><span>${esc(cta)}</span>${iconArrowRight()}</a>
      <a class="work-link-secondary" href="${repo}" target="_blank" rel="noreferrer"><span>${esc(source)}</span>${iconArrowUpRight()}</a>
    </div>
  </div>
 </article>`;
}
function councilComparison(t, views) {
 const stats = format(t.compareStats, { views, cards: council.methodCount });
 const rows = ['Scope', 'Options', 'Test'].map(row => `
    <tr>
      <th scope="row">${esc(t[`compare${row}Label`])}</th>
      <td>${esc(t[`compare${row}Prompt`])}</td>
      <td>${esc(t[`compare${row}Council`])}</td>
    </tr>`).join('');
 return `<table id="council-compare">
  <caption>${esc(t.compareTitle)}</caption>
  <thead><tr>
    <th scope="col">${esc(t.compareStage)}</th>
    <th scope="col">${esc(t.comparePrompt)}</th>
    <th scope="col">${esc(t.name)}<small>${esc(stats)}</small></th>
  </tr></thead>
  <tbody>${rows}</tbody>
</table>`;
}

export function renderCouncil({header,footer,locale='zh-CN'}) {
 const {ui:t,advisors}=localizedCouncil(locale);
 const path=councilPath(locale),url=`https://luffyliu.com${path}`;
 const faq=faqFor('council',locale);
 const guide=['zh-CN','zh-TW'].includes(locale)?`${repo}#安装一次即可`:`${repo}/blob/main/README.en.md#manual-installation`;
 return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script>(()=>{try{const s=localStorage.getItem("luffy-theme");document.documentElement.dataset.theme=s==="dark"?"dark":"light";}catch(_){document.documentElement.dataset.theme="light";}})();</script>${councilSeo({title:t.seoTitle,description:t.seoDescription,path,locale,graph:[
 {'@type':'WebPage','@id':url+'#webpage',url,name:t.name,description:t.seoDescription,inLanguage:locale,isPartOf:{'@id':'https://luffyliu.com/#website'},mainEntity:{'@id':'https://luffyliu.com/product-advisory-council/#skill'},image:`https://luffyliu.com/assets/council/social-preview-${locale}.png`},
 {'@type':'SoftwareSourceCode','@id':'https://luffyliu.com/product-advisory-council/#skill',name:'Product Advisory Council',alternateName:t.name,description:t.seoDescription,codeRepository:repo,version:council.version,url:'https://luffyliu.com/product-advisory-council/',author:{...personRef},creator:{...personRef},runtimePlatform:t.runtime,inLanguage:'zh-CN'},
 councilBreadcrumb([[t.home,`${councilLocales[locale].prefix}/`],[t.name,path]]),
 ...(faq?[faqPageLd(faq.items,url,locale)]:[]),
 PERSON_LD
]})}<meta name="theme-color" content="#faf9f6"><link rel="icon" href="/favicon-32x32.png"><link rel="stylesheet" href="/assets/css/site.css?v=20261208-2"><link rel="stylesheet" href="/assets/css/council.css?v=2"><script type="module" src="/assets/js/motion.js"></script></head><body class="council-page"><a class="skip-link" href="#main">${esc(t.skip)}</a>${header}<main id="main" class="council-shell" data-pagefind-body>
<nav class="council-crumb" aria-label="${esc(t.breadcrumb)}"><a href="${councilLocales[locale].prefix}/#work">${esc(t.allWork)}</a><span>/</span><span>${esc(t.name)}</span></nav>
<section class="council-hero"><div><p class="council-kicker"><span></span> PRODUCT ADVISORY COUNCIL <i>VOL. 01</i></p><h1>${esc(t.heroLead)}<br>${esc(t.heroBefore)}<em>${advisors.length}</em>${esc(t.heroAfter)}</h1><p class="council-lede">${esc(t.ledeOne)}<br>${esc(t.ledeTwo)}</p><div class="council-actions"><a class="council-primary" href="#meet"><span>${esc(t.choose)}</span>${iconArrowDown()}</a><a class="inline-icon-link" href="${repo}" target="_blank" rel="noreferrer"><span>${esc(t.github)}</span>${iconArrowUpRight()}</a></div></div><aside class="council-margin"><span class="council-mark" aria-hidden="true">§</span><p>${esc(t.marginOne)}<br>${esc(t.marginTwo)}</p><dl><div><dt>${esc(t.perspectives)}</dt><dd class="tnum">${advisors.length}</dd></div><div><dt>${esc(t.methods)}</dt><dd class="tnum">${council.methodCount}</dd></div><div><dt>${esc(t.package)}</dt><dd class="tnum">01</dd></div></dl></aside></section>
<section id="meet" class="council-meet" aria-labelledby="meet-heading"><div class="council-section-head"><div><span class="council-kicker">01 / MEET YOUR COUNCIL</span><h2 id="meet-heading">${esc(t.meetTitle)}</h2></div><p>${esc(t.meetHint)}</p></div><p class="council-disclosure">${esc(t.disclosure)}</p>
<div class="council-room"><div class="council-wall" aria-label="${esc(t.selectAdvisor)}">${advisors.map((a,i)=>`<a class="advisor" href="#advisor-${a.id}" data-advisor="${a.id}" aria-controls="advisor-${a.id}"><span class="advisor-portrait">${img(a,88,t)}<span class="advisor-index">${String(i+1).padStart(2,'0')}</span></span><strong>${esc(a.name)}</strong><small>${esc(a.name===a.english?a.focus.split(' · ')[0]:a.english)}</small></a>`).join('')}<button type="button" class="council-empty-seat" id="copy-install" title="${esc(t.sendAgent)}: ${esc(t.agentNames)}" hidden><span aria-hidden="true">⧉</span><span class="install-label"><strong>${esc(t.copyInstall)}</strong><small>${esc(t.sendAgent)}</small><small>${esc(t.agentNames)}</small></span></button><noscript><a class="council-empty-seat" href="${guide}"><span>${esc(t.getTeam)}</span>${iconArrowUpRight()}</a></noscript><div class="install-copy-feedback" hidden><p id="install-copy-status" role="status" aria-live="polite"></p><label for="install-command" hidden>${esc(t.manualCopy)}</label><textarea id="install-command" readonly hidden rows="8">${esc(installPrompt(t))}</textarea></div></div>
<div class="council-conversations"><p class="sr-only" id="advisor-status" role="status" aria-live="polite"></p><noscript><p>${esc(t.noScript)}</p></noscript>${advisors.map(a=>`<article class="advisor-panel" id="advisor-${a.id}" aria-labelledby="name-${a.id}" tabindex="-1"><header class="advisor-heading">${img(a,62,t)}<div><p>THE ${esc(a.english.toUpperCase())} PERSPECTIVE</p><h3 id="name-${a.id}">${esc(a.name)}<span>${esc(t.perspective)}</span></h3><small>${esc(a.focus)}</small></div></header><div class="advisor-questions">${a.questions.map((q,i)=>`<details name="questions-${a.id}"${i===0?' open':''}><summary><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(q.question)}</strong><b aria-hidden="true">＋</b></summary><div class="advisor-answer"><p>${esc(q.answer)}</p><a class="method-link inline-icon-link" href="${councilPath(locale,q.method)}"><span>${esc(t.methodLink)} · ${esc(q.method)} ${esc(q.methodTitle)}</span>${iconArrowRight()}</a></div></details>`).join('')}</div><p class="advisor-footnote">${esc(t.exampleNote)}</p></article>`).join('')}</div></div></section>
<section class="council-how" aria-labelledby="how-heading"><div class="council-section-head"><div><span class="council-kicker">02 / FROM PERSPECTIVE TO ACTION</span><h2 id="how-heading">${esc(t.howTitle)}</h2></div><p>${esc(t.howHint)}</p></div><div class="council-steps">${[1,2,3].map(i=>`<article><span>0${i} — ${esc(t[`step${i}Label`])}</span><h3>${esc(t[`step${i}Title`])}</h3><p>${esc(t[`step${i}Body`])}</p></article>`).join('')}</div>
${councilComparison(t, advisors.length)}
</section>
<section class="council-install" id="install" aria-labelledby="install-heading"><div><p class="council-kicker">03 / TAKE IT WITH YOU</p><h2 id="install-heading">${esc(t.installHeading1)}<br>${esc(t.installHeading2)}</h2><p>${esc(t.installDescription1)}<br>${esc(t.installDescription2)}</p><div class="council-actions"><a class="council-primary" href="${repo}/releases/latest" target="_blank" rel="noreferrer"><span>${esc(t.download)}</span>${iconArrowUpRight()}</a><a class="inline-icon-link" href="${guide}" target="_blank" rel="noreferrer"><span>${esc(t.instructions)}</span>${iconArrowUpRight()}</a></div><small>${esc(t.packageNote)}</small></div><div class="council-prompt"><div><span>${esc(t.tryAsking)}</span><button id="copy-prompt" type="button" hidden>${esc(t.copyQuestion)}</button></div><p id="example-prompt">${esc(t.examplePrompt)}</p><p class="prompt-tip">${esc(t.promptTip)}</p><span id="copy-status" role="status" aria-live="polite"></span></div></section>
${faqSection(faq,{className:'council-faq',kicker:'04 / FAQ'})}
<p class="council-colophon">${esc(format(t.colophon,{version:council.version}))}<a class="inline-icon-link" href="${repo}/tree/${council.sourceCommit}" target="_blank" rel="noreferrer"><span>${esc(t.contentVersion)}</span>${iconArrowUpRight()}</a></p></main>${footer}${clientConfig(t)}<script type="module" src="/assets/js/council.js?v=2"></script></body></html>\n`;
}
