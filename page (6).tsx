import { NextResponse } from 'next/server'
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, phone, country, service, dates, travellers, message } = body
    if (!name || !email || !message) return NextResponse.json({ success:false, message:'Required fields missing.' }, { status:400 })
    console.log('=== New Ziyarat Enquiry ===', { name, email, phone, country, service, dates, travellers, message, ts: new Date().toISOString() })
    return NextResponse.json({ success:true, message:"Enquiry received. We will contact you within 24 hours, InshaAllah." })
  } catch (error) { console.error('Contact error:', error); return NextResponse.json({ success:false, message:'Server error.' }, { status:500 }) }
}