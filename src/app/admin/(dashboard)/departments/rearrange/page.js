import Link from 'next/link'
import { listDepartmentsForRearrangeAdmin } from '@/lib/departments'
import DepartmentsRearrangeClient from './DepartmentsRearrangeClient'
import style from '../departments.module.css'

export const metadata = {
  title: 'Rearrange Departments — Admin',
}

export default async function RearrangeDepartmentsPage() {
  const departments = await listDepartmentsForRearrangeAdmin()

  return (
    <>
      <div className={style.pageHeader}>
        <h1 className={style.pageTitle}>Rearrange Departments</h1>
        <Link href="/admin/departments" className={style.secondaryButton}>
          Back to Departments
        </Link>
      </div>
      <DepartmentsRearrangeClient initial={departments} />
    </>
  )
}
