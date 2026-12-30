
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

// Replace this with your actual Supabase User UID
const ADMIN_UID = 'd9684b07-ff0e-48fc-ae63-98cca85b44f2'

function AdminRoute({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
      setLoading(false)
    }

    checkUser()

    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null)
      })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return <p>Checking admin access...</p>
  }

  if (!user || user.id !== ADMIN_UID) {
    return <Navigate to="/admin-login" replace />
  }

  return children
}

export default AdminRoute
