export default function ChatPage() {
  return (
    <main className="flex h-screen flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 px-6 py-4">
        <h1 className="text-sm font-semibold">anon.space</h1>
      </header>

      {/* Message thread */}
      <div className="flex-1 overflow-y-auto p-6">
        <p className="text-sm text-gray-400">[ Messages will appear here ]</p>
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Say something…"
            className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-black"
          />
          <button className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-800">
            Send
          </button>
        </div>
      </div>
    </main>
  );
}
