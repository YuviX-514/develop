import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { governancePolicy } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function GET() {
  try {
    const userId = await getUserId()
    const policies = await db
      .select()
      .from(governancePolicy)
      .where(eq(governancePolicy.userId, userId))
    return Response.json(policies)
  } catch (error) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
}

export async function POST(req: Request) {
  try {
    const userId = await getUserId()
    const data = await req.json()

    const policy = await db
      .insert(governancePolicy)
      .values({
        id: crypto.randomUUID(),
        userId,
        title: data.title,
        description: data.description,
        category: data.category,
        content: data.content,
        status: 'DRAFT',
        effectiveDate: new Date(data.effectiveDate),
        version: 1,
      })
      .returning()

    return Response.json(policy[0], { status: 201 })
  } catch (error) {
    return Response.json({ error: 'Failed to create policy' }, { status: 400 })
  }
}
