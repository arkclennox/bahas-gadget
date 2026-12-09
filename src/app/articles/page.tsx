import { Suspense } from 'react'
import Navbar from '@/components/Navbar'
import TopRail from '@/components/TopRail'
import Footer from '@/components/Footer'
import { getArticleSummaries } from '@/lib/public-data'
import ArticlesList from './ArticlesList'
import ArticlesView from './ArticlesView'

export default async function ArticlesPage() {
  const articles = await getArticleSummaries()

  return (
    <>
      <TopRail />
      <Navbar />
      {/* The static HTML holds the unfiltered first page; filters apply in the browser. */}
      <Suspense fallback={<ArticlesList articles={articles} />}>
        <ArticlesView articles={articles} />
      </Suspense>
      <Footer />
    </>
  )
}
