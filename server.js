const http = require("http");

// Shows only this server's outbound (egress) IP. Temporary test.
http
  .createServer(async (req, res) => {
    try {
      const r = await fetch("https://api.ipify.org");
      res.writeHead(200, { "content-type": "text/plain" });
      res.end(await r.text());
    } catch (e) {
      res.writeHead(502);
      res.end("lookup failed");
    }
  })
  .listen(process.env.PORT || 3000, "0.0.0.0");
