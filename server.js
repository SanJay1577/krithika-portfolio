// const express = require("express");
// const path = require("path");
// const fs = require("fs");
// const compression = require("compression");
// const helmet = require("helmet");
// const React = require("react");
// const ReactDOMServer = require("react-dom/server");

// const { CacheProvider } = require("@emotion/react");
// const createEmotionServer = require("@emotion/server/create-instance").default;
// const createEmotionCache = require("./src/createEmotionCache").default;

// const { ThemeProvider, CssBaseline } = require("@mui/material");
// const App = require("./src/App").default;

// const app = express();

// // Security & perf
// app.use(helmet({ contentSecurityPolicy: false }));
// app.use(compression());

// // Static assets
// app.use(
//   "/static",
//   express.static(path.join(__dirname, "public"), {
//     maxAge: "1y",
//     immutable: true,
//   })
// );

// // HTML template helper
// function renderFullPage(html, css) {
//   const indexPath = path.resolve("./public/index.html");
//   const tpl = fs.readFileSync(indexPath, "utf8");
//   return tpl.replace(
//     '<div id="root"></div>',
//     `\n    <div id="root">${html}</div>\n    ${css}\n  `
//   );
// }

// app.get("*", (req, res) => {
//   try {
//     const cache = createEmotionCache();
//     const { extractCriticalToChunks, constructStyleTagsFromChunks } =
//       createEmotionServer(cache);

//     const appHtml = ReactDOMServer.renderToString(
//       React.createElement(
//         CacheProvider,
//         { value: cache },
//         React.createElement(
//           ThemeProvider,
//           React.createElement(CssBaseline, null),
//           React.createElement(App, { initialPath: req.path })
//         )
//       )
//     );

//     const emotionChunks = extractCriticalToChunks(appHtml);
//     const emotionCss = constructStyleTagsFromChunks(emotionChunks);

//     const html = renderFullPage(appHtml, emotionCss);
//     res.status(200).send(html);
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("Internal Server Error");
//   }
// });

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () =>
//   console.log(`SSR server running on http://localhost:${PORT}`)
// );

const path = require("path");
const express = require("express");
const compression = require("compression");

const app = express();
const PORT = process.env.PORT || 5000;

// Gzip compression
app.use(compression());

// Serve static files from dist
app.use(express.static(path.join(__dirname, "dist")));

// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
