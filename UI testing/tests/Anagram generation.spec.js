import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://usernamegenerator.com/');
    await page.waitForTimeout(2000);
    await page.click("//label[@for='tool-anagram']");
    await page.waitForSelector("//form[@id='form-anagram']//input[@id='field']");
    let word=await page.locator("//form[@id='form-anagram']//input[@id='field']");
    await word.fill("argentina");
    await page.click("//form[@id='form-anagram']//button[@id='generate']");
    await page.waitForTimeout(2000);
    let anagrams=await page.$$('//span[@class="item__text"]');
    let anagram='';
    let massiv=['a', 'r', 'g', 'e', 'n', 't', 'i']
    let massivs='';
    for(let i=0;i<6;i++){
        for(let i=73;i<anagrams.length;i++){
            anagram=await anagrams[i].textContent();
            console.log(anagram);
        }
        for(let i=0;i<massiv.length;i++){
            massivs=await massiv[i];
        }
        expect(anagram.includes(massivs)).toBeTruthy();
        await page.click("//div[@class='tabs page__main-results']//li[8]");
        await page.waitForTimeout(500);
    }
    

    await page.waitForTimeout(2000);
})