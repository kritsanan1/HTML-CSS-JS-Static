
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import { Session } from '@supabase/supabase-js'

// Pages
import LandingPage from './pages/LandingPage'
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
      setLoading(false)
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
          <Route path="/dashboard" element={<UserDashboard session={session} />} />
          <Route path="/admin" element={<AdminDashboard session={session} />} />
          <Route path="/content" element={<ContentPortal session={session} />} />
          <Route path="/payment" element={<PaymentPage session={session} />} />
          <Route path="/analytics" element={<AnalyticsDashboard session={session} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
