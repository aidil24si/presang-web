// Komponen Navbar untuk navigasi website
// Menampilkan logo dan menu navigasi

function Navbar() {
  return (
    <nav className="bg-bumiana-kuning shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-bumiana-hijau rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-2xl font-bold text-bumiana-gelap">Bumiana</span>
          </div>

          {/* Menu Navigasi */}
          <div className="hidden md:flex space-x-8">
            <a href="#beranda" className="text-gray-800 hover:text-green-700 font-medium">
              Beranda
            </a>
            <a href="#penelitian" className="text-gray-800 hover:text-green-700 font-medium">
              Hasil Penelitian
            </a>
            <a href="#galeri" className="text-gray-800 hover:text-green-700 font-medium">
              Galeri
            </a>
            <a href="#teknologi" className="text-gray-800 hover:text-green-700 font-medium">
              Teknologi
            </a>
            <a href="#tentang" className="bg-bumiana-hijau text-white px-6 py-2 rounded hover:bg-bumiana-gelap transition">
              Tentang Kami
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar