/* Sugar Skipped Today card. Displays how many grams of sugar the user
 * has skipped today by drinking water instead of sugary drinks. The
 * total is calculated in App and passed in through the sugarGrams prop. */

const SugarSkipped = ({ sugarGrams }) => {
    return (
        <div className="text-center font-mono bg-white rounded-xl shadow p-6 m-4 md:w-1/3">
            <p className="text-sm text-gray-500">Sugar Skipped Today</p>
            <p className="text-3xl font-bold text-sky-600">{sugarGrams}g</p>
        </div>
    )
}

export default SugarSkipped