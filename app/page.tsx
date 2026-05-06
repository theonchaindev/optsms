"use client";

import { useActionState } from "react";
import { submitPhone, type ActionState } from "./actions";

const initialState: ActionState = { status: "idle", message: "" };

export default function Home() {
  const [state, formAction, pending] = useActionState(submitPhone, initialState);

  return (
    <main className="min-h-screen flex items-center justify-center bg-blue-600">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md mx-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Opt Out</h1>
        <p className="text-gray-500 text-sm mb-6">Enter your phone number to opt out.</p>

        {state.status === "success" ? (
          <div className="text-center py-4" aria-live="polite">
            <div className="text-4xl mb-3">✓</div>
            <p className="text-gray-800 font-semibold text-lg">You have been opted out.</p>
            <p className="text-gray-500 text-sm mt-1">Your number has been removed from our list.</p>
          </div>
        ) : (
          <form action={formAction} className="space-y-5">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder=""
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-2.5 rounded-lg transition-colors"
            >
              {pending ? "Submitting…" : "Submit"}
            </button>

            {state.status === "error" && (
              <p className="text-red-600 text-sm text-center" aria-live="polite">
                {state.message}
              </p>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
