const express = require("express");
const ytdl = require("ytdl-core");

const app = express();
const PORT = process.env.PORT || 3000;

// Your YouTube Live URL
const YT_LIVE_URL = "https://www.youtube.com/@LABSII_voice/live";

app.get("/", (req, res) => {
  res.send("LABSII Radio Audio Backend is Running!");
});

// AUDIO STREAM ENDPOINT
app.get("/audio", async (req, res) => {
  try {
    const info = await ytdl.getInfo(YT_LIVE_URL);

    const audioFormats = ytdl.filterFormats(info.formats, "audioonly");

    const stream = ytdl.downloadFromInfo(info, {
      filter: "audioonly",
      quality: "highestaudio",
      highWaterMark: 1 << 25
    });

    res.setHeader("Content-Type", "audio/mpeg");
    stream.pipe(res);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error extracting audio");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
