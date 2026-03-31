export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold tracking-tight">anon.space</h1>
      <p className="mt-4 text-lg text-gray-500">
        Your anonymous mental health companion.
      </p>
      <a
        href="/login"
        className="mt-8 rounded-xl bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
      >
        Get started
      </a>
    </main>
  );
}
