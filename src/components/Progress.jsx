/* Progress tab. Uses the history prop (water, goal, and sugar saved for
 * each day) to show:
 *  - total sugar skipped over the last 7 days
 *  - current streak of days in a row that met the water goal (today
 *    only counts once its goal is met, so the streak doesn't drop to
 *    0 in the morning)
 *  - a bar chart of the last 7 days, where each bar's height is the
 *    percent of that day's goal reached (capped at 100%) */


// Last 7 days, sugar total, and streak logic written by me. Claude AI (Anthropic) tutored me
// on the concepts that were tricky and gave more detailed explanations, but I wrote and tested the code myself. Dec 2026.
const Progress = ({ history }) => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date()
        d.setDate(d.getDate() - (6 - i))
        return d.toDateString()
    })
    const sugarThisWeek = last7Days.reduce((sum, day) => sum + (history[day]?.sugar || 0), 0)
    const metGoal = (day) => history[day] && history[day].water >= history[day].goal
    let streak = 0
    const d = new Date()
    if (!metGoal(d.toDateString())) {
        d.setDate(d.getDate() - 1)
    }
    while (metGoal(d.toDateString())) {
        streak++
        d.setDate(d.getDate() - 1)
    }

    return (
        <div className="bg-white rounded-xl shadow p-6 m-4">
            <h2 className="font-mono text-xl font-bold text-sky-600 mb-4">Your Progress</h2>
            <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                    <p className="text-gray-500">Sugar skipped this week</p>
                    <p className="text-3xl font-bold text-sky-600">{sugarThisWeek}g</p>
                </div>
                <div>
                    <p className="text-gray-500">Current streak</p>
                    <p className="text-3xl font-bold text-sky-600">🔥 {streak} {streak === 1 ? 'day' : 'days'}</p>
                </div>
            </div>
            <p className="font-bold text-lg mt-6">Your Water This Week</p>
            <div className="flex items-end gap-10 h-40 mt-4">
                {last7Days.map((day) => (
                    <div
                        key={day}
                        className="flex-1 bg-sky-400 rounded-t"
                        style={{ height: `${Math.min(100, (history[day]?.water || 0) / (history[day]?.goal || 1) * 100)}%` }}
                    ></div>
                ))}
            </div>
            <div className="flex gap-10 mt-2">
                {last7Days.map((day) => (
                    <p key={day} className="flex-1 text-center text-sm text-gray-500">{day.slice(0, 3)}</p>
                ))}
            </div>
        </div>
    )
}

export default Progress