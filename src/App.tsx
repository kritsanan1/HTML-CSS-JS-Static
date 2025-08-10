import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { initializeGA } from './lib/analytics'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import ContentPortal from './pages/ContentPortal'
import PaymentPage from './pages/PaymentPage'
import AnalyticsDashboard from './pages/AnalyticsDashboard'

// Components
import Navbar from './components/Navbar'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize analytics
    initializeGA()

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-thai-blue/10 to-thai-gold/10">
        <Navbar session={session} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={!session ? <LoginPage /> : <UserDashboard />} />
          <Route path="/register" element={!session ? <RegisterPage /> : <UserDashboard />} />
          <Route path="/dashboard" element={session ? <UserDashboard /> : <LoginPage />} />
          <Route path="/admin" element={session ? <AdminDashboard /> : <LoginPage />} />
          <Route path="/content" element={session ? <ContentPortal /> : <LoginPage />} />
          <Route path="/payment" element={session ? <PaymentPage /> : <LoginPage />} />
          <Route path="/analytics" element={session ? <AnalyticsDashboard /> : <LoginPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App