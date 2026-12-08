// ─────────────────────────────────────────────
// Day 3 · Awaiting a whole async function
// Concept: an async function runs only until its first
// await, then hands back a promise. The caller must
// await that promise to wait for ALL of it.
// ─────────────────────────────────────────────

//1
const sleep=(ms)=>new Promise((resolve)=>setTimeout(resolve,ms));
//2
async function countDown(from)
{
    for(let i=from; i>0;i--)
    {
        console.log(`${i}`);
        await sleep(1000);
    }
}

await countDown(5);
console.log("Play!");

// ── Questions for this lesson: day-03/QUESTIONS.md ──

// ── My notes (spoiler for Q1) ──
/* If we add await then prints in this order: 5-> 4-> 3-> 2-> 1-> Play!
If we remove await then prints in this order: 5-> Play!-> 4-> 3-> 2-> 1
Reason: CountDown starts and runs until first output and then await runs but no one waiting for it as await is removed and as a result the later line runs and the other parts resume.
*/
