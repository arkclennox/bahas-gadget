'use client'

import { useSearchParams } from 'next/navigation'
import ArticlesList from './ArticlesList'
import type { ArticleSummary } from '@/lib/public-shared'

/** Applies ?category and ?page in the browser. */
export default function ArticlesView({ articles }: { articles: ArticleSummary[] }) {
  const sp = useSearchParams()
  return (
    <ArticlesList
      articles={articles}
      category={sp.get('category') ?? undefined}
      page={sp.get('page') ?? undefined}
    />
  )
}
