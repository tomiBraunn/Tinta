import { NextResponse } from 'next/server'
import { deleteExpiredPolls } from '@/lib/expiredPolls'

export async function GET() {
  const deleted = await deleteExpiredPolls()
  return NextResponse.json({ deleted })
}
