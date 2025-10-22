import { useEffect, useState } from 'react'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../firebase'


export default function Header({ user, onLogout }) {
    const [nickname, setNickname] = useState('')

    async function handleLeave() {
        if (window.confirm('모든 정보가 삭제됩니다. 계속하시겠습니까?')) {
            try {
                const ref = doc(db, 'users', user.uid)
                await deleteDoc(ref)
                alert('탈퇴 완료!')
                onLogout()
            } catch (err) {
                console.error(err)
                alert('탈퇴 실패: ' + err.message)
            }
        }
    }

    useEffect(() => {
        let active = true
        async function fetchNickname() {
            if (!user) return
            const ref = doc(db, 'users', user.uid)
            const snap = await getDoc(ref)
            if (snap.exists() && active) setNickname(snap.data().nickname || '')
        }
        fetchNickname()
        return () => (active = false)
    }, [user])


    return (
        <header className="w-full sticky top-0 z-20 bg-white/80 backdrop-blur border-b px-4 py-3 flex items-center justify-between">
            <div className="text-lg font-semibold">DAILY BURPEE</div>
            <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">{nickname || '익명'}</span>
                <button
                    onClick={onLogout}
                    className="text-sm px-3 py-1 rounded-xl border hover:bg-gray-50 active:scale-[0.98]"
                >
                    로그아웃
                </button>
                <button
                    onClick={handleLeave}
                    className="text-sm px-3 py-1 rounded-xl border hover:bg-gray-50 active:scale-[0.98]"
                >
                    탈퇴
                </button>
            </div>
        </header>
    )
}