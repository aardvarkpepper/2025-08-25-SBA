const Product = require('../models/Product');

const createProduct = async (req, res) => {
  Product.create(req.body)
    .then(createdProduct => {
      console.log('Product created successfully:', createdProduct);
      res.status(201).json({ message: `Product created, ${JSON.stringify(createdProduct)}` });
    })
    .catch(err => {
      console.error('Error creating product:', err);
      res.status(400).json({ message: `Unspecified error when creating product.  ${err}` });
    })
};

const getAllProducts = async (req, res) => {
  const category = req.query.category;
  const minPrice = req.query.minPrice;
  const maxPrice = req.query.maxPrice;
  const sortBy = req.query.sortBy ? req.query.sortBy.split("_")[0] : null;
  const sortAscOrDesc = req.query.sortBy ? (req.query.sortBy.split("_")[1] === "desc" ? -1 : 1 ) : null;
  // any nonsense will result in ascending order.  Could also just use 'asc' or 'desc' as those are accepted raw, but eh.
  // Remember, the query parameters are 'limit' and 'page', not pageIn or limitIn.
  const pageIn = req.query.page ? Math.round(Number(req.query.page)) : 0;
  const limitIn = req.query.limit ? Math.round(Number(req.query.limit)) : 0;
  const page = pageIn ? pageIn : 1;
  const limit = limitIn ? limitIn : 10;

  const customFilter = () => {
    const returnObject = {};
    const priceFilterObject = {};
    if (category) {
      returnObject.category = category;
      nullReturn = false;
    };
    if (minPrice || maxPrice) {
      returnObject.price = priceFilterObject;
    }
    if (minPrice) {
      priceFilterObject.$gte = minPrice;
    }
    if (maxPrice) {
      priceFilterObject.$lte = maxPrice;
    }
    return returnObject; // If none of the 'if' are true, then returns {} which is 'all' fields.
  };

  Product.find(customFilter())
    .sort(sortBy ? { [sortBy]: sortAscOrDesc } : {})
    .skip((page - 1) * limit)
    .limit(limit)
    .then(allProducts => {
      console.log('All products in collection:', allProducts); // array or null (?)
      res.status(200).json({ message: `All products: ${JSON.stringify(allProducts)}` });
    })
    .catch(err => {
      console.error('Error retrieving all products:', err);
      res.status(500).json({ message: 'Unspecified error when retrieving all products.' });
    })
}; // getAllProducts

const getProduct = async (req, res) => {
  const productId = req.params.id;
  // presumably we have to ID to work with because front end input is working off a list that includes IDs.  It is presumed the user is not directly manipulating the database.
  Product.findById(productId)
    .then(product => {
      console.log('Found product:', product); // array or null (?)
      res.status(200).json({ message: `Found product: ${JSON.stringify(product)}` });
    })
    .catch(err => {
      console.error('Error retrieving product:', err);
      res.status(404).json({ message: `Unspecified error when retrieving product with ID ${productId}` });
    })
};

const updateProduct = async (req, res) => {
  const productId = req.params.id;
  const options = { new: true };
  Product.findByIdAndUpdate(productId, req.body, options)
    .then(updatedProduct => {
      console.log('Product updated:', updatedProduct); // always an array, I assume.  Could be null, I assume.
      res.status(200).json({ message: `Updated product: ${JSON.stringify(updatedProduct)}` });
    })
    .catch(err => {
      console.error('Error updating product:', err);
      res.status(404).json({ message: `Unspecified error when updating product with ID ${productId}` });
    })
};

const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  Product.findByIdAndDelete(productId)
    .then(deletedProduct => { // if the product is not found, we get a null return.
      if (deletedProduct) {
        console.log('Successfully deleted product:', JSON.stringify(deletedProduct));
        res.status(200).json({ message: `Successfully deleted product: ${JSON.stringify(deletedProduct)}` });
      } else {
        console.log('Could not find product to delete.')
        res.status(404).json({ message: `Product with ${productId} could not be found to be deleted.` });
      }
    })
    .catch(err => {
      console.error('Error deleting product:', err);
      res.status(500).json({ message: `Unspecified error when deleting product with ID ${productId}` });
    })
}; // deleteProduct

module.exports = {
  createProduct,
  getAllProducts,
  getProduct,
  updateProduct,
  deleteProduct
};