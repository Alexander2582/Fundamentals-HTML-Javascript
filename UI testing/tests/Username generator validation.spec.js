import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://usernamegenerator.com/');
    //await page.click('//div[@class="fc-button-background"]')
    
    let massiv=['Dog', 'Cat', 'Duck', 'Lion', 'Zebra'];
    let randomIndex=Math.floor(Math.random()*massiv.length);
    let randomMassiv=massiv[randomIndex];
    let input=await page.locator("//form[@id='form-gamertag']//input[@id='field']");
    await input.fill(randomMassiv);
    await page.click("//form[@id='form-gamertag']//button[@id='generate']");
    await page.waitForTimeout(3000);

    let generateNames=await page.$$("//span[@class='item__text']");
    let generateName='';
    for(let i=0;i<generateNames.length;i++){
        generateName+=await generateNames[i].textContent();
    }
    console.log(generateName);
    
    let flag=true;
    if(!generateName.includes(randomMassiv)){
        flag=false;
    }
    expect(flag).toBeTruthy();

    await page.waitForSelector("//label[@class='item__button item__button--star']");

    let favourites=await page.locator("//label[@class='item__button item__button--star']");
    let locators=[];
    let count=await favourites.count();
    for(let i=0;i<count;i++){
        if(i >= 20){
          break;
        }
        locators.push(favourites.nth(i));
    }
    
    let favLocators=[];
    for(let i=0;i<5;i++){
        let randIndex=Math.floor(Math.random()*locators.length);
        favLocators.push(locators[randIndex]);
    }
    console.log(favLocators);

    
    for (var i = 0; i < favLocators.length; i++) {
      await favLocators[i].click();
      console.log("Сейчас я кликнул по локатору: " + favLocators[i]);
      await page.waitForTimeout(300); 
    }
    
    


    await page.waitForTimeout(2000);
})