
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "../pages/Home";
import About from "../pages/About";
import New from "../pages/New";
import Sale from "../pages/Sale";
import Collection from "../pages/Collection";
import ShoppingCartPage from "../pages/ShoppingCartPage";
import Layout from "./Layout/Layout";
import { UserRound } from "lucide-react";
import FaceProducts from "../pages/FaceProducts";
import ProductDetails from "../pages/ProductDetails";
import CartProvider from "../Context/CartProvider";

import AdminLayout from "../Admin/AdminLayout";
import Dashboard from "../Admin/Dashboard";
import Products from "../Admin/Products";
import Users from "../Admin/Users";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Router>

          <Routes>

            
            <Route path="/" element={<Layout><Home /></Layout>}/>

            <Route path="/new" element={<Layout><New /></Layout> }/>

            <Route path="/sale"element={<Layout><Sale /></Layout>}/>

            <Route path="/about"element={<Layout><About /></Layout>}/>

            <Route path="/collection"element={<Layout><Collection /></Layout>}/>

            <Route path="/userround"element={<Layout><UserRound /></Layout>}/>

            <Route path="/shoppingcartpage"element={<Layout><ShoppingCartPage /></Layout>}/>

            <Route path="/category/face"element={<Layout><FaceProducts /></Layout>}/>
            
            <Route path="/product/:id"element={<Layout><ProductDetails /></Layout>}/>


           
              <Route path="/admin" element={<AdminLayout />}>

              <Route index element={<Dashboard />} />

              <Route path="products" element={<Products />} />

              <Route path="users" element={<Users />} />

            </Route>

          </Routes>

        </Router>
      </CartProvider>
    </QueryClientProvider>
  );
};

export default App;
