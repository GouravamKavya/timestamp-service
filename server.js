const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// Allow FCC tests to call your API
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve a tiny homepage
app.use(express.static("public"));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/**
 * Core route: /api/:date?
 * - No param  -> current time
 * - Numeric   -> Unix timestamp (ms). If seconds provided (10 digits), convert to ms.
 * - String    -> Date string parsed by new Date()
 * - Invalid   -> { error: "Invalid Date" }
 */
app.get("/api/:date?", (req, res) => {
  const { date: dateParam } = req.params;

  let date;
  if (!dateParam) {
    date = new Date(); // now
  } else if (/^\d+$/.test(dateParam)) {
    // all digits -> treat as unix
    let ms = Number(dateParam);
    if (dateParam.length <= 10) ms *= 1000; // support seconds too
    date = new Date(ms);
  } else {
    date = new Date(dateParam); // date string
  }

  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  return res.json({
    unix: date.getTime(),          // Number (ms)
    utc: date.toUTCString()        // "Fri, 25 Dec 2015 00:00:00 GMT"
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`✅ Server running on http://localhost:${port}`));
