import './App.css'
import Header from './components/Header';
import {useProducts} from './hooks/useProducts'
import useNavItems from './hooks/useNavItems'
import Footer from './components/Footer'; 
import { Routes, Route } from 'react-router-dom';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';

function App() {
  const { isLoading, error, uniqueCategories } = useProducts();
  const navData = useNavItems(uniqueCategories);

  if (isLoading) {
    return <div>Loading Posts</div>
  }
  if (error) {
    return <div>Error: {error}</div>
  }
  return (
    <>
      <Header navItems={navData} />
        <Routes>
          <Route path='/' element={<Home />} />
        <Route path="/products/:productName" element={<ProductDetail />} />
        <Route path="/products" element={<ProductList  />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        </Routes>

      <Footer />
      
    </>
  )
}

export default App
