import app from './config/express';
import routes from './routes/index.route';

// Router
app.use('/api', routes);

// Just a route to check if the server is running, important to check the following route
app.get('/', (req, res) => {
    res.send('API is running. Check /api/users for user info');
});

app.listen(app.get('port'), app.get('host'), () => {
    console.log(`Server running at http://${app.get('host')}:${app.get('port')}`);
});

export default app;
