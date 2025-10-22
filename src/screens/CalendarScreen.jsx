import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { collection, getDocs, query } from 'firebase/firestore'
import { db } from '../firebase'


function startOfWeek(d) {
    const date = new Date(d)
    const day = (date.getDay() + 6) % 7 // 월=0 기준
    date.setDate(date.getDate() - day)
    date.setHours(0, 0, 0, 0)
    return date
}
function addDays(d, n) {
    const dt = new Date(d)
    dt.setDate(dt.getDate() + n)
    return dt
}
function ymd(d) {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
}

export default function CalendarScreen({ user }) {
    const containerRef = useRef(null)
    const [weeks, setWeeks] = useState(() => 16) // 처음 16주(약 4개월) 표시
    const [didDays, setDidDays] = useState(() => new Set())


    const thisWeekStart = useMemo(() => startOfWeek(new Date()), [])


    const loadWorkouts = useCallback(async () => {
        // 간단히 유저 전체 기록 가져와 Set으로 표시 (기록량이 많아지면 서버 필터링으로 개선)
        const col = collection(db, 'users', user.uid, 'workouts')
        const snap = await getDocs(query(col))
        const s = new Set()
        snap.forEach((doc) => {
            const v = doc.data()
            if (v?.date) s.add(v.date)
        })
        setDidDays(s)
    }, [user?.uid])


    useEffect(() => {
        loadWorkouts()
    }, [loadWorkouts])


    // 위로 스크롤 시 주 수 추가 (무한 스크롤 업)
    const onScroll = () => {
        const el = containerRef.current
        if (!el) return
        if (el.scrollTop < 40) {
            setWeeks((w) => Math.min(w + 12, 520)) // 안전 상한 (약 10년)
            // 스크롤 점프 방지: 약간 내려줌
            el.scrollTop = el.scrollTop + 200
        }
    }


    const cells = []
    for (let w = 0; w < weeks; w++) {
        const weekStart = addDays(thisWeekStart, -7 * w)
        for (let i = 0; i < 7; i++) {
            const d = addDays(weekStart, i)
            const key = ymd(d)
            cells.push({ key, date: d })
        }
    }
    return (
        <div
            ref={containerRef}
            onScroll={onScroll}
            className="h-[calc(100svh-56px-56px)] overflow-y-auto px-3 pt-3 pb-24"
        >
            <div className="grid grid-cols-7 gap-2">
                {['월', '화', '수', '목', '금', '토', '일'].map((d) => (
                    <div key={d} className="text-center text-xs text-gray-500 pb-1">
                        {d}
                    </div>
                ))}
                {cells.map(({ key, date }) => {
                    const isToday = key === ymd(new Date())
                    const did = didDays.has(key)
                    return (
                        <div
                            key={key}
                            className={`aspect-square rounded-2xl border flex items-center justify-center relative ${isToday ? 'border-black' : 'border-gray-200'
                                }`}
                        >
                            <div className="text-xs">{date.getDate()}</div>
                            {did && (
                                <span
                                    title="운동 완료"
                                    className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-emerald-700"
                                />
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}