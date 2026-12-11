import {readFileSync, writeFileSync} from 'node:fs';
// CV citations and order come only from the author's Word document.
// The homepage's publication data and chronological filters are independent.
const source = JSON.parse(readFileSync(new URL('../cv-source.json',import.meta.url),'utf8'));
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const profile = JSON.parse(readFileSync(new URL('../profile.json',import.meta.url),'utf8'));
const rich = (text,runs) => {
 if (!runs) return esc(text);
 if(runs.map(r=>r.text).join('') !== text) throw new Error('CV run text differs from source');
 return runs.map(r=>{let h=esc(r.text);if(r.italic)h='<em>'+h+'</em>';if(r.bold)h='<strong>'+h+'</strong>';return h;}).join('');
};
const english = {
 education: ['2021.09~2026.06, Zhejiang University, School of Economics, direct-entry Ph.D. program in International Trade', 'Advisor: Shuzhong Ma (Chang Jiang Distinguished Professor, Ministry of Education)', '2017.09~2021.06, Sichuan University, School of Economics, undergraduate program in International Economics and Trade (bilingual program)'],
 employment: ['2026.09~present, Lecturer, School of International Business, Shanghai University of International Business and Economics', 'Courses: Cross-border E-commerce; Cross-border E-commerce Rules and Governance'],
 grants: ['“The Impact of Digital Trade Barriers on the High-quality Development of China’s Foreign Trade and Policy Responses,” Major Project of the National Social Science Fund of China (23&ZD084), RMB 800,000, 2024.01~2028.12, participant.', '“China’s Role in Reforming Global Economic Governance in the Digital Economy,” Major Project of the National Social Science Fund of China (20ZDA103), RMB 800,000, 2020.04~2022.04, participant.', '“Cross-border E-commerce and China’s Development as a Leading Digital Trade Nation,” General Program of the National Natural Science Foundation of China (71973120), RMB 480,000, 2020.01~2023.12, participant.'],
 conferences: ['Third Digital Trade Forum of the National University International Trade Discipline Collaboration Group, Zhejiang University, session presentation, June 2025.', 'Second Digital Trade Forum of the National University International Trade Discipline Collaboration Group, Nankai University, session presentation, June 2024.'],
 service: ['Referee for Economic Perspectives, Modernization of Management, International Review of Economics & Finance, and other journals.'],
 awards: ['Outstanding Graduate of Zhejiang Province, Zhejiang University Class of 2026, Zhejiang Provincial Department of Education, May 2026.', 'Graduate Scholarship, Graduate School of Zhejiang University, March 2026.', '2025 National Scholarship for Doctoral Students, Ministry of Education of China, November 2025.', '2024 National Scholarship for Doctoral Students, Ministry of Education of China, November 2024.', 'National Scholarship for Undergraduate Students, academic year 2019~2020, Ministry of Education of China, November 2020.', 'National Scholarship for Undergraduate Students, academic year 2018~2019, Ministry of Education of China, October 2019.', 'National Scholarship for Undergraduate Students, academic year 2017~2018, Ministry of Education of China, October 2018.'],
 other: ['Intermediate Digital Trade (New 21st Century Graduate Textbook Series). Beijing: Renmin University of China Press, July 2025. 718,000 Chinese characters. Chapter contributor.', 'Digital Trade. Beijing: Renmin University of China Press, first edition, February 2024. 536,000 Chinese characters. Chapter contributor.', 'Digital Trade. Beijing: Higher Education Press, first edition, June 2022. 540,000 Chinese characters. Chapter contributor.', 'Drafting group member for Basic Concepts and Key Initiatives of Digital Trade (T/CCPITCSC 177-2025), Specification for the Construction and Operation of Open Digital Trade Industry–Education Practice Centers (T/CCPITCSC 167-2025), and Operating Models and Management Specifications for Digital Trade Industry–Education Communities (T/CCPITCSC 176-2025).'],
 skills: ['IELTS 6.5', 'Stata, Python, MATLAB, ArcGIS, Codex, LaTeX, Office']
};
for (const lang of ['zh','en']) {
 const t=(zh,en)=>lang==='zh'?zh:en;
 const sectionHTML=source.sections.map(s=>{
   const isPaper=['publications','working'].includes(s.id);
   const items=lang==='en' && english[s.id] ? english[s.id] : s.items;
   const body=items.map((item,i)=>isPaper ? `<li data-source-index="${i+1}"><span class="citation-text">${rich(item,s.runs?.[i])}</span></li>` : `<li>${rich(item,items===s.items?s.runs?.[i]:null)}</li>`).join('\n');
   const heading=s.id==='publications'?`<h2>${t('学术成果','Research output')}</h2><p class="note">${t('*为通讯作者','* Corresponding author. Citations retain the original wording and order.')}</p><h3>${esc(t(s.title,s.titleEn))}</h3>`:`<h2>${esc(t(s.title,s.titleEn))}</h2>`;
   return `<section id="${s.id}">${heading}<${isPaper?'ol':'ul'} class="${isPaper?'citations':'cv-items'}">${body}</${isPaper?'ol':'ul'}></section>`;
 }).join('\n');
 const html=`<!DOCTYPE html>
<html lang="${lang==='zh'?'zh-CN':'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t('张道涵 · 学术简历','Daohan Zhang · Curriculum Vitae')}</title><meta name="description" content="${t('张道涵学术简历，2026年12月。','Academic CV of Daohan Zhang, December 2026.')}"><link rel="icon" href="assets/favicon.svg"><link rel="stylesheet" href="cv.css"><link rel="stylesheet" href="typography.css"><script src="cv.js" defer></script></head>
<body class="cv-page"><nav class="cv-toolbar"><a href="index.html">${t('返回主页','Back to homepage')}</a><a href="${lang==='zh'?'cv-en.html':'cv.html'}">${t('English','中文')}</a><button id="print-cv">${t('打印简历 / 保存 PDF','Print / Save as PDF')}</button></nav><main><header><p class="kicker">CURRICULUM VITAE</p><h1>${t('张道涵 <span>Daohan Zhang</span>','Daohan Zhang <span>张道涵</span>')}</h1><p>${t('上海对外经贸大学 · 国际经贸学院 · 讲师','Lecturer, School of International Business<br>Shanghai University of International Business and Economics')}</p><p><a href="mailto:zhangdaohan@suibe.edu.cn">zhangdaohan@suibe.edu.cn</a></p><p class="orcid"><a href="https://orcid.org/0009-0000-8273-9535" target="_blank" rel="noopener noreferrer">ORCID: 0009-0000-8273-9535</a></p><p class="address">${t('上海市松江区文翔路1900号上海对外经贸大学博识楼','Boshi Building, 1900 Wenxiang Road, Songjiang District, Shanghai, China')}</p><p class="updated">${t('更新于 2026年12月','Updated December 2026')}</p></header>
<section id="biography"><h2>${t('个人简介','Biography')}</h2>${profile.biography.map(p=>`<p>${esc(p[lang])}</p>`).join('')}</section>
${sectionHTML}
<footer>Daohan Zhang · zhangdaohan@suibe.edu.cn · ${t('2026年12月','December 2026')}</footer></main></body></html>`;
 writeFileSync(new URL(lang==='zh'?'../cv.html':'../cv-en.html',import.meta.url),html);
}
console.log('Generated both CV pages from the Word citation order.');
