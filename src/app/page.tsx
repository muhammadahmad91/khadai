import { DesignCard } from "@/components/DesignCard"

export default function Home() {
  return (
    <main className="min-h-screen 'bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-800 px-6 py-10">

      {/* HERO */}
      <section className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold 'bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          Elegant Khaddai Designs
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Handmade embroidery designs crafted with perfection — a blend of tradition and modern elegance.
        </p>

        <button className="mt-8 px-8 py-3 rounded-full bg-rose-500 text-white hover:bg-rose-600 transition-all duration-300 shadow-md hover:shadow-xl">
          View Collection
        </button>
      </section>

      {/* FEATURED */}
      <section>
        <h2 className="text-3xl font-semibold text-center mb-10">
          Featured Designs
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <DesignCard img="/designs/home.png" title="Floral Neck Design" />
          <DesignCard img="/designs/home2.png" title="Sleeve Embroidery" />
          <DesignCard img="/designs/home3.png" title="Dupatta Pattern" />
        </div>
      </section>

    </main>
  )
}