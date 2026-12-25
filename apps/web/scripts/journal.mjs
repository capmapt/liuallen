import {readFileSync, writeFileSync} from 'node:fs'
const root='https://liuallen.com'
const read=p=>readFileSync(p,'utf8')
const posts=JSON.parse(read('content/posts.json')).sort((a,b)=>b.date.localeCompare(a.date))
const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pages=['','writing','building','investing','about','apps','contact','press','disclosure']
const page=(p,z)=>(z?'/zh':'')+(p?'/'+p:z?'':'/')
const url=(p,z)=>'/essays/'+p.slug+(z?'':'-en')
const topics={Life:'生活',Building:'创业',Investing:'投资',Ecosystems:'创业生态'}
const pairs=pages.map(p=>[page(p,false),page(p,true)])
const catalog={en:[],zh:[]}
for(const p of posts)pairs.push([url(p,false),url(p,true)])
function markdown(s){
 const inline=t=>xml(t).replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\[\^(\d+)\]/g,'<sup><a href="#r$1">[$1]</a></sup>')
 return s.trim().split(/\n\s*\n/).map(l=>{
  const img=l.match(/^!\[(.*?)\]\((\/essays\/[^)]+)\)$/)
  if(img)return '<img loading="lazy" width="1672" height="941" alt="'+xml(img[1])+'" src="'+xml(img[2])+'">'
  if(l.startsWith('## '))return '<h2>'+inline(l.slice(3))+'</h2>'
  if(l.startsWith('> '))return '<blockquote>'+inline(l.slice(2))+'</blockquote>'
  return '<p>'+inline(l)+'</p>'
 }).join('\n')
}
for(const lang of ['en','zh']){
 const z=lang==='zh',feed=z?'/zh.xml':'/rss.xml',home=page('',z),archive=page('writing',z)
 const items=[]
 for(const [i,p] of posts.entries()){
  const a=p[lang],body=read('content/'+p.slug+'.'+lang+'.md'),path=url(p,z),cover='/essays/'+p.slug+'/00.webp'
  const minutes=Math.ceil(z?body.replace(/[^\u3400-\u9fff]/g,'').length/380:body.split(/\s+/).length/230)
  const meta=(z?topics[p.topic]:p.topic)+' · '+minutes+(z?' 分钟':' min read')
  const next=posts[(i+1)%posts.length]
  catalog[lang].push({path,cover,title:a.title,summary:a.summary,alt:a.alt,meta,date:p.date})
  const title=xml(a.title),description=xml(a.summary)
  const schema={'@context':'https://schema.org','@type':'BlogPosting',headline:a.title,description:a.summary,inLanguage:lang,datePublished:p.date,author:{'@type':'Person',name:'Allen Liu',url:root+home},image:root+cover,url:root+path}
  const html=`<!doctype html><html lang="${z?'zh-CN':'en'}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | Allen Liu</title><meta name="author" content="Allen Liu"><meta name="description" content="${description}">
<link rel="canonical" href="${root+path}"><link rel="alternate" hreflang="en" href="${root+url(p,false)}"><link rel="alternate" hreflang="zh-CN" href="${root+url(p,true)}"><link rel="alternate" hreflang="x-default" href="${root+url(p,false)}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${root+cover}"><meta property="og:type" content="article"><meta property="og:url" content="${root+path}"><meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="application/rss+xml" href="${feed}"><link rel="stylesheet" href="/allen.css"><link rel="icon" href="/favicon.svg">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
<body class="paper"><nav class="mast frame"><a class="brand" href="${home}">Allen Liu<span>.</span></a><a class="back" href="${archive}">${z?'文章':'Essays'}</a><a class="switch" lang="${z?'en':'zh'}" href="${url(p,!z)}">${z?'English':'中文'}</a></nav>
<main class="reader"><header><div class="cap">${meta}</div><h1>${title}</h1><small>Allen Liu　·　<time datetime="${p.date}">${p.date}</time>　·　Palo Alto</small></header>
<img class="wide" width="1921" height="819" src="${cover}" alt="${xml(a.alt)}" fetchpriority="high">
<article>${markdown(body)}</article>
<footer class="refs">${z?'延伸阅读':'Further reading'}<ol>${a.sources}</ol><p>${xml(a.credit)}</p>
<a class="next" href="${url(next,z)}"><span class="cap">${z?'下一篇':'Read next'} ↗</span><h2>${xml(next[lang].title)}</h2></a>
<a href="${archive}">${z?'全部文章':'All essays'}</a>　·　<a href="${home}">${z?'首页':'Home'}</a>　·　<a href="${feed}">RSS</a></footer></main>
<script>try{localStorage.setItem('allen-lang','${lang}')}catch{}</script></body></html>`
  writeFileSync('public'+path+'.html',html)
  items.push(`<item><title>${title}</title><description>${description}</description><link>${root+path}</link><guid>${root+path}</guid><pubDate>${new Date(p.date+'T12:00:00Z').toUTCString()}</pubDate></item>`)
 }
 writeFileSync('public'+feed,`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Allen Liu · ${z?'文章':'Essays'}</title><link>${root+archive}</link><description>Allen Liu · Palo Alto</description><language>${lang}</language>${items.join('')}</channel></rss>`)
}
writeFileSync('content/catalog.json',JSON.stringify(catalog,null,2)+'\n')
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+pairs.flat().map(p=>'<url><loc>'+root+p+'</loc></url>').join('\n')+'</urlset>')
writeFileSync('public/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'/sitemap.xml\n')
