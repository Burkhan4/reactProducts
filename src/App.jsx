import { useState } from "react";
import Navbar from "./Navbar";
import ProductList from "./Product";
import ProductDetail from "./ProductDetail";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Navbar onHome={() => setSelectedProduct(null)} />
      <div className="container mx-auto px-4 py-8">
        {selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onBack={() => setSelectedProduct(null)} 
          />
        ) : (
          <ProductList onSelect={setSelectedProduct} />
        )}
      </div>
    </>
  );
}

export default App;