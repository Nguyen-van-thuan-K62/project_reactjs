import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-2 text-gray-500">Page not found</p>
      <Link to="/courses" className="mt-4 px-4 py-2 border rounded">Back to Courses</Link>
    </div>
  );
}
