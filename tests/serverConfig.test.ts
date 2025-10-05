import request from 'supertest';
import app from '../src/app'; // Asegúrate de que la ruta sea correcta según tu estructura de carpetas

describe('Server Configuration', () => {
    it('should respond with a 200 status code on the root endpoint', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
    });

    it('should have the correct environment', () => {
        expect(process.env.NODE_ENV).toBeDefined();
        expect(['development', 'production']).toContain(process.env.NODE_ENV);
    });

    it('should return JSON response', async () => {
        const response = await request(app).get('/');
        expect(response.headers['content-type']).toEqual(expect.stringContaining('json'));
    });
});