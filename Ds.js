// Example of the Mongoose connection code
const mongoose = require('mongoose');

// Assuming you are loading the URI from an environment variable
const dbURI = process.env.MONGO_URI; 

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB Connected...'))
    .catch(err => console.log(err));

// **Crucially, make sure dbURI contains the "mongodb://" prefix.**
