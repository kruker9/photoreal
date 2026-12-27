// What the page can ask of the application: see src/desktop.ts.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('photorealDesktop', {
  quit: () => ipcRenderer.send('quit'),
  rays: () => ipcRenderer.invoke('rays'),
});
