export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Sign in</h1>
          <p className="mt-1 text-sm text-gray-500">
            We&apos;ll send a magic link to your email — no password needed.
          </p>
        </div>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-black py-3 text-sm font-medium text-white hover:bg-gray-800"
          >
            Send magic link
          </button>
        </form>
      </div>
    </main>
  );
}
