import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
   return (
    <nav className="bg-slate-800 text-white p-4">
      <div className="container mx-auto flex justify-center gap-6">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>

        <Link
          to="/string-generator"
          className="hover:text-blue-400"
        >
          String Generator
        </Link>

        <Link
          to="/translator"
          className="hover:text-blue-400"
        >
          Translator
        </Link>
      </div>
    </nav>
  );
}

export default Navbar