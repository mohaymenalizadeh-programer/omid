import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Menobar from './Menobar.jsx'
import Webhomepagetexts from './Webhomepagetexts.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <Menobar />
      <Webhomepagetexts />
    </div>
  </StrictMode>,
)

