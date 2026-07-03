import { sequelize } from './infrastructure/config/database';
import { app } from './app';
import { envConfig } from './infrastructure/config/envConfig';

const port = envConfig.PORT;

// Database connection and server start
sequelize.authenticate()
  .then(() => {
    console.log('Database connected successfully.');
    // Sync models in development
    // sequelize.sync(); 
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err: any) => {
    console.error('Unable to connect to the database:', err);
  });
