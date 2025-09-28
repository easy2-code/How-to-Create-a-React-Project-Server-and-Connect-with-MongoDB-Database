import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-blue-600">MyApp</h1>

          {/* Links */}
          <div className="space-x-4">
            <Link
              to="/sign-in"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Sign In
            </Link>
            <Link
              to="/sign-up"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to <span className="text-blue-600">MyApp</span>
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          Your journey begins here. Create an account or sign in to continue.
        </p>
        <div className="space-x-4">
          <Link
            to="/sign-up"
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
          <Link
            to="/sign-in"
            className="px-6 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg shadow hover:bg-gray-300 transition"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
