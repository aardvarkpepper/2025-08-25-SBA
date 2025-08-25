const mongoose = require('mongoose');
const { Schema } = mongoose;

const productSchema = new Schema({
  name: {
    type: String,
    required: [true, 'Name is required.']
  },
  description: {
    type: String,
    required: [true, 'Description is required.']
  },
  price: {
    type: Number,
    required: [true, 'Price is required.'],
    validate: {
      validator: function(v) {
        return v > 0;
      },
      //message: props => `${props.value} is not a valid phone number!`; will it really be in props?
      message: () => 'Price must be greater than 0.'
    },
    //min: [0.00001, 'Price must be greater than 0'],
    unique: true
  },
  category: {
    type: String,
    required: [true, 'Category is required.']
  },
  inStock: {
    type: Boolean,
    default: true
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;