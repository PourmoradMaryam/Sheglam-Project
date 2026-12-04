import { NavLink } from "react-router-dom";
import MobileMenu from "./Modules/MobileMenu";
import {
  Home,
  Search,
  UserRound,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2,
} from "lucide-react";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../Context/CartProvider";

const Header = ({ isCategory = false, isProductDetails = false }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const {
    cart,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 610);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const headerTextColor =
    !isCategory && !isProductDetails && isScrolled
      ? "text-black"
      : "text-white";

  return (
    <header>
      <nav
        className={`fixed top-0 left-0 w-full flex justify-between items-center p-4 z-50 transition-all duration-300 ${
          isCategory || isProductDetails
            ? "bg-black text-white border-b border-white/50"
            : isScrolled
              ? "bg-white text-black shadow-sm border-b border-gray-200"
              : "bg-transparent text-white border-b border-white/50"
        }`}
      >
        <MobileMenu />

        <div className="flex items-center gap-5">
          <h1 className="text-2xl font-extrabold tracking-tight ">SHEGLAM</h1>

          <NavLink to="/">
            <Home
              size={19}
              strokeWidth={1.5}
              className={`${headerTextColor} hover:text-pink-600`}
            />
          </NavLink>
        </div>

        <ul className="hidden md:flex justify-center gap-10">
          <li>
            <NavLink
              to="/new"
              className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2 ${headerTextColor}`}
            >
              New
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/sale"
              className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2 ${headerTextColor}`}
            >
              Sale
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/collection"
              className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2 ${headerTextColor}`}
            >
              Collection
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2 ${headerTextColor}`}
            >
              about
            </NavLink>
          </li>
        </ul>

        <div className="flex gap-8 cursor-pointer">
          <div className="relative">
            {showSearch ? (
              <X
                size={20}
                className="text-white cursor-pointer"
                onClick={() => setShowSearch(false)}
              />
            ) : (
              <Search
                size={24}
                className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2  hover:text-pink-600 ${headerTextColor}`}
                onClick={() => setShowSearch(true)}
              />
            )}

            {showSearch && (
              <input
                type="text"
                placeholder="Search..."
                className="absolute text-black right-0 bg-white border rounded-lg"
              />
            )}
          </div>

          <NavLink to="/UserRound">
            <UserRound
              size={24}
              className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2  hover:text-pink-600 ${headerTextColor}`}
            />
          </NavLink>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowCart(!showCart)}
              className="relative"
            >
              <ShoppingCart
                size={24}
                className={`transition-all duration-200 hover:font-bold hover:underline underline-offset-8 decoration-2  hover:text-pink-600 ${headerTextColor}`}
              />

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-600 px-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {showCart && (
              <div className="absolute right-0 top-full mt-4 w-80 sm:w-96 rounded-lg bg-white p-4 text-black shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-bold">Your Shopping Bag</h2>

                  <button type="button" onClick={() => setShowCart(false)}>
                    <X size={22} />
                  </button>
                </div>

                {cart.length === 0 ? (
                  <p className="py-6 text-center text-gray-500">
                    Your cart is empty.
                  </p>
                ) : (
                  <>
                    <div className="max-h-80 space-y-4 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-3 border-b pb-4">
                          <img
                            src={item.image?.trim()}
                            alt={item.title}
                            className="h-20 w-20 rounded-md object-cover"
                          />

                          <div className="flex flex-1 flex-col justify-between">
                            <h3 className="text-sm font-semibold">
                              {item.title}
                            </h3>

                            <p className="text-sm">{item.price}</p>

                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => decreaseQuantity(item.id)}
                              >
                                <Minus size={16} />
                              </button>

                              <span className="text-sm font-semibold">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() => increaseQuantity(item.id)}
                              >
                                <Plus size={16} />
                              </button>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="ml-auto text-red-500"
                              >
                                <Trash2 size={17} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex justify-between font-bold">
                      <span>Subtotal:</span>

                      <span>{cartTotal.toFixed(2)}</span>
                    </div>

                    <NavLink
                      to="/shoppingcartpage"
                      onClick={() => setShowCart(false)}
                      className="mt-4 block rounded-lg bg-black py-3 text-center font-bold text-white hover:bg-gray-800"
                    >
                      VIEW CART
                    </NavLink>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
