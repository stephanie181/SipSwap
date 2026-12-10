/* Flavors tab. Shows a grid of flavor ideas for water (emoji, name,
 * and short description). Each card has a "Try this" button that
 * sends the flavor name to App through the tryFlavor prop. */
 
 const flavorIdeas = [
    { id: 1, emoji: '🍋', name: 'Lemon + Mint', description: 'Fresh and refreshing' },
    { id: 2, emoji: '🌺', name: 'Hibiscus + Orange', description: 'Floral and tangy' },
    { id: 3, emoji: '🥒', name: 'Cucumber + Lime', description: 'Light and crisp' },
]

const Flavors = ({ tryFlavor }) => {
    return (
        <div className="bg-white rounded-xl shadow p-6 m-4">
            <h2 className="font-mono text-xl font-bold text-sky-600 mb-4">Flavor Ideas</h2>
            <div className="grid md:grid-cols-3 gap-4">
                {flavorIdeas.map((flavor) => (
                    <div className="bg-gray-200 rounded-xl p-4 text-center" key={flavor.id}>
                        <p className="text-4xl">{flavor.emoji}</p>
                        <p className="font-bold">{flavor.name}</p>
                        <p className="text-sm text-gray-600">{flavor.description}</p>
                        <button className="bg-sky-200 border border-gray-400 rounded-lg px-4 mt-2" onClick={() => tryFlavor(flavor.name)}>Try this</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Flavors