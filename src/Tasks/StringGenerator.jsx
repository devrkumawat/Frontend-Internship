import React from 'react'
import { useState, useEffect, useCallback } from 'react'
function StringGenerator() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold text-center mb-5">
          Random String Generator
        </h1>

        <label className="block mb-2 font-medium">
          Enter String Length
        </label>

        <input
          type="number"
          min="1"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full border p-2 rounded-lg mb-4"
        />

        <button
          onClick={generateString}
          className="w-full bg-blue-600 text-white py-2 rounded-lg"
        >
          Generate String
        </button>

        <div className="mt-5 p-3 bg-gray-100 rounded-lg break-all">
          {randomString}
        </div>
      </div>
    </div>
  );

}

export default StringGenerator