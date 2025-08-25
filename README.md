## Reflection

Ensure your application is fully functional and structured as described.
Test all your endpoints thoroughly using an API client like Postman or Insomnia. Pay special attention to the advanced query endpoint, testing various combinations of filters, sorting, and pagination.
Submit a link to your completed GitHub repository. Ensure your .env file and node_modules directory are not included.

## Resources

https://mongoosejs.com/docs/validation.html
https://stackoverflow.com/questions/29899208/mongoose-date-field-set-default-to-date-now-n-days
https://stackoverflow.com/questions/31995166/mongoose-optional-search-query-parameters

## Comments

"The logic for each route should be handled directly within the route file for this assessment." - rather than simply defining logic in productRoutes, I used productController.  I do not see defining logic in the route file listed in grading criteria, and as far as I know the normal pattern is separation of concerns as implemented with productController.  (Update:  Also, got the OK in class to split the logic on Monday Aug 25.

"PUT /api/products/:id (Update a Product) ... Updates a product by its _id with the data from req.body.") - it's specified that :id is in params, then we're told to use req.body.  - the grading criteria states to use PUT /:id, and as far as I know the normal pattern is to use params.  Also, GET and DELETE use params and it's odd to break the pattern.  I used params, not req.body.