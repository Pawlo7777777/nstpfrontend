import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const StudentProfile = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("user");
  const userObj = storedUser ? JSON.parse(storedUser) : null;
  const userEmail = userObj ? userObj.email : null;

  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
    school_year: "",
    section: "",
    course: "",
    department: "",
    nstp_program: "",
    created_at: "",
    company: "",
    avatar: null,
    avatarPreview: ""
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    email: "",
  });
  const API_BASE_URL = "http://localhost/apiiii";

  useEffect(() => {
    const fetchStudentProfile = async () => {
      if (!userEmail) {
        setError("No user email found");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const response = await fetch(
          `${API_BASE_URL}/student.php?email=${userEmail}`
        );

        if (!response.ok) {
          throw new Error(
            `Failed to load student data: ${response.status} ${response.statusText}`
          );
        }

        const responseText = await response.text();
        console.log("Raw response:", responseText); // Debugging line

        const studentProfile = JSON.parse(responseText);
        if (studentProfile && !studentProfile.error) {
          setProfile((prev) => ({
            ...prev,
            ...studentProfile,
            avatarPreview: `${API_BASE_URL}/uploads/${studentProfile.avatar}`
          }));
        } else {
          setError(studentProfile.error || "Student not found");
        }

        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError(`Failed to load student data: ${err.message}`);
        setIsLoading(false);
      }
    };

    fetchStudentProfile();
  }, [userEmail]);

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpenModal = () => {
    setPasswords(prev => ({
      ...prev,
      email: profile.email || ""
    }));
    setIsModalOpen(true);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile((prev) => ({
        ...prev,
        avatar: file,
        avatarPreview: URL.createObjectURL(file)
      }));
    }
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

      // Create FormData to match PHP script expectations
      const formData = new FormData();
      formData.append('action', 'resetPassword');
      formData.append('currentPassword', passwords.currentPassword);
      formData.append('newPassword', passwords.newPassword);
      formData.append('email', passwords.email);

      const response = await fetch("http://localhost/apiiii/student.php", {
        method: "POST",
        body: formData  // Use FormData instead of JSON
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

      if (result.success) {
        setSuccessMessage(result.message || "Password updated successfully");
        setIsModalOpen(false);

        // Reset password fields
        setPasswords({
          currentPassword: "",
          newPassword: "",
          email: passwords.email
        });
      } else {
        setError(result.error || "Failed to reset password");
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = async () => {
    try {
      setIsLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("action", "update_profile");
      formData.append("id", profile.id);
      formData.append("name", profile.name);
      formData.append("email", profile.email);
      formData.append("school_year", profile.school_year);
      formData.append("section", profile.section);
      formData.append("course", profile.course);
      formData.append("department", profile.department);
      formData.append("nstp_program", profile.nstp_program);
      formData.append("company", profile.company);
      if (profile.avatar) {
        formData.append("avatar", profile.avatar);
      }

      // Debugging: Log the formData entries
      for (let pair of formData.entries()) {
        console.log(pair[0] + ', ' + pair[1]);
      }

      const response = await fetch(`${API_BASE_URL}/student.php`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(
          `Server responded with status: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();
      if (result.success === false) {
        setError(result.error || "Failed to update profile");
      } else {
        if (
          userObj &&
          (userObj.name !== profile.name || userObj.email !== profile.email)
        ) {
          const updatedUser = {
            ...userObj,
            name: profile.name,
            email: profile.email,
          };
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }
        setIsEditing(false);
        alert("Profile updated successfully!");
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      setError(`Failed to update profile: ${err.message}`);
    } finally {
      setIsLoading(false); // Ensure loading state is set to false
    }
  };

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      try {
        const response = await fetch("http://localhost/apiiii/logout.php", {
          method: "POST",
          credentials: "include",
        });

        if (response.ok) {
          localStorage.removeItem("user");
          navigate("/login");
        } else {
          console.error("Logout failed on the server");
        }
      } catch (error) {
        console.error("Error during logout:", error);
      }
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const Icons = {
    user: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
    calendar: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    ),
    bell: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
    ),
    qrCode: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="14" y="14" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
      </svg>
    ),
    logout: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
      </svg>
    ),
    menu: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    ),
    close: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    ),
    cap: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
        <path d="M2 17l10 5 10-5"></path>
        <path d="M2 12l10 5 10-5"></path>
      </svg>
    ),
    chevronDown: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    ),
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="h-8 w-8 mr-2 text-white">{Icons.cap}</span>
            <Link to="/dashboard" className="text-2xl font-bold">
              NSTP Management System
            </Link>
          </div>
          <div className="hidden md:flex space-x-4 items-center">
            <Link
              to="/view-attendance"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.calendar}</span>
              <span>Attendance</span>
            </Link>
            <Link
              to="/notifications"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.bell}</span>
              <span>Notifications</span>
            </Link>
            <Link
              to="/generate-qr"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.qrCode}</span>
              <span>QR Code</span>
            </Link>
            <div className="relative" onClick={toggleMobileMenu}>
              <button className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition">
                <span className="h-5 w-5 mr-1">{Icons.user}</span>
                <span>Profile</span>
                <span className="h-5 w-5 ml-1">{Icons.chevronDown}</span>
              </button>
              {mobileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                    >
                      Edit Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <button
            className="md:hidden text-white p-2 focus:outline-none"
            onClick={toggleMobileMenu}
          >
            <span className="h-6 w-6">
              {mobileMenuOpen ? Icons.close : Icons.menu}
            </span>
          </button>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-600 text-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/view-attendance"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.calendar}</span>
              Attendance
            </Link>
            <Link
              to="/notifications"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.bell}</span>
              Notifications
            </Link>
            <Link
              to="/generate-qr"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.qrCode}</span>
              Qr Code
            </Link>
            <div className="relative" onClick={toggleMobileMenu}>
              <button className="w-full text-left block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition">
                <span className="h-5 w-5 mr-2">{Icons.user}</span>
                Profile
                <span className="h-5 w-5 ml-auto">{Icons.chevronDown}</span>
              </button>
              {mobileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Edit Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="flex-grow p-4 md:p-6">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          {isLoading ? (
            <div className="p-4 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2">Loading student profile...</p>
            </div>
          ) : error ? (
            <div className="p-4 mb-4 text-center text-red-600 bg-red-100 border border-red-400 rounded">
              <p>{error}</p>
              {error.includes("Failed to update profile") && (
                <p className="mt-2 text-sm">
                  Please check if the PHP server is running at {API_BASE_URL}
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center p-6 border-b">
                <h1 className="text-2xl font-bold">Student Profile</h1>
                <button
                  onClick={() =>
                    isEditing ? handleSaveProfile() : setIsEditing(true)
                  }
                  className={`px-4 py-2 rounded ${isEditing
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-blue-600 hover:bg-blue-700"
                    } text-white`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </span>
                  ) : isEditing ? (
                    "Save Changes"
                  ) : (
                    "Edit Profile"
                  )}
                </button>
              </div>
              <div className="p-6 bg-gray-50 border-b flex items-center">
                <div className="relative mr-6">
                  <img
                    src={profile.avatarPreview}
                    alt="Student avatar"
                    className="w-20 h-20 rounded-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "http://localhost/api/uploads/diwata.jpg";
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
                        <polygon points="18 2 22 6 12 16 8 6 12 2"></polygon>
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
                  <p className="text-gray-600">Student</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-medium mb-4">
                  Profile Information
                </h3>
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
                        disabled
                      />
                    ) : (
                      <p className="text-gray-900">{profile.email}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      School Year
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="school_year"
                        value={profile.school_year}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                        disabled
                      />
                    ) : (
                      <p className="text-gray-900">{profile.school_year}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Section
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="section"
                        value={profile.section}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                        disabled
                      />
                    ) : (
                      <p className="text-gray-900">{profile.section}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Course
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="course"
                        value={profile.course}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                        disabled
                      />
                    ) : (
                      <p className="text-gray-900">{profile.course}</p>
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
                        disabled
                      />
                    ) : (
                      <p className="text-gray-900">{profile.department}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      NSTP Program
                    </label>
                    {
                      <p className="text-gray-900">{profile.nstp_program}</p>
                    }
                  </div>
                  {(profile.nstp_program === "ROTC" ||
                    (isEditing && profile.nstp_program !== "CWTS")) && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Company
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            name="company"
                            value={profile.company}
                            disabled
                            onChange={handleInputChange}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                          />
                        ) : (
                          <p className="text-gray-900">
                            {profile.company ? profile.company : "Not Assigned"}
                          </p>
                        )}
                      </div>
                    )}
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={handleOpenModal}
                      className="px-4 py-2 border border-red-300 rounded text-red-700 hover:bg-red-50"
                    >
                      Reset Password
                    </button>
                  </div>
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
                          disabled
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
            </>
          )}
        </div>
      </div>
      <footer className="bg-blue-800 text-white py-4 px-6 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">
              &copy; 2025 NSTP Management System. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/term-of-service"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm hover:underline"
            >
              Term Of Service
            </Link>
            <Link
              to="/privacy-policy"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact-support"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm hover:underline"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StudentProfile;
