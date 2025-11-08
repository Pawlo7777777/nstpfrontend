import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Header Component
export const Header = ({ user }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // SVG Icons
  const Icons = {
    user: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
    calendar: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    ),
    bell: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
    ),
    qrCode: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="14" y="14" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
      </svg>
    ),
    logout: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
      </svg>
    ),
    menu: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    ),
    close: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    ),
    cap: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
        <path d="M2 17l10 5 10-5"></path>
        <path d="M2 12l10 5 10-5"></path>
      </svg>
    )
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="h-8 w-8 mr-2 text-white">
              {Icons.cap}
            </span>
            <h1 className="text-2xl font-bold">NSTP Portal</h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-4 items-center">
            <Link to="/view-attendance" className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition">
              <span className="h-5 w-5 mr-1">{Icons.calendar}</span>
              <span>Attendance</span>
            </Link>
            <Link to="/notifications" className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition">
              <span className="h-5 w-5 mr-1">{Icons.bell}</span>
              <span>Notifications</span>
            </Link>
            <Link to="/generate-qr" className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition">
              <span className="h-5 w-5 mr-1">{Icons.qrCode}</span>
              <span>QR Code</span>
            </Link>
            <Link to="/profile" className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition">
              <span className="h-5 w-5 mr-1">{Icons.user}</span>
              <span>Profile</span>
            </Link>
            <button 
              onClick={handleLogout} 
              className="py-2 px-3 flex items-center text-red-300 hover:text-red-100 hover:bg-red-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.logout}</span>
              <span>Logout</span>
            </button>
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
      
      {/* Mobile Menu */}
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
              Generate QR
            </Link>
            <Link 
              to="/profile" 
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.user}</span>
              Profile
            </Link>
            <button 
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }} 
              className="w-full text-left block py-2 px-3 rounded-md text-base font-medium flex items-center text-red-300 hover:bg-red-600 hover:text-white transition"
            >
              <span className="h-5 w-5 mr-2">{Icons.logout}</span>
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-blue-800 text-white py-4 px-6 mt-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-sm">&copy; 2025 NSTP Student Portal. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="text-sm hover:underline">Terms of Service</a>
          <a href="#" className="text-sm hover:underline">Privacy Policy</a>
          <a href="#" className="text-sm hover:underline">Contact Support</a>
        </div>
      </div>
    </footer>
  );
};

// Page Layout Component that includes both Header and Footer
export const PageLayout = ({ children, user }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header user={user} />
      <div className="flex-grow p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PageLayout;