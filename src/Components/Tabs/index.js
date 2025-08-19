import './index.css'

const Tabs = ({tabsList, activeTabId, onChangeTab}) => (
  <ul className="tabs-list">
    {tabsList.map(tab => (
      <li key={tab.tabId}>
        <button
          type="button"
          className={`tab-btn ${tab.tabId === activeTabId ? 'active' : ''}`}
          onClick={() => onChangeTab(tab.tabId)}
        >
          {tab.displayText}
        </button>
      </li>
    ))}
  </ul>
)

export default Tabs
