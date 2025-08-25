## Reflection

Everything worked when testing on Postman, including using both minimum price and maximum price at the same time, multiple queries and such.

I'd like to have done a bit more testing on stuff like error handling when submitting invalid data (negative price), but validation was written consistently with documentation and I'm short on time this week.  So, eh.

Would be useful sometime to review

https://mongoosejs.com/docs/guide.html#indexes

for O(log n) filters similar to SQL column indices.  Short on time, and outside scope of this assignment.

Stuck points - well really, it's mostly a clone of Lab 2, with a bit of Lesson 5 splashed in, and using much earlier material on Javascript object references, maybe some other things.  Can't remember my process too much, but I don't recall any particular difficulties - some faulty logic quickly solved by looking through code.

## Setup

In active directory,
npm init -y
npm i express mongoose dotenv

then set up .gitignore with node_modules/ and .env, with values for MONGO_URI and PORT.

## Resources

https://mongoosejs.com/docs/validation.html
https://stackoverflow.com/questions/29899208/mongoose-date-field-set-default-to-date-now-n-days
https://stackoverflow.com/questions/31995166/mongoose-optional-search-query-parameters

## Comments

"The logic for each route should be handled directly within the route file for this assessment." - rather than simply defining logic in productRoutes, I used productController.  I do not see defining logic in the route file listed in grading criteria, and as far as I know the normal pattern is separation of concerns as implemented with productController.  (Update:  Also, got the OK in class to split the logic on Monday Aug 25.

"PUT /api/products/:id (Update a Product) ... Updates a product by its _id with the data from req.body.") - it's specified that :id is in params, then we're told to use req.body.  - the grading criteria states to use PUT /:id, and as far as I know the normal pattern is to use params.  Also, GET and DELETE use params and it's odd to break the pattern.  I used params, not req.body.