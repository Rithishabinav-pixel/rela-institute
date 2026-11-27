import { redirect } from 'next/navigation'

// The official Rela Institute sitemap lists this exact (misspelled) URL —
// "infrastucture" rather than "infrastructure" — for Endocrine Surgery's
// Infrastructure & Technology page. The canonical, correctly-spelled page
// lives at ../infrastructure-and-technology; this route exists only so the
// official sitemap URL resolves instead of 404ing, by redirecting there.
export default function Page() {
  redirect('/department/endocrine-surgery/infrastructure-and-technology')
}
