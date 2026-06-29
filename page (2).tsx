import type { Metadata } from 'next'
import Link from 'next/link'
import { Eye } from '@/components/StatCounter'
export const metadata: Metadata = { title:'Iraq Ziyarat Packages 2026 | Karbala, Najaf, Baghdad Tours' }
const itin = [
  {d:'Day 1',t:'Arrival at Najaf Airport. Pickup and transfer to hotel. Rest.'},
  {d:'Day 2-3',t:'Ziyarat in Najaf. Shrine of Imam Ali (A.S.), Masjid-e-Kufa, Masjid-e-Sahla, Wadi-us-Salaam.'},
  {d:'Day 4',t:'Transfer to Karbala. Hotel check-in. Evening Ziyarat of Imam Hussain (A.S.) and Hazrat Abbas (A.S.).'},
  {d:'Day 5-7',t:'Ziyarat in Karbala. All Maqamat including Khaimgah, Tal-e-Zainabiyya, shrine of Hazrat Hur ibn Yazid.'},
  {d:'Day 8',t:'Transfer to Kazmain. Ziyarat of Imam Musa al-Kadhim (A.S.) and Imam Muhammad al-Jawad (A.S.).'},
  {d:'Day 9',t:'Day trip to Samarra. Shrines of Imam Hadi (A.S.), Imam Askari (A.S.), sardab of Imam Mahdi (A.T.F.S.).'},
  {d:'Day 10',t:'Return to Karbala or Najaf for final Ziyarat.'},
  {d:'Day 11',t:'Transfer to airport. Departure.'},
]
const included = ['Hotel accommodation (sharing basis) in Najaf, Karbala, and Kazmain','Daily meals (breakfast, lunch, dinner)','Air-conditioned transport for all intercity transfers','Guided Ziyarat at all major shrines','Airport pickup and drop-off (Najaf or Baghdad Airport)']
const cities = [
  {c:'Karbala',d:'The city where Imam Hussain (A.S.) and 72 companions were martyred on Ashura. Twin shrines of Imam Hussain (A.S.) and Hazrat Abbas (A.S.). Hotels on Bain ul Harmain, Bab Al Khan, Sharah Al Alqami.'},
  {c:'Najaf',d:'Home to the magnificent Shrine of Imam Ali (A.S.), Masjid-e-Kufa, Masjid-e-Sahla, and Wadi-us-Salaam, the world\'s largest cemetery. Hotels on Sharah Rasool and Zain ul Abideen Street.'},
  {c:'Kazmain',d:'In Baghdad, housing shrines of Imam Musa al-Kadhim (A.S.) and Imam Muhammad al-Jawad (A.S.). Hotels on Bab-e-Murad and Shareef Al Razi streets.'},
  {c:'Samarra',d:'Shrines of Imam Ali al-Hadi (A.S.) and Imam Hasan al-Askari (A.S.), and the sardab of Imam Mahdi (A.T.F.S.). Also features the famous spiral minaret.'},
]
export default function IraqPackages() {
  return (<>
    <div className="pg-hero"><div className="contain"><Eye text="Iraq Ziyarat" /><h1 className="h-sec font-grotesk mb-4">Iraq Ziyarat Packages 2026 — <span className="gold-text">Karbala, Najaf & Beyond</span></h1><p className="lead">Iraq is home to the holiest sites in Shia Islam. Our packages cover Karbala, Najaf, Kazmain, Samarra, and Baghdad with verified hotels, guided Ziyarat, and daily meals.</p></div></div>
    <div className="sec"><div className="contain">
      <Eye text="Standard Package" /><h2 className="h-sub font-grotesk mb-6">10 Nights / 11 Days <span className="gold-text">Itinerary</span></h2>
      <div className="max-w-3xl">{itin.map((d,i)=>(
        <div key={i} className="itin-day"><div className="itin-num">{d.d.replace('Day ','')}</div><div><p className="font-grotesk text-[12px] font-semibold text-k-gold mb-1">{d.d}</p><p className="text-[13px] text-k-mu leading-[1.7] font-light">{d.t}</p></div></div>
      ))}</div>
    </div></div>
    <div className="sec" style={{background:'linear-gradient(180deg,transparent,rgba(212,168,67,0.02),transparent)'}}><div className="contain">
      <Eye text="What is Included" /><h2 className="h-sub font-grotesk mb-6">Package <span className="gold-text">Inclusions</span></h2>
      <ul className="feat-list max-w-2xl">{included.map((f,i)=><li key={i}>{f}</li>)}</ul>
      <div className="glass mt-8 max-w-2xl"><h3 className="font-grotesk text-[14px] font-semibold gold-text mb-2">Ground Package (Without Flights)</h3><p className="text-[13px] text-k-mu font-light leading-relaxed">Already have your own flights? Ground-only packages start from $400 and include hotel stays, meals, guided Ziyarat, and all intercity transport. Available for arrivals via Najaf Airport, Baghdad Airport, or Mehran Border.</p></div>
    </div></div>
    <div className="sec"><div className="contain">
      <Eye text="Cities Covered" /><h2 className="h-sub font-grotesk mb-6">Holy Cities in <span className="gold-text">Iraq</span></h2>
      <div className="grid-2">{cities.map(c=>(
        <div key={c.c} className="dest-card"><h3 className="font-grotesk text-[17px] font-semibold mb-2 pl-3 gold-text">{c.c}</h3><p className="text-[13px] text-k-mu leading-[1.75] font-light pl-3">{c.d}</p></div>
      ))}</div>
    </div></div>
    <div className="cta-sec"><div className="cta-glow" /><h2 className="h-sec font-grotesk mb-3 relative">Book Your Iraq <span className="gold-text">Ziyarat</span></h2><p className="text-[14px] text-k-mu max-w-md mx-auto mb-7 leading-relaxed font-light relative">Contact us today with your preferred dates and group size.</p><Link href="/contact" className="btn-cta relative">Enquire Now</Link></div>
  </>)
}