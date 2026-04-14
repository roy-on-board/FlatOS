const RESEND_API_KEY = process.env.RESEND_API_KEY

interface EmailPayload {
  to: string | string[]
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailPayload) {
  if (!RESEND_API_KEY) {
    console.log('[EMAIL SKIPPED - no RESEND_API_KEY]', { to, subject })
    return
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: 'FlatOS <noreply@flatos.app>', to, subject, html }),
  })
  if (!res.ok) console.error('Email send failed', await res.text())
}

export function noticeEmail(noticeName: string, body: string, societyName: string) {
  return `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px">
      <h2 style="color:#6C63FF">📢 ${societyName} — New Notice</h2>
      <h3 style="margin:16px 0 8px">${noticeName}</h3>
      <p style="color:#444;line-height:1.6">${body}</p>
      <hr style="margin:24px 0;border:none;border-top:1px solid #eee"/>
      <p style="font-size:12px;color:#999">FlatOS — Your Residential Operating System</p>
    </div>`
}

export function assetReminderEmail(assetName: string, daysUntil: number, flatNumber: string) {
  const urgent = daysUntil <= 0
  return `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px">
      <h2 style="color:${urgent ? '#FF6B6B' : '#FFD166'}">${urgent ? '⚠️ Overdue' : '🔧 Upcoming'} Maintenance</h2>
      <p style="font-size:16px;margin:16px 0">
        <strong>${assetName}</strong> in Flat <strong>${flatNumber}</strong> is 
        ${urgent ? `${Math.abs(daysUntil)} days overdue` : `due for service in ${daysUntil} days`}.
      </p>
      <p style="color:#444">Log in to FlatOS to schedule maintenance and mark it done.</p>
      <a href="${process.env.NEXTAUTH_URL}/dashboard/assets" 
         style="display:inline-block;margin-top:16px;padding:10px 20px;background:#6C63FF;color:#fff;text-decoration:none;border-radius:8px">
        View Assets →
      </a>
      <hr style="margin:24px 0;border:none;border-top:1px solid #eee"/>
      <p style="font-size:12px;color:#999">FlatOS — Your Residential Operating System</p>
    </div>`
}
