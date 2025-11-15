import React, { useEffect } from 'react';
import { useTabStore } from '../store/tabs';

const electronAPI = (window as any).electronAPI;

export const TabBar: React.FC = () => {
  const { tabs, activeTab, addTab, removeTab, setActiveTab } = useTabStore();

  const handleAddTab = () => {
    const newTabId = Date.now().toString();
    const newTabUrl = 'https://www.google.com';
    addTab(newTabUrl); // This will add the tab to the frontend state
    setActiveTab(newTabId);
    electronAPI.send('create-tab', { id: newTabId, url: newTabUrl });
  };

  const handleSetActiveTab = (id: string) => {
    setActiveTab(id);
    electronAPI.send('set-active-tab', { id });
  };

  const handleRemoveTab = (id: string) => {
    removeTab(id);
    electronAPI.send('close-tab', { id });
  };

  // Effect to set the very first active tab in the main process
  useEffect(() => {
    if (activeTab) {
      electronAPI.send('set-active-tab', { id: activeTab });
    }
  }, []);


  return (
    <div className="tab-bar">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`tab ${tab.id === activeTab ? 'active' : ''}`}
          onClick={() => handleSetActiveTab(tab.id)}
        >
          <span>{tab.title}</span>
          <button onClick={(e) => { e.stopPropagation(); handleRemoveTab(tab.id); }}>x</button>
        </div>
      ))}
      <button onClick={handleAddTab}>+</button>
    </div>
  );
};
