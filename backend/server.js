import express from "express";
import https from "https";
import fs from "fs";
import path from "path";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Secure Node Backend Running Over HTTPS");
});

const sslServer = https.createServer(
  {
    key: fs.readFileSync(path.join("certs", "server.key")),
    cert: fs.readFileSync(path.join("certs", "server.cert")),
  },
  app
);

sslServer.listen(4433, () => {
  console.log("🚀 Backend running on https://localhost:4433");
});
