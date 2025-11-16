import { NextResponse } from "next/server";
import { Writers } from '../../../route'

export async function GET(req: Request, { params }: { params: { code: string, patient: string } }) {
  const { code, patient } = params

  // Try to find writer whose user id matches or endsWith the provided code
  const matched = Writers.find(w => w.user === code || w.user.endsWith(code))
  if (matched) {
    matched.write(patient)
    return NextResponse.json({ msg: 'ok' })
  }

  // If no writer found, return not found (the doctor is not connected)
  return NextResponse.json({ msg: 'not_found' }, { status: 404 })
}
