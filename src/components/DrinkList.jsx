const DrinkList = ({ drinks, deleteDrink }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 m-4">
      <h2>Today's Drinks</h2>
      {drinks.map((drink) => (
        <div className="flex justify-between py-2" key={drink.id}>
          <span>{drink.name}</span>
          <span>{drink.ounces} oz</span>
          <span>{drink.time}</span>
          <button  onClick={() => deleteDrink(drink.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default DrinkList