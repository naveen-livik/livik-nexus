"use client";

import { useState } from "react";
import api from "@/services/api";

export default function Home() {
  const [requirement, setRequirement] = useState("");
  const [response, setResponse] = useState("");

  const handleAnalyze = async () => {
    try {
      const result = await api.post("/analyze", {
        requirement,
      });

      setResponse(result.data.analysis);
    } catch (error) {
      console.error(error);
      setResponse("Something went wrong");
    }
  };

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold">Likvik Nexus</h1>

      <p className="mt-2 text-gray-600">Where AI Agents Work Together</p>

      <textarea
        className="w-full h-40 border rounded-lg p-4 mt-8"
        placeholder="Enter your project requirement..."
        value={requirement}
        onChange={(e) => setRequirement(e.target.value)}
      />

      <button
        onClick={handleAnalyze}
        className="mt-4 px-6 py-3 bg-black text-white rounded-lg"
      >
        Analyze Requirement
      </button>

      {response && (
        <div className="mt-8 p-4 border rounded-lg">
          <h2 className="font-bold mb-2">Response</h2>

          <p>{response}</p>
        </div>
      )}
    </main>
  );
}
