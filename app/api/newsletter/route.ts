import { NextResponse } from 'next/server'
import { addNewsletterSubscriber } from '@/lib/mailerlite'
import { escapeHtml, sendTransactionalEmail } from '@/lib/send-email'
import { SITE_EMAIL, SITE_NAME } from '@/lib/site'

const OWNER_EMAIL = SITE_EMAIL

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function POST(request: Request) {
  try {
    const { email } = await request.json()
    const subscriber = String(email ?? '').trim()

    if (!isEmail(subscriber)) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    const result = await addNewsletterSubscriber(subscriber)

    try {
      const safeEmail = escapeHtml(subscriber)
      await sendTransactionalEmail({
        to: OWNER_EMAIL,
        replyTo: subscriber,
        subject: `New Newsletter Subscriber: ${subscriber}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #7c3aed;">New Newsletter Subscriber</h2>
            <p>Someone just signed up for the ${SITE_NAME} newsletter.</p>
            <div style="background: #fef3c7; padding: 20px; border-radius: 10px; margin: 20px 0;">
              <p style="margin: 0; font-size: 18px;"><strong>Subscriber email:</strong> ${safeEmail}</p>
            </div>
            <p style="color: #666; font-size: 14px;">They are saved in MailerLite. Reply to this email to reach them directly.</p>
          </div>
        `,
      })
    } catch (noticeError) {
      console.error('Newsletter owner notice failed:', noticeError)
    }

    return NextResponse.json({
      success: true,
      pending: result.status === 'unconfirmed',
    })
  } catch (error) {
    console.error('Newsletter signup error:', error)
    return NextResponse.json(
      { error: 'Failed to process signup' },
      { status: 500 }
    )
  }
}
