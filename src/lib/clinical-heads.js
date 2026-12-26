import { revalidatePath, revalidateTag } from 'next/cache'
import { prisma } from './prisma.js'
import {
  CLINICAL_HEAD_ORDER,
  DOCTOR_GLOBAL_ORDER,
  clinicalHeadsCacheTag,
  doctorsInDepartmentWhere,
} from './doctors.js'

export async function listClinicalHeadsAdmin() {
  const [departments, doctors, heads] = await Promise.all([
    prisma.department.findMany({
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      select: { id: true, name: true, slug: true },
    }),
    prisma.doctor.findMany({
      orderBy: DOCTOR_GLOBAL_ORDER,
      select: { id: true, name: true, specialityId: true, departments: { select: { departmentId: true } } },
    }),
    prisma.departmentClinicalHead.findMany({
      orderBy: CLINICAL_HEAD_ORDER,
      select: { departmentId: true, doctorId: true },
    }),
  ])

  const doctorIdsByDepartment = new Map(departments.map((department) => [department.id, []]))
  for (const doctor of doctors) {
    const departmentIds = new Set([doctor.specialityId, ...doctor.departments.map((link) => link.departmentId)])
    for (const departmentId of departmentIds) {
      doctorIdsByDepartment.get(departmentId)?.push(doctor.id)
    }
  }

  const headIdsByDepartment = new Map(departments.map((department) => [department.id, []]))
  for (const head of heads) {
    headIdsByDepartment.get(head.departmentId)?.push(head.doctorId)
  }

  return {
    doctors: doctors.map((doctor) => ({ id: doctor.id, name: doctor.name })),
    departments: departments.map((department) => {
      const doctorIds = doctorIdsByDepartment.get(department.id)
      const eligible = new Set(doctorIds)

      return {
        id: department.id,
        name: department.name,
        slug: department.slug,
        doctorIds,
        clinicalHeadIds: headIdsByDepartment.get(department.id).filter((doctorId) => eligible.has(doctorId)),
      }
    }),
  }
}

function validationError(message) {
  const error = new Error(message)
  error.validation = true
  return error
}

export async function saveDepartmentClinicalHeadsAdmin(departmentId, doctorIds) {
  const id = Number(departmentId)
  if (!Number.isInteger(id) || id <= 0) {
    throw validationError('A valid department is required')
  }

  if (!Array.isArray(doctorIds)) {
    throw validationError('doctorIds must be an array')
  }

  const ids = doctorIds.map((doctorId) => Number(doctorId))
  if (ids.some((doctorId) => !Number.isInteger(doctorId) || doctorId <= 0)) {
    throw validationError('doctorIds must contain valid doctor IDs')
  }

  if (new Set(ids).size !== ids.length) {
    throw validationError('A doctor can only be added once as a Clinical Head for the same department')
  }

  const department = await prisma.$transaction(async (tx) => {
    const found = await tx.department.findUnique({ where: { id }, select: { id: true, slug: true } })
    if (!found) {
      throw validationError('This department no longer exists. Reload the page and try again.')
    }

    if (ids.length > 0) {
      const eligible = await tx.doctor.findMany({
        where: { AND: [{ id: { in: ids } }, doctorsInDepartmentWhere(id)] },
        select: { id: true },
      })
      const eligibleIds = new Set(eligible.map((doctor) => doctor.id))
      const invalid = ids.filter((doctorId) => !eligibleIds.has(doctorId))
      if (invalid.length > 0) {
        throw validationError(
          'One or more selected doctors no longer exist or are not associated with this department. Reload the page and try again.'
        )
      }
    }

    await tx.departmentClinicalHead.deleteMany({ where: { departmentId: id, doctorId: { notIn: ids } } })

    for (const [index, doctorId] of ids.entries()) {
      await tx.departmentClinicalHead.upsert({
        where: { departmentId_doctorId: { departmentId: id, doctorId } },
        create: { departmentId: id, doctorId, sortOrder: index },
        update: { sortOrder: index },
      })
    }

    return found
  })

  if (department.slug) {
    revalidateTag(clinicalHeadsCacheTag(department.slug), { expire: 0 })
    revalidatePath(`/department/${department.slug}/team`)
  }

  const saved = await prisma.departmentClinicalHead.findMany({
    where: { departmentId: id },
    orderBy: CLINICAL_HEAD_ORDER,
    select: { doctorId: true },
  })

  return { departmentId: id, clinicalHeadIds: saved.map((head) => head.doctorId) }
}
