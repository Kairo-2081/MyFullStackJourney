const sleepOne = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
async function countdown(from: number): Promise<void> {
  for (let i = from; i > 0; i--) {
    console.log(`${i}`); //If we dont give await, there will never be 1000 ms delay among printing.
    await sleepOne(1000); //Here also, if we remove await, even typescript doesn't give errors, but if we use the function in such a way that types mismatch then it will throw an error and prevent it.
  }
}

/*
  async function countdown(from: number): Promise<number>{
    for (let i = from; i > 0; i--) {
    console.log(`${i}`);
    await sleepOne(1000);
  }
 };
 The error log:
 error TS2355: A function whose declared type is neither 'undefined', 'void', nor 'any' must return a value.

2  async function countdown(from: number): Promise<number>{
                                           ~~~~~~~~~~~~~~~


Found 1 error in day-05/async.ts:2
 */

countdown(3);

/*
 Why it is needed?

async function askPick() { return 3; }
const bat = askPick();   // forgot await
const bowl = 3;
console.log(bat, bat === bowl, bat + 1);

If we don't write await, it returns a promise, not the return value.
In plane javascript, Promise { 3 } false [object Promise]1
There's no crash and no error message, just wrong values:
bat is the box, not 3.
bat === bowl is false, even though both are "3". In CrickNiro the batter would never get out.
bat + 1 gives the text "[object Promise]1" instead of 4. Your score would turn into nonsense text.

*/
