// Startup file untuk cPanel Node.js Selector / Phusion Passenger.
// Boots Next.js (App Router) tanpa harus pakai `next start`.
//
// cPanel Setup Node.js App akan menjalankan file ini sebagai entry point.
// Jangan diubah kecuali Anda paham efeknya.

const { createServer } = require("http");
const next = require("next");

const port = parseInt(process.env.PORT || "3000", 10);
const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOSTNAME || "0.0.0.0";

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, () => {
      console.log(
        `> Next.js server siap di http://${hostname}:${port} (${
          dev ? "development" : "production"
        })`
      );
    });
  })
  .catch((err) => {
    console.error("Gagal memulai Next.js server:", err);
    process.exit(1);
  });
