import type { Metadata } from 'next'
import Link from 'next/link'
import { Eye } from '@/components/StatCounter'
export const metadata: Metadata = { title:'Ziyarat Destinations Guide | Karbala, Najaf, Mashhad, Qom' }
const iraq = [
  {c:'Karbala',sub:'The Land of Imam Hussain (A.S.)',d:'The city where Imam Hussain (A.S.) was martyred along with 72 companions on Ashura, 61 AH. The twin shrines are among the most visited pilgrimage sites in the world.',sites:['Holy Shrine of Imam Hussain (A.S.)','Holy Shrine of Hazrat Abbas (A.S.)','Khaimgah (site of the tent camp)','Tal-e-Zainabiyya','Maqam of Imam Mahdi (A.T.F.S.)','Shrine of Hazrat Hur ibn Yazid']},
  {c:'Najaf',sub:'The City of Imam Ali (A.S.)',d:'One of the holiest cities in Shia Islam, home to the magnificent shrine of Imam Ali (A.S.), a major centre of scholarship, and Wadi-us-Salaam, the world\'s largest cemetery.',sites:['Holy Shrine of Imam Ali (A.S.)','Masjid-e-Kufa','Masjid-e-Sahla','Wadi-us-Salaam','Masjid-e-Hanana','House of Imam Ali (A.S.) in Kufa']},
  {c:'Kazmain',sub:'The Shrine of Two Imams',d:'Located in Baghdad, housing shrines of Imam Musa al-Kadhim (A.S.) and Imam Muhammad al-Jawad (A.S.). The golden dome is one of Baghdad\'s most recognizable landmarks.',sites:[]},
  {c:'Samarra',sub:'City of the Askari Shrine',d:'Contains shrines of Imam Ali al-Hadi (A.S.) and Imam Hasan al-Askari (A.S.). Also the site of the sardab associated with Imam Mahdi (A.T.F.S.) and the famous spiral minaret.',sites:[]},
]
const iran = [
  {c:'Mashhad',sub:'City of Imam Reza (A.S.)',d:'Most visited city in Iran with 20+ million pilgrims annually. The vast Shrine of Imam Reza (A.S.) features a golden dome, Goharshad Mosque, museum, library, and beautiful courtyards.',sites:[]},
  {c:'Qom',sub:'City of Hazrat Masuma (S.A.)',d:'Religious capital of Iran. Shrine of Hazrat Fatima al-Masuma (S.A.), renowned Islamic seminaries, and Masjid-e-Jamkaran, believed to hold special significance for Imam Mahdi (A.T.F.S.).',sites:[]},
  {c:'Shiraz',sub:'City of Shah Cheragh',d:'City of poets, gardens, and sacred shrines. Shah Cheragh\'s stunning mirror-mosaic interior creates an effect described as a hall of diamonds. Also home to Nasir al-Mulk Mosque and Eram Garden.',sites:[]},
]
export default function Destinations() {
  return (<>
    <div className="pg-hero"><div className="contain"><Eye text="Destinations Guide" /><h1 className="h-sec font-grotesk mb-4">A Pilgrim\'s Guide to the <span className="gold-text">Holy Cities</span></h1><p className="lead">Understanding the spiritual and historical significance of each city enriches your Ziyarat experience.</p></div></div>
    <div className="sec"><div className="contain">
      <Eye text="Iraq" /><h2 className="h-sub font-grotesk mb-6">Holy Cities of <span className="gold-text">Iraq</span></h2>
      <div className="space-y-4">{iraq.map(c=>(<div key={c.c} className="dest-card"><h3 className="font-grotesk text-[18px] font-semibold mb-1 pl-3 gold-text">{c.c}</h3><p className="text-[11px] text-k-gold/60 uppercase tracking-[2px] font-medium pl-3 mb-3">{c.sub}</p><p className="text-[13px] text-k-mu leading-[1.75] font-light pl-3 mb-3">{c.d}</p>{c.sites.length>0 && <ul className="feat-list pl-3 !mt-2">{c.sites.map((s,i)=><li key={i}>{s}</li>)}</ul>}</div>))}</div>
    </div></div>
    <div className="ornament">✦ ✦ ✦</div>
    <div className="sec"><div className="contain">
      <Eye text="Iran" /><h2 className="h-sub font-grotesk mb-6">Holy Cities of <span className="gold-text">Iran</span></h2>
      <div className="space-y-4">{iran.map(c=>(<div key={c.c} className="dest-card"><h3 className="font-grotesk text-[18px] font-semibold mb-1 pl-3 gold-text">{c.c}</h3><p className="text-[11px] text-k-gold/60 uppercase tracking-[2px] font-medium pl-3 mb-3">{c.sub}</p><p className="text-[13px] text-k-mu leading-[1.75] font-light pl-3">{c.d}</p></div>))}</div>
    </div></div>
    <div className="cta-sec"><div className="cta-glow" /><h2 className="h-sec font-grotesk mb-3 relative">Visit These <span className="gold-text">Sacred Cities</span></h2><Link href="/contact" className="btn-cta relative">Book Your Ziyarat</Link></div>
  </>)
}