(() => {
  // ---------- model ----------
  // ---- struttura: nome, conti, voci del piano, voci libere, spese divise (personale per ogni account) ----
  const COLORS = {blue:'--k-casa', orange:'--k-bollette', green:'--k-palestra', teal:'--k-nutrizionista', purple:'--k-libere', indigo:'--k-fondo', pink:'--k-pac', rosa:'--k-rosa', yellow:'--k-yellow', red:'--k-red', gray:'--k-other'};
  const COLOR_NAMES = {blue:'Blu', orange:'Arancione', green:'Verde', teal:'Azzurro', purple:'Viola', indigo:'Indaco', pink:'Fucsia', rosa:'Rosa', yellow:'Giallo', red:'Rosso', gray:'Grigio'};
  // ---------- icone (Lucide, licenza ISC) ----------
  const ICONS = {"lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/> <path d=\"M9 18h6\"/> <path d=\"M10 22h4\"/>","arrow-left-right":"<path d=\"M8 3 4 7l4 4\"/> <path d=\"M4 7h16\"/> <path d=\"m16 21 4-4-4-4\"/> <path d=\"M20 17H4\"/>","baby":"<path d=\"M9 12h.01\"/> <path d=\"M15 12h.01\"/> <path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"/> <path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"/>","badge-alert":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/> <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/> <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>","bed":"<path d=\"M2 4v16\"/> <path d=\"M2 8h18a2 2 0 0 1 2 2v10\"/> <path d=\"M2 17h20\"/> <path d=\"M6 8v9\"/>","bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/> <circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/> <circle cx=\"15\" cy=\"5\" r=\"1\"/> <path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/>","book-open":"<path d=\"M12 7v14\"/> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","bus-front":"<path d=\"M4 6 2 7\"/> <path d=\"M10 6h4\"/> <path d=\"m22 7-2-1\"/> <rect width=\"16\" height=\"16\" x=\"4\" y=\"3\" rx=\"2\"/> <path d=\"M4 11h16\"/> <path d=\"M8 15h.01\"/> <path d=\"M16 15h.01\"/> <path d=\"M6 19v2\"/> <path d=\"M18 21v-2\"/>","cake-slice":"<circle cx=\"9\" cy=\"7\" r=\"2\"/> <path d=\"M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6\"/> <path d=\"M16 13H3\"/> <path d=\"M16 17H3\"/>","calendar-clock":"<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\"/> <path d=\"M16 2v4\"/> <path d=\"M8 2v4\"/> <path d=\"M3 10h5\"/> <path d=\"M17.5 17.5 16 16.3V14\"/> <circle cx=\"16\" cy=\"16\" r=\"6\"/>","camera":"<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\"/> <circle cx=\"12\" cy=\"13\" r=\"3\"/>","car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/> <circle cx=\"7\" cy=\"17\" r=\"2\"/> <path d=\"M9 17h6\"/> <circle cx=\"17\" cy=\"17\" r=\"2\"/>","car-taxi-front":"<path d=\"M10 2h4\"/> <path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/> <path d=\"M7 14h.01\"/> <path d=\"M17 14h.01\"/> <rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/> <path d=\"M5 18v2\"/> <path d=\"M19 18v2\"/>","cigarette":"<path d=\"M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14\"/> <path d=\"M18 8c0-2.5-2-2.5-2-5\"/> <path d=\"M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/> <path d=\"M22 8c0-2.5-2-2.5-2-5\"/> <path d=\"M7 12v4\"/>","circle-ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M17 12h.01\"/> <path d=\"M12 12h.01\"/> <path d=\"M7 12h.01\"/>","circle-plus":"<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M8 12h8\"/> <path d=\"M12 8v8\"/>","clapperboard":"<path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z\"/> <path d=\"m6.2 5.3 3.1 3.9\"/> <path d=\"m12.4 3.4 3.1 4\"/> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\"/>","coffee":"<path d=\"M10 2v2\"/> <path d=\"M14 2v2\"/> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/> <path d=\"M6 2v2\"/>","coins":"<circle cx=\"8\" cy=\"8\" r=\"6\"/> <path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\"/> <path d=\"M7 6h1v4\"/> <path d=\"m16.71 13.88.7.71-2.82 2.82\"/>","credit-card":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"/> <line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\"/>","dumbbell":"<path d=\"M14.4 14.4 9.6 9.6\"/> <path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\"/> <path d=\"m21.5 21.5-1.4-1.4\"/> <path d=\"M3.9 3.9 2.5 2.5\"/> <path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\"/>","fuel":"<line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\"/> <line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\"/> <path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\"/> <path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\"/>","gamepad-2":"<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>","gift":"<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/> <path d=\"M12 8v13\"/> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\"/> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\"/>","glasses":"<circle cx=\"6\" cy=\"15\" r=\"4\"/> <circle cx=\"18\" cy=\"15\" r=\"4\"/> <path d=\"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"/> <path d=\"M2.5 13 5 7c.7-1.3 1.4-2 3-2\"/> <path d=\"M21.5 13 19 7c-.7-1.3-1.5-2-3-2\"/>","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/> <path d=\"M22 10v6\"/> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","hammer":"<path d=\"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9\"/> <path d=\"m18 15 4-4\"/> <path d=\"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5\"/>","hand-coins":"<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\"/> <path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/> <path d=\"m2 16 6 6\"/> <circle cx=\"16\" cy=\"9\" r=\"2.9\"/> <circle cx=\"6\" cy=\"5\" r=\"3\"/>","hand-heart":"<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\"/> <path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/> <path d=\"m2 15 6 6\"/> <path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\"/>","heart-pulse":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","landmark":"<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"/> <line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"/> <line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"/> <line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"/> <line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"/> <polygon points=\"12 2 20 7 4 7\"/>","laptop":"<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"/>","music":"<path d=\"M9 18V5l12-2v13\"/> <circle cx=\"6\" cy=\"18\" r=\"3\"/> <circle cx=\"18\" cy=\"16\" r=\"3\"/>","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/> <path d=\"M12 22V12\"/> <path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\"/> <path d=\"m7.5 4.27 9 5.15\"/>","palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>","party-popper":"<path d=\"M5.8 11.3 2 22l10.7-3.79\"/> <path d=\"M4 3h.01\"/> <path d=\"M22 8h.01\"/> <path d=\"M15 2h.01\"/> <path d=\"M22 20h.01\"/> <path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\"/> <path d=\"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17\"/> <path d=\"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7\"/> <path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\"/>","paw-print":"<circle cx=\"11\" cy=\"4\" r=\"2\"/> <circle cx=\"18\" cy=\"8\" r=\"2\"/> <circle cx=\"20\" cy=\"16\" r=\"2\"/> <path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>","piggy-bank":"<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\"/> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\"/> <path d=\"M16 11h.01\"/>","pill":"<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"/> <path d=\"m8.5 8.5 7 7\"/>","pizza":"<path d=\"m12 14-1 1\"/> <path d=\"m13.75 18.25-1.25 1.42\"/> <path d=\"M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12\"/> <path d=\"M18.8 9.3a1 1 0 0 0 2.1 7.7\"/> <path d=\"M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z\"/>","plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>","receipt-text":"<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"/> <path d=\"M14 8H8\"/> <path d=\"M16 12H8\"/> <path d=\"M13 16H8\"/>","repeat":"<path d=\"m17 2 4 4-4 4\"/> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/> <path d=\"m7 22-4-4 4-4\"/> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>","salad":"<path d=\"M7 21h10\"/> <path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\"/> <path d=\"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1\"/> <path d=\"m13 12 4-4\"/> <path d=\"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2\"/>","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\"/> <path d=\"M8.12 8.12 12 12\"/> <path d=\"M20 4 8.12 15.88\"/> <circle cx=\"6\" cy=\"18\" r=\"3\"/> <path d=\"M14.8 14.8 20 20\"/>","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/> <path d=\"m9 12 2 2 4-4\"/>","shirt":"<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"/>","shopping-bag":"<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/> <path d=\"M3 6h18\"/> <path d=\"M16 10a4 4 0 0 1-8 0\"/>","shopping-basket":"<path d=\"m15 11-1 9\"/> <path d=\"m19 11-4-7\"/> <path d=\"M2 11h20\"/> <path d=\"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4\"/> <path d=\"M4.5 15.5h15\"/> <path d=\"m5 11 4-7\"/> <path d=\"m9 11 1 9\"/>","shopping-cart":"<circle cx=\"8\" cy=\"21\" r=\"1\"/> <circle cx=\"19\" cy=\"21\" r=\"1\"/> <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>","smartphone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/> <path d=\"M12 18h.01\"/>","smile":"<circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/> <line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/> <line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>","sofa":"<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\"/> <path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/> <path d=\"M4 18v2\"/> <path d=\"M20 18v2\"/> <path d=\"M12 4v9\"/>","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/> <path d=\"M20 3v4\"/> <path d=\"M22 5h-4\"/> <path d=\"M4 17v2\"/> <path d=\"M5 18H3\"/>","sprout":"<path d=\"M7 20h10\"/> <path d=\"M10 20c5.5-2.5.8-6.4 3-10\"/> <path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\"/> <path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\"/>","square-parking":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/> <path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>","stethoscope":"<path d=\"M11 2v2\"/> <path d=\"M5 2v2\"/> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\"/> <path d=\"M8 15a6 6 0 0 0 12 0v-3\"/> <circle cx=\"20\" cy=\"10\" r=\"2\"/>","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/> <circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","ticket":"<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/> <path d=\"M13 5v2\"/> <path d=\"M13 17v2\"/> <path d=\"M13 11v2\"/>","train-front":"<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/> <path d=\"m9 15-1-1\"/> <path d=\"m15 15 1-1\"/> <path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/> <path d=\"m8 19-2 3\"/> <path d=\"m16 19 2 3\"/>","tree-palm":"<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\"/> <path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\"/> <path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\"/> <path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\"/>","trending-up":"<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/> <polyline points=\"16 7 22 7 22 13\"/>","tv":"<rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/> <polyline points=\"17 2 12 7 7 2\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/> <circle cx=\"9\" cy=\"7\" r=\"4\"/> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/> <path d=\"M7 2v20\"/> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>","washing-machine":"<path d=\"M3 6h3\"/> <path d=\"M17 6h.01\"/> <rect width=\"18\" height=\"20\" x=\"3\" y=\"2\" rx=\"2\"/> <circle cx=\"12\" cy=\"13\" r=\"5\"/> <path d=\"M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5\"/>","watch":"<circle cx=\"12\" cy=\"12\" r=\"6\"/> <polyline points=\"12 10 12 12 13 13\"/> <path d=\"m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05\"/> <path d=\"m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05\"/>","wine":"<path d=\"M8 22h8\"/> <path d=\"M7 10h10\"/> <path d=\"M12 15v7\"/> <path d=\"M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z\"/>","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>","zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>"};
  const VOCI_CAT = [["Spesa alimentare","shopping-cart",["spesa","supermerc","esselunga","coop","conad","lidl","eurospin","alimentar","iper"]],["Ristoranti e cene","utensils",["ristor","cena","cene","pranzo","pizzer","sushi","trattor","osteria"]],["Bar e caffè","coffee",["bar","caff","colazion","cornett","brioche"]],["Aperitivi e serate","wine",["aperitiv","serat","drink","cocktail","discotec","pub","birra"]],["Cibo a domicilio","pizza",["domicil","delivery","glovo","deliveroo","just eat","asporto"]],["Spesa extra","shopping-basket",["extra"]],["Svago e hobby","palette",["svago","hobby","tempo libero"]],["Concerti e eventi","ticket",["concert","event","teatro","bigliett","spettacol"]],["Viaggi e weekend","plane",["viagg","weekend","vacanz","volo","voli","gita"]],["Carburante","fuel",["carbur","benzin","diesel","gasolio","metano","rifornim"]],["Treni e mezzi","train-front",["treno","treni","mezzi","autobus","metro","trenitalia","italo","tram"]],["Parcheggi e pedaggi","square-parking",["parchegg","pedagg","autostrad","telepass"]],["Abbigliamento","shirt",["abbigl","vestit","scarpe","felpa","giacca"]],["Tecnologia","laptop",["tecnolog","elettronic","computer","mouse","tastiera","cuffie","pc"]],["Abbonamenti digitali","tv",["abbonament","netflix","spotify","streaming","disney","prime","icloud","youtube","dazn"]],["Cura personale","sparkles",["cura","estetist","cosmet","profum","skincare"]],["Farmacia","pill",["farmac","medicin","integrator"]],["Libri e università","book-open",["libr","univers","esam","studio","appunti"]],["Casa e arredamento","sofa",["arred","ikea","mobil","casa"]],["Regali","gift",["regal","compleann"]],["Visite mediche","stethoscope",["visit","medic","dottor","specialist","analisi","esami del sangue","ticket sanit"]],["Dentista","smile",["dentist","odontoiatr","igiene dentale"]],["Sport","dumbbell",["sport","palestr","calcetto","piscina","padel","tennis","corsa"]],["Videogiochi","gamepad-2",["videogioc","playstation","xbox","steam","nintendo","gaming"]],["Cinema","clapperboard",["cinema","film"]],["Musica","music",["music","strument","vinil"]],["Animali","paw-print",["animal","cane","gatto","veterinar","croccant"]],["Taxi e Uber","car-taxi-front",["taxi","uber","ncc"]],["Bici e monopattino","bike",["bici","monopatt","sharing"]],["Auto e manutenzione","wrench",["meccanic","tagliand","gomme","manutenz","revision","autolavagg","carrozz"]],["Lavanderia","washing-machine",["lavander","tintor","lavatric"]],["Parrucchiere e barbiere","scissors",["parrucch","barbier","capell"]],["Corsi e formazione","graduation-cap",["corso","corsi","formaz","certificaz","udemy"]],["Telefono","smartphone",["telefon","ricaric","sim","iliad","vodafone","windtre","fastweb"]],["Uscite con amici","users",["amici","uscit","compagnia"]],["Feste","party-popper",["festa","feste","addio al celibato"]],["Hotel e alloggi","bed",["hotel","airbnb","b&b","alloggi","ostell"]],["Dolci e gelati","cake-slice",["gelat","dolc","pasticc","torta"]],["Ottico","glasses",["ottic","occhial","lenti"]],["Gioielli e accessori","watch",["gioiell","orolog","accessor"]],["Bricolage","hammer",["ferrament","bricol","attrezz","fai da te"]],["Piante e giardino","sprout",["piant","giardin","fiori"]],["Fotografia","camera",["fotograf","macchina foto"]],["Spedizioni","package",["spediz","pacco","pacchi","poste","corriere"]],["Tasse e bolli","receipt-text",["tassa","tasse","bollo","f24","imposta","marca da bollo"]],["Multe","badge-alert",["multa","multe","sanzion"]],["Commissioni bancarie","landmark",["commission","canone","bancari"]],["Donazioni","hand-heart",["donaz","benefic","offerta"]],["Tabacchi","cigarette",["tabacc","sigarett","svapo"]],["Bambini","baby",["bambin","bimb","neonat","pannolin"]],["Altro","circle-ellipsis",["altro","varie"]]];
  const CAT_KW = [["house",["casa","affitto","mutuo","condomin"]],["zap",["bollett","luce","gas","utenz","energia"]],["dumbbell",["palestr","sport"]],["salad",["nutrizion","dieta","alimentaz"]],["shopping-bag",["libere","spese varie","svago"]],["calendar-clock",["non mensil","annual"]],["shield-check",["fondo","emergenz","imprevist","cuscinett"]],["trending-up",["pac","etf","invest","borsa"]],["piggy-bank",["risparm","salvadanai","accantonam"]],["car",["auto","macchina","moto","automobil","bollo auto","assicurazione auto","rca"]],["heart-pulse",["salute","medic","sanit"]],["repeat",["abbonam"]],["bus-front",["trasport","mezzi","treno"]],["paw-print",["animal","cane","gatto"]],["graduation-cap",["studio","univers","scuola","formaz"]],["plane",["viagg","vacanz"]],["gift",["regal"]],["smartphone",["telefon","internet"]],["baby",["bambin","figli"]],["utensils",["cibo","ristor","spesa"]],["receipt-text",["tasse","imposte"]]];
  const ICON_PICK = ["house", "zap", "shopping-bag", "shopping-cart", "utensils", "car", "bus-front", "plane", "dumbbell", "heart-pulse", "salad", "pill", "graduation-cap", "book-open", "laptop", "smartphone", "tv", "repeat", "gift", "paw-print", "baby", "shirt", "sparkles", "wrench", "receipt-text", "landmark", "calendar-clock", "piggy-bank", "shield-check", "trending-up", "coins", "credit-card", "briefcase", "music", "gamepad-2", "tree-palm", "tag"];
  const ENTRATE_ICO = {"stipendio": "briefcase", "regalo": "gift", "rimborso": "hand-coins", "extra": "circle-plus"};

  const normT = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  function ico(name, size){ const s=document.createElementNS('http://www.w3.org/2000/svg','svg'); const k=ICONS[name]?name:'tag';
    for(const [a,v] of Object.entries({viewBox:'0 0 24 24',width:size||18,height:size||18,fill:'none',stroke:'currentColor','stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'})) s.setAttribute(a,v);
    s.innerHTML=ICONS[k]; return s; }
  // parola chiave più lunga che compare nel testo (così "barbiere" non diventa "bar")
  function kwIcon(text, lists){ const t=normT(text); let best=null, len=0;
    for(const [icon,kws] of lists) for(const k of kws){ if(k.length>len && t.includes(k)){ best=icon; len=k.length; } }
    return best; }
  const VOCI_KW = VOCI_CAT.map(v=>[v[1], v[2]]);
  // sottocategoria: nome esatto del catalogo, altrimenti parola chiave, altrimenti icona generica
  function voceIcon(v){ const n=normT(v); const hit=VOCI_CAT.find(x=>normT(x[0])===n); return hit ? hit[1] : (kwIcon(v, VOCI_KW) || 'tag'); }
  function catIcon(c){ if(!c) return 'tag'; if(c.icona && ICONS[c.icona]) return c.icona; return kwIcon(c.id+' '+c.nome, CAT_KW) || (c.g==='risp'?'piggy-bank':'tag'); }
  function movIcon(m){
    if(m.tipo==='trasferimento') return 'arrow-left-right';
    if(m.tipo==='entrata') return ENTRATE_ICO[m.categoria] || 'circle-plus';
    if(m.categoria==='libere') return voceIcon(m.voce||'Altro');
    if(m.categoria===NM) return kwIcon(m.descrizione, CAT_KW.concat(VOCI_KW)) || 'calendar-clock';
    return catIcon(ALLCATS.find(c=>c.id===m.categoria));
  }
  const onOf = color => { const m=/--k-([a-z]+)/.exec(color||''); return m ? `var(--on-k-${m[1]}, #fff)` : '#fff'; };
  const dotIco = (name, color) => el('span',{class:'dot',style:`background:${color};--on:${onOf(color)}`}, ico(name,18));
  const colVar = c => `var(${COLORS[c]||'--k-other'})`;
  const DEFAULT_VOCI = ['Ristoranti e cene','Bar e caffè','Aperitivi e serate','Cibo a domicilio','Spesa extra','Svago e hobby','Concerti e eventi','Viaggi e weekend','Carburante','Treni e mezzi','Parcheggi e pedaggi','Abbigliamento','Tecnologia','Abbonamenti digitali','Cura personale','Farmacia','Libri e università','Casa e arredamento','Regali','Altro'];
  // struttura di chi usava già l'app prima di questo aggiornamento (stesse voci e conti di prima)
  function legacyStructure(saldi){ const sd=saldi||{}; return {
    nome:'Luca',
    categorie:[
      {id:'casa', nome:'Casa', desc:'Affitto, condominio, wifi', g:'spesa', colore:'blue'},
      {id:'bollette', nome:'Bollette', desc:'Luce, gas, acqua, TARI · la tua quota', g:'spesa', colore:'orange', variabile:true},
      {id:'palestra', nome:'Palestra', desc:'', g:'spesa', colore:'green'},
      {id:'nutrizionista', nome:'Nutrizionista', desc:'Detraibile al 19%: paga con carta e tieni la fattura', g:'spesa', colore:'teal'},
      {id:'libere', nome:'Spese libere', desc:'', g:'spesa', colore:'purple'},
      {id:'fondo', nome:'Fondo emergenze', desc:'Bonifico verso Trade Republic', g:'risp', colore:'indigo'},
      {id:'pac', nome:'PAC', desc:'Bonifico verso Trade Republic', g:'risp', colore:'pink'}],
    conti:[
      {id:'intesa', nome:'Conto Intesa', dove:'Intesa · XME, saldo disponibile', colore:'blue'},
      {id:'imprevisti', nome:'Cuscinetto imprevisti', dove:'Intesa · salvadanaio', colore:'orange', obiettivo:Number(sd.obiettivoImprevisti)||0},
      {id:'bollette', nome:'Accantonamento bollette', dove:'Intesa · salvadanaio', colore:'teal'},
      {id:'fondo', nome:'Fondo emergenze', dove:'Trade Republic · liquidità', colore:'indigo', obiettivo:Number(sd.obiettivoFondo)||0},
      {id:'pac', nome:'PAC', dove:'Trade Republic · valore attuale', colore:'pink'},
      {id:'contanti', nome:'Contanti', dove:'Portafoglio', colore:'green', contanti:true}],
    voci:DEFAULT_VOCI.slice(),
    divise:{attiva:true, nome:'Coinquilino'} }; }
  // struttura di partenza per un account nuovo
  function freshStructure(){ return {
    nome:'',
    categorie:[
      {id:'casa', nome:'Casa', desc:'Affitto, condominio, internet', g:'spesa', colore:'blue'},
      {id:'bollette', nome:'Bollette', desc:'Luce, gas, acqua', g:'spesa', colore:'orange', variabile:true},
      {id:'libere', nome:'Spese libere', desc:'', g:'spesa', colore:'purple'},
      {id:'risparmio', nome:'Risparmio', desc:'Quello che metti da parte ogni mese', g:'risp', colore:'indigo'}],
    conti:[
      {id:'conto', nome:'Conto corrente', dove:'Il conto dove ricevi lo stipendio', colore:'blue'},
      {id:'risparmi', nome:'Risparmi', dove:'Conto deposito o salvadanaio', colore:'indigo'},
      {id:'contanti', nome:'Contanti', dove:'Portafoglio', colore:'green', contanti:true}],
    voci:['Spesa alimentare', ...DEFAULT_VOCI.filter(v=>v!=='Spesa extra')],
    divise:{attiva:false, nome:''}, setupDone:false }; }
  let ST = freshStructure();
  let ALLCATS=[], CATS=[], CONTI=[], VOCI=[];
  const LEGACY = {salute:'Palestra e nutrizionista'};
  const shareName = () => (ST.divise && ST.divise.nome) || 'Coinquilino';
  const sharing = () => !!(ST.divise && ST.divise.attiva);
  const ENTRATE_BASE = [{id:'stipendio',nome:'Stipendio'},{id:'regalo',nome:'Regalo'},{id:'rimborso',nome:'Rimborso'},{id:'extra',nome:'Altra entrata'}];
  let ENTRATE = ENTRATE_BASE;
  function setStructure(st){
    ST = st;
    ALLCATS = (st.categorie||[]).map(c=>({...c, desc:c.desc||'', g:c.g==='risp'?'risp':'spesa'}));
    if(!ALLCATS.some(c=>c.id==='libere')) ALLCATS.push({id:'libere', nome:'Spese libere', desc:'', g:'spesa', colore:'purple'});
    CATS = ALLCATS.filter(c=>!c.archiviata);
    refreshNM(true);
    CONTI =(st.conti||[]).map(c=>({...c, w:c.dove||'', col:colVar(c.colore), goal:Number(c.obiettivo)>0, inv: c.investimento!==undefined ? !!c.investimento : /\b(pac|etf|invest)/i.test(c.id+' '+c.nome)}));
    VOCI = Array.isArray(st.voci) && st.voci.length ? st.voci.slice() : DEFAULT_VOCI.slice();
    ENTRATE = ENTRATE_BASE.map(e=>e.id==='rimborso'?{...e, nome:`Rimborso da ${shareName().toLowerCase()}`}:e).filter(e=>e.id!=='rimborso' || sharing() || S.movs.some(m=>m.categoria==='rimborso'));
  }
  // "Spese non mensili": voce di sistema del piano, raccoglie le spese che arrivano ogni 2+ mesi.
  // Non sta nella struttura: compare da sola quando ce n'è almeno una, il suo budget è la media mensile.
  const NM = 'nonmensili';
  function refreshNM(quiet){
    const on = S.ric.some(r=>r.categoria===NM) || S.movs.some(m=>m.categoria===NM), has = ALLCATS.some(c=>c.id===NM);
    if(on===has) return;
    if(on){ const li=ALLCATS.findIndex(c=>c.id==='libere'); ALLCATS.splice(li>-1?li:ALLCATS.length, 0, {id:NM, nome:'Spese non mensili', desc:'', g:'spesa', colore:'teal', sys:true}); }
    else ALLCATS = ALLCATS.filter(c=>c.id!==NM);
    CATS = ALLCATS.filter(c=>!c.archiviata);
    if(!quiet){ buildQCat(); buildSelects(); }
  }
  const catName = id => id==='trasferimento' ? 'Trasferimento' : (ALLCATS.find(c=>c.id===id)||ENTRATE_BASE.map(e=>e.id==='rimborso'?{...e,nome:`Rimborso da ${shareName().toLowerCase()}`}:e).find(c=>c.id===id)||{nome:LEGACY[id]||'Categoria eliminata'}).nome;
  const catColor = (id,tipo) => { if(tipo==='entrata') return 'var(--k-in)'; if(tipo==='trasferimento') return 'var(--k-other)'; const c=ALLCATS.find(x=>x.id===id); return c ? colVar(c.colore) : 'var(--k-other)'; };
  const rispIds = () => ALLCATS.filter(c=>c.g==='risp').map(c=>c.id);

  // ---------- helpers ----------
  const eur = new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'});
  const eur0 = new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:0});
  let PRIV=false; try{ PRIV = localStorage.getItem('conti-privacy')==='1'; }catch(e){}
  const fmt = v => eur.format(v||0), fmt0 = v => eur0.format(Math.round(v||0));
  // importi sensibili (saldi, entrate, obiettivi): nascosti quando è attivo l'occhio
  const fmtS = v => PRIV ? '***,** €' : fmt(v), fmtS0 = v => PRIV ? '*** €' : fmt0(v);
  const pctF = new Intl.NumberFormat('it-IT',{style:'percent',maximumFractionDigits:0});
  // importi scritti all'italiana o all'inglese: 1.450 · 1.450,50 · 12,5 · 12.50 · € 30
  const parseAmt = s => { let t=String(s??'').replace(/[^\d,.\-]/g,''); if(!t) return NaN;
    const lc=t.lastIndexOf(','), ld=t.lastIndexOf('.');
    if(lc>-1 && ld>-1){ t = lc>ld ? t.replace(/\./g,'').replace(',','.') : t.replace(/,/g,''); }
    else if(lc>-1){ t = t.replace(/\./g,'').replace(',','.'); }
    else if(ld>-1 && /^\-?\d{1,3}(\.\d{3})+$/.test(t)){ t = t.replace(/\./g,''); }
    return Number(t); };
  const r2 = n => Math.round(n*100)/100;
  const pad = n => String(n).padStart(2,'0');
  const todayISO = () => { const d=new Date(); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
  const mk = iso => iso.slice(0,7);
  const MESI = ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'];
  const cap1 = s => s.charAt(0).toUpperCase()+s.slice(1);
  const mLabel = k => { const [y,m]=k.split('-').map(Number); return cap1(MESI[m-1])+' '+y; };
  const mShort = k => { const [y,m]=k.split('-').map(Number); return cap1(MESI[m-1].slice(0,3)); };
  const shiftM = (k,d) => { let [y,m]=k.split('-').map(Number); m+=d; while(m<1){m+=12;y--} while(m>12){m-=12;y++} return `${y}-${pad(m)}`; };
  const daysIn = k => { const [y,m]=k.split('-').map(Number); return new Date(y,m,0).getDate(); };
  const monthsBetween = (a,b) => { const [y1,m1]=a.split('-').map(Number),[y2,m2]=b.split('-').map(Number); return (y2-y1)*12+(m2-m1)+1; };
  const dayLabel = iso => { const d=new Date(iso+'T12:00:00'); return d.toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'}); };
  const $ = id => document.getElementById(id);
  const el = (t,p={},...ch) => { const e=document.createElement(t); for(const [k,v] of Object.entries(p)){ if(v==null||v===false) continue; if(k==='class') e.className=v; else if(k==='text') e.textContent=v; else if(k==='style') e.style.cssText=v; else if(k.startsWith('on')) e.addEventListener(k.slice(2),v); else e.setAttribute(k, v===true?'':v); } e.append(...ch.flat().filter(x=>x!=null&&x!==false)); return e; };
  // pulsanti che salvano: reagiscono subito al tocco (stato "in corso"), ignorano i tocchi doppi e si riattivano a fine salvataggio
  const onSave = (id, fn) => { const btn=$(id); btn.addEventListener('click', async e=>{
    if(btn.dataset.busy) return; btn.dataset.busy='1'; btn.classList.add('busy'); btn.setAttribute('aria-busy','true');
    try{ await fn(e); } finally{ delete btn.dataset.busy; btn.classList.remove('busy'); btn.removeAttribute('aria-busy'); } }); };
  const NS='http://www.w3.org/2000/svg';
  const sv = (t,a={}) => { const e=document.createElementNS(NS,t); for(const [k,v] of Object.entries(a)) e.setAttribute(k,v); return e; };
  const sum = a => a.reduce((s,m)=>s+(m.importo||0),0);

  // ---------- state ----------
  const S = { month: mk(todayISO()), tab:'mese', metric:'libere', movs:[], ric:[], piano:null, saldi:null, basi:undefined, movReady:false, ricReady:false, canWrite:true, edit:null, editRic:null, tipo:'uscita' };
  let db=null;
  const status = (m,err) => { const s=$('status'); s.hidden=!m; s.textContent=m||''; s.classList.toggle('err',!!err); };
  const budgetRaw = id => S.piano&&S.piano.budget ? Number(S.piano.budget[id]||0) : 0;
  const nmBudget = () => Math.ceil(S.ric.filter(r=>r.categoria===NM && r.attiva!==false && Number(r.importo)>0).reduce((a,r)=>a+Number(r.importo)/Math.max(1,Number(r.ogniMesi)||1),0));
  const libereRest = () => Math.max(0, (Number((S.piano||{}).stipendio)||0) - CATS.filter(c=>c.id!=='libere').reduce((a,c)=>a+(c.id===NM?nmBudget():budgetRaw(c.id)),0));
  // spese libere "quello che resta": attivo se scelto, oppure se il valore salvato coincide già con il resto
  const libereAuto = () => { if(!S.piano) return false; if(S.piano.libereAuto!==undefined) return !!S.piano.libereAuto; return Math.abs(budgetRaw('libere')-libereRest())<1 || !S.piano.budget || S.piano.budget.libere===undefined; };
  const budget = id => id===NM ? nmBudget() : (id==='libere' && libereAuto()) ? libereRest() : budgetRaw(id);
  const live = () => S.movs.filter(m=>!m.escluso);
  const extraLibere = k => sum(live().filter(m=>m.mese===k && m.tipo==='entrata' && m.aBudget));
  const budgetFor = (id,k) => budget(id) + (id==='libere' ? extraLibere(k||S.month) : 0);

  // your own cost of an expense: what you paid minus the roommate's share
  const cost = m => m.tipo==='uscita' ? Math.max(0,(m.importo||0)-(Number(m.quota)||0)) : (m.importo||0);
  const sumCost = a => a.reduce((s,m)=>s+cost(m),0);
  function statsOf(k){
    const list = live().filter(m=>m.mese===k);
    const out=list.filter(m=>m.tipo==='uscita'), inn=list.filter(m=>m.tipo==='entrata');
    const byCat={}; out.forEach(m=>{ byCat[m.categoria]=(byCat[m.categoria]||0)+cost(m); });
    const byVoce={}; out.filter(m=>m.categoria==='libere').forEach(m=>{ const v=m.voce||'Altro'; byVoce[v]=(byVoce[v]||0)+cost(m); });
    const risp=rispIds().reduce((a,id)=>a+(byCat[id]||0),0);
    return {list,out,inn,byCat,byVoce,entrate:sum(inn.filter(m=>m.categoria!=='rimborso')),spese:sumCost(out)-risp,risp,libere:byCat.libere||0};
  }
  // roommate balance (all time)
  function roommate(){ const L=live(); const owed=L.filter(m=>m.tipo==='uscita'&&Number(m.quota)>0); const paid=L.filter(m=>m.tipo==='entrata'&&m.categoria==='rimborso');
    return { tot: r2(owed.reduce((s,m)=>s+Number(m.quota),0) - sum(paid)), owed, paid }; }
  const dataMonths = () => [...new Set(live().map(m=>m.mese))].sort();
  function avgOf(k, f){ const ms=dataMonths().filter(m=>m!==k); if(!ms.length) return null; return ms.reduce((s,m)=>s+f(statsOf(m)),0)/ms.length; }
  function deltaChip(v, avg, goodWhenLower=true){
    if(avg==null) return el('span',{class:'delta flat',text:'Nessuna media ancora'});
    if(avg===0) return el('span',{class:'delta flat',text: v>0?'Media 0 €':'In linea'});
    const d=(v-avg)/avg; if(Math.abs(d)<0.03) return el('span',{class:'delta flat',text:'In linea con la media'});
    const lower=d<0; const good = goodWhenLower?lower:!lower;
    return el('span',{class:'delta '+(good?'good':'bad'),text:`${lower?'▼':'▲'} ${pctF.format(Math.abs(d))} ${lower?'sotto':'sopra'} la media`});
  }

  // ---------- tabs & month ----------
  function setTab(t){ if(t==='impostazioni' && S.tab==='impostazioni' && S.set) { showSet(null); return; } S.tab=t; document.querySelectorAll('nav.dock [data-tab]').forEach(b=>b.setAttribute('aria-selected', b.dataset.tab===t)); dockSync(); document.querySelectorAll('[data-page]').forEach(p=>p.hidden = p.dataset.page!==t); try{ if(!/access_token|type=recovery|error_description/.test(location.hash)) history.replaceState(null,'','#'+t); }catch(e){} document.querySelector('.month').style.visibility = ['conti','impostazioni'].includes(t) ? 'hidden' : ''; S.movAll=false; window.scrollTo(0,0); requestAnimationFrame(()=>{ window.scrollTo(0,0); setTimeout(render,0); }); }
  document.querySelectorAll('nav.dock [data-tab]').forEach(b=>b.addEventListener('click',e=>{ if(DOCK.skipClick){ DOCK.skipClick=false; return; } setTab(b.dataset.tab); }));
  // ---- barra in basso stile Liquid Glass: pillola che scivola, lente che segue il dito e ingrandisce le icone ----
  const DOCK = { skipClick:false };
  function dockSync(){ const nav=document.querySelector('nav.dock'); if(!nav) return; const b=nav.querySelector('[aria-selected="true"]'), ind=nav.querySelector('.ind'); if(!b||!ind) return;
    ind.style.width=b.offsetWidth+'px'; ind.style.transform=`translateX(${b.offsetLeft}px)`; }
  (function(){ const nav=document.querySelector('nav.dock'); const btns=[...nav.querySelectorAll('[data-tab]')];
    nav.prepend(el('span',{class:'ind','aria-hidden':'true'})); nav.append(el('span',{class:'lens','aria-hidden':'true'}));
    const lens=nav.querySelector('.lens'); let active=false, moved=false, x0=0, pid=null;
    const geo=()=>{ const r=nav.getBoundingClientRect(); const w=btns[0].offsetWidth*1.5; return {r,w}; };
    const place=clientX=>{ const {r,w}=geo(); const x=Math.max(w/2-8, Math.min(r.width-w/2+8, clientX-r.left)); lens.style.width=w+'px'; nav.style.setProperty('--lx',(x-w/2)+'px');
      btns.forEach(b=>{ const c=b.offsetLeft+b.offsetWidth/2, d=Math.abs(c-x); const m=1+0.34*Math.max(0,1-d/(b.offsetWidth*0.95)); b.style.setProperty('--mag',m.toFixed(3)); }); return x; };
    const nearest=clientX=>{ const r=nav.getBoundingClientRect(), x=clientX-r.left; let best=btns[0], bd=1e9; btns.forEach(b=>{ const d=Math.abs(b.offsetLeft+b.offsetWidth/2-x); if(d<bd){bd=d;best=b;} }); return best; };
    nav.addEventListener('pointerdown',e=>{ if(e.button>0) return; active=true; moved=false; x0=e.clientX; pid=e.pointerId; try{ nav.setPointerCapture(pid); }catch(_){} });
    nav.addEventListener('pointermove',e=>{ if(!active || RM) return;
      if(!moved && Math.abs(e.clientX-x0)>8){ moved=true; nav.classList.add('drag'); }
      if(moved) place(e.clientX); });
    const end=e=>{ if(!active) return; active=false; try{ nav.releasePointerCapture(pid); }catch(_){}
      const b=nearest(e.clientX); btns.forEach(x=>x.style.removeProperty('--mag'));
      if(moved){ // la pillola compare direttamente sotto la lente, la lente sparisce: nessun doppione
        const ind=nav.querySelector('.ind'); ind.classList.add('jump'); }
      nav.classList.remove('drag');
      if(e.type==='pointerup'){ DOCK.skipClick=true; setTimeout(()=>{ DOCK.skipClick=false; },400); setTab(b.dataset.tab); }
      requestAnimationFrame(()=>requestAnimationFrame(()=>nav.querySelector('.ind').classList.remove('jump'))); };
    nav.addEventListener('pointerup',end); nav.addEventListener('pointercancel',end);
    addEventListener('resize',dockSync); requestAnimationFrame(dockSync);
  })();
  // cambio mese: frecce, scorrimento laterale (dito o trackpad) e tasti ← →
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const monthTab = () => !['conti','impostazioni'].includes(S.tab);
  const curPage = () => document.querySelector(`[data-page="${S.tab}"]`);
  function goMonth(d){
    S.month=shiftM(S.month,d); render();
    const pg=curPage(); if(!pg || RM) return;
    pg.style.transition='none'; pg.style.transform=`translateX(${d>0?28:-28}px)`; pg.style.opacity='0';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ pg.style.transition='transform .28s cubic-bezier(.2,.8,.2,1), opacity .2s'; pg.style.transform=''; pg.style.opacity=''; }));
  }
  $('prevM').addEventListener('click',()=>goMonth(-1));
  $('nextM').addEventListener('click',()=>goMonth(1));
  // zone che scorrono già in orizzontale da sole (saldi, tabelle, grafici, selettori): lì lo scorrimento resta loro
  const NOSWIPE = '.wallets,.tbox,.seg,.chart,input,select,textarea,.overlay,nav.dock,header.bar,.donut svg';
  (function(){ let x0=null, y0=0, lock=null, pg=null;
    const main=document.querySelector('main');
    main.addEventListener('touchstart',e=>{ if(!(monthTab() || (S.tab==='impostazioni' && S.set)) || e.touches.length!==1 || e.target.closest(NOSWIPE)) { x0=null; return; }
      const t=e.touches[0]; if(t.clientX<24 || t.clientX>innerWidth-24){ x0=null; return; } // bordi: lasciati al sistema
      x0=t.clientX; y0=t.clientY; lock=null; pg=curPage(); },{passive:true});
    main.addEventListener('touchmove',e=>{ if(x0==null) return; if(e._rowSwipe){ x0=null; lock=null; if(pg){ pg.style.transform=''; pg.style.opacity=''; } return; } const t=e.touches[0], dx=t.clientX-x0, dy=t.clientY-y0;
      if(lock==null && (Math.abs(dx)>10 || Math.abs(dy)>10)) lock = Math.abs(dx)>Math.abs(dy)*1.4 ? 'x' : 'y';
      if(lock==='x'){ e.preventDefault(); if(pg && !RM){ pg.style.transition='none'; pg.style.transform=`translateX(${dx*0.35}px)`; pg.style.opacity=String(1-Math.min(.35,Math.abs(dx)/600)); } }
    },{passive:false});
    const end=e=>{ if(x0==null) return; const t=(e.changedTouches||[])[0]; const dx=t?t.clientX-x0:0; const was=lock; x0=null; lock=null;
      if(was!=='x') return;
      if(!monthTab()){ if(pg){ pg.style.transform=''; pg.style.opacity=''; } if(dx>80) showSet(null); return; }
      if(Math.abs(dx)>60){ if(pg){ pg.style.transform=''; pg.style.opacity=''; } goMonth(dx<0?1:-1); }
      else if(pg){ pg.style.transition='transform .2s, opacity .2s'; pg.style.transform=''; pg.style.opacity=''; } };
    main.addEventListener('touchend',end); main.addEventListener('touchcancel',end);
    // trackpad del Mac: scorrimento laterale a due dita
    let acc=0, lastT=0, cool=0;
    window.addEventListener('wheel',e=>{ if(!monthTab() || e.target.closest(NOSWIPE) || document.querySelector('.overlay.show')) return;
      if(Math.abs(e.deltaX) <= Math.abs(e.deltaY)*1.2) return;
      e.preventDefault(); const now=Date.now(); if(now<cool) return; if(now-lastT>250) acc=0; lastT=now; acc+=e.deltaX;
      if(Math.abs(acc)>90){ goMonth(acc>0?1:-1); acc=0; cool=now+600; } },{passive:false});
    // tastiera: ← →
    document.addEventListener('keydown',e=>{ if(!monthTab() || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('.overlay.show') || e.target.closest('input,select,textarea,[contenteditable]')) return;
      if(e.key==='ArrowLeft'){ e.preventDefault(); goMonth(-1); } else if(e.key==='ArrowRight'){ e.preventDefault(); goMonth(1); } });
  })();
  document.querySelectorAll('#metricSeg button').forEach(b=>b.addEventListener('click',()=>{ S.metric=b.dataset.m; document.querySelectorAll('#metricSeg button').forEach(x=>x.setAttribute('aria-pressed', x===b)); renderConfronto(); }));

  // ---- suggerimenti la prima volta: si chiudono con "Ho capito" e non tornano (anche sugli altri dispositivi) ----
  const TIPS = {
    libere: ['Cosa sono le spese libere', 'È quanto puoi ancora spendere questo mese per tutto il resto: uscite, spesa, svago. Lo stipendio meno affitto, bollette, spese fisse e risparmi. Se diventa rosso, hai speso più del previsto.'],
    fisse: ['Come funzionano le spese fisse', 'Spuntane una quando la paghi: finisce tra i movimenti e il saldo del conto scende da solo. Toccane il nome per cambiare l\'importo solo per questo mese, o per saltarla.'],
    gesti: ['Scorciatoie', ()=> TOUCH ? 'Scorri una riga a sinistra per eliminarla. Scorri di lato sulla pagina per cambiare mese. Per spostare soldi tra i tuoi conti usa + e poi Trasferimento: non conta come spesa.' : 'Cambia mese con i tasti ← → o scorrendo di lato sul trackpad. Per spostare soldi tra i tuoi conti usa + e poi Trasferimento: non conta come spesa.'],
    allinea: ['I saldi ora si calcolano da soli', 'Partono dai saldi che avevi e si muovono con ogni movimento. Una volta al mese tocca Allinea con la banca e scrivi i saldi veri: se qualcosa non torna, registro la differenza e vedi quanto ti è sfuggito. Per il PAC la differenza è il rendimento.'],
    nm: ['Cosa vuol dire accantonare', 'Mettere da parte ogni mese una piccola quota: quando arriva la spesa, ad esempio il bollo a marzo, i soldi ci sono già e quel mese non va in rosso.'],
  };
  let TIPS_LOCAL={}; try{ TIPS_LOCAL=JSON.parse(localStorage.getItem('conti-tips')||'{}'); }catch(e){}
  const tipSeen = id => !!((ST.tips||{})[id] || TIPS_LOCAL[id]);
  async function tipDone(id){ TIPS_LOCAL[id]=1; try{ localStorage.setItem('conti-tips', JSON.stringify(TIPS_LOCAL)); }catch(e){} renderTips();
    if(db && S.canWrite){ try{ await saveStructure({...ST, tips:{...(ST.tips||{}), [id]:true}}); }catch(e){} } }
  function renderTips(){ document.querySelectorAll('[data-tip]').forEach(box=>{ const id=box.dataset.tip, tp=TIPS[id];
    const show = !!tp && S.ready && S.hasStruct && !tipSeen(id) && (id!=='nm' || S.ric.some(r=>r.categoria===NM)) && (id!=='fisse' || dueIn(S.month).length>0) && (id!=='libere' || !!S.piano) && (id!=='allinea' || !!S.basi);
    box.hidden=!show; if(!show || box.childElementCount) return;
    box.append(el('span',{class:'ti'}, ico('lightbulb',16)), el('div',{}, el('b',{text:tp[0]}), el('p',{text: typeof tp[1]==='function'?tp[1]():tp[1]})), el('button',{class:'ok2',type:'button',onclick:()=>tipDone(id)},'Ho capito')); }); }
  // ---- Impostazioni come su iPhone: lista di voci, ognuna apre la sua pagina ----
  S.set=null;
  const SETS = [
    [ {id:'piano', t:'Il tuo piano', ic:'coins', col:'var(--k-palestra)', v:()=>S.piano ? `${fmt0(S.piano.stipendio)} · ${CATS.length} categorie` : 'Da impostare'},
      {id:'nm', t:'Spese non mensili', ic:'calendar-clock', col:'var(--k-nutrizionista)', v:()=>{ const n=S.ric.filter(r=>r.categoria===NM && r.attiva!==false).length; return n ? `${n} ${n===1?'spesa':'spese'} · ${fmt0(nmBudget())} al mese` : 'Nessuna'; }},
      {id:'divise', t:'Spese divise', ic:'users', col:'var(--k-bollette)', v:()=>sharing() ? `Con ${shareName()}` : 'Disattivate'} ],
    [ {id:'profilo', t:'Profilo', ic:'smile', col:'var(--k-casa)', v:()=>ST.nome||'—'},
      {id:'account', t:'Account', ic:'shield-check', col:'var(--k-other)', v:()=>$('accEmail').textContent||''},
      {id:'dati', t:'Dati e backup', ic:'package', col:'var(--k-fondo)', v:()=>{ const n=daysAgo([lastBackup(),autoBackup()].sort().pop()); return n==null ? 'Backup mai fatto' : `Backup ${agoText(n)}`; }} ] ];
  function renderSetList(){ [['setG1',SETS[0]],['setG2',SETS[1]]].forEach(([gid,list])=>{ $(gid).replaceChildren(...list.map(x=>el('button',{class:'setrow',type:'button','data-open':x.id,onclick:()=>showSet(x.id)},
    el('span',{class:'ic',style:`background:${x.col};--on:${onOf(x.col)}`}, ico(x.ic,17)), el('span',{class:'nm',text:x.t}), el('span',{class:'val',text:x.v()})))); }); }
  function showSet(id){ S.set=id||null; $('setRoot').hidden=!!S.set; $('setBack').hidden=!S.set;
    document.querySelectorAll('[data-set]').forEach(c=>c.hidden = c.dataset.set!==S.set);
    if(!S.set) renderSetList(); window.scrollTo(0,0); }
  $('setBackBtn').addEventListener('click',()=>showSet(null));
  const goSet = id => { setTab('impostazioni'); showSet(id); };
  const emptyGo = (text, label, id) => el('div',{class:'empty'}, el('div',{text}), el('button',{class:'btn',type:'button',style:'margin-top:12px',onclick:()=>goSet(id)}, label));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape' && S.tab==='impostazioni' && S.set && !document.querySelector('.overlay.show')) showSet(null); });
  function render(){
    $('monthLabel').textContent = mLabel(S.month);
    refreshNM(); migrateNM(); migrateBasi();
    renderMese(); renderRecap(); renderConfronto(); renderRic(); renderAnn(); renderGoals(); renderStructureLists(); renderTips(); applySaldi(); if(S.tab==='impostazioni' && !S.set) renderSetList();
  }

  // ---------- MESE ----------
  function ring(pct, over){
    const g=$('ring'); g.replaceChildren();
    const R=40, C=2*Math.PI*R;
    g.append(sv('circle',{cx:48,cy:48,r:R,fill:'none','stroke-width':10,style:'stroke:var(--fill)'}));
    const p=Math.max(0,Math.min(1,pct||0));
    if(p>0) g.append(sv('circle',{cx:48,cy:48,r:R,fill:'none','stroke-width':10,'stroke-linecap':'round','stroke-dasharray':`${C*p} ${C}`,transform:'rotate(-90 48 48)',style:`stroke:${over?'var(--red)':'var(--k-libere)'}`}));
    const t=sv('text',{x:48,y:53,'text-anchor':'middle',style:'fill:var(--ink);font:600 15px var(--f)'}); t.textContent = pctF.format(pct||0); g.append(t);
  }
  function renderMese(){
    const st=statsOf(S.month), has=!!S.piano;
    const lb=budgetFor('libere'), left=lb-st.libere, ex=extraLibere(S.month);
    $('hLeft').textContent = has ? fmt(left) : '—';
    $('hero').classList.toggle('over', has && left<0);
    let sub = has ? (left<0 ? `Hai superato il budget di ${fmt(-left)}` : `Spesi ${fmt(st.libere)} su ${fmt0(lb)}`) + (ex>0?` (di cui ${fmt0(ex)} extra)`:'') : 'Imposta il piano in Impostazioni';
    if(has && S.month===mk(todayISO())){ const dl=daysIn(S.month)-new Date().getDate(); if(left>0 && dl>0) sub+=` · circa ${fmt0(left/(dl+1))} al giorno per ${dl+1} giorni`; }
    $('hSub').textContent = sub;
    ring(lb>0 ? st.libere/lb : 0, left<0);
    $('tIn').textContent=fmtS(st.entrate); const cashIn=sum(st.inn.filter(m=>m.metodo==='contanti')); $('tInS').textContent = (has ? `Previsto ${fmtS0(S.piano.stipendio)}` : '—') + (cashIn>0?` · ${fmtS0(cashIn)} in contanti`:'');
    $('tOut').textContent=fmt(st.spese); const sb=CATS.filter(c=>c.g==='spesa').reduce((s,c)=>s+budget(c.id),0); $('tOutS').textContent = has ? `Previste ${fmt0(sb)}` : '—';
    $('tSave').textContent=fmt(st.risp); $('tSaveS').textContent = has ? `Previsti ${fmt0(CATS.filter(c=>c.g==='risp').reduce((a,c)=>a+budget(c.id),0))}` : '—';
    renderStip(st); renderOwes(); renderFix(); renderBudget(st); renderMovs(st); renderBackup();
  }
  function renderStip(st){
    const c=$('stipCard'); const real=r2(sum(st.inn.filter(m=>m.categoria==='stipendio')));
    if(!S.piano || !real || Math.abs(real-Number(S.piano.stipendio||0))<5 || S.piano.ignoraStipendio===S.month){ c.hidden=true; return; }
    const prev=Number(S.piano.stipendio||0), d=real-prev; c.hidden=false;
    $('stipTitle').textContent=`Lo stipendio di ${mLabel(S.month).toLowerCase()} è ${fmtS(real)}`;
    $('stipText').textContent=`Nel piano hai ${fmtS0(prev)}: ${fmtS(Math.abs(d))} ${d>0?'in più':'in meno'}. Se resterà così anche nei prossimi mesi, aggiorna il piano. Ignoralo se dipende da voci una tantum, come tredicesima, conguagli o arretrati.`;
    $('stipUpd').textContent=`Aggiorna il piano a ${fmtS0(real)}`; $('stipUpd').dataset.v=String(Math.round(real));
  }
  onSave('stipUpd', async ()=>{ if(!db||!S.piano) return; try{ await db.doc('impostazioni/piano').set({...S.piano, stipendio:Number($('stipUpd').dataset.v)||S.piano.stipendio, ignoraStipendio:S.month}); }catch(e){ status('Non sono riuscito ad aggiornare il piano. Riprova.',true); } });
  onSave('stipIgn', async ()=>{ if(!db||!S.piano) return; try{ await db.doc('impostazioni/piano').set({...S.piano, ignoraStipendio:S.month}); }catch(e){ status('Non salvato. Riprova.',true); } });
  function renderOwes(){
    const r=roommate(), c=$('owesCard');
    $('coCard').hidden = !sharing() && !r.owed.length && !r.paid.length; $('coName').textContent = shareName();
    c.hidden = !(r.tot>0.009);
    if(!c.hidden){ $('owesTitle').textContent=`${shareName()} ti deve ${fmt(r.tot)}`; const n=r.owed.length; $('owesText').textContent=`Per ${n} ${n===1?'spesa divisa':'spese divise'}. Quando ti rimborsa, registralo qui.`; }
    $('coTot').textContent=fmt(Math.max(0,r.tot)); $('coSub').textContent = r.tot<-0.009 ? `Hai ricevuto ${fmt(-r.tot)} in più del dovuto` : r.tot>0.009 ? '' : 'Siete in pari';
    const hist=[...r.owed,...r.paid].sort((a,b)=>b.data.localeCompare(a.data)).slice(0,8);
    $('coList').replaceChildren(...(hist.length?hist.map(movRow):[el('div',{class:'empty',text:'Nessuna spesa divisa finora.'})]));
  }
  const openRefund=()=>{ const t=roommate().tot; openMov(null,{tipo:'entrata',categoria:'rimborso',importo:t>0?t:'',descrizione:`Rimborso da ${shareName().toLowerCase()}`}); };
  $('owesBtn').addEventListener('click',openRefund); $('coBtn').addEventListener('click',openRefund);
  // fixed expenses due in a month, and whether each is ticked
  const validRic = r => r.attiva!==false && Number(r.importo)>0 && /^\d{4}-\d{2}$/.test(r.daMese||'');
  const ovr = (r,k) => (r.override && r.override[k]) || {};
  const ricAmount = (r,k) => ovr(r,k).importo!=null ? Number(ovr(r,k).importo) : Number(r.importo);
  const ricSkipped = (r,k) => !!ovr(r,k).saltata;
  const dueIn = k => S.ric.filter(r=>validRic(r) && r.daMese<=k && (monthsBetween(r.daMese,k)-1)%Math.max(1,Number(r.ogniMesi)||1)===0).sort((a,b)=>(a.giorno-b.giorno)||a.nome.localeCompare(b.nome));
  const dueActive = k => dueIn(k).filter(r=>!ricSkipped(r,k));
  const fixId = (r,k) => `auto_${r.id}_${k}`;
  const fixMov = (r,k) => live().find(m=>m.id===fixId(r,k));
  const busy = new Set();
  function renderFix(){
    const box=$('fixList'), k=S.month;
    if(!S.ricReady){ return; }
    const due=dueIn(k);
    renderFixUp();
    if(!due.length){ box.replaceChildren(emptyGo('Nessuna spesa fissa in questo mese.','Aggiungi spese fisse','piano')); $('fixSub').textContent=''; $('fixBar').style.width='0%'; return; }
    let nDone=0, aDone=0, aTot=0, nAct=0;
    const isCur = k===mk(todayISO()), today=new Date().getDate();
    const rows=due.map(r=>{
      const skip=ricSkipped(r,k), m=fixMov(r,k), done=!!m, amount=done?m.importo:ricAmount(r,k), changed=!done && ovr(r,k).importo!=null;
      if(!skip){ nAct++; aTot+=amount; if(done){ nDone++; aDone+=amount; } }
      const late = !skip && !done && (k<mk(todayISO()) || (isCur && r.giorno<today && String(r.creato||'').slice(0,7)!==k));
      const b=el('button',{class:'chk','aria-pressed':done?'true':'false','aria-label':`${done?'Togli la spunta a':'Segna come pagata'} ${r.nome}`,disabled:skip||busy.has(r.id+k)||!S.canWrite||!db,onclick:()=>toggleFix(r,k,done)}); b.append(svgCheck());
      const subT = skip ? 'Saltata questo mese · tocca per ripristinare' : done ? `Pagata · ${catName(r.categoria)}` : late ? `Da pagare, scadeva il ${r.giorno}` : `Il ${r.giorno} del mese · ${catName(r.categoria)}${changed?' · importo cambiato':''}`;
      return el('div',{class:'frow'+(done?' done':'')+(skip?' skip':'')}, b,
        el('button',{class:'tb',onclick:()=>openFix(r,k),'aria-label':`Modifica ${r.nome}`}, el('div',{class:'t',text:r.nome}), el('div',{class:'s'+(late?' late':''),text:subT})),
        el('span',{class:'amt',text:fmt(amount)}));
    });
    box.replaceChildren(...rows);
    { const bd=$('dockBdg'), left=k===mk(todayISO())?nAct-nDone:0; bd.hidden=!(left>0); bd.textContent=left>9?'9+':String(left); }
    $('fixSub').textContent = nAct ? `${nDone} di ${nAct} pagate · ${fmt0(aDone)} su ${fmt0(aTot)}` : 'Tutte saltate questo mese';
    $('fixBar').style.width = (aTot>0?aDone/aTot*100:0)+'%';
  }
  // next due month of a fixed expense, from month k on
  function nextDue(r,k){ const every=Math.max(1,Number(r.ogniMesi)||1); if(r.daMese>=k) return r.daMese; const n=monthsBetween(r.daMese,k)-1; return shiftM(r.daMese, Math.ceil(n/every)*every); }
  function renderFixUp(){
    const box=$('fixUp'), items=[];
    for(let i=1;i<=3;i++){ const k=shiftM(S.month,i); dueIn(k).filter(r=>Number(r.ogniMesi)>1 && !ricSkipped(r,k)).forEach(r=>items.push({r,k})); }
    if(!items.length){ box.hidden=true; return; }
    box.hidden=false;
    box.replaceChildren('In arrivo: ', ...items.flatMap((x,i)=>[i?' · ':'', el('b',{text:`${x.r.nome} ${fmt0(ricAmount(x.r,x.k))}`}), ` a ${MESI[Number(x.k.slice(5))-1]}`]));
  }
  function svgCheck(){ const s=sv('svg',{width:14,height:14,viewBox:'0 0 14 14','aria-hidden':'true'}); s.append(sv('path',{d:'M2.5 7.5 L5.6 10.5 L11.5 3.8',fill:'none','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round',style:'stroke:currentColor'})); return s; }
  const fixBody = (r,k,importo) => ({data:`${k}-${pad(Math.min(Number(r.giorno)||1,daysIn(k)))}`, mese:k, importo:r2(importo), tipo:'uscita', categoria:r.categoria, descrizione:r.nome, voce:r.voce||'', conto:(r.conto!==undefined?r.conto:defaultAcc()), metodo:(((CONTI.find(a=>a.id===(r.conto!==undefined?r.conto:defaultAcc()))||{}).contanti)?'contanti':'conto'), auto:true, ricorrente:r.id, ...(rispIds().includes(r.categoria)?{contoDest:destOf(ALLCATS.find(c=>c.id===r.categoria))}:{}), creato:new Date().toISOString()});
  async function toggleFix(r,k,done){
    if(!db||!S.canWrite) return;
    const key=r.id+k; if(busy.has(key)) return; busy.add(key); renderFix();
    const ref=db.collection('movimenti').doc(fixId(r,k));
    try{ if(done){ const old=fixMov(r,k); await ref.delete(); await applyEffects(old,null); } else { const nb=fixBody(r,k,ricAmount(r,k)); await ref.set(nb); await applyEffects(null,nb); } }
    catch(e){ status('Non sono riuscito a salvare la spunta. Riprova.', true); setTimeout(()=>status(''),4000); }
    finally{ busy.delete(key); render(); }
  }
  function renderBudget(st){
    const box=$('budget');
    if(!S.piano){ box.replaceChildren(emptyGo('Nessun piano salvato.','Imposta il piano','piano')); return; }
    const out=[]; let g=null;
    const cats=[...CATS]; if(st.byCat.salute) cats.splice(2,0,{id:'salute',nome:LEGACY.salute,desc:'',g:'spesa'});
    for(const c of cats){
      if(c.g!==g){ g=c.g; out.push(el('div',{class:'cap',style:out.length?'margin-top:6px':'',text:g==='spesa'?'Spese':'Risparmio'})); }
      const b=budgetFor(c.id), s=st.byCat[c.id]||0, p=b>0?s/b:(s>0?1.01:0);
      const hasDue = S.ricReady && dueActive(S.month).some(r=>r.categoria===c.id);
      if(b<=0 && s<=0 && !hasDue) continue;
      if(c.id===NM){ out.push(nmBudgetRow(c,b,s)); continue; }
      const left=b-s, full = s>0 && Math.abs(left)<0.005;
      const cls = c.g==='risp' || full ? '' : p>1?'over':p>=.85?'warn':'';
      const val = el('div',{class:'val'}, el('span',{class:'left'}, el('b',{text:fmt(s)}), ` / ${fmt0(b)}`), c.g==='spesa' ? ' ' : null, c.g==='spesa' ? el('span',{class:'left',text: full ? '· completato' : left>=0?`· restano ${fmt(left)}`:`· oltre di ${fmt(-left)}`}) : null);
      const row = el('div',{class:'brow '+cls},
        el('div',{class:'n'}, el('i',{style:`background:${catColor(c.id)}`}), el('span',{text:c.nome})),
        val,
        el('div',{class:'track'}, el('div',{class:'fill',style:`width:${Math.min(100,p*100)}%;background:${cls==='over'?'var(--red)':catColor(c.id)}`})));
      if(c.variabile){
        const start=S.piano.inizio||S.month, n=Math.max(0,monthsBetween(start,S.month));
        const paid=sumCost(live().filter(m=>m.tipo==='uscita'&&m.categoria===c.id&&m.mese>=start&&m.mese<=S.month));
        if(n>1) row.append(el('div',{class:'note',text:`Da ${mLabel(start).toLowerCase()}: messi in conto ${fmt0(n*b)}, pagati ${fmt(paid)}`}));
      } else {
        const dues=S.ricReady?dueActive(S.month).filter(r=>r.categoria===c.id):[];
        const parts=[];
        if(dues.length){ const n=dues.filter(r=>fixMov(r,S.month)).length; parts.push(n===dues.length?`Spese fisse pagate (${n} di ${dues.length})`:`Spese fisse: ${n} di ${dues.length} spuntate`); }
        if(c.id==='libere'){ const ex=extraLibere(S.month); if(ex>0) parts.push(`Budget ${fmt0(budget('libere'))} + ${fmt0(ex)} da entrate extra`); const cash=sum(st.out.filter(m=>m.categoria==='libere'&&m.metodo==='contanti')); if(cash>0) parts.push(`${fmt(cash)} pagati in contanti`); }
        if(c.desc) parts.push(c.desc);
        if(parts.length) row.append(el('div',{class:'note',text:parts.join(' · ')}));
      }
      out.push(row);
    }
    box.replaceChildren(...(out.some(x=>x.classList&&x.classList.contains('brow')) ? out.filter((x,i,a)=>!(x.classList.contains('cap') && !(a[i+1]&&a[i+1].classList.contains('brow')))) : [emptyGo('Nessuna categoria ha ancora un budget.','Imposta il piano','piano')]));
  }
  // spese non mensili nel budget del mese: si accantona ogni mese, si paga solo nei mesi in cui arrivano (mai "oltre")
  function nmBudgetRow(c,b,s){
    const dues=S.ricReady?dueActive(S.month).filter(r=>r.categoria===NM):[];
    const val = el('div',{class:'val'}, s>0 ? el('span',{class:'left'}, el('b',{text:fmt(s)}), ' pagati') : dues.length ? el('span',{class:'left'}, el('b',{text:fmt(dues.reduce((a,r)=>a+ricAmount(r,S.month),0))}), ' da pagare') : el('span',{class:'left',text:'Niente da pagare'}));
    const parts=[`Metti da parte ${fmt0(b)} al mese`];
    if(dues.length){ const n=dues.filter(r=>fixMov(r,S.month)).length; parts.push(`Questo mese: ${dues.map(r=>r.nome).join(', ')}${n===dues.length?' (pagate)':` · ${n} di ${dues.length} spuntate`}`); }
    const next=S.ric.filter(r=>r.categoria===NM && validRic(r)).map(r=>({r,k:nextDue(r,shiftM(S.month,1))})).sort((a,z)=>a.k.localeCompare(z.k))[0];
    if(next) parts.push(`Prossima: ${next.r.nome} ${fmt0(ricAmount(next.r,next.k))} a ${MESI[Number(next.k.slice(5))-1]}`);
    const row=el('div',{class:'brow'},
      el('div',{class:'n'}, el('i',{style:`background:${catColor(c.id)}`}), el('span',{text:c.nome})), val,
      el('div',{class:'track'}, el('div',{class:'fill',style:`width:${b>0?Math.min(100,s/b*100):0}%;background:${catColor(c.id)}`})));
    if(parts.length) row.append(el('div',{class:'note',text:parts.join(' · ')}));
    return row;
  }
  function movRow(m){
    const isIn=m.tipo==='entrata';
    if(m.tipo==='trasferimento'){ const an=id=>(CONTI.find(a=>a.id===id)||{nome:'conto eliminato'}).nome;
      return el('button',{class:'row',onclick:()=>openMov(m),'aria-label':`Modifica ${m.descrizione}`},
        dotIco('arrow-left-right','var(--k-other)'),
        el('span',{style:'min-width:0'}, el('div',{class:'t',text:m.descrizione}), el('div',{class:'s'}, `Trasferimento · ${an(m.conto)} → ${an(m.contoA)}`, isFuture(m)?el('span',{class:'badge',text:'In arrivo'}):null)),
        el('span',{class:'amt tr',text:fmtS(m.importo)})); }
    const sub=[catName(m.categoria), m.voce, m.metodo==='contanti'?'Contanti':'', m.aBudget?'Nel budget spese libere':'', Number(m.quota)>0?`Divisa · ${shareName().toLowerCase()} ${fmt(Number(m.quota))}`:''].filter(Boolean).join(' · ');
    return el('button',{class:'row',onclick:()=>openMov(m),'aria-label':`Modifica ${m.descrizione}`},
      dotIco(movIcon(m), catColor(m.categoria,m.tipo)),
      el('span',{style:'min-width:0'}, el('div',{class:'t',text:m.descrizione}), el('div',{class:'s'}, sub, m.auto?el('span',{class:'badge',text:'Fissa'}):null, isFuture(m)?el('span',{class:'badge',text:'In arrivo'}):null)),
      el('span',{class:'amt'+(isIn?' in':''),text:(isIn?'+':'−')+(isIn?fmtS(m.importo):fmt(m.importo)).replace('-','')}));
  }
  const qCat=$('qCat');
  function buildQCat(){ const prev=qCat.value; qCat.replaceChildren(new Option('Tutte le categorie',''), ...CATS.map(c=>new Option(c.nome,c.id)), new Option('Entrate','entrate'), new Option('Trasferimenti','trasf'), new Option('Pagate in contanti','contanti'), ...(sharing()?[new Option('Spese divise','divise')]:[]));
    const og=document.createElement('optgroup'); og.label='Sottocategorie delle spese libere'; VOCI.forEach(v=>og.append(new Option(v,'v:'+v))); qCat.append(og); if([...qCat.options].some(o=>o.value===prev)) qCat.value=prev; }
  let qT=null;
  $('qText').addEventListener('input',()=>{ clearTimeout(qT); qT=setTimeout(()=>renderMovs(statsOf(S.month)),150); });
  qCat.addEventListener('change',()=>renderMovs(statsOf(S.month)));
  $('qAll').addEventListener('change',()=>renderMovs(statsOf(S.month)));
  $('movMore').addEventListener('click',()=>{ S.movAll=true; renderMovs(statsOf(S.month)); });
  function renderMovs(st){
    const box=$('movList');
    const q=$('qText').value.trim().toLowerCase(), fc=qCat.value, all=$('qAll').checked, filtering=!!(q||fc||all);
    let base = all ? live() : st.list;
    if(fc) base=base.filter(m=> fc==='entrate'?m.tipo==='entrata' : fc==='trasf'?m.tipo==='trasferimento' : fc==='contanti'?m.metodo==='contanti' : fc==='divise'?Number(m.quota)>0 : fc.startsWith('v:')?(m.categoria==='libere'&&(m.voce||'Altro')===fc.slice(2)) : (m.tipo==='uscita'&&m.categoria===fc));
    if(q) base=base.filter(m=>[m.descrizione,m.voce,catName(m.categoria),numIn(m.importo),fmt(m.importo)].join(' ').toLowerCase().includes(q));
    const full=[...base].sort((a,b)=>b.data.localeCompare(a.data)||String(b.creato||'').localeCompare(String(a.creato||'')));
    const list = (S.movAll||filtering) ? full : full.slice(0,5);
    $('movFilters').hidden = !S.movAll && !filtering; $('movMore').hidden = S.movAll || filtering || full.length<=5; $('movMore').textContent = `Vedi tutti (${full.length}) e cerca`;
    $('movCount').textContent = full.length ? `${full.length} ${full.length===1?'movimento':'movimenti'}` : '';
    const qt=$('qTot'); qt.hidden=!filtering;
    if(filtering){ const o=sumCost(list.filter(m=>m.tipo==='uscita')), i=sum(list.filter(m=>m.tipo==='entrata')); qt.textContent=`${all?'In tutti i mesi':'In '+mLabel(S.month).toLowerCase()}: uscite ${fmt(o)}${i?` · entrate ${fmt(i)}`:''}`; }
    if(!list.length){ box.replaceChildren(el('div',{class:'empty',text: !S.movReady ? 'Carico i movimenti…' : filtering ? 'Nessun movimento trovato.' : 'Nessun movimento in questo mese. Tocca + in alto per aggiungere il primo.'})); return; }
    const out=[]; let day=null;
    for(const m of list){ if(m.data!==day){ day=m.data; out.push(el('div',{class:'day',text: all ? new Date(day+'T12:00:00').toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long',year:'numeric'}) : dayLabel(day)})); } out.push(swipeRow(movRow(m), m)); }
    box.replaceChildren(...out);
  }

  // ---------- RECAP ----------
  function renderRecap(){
    const st=statsOf(S.month);
    const noAvg = !dataMonths().some(k=>k!==S.month); $('rCats').classList.toggle('noavg',noAvg); $('rVoci').classList.toggle('noavg',noAvg);
    renderDonut(st);
    $('rTitle').textContent = 'Recap di '+mLabel(S.month).toLowerCase();
    $('rIn').textContent=fmtS(st.entrate); $('rOut').textContent=fmt(st.spese); $('rSave').textContent=fmt(st.risp);
    $('rRate').textContent = st.entrate>0 ? pctF.format(st.risp/st.entrate) : '—';
    const avgLib=avgOf(S.month,s=>s.libere), avgSp=avgOf(S.month,s=>s.spese);
    const lead=$('rLead');
    if(!st.list.length){ lead.textContent='Nessun movimento registrato in questo mese.'; $('rDelta').replaceChildren(); }
    else {
      const inCorso = S.month===mk(todayISO()) ? ' Il mese è ancora in corso.' : '';
      const parts=[ 'Di spese libere hai speso ', el('b',{text:fmt(st.libere)}) ];
      if(avgLib!=null) parts.push(', contro una media di ', el('b',{text:fmt(avgLib)}), '. Le spese totali sono ', el('b',{text:fmt(st.spese)}), ' (media ', el('b',{text:fmt(avgSp)}), ').');
      else parts.push('. La media comparirà quando avrai registrato almeno un altro mese.');
      if(st.entrate>0) parts.push(` Hai messo da parte ${pctF.format(st.risp/st.entrate)} di quello che è entrato.`);
      parts.push(inCorso);
      lead.replaceChildren(...parts);
      $('rDelta').replaceChildren(deltaChip(st.libere, avgLib));
    }
    // categories
    const tb=$('rCats').tBodies[0];
    tb.replaceChildren(...CATS.map(c=>{
      const s=st.byCat[c.id]||0, a=avgOf(S.month,x=>x.byCat[c.id]||0);
      const d = a==null||a===0 ? null : (s-a)/a;
      const good = c.g==='risp' ? d>0 : d<0;
      return el('tr',{},
        el('td',{}, el('span',{class:'sw',style:`background:${catColor(c.id)}`}), c.nome),
        el('td',{class:'n',text:fmt(s)}), el('td',{class:'n',text:fmt0(budgetFor(c.id))}), el('td',{class:'n',text:a==null?'—':fmt(a)}),
        el('td',{class:'n '+(d==null||Math.abs(d)<0.03?'':good?'down':'up'),text: d==null?'—':Math.abs(d)<0.03?'In linea':`${d>0?'+':'−'}${pctF.format(Math.abs(d))}`}));
    }));
    // voci
    const vt=$('rVoci').tBodies[0];
    const used=VOCI.filter(v=>(st.byVoce[v]||0)>0 || (avgOf(S.month,x=>x.byVoce[v]||0)||0)>0);
    const extra=Object.keys(st.byVoce).filter(v=>!VOCI.includes(v));
    const rows=[...used,...extra].map(v=>({v, s:st.byVoce[v]||0, a:avgOf(S.month,x=>x.byVoce[v]||0)})).sort((x,y)=>y.s-x.s||(y.a||0)-(x.a||0));
    $('rVociSub').textContent = st.libere ? fmt(st.libere)+' in totale' : '';
    vt.replaceChildren(...(rows.length ? rows.map(r=>{ const d=r.a==null?null:r.s-r.a;
      return el('tr',{}, el('td',{text:r.v}), el('td',{class:'n',text:fmt(r.s)}), el('td',{class:'n',text:r.a==null?'—':fmt(r.a)}),
        el('td',{class:'n '+(d==null||Math.abs(d)<1?'':d>0?'up':'down'),text:d==null?'—':Math.abs(d)<1?'—':`${d>0?'+':'−'}${fmt(Math.abs(d))}`})); })
      : [el('tr',{}, el('td',{colspan:4,class:'empty',text:'Nessuna spesa libera in questo mese.'}))]));
    // top
    const top=st.out.filter(m=>m.categoria==='libere').sort((a,b)=>b.importo-a.importo).slice(0,5);
    $('rTop').replaceChildren(...(top.length?top.map(movRow):[el('div',{class:'empty',text:'Nessuna spesa libera in questo mese.'})]));
  }

  function renderDonut(st){
    const svg=$('donut'); svg.replaceChildren();
    const cats=[...CATS.filter(c=>c.g==='spesa'), {id:'salute',nome:LEGACY.salute}].map(c=>({...c, v:st.byCat[c.id]||0})).filter(c=>c.v>0).sort((a,b)=>b.v-a.v);
    const tot=cats.reduce((s,c)=>s+c.v,0); $('dTot').textContent = tot? fmt(tot)+' di spese' : '';
    const R=70, r0=50, cx=84, cy=84;
    if(!tot){ svg.append(sv('circle',{cx,cy,r:(R+r0)/2,fill:'none','stroke-width':R-r0,style:'stroke:var(--fill)'})); $('dLeg').replaceChildren(el('div',{class:'empty',text:'Nessuna spesa in questo mese.'})); return; }
    let a0=-Math.PI/2; const gap=cats.length>1?0.012:0;
    const pt=(a,rr)=>`${cx+rr*Math.cos(a)},${cy+rr*Math.sin(a)}`;
    cats.forEach(c=>{
      const frac=c.v/tot; if(frac>=0.9999){ svg.append(sv('circle',{cx,cy,r:(R+r0)/2,fill:'none','stroke-width':R-r0,style:`stroke:${catColor(c.id)}`})); return; }
      const a1=a0+frac*2*Math.PI; const s0=a0+gap, s1=Math.max(s0+0.001,a1-gap); const large=(s1-s0)>Math.PI?1:0;
      svg.append(sv('path',{d:`M${pt(s0,R)} A${R},${R} 0 ${large} 1 ${pt(s1,R)} L${pt(s1,r0)} A${r0},${r0} 0 ${large} 0 ${pt(s0,r0)} Z`,style:`fill:${catColor(c.id)}`}));
      a0=a1;
    });
    const t1=sv('text',{x:cx,y:cy-2,'text-anchor':'middle',style:'fill:var(--ink);font:700 17px var(--f)'}); t1.textContent=fmt0(tot);
    const t2=sv('text',{x:cx,y:cy+16,'text-anchor':'middle',style:'fill:var(--muted);font:500 11.5px var(--f)'}); t2.textContent='spese'; svg.append(t1,t2);
    $('dLeg').replaceChildren(...cats.map(c=>el('div',{class:'dl'}, el('i',{style:`background:${catColor(c.id)}`}), el('span',{text:c.nome}), el('b',{class:'num',text:fmt(c.v)}), el('span',{class:'p',text:pctF.format(c.v/tot)}))));
  }

  // ---------- CONFRONTO ----------
  const METRICS = { libere:{f:s=>s.libere, lower:true, n:'spese libere'}, spese:{f:s=>s.spese, lower:true, n:'spese totali'}, risp:{f:s=>s.risp, lower:false, n:'messi da parte'}, entrate:{f:s=>s.entrate, lower:false, n:'entrate'} };
  function rangeMonths(n){ const dm=dataMonths(); const first = dm.length ? (dm[0]<S.month?dm[0]:S.month) : S.month; let start=shiftM(S.month,-(n-1)); if(start<first) start=first; const out=[]; let k=start; while(k<=S.month){ out.push(k); k=shiftM(k,1); } return out; }
  const mf = v => S.metric==='entrate'?fmtS(v):fmt(v), mf0 = v => S.metric==='entrate'?fmtS0(v):fmt0(v);
  function renderConfronto(){
    const M=METRICS[S.metric]; const months=rangeMonths(12); const dm=new Set(dataMonths());
    const vals=months.map(k=>({k, v:M.f(statsOf(k)), has:dm.has(k)}));
    const withData=vals.filter(x=>x.has);
    const avg = withData.length ? withData.reduce((s,x)=>s+x.v,0)/withData.length : 0;
    const facts=$('cFacts');
    if(!withData.length){ facts.replaceChildren(el('span',{text:'Il confronto si riempie mese dopo mese, man mano che registri i movimenti.'})); }
    else {
      const hi=withData.reduce((a,b)=>b.v>a.v?b:a), lo=withData.reduce((a,b)=>b.v<a.v?b:a);
      facts.replaceChildren(el('span',{},'Media ',el('b',{text:mf(avg)})), el('span',{},'Più alto ',el('b',{text:`${mLabel(hi.k)} · ${mf0(hi.v)}`})), el('span',{},'Più basso ',el('b',{text:`${mLabel(lo.k)} · ${mf0(lo.v)}`})));
    }
    drawChart(vals, avg, M.lower);
    renderCTable(); renderCVoci();
  }
  function drawChart(vals, avg, lowerGood){
    const box=$('chart'); const tip=$('tip'); box.querySelectorAll('svg').forEach(s=>s.remove());
    const W=Math.max(300, box.clientWidth||600), H=240, padL=8, padR=8, padT=24, padB=40;
    const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`,width:'100%',role:'img','aria-label':'Grafico mensile'});
    const max=Math.max(avg, ...vals.map(v=>v.v), 1)*1.12;
    const y=v=>padT+(H-padT-padB)*(1-v/max);
    const n=vals.length, slot=(W-padL-padR)/n, bw=Math.min(44, slot*0.62);
    // grid
    [0.25,0.5,0.75,1].forEach(f=>{ svg.append(sv('line',{x1:padL,x2:W-padR,y1:y(max*f/1.12),y2:y(max*f/1.12),style:'stroke:var(--line)','stroke-width':1})); });
    svg.append(sv('line',{x1:padL,x2:W-padR,y1:y(0),y2:y(0),style:'stroke:var(--fill2)','stroke-width':1}));
    vals.forEach((d,i)=>{
      const cx=padL+slot*i+slot/2, h=Math.max(0,y(0)-y(d.v));
      const above=d.v>avg*1.0001; const bad = lowerGood?above:!above;
      const sel=d.k===S.month;
      const color = !d.has ? 'var(--fill2)' : bad ? 'var(--orange)' : 'var(--accent)';
      const r=Math.min(6,bw/2,h/2||0);
      if(d.has && h>0){
        const x0=cx-bw/2, y0=y(d.v);
        const p=`M${x0},${y(0)} L${x0},${y0+r} Q${x0},${y0} ${x0+r},${y0} L${x0+bw-r},${y0} Q${x0+bw},${y0} ${x0+bw},${y0+r} L${x0+bw},${y(0)} Z`;
        svg.append(sv('path',{d:p,style:`fill:${color};opacity:${sel?1:.55}`}));
      } else {
        svg.append(sv('rect',{x:cx-bw/2,y:y(0)-2,width:bw,height:2,rx:1,style:'fill:var(--fill2)'}));
      }
      if(sel && d.has){ const t=sv('text',{x:cx,y:y(d.v)-7,'text-anchor':'middle',style:'fill:var(--ink);font-weight:600'}); t.textContent=mf0(d.v); svg.append(t); }
      const lab=sv('text',{x:cx,y:H-22,'text-anchor':'middle',style:`fill:${sel?'var(--ink)':'var(--muted)'};font-weight:${sel?600:400}`}); lab.textContent=mShort(d.k); svg.append(lab);
      if(i===0||d.k.endsWith('-01')){ const yl=sv('text',{x:cx,y:H-7,'text-anchor':'middle',style:'fill:var(--muted);font-size:11px'}); yl.textContent=d.k.slice(0,4); svg.append(yl); }
      const hit=sv('rect',{x:padL+slot*i,y:padT-10,width:slot,height:H-padT-padB+10,style:'fill:transparent;cursor:pointer'});
      hit.addEventListener('mouseenter',()=>{ tip.replaceChildren(el('span',{style:'color:var(--muted)',text:mLabel(d.k)}), el('b',{text: d.has?mf(d.v):'Nessun dato'})); tip.style.left=Math.min(Math.max(cx/W*box.clientWidth,70),box.clientWidth-70)+'px'; tip.style.top=(d.has?y(d.v):y(0))/H*box.clientHeight+'px'; tip.style.opacity=1; });
      hit.addEventListener('mouseleave',()=>{ tip.style.opacity=0; });
      hit.addEventListener('click',()=>{ S.month=d.k; render(); });
      svg.append(hit);
    });
    if(avg>0){
      svg.append(sv('line',{x1:padL,x2:W-padR,y1:y(avg),y2:y(avg),style:'stroke:var(--muted)','stroke-width':1.5,'stroke-dasharray':'5 5'}));
      const t=sv('text',{x:W-padR,y:y(avg)-6,'text-anchor':'end',style:'fill:var(--muted);font-weight:600'}); t.textContent='Media '+mf0(avg); svg.append(t);
    }
    box.prepend(svg);
  }
  function renderCTable(){
    const months=rangeMonths(6), t=$('cTable');
    const head=el('tr',{}, el('th',{text:'Categoria'}), ...months.map(k=>el('th',{class:'n'+(k===S.month?' sel':''),text:`${mShort(k)} '${k.slice(2,4)}`})), el('th',{class:'n',text:'Media'}));
    const dm=new Set(dataMonths());
    const rows=[...CATS.map(c=>({n:c.nome,col:catColor(c.id),f:s=>s.byCat[c.id]||0,lower:c.g!=='risp'})), {n:'Totale spese',col:'var(--ink)',f:s=>s.spese,lower:true,bold:true}];
    const body=rows.map(r=>{
      const vs=months.map(k=>({k,v:r.f(statsOf(k)),has:dm.has(k)}));
      const all=dataMonths(); const a = all.length ? all.reduce((s,k)=>s+r.f(statsOf(k)),0)/all.length : null;
      return el('tr',{style:r.bold?'font-weight:600':''},
        el('td',{}, el('span',{class:'sw',style:`background:${r.col}`}), r.n),
        ...vs.map(x=>{ let cls='n'+(x.k===S.month?' sel':''); if(x.has && a && a>0){ const d=(x.v-a)/a; if(Math.abs(d)>=0.10) cls+= ((d>0)===r.lower)?' up':' down'; } return el('td',{class:cls,text:x.has?fmt0(x.v):'—'}); }),
        el('td',{class:'n',text:a==null?'—':fmt0(a)}));
    });
    t.replaceChildren(el('thead',{},head), el('tbody',{},...body));
  }
  function renderCVoci(){
    const box=$('cVoci'); const st=statsOf(S.month); $('cSelName').textContent=mLabel(S.month);
    const rows=VOCI.map(v=>({v, s:st.byVoce[v]||0, a:avgOf(S.month,x=>x.byVoce[v]||0)||0})).filter(r=>r.s>0||r.a>0).sort((x,y)=>Math.max(y.s,y.a)-Math.max(x.s,x.a));
    if(!rows.length){ box.style.display='block'; box.replaceChildren(el('div',{class:'empty',text:'Le sottocategorie delle spese libere compariranno qui con i primi movimenti.'})); return; }
    box.style.display='';
    const max=Math.max(...rows.map(r=>Math.max(r.s,r.a)),1);
    box.replaceChildren(...rows.flatMap(r=>{ const d=r.s-r.a;
      return [ el('span',{class:'nm',text:r.v}),
        el('div',{class:'bars'}, el('i',{style:`width:${r.s/max*100}%;background:var(--k-libere)`}), el('i',{class:'m',style:`width:${r.a/max*100}%`})),
        el('span',{class:'num',style:`font-weight:600;color:${Math.abs(d)<1?'var(--muted)':d>0?'var(--orange)':'var(--green)'}`,text:Math.abs(d)<1?fmt0(r.s):`${fmt0(r.s)} (${d>0?'+':'−'}${fmt0(Math.abs(d))})`}) ]; }));
  }

  // ---------- CONTI ----------
  function buildAccs(){ $('accs').replaceChildren(...(CONTI.length ? CONTI.map(c=>el('div',{class:'acc'}, el('div',{class:'head2'}, el('div',{class:'w',text:c.w||' '}), el('button',{class:'ed',onclick:()=>openAcc(c),text:'Modifica'})), el('div',{style:'font-weight:600',text:c.nome}),
    el('div',{class:'bal num',id:'acc_'+c.id,text:'—'}), el('div',{class:'sub',id:'ai_'+c.id}),
    c.goal ? el('div',{class:'prog'}, el('i',{id:'gb_'+c.id,style:`background:${c.col}`})) : null, c.goal ? el('div',{class:'sub',id:'gt_'+c.id}) : null)) : [el('div',{class:'empty',text:'Nessun conto. Aggiungi il tuo conto corrente, i risparmi o i contanti.'})])); }
  const numIn = v => { if(v==null||v==='') return ''; const n=Number(v); if(isNaN(n)) return String(v); return Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.',','); };
  const accVals = () => balances();
  const dLong = iso => new Date(iso.length>10?iso:iso+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
  const signed = v => (v>0?'+':v<0?'−':'')+fmtS(Math.abs(v));
  function accTotals(){
    const v=accVals(); $('accTot').textContent=fmtS(Object.values(v).reduce((s,x)=>s+x,0));
    CONTI.filter(c=>c.goal).forEach(c=>{ const goal=Number(c.obiettivo)||0; const p=goal>0?Math.min(1,v[c.id]/goal):0;
      $('gb_'+c.id).style.width=(p*100)+'%'; $('gt_'+c.id).textContent = goal>0 ? (v[c.id]>=goal?`Obiettivo di ${fmtS0(goal)} raggiunto`:`${pctF.format(p)} di ${fmtS0(goal)} · mancano ${fmtS0(goal-v[c.id])}`) : 'Nessun obiettivo'; });
  }
  function applySaldi(){ renderWallets(); const b=balances(), fe=S.basi?futureEffects():{};
    CONTI.forEach(c=>{ const i=$('acc_'+c.id); if(i) i.textContent=fmtS(b[c.id]||0);
      const x=$('ai_'+c.id); if(!x) return; const inv=invInfo(c,b[c.id]), last=rettOf(c.id)[0];
      const fut=(fe[c.id]||0), futT = Math.abs(fut)>=0.005 ? `In arrivo ${signed(r2(fut))}` : '';
      x.textContent = [inv ? `Versati ${fmtS0(inv.vers)} · rendimento ${signed(inv.rend)}${inv.pct!=null && inv.vers>0?` (${inv.rend>=0?'+':'−'}${pctF.format(Math.abs(inv.pct))})`:''}` : last ? `Ultima differenza ${signed(last.importo)} il ${new Date(last.data+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'short'})}` : '', futT].filter(Boolean).join(' · '); x.hidden=!x.textContent; });
    const al = S.basi ? S.basi.allineato : (S.saldi||{}).aggiornato;
    $('accUpd').textContent = S.basi ? (al ? 'Allineati con la banca il '+dLong(al) : 'Calcolati dai movimenti') : (al ? 'Aggiornati il '+dLong(al) : 'Inserisci i saldi attuali'); accTotals(); renderPat(); }


  // export
  async function save(filename, data){ const m=$('expMsg');
    try{
      const type = filename.endsWith('.csv') ? 'text/csv;charset=utf-8' : 'application/json';
      const blob = new Blob([data],{type});
      let file=null; try{ file=new File([blob],filename,{type}); }catch(e){}
      const ios=/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
      if(ios && file && navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file]}); say(m,'File pronto.',true); return true; }
      const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=filename; document.body.append(a); a.click();
      setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500); say(m,'File scaricato.',true); return true;
    }catch(e){ say(m, e && e.name==='AbortError' ? 'Annullato.' : 'Non sono riuscito a creare il file.', false); }
  }
  const csvCell = v => { const s=String(v??''); return /[;"\n]/.test(s) ? '"'+s.replace(/"/g,'""')+'"' : s; };
  $('expCsv').addEventListener('click',()=>{ const rows=live().slice().sort((a,b)=>a.data.localeCompare(b.data));
    const lines=['Data;Tipo;Categoria;Sottocategoria;Descrizione;Importo;Pagamento;Fissa;Parte divisa', ...rows.map(m=>[m.data, m.tipo==='entrata'?'Entrata':m.tipo==='trasferimento'?'Trasferimento':'Uscita', catName(m.categoria), m.voce||'', m.descrizione, (m.tipo==='entrata'?1:m.tipo==='trasferimento'?0:-1)*m.importo, m.metodo==='contanti'?'Contanti':'Carta o conto', m.auto?'sì':'', Number(m.quota)>0?String(m.quota).replace('.',','):''].map((v,i)=>i===5?String(v).replace('.',','):csvCell(v)).join(';'))];
    save(`movimenti-${todayISO()}.csv`, '﻿'+lines.join('\n')); });
  // ---- promemoria backup: l'ultimo fatto a mano (da qualsiasi dispositivo) o quello automatico settimanale ----
  const lsGet = k => { try{ return localStorage.getItem(k)||''; }catch(e){ return ''; } }, lsSet = (k,v) => { try{ localStorage.setItem(k,v); }catch(e){} };
  const lastBackup = () => [lsGet('conti-backup'), ST.ultimoBackup||''].sort().pop();
  const autoBackup = () => (S.bkAuto && S.bkAuto.ultimo) || '';
  const daysAgo = iso => iso ? Math.floor((Date.now()-Date.parse(iso))/864e5) : null;
  const agoText = n => n==null ? 'mai' : n<1 ? 'oggi' : n===1 ? 'ieri' : `${n} giorni fa`;
  async function markBackup(){ const now=new Date().toISOString(); lsSet('conti-backup', now); if(db && S.canWrite && S.hasStruct){ try{ await saveStructure({...ST, ultimoBackup:now}); }catch(e){} } renderBackup(); }
  function renderBackup(){
    const man=daysAgo(lastBackup()), aut=daysAgo(autoBackup());
    $('bkInfo').textContent = `Ultimo backup fatto da te: ${agoText(man)}.` + (aut!=null ? ` Backup automatico: ${agoText(aut)}.` : '');
    const due = S.ready && S.movs.length>=10 && (man==null || man>30) && (aut==null || aut>10) && !(Date.parse(lsGet('conti-backup-snooze')||0) > Date.now());
    $('bkCard').hidden=!due; if(due) $('bkText').textContent = man==null ? 'Non hai ancora salvato una copia dei tuoi dati. Ci vuole un tocco: il file finisce dove vuoi, ad esempio in iCloud Drive.' : `L'ultimo è di ${man} giorni fa. Salvane uno nuovo in File o iCloud Drive.`;
  }
  $('bkNow').addEventListener('click',()=>$('expJson').click());
  $('bkLater').addEventListener('click',()=>{ lsSet('conti-backup-snooze', new Date(Date.now()+7*864e5).toISOString()); renderBackup(); });
  $('expJson').addEventListener('click',async ()=>{ if(await save(`backup-conti-${todayISO()}.json`, JSON.stringify({esportato:new Date().toISOString(), struttura:ST, piano:S.piano, saldi:S.saldi, basi:S.basi, obiettivi:S.goals, speseAutomatiche:S.ric, movimenti:S.movs}, null, 2))) markBackup(); });

  // ---------- IMPOSTAZIONI ----------
  // ---------- il tuo piano ----------
  const monthlyFix = id => S.ric.filter(r=>r.categoria===id && r.attiva!==false && Number(r.importo)>0).reduce((a,r)=>a+Number(r.importo)/Math.max(1,Number(r.ogniMesi)||1),0);
  function buildPlan(){}
  function applyPlan(){ const p=S.piano||{}; const i=$('pl_stipendio'); if(i && document.activeElement!==i) i.value=numIn(p.stipendio); renderPlan(); }
  function planCheck(){}
  onSave('planSave', async ()=>{ const m=$('planMsg'); if(!guard(m)) return;
    const piano={...(S.piano||{}), stipendio:parseAmt($('pl_stipendio').value)||0, budget:{...((S.piano&&S.piano.budget)||{})}, inizio:(S.piano&&S.piano.inizio)||S.month, libereAuto: S.piano ? libereAuto() : true};
    $('planSave').disabled=true; try{ await db.doc('impostazioni/piano').set(piano); say(m, libereAuto() ? `Salvato. Per le spese libere ti restano ${fmt0(libereRest())} al mese.` : 'Stipendio salvato.', true); }catch(e){ say(m,'Non salvato. Riprova.',false); } finally{ $('planSave').disabled=false; } });
  function fixChip(r){ const e=Math.max(1,Number(r.ogniMesi)||1); const per = e===1?'':e===12?'/anno':`/${e} mesi`; return el('span',{class:r.attiva===false?'off':'',text:`${r.nome} ${fmt0(r.importo)}${per}`}); }
  function renderPlan(){
    const box=$('planList'); if(!box) return;
    const sal=Number((S.piano||{}).stipendio)||0, tot=CATS.reduce((a,c)=>a+budget(c.id),0), scale=Math.max(sal,tot,1);
    $('planBar').replaceChildren(...CATS.filter(c=>budget(c.id)>0).map(c=>el('i',{style:`width:${budget(c.id)/scale*100}%;background:${colVar(c.colore)}`,title:c.nome})));
    const row = c => {
      if(c.id===NM){ const n=S.ric.filter(r=>r.categoria===NM && r.attiva!==false).length;
        return el('button',{class:'pv',onclick:()=>showSet('nm')},
          el('div',{class:'top'}, dotIco('calendar-clock', colVar(c.colore)),
            el('span',{style:'min-width:0'}, el('div',{class:'nm',text:c.nome}), el('div',{class:'ds',text:`${n} ${n===1?'spesa':'spese'} da accantonare · tocca per gestirle`})),
            el('span',{class:'bud'}, el('b',{class:'num',text:fmt0(budget(NM))}), el('span',{text:'al mese'})))); }
      const b=budget(c.id), fx=S.ric.filter(r=>r.categoria===c.id).sort((a,z)=>(a.attiva===false)-(z.attiva===false)||a.giorno-z.giorno), mf=monthlyFix(c.id);
      const desc = c.id==='libere' ? (libereAuto() ? `Quello che resta dello stipendio · ${VOCI.length} sottocategorie` : `Spese variabili · ${VOCI.length} sottocategorie`) : [c.g==='risp'?'Risparmio':'', c.desc].filter(Boolean).join(' · ') || (c.g==='risp'?'Risparmio':'Spesa');
      const cov = b>0 ? Math.min(1,mf/b) : 0;
      return el('button',{class:'pv'+(c.archiviata?' arch':''),onclick:()=>openCat(c)},
        el('div',{class:'top'}, dotIco(catIcon(c), colVar(c.colore)),
          el('span',{style:'min-width:0'}, el('div',{class:'nm',text:c.nome}), el('div',{class:'ds',text:c.archiviata?'Archiviata':desc})),
          el('span',{class:'bud'}, el('b',{class:'num',text:fmt0(b)}), el('span',{text:'al mese'}))),
        (mf>0 && b>0) ? el('div',{class:'cov',title:'Parte del budget coperta dalle spese fisse'}, el('i',{style:`width:${cov*100}%;background:${colVar(c.colore)}`})) : null,
        c.id==='libere' && !fx.length ? null : el('div',{class:'fx'}, ...(fx.length ? fx.map(fixChip) : [el('span',{class:'none',text:'Nessuna spesa fissa'})]), (mf>0 && b>0) ? el('span',{class:'none',text: b>=mf ? `fisse ${fmt0(mf)} · margine ${fmt0(b-mf)}` : `fisse ${fmt0(mf)}`}) : null)
      );
    };
    const grp = (title, list) => list.length ? [el('div',{class:'cap',style:'margin-top:6px',text:title}), el('div',{class:'pgroup'}, ...list.map(row))] : [];
    box.replaceChildren(...grp('Spese', CATS.filter(c=>c.g!=='risp' && (c.id!==NM || budget(NM)>0))), ...grp('Risparmi', CATS.filter(c=>c.g==='risp')), ...grp('Archiviate', ALLCATS.filter(c=>c.archiviata)));
  }

  function renderRic(){ renderPlan(); }

  // ---------- i tuoi soldi (riepilogo saldi in Mese) ----------

  function miniRing(pct, color){
    const s=sv('svg',{width:64,height:64,viewBox:'0 0 64 64','aria-hidden':'true'}), R=26, C=2*Math.PI*R, p=Math.max(0,Math.min(1,pct||0));
    s.append(sv('circle',{cx:32,cy:32,r:R,fill:'none','stroke-width':8,style:'stroke:var(--fill2)'}));
    if(p>0) s.append(sv('circle',{cx:32,cy:32,r:R,fill:'none','stroke-width':8,'stroke-linecap':'round','stroke-dasharray':`${Math.max(0.01,C*p-(p<1?2:0))} ${C}`,transform:'rotate(-90 32 32)',style:`stroke:${color}`}));
    const t=sv('text',{x:32,y:36.5,'text-anchor':'middle',style:'fill:var(--ink);font:600 12.5px var(--f)'}); t.textContent=pctF.format(p); s.append(t);
    return s;
  }
  function renderWallets(){
    const box=$('wallets'), b=balances(), al=S.basi ? S.basi.allineato : (S.saldi||{}).aggiornato;
    if(!CONTI.length){ $('wTot').textContent='—'; $('wUpd').textContent=''; box.replaceChildren(el('div',{class:'empty',text:'Crea i tuoi conti nella sezione Conti.'})); return; }
    const vals=CONTI.map(c=>({c, v:b[c.id]||0})); const tot=vals.reduce((a,x)=>a+x.v,0);
    $('wTot').textContent=fmtS(tot);
    const days = al ? Math.floor((Date.now()-Date.parse(al))/864e5) : null;
    const fut=S.basi ? r2(Object.values(futureEffects()).reduce((a,x)=>a+x,0)) : 0, nf=S.basi ? S.movs.filter(m=>isFuture(m) && Object.keys(effects(m)).length).length : 0;
    $('wUpd').textContent = (nf && Math.abs(fut)>=0.005 ? `In arrivo ${signed(fut)} (${nf} ${nf===1?'movimento':'movimenti'} con data futura) · ` : '') + 'Calcolati dai movimenti · ' + (al ? `allineati con la banca ${days<1?'oggi':days===1?'ieri':`${days} giorni fa`}` : 'non ancora allineati con la banca') + (days==null||days>31 ? ' · in Conti tocca Allinea con la banca' : '');
    box.replaceChildren(...vals.map(({c,v})=>{
      const goal = Number(c.obiettivo)||0;
      const pct = goal>0 ? v/goal : (tot>0 ? v/tot : 0);
      const cap = goal>0 ? (v>=goal ? 'Obiettivo raggiunto' : `dell'obiettivo di ${fmtS0(goal)}`) : 'del totale';
      return el('button',{class:'wal',onclick:()=>openAcc(c),'aria-label':`${c.nome}. Modifica il conto`},
        el('span',{class:'wt',text:c.nome}), miniRing(pct, c.col||'var(--accent)'),
        el('span',{class:'wa num',text:fmtS(v)}), el('span',{class:'wc',text:cap}));
    }));
  }
  $('wGo').addEventListener('click',()=>setTab('conti'));
  // ---- patrimonio mese per mese: saldi a fine mese (liquidità + investimenti), dagli stessi calcoli dei saldi ----
  const PAT_COL = {liq:'var(--k-casa)', inv:'var(--k-pac)'};
  function patSeries(){
    if(!S.basi || !CONTI.length) return [];
    const cur=mk(todayISO()), starts=[S.basi.dal ? mk(S.basi.dal) : cur, ...S.movs.map(m=>m.mese).filter(Boolean)].sort();
    let k=starts[0] < shiftM(cur,-11) ? shiftM(cur,-11) : starts[0]; const out=[];
    while(k<=cur){ const end = k===cur ? null : `${k}-${pad(daysIn(k))}`, b=balances(end); let liq=0, inv=0;
      CONTI.forEach(c=>{ if(c.inv) inv+=b[c.id]||0; else liq+=b[c.id]||0; }); out.push({k, liq:r2(liq), inv:r2(inv), tot:r2(liq+inv)}); k=shiftM(k,1); }
    return out;
  }
  function renderPat(){
    const card=$('patCard'); if(!card) return; const data=patSeries(); card.hidden=!data.length; if(!data.length) return;
    const last=data[data.length-1], hasInv=CONTI.some(c=>c.inv);
    $('patSub').textContent = data.length>1 ? `Ultimi ${data.length} mesi, a fine mese` : 'Si riempie mese dopo mese';
    const facts=[el('span',{},'Oggi ',el('b',{text:fmtS0(last.tot)}))];
    const jan=data.find(d=>d.k===`${last.k.slice(0,4)}-01`), first=data[0];
    const cmp=(lab,d)=>{ if(!d || d===last) return; const v=last.tot-d.tot; facts.push(el('span',{},lab+' ',el('b',{text:(v>=0?'+':'−')+fmtS0(Math.abs(v))}))); };
    const prevYearEnd = jan ? data[data.indexOf(jan)-1] : null; if(prevYearEnd || data.length>2) cmp(prevYearEnd?'Da inizio anno':`Da ${mLabel(first.k).toLowerCase()}`, prevYearEnd||first);
    if(data.length>1) cmp('Rispetto al mese scorso', data[data.length-2]);
    $('patFacts').replaceChildren(...facts);
    $('patLeg').replaceChildren(el('span',{}, el('i',{style:`background:${PAT_COL.liq}`}), 'Liquidità'), ...(hasInv?[el('span',{}, el('i',{style:`background:${PAT_COL.inv}`}), 'Investimenti')]:[]));
    const box=$('patChart'), tip=$('patTip'); box.querySelectorAll('svg').forEach(x=>x.remove());
    const W=Math.max(300, box.clientWidth||600), H=200, padL=4, padR=4, padT=26, padB=34;
    const svg=sv('svg',{viewBox:`0 0 ${W} ${H}`,width:'100%',role:'img','aria-label':`Patrimonio a fine mese: oggi ${PRIV?'nascosto':fmt0(last.tot)}`});
    const max=Math.max(1, ...data.map(d=>Math.max(0,d.liq)+Math.max(0,d.inv)))*1.1, y=v=>padT+(H-padT-padB)*(1-v/max), base=y(0);
    [0.5,1].forEach(f=>svg.append(sv('line',{x1:padL,x2:W-padR,y1:y(max*f/1.1),y2:y(max*f/1.1),style:'stroke:var(--line)','stroke-width':1})));
    svg.append(sv('line',{x1:padL,x2:W-padR,y1:base,y2:base,style:'stroke:var(--fill2)','stroke-width':1}));
    const n=data.length, slot=(W-padL-padR)/n, bw=Math.min(36, slot*0.6);
    const topRound=(x,yt,w,h,r)=>{ r=Math.min(r,w/2,h); return `M${x},${yt+h} L${x},${yt+r} Q${x},${yt} ${x+r},${yt} L${x+w-r},${yt} Q${x+w},${yt} ${x+w},${yt+r} L${x+w},${yt+h} Z`; };
    data.forEach((d,i)=>{ const cx=padL+slot*i+slot/2, x0=cx-bw/2, sel=i===n-1, op=sel?1:.6;
      const lh=base-y(Math.max(0,d.liq)), ih=base-y(Math.max(0,d.inv)), gap = lh>0&&ih>0 ? 2 : 0;
      if(ih>0 && lh>0){ svg.append(sv('rect',{x:x0,y:base-lh,width:bw,height:lh,style:`fill:${PAT_COL.liq};opacity:${op}`})); svg.append(sv('path',{d:topRound(x0,base-lh-gap-ih,bw,ih,4),style:`fill:${PAT_COL.inv};opacity:${op}`})); }
      else if(lh>0) svg.append(sv('path',{d:topRound(x0,base-lh,bw,lh,4),style:`fill:${PAT_COL.liq};opacity:${op}`}));
      else if(ih>0) svg.append(sv('path',{d:topRound(x0,base-ih,bw,ih,4),style:`fill:${PAT_COL.inv};opacity:${op}`}));
      if(sel){ const t=sv('text',{x:Math.min(W-padR-4,Math.max(padL+4,cx)),y:base-lh-ih-gap-7,'text-anchor':cx>W-40?'end':'middle',style:'fill:var(--ink);font-weight:600'}); t.textContent=fmtS0(d.tot); svg.append(t); }
      const lab=sv('text',{x:cx,y:H-16,'text-anchor':'middle',style:`fill:${sel?'var(--ink)':'var(--muted)'};font-weight:${sel?600:400}`}); lab.textContent=mShort(d.k); svg.append(lab);
      if(i===0||d.k.endsWith('-01')){ const yl=sv('text',{x:cx,y:H-3,'text-anchor':'middle',style:'fill:var(--muted);font-size:11px'}); yl.textContent=d.k.slice(0,4); svg.append(yl); }
      const show=()=>{ tip.replaceChildren(el('span',{style:'color:var(--muted)',text:d.k===mk(todayISO())?'Oggi':`Fine ${mLabel(d.k).toLowerCase()}`}), el('b',{text:fmtS(d.tot)}), ...(hasInv?[el('span',{text:`Liquidità ${fmtS0(d.liq)} · Investimenti ${fmtS0(d.inv)}`})]:[]));
        tip.style.left=Math.min(Math.max(cx/W*box.clientWidth,90),box.clientWidth-90)+'px'; tip.style.top=(y(Math.max(0,d.liq)+Math.max(0,d.inv)))/H*box.clientHeight+'px'; tip.style.opacity=1; };
      const hit=sv('rect',{x:padL+slot*i,y:padT-10,width:slot,height:H-padT-padB+10,style:'fill:transparent;cursor:pointer'});
      hit.addEventListener('mouseenter',show); hit.addEventListener('click',show); hit.addEventListener('mouseleave',()=>{ tip.style.opacity=0; });
      svg.append(hit); });
    box.prepend(svg);
  }
  // ---- allinea con la banca: scrivi i saldi veri, la differenza diventa una rettifica (o il rendimento, per gli investimenti) ----
  function openAlign(){ $('bMsg').textContent=''; const b=balances();
    $('bRows').replaceChildren(...CONTI.map(c=>el('div',{class:'fld'},
      el('label',{for:'al_'+c.id}, el('span',{text:c.nome}), el('small',{text:`${c.inv?'Valore':'Saldo'} qui: ${fmtS(b[c.id]||0)}`})),
      el('input',{id:'al_'+c.id,type:'text',inputmode:'decimal',autocomplete:'off',placeholder:c.inv?'Valore di oggi':'Saldo in banca'}))));
    openSheet('balSheet', CONTI[0] ? 'al_'+CONTI[0].id : null); }
  $('alignBtn').addEventListener('click',()=>{ if(!S.basi){ status('Sto ancora preparando i saldi: riprova tra un attimo.'); return; } openAlign(); });
  onSave('bSave', async ()=>{
    const msg=$('bMsg'); if(!guard(msg)) return; const items=[];
    for(const c of CONTI){ const raw=$('al_'+c.id).value.trim(); if(!raw) continue; const v=parseAmt(raw); if(isNaN(v)) return say(msg,`Controlla l'importo di ${c.nome}: ad esempio 1.250,00.`,false); items.push({conto:c.id, saldo:v}); }
    if(!items.length) return say(msg,'Scrivi almeno un saldo.',false);
    try{ const add=await addRettifiche(items); closeSheet('balSheet');
      toast(add.length ? add.map(r=>{ const c=CONTI.find(x=>x.id===r.conto); return `${c.nome} ${signed(r.importo)}${c.inv?' di rendimento':''}`; }).join(' · ') : 'Tutto combacia con la banca'); }
    catch(e){ say(msg,'Non salvato. Riprova.',false); }
  });

  // ---------- obiettivi ----------
  S.goals=[];
  function renderGoals(){
    const box=$('goalList'), cur=mk(todayISO());
    if(!S.goals.length){ box.replaceChildren(el('div',{class:'empty',text:'Nessun obiettivo. Aggiungine uno: un viaggio, un PC nuovo, la caparra di una casa.'})); return; }
    box.replaceChildren(...S.goals.map(g=>{
      const target=Number(g.target)||0, messi=Number(g.messi)||0, left=Math.max(0,target-messi), p=target>0?Math.min(1,messi/target):0;
      const months = g.entro ? monthsBetween(cur,g.entro) : 0;
      const sub = left<=0 ? 'Obiettivo raggiunto' : !g.entro ? `Mancano ${fmtS0(left)}` : months<=0 ? `Mancano ${fmtS0(left)} · la scadenza è passata` : `Mancano ${fmtS0(left)} · circa ${fmtS0(Math.ceil(left/months))} al mese fino a ${mLabel(g.entro).toLowerCase()}`;
      return el('button',{class:'goalrow'+(left<=0?' done':''),onclick:()=>openGoal(g)},
        el('div',{class:'top'}, el('span',{class:'t',text:g.nome}), el('span',{class:'num',style:'font-weight:600',text:`${fmtS0(messi)} / ${fmtS0(target)}`})),
        el('div',{class:'prog'}, el('i',{style:`width:${p*100}%`})),
        el('div',{class:'sub',text:sub}));
    }));
  }
  // ---------- spese non mensili ----------
  // i pagamenti già registrati di una spesa fissa seguono la sua categoria
  async function moveRicMovs(rid, cat){ for(const mv of S.movs.filter(m=>m.ricorrente===rid && m.categoria!==cat)){ const {id,mese,...rest}=mv; await db.collection('movimenti').doc(id).set({...rest, mese, categoria:cat}); } }
  // una volta sola: le spese fisse ogni 2+ mesi che stavano in una categoria passano in Spese non mensili;
  // la categoria rimasta vuota (nessuna spesa fissa né movimento) si toglie, altrimenti le si scala il budget
  let nmMigrating=false;
  async function migrateNM(){
    if(nmMigrating || !db || !S.canWrite || !S.ready || !S.ricReady || !S.movReady || !S.hasStruct) return;
    const moved=S.ric.filter(r=>Number(r.ogniMesi)>1 && r.categoria!==NM); if(!moved.length) return;
    nmMigrating=true;
    try{
      const olds=[...new Set(moved.map(r=>r.categoria))], perCat={};
      moved.forEach(r=>{ if(r.attiva!==false) perCat[r.categoria]=(perCat[r.categoria]||0)+Number(r.importo)/Math.max(1,Number(r.ogniMesi)||1); });
      for(const r of moved){ const {id,...rest}=r; await db.collection('ricorrenti').doc(id).set({...rest, categoria:NM, voce:''}); await moveRicMovs(id, NM); }
      const bud={...((S.piano&&S.piano.budget)||{})}; let cats=ST.categorie.slice(), touched=false;
      for(const c of olds){
        if(!cats.some(x=>x.id===c) || c==='libere') continue;
        const left = S.ric.some(r=>r.categoria===c) || S.movs.some(m=>m.categoria===c);
        if(!left){ cats=cats.filter(x=>x.id!==c); delete bud[c]; touched=true; }
        else if(bud[c]!=null){ bud[c]=Math.max(Math.ceil(monthlyFix(c)), Math.round(Number(bud[c])-Math.ceil(perCat[c]||0))); touched=true; }
      }
      if(touched && S.piano) await db.doc('impostazioni/piano').set({...S.piano, budget:bud});
      if(cats.length!==ST.categorie.length) await saveStructure({...ST, categorie:cats});
    }catch(e){ /* riprova al prossimo aggiornamento */ }
    finally{ nmMigrating=false; }
  }
  function renderAnn(){
    const box=$('annList'), cur=mk(todayISO());
    const nxt = r => { const k=nextDue(r,cur); return (k===cur && (fixMov(r,cur) || ricSkipped(r,cur))) ? nextDue(r,shiftM(cur,1)) : k; };
    const list=S.ric.filter(r=>r.categoria===NM && Number(r.importo)>0 && /^\d{4}-\d{2}$/.test(r.daMese||'')).sort((a,z)=>(a.attiva===false)-(z.attiva===false)||nxt(a).localeCompare(nxt(z)));
    if(!list.length){ $('annSub').textContent=''; box.replaceChildren(el('div',{class:'empty',text:'Nessuna per ora. Tocca Aggiungi per inserirne una: ti dico quanto mettere da parte ogni mese e te la ricordo nel mese in cui arriva.'})); return; }
    box.replaceChildren(...list.map(r=>{ const every=Math.max(1,Number(r.ogniMesi)||1), m=Number(r.importo)/every, off=r.attiva===false, nx=nxt(r);
      return el('button',{class:'row',onclick:()=>openRic(r),style:off?'opacity:.55':''},
        dotIco(kwIcon(r.nome, CAT_KW.concat(VOCI_KW)) || 'calendar-clock', catColor(NM)),
        el('span',{style:'min-width:0'}, el('div',{class:'t',text:r.nome}), el('div',{class:'s',text:`${fmt(r.importo)} ${every===12?'all\'anno':`ogni ${every} mesi`} · ${off?'in pausa':(nx===cur?'arriva questo mese':`prossima a ${mLabel(nx).toLowerCase()}`)}`})),
        el('span',{class:'amt',text:off?'—':`${fmt(m)}/mese`})); }));
    $('annSub').textContent = nmBudget()>0 ? `Metti da parte circa ${fmt0(nmBudget())} al mese` : 'Tutte in pausa';
  }

  // ---------- sheets ----------
  const say = (m,t,ok) => { m.className='msg '+(ok?'ok':'ko'); m.textContent=t; };
  function guard(m){ if(!db){ say(m,'Accedi per poter salvare.',false); return false; } if(!S.canWrite){ say(m,'Non puoi modificare questi dati.',false); return false; } return true; }
  let lastFocus=null;
  // su telefono niente focus automatico: su iPhone lascerebbe un campo "attivo" senza tastiera e il primo tocco sui pulsanti andrebbe perso
  const TOUCH = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  // i fogli seguono l'area visibile: con la tastiera aperta restano sopra di lei, e i tocchi arrivano dove vedi i pulsanti
  (function(){ const vv=window.visualViewport, rs=document.documentElement.style; if(!vv) return;
    const fit=()=>{ rs.setProperty('--vvh', vv.height+'px'); rs.setProperty('--vvt', vv.offsetTop+'px'); };
    vv.addEventListener('resize',fit); vv.addEventListener('scroll',fit); fit(); })();
  document.addEventListener('focusin',e=>{ const f=e.target; if(TOUCH && f.matches && f.matches('.sheet input, .sheet select, .sheet textarea')) setTimeout(()=>{ try{ f.scrollIntoView({block:'nearest'}); }catch(_){} },300); });
  // Invio dentro un foglio = Salva
  document.addEventListener('keydown',e=>{ if(e.key!=='Enter' || e.isComposing || e.defaultPrevented) return; const f=e.target; if(!f.matches || !f.matches('.overlay:not([hidden]) .sheet input:not([type=checkbox])')) return;
    const b=f.closest('.sheet').querySelector('.sh-foot .btn.pri:not([hidden]):not(:disabled)'); if(b){ e.preventDefault(); f.blur(); b.click(); } });
  const SNAP={};
  const snapOf = id => JSON.stringify([...$(id).querySelectorAll('input,select,textarea')].map(e=>e.type==='checkbox'?e.checked:e.value).concat([...$(id).querySelectorAll('.seg [aria-pressed],.swatch')].map(e=>e.getAttribute('aria-pressed'))));
  function openSheet(id, focusId){ lastFocus=document.activeElement; const o=$(id); const ub=o.querySelector('.unsaved'); if(ub) ub.remove(); SNAP[id]=snapOf(id); o.hidden=false; requestAnimationFrame(()=>o.classList.add('show')); if(!TOUCH) setTimeout(()=>{ const f=$(focusId); if(f) f.focus(); },60); }
  let RIC_RET=null, RIC_NOTE='';
  function closeSheet(id, keepRet){ const o=$(id); o.classList.remove('show'); setTimeout(()=>{ o.hidden=true; },200); if(lastFocus&&lastFocus.focus) lastFocus.focus();
    if(id==='ricSheet' && RIC_RET && !keepRet){ const back=ALLCATS.find(c=>c.id===RIC_RET), note=RIC_NOTE; RIC_RET=null; RIC_NOTE=''; if(back) setTimeout(()=>openCat(back,note),240); } }
  function requestClose(id){
    const o=$(id); if(o.hidden) return;
    if(SNAP[id]===undefined || snapOf(id)===SNAP[id]) return closeSheet(id);
    if(o.querySelector('.unsaved')) return;
    const bar=el('div',{class:'unsaved'}, el('span',{text:'Hai delle modifiche non salvate.'}), el('div',{class:'btns'}, el('button',{class:'btn',type:'button',onclick:()=>{ bar.remove(); }},'Continua'), el('button',{class:'btn dan',type:'button',onclick:()=>{ bar.remove(); closeSheet(id); }},'Esci senza salvare')));
    const foot=o.querySelector('.sh-foot,.stack'); foot ? foot.before(bar) : o.querySelector('.sheet').append(bar); bar.scrollIntoView({block:'nearest'});
  }
  ['movSheet','ricSheet','fixSheet','goalSheet','balSheet','catSheet','accSheet','voceSheet'].forEach(id=>{ const o=$(id); o.addEventListener('click',e=>{ if(e.target===o || e.target.closest('[data-close]')) requestClose(id); }); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ ['movSheet','ricSheet','fixSheet','goalSheet','balSheet','catSheet','accSheet','voceSheet'].forEach(id=>{ if(!$(id).hidden) requestClose(id); }); } });

  function buildSelects(){ $('mVoce').replaceChildren(...VOCI.map(v=>new Option(v,v))); $('rVoce').replaceChildren(...VOCI.map(v=>new Option(v,v))); $('rCat').replaceChildren(...CATS.filter(c=>c.id!==NM).map(c=>new Option(c.nome,c.id))); }
  $('rGiorno').replaceChildren(...Array.from({length:28},(_,i)=>new Option(String(i+1),String(i+1))));
  function fillRDa(sel){ const base=mk(todayISO()); const ks=[]; for(let i=-12;i<=24;i++) ks.push(shiftM(base,i)); if(sel && !ks.includes(sel)) ks.unshift(sel); $('rDa').replaceChildren(...ks.map(k=>new Option(mLabel(k),k))); $('rDa').value=sel||base; }
  function fillMCat(){ const sel=$('mCat'), prev=sel.value, list=S.tipo==='uscita'?CATS:ENTRATE; sel.replaceChildren(...list.map(c=>new Option(c.nome,c.id))); if(S.edit && S.edit.categoria==='salute' && S.tipo==='uscita') sel.append(new Option(LEGACY.salute,'salute')); sel.value = [...sel.options].some(o=>o.value===prev) ? prev : (S.tipo==='uscita'?'libere':'stipendio'); syncM(); }
  // ---- conti e saldi: ogni movimento sposta i soldi del conto scelto ----
  const cashId = () => (CONTI.find(a=>a.contanti)||{}).id || '';
  const defaultAcc = () => ((CONTI.find(a=>a.principale) || CONTI.find(a=>!a.contanti) || CONTI[0] || {}).id) || '';
  const destOf = c => c ? (c.contoDest!==undefined ? c.contoDest : (CONTI.some(a=>a.id===c.id) ? c.id : '')) : '';
  function accOptions(sel, value, noneLabel){ sel.replaceChildren(...CONTI.map(a=>new Option(a.nome, a.id)), new Option(noneLabel||'Nessun conto (non cambia i saldi)','')); sel.value = [...sel.options].some(o=>o.value===value) ? value : ''; }
  function effects(m){
    const out={}; if(!m) return out;
    const add=(id,d)=>{ if(id && CONTI.some(a=>a.id===id)) out[id]=(out[id]||0)+d; };
    const amt=Number(m.importo)||0, explicit = m.conto!==undefined;
    const src = explicit ? m.conto : (m.metodo==='contanti' ? cashId() : '');
    if(m.tipo==='trasferimento'){ add(m.conto, -amt); add(m.contoA, amt); return out; }
    if(m.tipo==='entrata') add(src, amt);
    else { add(src, -amt); if(explicit){ const c=ALLCATS.find(x=>x.id===m.categoria); if(c && c.g==='risp') add(m.contoDest!==undefined ? m.contoDest : destOf(c), amt); } }
    return out;
  }
  // ---- saldi calcolati: saldo di partenza + movimenti + differenze registrate allineando con la banca ----
  // (prima di questa versione i saldi erano salvati a parte e aggiornati a ogni movimento: restano validi finché
  //  non c'è il documento impostazioni/basi, che viene creato una volta sola da migrateBasi)
  function movEffects(list, upTo){ const out={}; for(const m of list){ if(upTo && m.data>upTo) continue; const e=effects(m); for(const k in e) out[k]=(out[k]||0)+e[k]; } return out; }
  // le spese con data futura sono "in arrivo": toccano il saldo solo dal giorno dell'addebito
  const isFuture = m => !!m && m.data > todayISO();
  const futureEffects = () => movEffects(S.movs.filter(isFuture));
  function balances(upTo){
    upTo = upTo || todayISO();
    if(!S.basi){ const s=S.saldi||{}; return Object.fromEntries(CONTI.map(c=>[c.id, r2(Number(s[c.id])||0)])); }
    const e=movEffects(S.movs, upTo), ini=S.basi.iniziali||{}, out={};
    CONTI.forEach(c=>{ out[c.id]=(Number(ini[c.id])||0)+(e[c.id]||0); });
    (S.basi.rettifiche||[]).forEach(r=>{ if(upTo && r.data>upTo) return; if(r.conto in out) out[r.conto]+=Number(r.importo)||0; });
    for(const k in out) out[k]=r2(out[k]);
    return out;
  }
  const rettOf = id => ((S.basi&&S.basi.rettifiche)||[]).filter(r=>r.conto===id).sort((a,b)=>b.data.localeCompare(a.data)||String(b.creato||'').localeCompare(String(a.creato||'')));
  // investimenti: versato = quanto hai messo tu (base + versamenti registrati), rendimento = valore - versato
  function invInfo(c, bal){ if(!c || !c.inv || !S.basi) return null;
    const e=movEffects(S.movs, todayISO())[c.id]||0, base = c.versatoBase!=null ? Number(c.versatoBase) : Number((S.basi.iniziali||{})[c.id])||0;
    const vers=r2(base+e), rend=r2((bal!=null?bal:balances()[c.id])-vers); return {vers, rend, pct: vers>0 ? rend/vers : null}; }
  async function addRettifiche(items){
    const cur=balances(), today=todayISO(), now=new Date().toISOString(), add=[];
    items.forEach(({conto,saldo},i)=>{ const d=r2(saldo-(cur[conto]||0)); if(Math.abs(d)>=0.005) add.push({id:Date.now().toString(36)+i+Math.random().toString(36).slice(2,6), conto, data:today, importo:d, saldo:r2(saldo), creato:now}); });
    if(add.length) await db.doc('impostazioni/basi').set({...S.basi, rettifiche:[...((S.basi&&S.basi.rettifiche)||[]), ...add], allineato:now});
    else await db.doc('impostazioni/basi').set({...S.basi, allineato:now});
    return add;
  }
  let basiMigrating=false;
  async function migrateBasi(){
    if(basiMigrating || S.basi!==null || !db || !S.canWrite || !S.ready || !S.movReady || !S.hasStruct || db.pending()) return;
    basiMigrating=true;
    try{ const s=S.saldi||{}, e=movEffects(S.movs), ini={}; // il vecchio saldo comprendeva già tutti i movimenti, anche quelli con data futura
      CONTI.forEach(c=>{ ini[c.id]=r2((Number(s[c.id])||0)-(e[c.id]||0)); });
      await db.doc('impostazioni/basi').set({iniziali:ini, dal:todayISO(), rettifiche:[], allineato:s.aggiornato||'', creato:new Date().toISOString()}); }
    catch(e){} finally{ basiMigrating=false; }
  }
  async function applyEffects(oldM, newM){
    if(S.basi) return; // saldi calcolati: niente da aggiornare a mano
    const a=effects(oldM), b=effects(newM), sd={...(S.saldi||{})}; let changed=false;
    new Set([...Object.keys(a),...Object.keys(b)]).forEach(id=>{ const d=r2((b[id]||0)-(a[id]||0)); if(d){ sd[id]=r2((Number(sd[id])||0)+d); changed=true; } });
    if(changed) await db.doc('impostazioni/saldi').set(sd);
  }
  function setMetodo(){}
  // ---- scelta rapida di categoria e sottocategoria (icone) ----
  let VOCE_ALL=false;
  function voceOrder(){ const since=shiftM(mk(todayISO()),-4), cnt={}; live().forEach(m=>{ if(m.categoria==='libere' && m.voce && m.mese>=since) cnt[m.voce]=(cnt[m.voce]||0)+1; });
    return VOCI.map((v,i)=>({v,i,n:cnt[v]||0})).sort((a,b)=>(b.n-a.n)||(a.i-b.i)).map(x=>x.v); }
  function pickBtn(label, icon, color, on, onClick){ return el('button',{type:'button','aria-pressed':on?'true':'false',onclick:onClick}, el('span',{class:'pi',style:`background:${color};--on:${onOf(color)}`}, ico(icon,15)), el('span',{class:'tx',text:label})); }
  function renderMGrids(){
    const cat=$('mCat').value;
    if(S.tipo!=='trasferimento'){
      const opts=[...$('mCat').options].map(o=>o.value);
      $('mCatGrid').replaceChildren(...opts.map(id=>{ const isE=S.tipo==='entrata'; const c=ALLCATS.find(x=>x.id===id);
        return pickBtn(catName(id), isE ? (ENTRATE_ICO[id]||'circle-plus') : catIcon(c||{id,nome:catName(id)}), isE ? 'var(--k-in)' : catColor(id), id===cat, ()=>{ $('mCat').value=id; syncM(); }); }));
    }
    if(!$('mVoceWrap').hidden){ const cur=$('mVoce').value, ord=voceOrder(); const top=ord.slice(0,8); if(cur && !top.includes(cur)) top.push(cur);
      const list = VOCE_ALL ? ord : top;
      $('mVoceGrid').replaceChildren(...list.map(v=>pickBtn(v, voceIcon(v), catColor('libere'), v===cur, ()=>{ $('mVoce').value=v; renderMGrids(); })),
        ...(ord.length>top.length ? [el('button',{type:'button',class:'more','aria-expanded':VOCE_ALL?'true':'false',onclick:()=>{ VOCE_ALL=!VOCE_ALL; renderMGrids(); }}, VOCE_ALL ? 'Mostra meno' : `Altre ${ord.length-top.length}`)] : [])); }
  }
  function syncM(){ $('mSplitLb').firstChild.textContent = `Divisa con ${shareName().toLowerCase()}`; $('mQuotaLb').textContent = `Parte di ${shareName().toLowerCase()} (€)`; $('mVoceWrap').hidden = !(S.tipo==='uscita' && $('mCat').value==='libere'); $('mAutoWrap').hidden = !!S.edit || S.tipo!=='uscita'; updMSum && $('mSum') && updMSum();
    $('mBudgetWrap').hidden = S.tipo!=='entrata' || ['stipendio','rimborso'].includes($('mCat').value);
    $('mSplitWrap').hidden = !sharing() || S.tipo!=='uscita' || rispIds().includes($('mCat').value); $('mQuotaWrap').hidden = $('mSplitWrap').hidden || !$('mSplit').checked; $('mMetLb').textContent = S.tipo==='entrata' ? 'Ricevuto su' : 'Pagato da';
    const tr=S.tipo==='trasferimento';
    ['mCatGridWrap','mAccWrap'].forEach(id=>$(id).hidden=tr); if(tr){ ['mVoceWrap','mBudgetWrap','mSplitWrap','mQuotaWrap','mAutoWrap'].forEach(id=>$(id).hidden=true); }
    ['mDaWrap','mAWrap','mTrHint'].forEach(id=>$(id).hidden=!tr); $('mMore').querySelector('summary span').firstChild.textContent = tr ? 'Data' : 'Data e conto';
    $('mDesc').placeholder = tr ? 'Es. Al fondo emergenze' : (S.tipo==='entrata' ? 'Es. Stipendio di ottobre' : 'Es. Cena con amici');
    renderMGrids(); }
  // cash wallet: every cash movement moves the Contanti balance
  function updMSum(){ const d=$('mData').value, today=todayISO(); const dl = d===today ? 'Oggi' : (d ? new Date(d+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'long'}) : '—'); const a=(CONTI.find(x=>x.id===$('mAcc').value)||{nome:'nessun conto'}).nome; $('mSum').textContent = S.tipo==='trasferimento' ? dl : `${dl} · ${S.tipo==='entrata'?'su':'da'} ${a}${$('mSplit').checked?' · divisa':''}`; }
  ['mData','mAcc','mSplit'].forEach(id=>$(id).addEventListener('change',updMSum));
  const segTipo = t => { $('mUscita').setAttribute('aria-pressed',t==='uscita'); $('mEntrata').setAttribute('aria-pressed',t==='entrata'); $('mTrasf').setAttribute('aria-pressed',t==='trasferimento'); };
  function fillTr(from, to){ accOptions($('mDa'), from); accOptions($('mA'), to);
    if(!$('mDa').value) $('mDa').value=defaultAcc(); if(!$('mA').value || $('mA').value===$('mDa').value){ const o=CONTI.find(a=>a.id!==$('mDa').value && !a.contanti) || CONTI.find(a=>a.id!==$('mDa').value); $('mA').value = o ? o.id : ''; } }
  function setTipo(t){ S.tipo=t; segTipo(t); VOCE_ALL=false; if(t==='trasferimento'){ if(!$('mDa').options.length) fillTr($('mAcc').value||defaultAcc(),''); syncM(); updMSum(); } else fillMCat(); }
  $('mUscita').addEventListener('click',()=>setTipo('uscita')); $('mEntrata').addEventListener('click',()=>setTipo('entrata')); $('mTrasf').addEventListener('click',()=>setTipo('trasferimento'));
  $('mCat').addEventListener('change',syncM); $('mVoce').addEventListener('change',renderMGrids);
  $('mSplit').addEventListener('change',()=>{ if($('mSplit').checked && !$('mQuota').value){ const v=parseAmt($('mImp').value); if(v>0) $('mQuota').value=numIn(r2(v/2)); } syncM(); });
  function syncR(){ const nm=Number($('rOgni').value)>1;
    $('rCatWrap').hidden=nm; $('rVoceWrap').hidden = nm || $('rCat').value!=='libere';
    const imp=parseAmt($('rImp').value), e0=Number($('rOgni').value);
    $('rNmHint').hidden = !nm || (RNM && imp>0===false);
    $('rNmHint').textContent = imp>0 ? `Va in Spese non mensili: nel piano conta ${fmt(imp/e0)} al mese da mettere da parte, e la ritrovi da spuntare nel mese in cui arriva.` : 'Va in Spese non mensili: nel piano conta come quota mensile da mettere da parte.';
    $('rPaidWrap').hidden = !!S.editRic || $('rDa').value!==mk(todayISO());
    const e=Number($('rOgni').value); $('rSum').textContent = `${e===1?'Ogni mese':e===12?'Ogni anno':'Ogni '+e+' mesi'} · da ${mLabel($('rDa').value||mk(todayISO())).toLowerCase()} · ${(CONTI.find(a=>a.id===$('rAcc').value)||{nome:'nessun conto'}).nome}`; }
  ['rCat','rDa','rOgni','rAcc'].forEach(id=>$(id).addEventListener('change',syncR)); $('rImp').addEventListener('input',syncR);
  // nel modo "non mensile" frequenza e primo pagamento salgono nella parte principale del foglio
  let RNM=false; const rMain=$('rGiorno').closest('.fgrid'), rMoreGrid=$('rMore').querySelector('.fgrid');
  function setRicMode(nm){ RNM=nm;
    if(nm){ $('rGiorno').closest('.fld').after($('rOgniWrap'), $('rDaWrap')); } else { rMoreGrid.prepend($('rOgniWrap'), $('rDaWrap')); }
    $('rDaLbl').textContent = nm ? 'Primo pagamento' : 'A partire da';
    $('rNome').placeholder = nm ? 'Es. Bollo auto' : 'Es. Affitto'; }
  $('annAdd').addEventListener('click',()=>openRic(null,NM));

  function openMov(m,preset){
    S.edit = m||null; $('mMsg').textContent=''; const P=preset||{};
    $('mTitle').textContent = m ? 'Modifica movimento' : 'Nuovo movimento';
    $('mSave').textContent = m ? 'Salva' : 'Aggiungi'; $('mDel').hidden = !m; $('mAuto').checked=false;
    const t = m ? m.tipo : (P.tipo||'uscita'); S.tipo=t; segTipo(t); VOCE_ALL=false;
    const defDate = m ? m.data : (S.month===mk(todayISO()) ? todayISO() : `${S.month}-01`);
    $('mImp').value = m ? numIn(m.importo) : numIn(P.importo); $('mData').value = defDate; $('mDesc').value = m ? m.descrizione : (P.descrizione||'');
    $('mSplit').checked = !!(m && Number(m.quota)>0); $('mQuota').value = m && Number(m.quota)>0 ? numIn(m.quota) : '';
    $('mCat').value=''; if(t==='trasferimento'){ S.tipo='uscita'; fillMCat(); S.tipo=t; } else fillMCat(); fillTr(m&&t==='trasferimento'?m.conto:defaultAcc(), m&&t==='trasferimento'?m.contoA:''); if(P.categoria) $('mCat').value=P.categoria; if(m && t!=='trasferimento'){ $('mCat').value=m.categoria; if(m.voce) $('mVoce').value=m.voce; } accOptions($('mAcc'), m ? (m.conto!==undefined ? m.conto : (m.metodo==='contanti' ? cashId() : '')) : (P.metodo==='contanti' ? cashId() : defaultAcc())); $('mBudget').checked=!!(m&&m.aBudget);
    if(P.voce && VOCI.includes(P.voce)) $('mVoce').value=P.voce;
    if(!m && P.conto!==undefined && CONTI.some(a=>a.id===P.conto)){ if(t==='trasferimento'){ fillTr(P.conto, P.contoA||''); } else accOptions($('mAcc'), P.conto); }
    if(!m && !P.voce){ const last=live().filter(x=>x.categoria==='libere'&&x.voce&&VOCI.includes(x.voce)).sort((a,b)=>String(b.creato||b.data).localeCompare(String(a.creato||a.data)))[0]; $('mVoce').value = last ? last.voce : VOCI[0]; }
    $('mMore').open = !!(m && (Number(m.quota)>0)); syncM(); updMSum(); renderRecent(!m);
    openSheet('movSheet','mImp');
  }
  $('fab').addEventListener('click',()=>openMov(null));
  // ---- inserimento rapido: i movimenti che ripeti più spesso (ultimi 90 giorni), un tocco e il foglio è compilato ----
  function recentCombos(){
    const since=new Date(Date.now()-90*864e5).toISOString().slice(0,10), g=new Map();
    for(const m of live()){ if(m.auto || m.data<since || m.categoria==='rimborso') continue;
      const k=[m.tipo,m.categoria,m.voce||'',normT(m.descrizione),m.conto||'',m.contoA||''].join('|'); const x=g.get(k);
      if(!x) g.set(k,{m, n:1}); else { x.n++; if(String(m.creato||m.data)>String(x.m.creato||x.m.data)) x.m=m; } }
    return [...g.values()].filter(x=>x.n>=2 || g.size<=6).sort((a,b)=>(b.n-a.n)||String(b.m.creato||b.m.data).localeCompare(String(a.m.creato||a.m.data))).slice(0,6).map(x=>x.m);
  }
  function renderRecent(show){ const box=$('mRecent'), list=show?recentCombos():[]; box.hidden=!list.length;
    box.replaceChildren(...list.map(m=>{ const col=catColor(m.categoria,m.tipo);
      return el('button',{type:'button','aria-label':`${m.descrizione}, ${fmt(m.importo)}: compila`,onclick:()=>{
          openMov(null,{tipo:m.tipo, categoria:m.tipo==='trasferimento'?undefined:m.categoria, voce:m.voce, descrizione:m.descrizione, importo:m.importo, conto:m.conto, contoA:m.contoA});
          if(m.tipo==='trasferimento') fillTr(m.conto, m.contoA); if(Number(m.quota)>0){ $('mSplit').checked=true; $('mQuota').value=numIn(m.quota); $('mMore').open=true; syncM(); }
          updMSum(); $('mRecent').hidden=true; }},
        el('span',{class:'pi',style:`background:${col};--on:${onOf(col)}`}, ico(movIcon(m),14)), el('span',{class:'tx',text:m.descrizione}), el('b',{class:'num',text:m.tipo==='uscita'?fmt(m.importo):fmtS(m.importo)})); })); }
  // ---- link con i dati del movimento (es. da Comandi di iOS): ?nuovo=uscita&importo=12,50&desc=Pranzo&cat=libere&voce=Bar e caffè&conto=intesa ----
  function linkPreset(){ let q; try{ q=new URLSearchParams(location.search); }catch(e){ return null; } if(!q.has('nuovo')) return null;
    const tipo=['uscita','entrata','trasferimento'].includes(q.get('nuovo'))?q.get('nuovo'):'uscita', imp=parseAmt(q.get('importo')||'');
    const P={tipo, importo: imp>0 ? r2(imp) : '', descrizione:q.get('desc')||q.get('descrizione')||''};
    const cat=q.get('cat')||q.get('categoria'); if(cat){ const c=[...ALLCATS,...ENTRATE].find(x=>x.id===cat || normT(x.nome)===normT(cat)); if(c) P.categoria=c.id; }
    const voce=q.get('voce'); if(voce){ const v=VOCI.find(x=>normT(x)===normT(voce)); if(v){ P.voce=v; if(!P.categoria && tipo==='uscita') P.categoria='libere'; } }
    const acc=id=>{ if(!id) return undefined; const a=CONTI.find(x=>x.id===id || normT(x.nome)===normT(id)); return a?a.id:undefined; };
    if(acc(q.get('conto'))) P.conto=acc(q.get('conto')); if(acc(q.get('a'))) P.contoA=acc(q.get('a'));
    return P; }
  let linkDone=false;
  function openFromLink(){ if(linkDone || !S.ready || !S.hasStruct) return; linkDone=true; const P=linkPreset(); if(!P) return;
    try{ history.replaceState(null,'',location.pathname+location.hash); }catch(e){}
    setTab('mese'); setTimeout(()=>{ openMov(null,P); if(P.tipo==='trasferimento' && P.conto) fillTr(P.conto,P.contoA||''); updMSum(); },150); }
  onSave('mSave', async ()=>{
    const msg=$('mMsg'); if(!guard(msg)) return;
    const data=$('mData').value, imp=parseAmt($('mImp').value), cat=$('mCat').value;
    if(!(imp>0)) return say(msg,'Scrivi un importo maggiore di zero, ad esempio 12,50.',false);
    if(!data || !$('mData').validity.valid) return say(msg,'Scegli una data valida.',false);
    const tr=S.tipo==='trasferimento', da=$('mDa').value, aa=$('mA').value;
    if(tr && (!da || !aa)) return say(msg,'Scegli da quale conto e verso quale conto spostare i soldi.',false);
    if(tr && da===aa) return say(msg,'Scegli due conti diversi.',false);
    const split = S.tipo==='uscita' && !$('mSplitWrap').hidden && $('mSplit').checked; const quota = split ? parseAmt($('mQuota').value) : 0;
    if(split && !(quota>0 && quota<=imp)) return say(msg,'Scrivi la loro parte: più di zero e non oltre l\'importo.',false);
    const an=id=>(CONTI.find(a=>a.id===id)||{}).nome||'';
    const body = tr ? { data, mese:mk(data), importo:r2(imp), tipo:'trasferimento', categoria:'trasferimento', descrizione:$('mDesc').value.trim()||`${an(da)} → ${an(aa)}`, voce:'', conto:da, contoA:aa, metodo:'conto', aBudget:false, quota:0, aggiornato:new Date().toISOString() } : { data, mese:mk(data), importo:r2(imp), tipo:S.tipo, categoria:cat, descrizione:$('mDesc').value.trim()||catName(cat), voce:(S.tipo==='uscita'&&cat==='libere')?$('mVoce').value:'', conto:$('mAcc').value, metodo:((CONTI.find(a=>a.id===$('mAcc').value)||{}).contanti?'contanti':'conto'), aBudget:(S.tipo==='entrata'&&!['stipendio','rimborso'].includes(cat))?$('mBudget').checked:false, quota: split ? r2(quota) : 0, ...(S.tipo==='uscita'&&rispIds().includes(cat)?{contoDest:destOf(ALLCATS.find(c=>c.id===cat))}:{}), aggiornato:new Date().toISOString() };
    $('mSave').disabled=true;
    try{
      if(S.edit){ const {id,...old}=S.edit; await db.collection('movimenti').doc(id).set({...old, ...body}); }
      else if($('mAuto').checked && S.tipo==='uscita'){
        const rref=db.collection('ricorrenti').doc();
        await rref.set({nome:body.descrizione, importo:body.importo, categoria:cat, voce:body.voce, conto:body.conto, giorno:Math.min(28,Number(data.slice(8,10))), ogniMesi:1, daMese:body.mese, attiva:true, creato:new Date().toISOString()});
        await db.collection('movimenti').doc(`auto_${rref.id}_${body.mese}`).set({...body, creato:new Date().toISOString(), auto:true, ricorrente:rref.id});
      } else { var newRef = await db.collection('movimenti').add({...body, creato:new Date().toISOString()}); }
      try{ await applyEffects(S.edit, body); }catch(e){ status('Movimento salvato, ma non ho aggiornato il saldo del conto: correggilo in Conti.',true); }
      if(S.edit) toast('Modifiche salvate'); else if(newRef){ const ref=newRef, b=body; toast(`Aggiunta: ${b.descrizione} · ${b.tipo!=='uscita'?fmtS(b.importo):fmt(b.importo)}${isFuture(b)?` · conta sul saldo dal ${new Date(b.data+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'long'})}`:''}`, async ()=>{ await ref.delete(); await applyEffects(b,null); }); } else toast('Spesa fissa aggiunta e segnata come pagata');
      if(body.mese!==S.month){ S.month=body.mese; render(); }
      closeSheet('movSheet');
    }catch(e){ say(msg, e&&e.code==='quota_exceeded'?'Spazio esaurito: esporta un backup ed elimina qualche movimento vecchio.':'Non salvato. Controlla la connessione e riprova.', false); }
    finally{ $('mSave').disabled=false; }
  });
  // eliminazione di un movimento, con Annulla
  async function delMov(old){
    await db.collection('movimenti').doc(old.id).delete();
    try{ await applyEffects(old, null); }catch(e){ status('Movimento eliminato, ma non ho aggiornato il saldo del conto: correggilo in Conti.',true); }
    toast('Movimento eliminato', async ()=>{ const {id,...rest}=old; await db.collection('movimenti').doc(id).set(rest); await applyEffects(null, old); });
  }
  // righe dei movimenti: scorri a sinistra per Elimina (come in Mail), scorri tutto per eliminare subito
  function swipeRow(btn, m){ return el('div',{class:'swipe'}, el('button',{class:'swdel',type:'button',tabindex:'-1','aria-hidden':'true',onclick:async e=>{ e.stopPropagation(); if(!db||!S.canWrite) return; try{ await delMov(m); }catch(_){ status('Non eliminato. Riprova.',true); } }},'Elimina'), btn); }
  (function(){ const box=$('movList'); let cur=null, x0=0, y0=0, start=0, off=0, lock=null, w=0;
    const closeAll = except => box.querySelectorAll('.swipe.open').forEach(sw=>{ if(sw!==except){ sw.classList.remove('open'); sw.querySelector('.row').style.transform=''; } });
    const setOff = v => { off=v; const r=cur.querySelector('.row'); r.style.transform = v ? `translateX(${v}px)` : ''; cur.querySelector('.swdel').style.width = Math.max(88,-v)+'px'; };
    box.addEventListener('touchstart',e=>{ const sw=e.target.closest('.swipe'); if(!sw || e.touches.length!==1 || !S.canWrite || !db){ cur=null; return; }
      if(e.target.closest('.swdel')) { cur=null; return; }
      closeAll(sw); cur=sw; w=sw.clientWidth; x0=e.touches[0].clientX; y0=e.touches[0].clientY; start = sw.classList.contains('open') ? -88 : 0; off=start; lock=null; },{passive:true});
    box.addEventListener('touchmove',e=>{ if(!cur) return; const dx=e.touches[0].clientX-x0, dy=e.touches[0].clientY-y0;
      if(lock==null && (Math.abs(dx)>8 || Math.abs(dy)>8)) lock = (Math.abs(dx)>Math.abs(dy)*1.3 && (dx<0 || start<0)) ? 'x' : 'n';
      if(lock!=='x') { if(lock==='n') cur=null; return; }
      e.preventDefault(); e._rowSwipe=true; cur.classList.add('moving'); cur.querySelector('.row').style.transition='none';
      setOff(Math.max(-w, Math.min(0, start+dx))); },{passive:false});
    const end=()=>{ if(!cur) return; const sw=cur, r=sw.querySelector('.row'); r.style.transition=''; sw.classList.remove('moving');
      if(lock==='x'){ if(off < -w*0.6){ setOff(-w); const m=S.movs.find(x=>x.id===sw.dataset.id); sw.querySelector('.swdel').click(); }
        else if(off < -44){ setOff(-88); sw.classList.add('open'); } else { setOff(0); sw.classList.remove('open'); }
        sw.dataset.justSwiped='1'; setTimeout(()=>{ delete sw.dataset.justSwiped; },350); }
      cur=null; lock=null; };
    box.addEventListener('touchend',end); box.addEventListener('touchcancel',end);
    // tocco su una riga aperta (o appena trascinata): la richiude invece di aprire il movimento
    box.addEventListener('click',e=>{ const sw=e.target.closest('.swipe'); if(!sw || e.target.closest('.swdel')) return;
      if(sw.dataset.justSwiped || sw.classList.contains('open')){ e.preventDefault(); e.stopPropagation(); if(!sw.dataset.justSwiped){ sw.classList.remove('open'); sw.querySelector('.row').style.transform=''; } } },true);
    document.addEventListener('touchstart',e=>{ if(!e.target.closest('#movList')) closeAll(null); },{passive:true});
  })();
  let delArmed=false;
  onSave('mDel', async ()=>{
    const msg=$('mMsg'); if(!S.edit||!guard(msg)) return;
    if(!delArmed){ delArmed=true; $('mDel').textContent='Tocca di nuovo per eliminare'; setTimeout(()=>{ delArmed=false; $('mDel').textContent='Elimina'; },3000); return; }
    delArmed=false; $('mDel').textContent='Elimina';
    try{ const old=S.edit; await delMov(old); closeSheet('movSheet'); }
    catch(e){ say(msg,'Non eliminato. Riprova.',false); }
  });

  function openRic(r, presetCat){
    S.editRic=r||null; $('rsMsg').textContent='';
    const nm = r ? (r.categoria===NM || Number(r.ogniMesi)>1) : presetCat===NM; setRicMode(nm);
    $('rsTitle').textContent = nm ? (r ? 'Spesa non mensile' : 'Nuova spesa non mensile') : (r ? 'Modifica spesa fissa' : 'Nuova spesa fissa'); $('rsDel').hidden=!r;
    const rc=$('rCat'), okCat=id=>[...rc.options].some(o=>o.value===id), fb=okCat('libere')?'libere':(rc.options[0]||{}).value;
    $('rNome').value=r?r.nome:''; $('rImp').value=r?numIn(r.importo):''; rc.value = r ? (okCat(r.categoria)?r.categoria:fb) : (presetCat && okCat(presetCat) ? presetCat : (presetCat===NM ? fb : (rc.options[0]||{}).value));
    $('rVoce').value=r&&r.voce?r.voce:VOCI[0]; $('rVoceWrap').hidden=$('rCat').value!=='libere';
    $('rGiorno').value=String(r?r.giorno:1); $('rOgni').value=String(r ? r.ogniMesi||1 : (nm?12:1)); fillRDa(r?r.daMese:mk(todayISO())); accOptions($('rAcc'), r && r.conto!==undefined ? r.conto : defaultAcc()); $('rAttiva').checked = r ? r.attiva!==false : true; $('rPaid').checked=false; $('rMore').open=false; syncR();
    openSheet('ricSheet','rNome');
  }
  onSave('rsSave', async ()=>{
    const msg=$('rsMsg'); if(!guard(msg)) return;
    const nome=$('rNome').value.trim(), imp=parseAmt($('rImp').value);
    if(!nome) return say(msg,'Dai un nome alla spesa, ad esempio Affitto.',false);
    if(!(imp>0)) return say(msg,'Scrivi un importo maggiore di zero.',false);
    const toNM = Number($('rOgni').value)>1, cat = toNM ? NM : $('rCat').value;
    const body={nome, importo:r2(imp), categoria:cat, voce:cat==='libere'?$('rVoce').value:'', giorno:Number($('rGiorno').value), ogniMesi:Number($('rOgni').value), daMese:$('rDa').value, conto:$('rAcc').value, attiva:$('rAttiva').checked, aggiornato:new Date().toISOString()};
    $('rsSave').disabled=true;
    try{ if(S.editRic){ const {id,...old}=S.editRic; await db.collection('ricorrenti').doc(id).set({...old,...body}); if(old.categoria!==cat) await moveRicMovs(id, cat); } else { const ref=await db.collection('ricorrenti').add({...body, creato:new Date().toISOString()});
        if(!$('rPaidWrap').hidden && $('rPaid').checked){ const k=mk(todayISO()); await db.collection('movimenti').doc(`auto_${ref.id}_${k}`).set({...fixBody({...body,id:ref.id},k,body.importo), conto:'', metodo:'conto'}); } }
      const need=Math.ceil(monthlyFix(cat)), have=budget(cat);
      if(toNM){ if(RIC_RET) RIC_NOTE=`"${nome}" arriva ogni ${Number($('rOgni').value)===12?'anno':Number($('rOgni').value)+' mesi'}: l'ho messa in Spese non mensili.`; }
      else if(need>have){ await db.doc('impostazioni/piano').set({...(S.piano||{stipendio:0}), budget:{...((S.piano&&S.piano.budget)||{}), [cat]:need}, inizio:(S.piano&&S.piano.inizio)||S.month}); RIC_NOTE=`Budget portato a ${fmt0(need)} per coprire le spese fisse.`; }
      if(!RIC_RET) RIC_NOTE=''; closeSheet('ricSheet'); }
    catch(e){ say(msg,'Non salvato. Riprova.',false); } finally{ $('rsSave').disabled=false; }
  });
  let rDelArmed=false;
  onSave('rsDel', async ()=>{
    const msg=$('rsMsg'); if(!S.editRic||!guard(msg)) return;
    if(!rDelArmed){ rDelArmed=true; $('rsDel').textContent='Tocca di nuovo per eliminare'; setTimeout(()=>{ rDelArmed=false; $('rsDel').textContent='Elimina'; },3000); return; }
    rDelArmed=false; $('rsDel').textContent='Elimina';
    try{ await db.collection('ricorrenti').doc(S.editRic.id).delete(); closeSheet('ricSheet'); }catch(e){ say(msg,'Non eliminata. Riprova.',false); }
  });

  // ---------- boot ----------
  setStructure(ST); buildQCat(); buildAccs(); buildPlan(); buildSelects(); showSet(null);
  applySaldi(); applyPlan();
  const hashTab=(location.hash||'').slice(1); setTab(['mese','recap','confronto','conti','impostazioni'].includes(hashTab)?hashTab:'mese');
  let rz=null; try{ new ResizeObserver(()=>{ clearTimeout(rz); rz=setTimeout(()=>{ if(S.tab==='confronto') renderConfronto(); },120); }).observe($('chart')); }catch(e){}
  try{ let rp=null; new ResizeObserver(()=>{ clearTimeout(rp); rp=setTimeout(()=>{ if(S.tab==='conti') renderPat(); },120); }).observe($('patChart')); }catch(e){}

  // ---------- quick edit of a fixed expense ----------
  let FX=null;
  function openFix(r,k){
    FX={r,k}; $('fsMsg').textContent='';
    const m=fixMov(r,k), skip=ricSkipped(r,k);
    $('fsTitle').textContent=r.nome;
    $('fsInfo').textContent=`Di solito ${fmt(r.importo)}, il ${r.giorno} del mese. ${m?'Questo mese è già spuntata come pagata.':''}`;
    $('fsImpLb').textContent=`Importo di ${mLabel(k).toLowerCase()} (€)`;
    $('fsImp').value=numIn(m?m.importo:ricAmount(r,k));
    $('fsSkip').textContent = skip ? 'Ripristina questo mese' : 'Salta questo mese';
    $('fsMonth').disabled=skip; $('fsAll').disabled=skip;
    openSheet('fixSheet','fsImp');
  }
  async function saveRic(r, patch){ const {id,...rest}=r; await db.collection('ricorrenti').doc(id).set({...rest, ...patch, aggiornato:new Date().toISOString()}); }
  async function fixApply(mode){
    const msg=$('fsMsg'); if(!FX||!guard(msg)) return; const {r,k}=FX; const m=fixMov(r,k);
    const ov={...(r.override||{})};
    try{
      if(mode==='skip'){
        if(ricSkipped(r,k)){ const o={...ov[k]}; delete o.saltata; if(Object.keys(o).length) ov[k]=o; else delete ov[k]; await saveRic(r,{override:ov}); }
        else { ov[k]={...(ov[k]||{}), saltata:true}; await saveRic(r,{override:ov}); if(m){ await db.collection('movimenti').doc(m.id).delete(); await applyEffects(m,null); } }
      } else {
        const v=parseAmt($('fsImp').value); if(!(v>0)) return say(msg,'Scrivi un importo maggiore di zero.',false);
        if(mode==='month'){ ov[k]={...(ov[k]||{}), importo:r2(v)}; await saveRic(r,{override:ov}); }
        else { Object.keys(ov).forEach(x=>{ if(x>=k){ delete ov[x].importo; if(!Object.keys(ov[x]).length) delete ov[x]; } }); await saveRic(r,{importo:r2(v), override:ov}); }
        if(m){ const {id,...rest}=m; const nm={...rest, importo:r2(v), aggiornato:new Date().toISOString()}; await db.collection('movimenti').doc(id).set(nm); await applyEffects(m,nm); }
      }
      closeSheet('fixSheet');
    }catch(e){ say(msg,'Non salvato. Riprova.',false); }
  }
  onSave('fsMonth',()=>fixApply('month'));
  onSave('fsAll',()=>fixApply('all'));
  onSave('fsSkip',()=>fixApply('skip'));
  $('fsMore').addEventListener('click',()=>{ const r=FX&&FX.r; closeSheet('fixSheet'); if(r) setTimeout(()=>openRic(r),220); });

  // ---------- goal sheet ----------
  let GE=null;
  function fillEntro(sel){ const base=mk(todayISO()), ks=[]; for(let i=0;i<=72;i++) ks.push(shiftM(base,i)); if(sel&&!ks.includes(sel)) ks.unshift(sel); $('gEntro').replaceChildren(new Option('Nessuna scadenza',''), ...ks.map(k=>new Option(mLabel(k),k))); $('gEntro').value=sel||shiftM(base,12); }
  function openGoal(g){ GE=g||null; $('gMsg').textContent=''; $('gTitle').textContent=g?'Modifica obiettivo':'Nuovo obiettivo'; $('gDel').hidden=!g;
    $('gNome').value=g?g.nome:''; $('gTarget').value=g?numIn(g.target):''; $('gMessi').value=g?numIn(g.messi):''; $('gPiu').value=''; fillEntro(g?g.entro:''); if(g&&!g.entro) $('gEntro').value='';
    openSheet('goalSheet','gNome'); }
  $('goalAdd').addEventListener('click',()=>openGoal(null));
  const saveGoals = lista => db.doc('impostazioni/obiettivi').set({lista});
  onSave('gSave', async ()=>{
    const msg=$('gMsg'); if(!guard(msg)) return;
    const nome=$('gNome').value.trim(), target=parseAmt($('gTarget').value), messi=(parseAmt($('gMessi').value)||0)+(parseAmt($('gPiu').value)||0);
    if(!nome) return say(msg,'Dai un nome all\'obiettivo.',false);
    if(!(target>0)) return say(msg,'Scrivi quanto vuoi mettere da parte.',false);
    const g={id:GE?GE.id:Date.now().toString(36), nome, target:r2(target), messi:r2(Math.max(0,messi)), entro:$('gEntro').value||''};
    const lista = GE ? S.goals.map(x=>x.id===GE.id?g:x) : [...S.goals, g];
    try{ await saveGoals(lista); closeSheet('goalSheet'); }catch(e){ say(msg,'Non salvato. Riprova.',false); }
  });
  let gDelArmed=false;
  onSave('gDel', async ()=>{ const msg=$('gMsg'); if(!GE||!guard(msg)) return;
    if(!gDelArmed){ gDelArmed=true; $('gDel').textContent='Tocca di nuovo per eliminare'; setTimeout(()=>{ gDelArmed=false; $('gDel').textContent='Elimina'; },3000); return; }
    gDelArmed=false; $('gDel').textContent='Elimina';
    try{ await saveGoals(S.goals.filter(x=>x.id!==GE.id)); closeSheet('goalSheet'); }catch(e){ say(msg,'Non eliminato. Riprova.',false); } });

  // ---------- struttura: applicazione e editor ----------
  function applyStructure(st){
    setStructure(st);
    const title = ST.nome ? `Conti di ${ST.nome}` : 'I miei conti';
    $('appTitle').textContent = title; document.title = title;
    buildQCat(); buildAccs(); buildPlan(); buildSelects();
    if(document.activeElement!==$('pfNome')) $('pfNome').value = ST.nome||''; $('pfPrev').textContent = title;
    $('shOn').checked = sharing(); $('shName').value = (ST.divise&&ST.divise.nome)||''; $('shNameWrap').hidden = !$('shOn').checked;
    applySaldi(); applyPlan(); render();
  }
  const saveStructure = st => db.doc('impostazioni/struttura').set(JSON.parse(JSON.stringify(st)));
  const slug = t => (t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,24) || 'voce';
  const uniqueId = (base, taken) => { let id=slug(base), n=2; while(taken.includes(id)) id=slug(base)+'-'+(n++); return id; };
  function swatches(boxId, selected, onPick){ const box=$(boxId); box.replaceChildren(...Object.keys(COLORS).map(k=>{ const b=el('button',{type:'button',class:'swatch','aria-label':COLOR_NAMES[k]||k,title:COLOR_NAMES[k]||k,'aria-pressed':k===selected?'true':'false',style:`background:${colVar(k)}`}); b.addEventListener('click',()=>{ box.querySelectorAll('.swatch').forEach(x=>x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); onPick(k); }); return b; })); }
  function renderStructureLists(){
    // voci del piano
    renderPlan(); const cl=null; if(cl){ cl.replaceChildren(...ALLCATS.map(c=>{ const usedB=budget(c.id);
      return el('button',{class:'row',onclick:()=>openCat(c),style:c.archiviata?'opacity:.5':''},
        el('span',{class:'dot',style:`background:${colVar(c.colore)}`,text:c.nome.charAt(0).toUpperCase()}),
        el('span',{style:'min-width:0'}, el('div',{class:'t',text:c.nome}), el('div',{class:'s',text:[c.g==='risp'?'Risparmio':'Spesa', c.variabile?'varia molto':'', c.archiviata?'archiviata':'', c.desc].filter(Boolean).join(' · ')})),
        el('span',{class:'amt',text: S.piano ? fmt0(usedB)+'/mese' : ''})); })); }
    // voci libere
    const vl=$('voceList'); if(vl) vl.replaceChildren(...VOCI.map(v=>el('button',{class:'chip ico',onclick:()=>openVoce(v)}, ico(voceIcon(v),15), v))); renderVoceSug();
  }
  // profilo
  $('pfNome').addEventListener('input',()=>{ const n=$('pfNome').value.trim(); $('pfPrev').textContent = n?`Conti di ${n}`:'I miei conti'; });
  onSave('pfSave', async ()=>{ const m=$('pfMsg'); if(!guard(m)) return; try{ await saveStructure({...ST, nome:$('pfNome').value.trim()}); say(m,'Salvato.',true); }catch(e){ say(m,'Non salvato. Riprova.',false); } });
  // spese divise
  $('shOn').addEventListener('change',()=>{ $('shNameWrap').hidden=!$('shOn').checked; if($('shOn').checked && !$('shName').value) $('shName').value='Coinquilino'; });
  onSave('shSave', async ()=>{ const m=$('shMsg'); if(!guard(m)) return; try{ await saveStructure({...ST, divise:{attiva:$('shOn').checked, nome:$('shName').value.trim()||'Coinquilino'}}); say(m,'Salvato.',true); }catch(e){ say(m,'Non salvato. Riprova.',false); } });
  // voce del piano
  let CE=null, cG='spesa', cColor='blue', cIcon='';
  function renderIconPick(){ const box=$('cIco'); if(!box) return; const auto=catIcon({...(CE||{}), id:(CE&&CE.id)||'', nome:$('cNome').value||(CE&&CE.nome)||'', g:cG, icona:''});
    box.replaceChildren(el('button',{type:'button','aria-pressed':cIcon?'false':'true','aria-label':'Icona automatica',title:'Automatica',onclick:()=>{ cIcon=''; renderIconPick(); }}, ico(auto,18)),
      ...ICON_PICK.map(k=>el('button',{type:'button','aria-pressed':cIcon===k?'true':'false','aria-label':k,onclick:()=>{ cIcon=k; renderIconPick(); }}, ico(k,18)))); }
  const setCG = g => { cG=g; if(typeof renderIconPick==='function' && $('cIco')) setTimeout(renderIconPick); $('cSpesa').setAttribute('aria-pressed',g==='spesa'); $('cRisp').setAttribute('aria-pressed',g==='risp'); $('cVarWrap').hidden = g==='risp'; $('cDestWrap').hidden = g!=='risp'; };
  $('cNome').addEventListener('input',()=>{ if(!cIcon) renderIconPick(); });
  $('cSpesa').addEventListener('click',()=>setCG('spesa')); $('cRisp').addEventListener('click',()=>setCG('risp'));
  const useCount = id => ({ m:S.movs.filter(m=>m.categoria===id).length, r:S.ric.filter(r=>r.categoria===id&&r.attiva!==false).length });
  function openCat(c, note){
    if(c){ c = ALLCATS.find(x=>x.id===c.id) || c; }
    CE=c||null; $('cMsg').textContent=''; if(note) say($('cMsg'),note,true); $('cTitle').textContent = c?c.nome:'Nuova categoria';
    const isL = !!(c && c.id==='libere'); $('cAutoWrap').hidden=!isL; $('cAuto').checked = isL && libereAuto(); syncCAuto(); if(!$('cAuto').checked) $('cBudget').value = c ? numIn(budgetRaw(c.id)||'') : '';
    renderCatFix();
    $('cNome').value=c?c.nome:''; $('cDesc').value=c?c.desc:''; $('cVar').checked=!!(c&&c.variabile);
    cColor = c ? (c.colore||'gray') : Object.keys(COLORS).find(k=>!ALLCATS.some(x=>x.colore===k)) || 'gray';
    accOptions($('cDest'), c ? destOf(c) : '', 'Nessun conto'); swatches('cCol', cColor, k=>cColor=k); setCG(c?c.g:'spesa'); cIcon=(c&&c.icona)||''; renderIconPick();
    const isLib = c && c.id==='libere';
    $('cSpesa').disabled=isLib; $('cRisp').disabled=isLib;
    const used = c ? useCount(c.id) : {m:0,r:0};
    $('cDel').hidden = !c || isLib; $('cDel').textContent='Elimina'; cDelArmed=false;
    $('cArch').hidden = !c || isLib || (!c.archiviata && !used.m && !used.r); $('cArch').textContent = c && c.archiviata ? 'Ripristina' : 'Archivia';
    const info=$('cInfo'); info.hidden = !c || isLib || (!used.m && !used.r);
    if(!info.hidden){ const parts=[]; if(used.m) parts.push(`${used.m} ${used.m===1?'movimento':'movimenti'}`); if(used.r) parts.push(`${used.r} ${used.r===1?'spesa fissa':'spese fisse'}`);
      info.textContent = `Ha ${parts.join(' e ')}. Archivia la nasconde ma tiene lo storico; Elimina la toglie del tutto${used.m?' (i movimenti restano come "Categoria eliminata")':''}${used.r?' e mette in pausa le sue spese fisse':''}.`; }
    openSheet('catSheet', c ? null : 'cNome');
  }
  function syncCAuto(){ const on=!$('cAutoWrap').hidden && $('cAuto').checked; $('cBudget').disabled=on; if(on) $('cBudget').value=numIn(Math.round(libereRest())); }
  $('cAuto').addEventListener('change',()=>{ if(!$('cAuto').checked) $('cBudget').value=numIn(Math.round(libereRest())); syncCAuto(); });
  function renderCatFix(){
    const c=CE, isLib=c&&c.id==='libere';
    $('cVociSec').hidden = !isLib;
    $('cFixAdd').hidden = !c;
    if(!c){ $('cFixHint').textContent='Dopo aver scritto il nome puoi aggiungere le sue spese fisse.'; $('cFixList').replaceChildren(); $('cFixAdd').hidden=false; return; }
    const fx=S.ric.filter(r=>r.categoria===c.id).sort((a,z)=>(a.attiva===false)-(z.attiva===false)||a.giorno-z.giorno), mf=monthlyFix(c.id);
    $('cFixHint').textContent = fx.length ? `Ogni mese le ritrovi da spuntare nella sezione Mese${mf>0?` · in media ${fmt0(mf)} al mese`:''}.` : (isLib ? 'Di solito le spese libere non hanno spese fisse, ma puoi aggiungerne (es. un abbonamento).' : 'Spese che si ripetono, come affitto o abbonamenti: ogni mese le ritrovi da spuntare nella sezione Mese.');
    $('cFixList').replaceChildren(...fx.map(r=>{ const e=Math.max(1,Number(r.ogniMesi)||1); const when=e===1?`Ogni mese, il ${r.giorno}`:e===12?`Ogni anno, il ${r.giorno}`:`Ogni ${e} mesi, il ${r.giorno}`;
      return el('button',{class:'fxrow',type:'button',style:r.attiva===false?'opacity:.55':'',onclick:async ()=>{ if(!(await persistCat(false))) return; RIC_RET=c.id; closeSheet('catSheet',true); setTimeout(()=>openRic(r),220); }},
        el('span',{style:'min-width:0'}, el('div',{class:'t',text:r.nome}), el('div',{class:'s',text:when+(r.attiva===false?' · in pausa':'')})), el('b',{class:'num',text:fmt(r.importo)})); }));
  }
  $('cFixAdd').addEventListener('click',async ()=>{ if(!(await persistCat(false))) return; RIC_RET=CE.id; const id=CE.id; closeSheet('catSheet',true); setTimeout(()=>openRic(null,id),220); });

  $('catAdd').addEventListener('click',()=>openCat(null));
  async function persistCat(close){
    const m=$('cMsg'); if(!guard(m)) return false; const nome=$('cNome').value.trim(); if(!nome){ say(m,'Dai un nome alla categoria.',false); return false; }
    const data={nome, desc:$('cDesc').value.trim(), g:cG, colore:cColor, icona:cIcon, variabile:cG==='spesa'&&$('cVar').checked, contoDest: cG==='risp' ? $('cDest').value : ''};
    const newId = CE ? null : uniqueId(nome, ALLCATS.map(c=>c.id).concat(['stipendio','regalo','rimborso','extra','salute',NM]));
    let list = CE ? ST.categorie.map(c=>c.id===CE.id?{...c,...data}:c) : ST.categorie.slice();
    if(!CE){ const li=list.findIndex(c=>c.id==='libere'); const item={id:newId, ...data}; if(li>-1 && cG==='spesa') list.splice(li,0,item); else list.push(item); }
    const cid = CE ? CE.id : newId; const bv=parseAmt($('cBudget').value);
    const isL = cid==='libere', auto = isL && $('cAuto').checked;
    try{ await saveStructure({...ST, categorie:list});
      const cur=(S.piano&&S.piano.budget)||{}; const nb = isNaN(bv)?0:r2(bv);
      const base={...(S.piano||{stipendio:0}), inizio:(S.piano&&S.piano.inizio)||S.month, libereAuto: isL ? auto : (S.piano ? libereAuto() : true)};
      if(auto) await db.doc('impostazioni/piano').set({...base, budget:{...cur}});
      else if((cur[cid]||0)!==nb || !S.piano || (isL && libereAuto())) await db.doc('impostazioni/piano').set({...base, budget:{...cur, [cid]:nb}});
      if(!CE) CE = ALLCATS.find(c=>c.id===cid) || {...data, id:cid};
      if(close) closeSheet('catSheet'); return true; }
    catch(e){ say(m,'Non salvato. Riprova.',false); return false; }
  }
  onSave('cSave', ()=>persistCat(true));
  let cDelArmed=false;
  onSave('cArch', async ()=>{
    const m=$('cMsg'); if(!CE||!guard(m)) return;
    const list = ST.categorie.map(c=>c.id===CE.id?{...c,archiviata:!CE.archiviata}:c);
    try{ await saveStructure({...ST, categorie:list}); closeSheet('catSheet'); }catch(e){ say(m,'Non salvato. Riprova.',false); }
  });
  onSave('cDel', async ()=>{
    const m=$('cMsg'); if(!CE||!guard(m)) return;
    if(!cDelArmed){ cDelArmed=true; $('cDel').textContent='Tocca di nuovo per eliminare'; setTimeout(()=>{ cDelArmed=false; $('cDel').textContent='Elimina'; },3000); return; }
    cDelArmed=false; $('cDel').textContent='Elimina';
    const id=CE.id;
    try{
      await saveStructure({...ST, categorie:ST.categorie.filter(c=>c.id!==id)});
      if(S.piano && S.piano.budget && id in S.piano.budget){ const b={...S.piano.budget}; delete b[id]; await db.doc('impostazioni/piano').set({...S.piano, budget:b}); }
      for(const r of S.ric.filter(x=>x.categoria===id && x.attiva!==false)){ const {id:rid,...rest}=r; await db.collection('ricorrenti').doc(rid).set({...rest, attiva:false}); }
      closeSheet('catSheet');
    }catch(e){ say(m,'Non eliminata del tutto. Riprova.',false); }
  });
  // conti
  let AE=null, aColor='blue';
  function openAcc(c){
    AE=c||null; $('aMsg').textContent=''; $('aTitle').textContent = c?'Modifica conto':'Nuovo conto';
    $('aNome').value=c?c.nome:''; $('aDove').value=c?(c.dove||''):''; $('aSaldo').value=c?numIn(balances()[c.id]):''; $('aInv').checked=!!(c&&c.inv); const inf=c?invInfo(c):null; $('aVers').value=inf?numIn(inf.vers):''; syncAcc(); renderRett(); $('aGoal').value=c&&Number(c.obiettivo)>0?numIn(c.obiettivo):''; $('aCash').checked=!!(c&&c.contanti); $('aMain').checked = c ? (c.principale || (!CONTI.some(a=>a.principale) && defaultAcc()===c.id)) : !CONTI.length;
    aColor = c ? (c.colore||'gray') : Object.keys(COLORS).find(k=>!CONTI.some(x=>x.colore===k)) || 'gray';
    swatches('aCol', aColor, k=>aColor=k); $('aDel').hidden=!c; $('aDel').textContent='Elimina'; $('aMore').open=false;
    openSheet('accSheet', c ? 'aSaldo' : 'aNome'); if(c && !TOUCH) setTimeout(()=>{ try{ $('aSaldo').select(); }catch(e){} },80);
  }
  $('accAdd').addEventListener('click',()=>openAcc(null));
  function syncAcc(){ const inv=$('aInv').checked; $('aSaldoLb').textContent = inv ? 'Valore attuale (€)' : 'Saldo attuale (€)'; $('aVersWrap').hidden=!inv || !S.basi;
    const h=$('aSaldoHint'); h.hidden = !AE || !S.basi; h.textContent = inv ? 'Quando cambi il valore, la differenza viene registrata come rendimento. I versamenti li segni come trasferimenti o con la categoria di risparmio.' : 'Il saldo si calcola dai movimenti. Se in banca vedi un importo diverso, scrivilo qui: la differenza viene registrata a parte, così sai quanto ti è sfuggito.'; }
  $('aInv').addEventListener('change',syncAcc);
  function renderRett(){ const list=AE&&S.basi ? rettOf(AE.id) : []; $('aRettWrap').hidden=!list.length;
    $('aRett').replaceChildren(...list.slice(0,12).map(r=>{ let armed=false; const del=el('button',{type:'button',class:'btn sm dan'},'Elimina');
      del.addEventListener('click',async()=>{ if(!armed){ armed=true; del.textContent='Conferma'; setTimeout(()=>{ armed=false; del.textContent='Elimina'; },3000); return; }
        try{ await db.doc('impostazioni/basi').set({...S.basi, rettifiche:S.basi.rettifiche.filter(x=>x.id!==r.id)}); $('aSaldo').value=numIn(balances()[AE.id]); SNAP.accSheet=snapOf('accSheet'); renderRett(); }catch(e){ say($('aMsg'),'Non eliminata. Riprova.',false); } });
      return el('div',{class:'rrow'}, el('span',{}, el('b',{class:'num',text:signed(r.importo)}), el('small',{text:` · ${new Date(r.data+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'short',year:'numeric'})} · ${AE.inv?'valore':'saldo'} ${fmtS(r.saldo)}`})), del); })); }
  onSave('aSave', async ()=>{
    const m=$('aMsg'); if(!guard(m)) return; const nome=$('aNome').value.trim(); if(!nome) return say(m,'Dai un nome al conto.',false);
    const saldo=parseAmt($('aSaldo').value), goal=parseAmt($('aGoal').value), cash=$('aCash').checked, main=$('aMain').checked;
    const inv=$('aInv').checked, vers=parseAmt($('aVers').value);
    const data={nome, dove:$('aDove').value.trim(), colore:aColor, obiettivo:goal>0?r2(goal):0, contanti:cash, principale:main, investimento:inv};
    const id = AE ? AE.id : uniqueId(nome, CONTI.map(c=>c.id).concat(['aggiornato']));
    let list = AE ? ST.conti.map(c=>c.id===id?{...c,...data}:c) : [...(ST.conti||[]), {id, ...data}];
    if(cash) list = list.map(c=>c.id===id?c:{...c, contanti:false});
    if(main) list = list.map(c=>c.id===id?c:{...c, principale:false});
    try{
      if(inv && S.basi && !isNaN(vers)){ const contrib=movEffects(S.movs, todayISO())[id]||0; list=list.map(c=>c.id===id?{...c, versatoBase:r2(vers-contrib)}:c); }
      await saveStructure({...ST, conti:list});
      if(!isNaN(saldo)){
        if(!S.basi) await db.doc('impostazioni/saldi').set({...(S.saldi||{}), [id]:r2(saldo), aggiornato:new Date().toISOString()});
        else if(!AE){ const e=movEffects(S.movs, todayISO())[id]||0; await db.doc('impostazioni/basi').set({...S.basi, iniziali:{...(S.basi.iniziali||{}), [id]:r2(saldo-e)}}); }
        else if(Math.abs(saldo-(balances()[id]||0))>=0.005){ const add=await addRettifiche([{conto:id, saldo}]); if(add[0]) toast(`${nome}: registrata una differenza di ${signed(add[0].importo)}${inv?' (rendimento)':''}`); }
      }
      closeSheet('accSheet');
    }catch(e){ say(m,'Non salvato. Riprova.',false); }
  });
  let aDelArmed=false;
  onSave('aDel', async ()=>{
    const m=$('aMsg'); if(!AE||!guard(m)) return;
    if(!aDelArmed){ aDelArmed=true; $('aDel').textContent='Tocca di nuovo per eliminare'; setTimeout(()=>{ aDelArmed=false; $('aDel').textContent='Elimina'; },3000); return; }
    aDelArmed=false;
    try{ await saveStructure({...ST, conti:ST.conti.filter(c=>c.id!==AE.id)}); if(!S.basi){ const sd={...(S.saldi||{})}; delete sd[AE.id]; await db.doc('impostazioni/saldi').set(sd); } closeSheet('accSheet'); }
    catch(e){ say(m,'Non eliminato. Riprova.',false); }
  });
  // voci libere
  async function addVoce(raw){
    const m=$('voceMsg'); if(!guard(m)) return; const v=String(raw||'').trim(); if(!v) return;
    if(VOCI.some(x=>normT(x)===normT(v))) return say(m,'Questa sottocategoria c\'è già.',false);
    const cat=VOCI_CAT.find(x=>normT(x[0])===normT(v)); const name = cat ? cat[0] : v;
    try{ await saveStructure({...ST, voci:[...VOCI.filter(x=>x!=='Altro'), name, ...(VOCI.includes('Altro')?['Altro']:[])]}); $('voceNew').value='';
      say(m, voceIcon(name)==='tag' ? `"${name}" aggiunta con un'icona generica.` : `"${name}" aggiunta.`, true); }catch(e){ say(m,'Non salvata. Riprova.',false); }
  }
  onSave('voceAdd', ()=>addVoce($('voceNew').value));
  // set allargato: sottocategorie pronte con la loro icona, da aggiungere solo se servono
  function renderVoceSug(){ const box=$('voceSug'); if(!box) return; const have=new Set(VOCI.map(normT));
    const q=normT($('voceNew').value.trim()); const list=VOCI_CAT.filter(x=>!have.has(normT(x[0])) && (!q || normT(x[0]).includes(q) || x[2].some(k=>k.includes(q) || q.includes(k))));
    $('voceSugN').textContent = q ? (list.length ? `${list.length} che corrispondono a "${$('voceNew').value.trim()}"` : 'Nessuna pronta: Aggiungi la crea con icona generica') : `${list.length} disponibili, con icona`;
    if(q && list.length) $('voceSugW').open=true;
    box.replaceChildren(...list.map(x=>el('button',{class:'chip ico add',type:'button',onclick:()=>addVoce(x[0]),'aria-label':`Aggiungi ${x[0]}`}, ico(x[1],15), x[0]))); }
  $('voceNew').addEventListener('input', renderVoceSug);
  $('voceNew').addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); $('voceAdd').click(); } });
  let VE=null;
  function openVoce(v){ VE=v; $('vMsg').textContent=''; $('vTitle').textContent=v; $('vNome').value=v;
    const n=S.movs.filter(m=>m.categoria==='libere'&&m.voce===v).length;
    $('vInfo').textContent = n ? `È usata in ${n} ${n===1?'movimento':'movimenti'}: se la rinomini, vengono aggiornati anche quelli. Se la elimini, restano con il vecchio nome.` : 'Non è usata in nessun movimento.';
    openSheet('voceSheet','vNome'); }
  onSave('vSave', async ()=>{
    const m=$('vMsg'); if(!VE||!guard(m)) return; const v=$('vNome').value.trim(); if(!v) return say(m,'Scrivi un nome.',false);
    if(v!==VE && VOCI.some(x=>x.toLowerCase()===v.toLowerCase())) return say(m,'Esiste già una sottocategoria con questo nome.',false);
    $('vSave').disabled=true;
    try{
      await saveStructure({...ST, voci:VOCI.map(x=>x===VE?v:x)});
      for(const mv of S.movs.filter(x=>x.categoria==='libere'&&x.voce===VE)){ const {id,...rest}=mv; await db.collection('movimenti').doc(id).set({...rest, voce:v}); }
      for(const r of S.ric.filter(x=>x.voce===VE)){ const {id,...rest}=r; await db.collection('ricorrenti').doc(id).set({...rest, voce:v}); }
      closeSheet('voceSheet');
    }catch(e){ say(m,'Non salvato del tutto. Riprova.',false); } finally{ $('vSave').disabled=false; }
  });
  let vDelArmed=false;
  onSave('vDel', async ()=>{
    const m=$('vMsg'); if(!VE||!guard(m)) return;
    if(VOCI.length<=1) return say(m,'Serve almeno una sottocategoria.',false);
    if(!vDelArmed){ vDelArmed=true; $('vDel').textContent='Tocca di nuovo per eliminare'; setTimeout(()=>{ vDelArmed=false; $('vDel').textContent='Elimina'; },3000); return; }
    vDelArmed=false; $('vDel').textContent='Elimina';
    try{ await saveStructure({...ST, voci:VOCI.filter(x=>x!==VE)}); closeSheet('voceSheet'); }catch(e){ say(m,'Non eliminata. Riprova.',false); }
  });

  // ---------- nascondi importi ----------
  function applyPriv(){ document.body.classList.toggle('priv',PRIV);
    document.querySelectorAll('[data-eye]').forEach(b=>{ b.setAttribute('aria-pressed',PRIV?'true':'false'); const l=PRIV?'Mostra saldi ed entrate':'Nascondi saldi ed entrate'; b.setAttribute('aria-label',l); b.title=l; }); }
  document.querySelectorAll('[data-eye]').forEach(b=>b.addEventListener('click',()=>{ PRIV=!PRIV; try{ localStorage.setItem('conti-privacy',PRIV?'1':'0'); }catch(e){} applyPriv(); render(); applySaldi(); renderStructureLists(); }));
  applyPriv();

  // ---------- avviso in basso con Annulla ----------
  let toastTimer=null, toastUndo=null;
  function toast(text, undo){ const t=$('toast'); $('toastT').textContent=text; toastUndo=undo||null; $('toastUndo').hidden=!undo; t.hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>{ t.hidden=true; toastUndo=null; }, undo?6000:2600); }
  $('toastUndo').addEventListener('click', async ()=>{ const u=toastUndo; $('toast').hidden=true; toastUndo=null; if(u){ try{ await u(); toast('Annullato'); }catch(e){ status('Non sono riuscito ad annullare. Riprova.',true); } } });

  // ---------- configurazione guidata ----------
  let WS=1;
  function wShow(n){ WS=n; document.querySelectorAll('#setup [data-step]').forEach(sec=>sec.hidden = Number(sec.dataset.step)!==n); document.querySelectorAll('#setup .dots i').forEach((d,i)=>d.classList.toggle('on', i<n));
    $('wBack').style.visibility = n>1 && n<4 ? '' : 'hidden'; $('wNext').textContent = n===3 ? 'Crea il mio piano' : n===4 ? 'Inizia' : 'Avanti'; $('wSkip').hidden = n===4; $('wMsg').textContent='';
    if(n===4) wSummary(); setTimeout(()=>{ const f=document.querySelector(`#setup [data-step="${n}"] input`); if(f && n<4) f.focus(); },60); }
  const wv = id => { const v=parseAmt($(id).value); return isNaN(v)||v<0 ? 0 : r2(v); };
  function wSummary(){ const st=wv('w1Stip'), fixed=wv('w3Aff')+wv('w3Bol')+wv('w3Net')+wv('w3Abb'), risp=wv('w3Risp'), lib=Math.max(0,st-fixed-risp);
    $('w4Lib').textContent = fmt0(lib) + ' al mese';
    const rows=[['Stipendio',st],['Casa (affitto e internet)',wv('w3Aff')+wv('w3Net')],['Bollette',wv('w3Bol')],['Abbonamenti',wv('w3Abb')],['Risparmio',risp]].filter(r=>r[1]>0||r[0]==='Stipendio');
    $('w4List').replaceChildren(...rows.map(([n,v])=>el('div',{}, el('span',{text:n}), el('b',{class:'num',text:fmt0(v)})))); }
  async function wFinish(){
    const k=mk(todayISO()), now=new Date().toISOString();
    const nome=$('w1Nome').value.trim(), st=wv('w1Stip'), aff=wv('w3Aff'), bol=wv('w3Bol'), net=wv('w3Net'), abb=wv('w3Abb'), risp=wv('w3Risp');
    const cats = ST.categorie.slice(); if(abb>0 && !cats.some(c=>c.id==='abbonamenti')) cats.splice(Math.max(0,cats.findIndex(c=>c.id==='libere')),0,{id:'abbonamenti', nome:'Abbonamenti', desc:'Palestra, streaming, app', g:'spesa', colore:'pink'});
    const acc = (ST.conti||[]).map(a=>a.id==='conto' ? {...a, nome:$('w2Nome').value.trim()||'Conto corrente', principale:true} : a);
    await saveStructure({...ST, nome, categorie:cats, conti:acc, setupDone:true});
    await db.doc('impostazioni/piano').set({stipendio:st, budget:{casa:r2(aff+net), bollette:bol, abbonamenti:abb, risparmio:risp}, inizio:k, libereAuto:true});
    if(S.basi) await db.doc('impostazioni/basi').set({...S.basi, iniziali:{...(S.basi.iniziali||{}), conto:wv('w2Saldo'), contanti:wv('w2Cash')}, allineato:now});
    else await db.doc('impostazioni/saldi').set({...(S.saldi||{}), conto:wv('w2Saldo'), contanti:wv('w2Cash'), aggiornato:now});
    const fx=[['Affitto',aff,'casa'],['Internet e telefono',net,'casa'],['Abbonamenti',abb,'abbonamenti']].filter(x=>x[1]>0);
    for(const [n,v,cat] of fx){ const body={nome:n, importo:v, categoria:cat, voce:'', giorno:1, ogniMesi:1, daMese:k, conto:'conto', attiva:true, creato:now};
      const ref=await db.collection('ricorrenti').add(body);
      if($('w3Paid').checked) await db.collection('movimenti').doc(`auto_${ref.id}_${k}`).set({...fixBody({...body,id:ref.id},k,v), conto:'', metodo:'conto'}); }
  }
  onSave('wNext', async ()=>{
    if(WS===1 && !(wv('w1Stip')>0)) return say($('wMsg'),'Scrivi quanto guadagni al mese, anche più o meno.',false);
    if(WS<3) return wShow(WS+1);
    if(WS===3){ $('wNext').disabled=true; try{ await wFinish(); wShow(4); }catch(e){ say($('wMsg'),'Non sono riuscito a salvare. Controlla la connessione e riprova.',false); } finally{ $('wNext').disabled=false; } return; }
    $('setup').hidden=true; setTab('mese');
  });
  $('wBack').addEventListener('click',()=>{ if(WS>1) wShow(WS-1); });
  onSave('wSkip', async ()=>{ try{ await saveStructure({...ST, setupDone:true}); }catch(e){} $('setup').hidden=true; goSet('piano'); });
  function maybeSetup(){ if(S.ready && S.hasStruct && ST.setupDone===false && $('setup').hidden && !S.setupShown){ S.setupShown=true; $('setup').hidden=false; wShow(1); } else openFromLink(); }

  // ---------- Supabase: accesso e dati ----------
  $('impJson').addEventListener('click',()=>$('impFile').click());
  $('impFile').addEventListener('change', async ()=>{
    const m=$('expMsg'), f=$('impFile').files[0]; $('impFile').value=''; if(!f) return;
    if(!db){ say(m,'Accedi prima di importare.',false); return; }
    try{ const obj=JSON.parse(await f.text()); const n=await db.importBackup(obj); say(m,`Importati ${n} elementi.`,true); }
    catch(e){ say(m,'Importazione non riuscita: controlla che sia un backup di Conti.',false); }
  });
  const cfg = window.CONTI_CONFIG || {};
  let client=null;
  function showGate(text){ $('gate').hidden=false; $('fab').hidden=true; document.querySelector('nav.dock').hidden=true; if(text) $('gateText').textContent=text; }
  const configured = cfg.supabaseUrl && cfg.supabaseAnonKey && !/INSERISCI/.test(cfg.supabaseUrl+cfg.supabaseAnonKey);
  if(!window.supabase || !configured){
    showGate(!configured ? 'Manca la configurazione: inserisci URL e chiave di Supabase nel file config.js.' : 'Non riesco a caricare la libreria di Supabase. Controlla la connessione e riapri l\'app.');
    $('loginForm').hidden = !configured;
  } else {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth:{ persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } });
    if(client.auth.onAuthStateChange) client.auth.onAuthStateChange((ev, session)=>{ if(ev==='PASSWORD_RECOVERY' && session){ if(!started) start(session.user); setTimeout(()=>{ goSet('account'); const p=$('pw1'); p.scrollIntoView({block:'center'}); p.focus(); say($('accountMsg'),'Scegli una nuova password qui sopra e tocca Cambia password.',true); },400); } });
    $('lForgot').addEventListener('click', async ()=>{ const m=$('lMsg'), email=$('lEmail').value.trim(); if(!email) return say(m,'Scrivi prima la tua email qui sopra.',false);
      try{ const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo: location.origin+location.pathname}); if(error) throw error; say(m,'Ti ho mandato un\'email con il link per scegliere una nuova password.',true); }catch(e){ say(m,'Non sono riuscito a mandare l\'email. Riprova tra qualche minuto.',false); } });
    $('loginForm').addEventListener('submit', async e=>{
      e.preventDefault(); const m=$('lMsg'); const email=$('lEmail').value.trim(), password=$('lPass').value;
      if(!email || !password){ say(m,'Inserisci email e password.',false); return; }
      $('lBtn').disabled=true; say(m,'Accesso in corso…',true);
      try{ const {data,error}=await client.auth.signInWithPassword({email,password}); if(error) throw error; $('lPass').value=''; m.textContent=''; start(data.user); }
      catch(err){ say(m, /invalid/i.test(err&&err.message||'') ? 'Email o password non corrette.' : 'Accesso non riuscito. Controlla la connessione e riprova.', false); }
      finally{ $('lBtn').disabled=false; }
    });
    onSave('pwSave', async ()=>{ const m=$('accountMsg'); const a=$('pw1').value, b=$('pw2').value;
      if(a.length<8) return say(m,'La password deve avere almeno 8 caratteri.',false); if(a!==b) return say(m,'Le due password non coincidono.',false);
      $('pwSave').disabled=true; try{ const {error}=await client.auth.updateUser({password:a}); if(error) throw error; $('pw1').value=''; $('pw2').value=''; say(m,'Password cambiata.',true); }
      catch(e){ say(m, /same|different/i.test(e&&e.message||'') ? 'Scegli una password diversa da quella attuale.' : 'Non sono riuscito a cambiarla. Riprova.', false); } finally{ $('pwSave').disabled=false; } });
    $('logoutBtn').addEventListener('click', async ()=>{ try{ if(db && db.saving()){ await db.flush(); }
      if(db && db.saving() && !confirm(`${db.pending()} modifiche non sono ancora arrivate al server (sei offline). Se esci adesso le perdi. Uscire comunque?`)) return;
      if(db) db.clearLocal(); await client.auth.signOut(); }catch(e){} location.reload(); });
    client.auth.getSession().then(({data})=>{ if(data && data.session) start(data.session.user); else showGate(); }).catch(()=>showGate());
  }

  let started=false, structWriting=false;
  // chi aveva già dati prima di questo aggiornamento tiene le sue voci e i suoi conti
  const isLegacy = () => !!(S.piano || S.saldi || S.movs.length || S.ric.length);
  async function ensureStructure(){ if(!db || !S.ready || S.hasStruct || structWriting) return; structWriting=true; try{ await saveStructure(isLegacy()?legacyStructure(S.saldi):freshStructure()); }catch(e){} finally{ structWriting=false; } }
  // senza rete: si continua a usare l'app, le modifiche restano in coda sul telefono e partono appena torna la connessione
  function queueStatus(q){ const s=$('status');
    if(q.offline){ status(q.pending ? `Sei offline · ${q.pending} ${q.pending===1?'modifica salvata':'modifiche salvate'} sul telefono: le invio appena torna la rete.` : 'Sei offline: vedi i dati salvati sul telefono. Quello che inserisci parte appena torna la rete.'); s.classList.add('offline'); }
    else if(s.classList.contains('offline')){ status(''); s.classList.remove('offline'); } }
  async function syncNow(silent, full){
    if(!db) return;
    try{ const r=await db.refresh(full?{full:true}:undefined); const first=!S.ready; S.ready=true; ensureStructure(); if(first || r.changed) render(); maybeSetup(); if(!silent) say($('accountMsg'),'Dati aggiornati.',true); queueStatus({offline:false, pending:db.pending()}); }
    catch(e){ if(!db.hasData()){ status('Non riesco a raggiungere il database. Controlla la connessione.',true); } else queueStatus({offline:true, pending:db.pending()}); }
  }
  function start(user){
    if(started) return; started=true;
    $('gate').hidden=true; $('fab').hidden=false; document.querySelector('nav.dock').hidden=false; $('accEmail').textContent=user.email||'';
    db = window.ContiStore.createStore(client, user.id, { onQueue: queueStatus, onError: ()=>{ status('Il server ha rifiutato una modifica, che è stata annullata. Se succede ancora, esci e rientra.', true); setTimeout(()=>{ if($('status').classList.contains('err')) status(''); },8000); } });
    db.collection('movimenti').onSnapshot(snap=>{
      S.movs = snap.docs.map(d=>({id:d.id, ...d.data()})).filter(m=>typeof m.data==='string'&&m.data.length>=10).map(m=>({...m, mese:m.mese||m.data.slice(0,7), importo:Number(m.importo)||0, descrizione:m.descrizione||catName(m.categoria)}));
      S.movReady=true; render();
    });
    db.collection('ricorrenti').onSnapshot(snap=>{ S.ric = snap.docs.map(d=>({id:d.id, ...d.data()})).filter(r=>r&&r.nome); S.ricReady=true; render(); });
    db.doc('impostazioni/piano').onSnapshot(s=>{ S.piano=s.exists?s.data():null; render(); applyPlan(); });
    db.doc('impostazioni/saldi').onSnapshot(s=>{ S.saldi=s.exists?s.data():null; applySaldi(); applyPlan(); });
    db.doc('impostazioni/backup').onSnapshot(s=>{ S.bkAuto=s.exists?s.data():null; renderBackup(); });
    db.doc('impostazioni/basi').onSnapshot(s=>{ S.basi=s.exists?s.data():null; applySaldi(); migrateBasi(); });
    db.doc('impostazioni/obiettivi').onSnapshot(s=>{ const d=s.exists?s.data():null; S.goals=d&&Array.isArray(d.lista)?d.lista:[]; renderGoals(); });
    db.doc('impostazioni/struttura').onSnapshot(s=>{ S.hasStruct=s.exists; if(s.exists) applyStructure(s.data()); else applyStructure(isLegacy()?legacyStructure(S.saldi):freshStructure()); ensureStructure(); maybeSetup(); });
    syncNow(true);
    document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') syncNow(true); });
    setInterval(()=>{ if(document.visibilityState==='visible') syncNow(true); }, 60000);
    window.addEventListener('online',()=>syncNow(true));
    $('refreshBtn').addEventListener('click',()=>syncNow(false,true));
  }
  // fogli: maniglia in alto e trascinamento verso il basso per chiudere (con conferma se ci sono modifiche)
  document.querySelectorAll('.overlay .sheet').forEach(sh=>{
    const ov=sh.parentElement; const g=el('div',{class:'grab','aria-hidden':'true'}); sh.prepend(g);
    let y0=null, dy=0, t0=0;
    const start=e=>{ if(!TOUCH || e.target.closest('button,input,select,a')) return; y0=e.touches[0].clientY; dy=0; t0=Date.now(); sh.style.transition='none'; };
    const move=e=>{ if(y0==null) return; dy=Math.max(0,e.touches[0].clientY-y0); sh.style.transform=`translateY(${dy}px)`; if(dy>4) e.preventDefault(); };
    const end=()=>{ if(y0==null) return; const fast = dy>60 && (Date.now()-t0)<250; y0=null; sh.style.transition=''; sh.style.transform='';
      if(dy>120 || fast) requestClose(ov.id); };
    [g, sh.querySelector('.sh-head')].forEach(h=>{ if(!h) return; h.addEventListener('touchstart',start,{passive:true}); h.addEventListener('touchmove',move,{passive:false}); h.addEventListener('touchend',end); h.addEventListener('touchcancel',end); });
  });
  if('serviceWorker' in navigator && location.protocol==='https:'){
    // quando arriva una versione nuova dell'app, la pagina si ricarica da sola una volta
    const hadSW = !!navigator.serviceWorker.controller; let reloaded=false;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(!hadSW || reloaded) return; reloaded=true; if(!document.querySelector('.overlay.show')) location.reload(); });
    navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{ document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') r.update().catch(()=>{}); }); }).catch(()=>{}); }
})();
