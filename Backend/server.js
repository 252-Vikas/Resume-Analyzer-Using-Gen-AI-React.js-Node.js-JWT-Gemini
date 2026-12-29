
require("dotenv").config();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

// Connect to MongoDB
connectToDB();

// Export Express app for Vercel
module.exports = app;

// Start server only when running locally
if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}
