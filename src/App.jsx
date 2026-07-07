import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { OpportunitiesProvider } from './contexts/OpportunitiesContext'
import AppRoutes from './router/AppRoutes'
import './App.css'
import './styles/global.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OpportunitiesProvider>
          <AppRoutes />
        </OpportunitiesProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
