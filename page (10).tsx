'use client'
import { useState } from 'react'
import Link from 'next/link'
const services = ['Iraq Ziyarat Package','Iran Ziyarat Package','Iraq + Iran Combined','Arbaeen Special Package','Ground Package Only','Visa Processing Only','Custom / Private Tour','Group Booking','Other Enquiry']
export default function Contact() {
  const [form, setForm] = useState({name:'',email:'',phone:'',country:'',service:'',dates:'',travellers:'',message:''})
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  const [msg, setMsg] = useState('')
  const upd = (k:string) => (e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => setForm(p=>({...p,[k]:e.target.value}))
  async function submit(e:React.FormEvent) {
    e.preventDefault(); if(!form.name||!form.email||!form.message){setStatus('error');setMsg('Please fill name, email, and message.');return}
    setStatus('loading')
    try { const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); const data=await res.json()
      if(data.success){setStatus('success');setMsg("Enquiry received. We will contact you within 24 hours, InshaAllah.");setForm({name:'',email:'',phone:'',country:'',service:'',dates:'',travellers:'',message:''})}
      else{setStatus('error');setMsg(data.message||'Something went wrong.')}
    }catch{setStatus('error');setMsg('Network error. Please try WhatsApp instead.')}
  }
  return (<>
    <div className="pg-hero"><div className="contain"><p className="eye">Contact Us</p><h1 className="h-sec font-grotesk mb-4">Book Your Ziyarat <span className="gold-text">Package Today</span></h1><p className="lead">We are here to help you plan your Ziyarat journey. Reach us via WhatsApp, phone, email, or this form. Our team responds within 24 hours.</p></div></div>
    <div className="sec"><div className="contain grid-sidebar items-start">
      <form onSubmit={submit} className="glass order-2 lg:order-1">
        <h3 className="font-grotesk text-[16px] font-semibold mb-5">Ziyarat Enquiry Form</h3>
        {status!=='idle' && (<div className={`p-3 mb-4 text-[13px] rounded-lg border font-light ${status==='success'?'border-k-greenL/40 bg-k-greenL/[0.06] text-k-greenL':'border-red-500/40 bg-red-500/[0.06] text-red-400'}`}>{msg}</div>)}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="fg"><label>Full Name *</label><input type="text" value={form.name} onChange={upd('name')} placeholder="Your Full Name" required /></div>
          <div className="fg"><label>Email *</label><input type="email" value={form.email} onChange={upd('email')} placeholder="you@email.com" required /></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="fg"><label>Phone / WhatsApp</label><input type="tel" value={form.phone} onChange={upd('phone')} placeholder="+91 98765 43210" /></div>
          <div className="fg"><label>Country</label><input type="text" value={form.country} onChange={upd('country')} placeholder="India, UK, Canada..." /></div>
        </div>
        <div className="fg"><label>Package Interest</label><select value={form.service} onChange={upd('service')}><option value="">Select package type...</option>{services.map(s=><option key={s} value={s}>{s}</option>)}</select></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="fg"><label>Preferred Travel Dates</label><input type="text" value={form.dates} onChange={upd('dates')} placeholder="e.g. March 2026" /></div>
          <div className="fg"><label>Number of Travellers</label><input type="text" value={form.travellers} onChange={upd('travellers')} placeholder="e.g. 4 adults, 2 children" /></div>
        </div>
        <div className="fg"><label>Your Message *</label><textarea value={form.message} onChange={upd('message')} required placeholder="Tell us about your Ziyarat plans, any special requirements, or questions you have..." /></div>
        <button type="submit" disabled={status==='loading'} className="btn-p w-full justify-center py-3.5 disabled:opacity-60">{status==='loading'?'Sending...':'Submit Enquiry'}</button>
      </form>
      <div className="space-y-3 order-1 lg:order-2">
        <div className="glass relative overflow-hidden">
          <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full pointer-events-none" style={{background:'radial-gradient(circle,#d4a843,transparent 70%)',filter:'blur(50px)',opacity:0.3}} />
          <h3 className="font-grotesk text-[13px] font-semibold tracking-[2px] uppercase gold-text mb-4 relative">Contact Details</h3>
          {[{l:'WhatsApp (24/7)',v:'+91 70071 89274',h:'tel:+917007189274'},{l:'Email',v:'info@kadameziyarat.com',h:'mailto:info@kadameziyarat.com'},{l:'Website',v:'kadameziyarat.com',h:'#'},{l:'Response Time',v:'Within 24 hours',h:'#'}].map(d=>(
            <div key={d.l} className="py-2.5 border-b border-[rgba(212,168,67,0.08)] last:border-none relative">
              <p className="text-[9px] font-semibold tracking-[1.5px] uppercase text-k-mu mb-1">{d.l}</p>
              {d.h.startsWith('#')?<p className="text-[13px] text-k-tx font-medium">{d.v}</p>:<a href={d.h} className="text-[13px] text-k-tx font-medium hover:text-k-gold transition-colors">{d.v}</a>}
            </div>
          ))}
        </div>
        <a href="https://wa.me/917007189274?text=Assalamualaikum%2C+I+want+to+book+a+Ziyarat+package" target="_blank" rel="noopener noreferrer" className="btn-wa">WhatsApp Us Directly</a>
        <div className="glass text-center"><p className="text-[12px] text-k-mu font-light">Follow us on social media for updates, travel tips, and Ziyarat guides.</p><p className="text-[13px] text-k-gold mt-2 font-medium">Facebook · Instagram · YouTube · TikTok</p></div>
      </div>
    </div></div>
  </>)
}