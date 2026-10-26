
"use client";

import { useState } from "react";
import api from "@/lib/api";

type DebugAuthResult = {
  cookie_received?: boolean;
  bearer_received?: boolean;
  token_found?: boolean;
  token_expired?: boolean | null;
  tokenable_type?: string | null;
  tokenable_id?: number | null;
  message?: string;
};

export default function DebugAuthPage() {
  const [result, setResult] = useState<DebugAuthResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const checkAuthentication = async () => {
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const response = await api.get<DebugAuthResult>(
        "/api/debug-auth"
      );

      setResult(response.data);
    } catch (err: unknown) {
      if (typeof err === "object" && err !== null && "response" in err) {
        const axiosError = err as {
          response?: {
            status?: number;
            data?: unknown;
          };
        };

        setError(
          `HTTP ${axiosError.response?.status ?? "Unknown"}: ${
            JSON.stringify(axiosError.response?.data) ??
            "Request failed"
          }`
        );
      } else {
        setError(
          err instanceof Error ? err.message : "Request failed"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-2 text-2xl font-bold">
        Laravel Authentication Debug
      </h1>

      <p className="mb-5 text-sm text-gray-600">
        Calls the Laravel debug-auth endpoint using your existing
        Axios configuration and displays the authentication result.
      </p>

      <button
        type="button"
        onClick={checkAuthentication}
        disabled={loading}
        className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white disabled:opacity-50"
      >
        {loading ? "Checking..." : "Check Authentication"}
      </button>

      {error && (
        <section className="mt-5 rounded-lg border border-red-300 bg-red-50 p-4">
          <h2 className="font-semibold text-red-700">
            Request Failed
          </h2>
          <pre className="mt-2 whitespace-pre-wrap break-words text-sm text-red-800">
            {error}
          </pre>
        </section>
      )}

      {result && (
        <section className="mt-5 rounded-lg border p-4">
          <h2 className="mb-3 text-lg font-semibold">
            Authentication Result
          </h2>

          <div className="space-y-2">
            {[
              ["Cookie received", result.cookie_received],
              ["Bearer received", result.bearer_received],
              ["Token found", result.token_found],
              ["Token expired", result.token_expired],
            ].map(([label, value]) => (
              <div
                key={String(label)}
                className="flex items-center justify-between gap-4 border-b py-2"
              >
                <span>{label}</span>
                <strong>
                  {value === null
                    ? "Unknown"
                    : value === undefined
                    ? "Not returned"
                    : value
                    ? "Yes"
                    : "No"}
                </strong>
              </div>
            ))}

            <div className="border-b py-2">
              <span className="font-medium">Tokenable type:</span>
              <p className="break-all text-sm">
                {result.tokenable_type ?? "Not available"}
              </p>
            </div>

            <div className="py-2">
              <span className="font-medium">Tokenable ID:</span>
              <p>{result.tokenable_id ?? "Not available"}</p>
            </div>
          </div>

          <details className="mt-4">
            <summary className="cursor-pointer font-medium">
              Raw response
            </summary>
            <pre className="mt-2 overflow-auto rounded bg-gray-100 p-3 text-sm">
              {JSON.stringify(result, null, 2)}
            </pre>
          </details>
        </section>
      )}
    </main>
  );
}
