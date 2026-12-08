// ─── My Work ─────────────────────────────────────────────────────────────
// To add a project, add an object with `title`, `demoUrl`, `codeUrl` and
// `desc`. These fields are optional:
//   status     a short note under the title, for example "In progress"
//   demoLabel  text for the demo link in place of "Try the demo"
//   install    a command to show on its own line under the description,
//              for example "pip install x"
//   caseStudyUrl  a link to a write-up page on this site, for example
//              "./case-studies/parts-explorer/"
// To change a project, edit its fields. To remove a project, delete it.
// The page shows the projects in this order.

const projectsData = [
  {
    title: "Parts Explorer",
    caseStudyUrl: "./case-studies/parts-explorer/",
    demoUrl: "https://r0hankrishnan.github.io/parts-explorer/",
    codeUrl: "https://github.com/r0hankrishnan/parts-explorer",
    desc: "A tool for choosing a ball bearing by dragging the walls of your own housing. It shows which real NSK bearings fit, which almost fit and why, and what a few more millimetres of space would unlock. Built in React, TypeScript and three.js for a UI design course at Penn.",
  },
  {
    title: "Frame Finder",
    caseStudyUrl: "./case-studies/frame-finder/",
    demoUrl: "https://frame-finder.up.railway.app/",
    codeUrl: "https://github.com/r0hankrishnan/frame-finder",
    desc: "Semantic search for tennis racquets — plain-language queries matched to frames via a hybrid BM25 + embedding retrieval pipeline with LLM-based query parsing. Served through a FastAPI backend, deployed on Railway.",
  },
  {
    title: "Flight Delay Predictor",
    caseStudyUrl: "./case-studies/flight-delay-predictor/",
    demoUrl: "https://phl-delay-prediction.streamlit.app/",
    codeUrl: "https://github.com/r0hankrishnan/flight-delays-prediction",
    desc: "A probability model for flight delay risk, built on a custom dataset joining BTS flight records with OpenMeteo weather data. Shipped as a FastAPI endpoint with a Streamlit demo.",
  },
  {
    title: "Datashelf",
    caseStudyUrl: "./case-studies/datashelf/",
    demoUrl: "https://pypi.org/project/datashelf-py/",
    demoLabel: "PyPI",
    // install: "pip install datashelf",
    codeUrl: "https://github.com/r0hankrishnan/datashelf",
    desc: "A lightweight Python library for versioned tabular data storage, with hash-based deduplication. It's published on PyPI, feel free to try it out!",
  },
];
