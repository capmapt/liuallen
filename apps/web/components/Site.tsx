import Head from 'next/head'
import {useEffect, useState} from 'react'
import catalog from '../content/catalog.json'
import Contact from './Contact'

const domain='https://liuallen.com'
const meeting='https://svtr.ai/book'
const pk='https://pingkangcapital.com/'
const linkedin='https://www.linkedin.com/in/minallenliu/'
const red='https://www.xiaohongshu.com/user/profile/64c0963c0000000014038a36'
const labels={
 home:['Home','首页'],writing:['Essays','文章'],investing:['Investing','投资'],building:['Building','创业'],
 about:['About','关于我'],contact:['Contact','联系'],apps:['Allen’s Lab','个人实验室'],press:['Press kit','媒体资料'],disclosure:['Disclosures','利益披露']
}
type Section=keyof typeof labels
const nav:Section[]=['writing','investing','building','about','contact']
const path=(key:Section,zh:boolean)=>(zh?'/zh':'')+(key==='home'?(zh?'':'/'):'/'+key)
const topics=[
 ['AI infrastructure','AI 基础设施','When the next model gets cheaper, which part of your product will customers still pay for?','下一代模型降价后，客户还愿意为产品的哪一部分付费？'],
 ['Robotics and industrial AI','机器人与工业 AI','Show me the second deployment. How much of the first installation did the team have to do all over again?','我想看第二次部署。第一次进厂调试的工作，有多少还得原样再做一遍？'],
 ['Agents and data','智能体与数据','When an agent makes a mistake, who notices, how soon, and what does it cost to fix?','当智能体出错，谁能发现？要多久？纠正这个错误需要付出多大代价？'],
 ['Energy and compute','能源与算力','How long is the customer committed to buying capacity, and how long are you committed to paying for it?','客户承诺购买多久的算力？你又承诺了多久的电力、设备和场地支出？']
]
const tools=[
 ['hanzi-teacher','Chinese Character Tutor','AI 汉字老师','Hear a character and practice writing it stroke by stroke.','听读音，看笔顺，跟着练习写汉字。'],
 ['focus-flow','Focus Flow','专注计时器','Set a timer and put a break on the other side of a stretch of focused work.','给一段专注的工作时间安排好下一次休息。'],
 ['markdown-notes','Markdown Notes','Markdown 灵感笔记','Jot down a thought and preview the formatted note as you type.','用 Markdown 记下想法，边写边预览。'],
 ['my-daily','My Daily','日程树洞','A journal built around replying to a daily email.','用回复邮件的方式，留下一天的记录。']
]
export default function Site({page,zh}:{page:Section,zh:boolean}){
 const [menu,setMenu]=useState(false)
 const lang=zh?'zh':'en',loc=zh?1:0
 const t=(en:string,cn:string)=>zh?cn:en
 const name=(k:Section)=>labels[k][loc]
 const here=(k:Section)=>path(k,zh)
 const sv='https://svtr.ai/'+lang
 const essays=catalog[lang]
 const title=page==='home'?t('Allen Liu | Founder of SVTR & AI investor','刘敏 Allen Liu｜硅谷科技评论创始人、AI 投资人'):name(page)+' | Allen Liu'
 const tagline=t('I build Silicon Valley Technology Review and invest in AI infrastructure and robotics. I live in Palo Alto and write about the work and the people behind it.','我在帕洛阿尔托创办了硅谷科技评论，关注 AI 基础设施与机器人投资。在这里，我写创业、投资，也写生活。')
 const bio=t('Allen Liu (Min Liu) is the founder and CEO of Silicon Valley Technology Review (SVTR) and a partner at PK Capital. Based in Palo Alto, California, he has worked at Amazon Web Services, Oriza Seed and Ping An Capital.','刘敏（Allen Liu），硅谷科技评论（SVTR）创始人兼 CEO、平康资本（PK Capital）合伙人，常驻美国加州帕洛阿尔托。曾任职于 AWS、元禾原点和平安资本。')
 const descriptions={
 home:tagline,about:bio,press:bio,
 writing:t('Personal essays on AI, investing, building companies and life in Silicon Valley.','关于 AI、投资、创业和硅谷生活的个人文章。'),
 building:t('What I’m building at SVTR, from a venture database to small gatherings for founders.','从创投数据库到创始人聚会，记录我在 SVTR 的产品实践。'),
 investing:t('What I look for in AI infrastructure, robotics and industrial technology at PK Capital.','我在平康资本关注的 AI 基础设施、机器人和工业技术。'),
 contact:t('Write to Allen Liu or schedule a conversation with the SVTR team.','给刘敏发邮件，或预约与 SVTR 团队交流。'),
 apps:t('Small experiments in learning, focus and writing.','我在学习、专注和写作方面的小实验。'),
 disclosure:t('My roles at SVTR and PK Capital and how I handle potential conflicts.','我在 SVTR 和平康资本的角色与利益披露。')}
 const profile={'@context':'https://schema.org','@type':'Person',name:'Allen Liu',alternateName:['刘敏','Min Liu'],url:domain+here('about'),image:domain+'/allen.jpg',sameAs:[linkedin],jobTitle:'Founder & CEO',worksFor:{'@type':'Organization',name:'Silicon Valley Technology Review',url:sv},affiliation:{'@type':'Organization',name:'PK Capital',url:pk}}
 useEffect(()=>{
  try{
   if(page==='home'&&!zh&&localStorage.getItem('allen-lang')==='zh'&&!location.search.includes('lang=en')){
    location.replace('/zh'+location.search+location.hash);return
   }
   if(zh)localStorage.setItem('allen-lang','zh')
  }catch{}
  document.documentElement.lang=zh?'zh-CN':'en'
  if(page==='home'&&['#contact','#who-i-help','#what-i-do','#proof'].includes(location.hash)){
    location.replace(here(location.hash==='#contact'?'contact':location.hash==='#what-i-do'?'building':'about'))
  }
 },[page,zh])
 const swap=()=>{try{localStorage.setItem('allen-lang',zh?'en':'zh')}catch{}}
 const link=(href:string,label:string)=><a className="line" href={href}>{label} <span aria-hidden="true">↗</span></a>
 const book=<a className="button" href={meeting}>{t('Meet the SVTR team','预约 SVTR 团队')} <span>↗</span></a>
 const portrait=<img className="portrait" width="240" height="240" src="/allen.jpg" alt={t('Allen Liu','刘敏 Allen Liu')}/>
 const cards=(list:typeof essays)=><div className="cards">{list.map((x,i)=><a className="card" key={x.path} href={x.path}>
  <div className="visual"><img src={x.cover} width="1921" height="819" loading={i<2?'eager':'lazy'} alt={x.alt}/></div>
  <div className="meta"><span>{x.meta}</span><time dateTime={x.date}>{x.date.replace(/-/g,'.')}</time></div>
  <h3>{x.title}</h3><p>{x.summary}</p></a>)}</div>
 const feature=(topic:string)=>{const a=essays.find(x=>x.path.includes(topic));return a&&<a className="feature" href={a.path}><img src={a.cover} alt={a.alt}/><div><span className="cap">{a.meta}</span><h3>{a.title} ↗</h3></div></a>}
 const section=(title:string,extra?:React.ReactNode)=><div className="section"><h2>{title}</h2>{extra}</div>
 const row=(heading:string,body:React.ReactNode,action?:React.ReactNode)=><div key={heading} className="row"><h3>{heading}</h3><div><p>{body}</p>{action}</div></div>
 const currently=<section>{section(t('On my mind','最近在想'))}
  {row(t('The next hire','下一位同事'),t('If a research assistant can read two hundred company filings overnight, what do I want the person at the next desk to do in the morning?','如果 AI 一晚上能读完两百份公司资料，我希望第二天坐在旁边的同事做什么？'),link(here('building'),t('Inside SVTR','走进 SVTR')))}
  {row(t('The next price cut','下一次降价'),t('I’m looking at who keeps the savings when the cost of running an AI model drops.','模型推理成本降下来以后，究竟是谁留下了省下来的钱？'),link(here('investing'),t('My investment questions','我的投资判断')))}</section>
 return <div className="paper"><Head>
 <title>{title}</title><meta name="description" content={descriptions[page]}/><link rel="icon" href="/favicon.svg"/>
 <link rel="canonical" href={domain+here(page)}/><link rel="alternate" hrefLang="en" href={domain+path(page,false)}/><link rel="alternate" hrefLang="zh-CN" href={domain+path(page,true)}/><link rel="alternate" hrefLang="x-default" href={domain+path(page,false)}/>
 <link rel="alternate" type="application/rss+xml" title="Allen Liu" href={zh?'/zh.xml':'/rss.xml'}/>
 <meta property="og:title" content={title}/><meta property="og:description" content={descriptions[page]}/><meta property="og:url" content={domain+here(page)}/><meta property="og:type" content="website"/><meta property="og:image" content={domain+essays[0].cover}/><meta name="twitter:card" content="summary_large_image"/>
 {(page==='home'||page==='about')&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profile)}}/>}
 </Head>
 <nav aria-label={t('Main','主导航')} className="mast frame">
 <a className="brand" href={here('home')}>Allen Liu<span>.</span></a>
 <div id="main-links" className={'links'+(menu?' show':'')}>{nav.map(k=><a key={k} href={here(k)} aria-current={page===k?'page':undefined}>{name(k)}</a>)}</div>
 <a className="switch" onClick={swap} href={path(page,!zh)} lang={zh?'en':'zh'}>{t('中文','English')}</a>
 <button className="toggle" aria-expanded={menu} aria-controls="main-links" onClick={()=>setMenu(!menu)}>{menu?t('Close','关闭'):t('Menu','菜单')} {menu?'−':'☰'}</button>
 </nav>
 <main className={'frame '+(page==='home'?'home':'inner')}>
 {page==='home'?<>
 <section className="hero">
 <div className="identity"><div className="cap place">{t('Palo Alto, California','美国 · 加州帕洛阿尔托')}</div>
 <h1>{t('Allen Liu','刘敏')}<span>{zh?' Allen Liu':'.'}</span></h1>
 <div className="role"><span>{!zh&&'Founder & CEO, '}<a href={sv}>SVTR</a>{zh&&' 创始人兼 CEO'}</span><span>{!zh&&'Partner, '}<a href={pk}>PK Capital</a>{zh&&' 合伙人'}</span></div></div>
 <div className="photo">{portrait}</div>
 <div className="intro"><p>{t('I invest in AI infrastructure and robotics. At Silicon Valley Technology Review, my team and I track startups and bring founders and investors together.','我投资 AI 基础设施和机器人，也和硅谷科技评论的同事一起追踪创业公司，帮创业者和投资人找到彼此。')}</p>
 <p className="past">{t('Previously at AWS, Oriza Seed and Ping An Capital.','曾任职于 AWS、元禾原点和平安资本。')}</p>
 <div className="actions">{link(here('about'),t('More about me','关于我'))}{link(sv,t('Explore SVTR','了解 SVTR'))}{link(meeting,t('Meet the SVTR team','预约 SVTR 团队'))}</div></div>
 </section>
 <section id="writing">{section(t('Selected essays','精选文章'),link(here('writing'),t('All essays','全部文章')))}{cards(essays.slice(0,4))}</section>
 {currently}
 </>:<>
 <header className="lead"><div className="cap">Allen Liu　/　{zh?labels[page][0]:'Palo Alto'}</div><h1>{name(page)}</h1></header>
 {page==='writing'&&<><div className="section"><p>{descriptions.writing}</p>{link(zh?'/zh.xml':'/rss.xml','RSS')}</div>{cards(essays)}</>}
 {page==='about'&&<>
 <div className="bio">{portrait}<div><h2>{t('Allen Liu (Min Liu)','刘敏 Allen Liu')}</h2><p>{t('I live in Palo Alto. I’ve spent more than a decade working with technology companies, first as an investor, then alongside founders at AWS, and now as a founder myself.','我住在帕洛阿尔托。过去十多年，我做过风险投资和私募股权投资，在 AWS 和初创公司一起工作，现在也自己创业。')}</p></div></div>
 <div className="prose"><p>{t('One of my favorite parts of investing is going back to a founder a few years after our first conversation. What did we both miss? Which customer changed the direction of the company? I started SVTR in part because I wanted a better way to follow those stories.','做投资时，我喜欢隔几年回去找一位创始人聊聊。当初我们都看漏了什么？哪位客户改变了公司的方向？我创办 SVTR，部分原因就是想把这些故事长久地跟下去。')}</p>
 <p>{t('I’m also a dad. Some of my favorite questions start at home, including what my son and I might still be doing together when he’s fifty-four.','我也是一名父亲。有些问题留给家里人最合适。比如，等儿子五十四岁的时候，我和他还会一起做些什么？')}</p></div>
 {section(t('Work','工作经历'),link(here('press'),name('press')))}
 {row('SVTR',t('Founder and CEO. I lead strategy, product and capital partnerships at Silicon Valley Technology Review.','硅谷科技评论创始人兼 CEO，负责战略、产品与资本合作。'),link(sv+'/about',t('Meet the team','团队介绍')))}
 {row('PK Capital',t('Partner. My interests include AI infrastructure, robotics and industrial applications.','平康资本合伙人，关注 AI 基础设施、机器人与工业应用。'),link(here('investing'),name('investing')))}
 {row(t('Previously','此前'),t('At Amazon Web Services I worked with startups and venture firms. My earlier investment experience includes Oriza Seed and Ping An Capital.','在亚马逊云科技（AWS）服务创业公司和投资机构。此前曾任职于元禾原点、平安资本，参与科技投资。'))}
 {feature('last-generation')}
 </>}
 {page==='investing'&&<>
 <p className="stand">{t('If the next model gets ten times better, will your customers need you more?','如果下一代模型能力提升十倍，客户还会更需要你吗？')}</p>
 <p>{t('As a partner at PK Capital, I look for companies whose customers have a good reason to keep paying as the technology underneath them changes. My first questions depend on what the team is building.','作为平康资本合伙人，我关注的是底层技术不断变化时，客户还有什么理由继续付费。见不同方向的团队，我会从这些问题聊起。')}</p>
 {topics.map(a=>row(a[loc],a[2+loc]))}
 {feature('investing-in')}
 {row(t('For founders','给创业者'),t('Tell me about one paying customer, what changed after deployment, and what would have to go right for the next ten. If you’re pre-revenue, show me what users do with the prototype.','欢迎聊聊一位付费客户，产品上线前后有什么变化，接下来怎样服务十位客户。还没有收入也没关系，可以给我看看用户怎么使用原型。'),link(pk,t('Contact PK Capital','联系平康资本')))}
 <p className="quiet">{t('PK Capital makes investment decisions independently of SVTR’s research, ratings and events.','平康资本独立做出投资决策，与 SVTR 的研究、评级及活动分开。')}</p></>}
 {page==='building'&&<>
 <p className="stand">{t('At SVTR we follow AI companies from the first public clues to the conversations that explain them.','在 SVTR，我们从公开线索出发，沿着数据找到公司，也找到愿意讲清来龙去脉的人。')}</p>
 <p>{t('I founded Silicon Valley Technology Review in Palo Alto. Our team in Silicon Valley, Los Angeles, Shanghai and Shenzhen works across English and Chinese.','我在帕洛阿尔托创办了硅谷科技评论。团队分布在硅谷、洛杉矶、上海和深圳，用中英文做研究。')}</p>
 {row(t('Venture database','创投库'),t('Our database tracks more than 10,000 AI companies. We connect company profiles to founders, investors and funding announcements, with a source for each confirmed round.','我们的数据库已覆盖一万多家 AI 公司，把公司、创始人、投资机构和融资事件关联起来。每一笔已确认融资都可以回溯来源。'),link(sv+'/orgs?type=startup',t('Explore the database','查看创投库')))}
 {row(t('Research','创投评'),t('Our agents help sort through announcements. Our team verifies the evidence and publishes weekly notes and longer investment research.','AI 协助整理信息，团队核验关键证据，撰写创投周报、公司分析和投资研究。'),link(sv+'/articles',t('Read SVTR research','阅读研究')))}
 {row(t('Gatherings','创投会'),t('I like a small table where a founder can ask a very specific question and meet someone who’s worked through it.','我喜欢围着小桌聊具体的问题，尤其是能让创业者碰上一个亲自解决过这个问题的人。'),link(sv+'/events',t('Find an event','近期活动')))}
 {row(t('Founder programs','创投营'),t('We organize company visits and working sessions for founders testing products in the U.S. and looking for their first local partners.','通过企业参访和工作坊，帮助创业者在美国验证产品、认识第一批本地伙伴。'),link(sv+'/programs',t('Explore programs','了解创投营')))}
 <div className="actions">{book}{link(here('apps'),name('apps'))}</div>{feature('how-many-people')}</>}
 {page==='apps'&&<><p className="stand">{t('I build small things to see how they work. A few experiments in learning, writing and making time to focus.','我喜欢亲手做点小东西，看看技术究竟能帮上什么忙。这里是几个关于学习、写作和专注的实验。')}</p>
 {tools.map(a=><div id={a[0]} key={a[0]}>{row(a[loc+1],a[loc+3],link('/apps/'+a[0]+'/index.html',t('Open tool · Chinese','打开应用')))}</div>)}</>}
 {page==='press'&&<><div className="bio">{portrait}<div><h2>{t('Short bio','个人简介')}</h2><p>{bio}</p></div></div>
 <div className="actions">{link('/allen.jpg',t('Headshot · JPG, 240 × 240','头像 · JPG，240 × 240'))}{link(linkedin,'LinkedIn')}</div>
 {row(t('For event hosts','供活动主持人使用'),t('Allen founded SVTR in Palo Alto to make it easier to track AI startups across markets. His team combines a venture database, original reporting and small gatherings with founders. He writes about the economics of AI infrastructure, running a small team with AI agents, and the practicalities of building across the U.S. and Asia.','刘敏在帕洛阿尔托创办硅谷科技评论，和团队一起建设 AI 创投数据库、撰写原创研究，组织创业者与投资人交流。他的文章关注 AI 基础设施的商业模式、小团队如何使用 AI 智能体，以及跨市场创业中的实际问题。'))}
 {row(t('Interviews and talks','采访与演讲'),t('Please include the audience, format, date and a question you’d like to explore.','请附上受众、形式、日期和你最想讨论的一个问题。'),link(here('contact'),name('contact')))}</>}
 {page==='disclosure'&&<div className="prose"><p>{t('I lead SVTR and am a partner at PK Capital. PK Capital makes investment decisions independently of SVTR’s editorial work, ratings, membership and events.','我负责 SVTR 的运营，也是平康资本合伙人。平康资本的投资决策独立于 SVTR 的编辑、评级、会员和活动。')}</p><p>{t('I disclose relevant investments and advisory relationships and recuse myself when appropriate. These essays reflect my personal views. They are for information only and do not constitute investment advice or a commitment to invest.','如有相关投资、顾问关系或其他潜在利益冲突，我会披露并按需回避。本站文章仅代表个人观点，供信息参考，不构成投资建议或投资承诺。')}</p></div>}
 {page==='contact'&&<Contact zh={zh} book={book}/>}
 </>}
 </main>
 <footer className="frame foot"><div><b>© 2026 Allen Liu</b> · Palo Alto</div><div>
 <a href={here('apps')}>{name('apps')}</a><a href={here('press')}>{name('press')}</a><a href={here('disclosure')}>{name('disclosure')}</a><a href={linkedin}>LinkedIn</a>{zh&&<a href={red}>小红书</a>}<a href={zh?'/zh.xml':'/rss.xml'}>RSS</a></div></footer></div>
}
