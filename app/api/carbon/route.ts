import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { carbonRecord } from '@/lib/db/schema'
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
    const records = await db
      .select()
      .from(carbonRecord)
      .where(eq(carbonRecord.userId, userId))
    return Response.json(records)
  } catch (error) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }
}

export async function POST(req: Request) {
  try {
    const userId = await getUserId()
    const data = await req.json()

    const record = await db
      .insert(carbonRecord)
      .values({
        id: crypto.randomUUID(),
        userId,
        emissionType: data.emissionType,
        source: data.source,
        quantity: data.quantity,
        unit: data.unit,
        emissionFactor: data.emissionFactor,
        totalEmission: data.quantity * data.emissionFactor,
        recordedDate: new Date(data.recordedDate),
        verified: false,
        notes: data.notes,
      })
      .returning()

    return Response.json(record[0], { status: 201 })
  } catch (error) {
    return Response.json({ error: 'Failed to create record' }, { status: 400 })
  }
}
