import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Custom SVG icons with improved consistency
const Icons = {
  Menu: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  ),
  X: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  ),
  Book: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ),
  CheckCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
  ),
  Shield: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  ),
  BarChart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="20" x2="12" y2="10"></line>
      <line x1="18" y1="20" x2="18" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="16"></line>
    </svg>
  )
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navigation Bar - Enhanced with glass effect */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="flex items-center bg-blue-600 rounded-lg p-2 mr-2">
                <Icons.Shield className="text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">NSTP</span>
                <span className="ml-1 text-sm font-medium text-gray-600">Management System</span>
              </div>
            </div>

            {/* Desktop Navigation - Improved spacing and hover effects */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <button
                onClick={handleNavigate}
                className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-5 py-2 rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Sign In
              </button>
            </nav>

            {/* Mobile menu button - Enhanced with animation */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none transition-colors duration-200 p-2 rounded-lg hover:bg-gray-100"
              >
                {isMenuOpen ? <Icons.X /> : <Icons.Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation - Improved styling */}
        {isMenuOpen && (
          <div className="md:hidden bg-white p-6 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-5">
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors">Home</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors">Features</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors">About</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium py-2 px-3 rounded-lg hover:bg-blue-50 transition-colors">Contact</a>
              <button
                onClick={handleNavigate}
                className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-5 py-3 rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-300 mt-2"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* Hero Section - Enhanced with animated gradient */}
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgICA8YyBjeD0iMiIgY3k9IjIiIHI9IjIiLz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==')]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
            <div className="md:flex md:items-center md:justify-between">
              <div className="md:w-1/2 mb-10 md:mb-0">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  <span className="block">Modern NSTP</span>
                  <span className="block text-blue-200">Management Solution</span>
                </h1>
                <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-lg">
                  Transform your National Service Training Program with our comprehensive platform designed for educational institutions.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button
                    onClick={handleNavigate}
                    className="bg-white text-blue-700 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg"
                  >
                    Get Started <span className="ml-2"><Icons.ChevronRight /></span>
                  </button>
                  <button className="border-2 border-white text-white font-medium px-6 py-3 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                    Watch Demo
                  </button>
                </div>

                <div className="mt-10 flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="http://localhost/api/uploads/default.jpg" alt="User" />
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="http://localhost/api/uploads/boss.jpg" alt="User" />
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="http://localhost/api/uploads/diwata.jpg" alt="User" />
                  </div>
                  <div className="text-sm text-blue-100">
                    <p>Trusted by 50+ institutions</p>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                        </svg>
                      ))}
                      <span className="ml-1">5.0 (120 reviews)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:w-1/2 flex justify-center md:justify-end">
                <div className="bg-white/10 backdrop-blur-sm p-1 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-500 hover:scale-[1.02]">
                  <div className="bg-gradient-to-br from-white/20 to-white/10 rounded-lg p-8 flex flex-col items-center border border-white/20">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg">
                      <Icons.User className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Student Portal Access</h3>
                    <p className="text-center text-blue-100 mb-6">
                      Manage your NSTP records, track progress, and access all program resources in one place.
                    </p>
                    <button
                      onClick={handleNavigate}
                      className="bg-white text-blue-600 font-medium px-6 py-3 rounded-lg hover:bg-blue-50 transition-all duration-300 w-full shadow-md hover:shadow-lg"
                    >
                      Login to Dashboard
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating elements for visual interest */}
          <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-blue-400/20 animate-float"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-blue-400/20 animate-float animation-delay-2000"></div>
        </section>

        {/* Logo Cloud Section - New */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-500 mb-8">Trusted by leading educational institutions</p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-center">
              {['BISU Balilihan Campus', 'BISU Bilar Campus', 'Trinidad Municipal College', 'University of Bohol', 'Holy Name University', 'BISU Main Campus'].map((name, index) => (
                <div key={index} className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300">
                  <div className="text-lg font-bold text-gray-700 opacity-70 hover:opacity-100">{name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section - Enhanced with tabs */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium mb-3">Features</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive NSTP Management</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our platform provides end-to-end solutions for managing all aspects of your National Service Training Program.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 - Enhanced with hover effect */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 shadow-inner">
                  <span className="text-blue-600"><Icons.User /></span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Student Management</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive tools to manage student profiles, track progress, and monitor program completion.
                </p>
                <ul className="space-y-2 text-gray-500">
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Automated enrollment tracking</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Progress monitoring dashboard</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Document management system</span>
                  </li>
                </ul>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 shadow-inner">
                  <span className="text-blue-600"><Icons.Book /></span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Course Management</h3>
                <p className="text-gray-600 mb-4">
                  Full control over CWTS, and ROTC programs with customizable modules and materials.
                </p>
                <ul className="space-y-2 text-gray-500">
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Custom course creation</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Digital resource library</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Automated requirement tracking</span>
                  </li>
                </ul>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 shadow-inner">
                  <span className="text-blue-600"><Icons.Calendar /></span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Activity Coordination</h3>
                <p className="text-gray-600 mb-4">
                  Streamline training sessions, community service, and other NSTP activities with our scheduling tools.
                </p>
                <ul className="space-y-2 text-gray-500">
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Interactive calendar</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Automated reminders</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Attendance tracking</span>
                  </li>
                </ul>
              </div>

              {/* Feature 5 */}
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 shadow-inner">
                  <span className="text-blue-600"><Icons.BarChart /></span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Reporting & Analytics</h3>
                <p className="text-gray-600 mb-4">
                  Generate comprehensive reports and gain insights into program performance and student engagement.
                </p>
                <ul className="space-y-2 text-gray-500">
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Custom report builder</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Real-time dashboards</span>
                  </li>
                  <li className="flex items-start">
                    <Icons.CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Export to multiple formats</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section - New */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">50+</div>
                <div className="text-blue-100">Educational Institutions</div>
              </div>
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-blue-100">Reduction in Admin Work</div>
              </div>
              <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="text-4xl font-bold mb-2">100k+</div>
                <div className="text-blue-100">Students Managed</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section - New */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium mb-3">Testimonials</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Hear from educational institutions that have transformed their NSTP programs with our solution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote: "This platform revolutionized how we manage our NSTP program. The efficiency gains are incredible.",
                  name: "Dr. Rod Mark Buctuan",
                  title: "NSTP Director, University of Bohol",
                  rating: 5
                },
                {
                  quote: "The reporting features alone have saved us hundreds of hours each semester. Highly recommended!",
                  name: "Prof. Luis Deguilmo",
                  title: "ROTC Coordinator, Bisu Balilihan Campus",
                  rating: 5
                },
                {
                  quote: "Our student engagement and completion rates have improved dramatically since implementation.",
                  name: "Dr. Justine Monton",
                  title: "CWTS Administrator, Holy Name University",
                  rating: 5
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-lg text-gray-700 mb-6">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="http://localhost/api/uploads/boss.jpg" alt="User" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{testimonial.name}</div>
                      <div className="text-gray-500 text-sm">{testimonial.title}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-100 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-2/3 p-8 md:p-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to transform your NSTP management?</h2>
                  <p className="text-lg text-gray-600 mb-6">
                    Join hundreds of educational institutions that have streamlined their NSTP programs with our comprehensive management system.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1"><Icons.CheckCircle /></span>
                      <p className="text-gray-700">Reduce administrative overhead by up to 70%</p>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1"><Icons.CheckCircle /></span>
                      <p className="text-gray-700">Improve student participation and completion rates</p>
                    </div>
                    <div className="flex items-start">
                      <span className="text-green-500 mr-2 mt-1"><Icons.CheckCircle /></span>
                      <p className="text-gray-700">Generate comprehensive reports for compliance requirements</p>
                    </div>
                  </div>
                  <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium">
                    Request a Demo
                  </button>
                </div>
                <div className="md:w-1/3 bg-gradient-to-br from-blue-500 to-blue-700 p-8 md:p-12 flex items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">Start Today</h3>
                    <p className="text-blue-100 mb-6">
                      Get your NSTP program running efficiently with our easy onboarding process.
                    </p>
                    <button className="bg-white text-blue-600 px-6 py-3 rounded-md hover:bg-blue-50 transition-colors font-medium w-full">
                      Contact Sales
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-xl font-bold text-blue-400">NSTP</span>
                <span className="ml-2 text-lg font-medium text-gray-300">Management System</span>
              </div>
              <p className="text-gray-400">
                Empowering educational institutions to manage their National Service Training Program efficiently.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Services</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">User Guide</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">FAQ</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Support</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@nstpms.edu</li>
                <li>Phone: +63 (2) 8123 4567</li>
                <li>Address: 123 Education Ave, Manila</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row md:justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 NSTP Management System. All rights reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}