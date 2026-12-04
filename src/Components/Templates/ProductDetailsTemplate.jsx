import Header from "../Header";
import { useContext } from "react";
import { CartContext } from "../../Context/CartProvider";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
const ProductDetailsTemplate = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const response = await fetch(`http://localhost:3001/products/${id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }

      return response.json();
    },
  });

  if (isLoading) {
    return <p className="pt-32 text-center">Loading product...</p>;
  }

  if (isError || !product) {
    return <p className="pt-32 text-center">Product not found.</p>;
  }

  const handleAddToCart = () => {
    addToCart(product);
  };
  return (
    <>
      <Header isProductDetails={true} />

      <div className="min-h-screen bg-white px-5 py-32 text-black">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 items-center md:grid-cols-2">
          <div>
            <img
              src={product.image?.trim()}
              alt={product.title}
              className="w-full rounded-lg object-cover"
            />
          </div>

          <div className="flex flex-col gap-5">
            <h1 className="text-3xl font-bold">{product.title}</h1>

            <p className="text-xl font-semibold">{product.price}</p>
            <p>color : {product.color}</p>
            <p className="text-gray-500">
              Category: {product.category}
              {product.subcategory}
            </p>

            <p className="text-gray-600">{product.about}</p>

            <button
              type="button"
              onClick={handleAddToCart}
              className=" bottom-2 left-2 right-2 rounded-lg bg-black px-4 py-3 text-sm font-bold text-white"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetailsTemplate;
