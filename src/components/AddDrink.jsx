/* Add a Drink card. Lets the user pick Water or Other, add a drink with
 * the preset +8, +12, or +16 oz buttons, or enter a custom amount. */


import { useState } from "react"
// calculator icon, creator: srip. Source: Flaticon. url: https://www.flaticon.com/free-icons/calculator
import calculatorIcon from '../assets/calculator.png'

const AddDrink = ({ addDrink, selectedFlavor, setSelectedFlavor }) => {
    const [drinkType, setDrinkType] = useState('Water')
    const [otherDrink, setOtherDrink] = useState('')
    const [customAmount, setCustomAmount] = useState('')
    const [showCustom, setShowCustom] = useState(false)
    const waterName = selectedFlavor ? `${selectedFlavor} Water` : 'Water'
    const drinkName = drinkType === 'Other' ? otherDrink : waterName
    const handleAdd = (ounces) => {
        if (ounces <= 0) {
            return
        }
        if (drinkType === 'Other' && otherDrink === '') {
            return
        }
        addDrink(drinkName, ounces)
        setOtherDrink('')
        setCustomAmount('')
        setShowCustom(false)
        setSelectedFlavor(null)
    }
    return (
        <div className="bg-white rounded-xl shadow p-6 m-4">
            {selectedFlavor && <p className="mb-3"><b>Flavor: {selectedFlavor}</b> <button className="text-red-500 font-bold rounded-sm" onClick={() => setSelectedFlavor(null)}>X</button> </p>}
            <div className="flex gap-3">
                <button className={`rounded-lg px-8 py-2 flex-1 ${drinkType === 'Water' ? 'bg-sky-600' : 'bg-white border border-gray-400'}`} onClick={() => setDrinkType('Water')}>Water</button>
                <button className={`rounded-lg px-8 py-2 flex-1 ${drinkType === 'Other' ? 'bg-sky-600' : 'bg-white border border-gray-400'}`} onClick={() => setDrinkType('Other')}>Other</button>
            </div>
            {drinkType === 'Other' && (<input className="bg-gray-300 rounded-lg px-3 py-2 mt-4 w-full text-center"
                type="text"
                value={otherDrink}
                onChange={(e) => setOtherDrink(e.target.value)}
                placeholder="What are you drinking?"
            />
            )}
            <div className="flex gap-3 mt-4">
                <button className=" flex-1 bg-sky-200 rounded-lg px-8 py-2" onClick={() => handleAdd(8)}>+8oz</button>
                <button className="flex-1 bg-sky-200 rounded-lg px-8 py-2" onClick={() => handleAdd(12)}>+12oz</button>
                <button className="flex-1 bg-sky-200 rounded-lg px-8 py-2" onClick={() => handleAdd(16)}>+16oz</button>
            </div>
            <button className="w-full mt-4 rounded-lg py-2 bg-gray-300 flex items-center justify-center gap-2" onClick={() => setShowCustom(!showCustom)}> <img src={calculatorIcon} alt="Calculator" className="w-5 h-5" />Custom Amount</button>
            {showCustom && (
                <div className="flex gap-3 mt-4">
                    <input className="bg-sky-200 rounded-lg px-3 py-2 flex-1 text-center"
                        type="number"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="Custom oz"
                    />
                    <button className='rounded-lg px-3 py-2 bg-sky-200 border border-gray-400' onClick={() => handleAdd(Number(customAmount))}>Add</button>
                </div>
            )}
        </div>
    )
}

export default AddDrink