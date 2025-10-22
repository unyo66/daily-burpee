import { useCallback, useEffect, useMemo, useState } from "react";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebase";

function ymd(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function startOfMonth(d) {
  const dt = new Date(d.getFullYear(), d.getMonth(), 1);
  dt.setHours(0, 0, 0, 0);
  return dt;
}

function addDays(d, n) {
  const dt = new Date(d);
  dt.setDate(dt.getDate() + n);
  return dt;
}

function addMonths(d, n) {
  const dt = new Date(d);
  dt.setMonth(dt.getMonth() + n);
  return dt;
}

function getMonthMatrix(baseDate) {
  const start = startOfMonth(baseDate);
  const weekday = (start.getDay() + 6) % 7;
  const firstCell = addDays(start, -weekday);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(firstCell, i));
  return cells;
}

const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];

export default function CalendarScreen({ user }) {
  const [anchor, setAnchor] = useState(() => new Date());
  const [didDays, setDidDays] = useState(() => new Set());
  const [record, setRecord] = useState({});
  const [selected, setSelected] = useState();

  const cells = useMemo(() => getMonthMatrix(anchor), [anchor]);
  const monthStart = useMemo(() => startOfMonth(anchor), [anchor]);
  const monthKey = `${monthStart.getFullYear()}-${monthStart.getMonth()}`;
  const todayKey = ymd(new Date());

  const loadWorkouts = useCallback(async () => {
    const col = collection(db, "users", user.uid, "workouts");
    const snap = await getDocs(query(col));
    const s = new Set();
    const m = new Map();
    snap.forEach((doc) => {
      const v = doc.data();
      if (v?.date) {
        s.add(v.date);
        m[v.date] = `${v.repsPerSet}x${v.sets}`
      }
    });
    setDidDays(s);
    setRecord(m)
  }, [user?.uid]);

  useEffect(() => {
    loadWorkouts();
  }, [loadWorkouts]);

  const goPrev = () => setAnchor((d) => addMonths(d, -1));
  const goNext = () => setAnchor((d) => addMonths(d, 1));
  const goToday = () => setAnchor(new Date());

  const setSelected2 = (key) => {
    if (key === selected) {
      setSelected()
    }
    else {
      setSelected(key)
    }
  }

  const headerLabel = `${monthStart.getFullYear()}년 ${monthStart.getMonth() + 1}월`;

  return (
    <div className="h-[calc(100svh-56px-56px)] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-4">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={goPrev}
            className="px-3 py-2 rounded-xl border border-gray-200 active:scale-95 transition"
            aria-label="이전 달"
          >
            ◀
          </button>
          <div className="text-lg font-semibold select-none">{headerLabel}</div>
          <button
            onClick={goNext}
            className="px-3 py-2 rounded-xl border border-gray-200 active:scale-95 transition"
            aria-label="다음 달"
          >
            ▶
          </button>
        </div>

        {/* 오늘로 */}
        <div className="flex justify-center mb-2">
          <button
            onClick={goToday}
            className="text-xs px-2 py-1 rounded-full border border-gray-200 active:scale-95"
          >
            이번 달로
          </button>
        </div>

        {/* 요일 헤더 */}
        <div className="grid grid-cols-7 gap-2 mb-1">
          {WEEKDAYS.map((d) => (
            <div key={d} className="text-center text-xs text-gray-500 pb-1">
              {d}
            </div>
          ))}
        </div>

        {/* 날짜 셀 */}
        <div className="grid grid-cols-7 gap-2">
          {cells.map((date) => {
            const key = ymd(date);
            const inThisMonth = date.getMonth() === monthStart.getMonth();
            const isToday = key === todayKey;
            const did = didDays.has(key);
            return (
              <div
                key={`${monthKey}-${key}`}
                className={`aspect-square rounded-2xl border relative flex items-center justify-center transition active:scale-95 
                  ${isToday ? "border-black" : "border-gray-200"}
                  ${inThisMonth ? "bg-white" : "bg-gray-50"}
                `}
                title={key}
                onClick={() => setSelected2(key)}
              >
                <div
                  className={`text-xs ${inThisMonth ? "text-gray-900" : "text-gray-400"}`}
                >
                  {date.getDate()}
                </div>
                {did && (
                  <span
                    title="workout-pin"
                    className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-emerald-700 z-10"
                  />
                )}
                {key === selected && (
                  <span
                    title="workout-record"
                    className="absolute rounded-2xl bg-white z-5 text-xs font-bold"
                  >
                    {record[key]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}