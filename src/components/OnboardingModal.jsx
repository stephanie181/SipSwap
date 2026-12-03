import { useState } from "react"

const OnboardingModal = ({ setDailyGoal }) => {
    const [weight, setWeight] = useState('')
    const handleSumbit = () => {
        setDailyGoal(Number(weight) * 0.5)
    }
    return (
        <div>
            <h2>Welcome to SipSwap</h2>
            <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Weight in pounds"
            />
            <button onClick={handleSumbit}>Set my Goal</button>
        </div>
    )
}

export default OnboardingModal