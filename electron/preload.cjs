// electron/preload.cjs

console.log('✅ Preload script loaded successfully!');

// In the future, you could use contextBridge to expose
// Node.js APIs to your React app securely, like this:
//
// const { contextBridge } = require('electron');
// contextBridge.exposeInMainWorld('myAPI', {
//   doSomething: () => { /* ... */ }
// });