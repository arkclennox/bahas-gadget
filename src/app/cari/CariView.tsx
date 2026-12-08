'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import CariResults from './CariResults'
import type { ArticleSummary, GadgetSummary } from '@/lib/public-shared'

/** Runs the ?q search in the browser over every published article and gadget. */
export default function CariView({
  articles,
  gadgets,
}: {
  articles: ArticleSummary[]
  gadgets: GadgetSummary[]
}) {
  const q = useSearchParams().get('q') ?? ''

  useEffect(() => {
    document.title = q.trim()
      ? `"${q.trim()}" — Cari — Bahas/Gadget — Bahas Gadget`
      : 'Cari — Bahas/Gadget — Bahas Gadget'
  }, [q])

  // key resets the search box when the query changes through navigation.
  return <CariResults key={q} allArticles={articles} allGadgets={gadgets} q={q} />
}
