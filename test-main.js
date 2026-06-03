const electron = require('electron');
console.log('type:', typeof electron);
console.log('keys:', Object.keys(electron).slice(0, 30));
console.log('has app:', 'app' in electron);
console.log('app value:', electron.app);
