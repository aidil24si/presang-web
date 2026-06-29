// Komponen Features untuk menampilkan hasil penelitian
// Menampilkan 3 fitur utama: Akurasi Tinggi, Klasifikasi Matang, Contoh Prediksi

function Features() {
  return (
    <section className="py-16 bg-bumiana-krem">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Hasil Penelitian Kami
          </h2>
          <p className="text-gray-600 max-w-2xl">
            Model cerdas kami dalam mendeteksi tingkat kematangan pisang.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Feature 1: Akurasi Tinggi */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-bumiana-hijau rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-bumiana-gelap">Akurasi Tinggi</h3>
            </div>
            <p className="text-gray-600">
              Deteksi kematangan pisang dengan akurasi hingga 99%
            </p>
          </div>

          {/* Feature 2: Klasifikasi Matang */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-bumiana-kuning rounded-full flex items-center justify-center mr-4 text-2xl">
                🍌
              </div>
              <h3 className="text-xl font-bold text-bumiana-gelap">Klasifikasi Matang</h3>
            </div>
            <p className="text-gray-600">
              Identifikasi pisang mentah, setengah matang, dan matang
            </p>
          </div>

          {/* Feature 3: Contoh Prediksi */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-bumiana-hijau rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-bumiana-gelap">Contoh Prediksi</h3>
            </div>
            <p className="text-gray-600">
              Hasil deteksi gambar pisang sesuai tingkat kematangan
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features