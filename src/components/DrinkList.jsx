//Created by Stephanie Rodriguez, 12/08/2026. Used Claude ai for tutoring and debugging

import trashIcon from '../assets/trash.png'
const DrinkList = ({ drinks, deleteDrink }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 m-4">
      <h2 className="font-mono text-xl font-bold text-sky-600 mb-2">Today's Drinks</h2>
      {drinks.map((drink) => (
        <div className="grid grid-cols-4 py-2" key={drink.id}>
          <span>{drink.name}</span>
          <span>{drink.ounces} oz</span>
          <span>{drink.time}</span>
          <button onClick={() => deleteDrink(drink.id)}><img src={trashIcon} alt='delete' className="w-5 h-5" /></button>
        </div>
      ))}
    </div>
  )
}

export default DrinkList