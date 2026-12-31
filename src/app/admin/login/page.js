import { redirect } from 'next/navigation'
import { getCurrentSession, ROLES } from '@/lib/admin-session'
import LoginForm from './LoginForm'

export const metadata = {
  title: 'Admin Login',
}

export default async function AdminLoginPage() {
  const session = await getCurrentSession()
  if (session) {
    redirect(session.role === ROLES.SEO ? '/admin/enquiries' : '/admin/departments')
  }

  return <LoginForm />
}
