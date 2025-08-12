import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">Welcome to FaceApp</h1>
      <p className="text-xl text-gray-600 mb-8">
        Upload group photos and automatically find yourself using face recognition technology.
      </p>
      
      {user ? (
        <div className="space-y-4">
          <Link
            to="/upload"
            className="block w-full max-w-xs mx-auto bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600"
          >
            Upload Photos
          </Link>
          <Link
            to="/gallery"
            className="block w-full max-w-xs mx-auto bg-green-500 text-white py-3 px-6 rounded-lg hover:bg-green-600"
          >
            View Gallery
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <Link
            to="/register"
            className="block w-full max-w-xs mx-auto bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="block w-full max-w-xs mx-auto bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600"
          >
            Login
          </Link>
        </div>
      )}
    </div>
  );
}