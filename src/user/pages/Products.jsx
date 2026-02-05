import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../component/Layout";
import ProductCard from "../component/ProductCard";
import { ProductContext } from "../../context/Product_context";
import { Mycontext } from "../../context/Cart_context";

function Products() {
  const [search_item, set_search_item] = useState("");
  const [filter_items, set_filter_items] = useState([]);
  const navigate = useNavigate();

  const {
    products: filteredProducts,
    sortByPrice,
    filterByPrice,
  } = useContext(ProductContext);

  const { add_to_cart, cart_item } = useContext(Mycontext);

  // ✅ show all products initially
  useEffect(() => {
    set_filter_items(filteredProducts);
  }, [filteredProducts]);

  // ✅ live search logic
  useEffect(() => {
    const filtered = filteredProducts.filter((product) =>
      product.name.toLowerCase().includes(search_item.toLowerCase())
    );
    set_filter_items(filtered);
  }, [search_item, filteredProducts]);

  // ✅ search box handler
  function search_product(e) {
    set_search_item(e.target.value);
  }

  return (
    <div className="home">
      <Layout>
        <div className="max-w-screen">
          <h1 className="text-center mt-5 text-4xl py-5 mx-1 font-bold mb-10 bg-gray-50 shadow-lg">
            All Products
          </h1>

          {/* 🔍 Search box */}
          <div className="flex justify-end pr-20 mb-5">
            <input
              onChange={search_product}
              value={search_item}
              type="text"
              placeholder="Search Item"
              className=" w-2/10 hover:w-4/10 delay-500 hover:py-1 border ease-in-out text-lg px-3 transition-all duration-600"
            />
          </div>

          {/* ⚙️ Filters */}
          <div className="flex py-5 px-8 gap-x-10 items-center">
            <select
              className="text-start text-sm font-semibold px-3 border border-gray-800"
              onChange={(e) => filterByPrice(Number(e.target.value))}
            >
              <option value="">Price</option>
              <option value="200">Less than 200</option>
              <option value="500">Less than 500</option>
              <option value="600">Less than 600</option>
            </select>

            <select
              className="font-semibold text-start text-sm px-10 border border-gray-800"
              onChange={(e) => sortByPrice(e.target.value)}
            >
              <option value="default">Sort by</option>
              <option value="asc">Price: Low → High</option>
              <option value="desc">Price: High → Low</option>
            </select>
          </div>

          {/* 🧾 Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-y-13 px-5">
            {filter_items.length > 0 ? (
              filter_items.map((product) => (
                <div
                  key={product.id}
                
                  className="cursor-pointer hover:scale-105 transition-transform"
                >
                  <ProductCard
                    name={product.name}
                    price={product.price}
                    description={product.description}
                    image={product.image}
                    set_cart_item={add_to_cart}
                    cart_item={cart_item}
                    product={product}
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 text-lg">
                No products found
              </p>
            )}
          </div>
        </div>
      </Layout>
    </div>
  );
}

export default Products;
