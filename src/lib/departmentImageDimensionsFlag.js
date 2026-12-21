// Temporary department image dimension label feature - central on/off switch.
// See src/app/components/DepartmentComponents/DepartmentImageDimensions/ for
// the label component this gates, and .env.example for the flag itself.
//
// NEXT_PUBLIC_* vars are inlined at build time, so:
// - `next dev`: changing .env requires restarting the dev server.
// - production: changing .env requires a rebuild (`npm run build`).
export const SHOW_DEPARTMENT_IMAGE_DIMENSIONS =
  process.env.NEXT_PUBLIC_SHOW_DEPARTMENT_IMAGE_DIMENSIONS === 'true'
