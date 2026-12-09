/*Created by Stephanie Rodriguez, 12/08/2026. Used Claude ai for tutoring and debugging
  A water tracking app for those who struggle to drink enough water everyday
  app gives personalized goal based off personal info from user*/

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
