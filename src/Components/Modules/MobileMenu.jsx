import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className=" md:hidden text-2xl">
        <button onClick={() => setIsOpen(!isOpen)}>
          <Menu size={28} />
        </button>

        {isOpen && (
          <div className="fixed inset-0 w-64 z-60 bg-white p-5">
            <div className=" flex items-center justify-between mb-6">
              <h1 className=" text-black text-2xl font-bold tracking-tight pr-5">
                SHEGLAM
              </h1>
              <button onClick={() => setIsOpen(false)}>
                <X size={20} color="black" />
              </button>
            </div>

            <ul className="text-l bg-white text-black rounded-lg flex flex-col gap-2">
              <li className=" p-2">
                <NavLink to="/new">New</NavLink>
              </li>
              <li className="p-2">
                <NavLink to="/sale">Sale</NavLink>
              </li>

              <li className="p-2">
                <NavLink to="/collection">Collection</NavLink>
              </li>

              <li className="p-2">
                <NavLink to="/about">about</NavLink>
              </li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default MobileMenu;
