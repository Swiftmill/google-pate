import { app, BrowserWindow, BrowserView, ipcMain } from 'electron';
import path from 'node:path';

// Environment variables
process.env.DIST = path.join(__dirname, '../dist');
process.env.PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, '../public');

let win: BrowserWindow | null;
const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL'];

// Keep a map of BrowserViews
const views = new Map<string, BrowserView>();

function createWindow() {
  win = new BrowserWindow({
    icon: path.join(process.env.PUBLIC, 'logo.svg'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
    title: 'Pâte Graphique',
  });

  // Load the renderer process
  if (VITE_DEV_SERVER_URL) {
    win.loadURL(VITE_DEV_SERVER_URL);
    win.webContents.openDevTools(); // Open dev tools in dev mode
  } else {
    win.loadFile(path.join(process.env.DIST, 'index.html'));
  }

  // --- Initial BrowserView Setup ---
  win.webContents.on('did-finish-load', () => {
    // Once the renderer is loaded, we can create the first view
    const initialView = new BrowserView();
    win?.setBrowserView(initialView);
    initialView.setBounds({ x: 0, y: 50, width: 1280, height: 670 }); // Initial bounds, will be updated by renderer
    initialView.webContents.loadURL('https://www.google.com');

    views.set('1', initialView); // Store the view with an ID (matching the initial tab in Zustand)
  });

  win.on('closed', () => {
    win = null;
    views.clear();
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// --- IPC Handlers ---

// Update view bounds when the window is resized or moved
ipcMain.on('set-view-bounds', (event, { id, bounds }) => {
  const view = views.get(id);
  if (view) {
    view.setBounds(bounds);
  }
});

// Create a new tab (BrowserView)
ipcMain.on('create-tab', (event, { id, url }) => {
  const newView = new BrowserView();
  win?.addBrowserView(newView);
  newView.webContents.loadURL(url);
  views.set(id, newView);

  // Send back the new tab's title when it's available
  newView.webContents.on('page-title-updated', (e, title) => {
    win?.webContents.send('tab-title-updated', { id, title });
  });
});

// Set the active tab
ipcMain.on('set-active-tab', (event, { id }) => {
  if (!win) return;
  const view = views.get(id);
  if (view) {
    win.setBrowserView(view);
  }
});

// Close a tab
ipcMain.on('close-tab', (event, { id }) => {
  const view = views.get(id);
  if (view) {
    win?.removeBrowserView(view);
    view.webContents.destroy();
    views.delete(id);
  }
});


app.whenReady().then(createWindow);
