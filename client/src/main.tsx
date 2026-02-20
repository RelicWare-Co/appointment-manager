import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { orpc } from './lib/api/orpc-client.ts'

orpc.hello({ name: "Camilo"}).then((res) => {
  console.log(res.message)
})


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
