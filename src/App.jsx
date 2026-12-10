/* Main app component for SipSwap. Holds the app's state (active tab,
 * daily goal, and drinks list), saves it to localStorage, and resets
 * the drinks each new day. Shows the onboarding modal for first-time
 * users and switches between the Today, Flavors, and Progress tabs. */

import './App.css'
import Header from './components/Header'
import OnboardingModal from './components/OnboardingModal'
import GoalCard from './components/GoalCard'
import AddDrink from './components/AddDrink'
import DrinkList from './components/DrinkList'
import SugarSkipped from './components/SugarSkipped'
import Flavors from './components/Flavors'
import Progress from './components/Progress'
import { useState, useEffect } from 'react'

const today = new Date().toDateString()

const App = () => {
  const [activeTab, setActiveTab] = useState('today')
  const [selectedFlavor, setSelectedFlavor] = useState(null)
  const [dailyGoal, setDailyGoal] = useState(() => {
    
    // localStorage saving/loading and daily drink reset written by me. Claude AI (Anthropic) tutored me
    // to understand and review the idea for the first few, then I repeated the same pattern on my own for the rest. Dec 2026.
    const saved = localStorage.getItem('dailyGoal')
    return saved ? Number(saved) : null
  })

  const [drinks, setDrinks] = useState(() => {
    const saved = localStorage.getItem('drinks')
    const savedDate = localStorage.getItem('drinksDate')
    return saved && savedDate === today ? JSON.parse(saved) : []
  })

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('history')
    return saved ? JSON.parse(saved) : {}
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

  useEffect(() => {
    localStorage.setItem('history', JSON.stringify(history))
  }, [history])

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

  const tryFlavor = (name) => {
    setSelectedFlavor(name)
    setActiveTab('today')
  }

  const total = drinks.reduce((sum, drink) => sum + drink.ounces, 0)
  const waterTotal = drinks.filter((drink) => drink.name.endsWith('Water')).reduce((sum, drink) => sum + drink.ounces, 0)
  // The math: 39g of sugar / 12oz can of coca cola = 3.25g per oz
  // Source: "How Much Sugar Is in Soda? A Complete Guide to Sugar, Serving Sizes, and Smarter Choices" - Sprecher Brewery url: https://sprecherbrewery.com/blogs/resources/how-much-sugar-is-in-soda-a-complete-guide-to-sugar-serving-sizes
  const sugarGrams = Math.round(waterTotal * 3.25)

  useEffect(() => {
    if (dailyGoal === null) {
      return
    }
    setHistory((prev) => ({
      ...prev,
      [today]: { water: waterTotal, sugar: sugarGrams, goal: dailyGoal }
    }))
  }, [waterTotal, sugarGrams, dailyGoal])

  return (
    <main className='min-h-screen pb-4 bg-sky-200'>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} dailyGoal={dailyGoal} />
      {dailyGoal === null && <OnboardingModal setDailyGoal={setDailyGoal} />}

      {activeTab === 'today' && (
        <div className='max-w-5xl mx-auto'>
          <div className='grid md:grid-cols-2'>
            {dailyGoal !== null && <GoalCard dailyGoal={dailyGoal} total={waterTotal} setDailyGoal={setDailyGoal} />}
            {dailyGoal !== null && <AddDrink addDrink={addDrink} selectedFlavor={selectedFlavor} setSelectedFlavor={setSelectedFlavor} />}
          </div>
          {dailyGoal !== null && <SugarSkipped sugarGrams={sugarGrams} />}
          {dailyGoal !== null && <DrinkList drinks={drinks} deleteDrink={deleteDrink} />}
        </div>
      )}

      {activeTab === 'flavors' && (
        <div className='max-w-5xl mx-auto'>
          <Flavors tryFlavor={tryFlavor} />
        </div>
      )}

      {activeTab === 'progress' && (
        <div className='max-w-5xl mx-auto'>
          <Progress history={history} />
        </div>
      )}
    </main>
  )
}

export default App