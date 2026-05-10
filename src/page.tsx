import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { createElement } from 'react'

export default async function Page() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data: todos } = await supabase.from('todos').select()

  return createElement(
    'ul',
    null,
    todos?.map((todo) => createElement('li', { key: todo.id }, todo.name))
  )
}