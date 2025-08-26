import { useAuth } from "../context/AuthContext";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";

const AddToCartButton = ({ product, className, children }) => {
  const { user } = useAuth();
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login"); 
      return;
    }
    addToCart(product); 
  };

  return (
    <div className="text-center flex justify-center  items-center">
      <button
        onClick={handleAddToCart}
        className="w-full sm:w-auto flex justify-center items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition-colors duration-300 font-medium"
      >
        <FiShoppingCart className="text-lg" /> Add to Cart
      </button>
    </div>
   
  );
};

export default AddToCartButton;
