const express = require("express")
const userController = require("../controllers/userController")
const bookController = require("../controllers/bookController")
const authMiddleware = require("../middlewares/authMiddleware")
const multerMiddleware = require("../middlewares/multerMidddleware")
const adminMiddleware = require("../middlewares/adminMiddleware")

const router = new express.Router()


// register
router.post("/register",userController.registerController)

// login
router.post("/login",userController.loginController)

// google login
router.post("/google-login",userController.googleLoginController)

// homebooks
router.get("/home-books",bookController.getHomeBookController)

// ------------------Authorized user - USER -------------------

// user edit - jwt middleware
router.put("/user/:id",authMiddleware,multerMiddleware.single("picture"),userController.userEditController)

// add book - jwt middleware
router.post("/books",authMiddleware,multerMiddleware.array("uploadedImages",3),bookController.addBookController)

// get all books 
router.get("/all-books",authMiddleware,bookController.getBooksPageController)

// get user upload books
router.get("/user-books",authMiddleware,bookController.getUserBooksController)

// get user brought books
router.get("/brought-books",authMiddleware,bookController.getUserBroughtBooksController)

// delete user upload books
router.delete("/books/:id",authMiddleware,bookController.removeUserUploadBookController)

// get view books 
router.get("/book/:id",authMiddleware,bookController.viewBooksController)

// get book abstract - AI
router.post("/books-ai",authMiddleware,bookController.generateBookDetailsAIController)

// Book payment 
router.put("/book/:id/buy",authMiddleware,bookController.bookPaymentController)

// ------------------Authorized user - ADMIN-------------------

// admin profile edit
router.put("/admin/:id",adminMiddleware,multerMiddleware.single("picture"),userController.userEditController)

// get all users
router.get("/user-list",adminMiddleware,userController.getAllUsersController)

// get all books
router.get("/book-list",adminMiddleware,bookController.getAllBooksController)

// Update book status
router.put("/books/:id",adminMiddleware,bookController.updateBookStatusController)

module.exports = router