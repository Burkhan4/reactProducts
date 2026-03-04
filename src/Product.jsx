import { useState, useEffect } from "react";

function ProductList({ onSelect }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-center text-xl">Yuklanmoqda...</p>;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8 text-center">Mahsulotlar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
            onClick={() => onSelect(product)}
          >
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-48 object-cover"
              onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg line-clamp-2">{product.title}</h3>
              <p className="text-2xl font-bold text-green-600 mt-2">
                ${product.price}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {product.category.name}
              </p>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
                Batafsil ko‘rish
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;