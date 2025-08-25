import app from './config/express';
import routes from './routes/index.route';

// Router
app.use('/api', routes);

// Just a route to check if the server is running, important to check the following route
app.get('/', (req, res) => {
    res.send('API is running. Check /api/users for user info');
});

// initial listen port was moved to server.ts to avoid open handles in jest tests caused by importing app.ts in the tests
// check server.ts for the listen code

export default app;
