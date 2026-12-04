import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";

const Products = () => {
  const [products, setProducts] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [newProduct, setNewProduct] = useState({
    id: "",
    title: "",
    price: "",
    color: "",
    netContent: "",
    category: "",
    subcategory: "",
    about: "",
    image: "",
  });

  const {
    data: productsData = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/products");
      return response.json();
    },
  });

  useEffect(() => {
    setProducts(productsData);
  }, [productsData]);

  const handleChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      ...newProduct,
      "Net Content": newProduct.netContent,
    };

    delete product.netContent;

    const response = await fetch("http://localhost:3001/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    if (response.ok) {
      const savedProduct = await response.json();

      setProducts([...products, savedProduct]);

      setNewProduct({
        id: "",
        title: "",
        price: "",
        color: "",
        netContent: "",
        category: "",
        subcategory: "",
        about: "",
        image: "",
      });

      setShowForm(false);
    }
  };

  const handleDelete = async (id) => {
    const response = await fetch(`http://localhost:3001/products/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      setProducts(products.filter((product) => product.id !== id));
    }
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error loading products!</p>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Products Management</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg"
        >
          Add Product
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="border border-pink-500 p-5 rounded-xl mb-6 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="id"
            value={newProduct.id}
            onChange={handleChange}
            placeholder="Product ID"
            className="border border-pink-500 p-2 rounded w-full"
          />

          <input
            name="title"
            value={newProduct.title}
            onChange={handleChange}
            placeholder="Product Title"
            className="border border-pink-300 p-2 rounded"
            required
          />

          <input
            name="price"
            value={newProduct.price}
            onChange={handleChange}
            placeholder="Price (Example: $9.49)"
            className="border border-pink-300 p-2 rounded"
            required
          />

          <input
            name="color"
            value={newProduct.color}
            onChange={handleChange}
            placeholder="Color"
            className="border border-pink-300 p-2 rounded"
          />

          <input
            name="netContent"
            value={newProduct.netContent}
            onChange={handleChange}
            placeholder="Net Content"
            className="border border-pink-300 p-2 rounded"
          />

          <input
            name="category"
            value={newProduct.category}
            onChange={handleChange}
            placeholder="Category"
            className="border border-pink-300 p-2 rounded"
          />

          <input
            name="subcategory"
            value={newProduct.subcategory}
            onChange={handleChange}
            placeholder="Subcategory"
            className="border border-pink-300 p-2 rounded"
          />

          <input
            name="image"
            value={newProduct.image}
            onChange={handleChange}
            placeholder="Image Path"
            className="border border-pink-300 p-2 rounded"
          />

          <textarea
            name="about"
            value={newProduct.about}
            onChange={handleChange}
            placeholder="About Product"
            className="border border-pink-300 p-2 rounded md:col-span-2"
          />

          <button
            type="submit"
            className="bg-pink-500 text-white p-2 rounded-lg md:col-span-2"
          >
            Save Product
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-pink-500">
          <thead>
            <tr className="bg-pink-100">
              <th className="border border-pink-500 p-3">Image</th>
              <th className="border border-pink-500 p-3">Title</th>
              <th className="border border-pink-500 p-3">Price</th>
              <th className="border border-pink-500 p-3">Color</th>
              <th className="border border-pink-500 p-3">Category</th>
              <th className="border border-pink-500 p-3">Subcategory</th>
              <th className="border border-pink-500 p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="text-center">
                <td className="border border-pink-500 p-3">
                  <img
                    src={product.image.trim()}
                    alt={product.title}
                    className="w-16 h-16 object-cover mx-auto"
                  />
                </td>

                <td className="border border-pink-500 p-3">{product.title}</td>

                <td className="border border-pink-500 p-3">{product.price}</td>

                <td className="border border-pink-500 p-3">{product.color}</td>

                <td className="border border-pink-500 p-3">
                  {product.category}
                </td>

                <td className="border border-pink-500 p-3">
                  {product.subcategory}
                </td>

                <td className="border border-pink-500 p-3">
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="text-pink-500 hover:text-red-500"
                  >
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
