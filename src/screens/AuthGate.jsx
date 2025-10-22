import { useState } from 'react'
import { auth, db, provider } from '../firebase'
import { signInWithPopup } from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'

export default function AuthGate() {
  const [nickname, setNickname] = useState('')
  const [userPending, setUserPending] = useState(null)
  const [showJoin, setShowJoin] = useState(false)

  async function handleGoogleLogin() {
    try {
      const { user } = await signInWithPopup(auth, provider)
      if (!user) return

      const ref = doc(db, 'users', user.uid)
      const snap = await getDoc(ref)

      if (snap.exists() && snap.data().nickname) {
        // 이미 닉네임 있음 → 완료
        setShowJoin(false)
      } else {
        // 닉네임 없음 → join 단계로 전환
        setUserPending(user)
        setShowJoin(true)
      }
    } catch (err) {
      console.error(err)
      alert('로그인 실패: ' + err.message)
    }
  }

  async function handleJoin() {
    if (!nickname.trim() || !userPending) {
      alert('닉네임을 입력하세요')
      return
    }
    try {
      const ref = doc(db, 'users', userPending.uid)
      await setDoc(ref, {
        nickname: nickname.trim(),
        createdAt: new Date().toISOString(),
      })
      setShowJoin(false)
      setUserPending(null)
      alert('가입 완료! 다시 로그인해주세요.')
    } catch (err) {
      console.error(err)
      alert('가입 실패: ' + err.message)
    }
  }

  return (
    <div className="min-h-svh flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-bold">버피 기록</h1>

      {!showJoin ? (
        <button
          onClick={handleGoogleLogin}
          className="w-full max-w-sm py-3 rounded-xl border shadow-sm active:scale-[0.98]"
        >
          Google 로그인
        </button>
      ) : (
        <div className="w-full max-w-sm grid gap-3">
          <input
            className="w-full border rounded-xl px-3 py-2"
            placeholder="닉네임을 입력하세요"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
          <button
            onClick={handleJoin}
            className="w-full py-3 rounded-xl bg-black text-white shadow active:scale-[0.98]"
          >
            Join
          </button>
        </div>
      )}
    </div>
  )
}