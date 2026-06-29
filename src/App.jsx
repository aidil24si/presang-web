// Komponen utama (Root Component) aplikasi
// Komponen ini menggabungkan semua komponen landing page

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Gallery from './components/Gallery'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigasi */}
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Features Section */}
      <Features />
      
      {/* Gallery Section */}
      <Gallery />
    </div>
  )
}

export default App
