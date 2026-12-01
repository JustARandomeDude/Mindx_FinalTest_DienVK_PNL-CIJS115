import { useState } from 'react'
import AllTab from './components/All/AllTab.jsx'
import ActiveTab from './components/Active/ActiveTab.jsx'
import CompletedTab from './components/Completed/CompletedTab.jsx'
import NavBar from './components/NavBar/NavBar.jsx'

function App() {
  const [activeTab, setActiveTab] = useState('All')
  const currentTab = (() => {
    if (activeTab === 'All') {
      return <AllTab />
    }

    if (activeTab === 'Active') {
      return <ActiveTab />
    }

    return <CompletedTab />
  })()

  return (
    <main className="mx-auto mt-9 w-[min(75vw,720px)] min-w-[320px] max-[480px]:mt-[30px] max-[480px]:w-[calc(100%-36px)] max-[480px]:min-w-0">
      <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
      {currentTab}
    </main>
  )
}

export default App