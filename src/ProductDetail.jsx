function ProductDetail({ product, onBack }) {
  return (
    <div className="max-w-5xl mx-auto">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Orqaga
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${product.title} ${index + 1}`}
              className="w-full rounded-2xl shadow-lg"
              onError={(e) => (e.target.style.display = "none")}
            />
          ))}
        </div>

        <div>
          <h1 className="text-4xl font-bold">{product.title}</h1>
          <p className="text-5xl font-bold text-green-600 mt-4">
            ${product.price}
          </p>
          <p className="inline-block bg-gray-100 text-gray-700 px-4 py-1 rounded-full mt-4">
            {product.category.name}
          </p>

          <div className="mt-8">
            <h3 className="font-semibold text-xl mb-3">Tavsif</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="mt-10 text-sm text-gray-500">
            <p>Yaratilgan: {new Date(product.creationAt).toLocaleDateString()}</p>
            <p>Yangilangan: {new Date(product.updatedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;