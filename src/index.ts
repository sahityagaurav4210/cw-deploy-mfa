import "dotenv/config";
import { bootstrap } from "./app";

bootstrap().catch((error) => {
  console.error("Failed to start the server:", error);
  process.exit(1);
});
