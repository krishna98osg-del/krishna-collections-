import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './components/Layout.jsx'
import Loader from './components/Loader.jsx'
import { pageTransition } from './utils/animations.js'

// Dynamic import — Home is code-split into its own chunk so the initial
// bundle stays small on first paint (important on a 4GB RAM machine).
const Home = lazy(() => import('./pages/Home.jsx'))
const Shop = lazy(() => import('./pages/Shop.jsx'))
const Categories = lazy(() => import('./pages/Categories.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const ProductDetails = lazy(() => import('./pages/ProductDetails.jsx'))
const Cart = lazy(() => import('./pages/Cart.jsx'))
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'))
const Checkout = lazy(() => import('./pages/Checkout.jsx'))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const Terms = lazy(() => import('./pages/Terms.jsx'))
const ReturnPolicy = lazy(() => import('./pages/ReturnPolicy.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper>
                  <Home />
                </PageWrapper>
              </Suspense>
            }
          />

          {/* Fully built pages */}
          <Route
            path="/shop"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Shop /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/categories"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Categories /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><About /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Contact /></PageWrapper>
              </Suspense>
            }
          />

          {/* Every route below is now a fully built page */}
          <Route
            path="/product/:id"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><ProductDetails /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/wishlist"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Wishlist /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/cart"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Cart /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/checkout"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Checkout /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/order-success"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><OrderSuccess /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/faq"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><FAQ /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><PrivacyPolicy /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/terms"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><Terms /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="/return-policy"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><ReturnPolicy /></PageWrapper>
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<Loader />}>
                <PageWrapper><NotFound /></PageWrapper>
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}
