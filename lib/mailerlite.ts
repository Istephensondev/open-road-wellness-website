const SUBSCRIBERS_URL = "https://connect.mailerlite.com/api/subscribers"

export async function addNewsletterSubscriber(email: string) {
  const token = process.env.MAILERLITE_API_KEY
  if (!token) {
    throw new Error("MailerLite is not configured")
  }

  const groupId = process.env.MAILERLITE_GROUP_ID?.trim()
  const body: {
    email: string
    resubscribe: boolean
    groups?: string[]
  } = {
    email,
    resubscribe: true,
  }
  if (groupId) {
    body.groups = [groupId]
  }

  const response = await fetch(SUBSCRIBERS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  })

  if (!response.ok) {
    const detail = await response.text()
    console.error("MailerLite signup failed", response.status, detail)
    throw new Error("MailerLite signup failed")
  }

  const payload = (await response.json()) as { data?: { status?: string } }
  return {
    status: payload.data?.status === "unconfirmed" ? "unconfirmed" : "active",
  } as const
}
