
"use client";

import { useState } from "react";
import api from "@/lib/api";

type TestResult = {
  name: string;
  status: "success" | "error" | "pending";
  httpStatus?: number;
  data?: unknown;
  error?: string;
};

export default function DebugAuthTestPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(false);

  const endpoints = [
    {
      name: "Cookie and token validation",
      url: "/api/debug-auth",
    },
    {
      name: "Request user before auth middleware",
      url: "/api/debug-auth-user",
    },
    {
      name: "Sanctum guard authentication",
      url: "/api/debug-sanctum-guard",
    },
    {
      name: "Protected patient endpoint",
      url: "/api/patient/appointment-holds",
      method: "GET",
    },
  ];

  const runTests = async () => {
    setLoading(true);
    setResults([]);

    const testResults: TestResult[] = [];

    for (const endpoint of endpoints) {
      try {
        const response =
          endpoint.method === "GET"
            ? await api.get(endpoint.url)
            : await api.get(endpoint.url);

        testResults.push({
          name: endpoint.name,
          status: "success",
          httpStatus: response.status,
          data: response.data,
        });
      } catch (error: any) {
        testResults.push({
          name: endpoint.name,
          status: "error",
          httpStatus: error?.response?.status,
          data: error?.response?.data,
          error:
            error?.response?.data?.message ||
            error?.message ||
            "Request failed",
        });
      }

      setResults([...testResults]);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold">
          Laravel Sanctum Authentication Test
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Tests cookie receipt, token validation, Sanctum guard resolution,
          and a protected API route.
        </p>

        <button
          type="button"
          onClick={runTests}
          disabled={loading}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Running tests..." : "Run authentication tests"}
        </button>

        <div className="mt-6 space-y-4">
          {results.map((result, index) => (
            <section
              key={result.name}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-semibold">
                  {index + 1}. {result.name}
                </h2>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    result.status === "success"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {result.httpStatus
                    ? `HTTP ${result.httpStatus}`
                    : result.status.toUpperCase()}
                </span>
              </div>

              {result.error && (
                <p className="mt-3 text-sm text-red-600">
                  {result.error}
                </p>
              )}

              <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-4 text-xs text-green-300">
                {JSON.stringify(
                  result.data ?? { message: result.error },
                  null,
                  2
                )}
              </pre>
            </section>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Diagnostic page only. Remove it after testing.
        </p>
      </div>
    </main>
  );
}
