export const images = ["#db827c", "#7b9bbe", "#9083ca", "#539994"].map(
  (sky, i) =>
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320"><rect width="480" height="320" fill="' +
        sky +
        '"/><circle cx="' +
        (90 + i * 95) +
        '" cy="92" r="50" fill="#ffe6af"/><path d="M0 240 L130 115 L290 240 L390 145 L480 215 V320 H0" fill="#394666"/><path d="M0 290 Q180 ' +
        (60 + i * 50) +
        ' 480 260 V320 H0" fill="#1e314b"/></svg>',
    ),
);
