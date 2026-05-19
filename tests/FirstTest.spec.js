
import {test,expect} from "@playwright/test";
test("fixtures ", async({page})=>{
    console.log("i am a playwright QA testEngineer");
   await page.goto("https://www.amazon.in/");
    });
    
