const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}


// Check if the user with the given username and password exists
const authenticatedUser = (username, password) => {
  console.log("  authenticatedUser: Authenticating user...");
  console.log("    users: ", users);

    // Filter the users array for any user with the same username and password
    let validUsers = users.filter((user) => {
        return (user.username === username && user.password === password);
    });
    // Return true if any valid user is found, otherwise false
    if (validUsers.length > 0) {
        return true;
    } else {
        return false;
    }
}

//only registered users can login
regd_users.post("/login", (req, res) => {
   //Write your code here
   //return res.status(300).json({message: "Yet to be implemented"});
   console.log("  POST /login: User login attempt...");
   const username = req.body.username;
   const password = req.body.password; // use with json and postman 

  console.log("  POST /login: Request BEFORE updating session.authorization:", req.session);
  console.log("    Req.user : ", req.user);

  //const { username, password } = req.query;  // Destructure username and password from request body
  console.log("  POST /login :" + username + "/" + password);

   // Check if username or password is missing
   if (!username || !password) {
      return res.status(404).json({message: "Error logging in"});
   }

   // Authenticate user
   if (authenticatedUser(username, password)) {
      // Generate JWT access token
      let accessToken = jwt.sign(
         {
            data: password,
         },
         "access", {expiresIn: 600 * 60}, ); // instead of 1*60

      // Store access token and username in session
      req.session.authorization = {
         accessToken, username
      };
      console.log("  POST /login: Request AFTER updating session.authorization");
      //console.log("    req", req);
      console.log("    req.session", req.session);
      //console.log("    Req.user : ", req.user);
      return res.status(200).send("User successfully logged in");
   } else {
      return res.status(208).json({message: "Invalid Login. Check username and password"});
   }
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  //Write your code here
  console.log("  PUT /auth/review/:isbn: Adding/updating book review...");
  console.log("  PUT /auth/review/:isbn: Request body:", req.body);
  console.log("  PUT /auth/review/:isbn: Request session:", req.session);

   //const { isbn } = req.params;  // Destructure isbn from request parameters
   const isbn = req.params.isbn;
   
   //Here we are using query instead of body to test with postman and json
   //const { review } = req.query;  // Destructure review from request query parameters   
   const review = req.query.review;

   const username = req.session.authorization.username;
   console.log("  isbn:", isbn); 
   console.log("  review:", review);
   console.log("  username:", username); 


  if (books[isbn]) {
     // Add or update the review for the book
     books[isbn].reviews[username] = review;
     console.log("  Updated book reviews:", books[isbn]);
     return res.status(200).json({message: "Review added/updated successfully"});
  } else {
     return res.status(404).json({message: "Book not found"});
  }

  //return res.status(300).json({message: "Yet to be implemented"});
});


// DELETE a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
   const isbn = req.params.isbn;
   const username = req.session.authorization.username;
   console.log("  isbn:", isbn); 
   console.log("  username:", username); 

    // Check if the book exists
    if (books[isbn]) {
        // Delete the review for the book
        delete books[isbn].reviews[username];
        console.log("  Updated book reviews:", books[isbn]);
        return res.status(200).json({message: "Review deleted successfully"});
    } else {
        return res.status(404).json({message: "Book not found"});
    }
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
