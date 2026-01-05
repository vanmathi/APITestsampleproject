import {test,expect,request} from '@playwright/test'
import { validId, invalidId } from "./Util/const";
import {firstBookingId,fetchFirstBookingId } from "./Util/Bookingid";

test.beforeAll(async ({ request }) => {
  await fetchFirstBookingId(request);
});

test("Verify 200 ok for delete request",async({request})=>{
const res1=await request.get(`/booking/${firstBookingId}`);
console.log(res1.status() + await res1.json());

const response= await request.delete(`/booking/${firstBookingId}`,{
headers:
{'Authorization': 'Basic YWRtaW46cGFzc3dvcmQxMjM='}
})
expect([200, 201]).toContain(response.status());

const res2=await request.get(`/booking/${firstBookingId}`);
expect(res2.status()).toBe(404);
})