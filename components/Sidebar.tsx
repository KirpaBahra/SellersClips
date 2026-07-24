export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-zinc-950 border-r border-zinc-800 text-white p-6">
      <h1 className="text-2xl font-bold">SellerClips</h1>

      <nav className="mt-10 space-y-4">
        <button className="block hover:text-blue-400">Dashboard</button>
        <button className="block hover:text-blue-400">Projects</button>
        <button className="block hover:text-blue-400">Upload</button>
        <button className="block hover:text-blue-400">Analytics</button>
        <button className="block hover:text-blue-400">Settings</button>
      </nav>
    </aside>
  );
}