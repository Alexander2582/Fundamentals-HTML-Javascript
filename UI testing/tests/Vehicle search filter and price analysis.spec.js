import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  page.setDefaultTimeout(60000);
  await page.goto('https://rus.auto24.ee/');
  let cookies= await page.locator('#onetrust-accept-btn-handler');
  await cookies.click();

  let type =await page.locator("div[id='item-searchParam-bodytype'] div[class='select-selected no-selection']");
  await type.click();
  let cedan= await page.locator('//div[@class="optgroup"]//div[@data-value="1"]//span[@class="option-check-box"]');
  
  await cedan.click();
  await page.click('//div[@class="select-items-container"]//div[@class="select-multi"][contains(text(),"OK")]');
  await page.click("div[id='item-searchParam-cmm-1-make'] span[class='ilabel']");
  await page.waitForSelector("//div[@class='select-items']/div[@class='input-option option sfr']/span[@class='option-value']");
 
  await page.waitForTimeout(2000);
  await page.click('//div[@class="select-items-container"]/div[@class="select-items"]//span[text()="BMW"]');
  
  await page.click("//input[@name='otsi']");
  
  let price=await page.$$('//span[@class="price"]');
 
  await page.waitForSelector('//div[@id="usedVehiclesSearchResult-flex"]//div[@class="finance"]//span[@style="font-weight: bold;"]');
  let sum=0;
  let monthPays= await page.$$('//div[@id="usedVehiclesSearchResult-flex"]//div[@class="finance"]//span[@style="font-weight: bold;"]');
  for(let j=0;j<monthPays.length;j++){
    let monthPay= await monthPays[j].textContent();
    let number=monthPay.replace("€", "");
    let number2=number.trim();
    let number3=parseInt(number2);
    sum+=number3;
    
  }
  
  console.log("the sum is "+sum);
  let average=sum/monthPays.length;
  console.log("the average is "+average);


  let popularCars= await page.$$('//ul[@class="create-columns make category-search"]//li//a');
  for(let k=0;k<popularCars.length;k++){
    let popularCar=await popularCars[k].textContent();
    let randomCar=await Math.floor(Math.random()*popularCar.length);
    await popularCar[randomCar].click();
  }

  await page.waitForTimeout(5000);
});