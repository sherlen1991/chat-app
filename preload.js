// Preload script - bridge entre Electron e renderer
// No momento não precisamos expor APIs customizadas
// pois o app carrega diretamente do servidor HTTP
const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform
});
