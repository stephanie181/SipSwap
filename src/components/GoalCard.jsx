/* Goal card for the Today tab. Shows today's date, a progress ring
 * with ounces drunk vs. the daily goal and the percent complete, and
 * an Edit Goal button. */

const GoalCard = ({ dailyGoal, total, setDailyGoal }) => {
    const dateLabel = new Date().toLocaleDateString([], {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    })
    // Percent math and goal ring (conic-gradient) written by me. Claude AI (Anthropic) tutored me
    // on how the ring works, but I wrote and tested the code myself. Dec 2026.
    const percent = Math.min(100, Math.round(total / dailyGoal * 100))
    return (
        <div className="bg-white rounded-xl shadow p-6 m-4">
            <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">{dateLabel}</p>
                <button className="bg-sky-200 rounded-lg px-3 py-2" onClick={() => setDailyGoal(null)}>Edit Goal</button>
            </div>
            <div className="flex items-center gap-8 mt-2">
                <div className="flex-1 flex justify-center">
                    <div className="w-40 h-40 rounded-full flex items-center justify-center" style={{ background: `conic-gradient(#0284c7 ${percent}%, #e0f2fe 0)` }}>
                        <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center flex-col">
                            <p className="font-semibold">{total} / {dailyGoal}</p>
                            <p className="font-semibold">oz</p>
                        </div>
                    </div>
                </div>
                <div className="flex-1 text-center border-l border-gray-200 pl-8 py-10">
                    <p className="text-sm text-gray-500">You're at</p>
                    <p className="text-4xl font-bold text-sky-600">{percent}%</p>
                    <p className="text-sm text-gray-500">of your goal!</p>
                </div>
            </div>
        </div>
    )
}

export default GoalCard