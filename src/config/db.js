const mongoose = require('mongoose');

class DatabaseConfig {
    static async connect(){
        try {

            const databaseUri = process.env.MONGO_URI;

            if(!databaseUri) {
                throw new Error("MongoDB connection URI is not defined in environment variables.");    
            }


            const options = {
                maxpoolsize: 10,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
            }
            await mongoose.connect(process.env.MONGO_URI, options)
        } catch (error) {
            console.error("Error connecting to MongoDB:", error.message);
            throw error;
            process.exit(1);
        }
    }
  
}


module.exports = DatabaseConfig;
