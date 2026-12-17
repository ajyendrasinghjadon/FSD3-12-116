
import { useState, useEffect } from "react";

const ProductList19 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-indigo-600">
            ShopZone.
          </h1>

          <div className="hidden sm:block text-sm text-gray-500">
            Discover products you'll love
          </div>

          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700">
            Cart 🛒
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Trending Products
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Explore our latest collection
            </p>
          </div>

          <span className="text-sm text-gray-500">
            {products.length} Products
          </span>
        </div>

        {loading ? (
          <p className="text-center py-20 text-gray-500">
            Loading products...
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {products.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition duration-300"
              >

                {/* Product Image */}
                <div className="relative bg-gray-50 h-60 flex items-center justify-center p-5">

                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-md">
                    {Math.round(item.discountPercentage)}% OFF
                  </span>

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain group-hover:scale-105 transition duration-300"
                  />

                </div>

                {/* Product Details */}
                <div className="p-4">

                  <p className="text-xs uppercase tracking-wider text-indigo-600 font-semibold mb-2">
                    {item.category}
                  </p>

                  <h3 className="font-semibold text-gray-800 text-base truncate">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 line-clamp-2 min-h-10">
                    {item.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-3">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium text-gray-700">
                      {item.rating}
                    </span>
                    <span className="text-xs text-gray-400">
                      ({item.stock} in stock)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-xl font-bold text-gray-900">
                      ${item.price}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      $
                      {(
                        item.price /
                        (1 - item.discountPercentage / 100)
                      ).toFixed(2)}
                    </span>
                  </div>

                  {/* Add to Cart */}
                  <button className="w-full mt-4 bg-indigo-600 text-white py-2.5 rounded-lg font-semibold hover:bg-indigo-700 active:scale-95 transition">
                    Add to Cart
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}

      </main>
    </div>
  );
};

export default ProductList19;
