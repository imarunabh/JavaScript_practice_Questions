/*Key concept:
Synchronous code runs first.
Microtasks (Promises) run after the current stack but before any macrotasks.
Macrotasks (setTimeout, setInterval, I/O) run after microtasks.
*/
console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");
