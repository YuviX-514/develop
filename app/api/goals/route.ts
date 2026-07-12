import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { esgGoal } from '@/lib/db/schema'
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
    const goals = await db
      .select()
      .from(esgGoal)
      .where(eq(esgGoal.userId, userId))
    return Response.json(goals)
  } catch (error) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
}

export async function POST(req: Request) {
  try {
    const userId = await getUserId()
    const data = await req.json()

    const goal = await db
      .insert(esgGoal)
      .values({
        id: crypto.randomUUID(),
        userId,
        title: data.title,
        description: data.description,
        goalType: data.goalType,
        subCategory: data.subCategory,
        targetValue: data.targetValue,
        unit: data.unit,
        startDate: new Date(data.startDate),
        targetDate: new Date(data.targetDate),
        status: 'IN_PROGRESS',
        priority: data.priority || 'MEDIUM',
      })
      .returning()

    return Response.json(goal[0], { status: 201 })
  } catch (error) {
    return Response.json({ error: 'Failed to create goal' }, { status: 400 })
  }
}
