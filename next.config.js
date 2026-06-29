import type { Metadata } from 'next'
import Link from 'next/link'
import { Eye } from '@/components/StatCounter'
export const metadata: Metadata = { title:'Iraq Iran Combined Ziyarat Package 2026 | Kadam-e-Ziyarat' }
export default function Combined() {
  return (<>
    <div className="pg-hero"><div className="contain"><Eye text="Combined Package" /><h1 className="h-sec font-grotesk mb-4">Iraq + Iran Combined — <span className="gold-text">The Complete Pilgrimage</span></h1><p className="lead">Visit all major Ziyarat destinations across both Iraq and Iran in one spiritually fulfilling trip. 18 nights / 19 days covering every major shrine.</p></div></div>
    <div className="sec"><div className="contain grid-2">
      <div className="glass"><h3 className="font-grotesk text-[18px] font-semibold gold-text mb-4">Iraq Leg — 10 Days</h3>
        <ul className="feat-list">{['Najaf: 3 nights. Imam Ali (A.S.), Masjid-e-Kufa, Masjid-e-Sahla, Wadi-us-Salaam','Karbala: 4 nights. Imam Hussain (A.S.), Hazrat Abbas (A.S.), all Maqamat','Kazmain: 1 night. Imam Kadhim (A.S.) and Imam Jawad (A.S.)','Samarra: Day trip. Imam Hadi (A.S.), Imam Askari (A.S.), sardab of Imam Mahdi','Baghdad: Historical sites and transfer for Iran flight'].map((f,i)=><li key={i}>{f}</li>)}</ul>
      </div>
      <div className="glass"><h3 className="font-grotesk text-[18px] font-semibold green-text mb-4">Iran Leg — 8 Days</h3>
        <ul className="feat-list">{['Mashhad: 3 nights. Imam Reza (A.S.), Goharshad Mosque, shrine museum','Qom: 2 nights. Hazrat Masuma (S.A.), Masjid-e-Jamkaran','Shiraz: 2 nights. Shah Cheragh, Nasir al-Mulk Mosque','Departure from Shiraz or Tehran'].map((f,i)=><li key={i}>{f}</li>)}</ul>
      </div>
    </div></div>
    <div className="sec"><div className="contain">
      <Eye text="All Inclusive" /><h2 className="h-sub font-grotesk mb-4">What is <span className="gold-text">Included</span></h2>
      <ul className="feat-list max-w-2xl">{['Iraq and Iran visa processing','Hotel accommodation in all cities','All meals throughout the trip','Air-conditioned ground transport in each country','Internal flight from Baghdad to Mashhad or Tehran','Guided Ziyarat at every site','Airport pickups and drop-offs'].map((f,i)=><li key={i}>{f}</li>)}</ul>
    </div></div>
    <div className="cta-sec"><div className="cta-glow" /><h2 className="h-sec font-grotesk mb-3 relative">Book the Complete <span className="gold-text">Pilgrimage</span></h2><Link href="/contact" className="btn-cta relative">Enquire Now</Link></div>
  </>)
}