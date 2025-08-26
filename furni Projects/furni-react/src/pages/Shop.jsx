import React, { useEffect, useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import AddToCartButton from "../components/AddToCartButton";

function Shop() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.log("Error", err));
  }, []);

  const filterByCategory = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  };

  return (
    <div className="px-4 lg:px-10 py-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Filter */}
        <aside className="md:col-span-1 bg-gray-100 p-6 rounded-xl h-fit shadow-md md:sticky md:top-20">
          <h2 className="text-lg font-semibold mb-4">Filter by Category</h2>
          <div className="flex flex-col gap-3">
            {["all", "gaming", "gaming-sofa", "office", "Nordic-chair"].map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-md text-left sm:text-[10px] xl:text-sm ${
                  selectedCategory === cat
                    ? "bg-[#3B5D50] text-white"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
                onClick={() => filterByCategory(cat)}
              >
                {cat === "all"
                  ? "All"
                  : cat === "gaming"
                  ? "Gaming Chair"
                  : cat === "gaming-sofa"
                  ? "Gaming Sofa"
                  : cat === "office"
                  ? "Office Chair"
                  : "Nordic Chair"}
              </button>
            ))}
          </div>
        </aside>

        {/* Products Grid */}
        <section className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="group relative text-center cursor-pointer rounded-xl p-4 transition-colors duration-300 hover:bg-[#DCE5E4]"
            >
              <div className="overflow-hidden rounded-md">
                <Link to={`/productdetails/${item.id}`}>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-[230px] h-[230px] mx-auto transition-transform duration-300 ease-in-out group-hover:scale-105"
                  />
                </Link>
              </div>
              <div className="mt-4 font-semibold">{item.title}</div>
              <div className="text-gray-700 mb-2">{item.price}</div>

              {/* AddToCartButton */}
              <div className="opacity-0 group-hover:opacity-100 mt-2">
                <AddToCartButton
                  product={item}
                  className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg shadow-md hover:bg-gray-800 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <FiShoppingCart /> 
                </AddToCartButton>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

export default Shop;
