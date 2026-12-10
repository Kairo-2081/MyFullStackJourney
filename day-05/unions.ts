type Coin = "h" | "t";
function flipCoin(): Coin {
  if (Math.random() < 0.5) {
    return "h";
  }
  return "t";
}
/*
const c:Coin="heads"; //heads is not assignable here.
TS2322: Type '"heads"' is not assignable to type 'Coin'.
*/
function describeTarget(target: number | undefined): string {
  if (target === undefined) {
    return "First innings";
  }
  return `Chasing ${target}`;
}
/*
function describeTarget(target: number | undefined): string {
  return `Chasing ${target+1}`; // It gives error because target can also be undefined.
}
TS18048: 'target' is possibly 'undefined'.
*/
