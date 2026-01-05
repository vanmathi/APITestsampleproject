import {test,expect,request} from '@playwright/test'
import { validId, invalidId } from "./Util/const";
import {firstBookingId,fetchFirstBookingId } from "./Util/Bookingid";

test.beforeAll(async ({ request }) => {
  await fetchFirstBookingId(request);
});

test('UpdateBooking: Verify 200 OK for valid request with authorization and without token',async({request})=>{
const response=await request.put(`/booking/${firstBookingId}`,
 {headers: {
  'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='
  },
 data:{
"firstname" : "wish",
    "lastname" : "clue",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})
expect(response.status()).toBe(200);
console.log(await response.json());
expect(await response.json()).toMatchObject({
                                            "firstname" : "wish",
                                                "lastname" : "clue",
                                                "totalprice" : 111,
                                                "depositpaid" : true,
                                                "bookingdates" : {
                                                    "checkin" : "2018-01-01",
                                                    "checkout" : "2019-01-01"
                                                },
                                                "additionalneeds" : "Breakfast"
                                            })
})

test('UpdateBooking: Verify 200 OK for valid request with token without authorization',async({request})=>{
const token = process.env.BOOKER_TOKEN!;
expect(token).toBeTruthy();

const response=await request.put(`/booking/${firstBookingId}`,{
headers: {
         Cookie: `token=${token}`
 },data:{
"firstname" : "wish",
    "lastname" : "clue",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})
console.log(await response.json());
expect(response.status()).toBe(200);

})

test('UpdateBooking: Verify 403 error for valid request without token/authorization',async({request})=>{

const response=await request.put(`/booking/${firstBookingId}`,{
data:{
"firstname" : "wish",
    "lastname" : "clue",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})
expect(response.status()).toBe(403);

})

test('UpdateBooking: Verify 405 error for update request with invalid id details',async({request})=>{
const token = process.env.BOOKER_TOKEN!;
expect(token).toBeTruthy();

const response=await request.put(`/booking/${invalidId}`,{
headers: {
         Cookie: `token=${token}`
 },data:{
"firstname" : "wish",
    "lastname" : "clue",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})
expect(response.status()).toBe(405);

})

test('UpdateBooking: Verify 400 error for invalid json body ',async({request})=>{

const response=await request.put(`/booking/${firstBookingId}`,{
headers: {'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='},
data:'{ firstname: "Jim" }'
})
expect(response.status()).toBe(400);
})

test('UpdateBooking: Verify 400 error for empty request body ',async({request})=>{

const response=await request.put(`/booking/${firstBookingId}`,{
headers: {'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='},
data:{}
})
expect(response.status()).toBe(400);
})

test('Check post response with incomplete details',async({request})=>{
const response= await request.put(`/booking/${firstBookingId}`,{
headers: {'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='},data:{'fn':'test'}})
expect(response.status()).toBe(400);
})

test('check post response with different data types',async({request})=>{
const response=await request.put(`/booking/${firstBookingId}`,{
headers: {'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='},data:{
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

test('UpdateBooking: Verify 403 Forbidden for valid request with expired token',async({request})=>{

const response=await request.put(`/booking/${firstBookingId}`,{
headers: {
         Cookie: `token=1234`
 },data:{
"firstname" : "wish",
    "lastname" : "clue",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})

expect(response.status()).toBe(403);

})

test('UpdateBooking: Verify 403 Forbidden for valid request with expired/invalid authorisation',async({request})=>{

const response=await request.put(`/booking/${firstBookingId}`,{
headers: {
         'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM=098435'
 },data:{
"firstname" : "wish",
    "lastname" : "clue",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})
expect(response.status()).toBe(403);
})

test('UpdateBooking: Verify 400 Bad request for valid request with missing mandatory data',async({request})=>{

const response=await request.put(`/booking/${firstBookingId}`,{
headers: {
         'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='
 },data:{
    "firstname" : "wish",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
})
expect(response.status()).toBe(400);
})




