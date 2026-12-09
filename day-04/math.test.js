import {describe,test,expect} from "vitest";
import { isEven,add } from "./math.js";

describe("mathCheck",()=>
{
    test("add 2 and 3",()=>{
        const result=add(2,3);
        expect(result).toBe(5);
    });

    test("4 is even",()=>{
        const checkEven=isEven(4);
        expect(checkEven).toBe(true);
    });

    test("7 is odd",()=>{
        const checkEven=isEven(7);
        expect(checkEven).toBe(false);
    });



});
