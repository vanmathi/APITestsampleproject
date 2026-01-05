import { request } from '@playwright/test';

export default async () => {

console.log('Global setup starting...');
  const apiContext = await request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com'
  });

  const response = await apiContext.post('/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  const body = await response.json();
if (!body.token) {
    throw new Error('Token not generated');
  }
 // Store token globally for all tests
  process.env.BOOKER_TOKEN = body.token;
  console.log('Token generated:', body.token);

};
