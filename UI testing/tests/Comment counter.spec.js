import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://news.ycombinator.com/');

    let count=0;
    let comment=await page.$$("//a[contains(text(), 'comments')]");
    for(let i=2;i<comment.length;i+=2){
        let comments= await comment[i].textContent();
        
        let numbers= await comments.replace('comments', '');
        let number= await numbers.trim();
        let num=await parseInt(number);
        count=count+num;
    }
    console.log(count);
})