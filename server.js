const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const SITE_ROOT = path.join(__dirname, "mockup");
const MAX_BODY_BYTES = 10 * 1024;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;
const requestsByAddress = new Map();
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png"
};

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  response.end(JSON.stringify(payload));
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    let tooLarge = false;

    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        tooLarge = true;
        chunks.length = 0;
      } else if (!tooLarge) {
        chunks.push(chunk);
      }
    });
    request.on("end", () => {
      if (tooLarge) {
        reject(Object.assign(new Error("Request is too large."), { status: 413 }));
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(Object.assign(new Error("Please submit a valid form."), { status: 400 }));
      }
    });
    request.on("error", reject);
  });
}

function isRateLimited(address) {
  const now = Date.now();
  for (const [key, entry] of requestsByAddress) {
    if (entry.resetAt <= now) requestsByAddress.delete(key);
  }

  const current = requestsByAddress.get(address);
  if (current && current.count >= RATE_LIMIT) return true;
  if (!current) requestsByAddress.set(address, { count: 1, resetAt: now + RATE_WINDOW_MS });
  else current.count += 1;
  return false;
}

function serveStatic(request, response, pathname) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    sendJson(response, 400, { error: "Invalid URL path." });
    return;
  }

  const requestedPath = decodedPath === "/" ? "/index.html" : decodedPath;
  const resolvedPath = path.resolve(SITE_ROOT, `.${requestedPath}`);
  if (resolvedPath !== SITE_ROOT && !resolvedPath.startsWith(`${SITE_ROOT}${path.sep}`)) {
    sendJson(response, 403, { error: "Forbidden." });
    return;
  }

  fs.stat(resolvedPath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      sendJson(response, 404, { error: "Not found." });
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(resolvedPath)] || "application/octet-stream",
      "Content-Length": stats.size,
      "X-Content-Type-Options": "nosniff"
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    fs.createReadStream(resolvedPath).pipe(response);
  });
}

async function handleContact(request, response) {
  if (request.method !== "POST") {
    sendJson(response, 405, { error: "Method not allowed." });
    return;
  }
  if (!request.headers["content-type"]?.toLowerCase().startsWith("application/json")) {
    sendJson(response, 415, { error: "Please submit the form using the contact page." });
    return;
  }

  const address = request.socket.remoteAddress || "unknown";
  if (isRateLimited(address)) {
    sendJson(response, 429, { error: "Too many enquiries. Please try again later." });
    return;
  }

  let data;
  try {
    data = await readJson(request);
  } catch (error) {
    sendJson(response, error.status || 400, { error: error.status ? error.message : "Unable to read your enquiry." });
    return;
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    sendJson(response, 400, { error: "Please submit a valid form." });
    return;
  }
  if (typeof data.website === "string" && data.website.trim()) {
    sendJson(response, 400, { error: "Please leave the verification field empty." });
    return;
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const service = typeof data.service === "string" ? data.service.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (name.length < 1 || name.length > 100 ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      service.length < 1 || service.length > 100 ||
      message.length < 10 || message.length > 5000) {
    sendJson(response, 400, { error: "Check your name, email, topic and message, then try again." });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL || "ayeahderick@gmail.com";
  if (!apiKey || !from) {
    sendJson(response, 503, { error: "The contact service is not configured yet. Please email me directly." });
    return;
  }

  let resendResponse;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "Portfolio contact enquiry",
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${service}\n\n${message}`
      }),
      signal: AbortSignal.timeout(10000)
    });
  } catch (error) {
    console.error("Resend request failed:", error.message);
    sendJson(response, 502, { error: "Email delivery is temporarily unavailable. Please try again or email me directly." });
    return;
  }

  if (!resendResponse.ok) {
    console.error(`Resend request failed with status ${resendResponse.status}.`);
    sendJson(response, 502, { error: "Email delivery is temporarily unavailable. Please try again or email me directly." });
    return;
  }

  sendJson(response, 200, { message: "Thanks, your enquiry was sent. I’ll get back to you soon." });
}

const server = http.createServer((request, response) => {
  let url;
  try {
    url = new URL(request.url, "http://localhost");
  } catch {
    sendJson(response, 400, { error: "Invalid request URL." });
    return;
  }
  if (url.pathname === "/api/contact") {
    handleContact(request, response);
    return;
  }
  serveStatic(request, response, url.pathname);
});

const port = Number(process.env.PORT || 4174);
const host = process.env.HOST || "127.0.0.1";
server.listen(port, host, () => {
  console.log(`Portfolio available at http://${host}:${port}/`);
});
