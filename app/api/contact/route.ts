import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  // Hier später: E-Mail senden via Resend, Nodemailer etc.
  // const { name, email, firma, interesse, nachricht } = body
  console.log('Neue Kontaktanfrage:', body)
  return NextResponse.json({ success: true })
}
