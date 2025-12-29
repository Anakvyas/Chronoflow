import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import CreateProvider from './context/CreateProvider.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CreateProvider>
      <App />
    </CreateProvider>
  </StrictMode>,
)
