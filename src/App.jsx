import './App.css'
import Header from './components/Header'
import OnboardingModal from './components/OnboardingModal'
import GoalCard from './components/GoalCard'
import AddDrink from './components/AddDrink'
import DrinkList from './components/DrinkList'
import { useState } from 'react'

const App = () => {
  const [activeTab, setActiveTab] = useState('today')
  const [dailyGoal, setDailyGoal] = useState(null)
  const [drinks, setDrinks] = useState([])

  const addDrink = (name, ounces) => {
    const newDrink = {
      id: Date.now(),
      name,
      ounces,
      time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit'})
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
      {dailyGoal !== null && <GoalCard dailyGoal={dailyGoal} total={total} />}
      {dailyGoal !== null && <AddDrink addDrink={addDrink} />}
      {dailyGoal !== null && <DrinkList drinks={drinks} deleteDrink={deleteDrink} />}
    </main>
  )
}

export default App