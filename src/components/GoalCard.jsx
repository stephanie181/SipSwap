const GoalCard = ({ dailyGoal, total }) => {
    return (
        <div className="bg-white rounded-xl shadow p-6 m-4">
            <p>{total} / {dailyGoal} oz</p>
        </div>
    )
}

export default GoalCard