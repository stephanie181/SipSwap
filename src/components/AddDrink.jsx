const AddDrink = ({ addDrink }) => {
    return (
        <div className="bg-white rounded-xl shadow p-6 m-4">
            <button className="bg-sky-200 rounded-lg px-8 py-2 mr-3" onClick={() => addDrink('Water', 8)}>+8oz</button>
            <button className="bg-sky-200 rounded-lg px-8 py-2 mr-3" onClick={() => addDrink('Water', 12)}>+12oz</button>
            <button className="bg-sky-200 rounded-lg px-8 py-2 mr-3" onClick={() => addDrink('Water', 16)}>+16oz</button>
        </div>
    )
}

export default AddDrink