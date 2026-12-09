//Created by Stephanie Rodriguez, 12/08/2026. Used Claude ai for tutoring and debugging

const Header = ({ activeTab, setActiveTab, dailyGoal }) => {
    return (
        <nav className="flex justify-between items-center p-4 bg-white shadow">
            <h1 className="font-mono text-2xl font-bold text-sky-600">💧SipSwap</h1>
            {dailyGoal !== null && (
                <div className="flex gap-6">
                    <button className={activeTab === 'today' ? 'border-b-2 border-sky-600' : ''} onClick={() => setActiveTab('today')}>Today</button>
                    <button className={activeTab === 'flavors' ? 'border-b-2 border-sky-600' : ''} onClick={() => setActiveTab('flavors')}>Flavors</button>
                    <button className={activeTab === 'progress' ? 'border-b-2 border-sky-600' : ''} onClick={() => setActiveTab('progress')}>Progress</button>
                </div>
            )}
        </nav>
    )
}

export default Header