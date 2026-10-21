import { createClient } from "redis";
import { config } from "./config.js";

const redisClient = createClient({
  username: config.redis_username,
  password: config.redis_password,
  socket: {
    host: config.redis_host,
    port: config.redis_port,
  },
});

redisClient.on("error", (err) => {
  console.log(`Redis connection error!  ${err.message}`);
});

export default redisClient;