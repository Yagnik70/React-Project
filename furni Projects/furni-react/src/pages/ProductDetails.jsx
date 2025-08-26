import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { TbTruckDelivery } from "react-icons/tb";
import { FaBoxOpen } from "react-icons/fa";
import { IoTrophy } from "react-icons/io5";
import { MdGTranslate } from "react-icons/md";
import AddToCartButton from "../components/AddToCartButton";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => {
        const prod = data.find((p) => p.id === parseInt(id));
        setProduct(prod);
        if (prod?.images?.length) {
          setSelectedImage(prod.images[0]);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) return <p className="text-center py-10">Loading...</p>;

  const images = product.images || [product.image];

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 xl:px-10 lg:flex gap-10">
      {/* Images Section */}
      <div className="lg:w-1/2">
        <div className="w-full h-[420px] flex items-center justify-center rounded-2xl mb-6">
          <img
            src={selectedImage}
            alt={product.title}
            className="max-h-full max-w-full object-contain rounded-lg"
          />
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(img)}
              className="w-24 h-24 flex-shrink-0 flex items-center justify-center rounded-xl hover:scale-105 transition-transform"
            >
              <img
                src={img}
                alt={`${product.title} ${idx}`}
                className="max-h-full max-w-full object-contain rounded-md"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Details Section */}
      <div className="lg:w-1/2 mt-8 lg:mt-0">
        <h1 className="text-4xl font-bold mb-4 text-gray-900">{product.title}</h1>

        <div className="flex items-center gap-3 mb-3">
          <p className="text-3xl font-semibold text-green-600">₹{product.price}</p>
          <del className="text-lg text-gray-500">₹{product.sellPrice}</del>
          <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full">
            {product.offer}
          </span>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
            In Stock
          </span>
          <span className="text-yellow-500 font-medium">⭐ {product.rating} Reviews</span>
        </div>

        <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

        {/* Features */}
        <div className="border rounded-2xl m-2 border-gray-300 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col justify-center items-center gap-3 rounded-xl p-4">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex justify-center items-center">
              <TbTruckDelivery className="text-4xl text-gray-700" />
            </div>
            <div className="text-[#3B5D50] font-semibold text-sm sm:text-base">
              Free Delivery
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-3 rounded-xl p-4">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex justify-center items-center">
              <FaBoxOpen className="text-4xl text-gray-700" />
            </div>
            <div className="text-[#3B5D50] font-semibold text-sm sm:text-base">
              10 days Replacement
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-3 rounded-xl p-4">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex justify-center items-center">
              <IoTrophy className="text-4xl text-gray-700" />
            </div>
            <div className="text-[#3B5D50] font-semibold text-sm sm:text-base">Top Brand</div>
          </div>
          <div className="flex flex-col justify-center items-center gap-3 rounded-xl p-4">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex justify-center items-center">
              <MdGTranslate className="text-4xl text-gray-700" />
            </div>
            <div className="text-[#3B5D50] font-semibold text-sm sm:text-base">Secure transaction</div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 mt-10">
          <Link
            to="/shop"
            className="w-full sm:w-auto flex justify-center items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-colors duration-300 font-medium"
          >
            Back to Shop
          </Link>

          {/* Login-protected Add to Cart Button */}
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
