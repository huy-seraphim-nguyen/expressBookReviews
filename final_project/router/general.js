// Requiring axios module for making HTTP requests
//const axios = require('axios').default;

const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Check if a user with the given username already exists
const doesExist = (username) => {
    // Filter the users array for any user with the same username
    let usersWithSameName = users.filter((user) => {
        return user.username === username;
    });
    // Return true if any user with the same username is found, otherwise false
    if (usersWithSameName.length > 0) {
        return true;
    } else {
        return false;
    }
}

//======================================================
const getAllBooks = () => {
  return books;
};
//======================================================

public_users.post("/register", (req,res) => {
  //Write your code here
  //return res.status(300).json({message: "Yet to be implemented"});

  console.log("  POST /register: Registering new user...");
  console.log("  POST /register: Request body:", req.body);
  const username = req.body.username;  // use with json and postman
  const password = req.body.password;

  console.log("  POST /register: Request query  :", req.query);

  //const { username, password } = req.query;  // Destructure username and password from request body
  console.log("  POST /register :" + username + "/" + password);

  // Check if both username and password are provided
  if (username && password) {
     // Check if the user does not already exist
     if (!doesExist(username)) {
        // Add the new user to the users array
       users.push({ username: username, password: password });
       console.log("    users: ", users);
       
        return res.status(200).json({message: "User successfully registered. Now you can login"});
     } else {
        return res.status(404).json({message: "User already exists!"});
     }
  }
  // Return error if username or password is missing
  return res.status(404).json({message: "Unable to register user."});
});

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
  //return res.status(300).json({ message: "Yet to be implemented" });
  console.log("  GET /: Retrieving all books...");

  try {
    const data = await getAllBooks();
    console.log("  GET /: Books data retrieved successfully");
    console.log(data);
    res.send(JSON.stringify(data, null, 4));
  } catch (error) {
    console.log("  GET /: Error retrieving books data");
    console.log(error.toString());
    res.status(500).json({ message: "Error retrieving books data" });
  }
  //
  //res.send(JSON.stringify(booksData,null,4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',async function (req, res) {
  //Write your code here
  //return res.status(300).json({message: "Yet to be implemented"});
  const isbn = req.params.isbn;
  const book = await books[isbn];
  if (!book) {
    return res.status(404).json({ message: "ISBN not found." });
  } else {
    //return res.status(200).json(book);
      res.send(books[isbn]);

  }
  //res.send(books[isbn]);
 });
  
// Get book details based on author
public_users.get('/author/:author',async function (req, res) {
  //Write your code here
  //return res.status(300).json({message: "Yet to be implemented"});

  console.log("  GET /author/:author: Retrieving books by author...");
  // Extract the author parameter from the request URL and send a list of books by that author
  const author = req.params.author;

  let bookList = [];
  for (let isbn in books) {
     if (books[isbn].author === author) {
        await bookList.push(books[isbn]);
     }
  }
  res.send(JSON.stringify(bookList, null, 4));  
  
 
});

// Get all books based on title
public_users.get('/title/:title', async function (req, res) {
  //Write your code here
  //return res.status(300).json({message: "Yet to be implemented"});
  console.log("  GET /title/:title: Retrieving books by title...");
  const title = req.params.title;
  let bookList = [];
  for (let isbn in books) {
    if (books[isbn].title === title) {
        await bookList.push(books[isbn]);
    }
  }
  res.send(JSON.stringify(bookList,null,4));
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  //return res.status(300).json({message: "Yet to be implemented"});
  console.log("  GET /review/:isbn: Retrieving book review...");
  const isbn = req.params.isbn;
  res.send(JSON.stringify(books[isbn].reviews, null, 4));
});

module.exports.general = public_users;
