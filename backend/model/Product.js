
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },
    stock:{
      type:Number,
    default: 0
    },
    brand:{
      type:String,  
    },
    category: {
      type:String,
      trim:true,
      required: true,
      lowercase:true,
    },

    images: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports =mongoose.model("Product", productSchema);
