import React from 'react'
import { Link } from 'react-router-dom'
function Routing() {
  return (
       <div className="min-h-[90vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">
          React Router Demo
        </h1>

        <p className="text-gray-600 mb-8">
          Navigate between different React applications
          without refreshing the page.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/string-generator"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            String Generator
          </Link>

          <Link
            to="/translator"
            className="bg-green-600 text-white px-5 py-3 rounded-lg"
          >
            Translator
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Routing