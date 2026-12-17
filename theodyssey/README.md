# Theodyssey

An academic, neutral reference to the history of Christianity and its denominations: an interactive family tree of 63 traditions, a time-lapse map of their spread, detailed belief profiles, a doctrine comparison with a similarity matrix, influential figures and intellectual influences.

Static site with no build step: open `index.html` or serve this folder. Content lives in `data/` as plain JavaScript arrays; `app.js` renders it. Map shapes come from Natural Earth via the `world-atlas` package; `vendor/` holds d3-geo, d3-array and topojson-client.
