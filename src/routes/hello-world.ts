import { Router } from "express";

const helloworld = Router();

helloworld.get("/helloworld", (_req, res) => {
  return res.status(200).send("Hello World!!");
});

export { helloworld };
