import type { Metadata } from 'next'
import Link from 'next/link'
import { Eye } from '@/components/StatCounter'
export const metadata: Metadata = { title:'Arbaeen Ziyarat Packages 2026 | Walk to Karbala' }
export default function Arbaeen() {
  return (<>
    <div className="pg-hero"><div className="contain"><Eye text="Arbaeen 2026" /><h1 className="h-sec font-grotesk mb-4">Arbaeen Ziyarat — <span className="gold-text">The World\'s Largest Peaceful Gathering</span></h1><p className="lead">Arbaeen marks the 40th day after Imam Hussain (A.S.)\'s martyrdom. Millions walk from Najaf to Karbala in an extraordinary display of devotion and unity.</p></div></div>
    <div className="sec"><div className="contain">
      <Eye text="Complete Packages" /><h2 className="h-sub font-grotesk mb-4">Arbaeen Packages <span className="gold-text">(With Flights & Visa)</span></h2>
      <p className="lead mb-6">Includes round-trip flights, Iraq visa, hotels in Najaf and Karbala, daily meals, guided Ziyarat, Arbaeen walk support, and 24/7 assistance.</p>
      <div className="grid-3">{[
        {t:'Budget',d:'Shared rooms, standard meals, group transport'},
        {t:'Standard',d:'Comfortable hotels near shrines, full meals, guided Ziyarat'},
        {t:'Premium',d:'Deluxe hotels on Bain ul Harmain, premium meals, private transport'},
      ].map(p=>(<div key={p.t} className="pkg-card"><div className="pkg-header"><h3 className="font-grotesk text-[16px] font-semibold">{p.t}</h3></div><div className="pkg-body"><p className="text-[13px] text-k-mu leading-[1.7] font-light">{p.d}</p></div></div>))}</div>
    </div></div>
    <div className="sec"><div className="contain">
      <Eye text="Walk Support" /><h2 className="h-sub font-grotesk mb-4">Arbaeen Walk <span className="gold-text">Services</span></h2>
      <ul className="feat-list max-w-2xl">{['Secure luggage storage in Najaf','Walking group coordination','Emergency medical support along the route','Hotel reservation in Karbala for post-walk rest','Transport back to Najaf or airport after the walk'].map((f,i)=><li key={i}>{f}</li>)}</ul>
    </div></div>
    <div className="sec"><div className="contain">
      <Eye text="Muharram" /><h2 className="h-sub font-grotesk mb-4">Muharram <span className="gold-text">Packages</span></h2>
      <div className="grid-2">{[
        {t:'8 Days — Parcham Kushai Only',d:'Witness the flag-raising ceremony in Karbala'},
        {t:'12 Days — Ashura in Karbala',d:'Experience the full Ashura commemoration'},
        {t:'13 Days — Ashura + Soyem',d:'Stay through the third day mourning gatherings'},
        {t:'14 Days — Parcham Kushai through Ashura',d:'The complete Muharram experience from start to Ashura'},
      ].map(p=>(<div key={p.t} className="glass"><h3 className="font-grotesk text-[14px] font-semibold mb-2">{p.t}</h3><p className="text-[13px] text-k-mu leading-[1.7] font-light">{p.d}</p></div>))}</div>
    </div></div>
    <div className="cta-sec"><div className="cta-glow" /><h2 className="h-sec font-grotesk mb-3 relative">Join the Arbaeen <span className="gold-text">Walk</span></h2><Link href="/contact" className="btn-cta relative">Book Arbaeen Package</Link></div>
  </>)
}