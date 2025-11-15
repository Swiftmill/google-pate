import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

export interface ElectronAPI {
  send: (channel: string, ...args: unknown[]) => void;
  on: (channel: string, listener: (event: IpcRendererEvent, ...args: unknown[]) => void) => (() => void);
  // We can add more specific APIs here as needed, like `invoke` for two-way communication.
}

contextBridge.exposeInMainWorld('electronAPI', {
  send: (channel, ...args) => ipcRenderer.send(channel, ...args),
  on: (channel, listener) => {
    ipcRenderer.on(channel, listener);
    // Return a cleanup function to remove the listener
    return () => {
      ipcRenderer.removeListener(channel, listener);
    };
  },
});
