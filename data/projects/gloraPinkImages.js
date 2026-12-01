// eslint-disable-next-line @typescript-eslint/no-require-imports -- Shared with the CommonJS optimizer config.
const { storageBaseUrl } = require("./storage");

const baseUrl = `${storageBaseUrl}/glora-pink`;

const files = [
  { name: "1.JPG", width: 1456, height: 1939 },
  { name: "2.JPG", width: 1733, height: 2313 },
  { name: "3.JPG", width: 1633, height: 2207 },
  { name: "4.JPG", width: 1776, height: 2400 },
  { name: "5.JPG", width: 1776, height: 2400 },
  { name: "6.JPG", width: 1206, height: 1607 },
  { name: "7.JPG", width: 1729, height: 2400 },
  { name: "8.JPG", width: 706, height: 941 },
  { name: "9.JPG", width: 1776, height: 2368 },
  { name: "10.webp", width: 1759, height: 2700 },
  { name: "11.JPG", width: 1759, height: 2700 },
];

const gallery = files.map(({ name, width, height }) => ({
  src: `${baseUrl}/${encodeURIComponent(name)}`,
  width,
  height,
}));

const cover = gallery[2].src;

module.exports = { cover, gallery };
