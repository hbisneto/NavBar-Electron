const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  send: (channel, data) => {
    // Lista de canais permitidos para segurança
    const validChannels = ['create-new-window', 'app-quit'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  }
});