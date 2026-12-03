import { Router } from "express";
import homeRoutes from "./home.routes";
import smsRoutes from "./sms.routes";

const appRoutes = Router();

appRoutes.use("/home", homeRoutes);
appRoutes.use("/sms", smsRoutes);

export default appRoutes;
