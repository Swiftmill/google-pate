import React, { useEffect, useRef } from 'react';
import { TabBar } from './components/TabBar';
import { WebView } from './components/WebView';
import { useTabStore } from './store/tabs';

// Access the Electron API exposed on the window object
const electronAPI = (window as any).electronAPI;

function App() {
  const webviewRef = useRef<HTMLDivElement>(null);
  const { activeTab, updateTabTitle } = useTabStore();

  // Effect to handle resizing and positioning of the BrowserView
  useEffect(() => {
    const handleResize = () => {
      if (webviewRef.current && activeTab) {
        const { x, y, width, height } = webviewRef.current.getBoundingClientRect();
        electronAPI.send('set-view-bounds', {
          id: activeTab,
          bounds: { x: Math.round(x), y: Math.round(y), width: Math.round(width), height: Math.round(height) },
        });
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [activeTab]);

  // Effect to listen for title updates from the main process
  useEffect(() => {
    const cleanup = electronAPI.on('tab-title-updated', (event, { id, title }) => {
      updateTabTitle(id, title);
    });
    return cleanup;
  }, [updateTabTitle]);

  return (
    <div className="app-container">
      <header className="app-header">
        <TabBar />
      </header>
      <main className="app-main">
        {/* This div is now just a placeholder for the BrowserView */}
        <WebView ref={webviewRef} />
      </main>
    </div>
  );
}

export default App;
