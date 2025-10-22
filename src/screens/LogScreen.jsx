import { useEffect, useState } from 'react'
import { collection, doc, setDoc } from 'firebase/firestore'
import { db } from '../firebase'

function ymd(date = new Date()) {
    // YYYY-MM-DD (local)
    const tzDate = new Date(date)
    const y = tzDate.getFullYear()
    const m = String(tzDate.getMonth() + 1).padStart(2, '0')
    const d = String(tzDate.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
}


export default function LogScreen({ user }) {
    const [reps, setReps] = useState('')
    const [sets, setSets] = useState('')
    const [saving, setSaving] = useState(false)
    const todayKey = ymd(new Date())


    async function save() {
        const r = parseInt(reps, 10)
        const s = parseInt(sets, 10)
        if (!r || !s) {
            alert('정수로 입력하세요 (예: 10개씩 5세트)')
            return
        }
        setSaving(true)
        try {
            // users/{uid}/workouts/{YYYY-MM-DD}
            const wRef = doc(collection(db, 'users', user.uid, 'workouts'), todayKey)
            await setDoc(
                wRef,
                {
                    date: todayKey,
                    repsPerSet: r,
                    sets: s,
                    total: r * s,
                    updatedAt: new Date().toISOString(),
                },
                { merge: true }
            )
            alert('기록 완료!')
            setReps('')
            setSets('')
        } finally {
            setSaving(false)
        }
    }
    useEffect(() => {
        // 모바일 키보드에서 편의
        const el = document.getElementById('reps-input')
        el?.focus()
    }, [])


    return (
    <div className="h-[calc(100svh-56px-56px)] flex items-center p-4">
        <div className="px-4 pb-24 pt-4 grid gap-8 w-full">
            <div className="text-sm text-gray-600">오늘({todayKey})</div>
            <div className="flex grid-cols-2 gap-3 items-end flex-col">
                <div className="grid gap-1 w-full">
                    <label className="text-sm text-gray-600">몇 개씩</label>
                    <input
                        id="reps-input"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className="border rounded-xl px-3 py-3 text-lg"
                        placeholder="예: 10"
                        value={reps}
                        onChange={(e) => setReps(e.target.value.replace(/[^0-9]/g, ''))}
                    />
                </div>
                <div className="grid gap-1 w-full">
                    <label className="text-sm text-gray-600">몇 세트</label>
                    <input
                        inputMode="numeric"
                        pattern="[0-9]*"
                        className="border rounded-xl px-3 py-3 text-lg"
                        placeholder="예: 5"
                        value={sets}
                        onChange={(e) => setSets(e.target.value.replace(/[^0-9]/g, ''))}
                    />
                </div>
            </div>


            <button
                disabled={saving}
                onClick={save}
                className="mt-2 w-full py-4 rounded-2xl bg-black text-white text-lg font-semibold active:scale-[0.98] disabled:opacity-50"
            >
                기록하기
            </button>
        </div>
        </div>
    )
}