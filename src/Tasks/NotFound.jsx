import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-4">Page Not Found</p>

      <Link
        to="/"
        className="mt-5 inline-block bg-blue-600 text-white px-4 py-2 rounded"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;