import { Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

// Storefront pages
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Placeholder from './pages/Placeholder.jsx';

// Admin
import AdminLayout from './admin/AdminLayout.jsx';
import Dashboard from './admin/pages/Dashboard.jsx';
import ProductsList from './admin/pages/ProductsList.jsx';
import ProductForm from './admin/pages/ProductForm.jsx';
import Orders from './admin/pages/Orders.jsx';
import OrderDetail from './admin/pages/OrderDetail.jsx';
import Customers from './admin/pages/Customers.jsx';
import Settings from './admin/pages/Settings.jsx';

/**
 * App — two top-level shells:
 *
 *   /admin/*       → AdminLayout (sidebar + topbar, no storefront chrome)
 *   everything else → Storefront (sticky public navbar + footer)
 */
export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Admin tree */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductsList />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id" element={<ProductForm />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetail />} />
          <Route path="customers" element={<Customers />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Storefront tree */}
        <Route element={<Storefront />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Placeholder title="Page not found" />} />
        </Route>
      </Routes>
    </>
  );
}

/**
 * Storefront shell — Navbar / Footer chrome with animated route transitions.
 */
function Storefront() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-cream text-charcoal-800">
      <Navbar />
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
