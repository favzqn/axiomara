import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/app/components/Layout'
import ErrorBoundary from '@/app/components/ErrorBoundary'
import PageLoader from '@/app/components/PageLoader'
import Home from '@/app/pages/Home'

const Sets = lazy(() => import('@/app/pages/Sets'))
const Logic = lazy(() => import('@/app/pages/Logic'))
const BooleanPage = lazy(() => import('@/app/pages/Boolean'))
const CombinatoricsPage = lazy(() => import('@/app/pages/Combinatorics'))
const RelationsPage = lazy(() => import('@/app/pages/Relations'))
const FunctionsPage = lazy(() => import('@/app/pages/Functions'))
const InductionPage = lazy(() => import('@/app/pages/Induction'))
const PigeonholePage = lazy(() => import('@/app/pages/Pigeonhole'))
const InclusionExclusionPage = lazy(() => import('@/app/pages/InclusionExclusion'))
const RecurrencePage = lazy(() => import('@/app/pages/Recurrence'))
const GraphAlgorithmsPage = lazy(() => import('@/app/pages/GraphAlgorithms'))

export default function App() {
  return (
    <Routes>
      <Route
        element={
          <ErrorBoundary>
            <Layout />
          </ErrorBoundary>
        }
      >
        <Route index element={<Home />} />
        <Route
          path="/sets"
          element={
            <Suspense fallback={<PageLoader />}>
              <Sets />
            </Suspense>
          }
        />
        <Route
          path="/logic"
          element={
            <Suspense fallback={<PageLoader />}>
              <Logic />
            </Suspense>
          }
        />
        <Route
          path="/boolean"
          element={
            <Suspense fallback={<PageLoader />}>
              <BooleanPage />
            </Suspense>
          }
        />
        <Route
          path="/combinatorics"
          element={
            <Suspense fallback={<PageLoader />}>
              <CombinatoricsPage />
            </Suspense>
          }
        />
        <Route
          path="/relations"
          element={
            <Suspense fallback={<PageLoader />}>
              <RelationsPage />
            </Suspense>
          }
        />
        <Route
          path="/functions"
          element={
            <Suspense fallback={<PageLoader />}>
              <FunctionsPage />
            </Suspense>
          }
        />
        <Route
          path="/induction"
          element={
            <Suspense fallback={<PageLoader />}>
              <InductionPage />
            </Suspense>
          }
        />
        <Route
          path="/pigeonhole"
          element={
            <Suspense fallback={<PageLoader />}>
              <PigeonholePage />
            </Suspense>
          }
        />
        <Route
          path="/inclusion-exclusion"
          element={
            <Suspense fallback={<PageLoader />}>
              <InclusionExclusionPage />
            </Suspense>
          }
        />
        <Route
          path="/recurrence"
          element={
            <Suspense fallback={<PageLoader />}>
              <RecurrencePage />
            </Suspense>
          }
        />
        <Route
          path="/graph-algorithms"
          element={
            <Suspense fallback={<PageLoader />}>
              <GraphAlgorithmsPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
