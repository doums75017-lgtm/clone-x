const app = require('./app');
const ENV = require('./config/env');

// PORT 
const PORT = ENV.PORT || 8080

//LISTEN
app.listen(PORT, () => {
    console.log(`Listening at http:Listen at http://localhost:${PORT}`);
    
})