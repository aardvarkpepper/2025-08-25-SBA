const express = require('express');
const app = express();
const productRoutes = require('./routes/productRoutes');

const connectMongoose = require('./config/connection');
const Product = require('./models/Product');

// Note:  Test price 0, negative.

const PORT = process.env.PORT;

app.use(express.json());
app.use('/api/products', productRoutes);

const runTime = async () => { // async so the rest of the code should run first (app.listen establishes connection) then attempt to connect to Mongoose.
  await connectMongoose();
}

runTime();

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));