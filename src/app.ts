import express, { Application } from "express";
import appRoutes from "./routes";
import { logger } from "./config/logger.config";
import { globalAppErrorHandler } from "./middlewares/error.middlewares";
import { requestIdMiddleware } from "./middlewares/app.middlewares";
import { sequelize } from "./config/database.config";
import { globalDatabaseExceptionHandler } from "./middlewares/exceptions/database.exception.middlewares";
import { AppConstants } from "./app/constants";

export async function bootstrap(): Promise<Application> {
  const PORT = Number.parseInt(process.env.PORT || "2323", 10);
  const SERVER_HOST = process.env.SERVER_HOST || "localhost";

  const app = express();

  app.disable("x-powered-by");
  app.use(express.json({ limit: "512kb" }));
  app.use(express.urlencoded({ extended: true, limit: "512kb" }));
  app.set("trust proxy", true);

  app.use(requestIdMiddleware);
  app.use(`/api/${AppConstants.API_BASE_VERSION}`, appRoutes);

  app.use(globalDatabaseExceptionHandler);
  app.use(globalAppErrorHandler);

  await sequelize.authenticate();
  await sequelize.sync({ alter: false });
  logger.info("Database connection established successfully.");

  app.listen(PORT, SERVER_HOST);

  logger.info("Server started successfully.");
  return app;
}
