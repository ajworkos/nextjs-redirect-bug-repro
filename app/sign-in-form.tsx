"use client";

import { signInError, signInSlow } from "./actions";

export function SignInForm() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Demo 1 — error */}
      <form
        action={async (formData: FormData) => {
          await signInError(formData);
        }}
        className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950"
      >
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-950 dark:text-red-400">
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
            />
          </svg>
          Error
        </div>
        <h2 className="text-lg font-semibold mb-1">Redirect Count Exceeded</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">
          Server action &rarr;{" "}
          <code className="text-xs font-mono rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-800">
            /api/login
          </code>{" "}
          &rarr; httpbin{" "}
          <code className="text-xs font-mono rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-800">
            /redirect/20
          </code>
        </p>
        <input
          name="email"
          type="email"
          defaultValue="user@example.com"
          required
          hidden
        />
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-700 active:bg-red-800"
        >
          Trigger Error
        </button>
      </form>

      {/* Demo 2 — latency */}
      <form
        action={async (formData: FormData) => {
          await signInSlow(formData);
        }}
        className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950"
      >
        <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-400">
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          Slow
        </div>
        <h2 className="text-lg font-semibold mb-1">Wasted Latency</h2>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">
          Server action &rarr;{" "}
          <code className="text-xs font-mono rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-800">
            /api/login-slow
          </code>{" "}
          &rarr; httpbin{" "}
          <code className="text-xs font-mono rounded bg-neutral-100 px-1 py-0.5 dark:bg-neutral-800">
            /delay/3
          </code>
        </p>
        <input
          name="email"
          type="email"
          defaultValue="user@example.com"
          required
          hidden
        />
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-amber-600 active:bg-amber-700"
        >
          Trigger Latency
        </button>
      </form>
    </div>
  );
}
