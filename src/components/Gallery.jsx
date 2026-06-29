// Komponen Gallery untuk menampilkan galeri deteksi kematangan
// Menampilkan 4 kategori: Mentah, Busuk, Matang, dan Hasil Prediksi

function Gallery() {
  // Data galeri dengan kategori dan deskripsi
  const galleryItems = [
    {
      id: 1,
      title: "Mentah",
      description: "Pisang dalam kondisi mentah",
      color: "bg-bumiana-hijau",
      image:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400",
    },
    {
      id: 2,
      title: "Busuk",
      description: "Pisang yang sudah busuk",
      color: "bg-yellow-900",
      image:
        "https://images.unsplash.com/photo-1603833665858-e61d17a86271?w=400",
    },
    {
      id: 3,
      title: "Matang",
      description: "Pisang yang sudah matang",
      color: "bg-bumiana-kuning",
      image:
        "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400",
    },
    {
      id: 4,
      title: "Hasil Prediksi",
      description: "Tampilan hasil deteksi",
      color: "bg-bumiana-gelap",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400",
    },
  ];

  return (
    <section className="py-16 bg-bumiana-krem">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Galeri Deteksi Kematangan
          </h2>
          <p className="text-gray-600">
            Contoh hasil deteksi kematangan pisang.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition group"
            >
              {/* Gambar */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* Overlay dengan label */}
              <div
                className={`absolute bottom-0 left-0 right-0 ${item.color} bg-opacity-90 text-white p-4`}
              >
                <h3 className="font-bold text-lg">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
