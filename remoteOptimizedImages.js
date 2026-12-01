// eslint-disable-next-line @typescript-eslint/no-require-imports -- Loaded by the optimizer through Node.js require().
const { gallery: composerGallery } = require("./data/projects/composerImages");
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Loaded by the optimizer through Node.js require().
const { gallery: gloraGallery } = require("./data/projects/gloraImages");
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Loaded by the optimizer through Node.js require().
const { gallery: gloraPinkGallery } = require("./data/projects/gloraPinkImages");
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Loaded by the optimizer through Node.js require().
const { gallery: mistolaGallery } = require("./data/projects/mistolaImages");
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Loaded by the optimizer through Node.js require().
const { gallery: seasideGallery } = require("./data/projects/seasideImages");

module.exports = [...mistolaGallery, ...gloraPinkGallery, ...composerGallery, ...seasideGallery, ...gloraGallery].map((photo) => photo.src);
