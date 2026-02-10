
// import { defineConfig, devices } from '@playwright/test';
const { defineConfig, devices } = require('@playwright/test');

// /**
//  * Read environment variables from file.
//  * https://github.com/motdotla/dotenv
//  */
// // import dotenv from 'dotenv';
// // import path from 'path';
// // dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  //if you want to overwrite timeout and exoect timeout(for assertions) use this
  //this is global timeout 
  timeout: 40 * 10000,
  // this is assertion timeout
  expect: {
    timeout: 5000
  },
  reporter: 'html',

  use: {

    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    // trace: 'on'
    // to get trace only on failure
    trace: 'retain-on-failure'


  },  
});

// will be available across all project
module.exports = config;


