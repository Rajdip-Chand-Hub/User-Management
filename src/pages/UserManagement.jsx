import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchData, DeleteUser, AddUser, UpdateUser } from "../Services/UserService";
import Form from "../Components/Form";
import UserList from "../Components/UserList";

const UserManagement = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    website: "",
    city: "",
    companyName: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const mappedUsers = await fetchData();

        setUsers(mappedUsers || []);
        setFilteredUsers(mappedUsers || []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();

    // Single search input searches both name and gmail fields
    const filtered = users.filter((user) => {
      if (!query) {
        return true; // Show all if search is empty
      }

      // Search in both name and gmail fields (OR logic)
      const matchesName = user.name.toLowerCase().includes(query);
      const matchesEmail = user.email.toLowerCase().includes(query);

      return matchesName || matchesEmail;
    });

    setFilteredUsers(filtered);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleReset = () => {
    setSearchQuery("");
    setFilteredUsers(users);
  };

  // Add user form modal
  const handleAddUser = () => {
    setEditingUserId(null);
    setFormData({
      name: "",
      username: "",
      email: "",
      phone: "",
      website: "",
      city: "",
      companyName: "",
    });
    setIsModalOpen(true);
  };

  // Edit user form modal
  const handleEditUser = (user) => {
    setEditingUserId(user.id);
    setFormData({
      name: user.fullData.name || "",
      username: user.fullData.username || "",
      email: user.fullData.email || "",
      phone: user.fullData.phone || "",
      website: user.fullData.website || "",
      city: user.city || "",
      companyName: user.fullData.company?.name || "",
    });
    setIsModalOpen(true);
  };

  // Close user form modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormData({
      name: "",
      username: "",
      email: "",
      phone: "",
      website: "",
      city: "",
      companyName: "",
    });
    setError(null);
  };

  // Handle input change in user form modal
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Please fill in all required fields");
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      if (editingUserId) {
        // Update existing user
        const updatedUser = await UpdateUser(editingUserId, formData);
        const updatedUsers = users.map((user) =>
          user.id === editingUserId ? updatedUser : user
        );
        setUsers(updatedUsers);
        setFilteredUsers(updatedUsers);
        handleCloseModal();
      } else {
        // Add new user
        const addedUser = await AddUser(formData);
        const newUsers = [...users, addedUser];
        setUsers(newUsers);
        setFilteredUsers(newUsers);
        handleCloseModal();
      }
    } catch (err) {
      setError(err.message || (editingUserId ? "Failed to update user. Please try again." : "Failed to add user. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  // Deleating User
  const handleDeleteUser = async (userId) => {
    try {
      await DeleteUser(userId);
      const updatedUsers = users.filter((user) => user.id !== userId);
      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);
    } catch (err) {
      setError(err.message || "Failed to delete user. Please try again.");
    }
  };

return (
  <div className="min-h-screen bg-slate-100 flex items-start justify-center py-10 px-4">
    <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-6 md:p-8 relative">
      {/* User Form Modal Component */}
      <Form
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        editingUserId={editingUserId}
        formData={formData}
        onSubmit={handleSubmit}
        onInputChange={handleInputChange}
        error={error}
        submitting={submitting}
      />
      <header className="mb-6 md:mb-8 border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            User Management
          </h1>
        </div>
      </header>

      <section className="mb-6 md:mb-8">
        <label
          htmlFor="search"
          className="block text-xs font-semibold text-slate-600 mb-2"
        >
          Search by Name or Gmail
        </label>
        <div className="flex gap-2 items-center">
          <input
            id="search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search by name or gmail..."
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            onClick={handleSearch}
            className="inline-flex justify-center items-center px-6 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-colors whitespace-nowrap"
          >
            Search
          </button>
          <button
            onClick={handleReset}
            className="inline-flex justify-center items-center px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 transition-colors whitespace-nowrap"
          >
            Reset
          </button>
        </div>
        <div className="mt-4">
          <button
            onClick={handleAddUser}
            className="inline-flex justify-center items-center px-6 py-2.5 rounded-lg bg-green-600 text-white text-sm font-semibold shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 transition-colors"
          >
            Add User
          </button>
        </div>
      </section>

      {loading && (
        <p className="text-sm text-slate-500">Loading users, please wait...</p>
      )}

      {error && !loading && (
        <p className="text-sm text-red-600 mb-4">Error: {error}</p>
      )}

      {!loading && !error && filteredUsers && (
        <UserList
          users={filteredUsers}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
          navigate={navigate}
        />
      )}
    </div>
  </div>
);
};
export default UserManagement;
