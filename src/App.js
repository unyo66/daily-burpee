import { useState } from 'react'
import { useAuth } from './hooks/useAuth'
import Header from './components/Header'
import BottomTabs from './components/BottomTabs'
import AuthGate from './screens/AuthGate'
import LogScreen from './screens/LogScreen'
import MonthlyCalendar from './screens/MonthlyCalendar'
import { useUserProfile } from './hooks/useUserProfile'
import CompleteProfile from './screens/CompleteProfile'

export default function App() {
  const { user, loading, logout } = useAuth()
  const { profile, loading: profileLoading } = useUserProfile(user) // ← 항상 호출

  if (loading) {
    return <div className="min-h-svh grid place-items-center">로딩중…</div>
  }

  if (!user) {
    return <AuthGate />
  }

  if (profileLoading) {
    return <div className="min-h-svh grid place-items-center">프로필 확인중…</div>
  }

  if (!profile?.nickname) {
    return <CompleteProfile user={user} />
  }

  return (
    <div className="min-h-svh bg-white">
      <Header user={user} onLogout={logout} />
      <MainTabs user={user} />
    </div>
  )
}

function MainTabs({ user }) {
  const [tab, setTab] = useState('log')
  return (
    <>
      {tab === 'log' ? <LogScreen user={user} /> : <MonthlyCalendar user={user} />}
      <BottomTabs tab={tab} setTab={setTab} />
    </>
  )
}