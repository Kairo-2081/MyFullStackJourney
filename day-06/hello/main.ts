const runs: number = 8;

console.log(runs);
// Practice 2: hello, Vite

// 1. Console: console.log(runs) prints 8 in the DevTools Console tab.

// 2. Types removed: in the Network tab, the Response for main.ts shows plain JavaScript. Vite removed ": number".

// 3. Auto reload: when I save a change while the server runs, the page reloads by itself.

// 4. Changing file name: after each save, Vite adds ?t= and a number to main.ts. The browser sees a new address and fetches the file again instead of using its saved copy.
