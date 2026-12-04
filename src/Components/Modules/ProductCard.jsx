import { useContext } from "react";
import { CartContext } from "../../Context/CartProvider";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <article className="group flex min-w-0 flex-col text-center">
      <div className="group/image relative w-full overflow-hidden rounded-lg bg-gray-50">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image?.trim()}
            alt={product.title}
            loading="lazy"
            className="block aspect-auto w-full object-cover object-center transition-transform duration-500 group-hover/image:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className="absolute bottom-2 left-2 right-2 translate-y-full rounded-lg bg-gray-700 px-4 py-3 text-sm font-bold text-white opacity-0 shadow-md transition-all duration-300 group-hover/image:translate-y-0 group-hover/image:opacity-100 hover:bg-gray-900 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          Add to Cart
        </button>
      </div>

      <Link to={`/product/${product.id}`}>
        <h2 className="mt-4 min-h-12 w-full line-clamp-2 text-sm leading-6">
          {product.title}
        </h2>
      </Link>

      <p className="mt-2 w-full text-sm font-semibold">{product.price}</p>
    </article>
  );
};

export default ProductCard;
