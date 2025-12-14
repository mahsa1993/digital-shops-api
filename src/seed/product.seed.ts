import { connect } from 'mongoose';
import { ProductSchema } from '../products/schemas/product.schema';
import { model } from 'mongoose';

const Product = require("./models/product.model");

const seedProducts = async () => {
    try {
        //   await mongoose.connect("mongodb://127.0.0.1:27017/digital-shop");
        await connect('mongodb://localhost:27017/mydb');
        await Product.deleteMany();

        await Product.insertMany([
            {
                name: "Mechanical Keyboard",
                description: "High-quality RGB mechanical keyboard",
                price: 199,
                stock: 30
            },
            {
                name: "Gaming Mouse",
                description: "Ergonomic gaming mouse",
                price: 79,
                stock: 50
            }
        ]);

        console.log("Completed");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedProducts();
