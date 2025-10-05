import { Sequelize } from 'sequelize';
import { expect } from 'chai';
import { sequelize } from '../src/database/config/database';

describe('Database Connection', () => {
    it('should connect to the database', async () => {
        try {
            await sequelize.authenticate();
            expect(true).to.be.true; // If we reach this line, the connection was successful
        } catch (error) {
            expect.fail('Database connection failed: ' + error.message);
        }
    });
});