"use client";
import { useState, useEffect } from "react";

export const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count !== 0 && count % 10 === 0) {
      alert(` Count reached ${count}, divisible by 10!`);
    }
  }, [count]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Counter</h1>

      <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
        
        <p className="text-5xl font-bold mb-6 text-gray-800">{count}</p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg"
          >
            +
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            -
          </button>

          <button
            onClick={() => setCount(0)}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg"
          >
            Reset
          </button>
        </div>

      </div>

    </div>
  );
}