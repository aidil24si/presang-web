// Entry point utama aplikasi React
// File ini bertugas untuk merender komponen App ke dalam elemen root di HTML

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Mengambil elemen root dari HTML
const rootElement = document.getElementById('root')

// Membuat root dan merender aplikasi
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)