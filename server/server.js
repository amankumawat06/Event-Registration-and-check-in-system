import app from "./src/app.js";
import { config } from "./config/config.js";
import { connectTODB } from "./config/database.js";
import redisClient from "./config/redis.js";

connectTODB();

app.get("/", (req, res) => {
  res.send("Server is running!");
});

const startServer = async () => {
  try {
    // await redisClient.connect()
    // console.log("connected to redis!")

    app.listen(config.port, () => {
      console.log(`Server running on PORT ${config.port}`);
    });
  } catch (err) {
    console.log("failed to start server!");
    process.exit(1);
  }
};

startServer();
