import { DesignCard } from "@/components/DesignCard"

export default function DesignsPage() {
  return (
    <main className="min-h-screen 'bg-gradient-to-br from-white via-gray-50 to-gray-100 px-6 py-16">

      {/* Header */}
      <section className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-light tracking-wide text-gray-800">
          The Collection
        </h1>

        <p className="text-gray-500 mt-6 max-w-xl mx-auto text-lg">
          A refined selection of handcrafted khaddai designs — where tradition meets modern luxury.
        </p>
      </section>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-12">

        <DesignCard img="/designs/design 1.png" title="Ivory Floral Neckline" />
        <DesignCard img="/designs/design2.png" title="Silk Thread Sleeves" />
        <DesignCard img="/designs/design3.png" title="Soft Pastel Dupatta" />
        <DesignCard img="/designs/design4.png" title="Bridal Gold Work" />
        <DesignCard img="/designs/design5.png" title="Minimal Linen Pattern" />
        <DesignCard img="/designs/design6.png" title="Classic Mughal Motif" />

      </div>

    </main>
  )
}