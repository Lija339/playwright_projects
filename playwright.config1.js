// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout:40*1000,
  reporter:'html',
  retries:3,
  expect:{timeout:50*1000},
  projects:[{
    name:"chrome",
     use: {

        browserName:"chromium",
   headless:false,
   screenshot:"on-first-failure",
   video:"retain-on-failure",
   trace:"retain-on-failure",
   //viewport:{width:500, height:300}
   ...devices['Galaxy S8'],
   ignoreHTTPSErrors:true,
   permissions:['geolocation']

  },
},
{
    name:"firefoxproject",
     use: {

        browserName:"firefox",
   headless:false,
   screenshot:"on-first-failure",
   video:"retain-on-failure",
   trace:"retain-on-failure",
   //viewport:{width:500, height:300}
   ...devices['Desktop Chrome']

},
},
{
   name:"safari",
     use: {

        browserName:"webkit",
   headless:false,
   screenshot:"on-first-failure",
   video:"retain-on-failure",
   trace:"retain-on-failure",
   //viewport:{width:500, height:300}
   ...devices['Galaxy Tab S4']
}



}]


})

//npx playwright test login.spec.js --config playwright.config1.js
//npx playwright test login.spec.js --config playwright.config1.js --project=firefoxproject
  

