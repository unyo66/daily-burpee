import { useEffect, useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'

export function useUserProfile(user) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    async function run() {
      // user가 없을 때도 호출되므로 여기서 바로 처리
      if (!user) {
        if (!active) return
        setProfile(null)
        setLoading(false)
        return
      }
      setLoading(true)
      const ref = doc(db, 'users', user.uid)
      const snap = await getDoc(ref)
      if (!active) return
      setProfile(snap.exists() ? snap.data() : null)
      setLoading(false)
    }
    run()
    return () => { active = false }
  }, [user])

  return { profile, loading }
}