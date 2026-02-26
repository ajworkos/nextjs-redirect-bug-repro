import { SignInForm } from "./sign-in-form";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            Bug Reproduction
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            Next.js Redirect Bug
          </h1>
          <p className="text-base text-neutral-500 dark:text-neutral-400 leading-relaxed">
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm font-mono dark:bg-neutral-800">
              createRedirectRenderResult
            </code>{" "}
            fetches the redirect target without{" "}
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm font-mono dark:bg-neutral-800">
              redirect: &apos;manual&apos;
            </code>
            , causing it to follow the entire redirect chain server-side.
          </p>
        </div>

        {/* Demo cards */}
        <SignInForm />

        {/* Footer context */}
        <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
          <p className="font-medium text-neutral-700 dark:text-neutral-300 mb-1">
            How it works
          </p>
          <p className="leading-relaxed">
            Both buttons trigger a server action that calls{" "}
            <code className="rounded bg-neutral-200/70 px-1 py-0.5 text-xs font-mono dark:bg-neutral-800">
              redirect(&apos;/api/...&apos;)
            </code>{" "}
            to an internal route handler. Next.js catches the redirect and
            tries to pre-fetch the destination for RSC payload &mdash; but
            the route handler redirects externally, so there is no RSC to get.
            The fetch either errors out (Demo 1) or wastes seconds on a
            pointless round-trip (Demo 2).
          </p>
        </div>
      </div>
    </main>
  );
}
