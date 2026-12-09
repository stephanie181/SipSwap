//Created by Stephanie Rodriguez, 12/08/2026. Used Claude ai for tutoring and debugging

const SugarSkipped = ({ sugarGrams }) => {
    return (
        <div className="text-center font-mono bg-white rounded-xl shadow p-6 m-4 md:w-1/3">
            <p className="text-sm text-gray-500">Sugar Skipped Today</p>
            <p className="text-3xl font-bold text-sky-600">{sugarGrams}g</p>
        </div>
    )
}

export default SugarSkipped