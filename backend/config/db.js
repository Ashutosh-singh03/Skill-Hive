const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/skillswap", {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("\nMONGO DB CONNECTED to skillswap!!");
    } catch (err) {
        console.error(`MONGODB CONNECTION ERROR: ${err}`);
        process.exit(1);
    }
};

module.exports = connectDB;
