import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import ScrollToTop from './ScrollToTop.jsx'

// Shared shell for every route: nav, page content, footer, and the
// floating scroll-to-top button. Cart drawer lives inside Navbar since
// it's triggered from the cart icon there.
export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-warmblack">
      <Navbar />
      <ScrollToTop />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
