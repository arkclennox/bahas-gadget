'use client'

import { useSearchParams } from 'next/navigation'
import GadgetsList from './GadgetsList'
import type { GadgetSummary } from '@/lib/public-shared'

/** Applies ?category, ?brand and ?page in the browser. */
export default function GadgetsView({ gadgets }: { gadgets: GadgetSummary[] }) {
  const sp = useSearchParams()
  return (
    <GadgetsList
      gadgets={gadgets}
      category={sp.get('category') ?? undefined}
      brand={sp.get('brand') ?? undefined}
      page={sp.get('page') ?? undefined}
    />
  )
}
