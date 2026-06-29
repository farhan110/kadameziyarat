import Link from 'next/link'
import { StatCounter, Eye } from '@/components/StatCounter'
const packages = [
  { t:'Iraq Ziyarat', d:'Karbala, Najaf, Kazmain, Samarra, Baghdad. Guided tours, hotel stays near shrines, transport, and meals.', href:'/iraq-packages', dur:'7-11 Days' },
  { t:'Iran Ziyarat', d:'Mashhad, Qom, and Shiraz. Visit Imam Reza (A.S.), Hazrat Masuma (S.A.), and Shah Cheragh shrines.', href:'/iran-packages', dur:'8-9 Days' },
  { t:'Iraq + Iran Combined', d:'The complete pilgrimage, covering all major shrines in both Iraq and Iran in one spiritually fulfilling trip.', href:'/combined-packages', dur:'18-19 Days' },
  { t:'Arbaeen Special', d:'Join the world\'s largest peaceful gathering in Karbala. Flights, visa, hotels, walk support, and 24/7 assistance.', href:'/arbaeen', dur:'8-14 Days' },
]
const destinations = [
  { c:'Karbala', d:'Holy Shrine of Imam Hussain (A.S.) and Hazrat Abbas (A.S.)' },
  { c:'Najaf', d:'Holy Shrine of Imam Ali (A.S.), Masjid-e-Kufa, Wadi-us-Salaam' },
  { c:'Kazmain', d:'Shrines of Imam Kadhim (A.S.) and Imam Jawad (A.S.)' },
  { c:'Samarra', d:'Shrines of Imam Hadi (A.S.) and Imam Askari (A.S.)' },
  { c:'Mashhad', d:'The magnificent Shrine of Imam Reza (A.S.)' },
  { c:'Qom', d:'Shrine of Hazrat Masuma (S.A.) and Masjid-e-Jamkaran' },
]
const marq = ['Karbala','Najaf','Mashhad','Qom','Arbaeen','Baghdad','Samarra','Shiraz','Kazmain','Iraq Visa','Iran Visa','Hotel Booking']
export default function Home() {
  return (<>
    <section className="relative px-4 md:px-8 pt-28 md:pt-36 pb-16 overflow-hidden z-[2]">
      <div className="contain max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full text-[11px] font-medium text-k-gold" style={{background:'rgba(212,168,67,0.08)',border:'1px solid rgba(212,168,67,0.25)'}}>
          <span className="w-1.5 h-1.5 rounded-full bg-k-gold animate-[shimmer_2s_infinite]" style={{boxShadow:'0 0 12px #d4a843'}} />
          Trusted Pilgrimage Tours Since 2020
        </div>
        <h1 className="h-hero font-grotesk mb-5">Iraq & Iran Ziyarat Packages, <span className="gold-text">Your Spiritual Journey Starts Here</span></h1>
        <p className="lead mb-8 max-w-xl">Kadam-e-Ziyarat organizes spiritually enriching tours to Karbala, Najaf, Mashhad, Qom, and other holy cities. Visa assistance, hotels near shrines, guided Ziyarat, and 24/7 support.</p>
        <div className="flex gap-3 flex-wrap">
          <Link href="/contact" className="btn-p">Book Your Ziyarat Package</Link>
          <Link href="/iraq-packages" className="btn-g">Explore Iraq Packages</Link>
        </div>
      </div>
      <div className="dome-glow" />
    </section>
    <div className="ornament">✦ ✦ ✦ ✦ ✦</div>
    <div className="marq"><div className="mtrack">{[...marq,...marq].map((m,i) => <span key={i} className={`mi ${i%2===0?'hi':''}`}>{m}</span>)}</div></div>
    <div className="stats-band">
      <StatCounter target={5000} suffix="+" label="Pilgrims Served" />
      <StatCounter target={100} suffix="%" label="Visa Success Rate" />
      <StatCounter target={4} suffix="+" label="Years Experience" />
      <StatCounter target={24} suffix="/7" label="Support Available" />
    </div>
    <div className="sec"><div className="contain">
      <Eye text="Our Packages" />
      <h2 className="h-sec font-grotesk mb-3">Packages for <span className="gold-text">Every Pilgrim</span></h2>
      <p className="lead mb-8">From budget-friendly ground packages to premium all-inclusive tours, designed with the pilgrim\'s spiritual needs at the center.</p>
      <div className="grid-2">{packages.map(p => (
        <Link key={p.t} href={p.href} className="pkg-card group">
          <div className="pkg-header flex justify-between items-center">
            <h3 className="font-grotesk text-[17px] font-semibold">{p.t}</h3>
            <span className="text-[10px] font-medium tracking-[2px] uppercase px-3 py-1 rounded-full border border-k-gold/20 bg-k-gold/5 text-k-gold">{p.dur}</span>
          </div>
          <div className="pkg-body"><p className="text-[13px] text-k-mu leading-[1.7] font-light mb-3">{p.d}</p>
            <span className="text-[12px] text-k-gold font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">View packages &rarr;</span>
          </div>
        </Link>
      ))}</div>
    </div></div>
    <div className="sec" style={{background:'linear-gradient(180deg,transparent,rgba(212,168,67,0.02),transparent)'}}><div className="contain">
      <Eye text="Holy Destinations" />
      <h2 className="h-sec font-grotesk mb-3">Sacred Cities We <span className="gold-text">Cover</span></h2>
      <p className="lead mb-8">Understanding the spiritual significance of each city enriches your Ziyarat experience.</p>
      <div className="grid-3">{destinations.map(d => (
        <div key={d.c} className="dest-card"><h3 className="font-grotesk text-[16px] font-semibold mb-2 pl-3">{d.c}</h3><p className="text-[13px] text-k-mu leading-[1.7] font-light pl-3">{d.d}</p></div>
      ))}</div>
    </div></div>
    <div className="sec"><div className="contain">
      <Eye text="Why Choose Us" />
      <h2 className="h-sec font-grotesk mb-3">Why Pilgrims <span className="gold-text">Trust Us</span></h2>
      <div className="grid-3 mt-6">{[
        {t:'Hotels Near Shrines',d:'All hotels are selected for proximity to holy shrines, walking distance in most cities.'},
        {t:'Complete Visa Support',d:'We process Iraq and Iran visas for pilgrims from all countries worldwide.'},
        {t:'24/7 Ground Support',d:'Our local teams in Iraq and Iran provide real-time assistance throughout your journey.'},
        {t:'Knowledgeable Guides',d:'Every group is accompanied by guides who explain the history and significance of each shrine.'},
        {t:'Flexible Packages',d:'Budget to premium tiers, ground-only or all-inclusive, individuals, families, and groups.'},
        {t:'Transparent Pricing',d:'No hidden charges. What we quote is what you pay. Complete clarity before you book.'},
      ].map(f => (<div key={f.t} className="glass"><div className="w-8 h-px bg-k-gold mb-4" /><h3 className="font-grotesk text-[14px] font-semibold mb-1.5">{f.t}</h3><p className="text-[12px] text-k-mu leading-[1.7] font-light">{f.d}</p></div>))}</div>
    </div></div>
    <div className="sec"><div className="contain">
      <Eye text="Testimonials" />
      <h2 className="h-sec font-grotesk mb-6">What Our <span className="gold-text">Pilgrims Say</span></h2>
      <div className="grid-2">{[
        {q:'Kadam-e-Ziyarat made our first Ziyarat to Karbala stress-free. The hotels were walking distance from the Haram, the guide was knowledgeable, and the food was excellent. We felt truly taken care of.',f:'A pilgrim from London, UK'},
        {q:'The Arbaeen package was exceptional. Everything from visa processing to ground transport was handled professionally. I have recommended Kadam-e-Ziyarat to my entire community.',f:'A pilgrim from Toronto, Canada'},
      ].map((t,i) => (<div key={i} className="glass"><div className="text-k-gold text-[24px] mb-3 opacity-40">&#8220;</div><p className="text-[14px] text-k-mu leading-[1.8] font-light italic mb-4">{t.q}</p><p className="text-[12px] text-k-gold font-medium">— {t.f}</p></div>))}</div>
    </div></div>
    <div className="cta-sec"><div className="cta-glow" />
      <p className="eye relative" style={{margin:'0 auto 14px'}}>Ready to Begin?</p>
      <h2 className="h-sec font-grotesk mb-3 relative">Your Ziyarat <span className="gold-text">Awaits</span></h2>
      <p className="text-[14px] text-k-mu max-w-md mx-auto mb-7 leading-relaxed font-light relative">Contact us today to book your Iraq or Iran Ziyarat package. Our team is available on WhatsApp, email, and phone.</p>
      <div className="flex gap-3 justify-center flex-wrap relative">
        <Link href="/contact" className="btn-cta">Book Your Ziyarat</Link>
        <a href="https://wa.me/917007189274?text=Assalamualaikum%2C+I+want+to+book+a+Ziyarat+package" target="_blank" rel="noopener noreferrer" className="btn-g">WhatsApp Us</a>
      </div>
    </div>
  </>)
}