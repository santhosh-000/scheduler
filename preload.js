const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  writeCSV: (data) => ipcRenderer.invoke('write-csv', data),
  deletePath: (targetPath) => ipcRenderer.invoke('delete-path', targetPath)
});