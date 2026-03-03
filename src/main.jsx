import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import FilterPage from './FilterPage.jsx'
import { regionLoader } from './loaders.js'

const router = createBrowserRouter([
  {
    path: '/',
    element: <FilterPage />,
    loader: regionLoader,
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
