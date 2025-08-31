import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/navbar/navbar.jsx'
import ShopCategory from './pages/ShopCategory.jsx'
import Shop from './pages/shop.jsx'
import Footer from './components/footer/Footer.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'  
import LoginSignup from './pages/LoginSignup.jsx'
import men_banner from './components/assets/banner_mens.png'
import women_banner from './components/assets/banner_women.png'
import kids_banner from './components/assets/banner_kids.png'

function AppContent() {
  const location = useLocation(); 
  const hideFooterRoutes = ["/login", "/signup"];

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/mens" element={<ShopCategory banner={men_banner} category="men" />} />
        <Route path="/womens" element={<ShopCategory banner={women_banner} category="women" />} />
        <Route path="/kids" element={<ShopCategory banner={kids_banner} category="kid" />} />


       <Route path="/product/:productId" element={<Product />} />


        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<LoginSignup />} />
      </Routes>

      {!hideFooterRoutes.includes(location.pathname) && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
