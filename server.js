const express = require('express');
const app = express();
const productRoutes = require('./routes/productRoutes');

const connectMongoose = require('./db/connection');
const Product = require('./models/Product');
// const mongoose = require('mongoose');
// const bookData = require('./data/bookData');

// Note:  Test price 0, negative.

const PORT = process.env.PORT;

app.use(express.json());
// app.use('/api/products', productRoutes)

const runTime = async () => {
  await connectMongoose();
}

runTime();

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));