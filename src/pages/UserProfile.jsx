import { useLocation, useNavigate } from "react-router-dom";

const UserProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state?.user;

  // If no user data, redirect back to user management
  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">No user data found.</p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to User Management
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center py-10 px-4">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6 md:p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            User Profile
          </h1>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            ← Back to List
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 md:p-8 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
              <p className="text-slate-600">@{user.username}</p>
            </div>
          </div>
        </div>

        {/* User Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 rounded-lg p-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Full Name
            </label>
            <p className="text-slate-900 font-medium">{user.name || "N/A"}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Username
            </label>
            <p className="text-slate-900 font-medium">@{user.username || "N/A"}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Email
            </label>
            <p className="text-slate-900 font-medium break-all">{user.email || "N/A"}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Phone
            </label>
            <p className="text-slate-900 font-medium">{user.phone || "N/A"}</p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Website
            </label>
            <p className="text-slate-900 font-medium">
              {user.website ? (
                <a
                  href={`https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  {user.website}
                </a>
              ) : (
                "N/A"
              )}
            </p>
          </div>

          <div className="bg-slate-50 rounded-lg p-4">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Company Name
            </label>
            <p className="text-slate-900 font-medium">{user.company?.name || "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

