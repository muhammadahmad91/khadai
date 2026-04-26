export function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black/70 backdrop-blur border-b border-pink-500/20 sticky top-0 z-50">
      <h1 className="text-xl font-bold text-pink-400 tracking-wide">Khaddai Designs</h1>
      <div className="space-x-6 text-sm">
        <a href="/" className="hover:text-pink-400 transition">Home</a>
        <a href="/designs" className="hover:text-purple-400 transition">Designs</a>
        <a href="/about" className="hover:text-cyan-400 transition">About</a>
      </div>
    </nav>
  )
}
