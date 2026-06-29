// Komponen Hero section untuk halaman utama
// Menampilkan headline, deskripsi, dan CTA dengan background gambar pisang

function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-bumiana-gelap to-bumiana-hijau text-white py-20">
      {/* Background overlay dengan gambar pisang */}
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=1920')",
        }}
      ></div>

      {/* Konten Hero */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Deteksi Kematangan Buah Pisang dengan CNN-Transformer
          </h1>
          <p className="text-xl mb-8 text-gray-100">
            Kerangka Hybrid CNN-Transformer untuk analisis tingkat kematangan pisang dari citra kulit buah.
          </p>
      <button className="bg-bumiana-hijau hover:bg-bumiana-gelap text-white px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg">
            Pelajari Selengkapnya
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero