"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an accessible place or console
    console.error(error);
  }, [error]);

  return (
    <div className="absolute inset-0 bg-red-100 flex items-center justify-center p-10 z-50">
      <div className="bg-white p-6 rounded shadow-xl text-red-900 border border-red-500 max-w-2xl w-full">
        <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
        <pre className="whitespace-pre-wrap overflow-auto max-h-96 text-sm">{error.message}</pre>
        <pre className="whitespace-pre-wrap overflow-auto max-h-96 text-sm mt-4 text-gray-500 cursor-text user-select-all">{error.stack}</pre>
        <button
          className="mt-6 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          onClick={() => reset()}
        >
          Try again
        </button>
      </div>
    </div>
  );
}
