

const express = require("express");
const { authenticate, authorize } = require("../middleware/auth");
const {CreateProduct, showProducts, updateProduct,deleteProduct }= require("../controller/ProductController");
const upload = require("../middleware/upload");
const router= express.Router();
router.post('/create',authenticate,authorize('admin'),upload.array("images", 5),CreateProduct);
router.get('/',showProducts);
router.put(
    '/update/:id',
    authenticate,
    authorize('admin'),
    upload.array("images", 5),
    updateProduct
);
router.get('/delete/:id',authenticate,authorize("admin"),deleteProduct);
module.exports=router