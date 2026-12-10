/* Onboarding modal shown to first time users. Asks for weight, age,
 * height, and activity level, shows an error if an input is empty,
 * and calculates a personalized daily water goal. */

import { useState } from "react"

const OnboardingModal = ({ setDailyGoal }) => {
    const [age, setAge] = useState('')
    const [weight, setWeight] = useState('')
    const [heightFeet, setHeightFeet] = useState('')
    const [heightInches, setHeightInches] = useState('')
    const [activityLevel, setActivityLevel] = useState('low')
    const [error, setError] = useState('')
    const handleSumbit = () => {
        if (weight === '' || age === '') {
            setError("Please enter your weight and age")
            return
        }

        // Daily water goal formula (in oz): weight x age multiplier + activity extra.
        // Started from the common saying "drink half your body weight in oz"; I added age as a factor.
        // Age multiplier: under 30 = 0.6, 30-55 = 0.55, over 55 = 0.5.
        // Activity extra: low = 0, moderate = +12 oz, high = +24 oz.
        // Source: the formula and its numbers were developed with Claude AI (Anthropic), Dec 2026.
        // I wrote the code myself from Claude's explanation.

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
        setDailyGoal(Math.round(Number(weight) * ageMultiplier + activityExtra))
    }
    return (
        <div className="bg-white rounded-xl shadow p-6 mt-10 max-w-md mx-auto flex flex-col gap-3">
            <h2 className="text-center font-bold font-mono text-2xl text-sky-600">Welcome to SipSwap</h2>
            {error && <p className="text-red-500">{error}</p>}
            <input className="border border-gray-400 rounded-lg px-3 py-2 text-center"
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Age in whole number"
            />

            <input className="border border-gray-400 rounded-lg px-3 py-2 text-center"
                type="number"
                value={heightFeet}
                onChange={(e) => setHeightFeet(e.target.value)}
                placeholder="height in feet"
            />

            <input className="border border-gray-400 rounded-lg px-3 py-2 text-center"
                type="number"
                value={heightInches}
                onChange={(e) => setHeightInches(e.target.value)}
                placeholder="height in inches"
            />

            <input className="border border-gray-400 rounded-lg px-3 py-2 text-center"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="Weight in pounds"
            />

            <select className="border border-gray-400 rounded-lg px-3 py-2 text-center" value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
            </select>
            <button className="bg-sky-200 rounded-lg px-8 py-2 self-center" onClick={handleSumbit}>Set my Goal</button>
        </div>
    )
}

export default OnboardingModal