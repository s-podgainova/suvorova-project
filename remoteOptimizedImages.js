// eslint-disable-next-line @typescript-eslint/no-require-imports -- Loaded by the optimizer through Node.js require().
const { projects } = require("./data/projects/projectsData");

module.exports = projects.flatMap((project) =>
  project.gallery.map((photo) => photo.src),
);
