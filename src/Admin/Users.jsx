import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";

const Users = () => {
  const [users, setUsers] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [newUser, setNewUser] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
  });

  const {
    data: usersData = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/users");
      return response.json();
    },
  });

  useEffect(() => {
    setUsers(usersData);
  }, [usersData]);

  const handleChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:3001/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });

    if (response.ok) {
      const savedUser = await response.json();

      setUsers([...users, savedUser]);

      setNewUser({
        id: "",
        name: "",
        email: "",
        phone: "",
      });

      setShowForm(false);
    }
  };

  const handleDelete = async (id) => {
    const response = await fetch(`http://localhost:3001/users/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>Error loading users!</p>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users Management</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-pink-500 text-white px-4 py-2 rounded-lg"
        >
          Add User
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
            value={newUser.id}
            onChange={handleChange}
            placeholder="User ID"
            className="border border-pink-500 p-2 rounded w-full"
            required
          />

          <input
            name="name"
            value={newUser.name}
            onChange={handleChange}
            placeholder="User Name"
            className="border border-pink-300 p-2 rounded"
            required
          />

          <input
            type="email"
            name="email"
            value={newUser.email}
            onChange={handleChange}
            placeholder="Email"
            className="border border-pink-300 p-2 rounded"
            required
          />

          <input
            name="phone"
            value={newUser.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="border border-pink-300 p-2 rounded"
          />

          <button
            type="submit"
            className="bg-pink-500 text-white p-2 rounded-lg md:col-span-2"
          >
            Save User
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-pink-500">
          <thead>
            <tr className="bg-pink-100">
              <th className="border border-pink-500 p-3">ID</th>
              <th className="border border-pink-500 p-3">Name</th>
              <th className="border border-pink-500 p-3">Email</th>
              <th className="border border-pink-500 p-3">Phone</th>
              <th className="border border-pink-500 p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="text-center">
                <td className="border border-pink-500 p-3">{user.id}</td>

                <td className="border border-pink-500 p-3">{user.name}</td>

                <td className="border border-pink-500 p-3">{user.email}</td>

                <td className="border border-pink-500 p-3">{user.phone}</td>

                <td className="border border-pink-500 p-3">
                  <button
                    onClick={() => handleDelete(user.id)}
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

export default Users;
