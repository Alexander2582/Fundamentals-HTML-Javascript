import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.setDefaultTimeout(60000);
    await page.goto('https://www.hotel.info/');
    await page.click("//button[contains(text(),'Accept All Cookies')]");
    await page.click("//*[@id='SEARCHBOX_ROOT_ID']/div/div/div[1]/div[1]/button[1]/div/span[2]");
    let search=await page.locator("//input[@placeholder='Location, hotel, region, address, post code']");
    await search.fill("London");
    await page.click("//button[.//span[normalize-space()='London'] and .//span[normalize-space()='England']]");
    await page.click("//span[@data-test='SearchHotelsButton_span']");
    let priceFunt=await page.locator("//div[contains(text(),'£62')]");
    let priceFunt2=await priceFunt.textContent();
    let priceFunt3=priceFunt2.replace("£", "");
    

    await page.goto('https://wise.com/gb/currency-converter/gbp-to-eur-rate');
    await page.click("//button[contains(text(),'Accept')]");
    let convertFunt=await page.locator("//input[@id='source-input']");
    await convertFunt.fill(priceFunt3);
    await page.waitForTimeout(2000);
    let convertEuro=await page.locator("//input[@id='target-input']");
    let convertEuro2=await convertEuro.inputValue();
    let convertEuro3=parseInt(convertEuro2);
    


    await page.goto('https://www.hotel.info/en/list?location=%2571302&orderBy=Recommendations&startDateDay=29&startDateMonth=10&startDateYear=2025&endDateDay=30&endDateMonth=10&endDateYear=2025&currency=EUR&rooms=1&numberOfAdults%5B0%5D=1&type%5B0%5D=SINGLEROOM&adults=1&children=0&singleRooms=1&doubleRooms=0');
    let priceEuro=await page.locator("//p[contains(text(),'(€74)')]");
    let priceEuro2=await priceEuro.textContent();
    let priceEuro3=priceEuro2.replace("€", "");
    let priceEuro4=priceEuro3.replace("(", "");
    let priceEuro5=priceEuro4.replace(")", "");
    let priceEuro6=parseInt(priceEuro5);
    let flag=true;
    if(convertEuro3+10<=priceEuro6 || convertEuro3-10>=priceEuro6){
        flag=false;
    }
    expect(flag).toBeTruthy();


    await page.waitForTimeout(3000);
})