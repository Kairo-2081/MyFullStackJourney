function parsePick(text: string): number {
  const n: number = Number(text); // 1. turn the text into a number
  if (Number.isInteger(n) && n >= 1 && n <= 6) {
    // 2. the SAME check as askPick
    return n; //    good pick, so give it back
  }
  throw new Error("Not a pick"); // 3. the message from the practice
}

try {
  console.log(parsePick("7"));
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message);
  }
}

try {
  console.log(parsePick("4"));
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message);
  }
}
/*
try{
    console.log(parsePick("7"));
}
catch(err)
{
    console.log(err.message); // err is of type unknown
}
TS18046: 'err' is of type 'unknown'.
*/
