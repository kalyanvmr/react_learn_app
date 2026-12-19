const content = [
  {
    rating: 1,
    url:
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><text x="2" y="50" font-size="50">😢</text></svg>',
      ),
    mood: "Terrible",
  },
  {
    rating: 2,
    url:
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><text x="2" y="50" font-size="50">🙁</text></svg>',
      ),
    mood: "Unhappy",
  },
  {
    rating: 3,
    url:
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><text x="2" y="50" font-size="50">😐</text></svg>',
      ),
    mood: "Neutral",
  },
  {
    rating: 4,
    url:
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><text x="2" y="50" font-size="50">🙂</text></svg>',
      ),
    mood: "Happy",
  },
  {
    rating: 5,
    url:
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><text x="2" y="50" font-size="50">😁</text></svg>',
      ),
    mood: "Excited",
  },
];

export default content;
