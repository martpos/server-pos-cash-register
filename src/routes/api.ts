import { Router } from "express";
import { api_info } from "../data";

const api = Router();

api.get("/api", (_req, res) => {
  return res.status(200).json(api_info);
});

export { api };
