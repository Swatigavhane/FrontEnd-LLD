import { createContext, lazy, useContext } from 'react';
import "./index.css";

const TabContext = createContext({
    value: null,
    onChange: () => { }
})

export function TabList({ value, onChange, children }) {

    return <TabContext.Provider value={{ activeTab: value, onChange }}>
        <div className='tab-list'>
            {children}
        </div>
    </TabContext.Provider>
}
export function Tab({ value, label }) {
    const { activeTab, onChange } = useContext(TabContext)
    return <div className={`tab ${activeTab == value ? 'active' : ''}`}
        id={label} onClick={(e) => onChange(e, value)}> {label}</div >
}