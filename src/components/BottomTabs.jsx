export default function BottomTabs({ tab, setTab }) {
    return (
        <nav className="fixed bottom-0 inset-x-0 border-t bg-white/90 backdrop-blur z-20">
            <div className="grid grid-cols-2">
                <button
                    onClick={() => setTab('log')}
                    className={`py-3 text-sm ${tab === 'log' ? 'font-semibold' : 'text-gray-500'
                        }`}
                >
                    기록
                </button>
                <button
                    onClick={() => setTab('calendar')}
                    className={`py-3 text-sm ${tab === 'calendar' ? 'font-semibold' : 'text-gray-500'
                        }`}
                >
                    달력
                </button>
            </div>
        </nav>
    )
}