
const Product = require('../model/Product');

const CreateProduct = async (req, res) => {
    try {
        const { name, price,brand,stock, description, category } = req.body;

        const images = req.files?.map(
            (file) => `/uploads/${file.filename}`
        ) || [];

        const product = await Product.create({
            name,
            price,
            stock,
            brand,
            description,
            category,
            images
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const showProducts = async (req, res) => {
    try {
        const { q, category } = req.query;

        let filter = {};

        if (q) {
            filter.name = {
                $regex: q,
                $options: "i"
            };
        }
        if (category) {
            filter.category = category;
        }

        const products = await Product.find(filter)
            .sort({ createdAt: -1 });

        if (products.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Products fetched successfully",
            products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const { name, price, description, category } = req.body;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Update text fields only when provided
        if (name !== undefined) product.name = name;
        if (price !== undefined) product.price = price;
        if (description !== undefined) product.description = description;
        if (category !== undefined) product.category = category;

        // Update images only if new images are uploaded
        if (req.files && req.files.length > 0) {
            const images = req.files.map(
                (file) => `/uploads/${file.filename}`
            );

            product.images = images;
        }

        await product.save();

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        await Product.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Product Deleted"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    CreateProduct,
    showProducts,
    updateProduct,
    deleteProduct
};
