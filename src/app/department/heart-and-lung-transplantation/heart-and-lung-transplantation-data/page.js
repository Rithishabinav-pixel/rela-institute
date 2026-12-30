import { canonicalUrl } from '@/lib/seo'
import Client from './client';

export const metadata = {
  title: "Heart and Lung Transplantation Data - Rela Hospital",
  description: "Heart and Lung Transplantation Data Year Lung Transplants Heart Transplants 2021 0 3 2022 0 3 2023 2 1 2024 1 2 2025 1 0",
  alternates: { canonical: canonicalUrl('/department/heart-and-lung-transplantation/heart-and-lung-transplantation-data') },
}

export default function Page() {
  return <Client />;
}
