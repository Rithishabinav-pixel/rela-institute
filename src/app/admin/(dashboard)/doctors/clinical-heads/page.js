import Link from 'next/link'
import { listClinicalHeadsAdmin } from '@/lib/clinical-heads'
import ClinicalHeadsClient from './ClinicalHeadsClient'
import style from '../doctors.module.css'

export const metadata = {
  title: 'Clinical Heads — Admin',
}

export default async function ClinicalHeadsPage() {
  const { doctors, departments } = await listClinicalHeadsAdmin()

  return (
    <>
      <div className={style.pageHeader}>
        <h1 className={style.pageTitle}>Clinical Heads</h1>
        <Link href="/admin/doctors" className={style.secondaryButton}>
          Back to Doctors
        </Link>
      </div>
      <ClinicalHeadsClient doctors={doctors} departments={departments} />
    </>
  )
}
