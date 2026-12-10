/* Program name: SipSwap
  Author: Stephanie Rodriguez, 
  Created: 12/02/2026. 
  AI Use: Used Claude AI for tutoring and debugging
  Description: A water tracking app for those who struggle to drink enough water every day. app gives personalized goal based on personal info from user
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
