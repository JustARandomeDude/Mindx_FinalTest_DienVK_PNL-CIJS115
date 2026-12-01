function NavBar({ activeTab, onTabChange }) {
  return (
    <header className="mb-[10px]">
      <h1 className="mb-[28px] text-center text-[30px] leading-[1.3] font-bold">#todo</h1>
      <nav className="grid h-[42px] grid-cols-3 border-b border-[#dedede]">
        <button
          className="relative border-0 bg-transparent px-2 pb-3 text-[16px] text-[#333]"
          onClick={() => onTabChange('All')}
          type="button"
        >
          All
          {activeTab === 'All' && (
            <span className="absolute right-0 bottom-[-1px] left-0 h-1 rounded-t-[3px] bg-[#1689ed]" />
          )}
        </button>
        <button
          className="relative border-0 bg-transparent px-2 pb-3 text-[16px] text-[#333]"
          onClick={() => onTabChange('Active')}
          type="button"
        >
          Active
          {activeTab === 'Active' && (
            <span className="absolute right-0 bottom-[-1px] left-0 h-1 rounded-t-[3px] bg-[#1689ed]" />
          )}
        </button>
        <button
          className="relative border-0 bg-transparent px-2 pb-3 text-[16px] text-[#333]"
          onClick={() => onTabChange('Completed')}
          type="button"
        >
          Completed
          {activeTab === 'Completed' && (
            <span className="absolute right-0 bottom-[-1px] left-0 h-1 rounded-t-[3px] bg-[#1689ed]" />
          )}
        </button>
      </nav>
    </header>
  )
}

export default NavBar