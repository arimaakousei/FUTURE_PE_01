import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import GlowGraceSalon from './GlowGraceSalon'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlowGraceSalon />
  </StrictMode>,
)
