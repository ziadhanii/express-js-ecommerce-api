import mongoose from "mongoose";

const databaseConnection = () => {
  mongoose.connect(process.env.DATABASE_URL)
    .then((connection) => {
      console.log(`Connected to MongoDB: ${connection.connection.host}`);
    })
    .catch((err) => {
      console.log("Database Error", err)
      process.exit(1);
    });

}

export default databaseConnection;