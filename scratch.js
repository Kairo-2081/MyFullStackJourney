import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const name = await rl.question("Your name: ");
console.log(`Hello ${name}`);

rl.close();   // without this, the program never exits

const isOut2= (bat, bowl)=>{
    return bat===bowl;
}

const isOut3=(bat,bowl) => bat===bowl;


const newInnings= () => ({runs:0, wickets:0, balls:0});
const player={name:"Raian", level:10, xp:10};
function levelUp(p)
{
    return {...p, level: p.level + 1}; //always create new object because the board doesnt change in react if not new object
}
const after = levelUp(player);
console.log(after.level);
console.log(levelUp(levelUp(player))); // prints whole object
function isOut(bat, bowl)
{
    return (bat===bowl);
}


//Day-03 practice
setTimeout(()=>console.log("Nini"),1000); //first one is arrow function and second one is delay amount
//setTimeOut(arrow function, wait time); //It and async doesnt work together as it returns a timer id

function coinLands()
{
    console.log("Nini");

}
setTimeout(coinLands,1000);

const sleep= (ms)=> new Promise((resolve)=>setTimeout(resolve,ms)); // sleep arrow function, we give promise to it and then give promise a function resolve and then setTimeout to arrow.
/*function sleep(ms)
{
    return new Promise(function(resolve){ //sleep returns a new promise and async takes that.
        setTimeout(resolve,ms);  //resolve function has setTimeout in it.
    }); //setTimeOut can run things later, but we can't wait for it.
} //without promise, we need to nest setTimeouts that makes code complex
*/


