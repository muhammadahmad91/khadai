export default function Footer() {
  return (
    <footer className="mt-24 'bg-gradient-to-b from-white to-gray-100 border-t border-gray-200">

      <div className="max-w-6xl mx-auto px-6 py-16 text-center">

        {/* Brand */}
        <h2 className="text-2xl font-semibold tracking-wide text-gray-800">
          Khaddai Atelier
        </h2>

        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          Timeless handcrafted embroidery designed with elegance and precision.
        </p>

        {/* Divider */}
        <div className="w-16 'h-[1px] bg-gray-300 mx-auto my-8"></div>

        {/* Contact Only (Luxury Style) */}
        <div className="text-gray-600 space-y-2">
          <p>📍 Pakistan</p>
          <p>📞 +92 3XX XXX XXXX</p>
          <p>✉️ contact@khaddai.com</p>
        </div>

      </div>

      <div className="text-center text-gray-400 text-sm pb-6">
        © 2026 Khaddai Atelier
      </div>
    </footer>
  )
}