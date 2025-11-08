import React, { useState, useEffect } from "react";

const AdminProfile = ({ email }) => {
  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
    role: "Administrator",
    department: "",
    created_at: "",
    avatar: "default.jpg",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    email: "",
  });

  useEffect(() => {
    console.log("Email prop received:", email); // Debugging line
    const fetchAdminProfile = async () => {
      try {
        setIsLoading(true);
        setError("");
        const response = await fetch(`http://localhost/apiiii/admin.php?email=${encodeURIComponent(email)}`);
        
        const responseText = await response.text();
        let data;
        
        try {
          data = JSON.parse(responseText);
        } catch (e) {
          throw new Error("Invalid server response");
        }
  
        if (!response.ok) {
          throw new Error(data.error || "Failed to load profile data");
        }
  
        // Ensure we have the required fields
        if (!data.id || !data.email) {
          throw new Error("Invalid admin data received");
        }
  
        setProfile({
          id: data.id,
          name: data.name || "",
          email: data.email,
          role: data.role || "Administrator",
          department: data.department || "",
          created_at: data.created_at || "",
          avatar: data.avatar || "default.jpg"
        });
  
        setPasswords(prev => ({
          ...prev,
          email: data.email
        }));
        
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message || "Failed to load profile data");
        
        // If it's a 404, suggest checking the email
        if (err.message.includes("404")) {
          setError("Admin not found. Please check if the email is correct.");
        }
      } finally {
        setIsLoading(false);
      }
    };
  
    fetchAdminProfile();
  }, [email]);
  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Store the actual file object, not just the name
      setProfile((prev) => ({
        ...prev,
        avatar: file,
        // Store the file URL for preview
        avatarPreview: URL.createObjectURL(file)
      }));
    }
  };

  const handleSaveProfile = async () => {
    try {
      setIsLoading(true);
      setError("");
      
      const formData = new FormData();
      formData.append("action", "updateProfile");
      formData.append("id", profile.id);
      formData.append("name", profile.name);
      formData.append("email", profile.email);
      formData.append("department", profile.department);

      if (profile.avatar instanceof File) {
        formData.append("avatar", profile.avatar);
      }

      const response = await fetch("http://localhost/apiiii/admin.php", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update profile");
      }

      // Update the profile with the new data
      setProfile(prev => ({
        ...prev,
        ...result,
        avatar: result.avatar || prev.avatar
      }));

      setSuccessMessage(result.message || "Profile updated successfully");
      setIsEditing(false);
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpenModal = () => {
    // Initialize the email field with the current profile email
    setPasswords(prev => ({
      ...prev,
      email: profile.email || ""
    }));
    setIsModalOpen(true);
  };

  const handleResetPassword = async () => {
    try {
      // Validate inputs
      if (!passwords.currentPassword || !passwords.newPassword || !passwords.email) {
        setError("All fields are required");
        return;
      }

      // Validate password length
      if (passwords.newPassword.length < 8) {
        setError("Password must be at least 8 characters long");
        return;
      }

      setIsLoading(true);
      setError(""); // Clear any previous errors

      // Debug
      console.log("Sending password reset request:", {
        action: "resetPassword",
        id: profile.id,
        currentPassword: "***", // Don't log actual password
        newPassword: "***", // Don't log actual password
        email: passwords.email
      });

      const response = await fetch("http://localhost/apiiii/admin.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "resetPassword",
          id: profile.id,
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
          email: passwords.email,
        }),
      });

      const responseText = await response.text();
      console.log("Raw response:", responseText);

      let result;
      try {
        result = JSON.parse(responseText);
      } catch (e) {
        console.error("Failed to parse JSON response:", e);
        setError("Server returned invalid response");
        setIsLoading(false);
        return;
      }

      if (response.ok) {
        setSuccessMessage(result.message || "Password updated successfully");
        setIsModalOpen(false);

        // Update profile email if it was changed
        if (passwords.email !== profile.email) {
          setProfile(prev => ({
            ...prev,
            email: passwords.email
          }));
        }

        // Reset password fields
        setPasswords({
          currentPassword: "",
          newPassword: "",
          email: passwords.email
        });
      } else {
        setError(result.error || `Failed to reset password: ${response.status}`);
      }

      setIsLoading(false);
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (err) {
      console.error("Reset password error:", err);
      setError(`Failed to reset password: ${err.message}`);
      setIsLoading(false);
    }
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return "N/A";
    try {
      const options = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      return new Date(dateTimeString).toLocaleString(undefined, options);
    } catch (e) {
      return dateTimeString; // Return raw string if date parsing fails
    }
  };

  if (isLoading && !profile.id) {
    return <div className="p-4 text-center">Loading admin profile...</div>;
  }

  if (error && !profile.id) {
    return <div className="p-4 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Profile</h1>
        <button
          onClick={() => (isEditing ? handleSaveProfile() : setIsEditing(true))}
          className={`px-4 py-2 rounded ${
            isEditing
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
          } text-white`}
          disabled={isLoading}
        >
          {isLoading
            ? "Processing..."
            : isEditing
            ? "Save Changes"
            : "Edit Profile"}
        </button>
      </div>

      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 bg-gray-50 border-b flex items-center">
          <div className="relative mr-6">
            <img
              src={profile.avatarPreview || `http://localhost/apiiii/uploads/${profile.avatar}`}
              alt="Admin avatar"
              className="w-20 h-20 rounded-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "http://localhost/api/uploads/default.jpg";
              }}
            />
            {isEditing && (
              <label className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-1 cursor-pointer">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34"></path>
                  <polygon points="18 2 22 6 12 16 8 16 8 12 18 2"></polygon>
                </svg>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleAvatarChange}
                />
              </label>
            )}
          </div>
          <div>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleInputChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
              />
            ) : (
              <h2 className="text-xl font-semibold">{profile.name}</h2>
            )}
            <p className="text-gray-600">{profile.role}</p>
            <p className="text-sm text-gray-500">ID: {profile.id}</p>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-medium mb-4">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              ) : (
                <p className="text-gray-900">{profile.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="department"
                  value={profile.department}
                  onChange={handleInputChange}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              ) : (
                <p className="text-gray-900">{profile.department}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <p className="text-gray-900">{profile.role}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          onClick={handleOpenModal}
          className="px-4 py-2 border border-red-300 rounded text-red-700 hover:bg-red-50"
        >
          Reset Password
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Reset Password</h2>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                name="currentPassword"
                value={passwords.currentPassword}
                onChange={handlePasswordChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                name="newPassword"
                value={passwords.newPassword}
                onChange={handlePasswordChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
                minLength="8"
              />
              <p className="text-xs text-gray-500 mt-1">
                Password must be at least 8 characters long
              </p>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={passwords.email}
                onChange={handlePasswordChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                required
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 mr-2"
                type="button"
              >
                Cancel
              </button>
              <button
                onClick={handleResetPassword}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                type="button"
                disabled={isLoading}
              >
                {isLoading ? "Processing..." : "Reset Password"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfile;
