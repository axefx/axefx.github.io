// Projects on the home page, newest first. The first one gets the chart.
module.exports = [
  {
    title: "Do more tools make an AI assistant better?",
    summary:
      "I connected Claude to a real online shop's sales records and asked 50 questions, first with 5 tools, then with 100. Every setup got all 50 right. Loading 100 tools made it read 3.7 times as much.",
    chart: {
      title: "Tokens read for a typical question",
      bars: [
        { label: "5 tools", value: 11226 },
        { label: "100 tools", value: 41448 },
        { label: "100 tools with search", value: 21678 },
      ],
      note: "Claude Opus 5.6, one run of each setup, December 2026. It also built the test.",
    },
    links: [
      {
        label: "Watch the video",
        url: "https://www.youtube.com/watch?v=8LT8CUHe_go",
      },
      {
        label: "Read the code",
        url: "https://github.com/axefx/company-data-connector",
      },
    ],
  },
];
