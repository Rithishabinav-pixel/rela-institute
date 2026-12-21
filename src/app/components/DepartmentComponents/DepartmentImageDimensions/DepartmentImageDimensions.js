import { SHOW_DEPARTMENT_IMAGE_DIMENSIONS } from '@/lib/departmentImageDimensionsFlag'
import style from './DepartmentImageDimensions.module.css'

// Temporary department image dimension label. Purely presentational (no
// hooks, no browser APIs) so it renders identically from a Server or a
// Client Component parent, with nothing for hydration to disagree on.
//
// `sizes` is an ordered list of { width, height } pairs - desktop first,
// mobile (and tablet, if distinct) below it - rendered as plain numbers
// with no labels, so pass only sizes that are actually fixed/recommended.
//
// To remove this feature entirely later: delete this component's folder,
// delete src/lib/departmentImageDimensionsFlag.js, remove the
// NEXT_PUBLIC_SHOW_DEPARTMENT_IMAGE_DIMENSIONS line from .env/.env.example,
// and remove every <DepartmentImageDimensions .../> usage (each is marked
// with a "Temporary department image dimension label" comment).
export default function DepartmentImageDimensions({ sizes }) {
  if (!SHOW_DEPARTMENT_IMAGE_DIMENSIONS) return null
  if (!sizes || sizes.length === 0) return null

  return (
    <span className={style.dimensionLabel}>
      {sizes.map((size, index) => (
        <span className={style.dimensionLine} key={index}>
          {size.width} &times; {size.height}
        </span>
      ))}
    </span>
  )
}
