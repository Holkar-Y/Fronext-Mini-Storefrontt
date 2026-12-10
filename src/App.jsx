import { BrowserRouter, Route, Routes } from "react-router-dom";
import Catalogue from './pages/Catalogue';
import ProductDetails from './pages/ProductDetails';
import Search from './pages/Search'; 

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Catalogue/> } />
        <Route path="/products/:slug" element={<ProductDetails/> } />
        <Route path="?search" element={<Search /> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
