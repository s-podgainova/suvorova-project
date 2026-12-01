// eslint-disable-next-line @typescript-eslint/no-require-imports -- Shared with the CommonJS optimizer config.
const { storageBaseUrl } = require("./storage");

const baseUrl = `${storageBaseUrl}/glora`;

const files = [
  { name: "1.jpg", width: 2100, height: 1448 },
  { name: "2.jpg", width: 1632, height: 2176 },
  { name: "3.jpg", width: 1632, height: 2176 },
  { name: "4.jpg", width: 1632, height: 2176 },
  { name: "5.webp", width: 1632, height: 2400 },
  { name: "6.webp", width: 1800, height: 1500 },
  { name: "7.webp", width: 1800, height: 1915 },
  { name: "22.webp", width: 1712, height: 2283 },
  { name: "23.webp", width: 1663, height: 2218 },
  { name: "24.webp", width: 1701, height: 2268 },
  { name: "25.webp", width: 1406, height: 1877 },
  { name: "30.jpg", width: 1683, height: 2244 },
  { name: "31.webp", width: 1683, height: 2400 },
  { name: "32.jpg", width: 1678, height: 2238 },
  { name: "33.jpg", width: 1800, height: 2400 },
  { name: "40.jpg", width: 1413, height: 2400 },
  { name: "41.jpg", width: 1344, height: 2400 },
  { name: "42.webp", width: 1440, height: 2400 },
  { name: "43.jpg", width: 1335, height: 2400 },
  { name: "44.jpg", width: 1481, height: 2400 },
  { name: "45.webp", width: 1560, height: 2400 },
];

const gallery = files.map(({ name, width, height }) => ({
  src: `${baseUrl}/${encodeURIComponent(name)}`,
  width,
  height,
}));

const cover = gallery[0].src;

module.exports = { cover, gallery };
