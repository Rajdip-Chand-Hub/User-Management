const UserList = ({ users, onEdit, onDelete, navigate }) => {
  if (users.length === 0) {
    return (
      <section className="overflow-x-auto -mx-2 md:mx-0">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-3 py-2 font-semibold text-slate-700">ID</th>
              <th className="px-3 py-2 font-semibold text-slate-700">Name</th>
              <th className="px-3 py-2 font-semibold text-slate-700">Gmail</th>
              <th className="px-3 py-2 font-semibold text-slate-700">City</th>
              <th className="px-3 py-2 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan="5"
                className="px-3 py-4 text-center text-slate-500"
              >
                No users found. Try a different search.
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    );
  }

  return (
    <section className="overflow-x-auto -mx-2 md:mx-0">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-3 py-2 font-semibold text-slate-700">ID</th>
            <th className="px-3 py-2 font-semibold text-slate-700">Name</th>
            <th className="px-3 py-2 font-semibold text-slate-700">Gmail</th>
            <th className="px-3 py-2 font-semibold text-slate-700">City</th>
            <th className="px-3 py-2 font-semibold text-slate-700">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
            >
              <td className="px-3 py-2 align-top text-xs text-slate-500">
                {user.id}
              </td>
              <td className="px-3 py-2 align-top font-medium text-slate-800">
                <button
                  onClick={() => navigate("/user-profile", { state: { user: user.fullData } })}
                  className="text-indigo-600 hover:text-indigo-800 hover:underline cursor-pointer"
                >
                  {user.name}
                </button>
              </td>
              <td className="px-3 py-2 align-top text-xs text-indigo-600">
                {user.email}
              </td>
              <td className="px-3 py-2 align-top text-xs text-slate-600">
                {user.city}
              </td>
              <td className="px-3 py-2 align-top">
                <div className="flex gap-2">
                  <button
                    onClick={() => onEdit(user)}
                    className="px-3 py-1 text-xs font-medium text-blue-700 bg-blue-50 rounded hover:bg-blue-100 transition-colors"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => onDelete(user.id)}
                    className="px-3 py-1 text-xs font-medium text-red-700 bg-red-50 rounded hover:bg-red-100 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default UserList;

