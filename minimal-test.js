// Minimal Electron test
const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({ width: 400, height: 300 });
  win.loadURL('data:text/html,<h1>It works!</h1>');
}

app.whenReady().then(createWindow);
