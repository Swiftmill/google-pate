import React, { forwardRef } from 'react';

// The WebView is now a simple placeholder div.
// We use forwardRef to pass the ref from App down to the DOM element.
export const WebView = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div className="webview-container" ref={ref}>
      {/* The BrowserView from Electron will be placed here */}
    </div>
  );
});
