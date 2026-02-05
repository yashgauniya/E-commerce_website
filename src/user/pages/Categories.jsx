import React, { useContext, useState } from "react";
import Layout from "../component/Layout";
import { ProductContext } from "../../context/Product_context";
import CategoryCard from "../component/CategoryCard";

function Categories() {
  const { products, transitional_products, online_exclusive_products } =
    useContext(ProductContext);

  // 🔖 State for Active Filter
  const [activeCategory, setActiveCategory] = useState("all");

  // 🧠 Filter Logic
  const getFilteredProducts = () => {
    switch (activeCategory) {
      case "transitional":
        return transitional_products;
      case "exclusive":
        return online_exclusive_products;
      default:
        return products;
    }
  };

  const filteredProducts = getFilteredProducts();

  return (
    <Layout>
      {/* 🏷️ Page Header */}
      <div className="bg-gray-50 py-8 shadow-md mb-10">
        <h1 className="text-center text-4xl font-bold text-gray-800 tracking-tight">
          Categories
        </h1>
        <p className="text-center text-gray-500 mt-2">
          Explore our exclusive product collections
        </p>
      </div>

      {/* 🧭 Filter Bar */}
      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {[
          { key: "all", label: "All" },
          { key: "transitional", label: "Transitional Fashion" },
          { key: "exclusive", label: "Online Exclusive" },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
              activeCategory === key
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-indigo-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 🧱 Product Grid */}
      <div className="px-5 sm:px-10 md:px-16 pb-20">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, i) => (
              <CategoryCard key={i} image={product.image} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-500 text-xl">
            No products found in this category.
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Categories;
