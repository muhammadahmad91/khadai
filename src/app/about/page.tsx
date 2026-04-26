export default function AboutPage() {
  return (
    <main className="min-h-screen 'bg-gradient-to-br from-white via-gray-50 to-gray-100 px-6 py-20">

      {/* HERO */}
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-light tracking-wide 'bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          About Khaddai Atelier
        </h1>

        <p className="mt-6 text-gray-600 text-lg leading-relaxed">
          We are a handcrafted embroidery studio dedicated to preserving traditional khaddai art
          while blending it with modern luxury fashion aesthetics.
        </p>
      </section>

      {/* GLASS INFO CARDS */}
      <section className="mt-20 grid md:grid-cols-3 gap-10">

        <div className="p-8 rounded-2xl bg-white/60 backdrop-blur-lg shadow-md hover:shadow-2xl transition duration-500 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Heritage</h3>
          <p className="text-gray-600">
            Rooted in generations of traditional embroidery craftsmanship.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white/60 backdrop-blur-lg shadow-md hover:shadow-2xl transition duration-500 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Design Philosophy</h3>
          <p className="text-gray-600">
            Minimal, elegant, and timeless designs inspired by nature and culture.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-white/60 backdrop-blur-lg shadow-md hover:shadow-2xl transition duration-500 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Luxury Approach</h3>
          <p className="text-gray-600">
            Every piece is crafted with precision, detail, and premium finishing.
          </p>
        </div>

      </section>

      {/* BANNER SECTION */}
      <section className="mt-24 relative rounded-3xl overflow-hidden">

        <div className="absolute inset-0 'bg-gradient-to-r from-rose-500/20 via-purple-500/20 to-indigo-500/20"></div>

        <div className="relative p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
            Crafting Elegance Since Day One
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Our mission is to bring handcrafted embroidery back into modern fashion with a luxury touch
            that speaks to refined taste.
          </p>
        </div>

      </section>

    </main>
  )
}