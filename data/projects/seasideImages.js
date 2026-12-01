// eslint-disable-next-line @typescript-eslint/no-require-imports -- Shared with the CommonJS optimizer config.
const { storageBaseUrl } = require("./storage");

const baseUrl = `${storageBaseUrl}/seaside`;

const files = [
  { name: "1 .JPG", width: 1531, height: 2041 },
  { name: "2.jpeg", width: 1541, height: 2055 },
  { name: "3.JPG", width: 1541, height: 2055 },
  { name: "4.JPG", width: 1541, height: 2055 },
  { name: "5.JPG", width: 1541, height: 2055 },
  { name: "6.JPG", width: 1530, height: 2041 },
  { name: "7.JPG", width: 1541, height: 2055 },
  { name: "8.JPG", width: 1541, height: 2055 },
  { name: "9.JPG", width: 1541, height: 2055 },
  { name: "10.jpeg", width: 1541, height: 2055 },
  { name: "11.JPG", width: 1571, height: 2095 },
  { name: "12.JPG", width: 1692, height: 2256 },
  { name: "13.JPG", width: 1608, height: 2144 },
  { name: "14.JPG", width: 1610, height: 2147 },
  { name: "15.JPG", width: 1610, height: 2147 },
  { name: "16.JPG", width: 1608, height: 2144 },
  { name: "17.JPG", width: 1649, height: 2199 },
  { name: "18.JPG", width: 1678, height: 2238 },
  { name: "19.JPG", width: 1427, height: 2500 },
  { name: "20.JPG", width: 1427, height: 2500 },
  { name: "21.JPG", width: 1363, height: 2487 },
];

const gallery = files.map(({ name, width, height }) => ({
  src: `${baseUrl}/${encodeURIComponent(name)}`,
  width,
  height,
}));

const cover = gallery[0].src;

module.exports = { cover, gallery };
