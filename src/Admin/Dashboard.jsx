import { useQuery } from "@tanstack/react-query";

const Dashboard = () => {
  const {
    data: products = [],
    isLoading: productsLoading,
    isError: productsError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/products");
      return response.json();
    },
  });

  const {
    data: users = [],
    isLoading: usersLoading,
    isError: usersError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/users");
      return response.json();
    },
  });

  if (productsLoading || usersLoading) {
    return <p>Loading...</p>;
  }

  if (productsError || usersError) {
    return <p>Error loading data!</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-pink-500 p-6 rounded-xl shadow">
          <h2 className="text-gray-800 mb-3">Total Products</h2>

          <p className="text-3xl font-bold">{products.length}</p>
        </div>

        <div className="bg-pink-500 p-6 rounded-xl shadow">
          <h2 className="text-gray-800 mb-3">Total Users</h2>

          <p className="text-3xl font-bold">{users.length}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
