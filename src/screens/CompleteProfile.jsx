import { useState } from 'react'
import { doc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'

export default function CompleteProfile({ user }) {
  const [nickname, setNickname] = useState('')
  const [saving, setSaving] = useState(false)

  async function save() {
    if (!nickname.trim()) {
      alert('닉네임을 입력하세요')
      return
    }
    setSaving(true)
    try {
      const ref = doc(db, 'users', user.uid)
      await setDoc(
        ref,
        { nickname: nickname.trim(), createdAt: new Date().toISOString() },
        { merge: true }
      )
      window.location.reload()
      // 저장이 끝나면 App의 프로필 훅이 재렌더링되며 자동으로 메인으로 들어갑니다.
    } catch (e) {
      alert('저장 실패: ' + e.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-svh flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-bold">닉네임 설정</h1>
      <div className="w-full max-w-sm grid gap-3">
        <input
          className="w-full border rounded-xl px-3 py-2"
          placeholder="닉네임"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />
        <button
          onClick={save}
          disabled={saving}
          className="w-full py-3 rounded-xl bg-black text-white shadow disabled:opacity-50"
        >
          {saving ? '저장중…' : '저장하고 시작하기'}
        </button>
      </div>
    </div>
  )
}