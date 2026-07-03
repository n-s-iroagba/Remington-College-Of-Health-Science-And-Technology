import request from 'supertest';
import { app } from '../../src/app';

describe('Healthcheck Integration Test', () => {
  it('should return 200 and success status', async () => {
    const response = await request(app).get('/health');
    
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('success');
    expect(response.body.data.message).toBe('Server is running normally');
    expect(response.body.meta.version).toBe('1.0');
  });
});
