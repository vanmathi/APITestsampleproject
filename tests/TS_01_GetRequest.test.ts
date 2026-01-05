import { test, expect, request, describe } from "@playwright/test";
import { validId, invalidId } from "./Util/const";
import {firstBookingId,fetchFirstBookingId } from "./Util/Bookingid";

let response;

describe("get request check", () => {

  describe("positive cases", () => {

    test("Check get response to be 200 for valid path", async ({ request }) => {
      response = await request.get("/booking");
      console.log(await response.json());
      expect(response.status()).toBe(200);
    });

    test("Check get response for valid booking id", async ({ request }) => {
      response = await request.get(`/booking/${firstBookingId}`);
      console.log(await response.json());
      expect(response.status()).toBe(200);
      expect(response.ok()).toBeTruthy(); // response.ok() will return true or false
    });

    test("Validate booking response body structure and data types", async ({ request }) => {
      const response = await request.get(`/booking/${firstBookingId}`);
      //This will fail when booking id is invalid so always check whether booking id is present before running script
      expect(response.status()).toBe(200);

      const body = await response.json();
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

      expect(body).toHaveProperty('firstname');
      expect(body).toHaveProperty('lastname');
      expect(body).toHaveProperty('totalprice');
      expect(body).toHaveProperty('depositpaid');
      expect(body).toHaveProperty('additionalneeds');
      expect(body).toHaveProperty('bookingdates.checkin');
      expect(body).toHaveProperty('bookingdates.checkout');

      expect(typeof body.firstname).toBe("string");
      expect(typeof body.lastname).toBe("string");
      expect(body.bookingdates.checkin).toMatch(dateRegex);
      expect(body.bookingdates.checkout).toMatch(dateRegex);

      // we can't use hardcoded value because it may fail in future instead verify response body structure and data types
       // expect(body.firstname).toBe('john');

      // expect(await body).toMatchObject({
      //                                       "firstname": "John",
      //                                       "lastname": "Smith",
      //                                       "totalprice": 111,
      //                                       "depositpaid": true,
      //                                       "bookingdates": {
      //                                           "checkin": "2018-01-01",
      //                                           "checkout": "2019-01-01"
      //                                       },
      //                                       "additionalneeds": "Breakfast"
      //                                   })

    });

  });

  describe("Negative cases", () => {

    test("Check get response for wrong path", async ({ request }) => {
      response = await request.get("/bookings");
      expect(response.status()).toBe(404);
    });

    test("Check get response for non-numeric booking id", async ({ request }) => {
      response = await request.get("/booking/a&^");
      expect(response.status()).toBe(404);
    });

    test("Check get response for negative booking id", async ({ request }) => {
      response = await request.get("/booking/-25");
      expect(response.status()).toBe(404);
    });

    test("Check get response for decimal booking id", async ({ request }) => {
      response = await request.get("/booking/-2.5");
      expect(response.status()).toBe(404);
    });

    test("Check get response for large booking id", async ({ request }) => {
      response = await request.get("/booking/9999999999999");
      expect(response.status()).toBe(404);
    });

    test("Check get response for sql booking id", async ({ request }) => {
      response = await request.get("/booking/1 OR 1=1");
      expect([200, 400, 404]).toContain(response.status());
    });

    test("Check get response for unsupported http method", async ({ request }) => {
      response = await request.post("/booking");
      expect(response.status()).toBe(500);
    });

    test("Check get response for invalid booking id", async ({ request }) => {
      response = await request.get(`/booking/${invalidId}`);
      expect(response.status()).toBe(404);
    });

  });

}); // <-- closes outer describe

// New test with separate request context
test("Validate the title in the UI matches the title from api response", async ({ playwright,page }) => {
  const reqcontext = await playwright.request.newContext({
    baseURL: "https://api.demoblaze.com",
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    }
  });

  const response = await reqcontext.get('/entries');
  expect(response.status()).toBe(200);

  const body = await response.json();
  const apiTitle=await body.Items[0].title;

  await page.goto("https://demoblaze.com/");
  const uiTitle= await page.locator("(//h4[@class='card-title'])[1]").innerText();

  console.log(uiTitle);
 expect(apiTitle).toBe(uiTitle);

 const element=await page.locator("//h4[@class='card-title']");
 const allItems:Locator[]=await element.all();
 for(const itemLocator of allItems){
 console.log(await itemLocator.textContent());
 }

 await page.getByRole('link',{name:'Samsung galaxy s6'}).click();
 await page.waitForTimeout(10000);
}); // <-- closes the test

//Learnings:
//grouping cases using describe - no need to use async here