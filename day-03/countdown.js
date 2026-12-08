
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

/* If we add await then prints in this order: 5-> 4-> 3-> 2-> 1-> Play!
If we remove await then prints in this order: 5-> Play!-> 3-> 2-> 1
Reason: CountDown starts and runs until first output and then await runs but no one waiting for it as await is removed and as a result the later line runs and the other parts resume.
*/