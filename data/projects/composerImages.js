// eslint-disable-next-line @typescript-eslint/no-require-imports -- Shared with the CommonJS optimizer config.
const { storageBaseUrl } = require("./storage");

const baseUrl = `${storageBaseUrl}/composer`;

const files = [
  { name: "1.JPG", width: 1200, height: 1600 },
  { name: "2.JPG", width: 1625, height: 2167 },
  { name: "3.webp", width: 1680, height: 2240 },
  { name: "4.JPG", width: 1608, height: 2144 },
  { name: "5.JPG", width: 1632, height: 2176 },
  { name: "6.JPG", width: 1625, height: 2167 },
  { name: "7.JPG", width: 884, height: 1179 },
  { name: "8.JPG", width: 1632, height: 2176 },
];

const gallery = files.map(({ name, width, height }) => ({
  src: `${baseUrl}/${encodeURIComponent(name)}`,
  width,
  height,
}));

const cover = gallery[0].src;

module.exports = { cover, gallery };
