import { supabase } from '@/lib/supabaseClient'

export async function GET() {
  const { data, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function POST(request: Request) {
  const { name, phone } = await request.json()

  if (!name || !phone) {
    return Response.json({ error: '이름과 전화번호는 필수입니다.' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('contacts')
    .insert({ name, phone })
    .select()
    .single()

  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data, { status: 201 })
}
