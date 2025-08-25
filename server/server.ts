import app from './src/app';

// this was moved from app.ts to here to avoid open handles in jest tests caused by importing app.ts in the tests
app.listen(app.get('port'), app.get('host'), () => {
  console.log(`Server running at http://${app.get('host')}:${app.get('port')}`);
});