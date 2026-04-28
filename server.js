const app = require("./src/app")
const config = require("./src/config")
const DatabaseConfig = require("./src/config/db")


const startServer = async () => {
    try {

        await DatabaseConfig.connect()

        app.listen(config.port, () => {
            console.log(`Server is running on port ${config.port}`);
        });
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
            throw error;
    }
}
