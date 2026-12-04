import { useContext } from "react";
import { CartContext } from "../../Context/CartProvider";
import { Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const ShoppingCartPageTemplate = () => {
  const {
    cart,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-white px-5 py-28 text-black">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-10 text-3xl font-bold">Your Shopping Bag</h1>

        {cart.length === 0 ? (
          <div className="py-20 text-center">
            <h2 className="mb-4 text-xl font-semibold">Your cart is empty</h2>

            <Link
              to="/"
              className="inline-block rounded-lg bg-black px-8 py-3 font-bold text-white hover:bg-gray-800"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-5 border-b pb-6 sm:flex-row"
                >
                  <img
                    src={item.image?.trim()}
                    alt={item.title}
                    className="h-36 w-36 rounded-lg object-cover"
                  />

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-semibold">{item.title}</h2>

                      <p className="mt-2 text-gray-600">{item.price}</p>
                    </div>

                    <div className="mt-5 flex items-center gap-5">
                      <div className="flex items-center gap-4 rounded-lg border p-2">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          <Minus size={16} />
                        </button>

                        <span className="font-semibold">{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-lg border p-6">
              <h2 className="mb-6 text-xl font-bold">Order Summary</h2>

              <div className="mb-4 flex justify-between">
                <span>Items:</span>
                <span>{cartCount}</span>
              </div>

              <div className="mb-6 flex justify-between border-b pb-5">
                <span>Subtotal:</span>

                <span className="font-bold">${cartTotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>

                <span>${cartTotal.toFixed(2)}</span>
              </div>

              <button
                type="button"
                className="mt-8 w-full rounded-lg bg-black py-4 font-bold text-white transition hover:bg-gray-800"
              >
                CHECKOUT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCartPageTemplate;
