import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export const Forbidden = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="flex justify-center text-red-500 mb-4">
          <AlertTriangle size={64} />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900">403</h2>
        <p className="mt-2 text-xl text-gray-600">Unauthorized Access</p>
        <p className="mt-4 text-gray-500">
          You do not have permission to view this page.
        </p>
        <div className="mt-6">
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
};

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h2 className="text-6xl font-extrabold text-gray-900">404</h2>
        <p className="mt-2 text-xl text-gray-600">Page not found</p>
        <p className="mt-4 text-gray-500">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="text-blue-600 hover:text-blue-800 font-medium">
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
};
