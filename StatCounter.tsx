import type { Metadata } from 'next'
import { Eye } from '@/components/StatCounter'
export const metadata: Metadata = { title:'Terms & Conditions' }
export default function Terms() {
  return (<>
    <div className="pg-hero"><div className="contain"><Eye text="Legal" /><h1 className="h-sec font-grotesk mb-4">Terms & <span className="gold-text">Conditions</span></h1></div></div>
    <div className="sec"><div className="contain max-w-3xl space-y-8 text-[14px] text-k-mu leading-[1.85] font-light">
      <div><h2 className="font-grotesk text-[18px] font-semibold text-k-tx mb-3">Booking & Payment</h2><p>A non-refundable deposit is required to confirm your booking. Full payment must be received at least 30 days before departure. Payments can be made via bank transfer, online payment, or as instructed by our team.</p></div>
      <div><h2 className="font-grotesk text-[18px] font-semibold text-k-tx mb-3">Cancellation & Refund Policy</h2><ul className="feat-list">{['Cancellations 45+ days before departure: refund minus deposit and non-recoverable costs','Cancellations 30-44 days before: 50% refund','Cancellations less than 30 days: non-refundable','No-shows: non-refundable'].map((f,i)=><li key={i}>{f}</li>)}</ul></div>
      <div><h2 className="font-grotesk text-[18px] font-semibold text-k-tx mb-3">Travel Documents</h2><p>Pilgrims are responsible for ensuring valid passports and required travel documents. We assist with visa processing but cannot guarantee approval as this is at the discretion of the issuing authority.</p></div>
      <div><h2 className="font-grotesk text-[18px] font-semibold text-k-tx mb-3">Changes to Itinerary</h2><p>We reserve the right to modify itineraries due to circumstances beyond our control (flight changes, hotel availability, weather, security). We provide equivalent alternatives and inform travellers as early as possible.</p></div>
      <div><h2 className="font-grotesk text-[18px] font-semibold text-k-tx mb-3">Liability</h2><p>Kadam-e-Ziyarat acts as an intermediary between pilgrims and service providers. We are not liable for delays, cancellations, or service shortfalls by third-party providers. Travel insurance is recommended.</p></div>
    </div></div>
  </>)
}