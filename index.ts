import express from "express";

const app = express();

app.get("/", (_req, res) => {
  res.send("bun-port-listen up on :4000\n");
});

app.listen(4000, () => {
  console.log("Listening on :4000");
});
