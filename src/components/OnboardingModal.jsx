import { use, useState } from "react"

const OnboardingModal = ({ setDailyGoal }) => {
    const [age, setAge] = useState('')
    const [weight, setWeight] = useState('')
    const [heightFeet, setHeightFeet] = useState('')
    const [heightInches, setHeightInches] = useState('')
    const [activityLevel, setActivityLevel] = useState('low')
    const [error, setError] = useState('')
    const handleSumbit = () => {
        if (weight ==='' || age === '') {
            setError("Please enter your weight and age")
            return
        }

        let activityExtra = 0
        if (activityLevel === 'moderate') {
            activityExtra = 12
        } else if (activityLevel === 'high') {
            activityExtra = 24
        }

        let ageMultiplier = 0.6
        if (Number(age) >= 30 && Number(age) <= 55) {
            ageMultiplier = 0.55
        } else if (Number(age) > 55) {
            ageMultiplier = 0.5
        }
        setDailyGoal(Number(weight) * ageMultiplier + activityExtra)
    }
    return (
        <div>
            <h2>Welcome to SipSwap</h2>
             {error && <p className="text-red-500">{error}</p>}
            <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Age in whole number"
            />

            <input
                type="number"
                value={heightFeet}
                onChange={(e) => setHeightFeet(e.target.value)}
                placeholder="height in feet"
            />

            <input
                type="number"
                value={heightInches}
                onChange={(e) => setHeightInches(e.target.value)}
                placeholder="height in inches"
            />

            <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Weight in pounds"
            />

            <select value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
            </select>
            <button onClick={handleSumbit}>Set my Goal</button>
        </div>
    )
}

export default OnboardingModal