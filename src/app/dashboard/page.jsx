"use client";
import { useState } from "react";

export default function Dashboard() {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const callApi = async () => {
    setLoading(true); // Set loading state to true
    setResponse(""); // Clear previous response
    try {
      const res = await fetch("/api/rate-limit", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2)); // Format JSON for better readability
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h1 className="text-2xl font-bold">Welcome to Dashboard 🚀</h1>
      <button
        onClick={callApi}
        className={`px-4 py-2 rounded-lg text-white ${
          loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
        disabled={loading} // Disable button while loading
        aria-label="Trigger API call"
      >
        {loading ? "Loading..." : "Trigger API"}
      </button>
      {response && (
        <pre className="mt-4 text-sm bg-gray-100 p-4 rounded-lg w-full max-w-2xl overflow-auto">
          {response}
        </pre>
      )}
    </div>
  );
}