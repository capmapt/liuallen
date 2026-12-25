import {useState,useEffect,useRef,type FormEvent} from 'react'
declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: { sitekey: string; callback: (token: string) => void }) => string;
      remove?: (widgetId: string) => void;
    };
  }
}
const address='liumin.gsm@gmail.com'
const topics=[['Investing','投资'],['Partnerships','合作'],['Media and speaking','采访与演讲'],['Events','活动'],['Other','其他']]
export default function Contact({zh,book}:{zh:boolean,book:React.ReactNode}){
 const t=(e:string,c:string)=>zh?c:e
 const key=process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY
 const box=useRef<HTMLDivElement>(null)
 const [state,status]=useState('idle')
 const [token,save]=useState('')
 const [epoch,bump]=useState(0)
 useEffect(()=>{
   if(!key||!box.current)return
   const script=document.createElement('script')
   let id:string|undefined
   const show=()=>{if(box.current) id=window.turnstile?.render(box.current,{sitekey:key,callback:save})}
   if(window.turnstile)show()
   else{script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.onload=show;script.onerror=()=>status('error');document.body.appendChild(script)}
   return ()=>{if(id)window.turnstile?.remove?.(id);script.onload=null;script.remove()}
 },[key,epoch])
 async function send(e:FormEvent<HTMLFormElement>){
   e.preventDefault()
   const form=e.currentTarget
   const data=new FormData(form)
   status('busy')
   try{
     const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:data.get('name'),email:data.get('email'),message:data.get('message'),topic:data.get('topic'),turnstileToken:token})})
     if(!r.ok||!(await r.json()).ok)throw Error()
     form.reset();status('sent')
   }catch{status('error')}
   finally{save('');bump(k=>k+1)}
 }
 return <><p className="stand">{t('Tell me what you’re building and the one question you’d like to talk through.','欢迎告诉我你正在做的事，以及你最想聊的一个问题。')}</p>
 <div className="contactgrid"><div><h2>{t('Write to me','直接联系我')}</h2>
 <p><a className="line" href={'mailto:'+address}>{address}</a></p>
 <p><a className="line" href="https://www.linkedin.com/in/minallenliu/">LinkedIn ↗</a>{zh&&<><br/>微信 · AllenSVTR</>}</p>
 <h2>{t('Meet the team','和团队聊聊')}</h2><p>{t('For partnerships, research and founder programs, book a 30-minute call with the SVTR team.','讨论合作、研究或创投营，可以预约与 SVTR 团队交流 30 分钟。')}</p>{book}</div>
 <form onSubmit={send}>
 <label>{t('Name','姓名')}<input name="name" autoComplete="name" required maxLength={120}/></label>
 <label>{t('Email','邮箱')}<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
 <label>{t('Topic','主题')}<select name="topic">{topics.map(a=><option key={a[0]}>{a[zh?1:0]}</option>)}</select></label>
 <label>{t('Message','留言')}<textarea rows={5} name="message" required maxLength={3000}/></label>
 {key&&<div ref={box}/>}
 <button className="button" type="submit" disabled={state==='busy'||!!key&&!token}>{state==='busy'?t('Sending…','发送中…'):t('Send message','发送留言')} ↗</button>
 <p role="status">{state==='sent'?t('Thank you. Your message was sent.','谢谢，留言已发送。'):state==='error'?t('Couldn’t send. Please email me directly using the address above.','未能发出，请使用上方邮箱直接联系我。'):''}</p>
 </form></div></>
}
