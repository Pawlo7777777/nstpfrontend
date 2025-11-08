import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const TermsOfService = () => {

  const Icons = {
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
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="h-8 w-8 mr-2 text-white">{Icons.cap}</span>
            <h1 className="text-2xl font-bold">
              <a href="#" className="hover:none">
                NSTP Management System
              </a>
            </h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg border border-gray-300">
          <h1 className="text-3xl font-bold text-center text-gray-800">Terms of Service</h1>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">1. Introduction</h2>
            <p className="text-gray-600">
              Welcome to the NSTP Management System. These Terms of Service ("Terms") govern your access to and use of our NSTP Management System website, services, and applications (collectively, the "System"). By accessing or using our System, you agree to be bound by these Terms.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">2. Acceptance of Terms</h2>
            <p className="text-gray-600">
              By registering for an account or using our System, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree to these Terms, please do not use our System.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">3. Eligibility</h2>
            <p className="text-gray-600">
              The NSTP Management System is designed for use by:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Educational institutions implementing NSTP programs</li>
              <li>NSTP coordinators and administrators</li>
              <li>NSTP instructors and facilitators</li>
              <li>Students enrolled in NSTP programs</li>
              <li>Authorized government officials overseeing NSTP implementation</li>
            </ul>
            <p className="text-gray-600">
              You must be authorized by your respective institution or be a legitimate NSTP participant to use this System.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">4. User Accounts</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">4.1 Registration</h3>
              <p className="text-gray-600">
                Access to the NSTP Management System requires registration with valid institutional credentials. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">4.2 Account Types</h3>
              <p className="text-gray-600">
                The System offers different access levels:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Administrator accounts (for NSTP coordinators)</li>
                <li>Instructor accounts (for NSTP facilitators)</li>
                <li>Student accounts (for enrolled NSTP participants)</li>
                <li>Institutional accounts (for educational institutions)</li>
                <li>Government monitoring accounts (for authorized officials)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">4.3 Account Security</h3>
              <p className="text-gray-600">
                You are responsible for safeguarding your password and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">5. System Content</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">5.1 Ownership</h3>
              <p className="text-gray-600">
                You retain ownership of any content you submit, post, or display on or through our System ("User Content"), including attendance records, grades, project documentation, and activity reports. By submitting User Content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, adapt, publish, and display such User Content for the purposes of operating and improving the NSTP Management System.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">5.2 Restrictions</h3>
              <p className="text-gray-600">
                You agree not to post User Content that:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Violates any applicable laws or regulations</li>
                <li>Infringes the intellectual property rights of others</li>
                <li>Contains offensive, defamatory, or discriminatory material</li>
                <li>Contains malware, viruses, or other harmful code</li>
                <li>Falsifies NSTP records or documentation</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">6. Intellectual Property Rights</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">6.1 Our Content</h3>
              <p className="text-gray-600">
                All content included in our System, such as text, graphics, logos, software, and NSTP resources, is the property of the NSTP Management System or its licensors and is protected by copyright, trademark, and other intellectual property laws.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">6.2 License</h3>
              <p className="text-gray-600">
                We grant you a limited, non-exclusive, non-transferable, and revocable license to use our System for NSTP management purposes in accordance with these Terms.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">7. Prohibited Uses</h2>
            <p className="text-gray-600">
              You agree not to:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Use our System for any purpose other than legitimate NSTP management</li>
              <li>Attempt to gain unauthorized access to our System or systems</li>
              <li>Interfere with or disrupt the integrity or performance of our System</li>
              <li>Scrape, data mine, or otherwise extract data from our System</li>
              <li>Share your account credentials with unauthorized individuals</li>
              <li>Falsify or manipulate NSTP records, attendance, or completion certificates</li>
              <li>Use our System to distribute unsolicited commercial messages</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">8. Data Privacy and Compliance</h2>
            <p className="text-gray-600">
              The NSTP Management System is designed to comply with educational data privacy laws and regulations. Users must adhere to all applicable data protection requirements when handling student information and NSTP records.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">9. Termination</h2>
            <p className="text-gray-600">
              We may terminate or suspend your account and access to our System at any time, without prior notice or liability, for any reason, including if you breach these Terms. Educational institutions may also request termination of accounts associated with their NSTP programs.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">10. Disclaimers</h2>
            <p className="text-gray-600">
              Our System is provided "as is" and "as available" without warranties of any kind, either express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">11. Limitation of Liability</h2>
            <p className="text-gray-600">
              To the maximum extent permitted by law, in no event shall the NSTP Management System, its directors, employees, or agents be liable for any indirect, punitive, incidental, special, or consequential damages arising out of or in any way connected with your use of our System.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">12. Indemnification</h2>
            <p className="text-gray-600">
              You agree to indemnify and hold harmless the NSTP Management System, its directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses arising out of or in any way connected with your use of our System.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">13. Changes to Terms</h2>
            <p className="text-gray-600">
              We reserve the right to modify these Terms at any time. If we make material changes to these Terms, we will notify you by email or by posting a notice on our System. Your continued use of our System after such modifications constitutes your acceptance of the modified Terms.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">14. Governing Law</h2>
            <p className="text-gray-600">
              These Terms shall be governed by and construed in accordance with the laws governing NSTP implementation and general education regulations, without regard to conflict of law provisions.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">15. Dispute Resolution</h2>
            <p className="text-gray-600">
              Any dispute arising out of or relating to these Terms or our System shall be resolved through appropriate administrative channels within the NSTP governance structure before proceeding to external dispute resolution mechanisms.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">16. Contact Information</h2>
            <p className="text-gray-600">
              If you have any questions about these Terms, please contact us at <a href="mailto:legal@nstpmanagement.edu" className="text-indigo-600 hover:underline">legal@nstpmanagement.edu</a>.
            </p>
          </div>
          <p className="text-gray-600 text-center">Last Updated: March 20, 2025</p>
        </div>
      </main>

      <footer className="bg-blue-800 text-white py-4 px-6 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">
              &copy; 2025 NSTP Student Portal. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/term-of-service"
              className="text-sm hover:underline"
            >
              Term Of Service
            </Link>
            <Link
              to="/privacy-policy"
              className="text-sm hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact-support"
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

export default TermsOfService;
