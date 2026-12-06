import './App.css'
import Header from './components/Header'
import OnboardingModal from './components/OnboardingModal'
import GoalCard from './components/GoalCard'
import AddDrink from './components/AddDrink'
import DrinkList from './components/DrinkList'
import { useState, useEffect } from 'react'

const today = new Date().toDateString()

const App = () => {
  const [activeTab, setActiveTab] = useState('today')
  const [dailyGoal, setDailyGoal] = useState(() => {
    const saved = localStorage.getItem('dailyGoal')
    return saved ? Number(saved) : null
  })

  const [drinks, setDrinks] = useState(() => {
    const saved = localStorage.getItem('drinks')
    const savedDate = localStorage.getItem('drinksDate')
    return saved && savedDate === today ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (dailyGoal !== null) {
      localStorage.setItem('dailyGoal', dailyGoal)
    }
  }, [dailyGoal])

  useEffect(() => {
    localStorage.setItem('drinks', JSON.stringify(drinks))
    localStorage.setItem('drinksDate', today)
  }, [drinks, today])

  const addDrink = (name, ounces) => {
    const newDrink = {
      id: Date.now(),
      name,
      ounces,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    }
    setDrinks([...drinks, newDrink])
  }

  const deleteDrink = (id) => {
    setDrinks(drinks.filter((drink) => drink.id !== id))
  }

  const total = drinks.reduce((sum, drink) => sum + drink.ounces, 0)
  return (
    <main className='min-h-screen bg-sky-200'>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      {dailyGoal === null && <OnboardingModal setDailyGoal={setDailyGoal} />}

      {activeTab === 'today' && (
        <div className='max-w-5xl mx-auto'>
          <div className='grid md:grid-cols-2'>
            {dailyGoal !== null && <GoalCard dailyGoal={dailyGoal} total={total} setDailyGoal={setDailyGoal} />}
            {dailyGoal !== null && <AddDrink addDrink={addDrink} />}
          </div>
          {dailyGoal !== null && <DrinkList drinks={drinks} deleteDrink={deleteDrink} />}
        </div>
      )}

      {activeTab === 'flavors' && (
        <div className="bg-white rounded-xl shadow p-6 m-4">
          <p>page coming soon</p>
        </div>
      )}

      {activeTab === 'progress' && (
        <div className="bg-white rounded-xl shadow p-6 m-4">
          <p>page coming soon</p>
        </div>
      )}
    </main>
  )
}

export default App