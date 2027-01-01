const fs = require("fs")
const http = require("http")
const path = require("path")
const puppeteer = require("puppeteer")

const PUBLIC_DIR = path.join(process.cwd(), "public")
const PAGE_PATH = "/knowledge-architecture-sprint/"
const OUTPUT_PATH = path.join(
  PUBLIC_DIR,
  "knowledge-architecture-sprint",
  "one-pager.pdf"
)

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
}

function contentType(filePath) {
  return MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream"
}

function resolvePublicFile(urlPath) {
  const decoded = decodeURIComponent((urlPath || "/").split("?")[0])
  const safe = path.normalize(decoded).replace(/^(\.\.[/\\])+/, "")
  let filePath = path.join(PUBLIC_DIR, safe)

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html")
  } else if (!path.extname(filePath) && fs.existsSync(`${filePath}.html`)) {
    filePath = `${filePath}.html`
  } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, "index.html"))) {
    filePath = path.join(filePath, "index.html")
  }

  if (!filePath.startsWith(PUBLIC_DIR)) {
    return null
  }
  return filePath
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const filePath = resolvePublicFile(req.url)
      if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
        res.end("Not found")
        return
      }

      res.writeHead(200, { "Content-Type": contentType(filePath) })
      fs.createReadStream(filePath).pipe(res)
    })

    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address()
      resolve({ server, port })
    })
    server.on("error", reject)
  })
}

async function generateKasOnePager() {
  const pageHtml = path.join(PUBLIC_DIR, "knowledge-architecture-sprint", "index.html")
  if (!fs.existsSync(pageHtml)) {
    throw new Error(
      `Cannot generate one-pager PDF: missing ${pageHtml}. Run gatsby build first.`
    )
  }

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true })

  const { server, port } = await startStaticServer()
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  })

  try {
    const page = await browser.newPage()
    const url = `http://127.0.0.1:${port}${PAGE_PATH}`
    console.log(`[kas-one-pager] Rendering ${url}`)
    await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 })
    await page.emulateMediaType("print")
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready
      }
      document.querySelectorAll(".scroll-reveal").forEach((el) => {
        el.classList.add("visible")
      })
      document.querySelectorAll("details.kas-faq-item").forEach((el) => {
        el.open = true
      })
    })
    await new Promise((resolve) => setTimeout(resolve, 400))

    await page.pdf({
      path: OUTPUT_PATH,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    })

    const stats = fs.statSync(OUTPUT_PATH)
    console.log(
      `[kas-one-pager] Wrote ${OUTPUT_PATH} (${Math.round(stats.size / 1024)} KB)`
    )
  } finally {
    await browser.close()
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()))
    })
  }
}

if (require.main === module) {
  generateKasOnePager().catch((error) => {
    console.error("[kas-one-pager] Failed to generate PDF:", error)
    process.exit(1)
  })
}

module.exports = { generateKasOnePager }
