import {test,expect} from "@playwright/test";

test('Check post response with valid details',async({request})=>{
      const response= await request.post('/booking',
      { data:{
      "firstname" : "Jim",
          "lastname" : "Brown",
          "totalprice" : 111,
          "depositpaid" : true,
          "bookingdates" : {
              "checkin" : "2018-01-01",
              "checkout" : "2019-01-01"
          },
          "additionalneeds" : "Breakfast"
      }
      })
 const body=await response.json();
 console.log(body);
 expect(body).toHaveProperty('bookingid');
 expect(body).toHaveProperty('booking.firstname');
 expect(body).toHaveProperty('booking.lastname');
 expect(body).toHaveProperty('booking.totalprice');
 expect(body).toHaveProperty('booking.depositpaid');
 expect(body).toHaveProperty('booking.additionalneeds');
 expect(body).toHaveProperty('booking.bookingdates.checkin');
 expect(body).toHaveProperty('booking.bookingdates.checkout');

 expect(body.booking.firstname).toBe('Jim');
 expect(body.booking).toMatchObject({"firstname" : "Jim",
                                              "lastname" : "Brown",
                                              "totalprice" : 111,
                                              "depositpaid" : true,
                                              "bookingdates" : {
                                                  "checkin" : "2018-01-01",
                                                  "checkout" : "2019-01-01"
                                              },
                                              "additionalneeds" : "Breakfast"
                                          })
})

test('Check post response with incomplete details',async({request})=>{
const response= await request.post('/booking',{data:{'fn':'test'}})
expect(response.status()).toBe(500);
})

test('check post response with different data types',async({request})=>{
const response=await request.post('/booking',{data:{
'firstname':12,
'lastname':25,
'totalprice':"ABC",
"bookingdates" : {
                                               "checkin" : "2018-01-01",
                                                  "checkout" : "2019-01-01"
                                              },
                                              "additionalneeds" : "Breakfast"
                                              }

})
expect(response.status()).toBe(500);
})

test('Check post response with invalid date format',async({request})=>{
      const response= await request.post('/booking',
      { data:{
      "firstname" : "Jim",
          "lastname" : "Brown",
          "totalprice" : 111,
          "depositpaid" : true,
          "bookingdates" : {
              "checkin" : "01-01-2026",
              "checkout" : "02-01-2026"
          },
          "additionalneeds" : "Breakfast"
      }
      })
 const body=await response.json();
 console.log(body);
 })

test('Invalid JSON body', async ({ request }) => {
  const response = await request.post('/booking', {
   data: '{ firstname: "Jim" }'
  })
  expect(response.status()).toBe(400);
})

test('Empty request body', async ({ request }) => {
  const response = await request.post('/booking', { data: {} })
  expect(response.status()).toBe(500);
})

test('test post method on demoblaze site',async({playwright,page})=>{
const reqcontext = await playwright.request.newContext({
    baseURL: "https://api.demoblaze.com",
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
    }
  });

const response= await reqcontext.post('/bycat',{data:
{"cat":"notebook"}
 });

 expect(response.status()).toBe(200);
 //console.log(await response.json().Items[0]); -- Learning: wrong way to retrieve items[0]
//  response.json() 👉 returns a Promise
//  A Promise does NOT have .Items
//  So .Items[0] is being accessed before await resolves the Promise

 const body=await response.json();
 const apiTitle= await body.Items[2].title;

  await page.goto("https://demoblaze.com/");
  await page.getByRole("link",{name:"Laptops"}).click();
  const uiTitle=await page.locator("(//h4[@class='card-title'])[3]").innerText();
  expect(apiTitle).toBe(uiTitle);

})
