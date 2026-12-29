(function(){
'use strict';
const icons={"Activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","Axis3d":"<path d=\"M4 4v16h16\"/><path d=\"m4 20 7-7\"/>","BetweenHorizontalStart":"<rect width=\"13\" height=\"7\" x=\"8\" y=\"3\" rx=\"1\"/><path d=\"m2 9 3 3-3 3\"/><rect width=\"13\" height=\"7\" x=\"8\" y=\"14\" rx=\"1\"/>","Blocks":"<rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><path d=\"M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3\"/>","BookA":"<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/><path d=\"m8 13 4-7 4 7\"/><path d=\"M9.1 11h5.7\"/>","BookMarked":"<path d=\"M10 2v8l3-3 3 3V2\"/><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","BookOpenCheck":"<path d=\"M12 21V7\"/><path d=\"m16 12 2 2 4-4\"/><path d=\"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3\"/>","BookOpenText":"<path d=\"M12 7v14\"/><path d=\"M16 12h2\"/><path d=\"M16 8h2\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/><path d=\"M6 12h2\"/><path d=\"M6 8h2\"/>","Bookmark":"<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\"/>","Box":"<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\"/><path d=\"m3.3 7 8.7 5 8.7-5\"/><path d=\"M12 22V12\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","ChartLine":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>","ChartNoAxesColumn":"<line x1=\"18\" x2=\"18\" y1=\"20\" y2=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"20\" y2=\"4\"/><line x1=\"6\" x2=\"6\" y1=\"20\" y2=\"14\"/>","ChartNoAxesCombined":"<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>","ChartSpline":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","Circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/>","CircleCheck":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","CircleCheckBig":"<path d=\"M21.801 10A10 10 0 1 1 17 3.335\"/><path d=\"m9 11 3 3L22 4\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","CircleX":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","ClipboardList":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","CloudDownload":"<path d=\"M12 13v8l-4-4\"/><path d=\"m12 21 4-4\"/><path d=\"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284\"/>","Command":"<path d=\"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3\"/>","Dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>","Download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","DraftingCompass":"<path d=\"m12.99 6.74 1.93 3.44\"/><path d=\"M19.136 12a10 10 0 0 1-14.271 0\"/><path d=\"m21 21-2.16-3.84\"/><path d=\"m3 21 8.02-14.26\"/><circle cx=\"12\" cy=\"5\" r=\"2\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","EyeOff":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","FilePenLine":"<path d=\"m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2\"/><path d=\"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/><path d=\"M8 18h1\"/>","FileSearch":"<path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3\"/><path d=\"m9 18-1.5-1.5\"/><circle cx=\"5\" cy=\"14\" r=\"3\"/>","FileText":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","FileWarning":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","FilterX":"<path d=\"M13.013 3H2l8 9.46V19l4 2v-8.54l.9-1.055\"/><path d=\"m22 3-5 5\"/><path d=\"m17 3 5 5\"/>","FlaskConical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","FlaskRound":"<path d=\"M10 2v6.292a7 7 0 1 0 4 0V2\"/><path d=\"M5 15h14\"/><path d=\"M8.5 2h7\"/>","FlipHorizontal2":"<path d=\"m3 7 5 5-5 5V7\"/><path d=\"m21 7-5 5 5 5V7\"/><path d=\"M12 20v2\"/><path d=\"M12 14v2\"/><path d=\"M12 8v2\"/><path d=\"M12 2v2\"/>","Grid2x2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","HardDrive":"<line x1=\"22\" x2=\"2\" y1=\"12\" y2=\"12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><line x1=\"6\" x2=\"6.01\" y1=\"16\" y2=\"16\"/><line x1=\"10\" x2=\"10.01\" y1=\"16\" y2=\"16\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","Layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","Layers3":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","LayoutDashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","LayoutGrid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\"/><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\"/>","LibraryBig":"<rect width=\"8\" height=\"18\" x=\"3\" y=\"3\" rx=\"1\"/><path d=\"M7 3v18\"/><path d=\"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z\"/>","Lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>","ListChecks":"<path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>","ListOrdered":"<path d=\"M10 12h11\"/><path d=\"M10 18h11\"/><path d=\"M10 6h11\"/><path d=\"M4 10h2\"/><path d=\"M4 6h1v4\"/><path d=\"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1\"/>","ListTree":"<path d=\"M21 12h-8\"/><path d=\"M21 6H8\"/><path d=\"M21 18h-8\"/><path d=\"M3 6v4c0 1.1.9 2 2 2h3\"/><path d=\"M3 10v6c0 1.1.9 2 2 2h3\"/>","Maximize2":"<polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" x2=\"14\" y1=\"3\" y2=\"10\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>","Menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>","Moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","MousePointer2":"<path d=\"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z\"/>","Move3d":"<path d=\"M5 3v16h16\"/><path d=\"m5 19 6-6\"/><path d=\"m2 6 3-3 3 3\"/><path d=\"m18 16 3 3-3 3\"/>","MoveDiagonal2":"<path d=\"M19 13v6h-6\"/><path d=\"M5 11V5h6\"/><path d=\"m5 5 14 14\"/>","Network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>","NotebookPen":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/>","NotebookText":"<path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M9.5 8h5\"/><path d=\"M9.5 12H16\"/><path d=\"M9.5 16H14\"/>","Orbit":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"19\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/><path d=\"M10.4 21.9a10 10 0 0 0 9.941-15.416\"/><path d=\"M13.5 2.1a10 10 0 0 0-9.841 15.416\"/>","PanelsTopLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>","PauseCircle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"10\" x2=\"10\" y1=\"15\" y2=\"9\"/><line x1=\"14\" x2=\"14\" y1=\"15\" y2=\"9\"/>","PenLine":"<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/>","PencilLine":"<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/><path d=\"m15 5 3 3\"/>","Pentagon":"<path d=\"M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z\"/>","Play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","PlayCircle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"10 8 16 12 10 16 10 8\"/>","Presentation":"<path d=\"M2 3h20\"/><path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\"/><path d=\"m7 21 5-5 5 5\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","Repeat2":"<path d=\"m2 9 3-3 3 3\"/><path d=\"M13 18H7a2 2 0 0 1-2-2V6\"/><path d=\"m22 15-3 3-3-3\"/><path d=\"M11 6h6a2 2 0 0 1 2 2v10\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","Rows3":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M21 9H3\"/><path d=\"M21 15H3\"/>","Ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/>","ScanSearch":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m16 16-1.9-1.9\"/>","ScrollText":"<path d=\"M15 12h-5\"/><path d=\"M15 8h-5\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","Search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","SearchX":"<path d=\"m13.5 8.5-5 5\"/><path d=\"m8.5 8.5 5 5\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","Settings2":"<path d=\"M20 7h-9\"/><path d=\"M14 17H5\"/><circle cx=\"17\" cy=\"17\" r=\"3\"/><circle cx=\"7\" cy=\"7\" r=\"3\"/>","Shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>","Signpost":"<path d=\"M12 13v8\"/><path d=\"M12 3v3\"/><path d=\"M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-1.387-.56l-2.306-2.22a1 1 0 0 1 0-1.44l2.306-2.22A2 2 0 0 1 6 6z\"/>","Split":"<path d=\"M16 3h5v5\"/><path d=\"M8 3H3v5\"/><path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\"/><path d=\"m15 9 6-6\"/>","SquareFunction":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><path d=\"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3\"/><path d=\"M9 11.2h5.7\"/>","Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Table2":"<path d=\"M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18\"/>","Target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","Timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>","TriangleAlert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","Undo2":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>","Upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>","Waypoints":"<circle cx=\"12\" cy=\"4.5\" r=\"2.5\"/><path d=\"m10.2 6.3-3.9 3.9\"/><circle cx=\"4.5\" cy=\"12\" r=\"2.5\"/><path d=\"M7 12h10\"/><circle cx=\"19.5\" cy=\"12\" r=\"2.5\"/><path d=\"m13.8 17.7 3.9-3.9\"/><circle cx=\"12\" cy=\"19.5\" r=\"2.5\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","ZoomIn":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","ZoomOut":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>"};
'use strict';
const $=(selector,node=document)=>node.querySelector(selector), $$=(selector,node=document)=>Array.from(node.querySelectorAll(selector));
const DATA=window.MATRIX_DATA,{chapters:CH,lessons:LS,docs:DOC,exams:EX,drills:DR,labs:LAB}=DATA;
const QS=LS.flatMap(l=>l.tests), lookup=(arr,id)=>arr.find(a=>a.id===id), ls=id=>lookup(LS,id), qBy=id=>lookup(QS,id), eBy=id=>lookup(EX,id),labBy=id=>lookup(LAB,id), byCh=c=>LS.filter(l=>l.ch===+c), examsOf=c=>EX.filter(e=>e.chapter===+c), num=(n,d=2)=>String(n).padStart(d,'0');
const esc=s=>String(s??'').replace(/[<>&"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])), fmt=n=>Number(n).toLocaleString('zh-CN');
const cx=(...a)=>a.filter(Boolean).join(' '),cn='零一二三四五六七八九十',chName=c=>+c===0?'预备知识':'第'+cn[c]+'章';
const label=(e)=>e.year+' · '+e.section.split('、')[0]+(Number(e.no)?'（'+e.no+'）':'');
const distinct=arr=>[...new Set(arr)],pct=(a,b)=>b?Math.round(100*a/b):0, clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function mix(arr){let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function I(n,s=19,cl=''){if(!icons[n]&&!missing.has(n)){console.warn('missing icon',n);missing.add(n)}return `<svg class="ico ${cl}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||icons.Circle||''}</svg>`}
const missing=new Set(),mathCache=new Map();
function tex(t,block=false){
 const k=(block?'_':'')+t;if(mathCache.has(k))return mathCache.get(k);
 let str;
 try{str=katex.renderToString(t,{displayMode:block,throwOnError:true,strict:'ignore',output:'htmlAndMathml',trust:false})}catch(err){console.warn('math',t,err);str=esc(t)}
 const r=block?`<div class="formula" tabindex="0">${str}</div>`:`<span class="imath">${str}</span>`;
 if(mathCache.size>2300)mathCache.clear();mathCache.set(k,r);return r;
}
function M(t){let a=String(t??'').split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g);return a.map((x,i)=>i%2?x.startsWith('$$')?tex(x.slice(2,-2),true):tex(x.slice(1,-1)):esc(x).replace(/\n/g,'<br>')).join('')}
const form=l=>tex(l.formula.slice(1,-1),true), P=t=>`<div class="prose">${M(t)}</div>`,paras=a=>a.map(P).join(''),steps=(a,cls='')=>`<ol class="steps ${cls}">${a.map(t=>`<li>${P(t)}</li>`).join('')}</ol>`;
function A(path,s,cls='',attrs=''){return `<a href="#${esc(path)}" class="${cls}" ${attrs}>${s}</a>`}
function B(act,s,cls='',v='',attrs=''){return `<button type="button" data-act="${act}" data-v="${esc(v)}" class="${cls}" ${attrs}>${s}</button>`}
const iconBtn=(act,n,title,v='',cls='')=>B(act,I(n,19),'iconbtn '+cls,v,`aria-label="${esc(title)}" title="${esc(title)}"`);
function bar(a,n){return `<div class="bar" aria-label="进度 ${pct(a,n)}%"><span style="width:${pct(a,n)}%"></span></div>`}
const storageKey='matrix.study.buaa.v1',fresh=()=>({v:1,read:{},mastery:{},marked:{},notes:{},records:{},drill:{},bookpages:{},labs:{},variants:{},sessions:{},history:[],last:'',theme:'light',size:1});
let S=fresh(),storageOK=true;
function safeState(obj){
 const d=fresh();if(obj?.v!==1)throw Error('格式不正确');
 for(let k of ['read','mastery','marked','notes','records','drill','bookpages','labs','variants','sessions'])if(obj[k]&&typeof obj[k]==='object'&&!Array.isArray(obj[k]))d[k]=obj[k];
 d.history=Array.isArray(obj.history)?obj.history.slice(0,150):[];
 d.last=ls(obj.last)?obj.last:'';
 d.theme=obj.theme==='dark'?'dark':'light';d.size=[.95,1,1.125,1.25].includes(+obj.size)?+obj.size:1;
 return d
}
try{let raw=localStorage.getItem(storageKey);if(raw)S=safeState(JSON.parse(raw))}catch{storageOK=false}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(S));storageOK=true}catch{storageOK=false;toast('浏览器未能保存进度，请在学习记录中导出备份。')}}
function record(id,ok,value,pts=+ok,max=1){
 const was=S.records[id]||{};
 S.records[id]={ok,value,pts,max,count:(was.count||0)+1,fail:(was.fail||0)+ +!ok,streak:ok?(was.streak||0)+1:0,at:Date.now(),first:was.first??ok};save()
}
const rec=id=>S.records[id],done=l=>l.tests.every(q=>rec(q.id)?.ok),nDone=c=>(c===undefined?LS:byCh(c)).filter(done).length,nRead=c=>(c===undefined?LS:byCh(c)).filter(l=>S.read[l.id]).length,wrongIds=()=>Object.keys(S.records).filter(id=>!rec(id).ok&&(qBy(id)||eBy(id))),marks=()=>Object.keys(S.marked).filter(id=>S.marked[id]),nowPath=()=>decodeURI(location.hash.slice(1)||'home');
let route='home',args=[],clockId,toastId;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>$('#toast').classList.remove('show'),3200)}
function goto(path){if(nowPath()===path)render();else location.hash=path}
function mod(title,body,cls='',sub=''){
 const el=$('#modal');el.className=cls;el.innerHTML=`<header class="modalhead"><div><h2>${title}</h2>${sub?`<small>${sub}</small>`:''}</div>${iconBtn('close','X','关闭')}</header><div class="modalbody">${body}</div>`;if(!el.open)el.showModal();el.scrollTop=0;
}
function closeMod(){if($('#modal').open)$('#modal').close()}
function logo(){return `<svg viewBox="0 0 40 40" class="brandmark" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#345be5"/><g stroke="white" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M13 9H9V31H13M27 9H31V31H27"/></g><g fill="white"><rect x="14" y="14" width="5" height="5" rx=".9"/><rect x="21" y="21" width="5" height="5" rx=".9"/><rect x="21" y="14" width="5" height="5" rx=".9" opacity=".5"/><rect x="14" y="21" width="5" height="5" rx=".9" opacity=".5"/></g></svg>`}
const navNames={film:'逐点精讲',class:'动画课堂',home:'学习总览',map:'知识图谱',lab:'互动实验',chapter:'章节学习',lesson:'章节学习',quiz:'随堂自测',train:'随堂自测',practice:'随堂自测',exam:'历年真题',paper:'历年真题',examq:'历年真题',saved:'错题与收藏',library:'资料库',progress:'学习记录',scope:'考点清单',recall:'闭卷回忆',formula:'公式与方法',case:'贯穿例题'};
function side(){
 let active=navNames[route]||'学习总览',chapter=route==='lesson'?ls(args[0])?.ch:route==='chapter'?+args[0]:null;
 const item=(to,ic,title,count='')=>A(to,I(ic,19)+`<span>${title}</span>${count?`<small>${count}</small>`:''}`,'navlink '+(active===title?'active':''),active===title?'aria-current="page"':'')
 let n=nRead(),total=LS.length;
 $('#sidebar').innerHTML=`<div class="brandrow">${A('home',logo()+'<b>矩阵理论</b>','brand')}${iconBtn('menu','X','收起菜单','','menu')}</div>
 <nav aria-label="课程导航">
 <div class="navgroup">${item('home','LayoutDashboard','学习总览')}${item('class','PlayCircle','动画课堂')}${item('film','Presentation','逐点精讲',600)}${item('map','Network','知识图谱')}${item('lab','FlaskConical','互动实验')}</div>
 <div class="navgroup"><h3>章节学习</h3>${CH.map(c=>A('chapter/'+c.id,`<i>${c.id?num(c.id):I('BookOpen',16)}</i><span>${c.name}</span>${nRead(c.id)===byCh(c.id).length?I('Check',14):''}`,'navlink chlink ch'+c.id+(chapter===c.id?' active':''),chapter===c.id?'aria-current="page"':'')).join('')}</div>
 <div class="navgroup"><h3>复习与检测</h3>${item('scope','ClipboardCheck','考点清单')}${item('formula','SquareFunction','公式与方法')}${item('recall','PanelsTopLeft','闭卷回忆')}${item('quiz','ListChecks','随堂自测')}${item('exam','ScrollText','历年真题')}${item('saved','Bookmark','错题与收藏',wrongIds().length)}${item('library','LibraryBig','资料库')}</div>
 </nav><footer>${A('progress',`<div class="spread"><b>${I('ChartNoAxesColumn',17)}学习记录</b><span>${pct(n,total)}%</span></div>${bar(n,total)}<div class="caption">已读 ${n} / ${total} 节</div>`,'sideprogress'+(route==='progress'?' active':''))}</footer>`
}
function top(){
 let l=route==='lesson'?ls(args[0]):null,c=l?.ch??(route==='chapter'?+args[0]:null)
 let crumbs=route==='home'?'<b>学习总览</b>':(A('home','学习总览')+'<span class="slash">/</span>'+(l?A('chapter/'+l.ch,CH[l.ch].name)+'<span class="slash">/</span>':'')+`<b>${l?.title||CH[c]?.name||navNames[route]||'学习总览'}</b>`)
 $('#top').innerHTML=`<div class="topinner">${iconBtn('menu','Menu','展开课程目录','','menu')}<div class="crumb">${crumbs}</div><div class="toptools">${B('search',I('Search',17)+'<span>搜索知识点、题目</span><kbd>⌘ K</kbd>','searchbtn','','aria-label="搜索"')}${iconBtn('theme',S.theme==='dark'?'Sun':'Moon',S.theme==='dark'?'切换浅色':'切换深色')}${iconBtn('settings','Settings2','阅读设置与进度备份')}</div></div>`
}
function applyTheme(){document.documentElement.dataset.theme=S.theme;document.documentElement.style.setProperty('--reading',S.size+'rem')}
function pageHead(title,sub='',tools='',tag=''){return `<div class="pagehead"><div>${tag?`<div class="eyetag">${tag}</div>`:''}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${tools?`<div class="actions">${tools}</div>`:''}</div>`}
function section(title,tools='',sub=''){return `<div class="section-title"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</div>${tools}</div>`}
const empty=(ic,title,detail,actions='')=>`<div class="empty">${I(ic,35)}<h3>${title}</h3><p>${detail}</p>${actions}</div>`
function saveBtn(id,lbl=false){
 let on=!!S.marked[id],txt=on?'已收藏':'收藏';return B('mark',I('Bookmark',18)+(lbl?txt:''),cx(lbl?'btn subtle':'iconbtn',on&&'marked'),id,`title="${txt}" aria-label="${txt}" aria-pressed="${on}"`)
}
function docLink(i,p,label,cls='ref'){
 return B('openpdf',I('FileText',15)+esc(label??('第 '+p+' 页')),cls,i+'-'+String(p).split('-')[0])
}
function getNext(){const last=ls(S.last);return last&&!S.read[last.id]?last:LS.slice(3).find(l=>!S.read[l.id])||last||LS[3]}

// 课程导航
function home(){
 const next=getNext(),resume=S.last||nRead()
 return `<section class="hero">
 <div class="hero-copy"><div class="eyetag"><span class="line"></span>北航矩阵理论与应用 Ⅰ　·　2026 年课程复习</div>
 <h1>从线性空间<br class="tight">到矩阵函数</h1>
 <p>跟着动画看向量如何移动、空间怎样变形，再动手推导，用真题检验。</p>
 <div class="actions">${A(resumeStudy(next),I(resume?'BookOpenCheck':'BookOpen',18)+(resume?'继续学习':'开始第一章'),'btn primary')}${A('class',I('PlayCircle',18)+'动画课堂','btn light')}${A('film',I('Presentation',18)+'逐点精讲','btn light')}</div>${resume?`<small class="resumenote">${S.last===next.id?'接着读':'下一节'} · ${next.title}</small>`:''}</div>
 <div class="hero-art" id="heroArt">${coverArt()}</div></section>
 ${section('章节路线',A('map',I('Network',17)+'查看知识图谱','textlink'))}
 <div class="chapcards">${CH.slice(1).map(chapterCard).join('')}</div>
 ${homeLearning()}
 ${storyBar()}
 ${section('复习工具',A('library/source',I('LibraryBig',16)+'资料与来源','textlink'))}
 <div class="quickgrid">${[['quiz/diag','ListChecks','入门自测','用 12 道题定位薄弱环节'],['case','Route','一题串联四章','从一次投影推到矩阵指数'],['formula','SquareFunction','公式与方法','按题型选方法，按条件查公式'],['exam','ScrollText','历年真题','2023–2025 年 · 59 题']].map(([r,ic,t,d])=>A(r,`<i>${I(ic,23)}</i><div><h3>${t}</h3><p>${d}</p></div>`,'quick')).join('')}</div>
 <div class="homefoot">${I('BookOpenText',17)}<span>乘法或消元还不熟悉？</span> ${A('chapter/0','回顾预备知识','textlink')}</div>${sourcesFooter()}`
}
function chapterCard(c){
 let arr=byCh(c.id),read=nRead(c.id);
 return A('chapter/'+c.id,`<div class="chapart"><span>第${cn[c.id]}章</span>${miniArt(c.id)}</div>
 <div class="chapcopy"><h3>${c.name}</h3><p>${c.desc}</p><div class="spread"><small>${arr.length} 节 · ${UNIT.filter(u=>u.ch===c.id&&!u.example).length} 个知识点</small><small>已读 ${read}/${arr.length}</small></div>${bar(read,arr.length)}</div>`,'chapter-card ch'+c.id)
}
function render(keep=false){
 classroom.leave();films.leave();
 const old=window.scrollY;
 clearInterval(clockId);closeMod();document.body.classList.remove('show-nav')
 try{[route,...args]=nowPath().split('/')}catch{route='home';args=[]}
 if(!Object.hasOwn(navNames,route))route='home'
 if('scrollRestoration' in history)history.scrollRestoration=route==='lesson'&&args[1]?'manual':'auto'
 let html='';
 try{
 switch(route){
 case 'home':html=home();break;
 case 'film':html=films.page(args[0]);break;
 case 'class':html=classroom.page(args[0],args[1]);break;
 case 'chapter':html=chapterPage(+args[0]);break;
 case 'lesson':html=lessonPage(args[0]);break;
 case 'case':html=casePage();break;
 case 'map':html=mapPage(args[0]);break;
 case 'lab':html=labPage(args[0]);break;
 case 'quiz':html=quizPage(args[0]);break;
 case 'train':html=trainPage(args[0]);break;
 case 'practice':html=practicePage();break;
 case 'formula':html=formulaPage(args[0]);break;
 case 'exam':html=examPage();break;
 case 'paper':html=paperPage(args[0]);break;
 case 'examq':html=singlePage(args[0]);break;
 case 'saved':html=savedPage(args[0]);break;
 case 'library':html=libraryPage(args[0]);break;
 case 'progress':html=progressPage();break;
 case 'scope':html=scopePage(args[0]);break;
 case 'recall':html=recallPage(args[0]);break;
 }
 }catch(e){console.error(e);html=''}
 if(!html){route='home';args=[];html=home()}
 side();top();
 let pageTitle=route==='lesson'?ls(args[0]).title:route==='chapter'?CH[args[0]].name:navNames[route];
 document.title=pageTitle+' · 矩阵理论';
 $('#content').innerHTML=html;$('#content').className='page-'+route;
 if(route==='film')films.mount();
 if(route==='class'){classroom.mount();const title=$('#content h1');if(title)document.title=title.textContent+' · 动画课堂 · 矩阵理论'}
 if($('#mixRange'))updateStoryArt()
 if($('#recCh'))recFilter();
 if($('#labRoot'))mountLab();
 if($('#paperClock'))runClock();
 if($('#examList'))filterEx();
 if($('.railitem.on')){const el=$('.railitem.on');let par=el.parentElement;par.scrollTop=Math.max(0,el.getBoundingClientRect().top-par.getBoundingClientRect().top-par.clientHeight/2)}
 if(typeof afterLibrary!=='undefined')afterLibrary();
 if($('#heroArt'))heroUpdate(.68);
 if(!keep)$('#content').focus({preventScroll:true});
 window.scrollTo(0,keep?old:0);
 if(!keep&&route==='exam'&&args[0]==='topics'&&args[1]!=null&&$('#focusTopic')&&getComputedStyle($('#focusTopic')).position==='static')$('#focusTopic').scrollIntoView({block:'start'});
 if(!keep&&route==='exam'&&args[0]&&$('#examList'))$('#excount').closest('.section-title').scrollIntoView({block:'start'});
 afterLearning(keep);if(!keep&&route==='case'&&args[0]==='mix'&&storyBy(args[2]))requestAnimationFrame(()=>document.getElementById('st'+args[2])?.scrollIntoView({block:'start'}));
 if(!keep&&route==='map')$('.mapbranch.selected')?.scrollIntoView({block:'center'})
}
function boot(){applyTheme();bindEvents();render();if(!storageOK)toast('浏览器限制了本地保存，可用学习记录导出备份。')}

const svg=(s,w,h,cl='',title='')=>`<svg viewBox="0 0 ${w} ${h}" class="${cl}" xmlns="http://www.w3.org/2000/svg" ${title?'role="img" aria-label="'+esc(title)+'"':'aria-hidden="true"'}>${s}</svg>`;
const point=(x,y)=>[x,y],add=(p,q,t=1)=>[p[0]+q[0]*t,p[1]+q[1]*t],mul=(p,t)=>[p[0]*t,p[1]*t],line=(a,b,c,w=1,opt='')=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${opt}/>`,
dot=(a,r,c,opt='')=>`<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${c}" ${opt}/>`,
path=(a,c,w=1,fill='none',opt='')=>`<path d="M${a.map(p=>p.map(x=>Math.round(x*100)/100).join(' ')).join('L')}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="${fill}" ${opt}/>`,
poly=(a,c,w,fill,opt='')=>path([...a,a[0]],c,w,fill,opt),
txt=(a,t,c='currentColor',fs=14,anchor='middle',opt='')=>`<text x="${a[0]}" y="${a[1]}" font-size="${fs}" fill="${c}" text-anchor="${anchor}" ${opt}>${esc(t)}</text>`,
range=(n,fun)=>Array.from({length:n},(_,i)=>fun(i)).join(''),sample=(n,fun)=>Array.from({length:n+1},(_,i)=>fun(i/n)),dash='stroke-dasharray="4 4"',dim='var(--graph)',blue='var(--blue)',aqua='var(--green)',ink='var(--ink)',orange='var(--orange)',lilac='var(--purple)';
function arrow(a,b,c=blue,w=2,size=8,opt=''){
 let v=add(b,a,-1),d=Math.hypot(...v);if(d<1)return dot(a,2.5,c);
 let u=mul(v,Math.min(d/2,size)/d),t=add(b,u,-1),perp=mul([-u[1],u[0]],.45);
 return line(a,t,c,w,opt)+poly([b,add(t,perp),add(t,perp,-1)],c,.9,c)
}
function plane(o,x,y,c,n,alpha=.35,width=.8){
 let a='opacity="'+alpha+'"';return range(n+1,i=>line(add(o,x,i/n),add(add(o,y),x,i/n),c,width,a)+line(add(o,y,i/n),add(add(o,x),y,i/n),c,width,a))
}
function grad(id,c1,c2,op1=1,op2=1,diag=1){return `<linearGradient id="${id}" x1="0%" y1="0%" x2="${diag?'100%':'0%'}" y2="100%"><stop stop-color="${c1}" stop-opacity="${op1}"/><stop offset="1" stop-color="${c2}" stop-opacity="${op2}"/></linearGradient>`}
function cube(k,uid='cu'){
 const col='#2e59dd',o=[200-k*29,147+Math.max(0,-k*32)],x=[122,37],y=[-97,51],z=[122*k,-135+37*k],h=[0,-135],corners=[o,add(o,x),add(o,y),add(add(o,x),y)],grid='#819bdd';
 const face=(start,u,v,fill,c='#2254d2',n=7,opa=.56)=>poly([start,add(start,u),add(add(start,u),v),add(start,v)],c,1.5,fill)+plane(start,u,v,c,n,opa,.82)
 const arrowLab=(v,fac,t,off)=>arrow(o,add(o,v,fac),'#5976ab',1.25,7)+txt(add(add(o,v,fac),off),t,'#4c6291',16,'middle','font-family="Georgia" font-style="italic"')
 let s=`<defs>${grad(uid+'a','#628bff','#2450ee',.46,.84)}${grad(uid+'b','#8bd7ff','#416eff',.37,.62)}${grad(uid+'c','#d6edff','#7ca6ff',.8,.95)}<filter id="${uid}sh" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter></defs>`
 s+=plane(add(add(o,x,-2.25),y,-2.25),mul(x,5),mul(y,5),grid,30,.32,.65)
 s+=poly([o,add(o,x),add(add(o,x),y),add(o,y)],'none',0,'#4666ce',`filter="url(#${uid}sh)" opacity=".24" transform="translate(4,9)"`)
 s+=line(add(o,x,-2.5),o,grid,.88,dash)+line(add(o,y,-1.9),o,grid,.88,dash)+arrowLab(x,1.92,'x',[11,6])+arrowLab(y,1.61,'y',[-10,3])
 let original=corners.map(p=>add(p,h));
 s+=path([original[0],original[1],original[3],original[2],original[0]],'#6b88c7',1.2,'none',dash)
 s+=corners.map((p,i)=>line(p,original[i],'#5676b7',1.22,dash)).join('')+txt(add(original[0],[-14,6]),'z','#4c6291',16,'middle','font-family="Georgia" font-style="italic"')
 s+=plane(o,x,z,col,7,.24,.7)+plane(o,y,z,col,7,.21,.7);
 const xf=(k<1.27?add(o,x):o);
 s+=face(xf,y,z,`url(#${uid}a)`)+face(add(o,y),x,z,`url(#${uid}b)`)+face(add(o,z),x,y,`url(#${uid}c)`,'#3468ee',7,.56)
 s+=line(o,add(o,z),'#1b52e1',1.8,dash)+[1,2,3].map(i=>dot(corners[i],3,'#1e4dcc')).join('')+corners.map(p=>dot(add(p,z),3.2,'#204cce')).join('')
 if(Math.abs(k)>.06){let a=add(add(o,y),h),b=add(add(o,y),z);s+=arrow(add(a,[-1,-8]),add(b,[-1,-8]),'#3460dc',1.6,7)}
 s+=dot(add(corners[3],z),5,'#ffffff','stroke="#154ce8" stroke-width="2.7"')+txt(add(add(corners[3],z),[11,-12]),'A v','#193eae',15,'start','font-style="italic" font-family="Georgia"')
 return svg(s,450,260,'cube-art','剪切将单位立方体变为等体积的平行六面体，虚线为原始形状')
}
function coverArt(){return `<div id="heroCube"></div><div class="hero-control"><label for="heroRange">剪切系数 <i>k</i></label><input type="range" id="heroRange" min="-0.65" max="1.15" value=".68" step=".01" aria-label="剪切系数"><output id="heroValue">0.68</output>${B('shearwhy','<i>det A</i> = 1 '+I('CircleHelp',15),'explainbtn','','aria-label="为什么体积不变"')}</div>`}
function heroUpdate(k){$('#heroCube').innerHTML=cube(+k);$('#heroValue').textContent=(+k).toFixed(2)}
function miniArt(id){
 const c=['#5a708b','#3667ed','#009f8c','#8850d9','#ea733f'][id],c2=['#aac1dd','#79baff','#71ddc9','#c197ff','#ffb369'][id],a='opacity=".42"',o=[121,77],x=[74,24],y=[-62,28],z=[0,-52];
 let s=`<defs>${grad('a'+id,c2,c,.25,.68)}${grad('b'+id,c,c2,.75,.2)}</defs>`;
 const g=`url(#a${id})`;
 if(id===1||id===0){
 let b=[117,85],u=[72,-18],v=[-37,-41],o1=add(add(b,u,-.65),v,-.37)
 s+=plane(add(add(b,x,-.95),y,-1.1),mul(x,2.1),mul(y,2.2),c,11,.18)
 s+=line(add(b,x,-1.05),add(b,x,1.28),c,1,a)+line(add(b,y,-1.25),add(b,y,1.18),c,1,a)+line(add(b,z,-.63),add(b,z,1.36),c,1,a)
 s+=poly([o1,add(o1,u,1.88),add(add(o1,u,1.88),v,1.4),add(o1,v,1.4)],c,1,g)+plane(o1,mul(u,1.88),mul(v,1.4),c,7,.55)
 s+=arrow(b,add(b,u,1.3),c,2.35)+arrow(b,add(b,v,1.28),c,2.35)+arrow(b,add(b,z,1.42),c,2.35)+dot(b,3.7,c)
 s+=txt([220,65],'u',c,15,'middle','font-family="Georgia" font-style="italic"')+txt([59,31],'v',c,15,'middle','font-family="Georgia" font-style="italic"')
 }else if(id===2){
 let p=[62,90],a1=[87,2],a2=[42,-67],t=[106,65],u=[104,-19],v=[37,-75],q=[55,110]
 s+=plane([42,30],[108,0],[0,80],c,7,.27)
 s+=poly([[42,30],[150,30],[150,110],[42,110]],c,1,'none',dash+' opacity=".62"')
 s+=poly([q,add(q,u),add(add(q,u),v),add(q,v)],c,1.3,g)+plane(q,u,v,c,7,.68)
 s+=arrow(q,add(q,u,1.38),c,2.1)+arrow(q,add(q,v,1.27),c,2.1)+dot(q,3.2,c)+dot(add(add(q,u),v),3.5,c)
 s+=path(sample(18,t=>add(q,add(mul(u,.5+.34*Math.cos(t*Math.PI*2)),mul(v,.5+.34*Math.sin(t*Math.PI*2))))),c,1.4)
 }else if(id===3){
 let u=[37,14],v=[-23,14],w=[0,-55]
 for(let j=0;j<3;j++){
 let p=[71+j*48,89-j*2],f=(b,t1,t2,color)=>poly([b,add(b,t1),add(add(b,t1),t2),add(b,t2)],c,1.14,color)+plane(b,t1,t2,c,4,.45,.65)
 let a=mul(u,[.3,1,.3][j]),b=mul(v,[1,1,1][j]),z1=mul(w,[1,1.12,1][j])
 s+=f(add(p,b),a,z1,j===1?g:'#dfd2ff')+f(add(p,a),b,z1,j===1?'#a47deb':g)+f(add(p,z1),a,b,'#ece3ff')
 }
 s+=line([44,114],[213,102],c,.9,dash+' opacity=".45"')
 }else{
 let q=[40,68];s+=plane([40,17],[168,0],[0,99],c,10,.15,.7)+arrow([25,68],[226,68],c,1.05,6)+arrow([40,117],[40,10],c,1.05,6)
 for(let i=10;i>=0;i--){
 let pts=sample(150,t=>[40+168*t,68-47*Math.exp(-1.5*t)*Math.sin((2.65+i*.21)*Math.PI*t+.55*i/10)])
 s+=path(pts,c,i?1:2.2,'none','opacity="'+(i?.22+(10-i)*.034:1)+'"')
 }
 s+=dot([69.6,68-47*Math.exp(-1.5*.176)*Math.sin(2.65*Math.PI*.176)],3.3,c)
 }
 return svg(s,250,135,'mini-art')
}

const R=String.raw,round=(x,n=3)=>{let y=Number(x.toFixed(n));return String(Math.abs(y)<1e-10?0:y)},deg=x=>x*Math.PI/180,vecStr=v=>'('+v.map(x=>round(x,2)).join(',')+')',vecTex=v=>`\\begin{bmatrix}${v.map(x=>round(x)).join('\\\\')}\\end{bmatrix}`,matrixTex=a=>`\\begin{bmatrix}${a.map(r=>r.map(x=>typeof x==='string'?x:round(x)).join('&')).join('\\\\')}\\end{bmatrix}`,two=(a,b,c,d)=>matrixTex([[a,b],[c,d]]),turn=(p,ang)=>[p[0]*Math.cos(ang)-p[1]*Math.sin(ang),p[0]*Math.sin(ang)+p[1]*Math.cos(ang)],prod=(a,b)=>a[0]*b[0]+a[1]*b[1],mag=a=>Math.hypot(...a),unit=a=>mag(a)?mul(a,1/mag(a)):[0,0];

// 互动实验
const LabDefs={};
function define(id,prom,controls,render,challenge,answer,presets=[]){LabDefs[id]={prom,controls,render,challenge,answer,presets}}
const namesOfLab=id=>id==='story'?['113','205','314','418'].map(ls):LS.filter(l=>l.lab===id);
function labPage(id){
 const lab=labBy(id)
 if(!lab){
 const c=Number((id||'').slice(1)),set=id?.startsWith('c')?LAB.filter(l=>ls(l.lesson).ch===c):LAB;
 return pageHead('互动实验','改变一个参数，观察图形和算式如何一起变化。先猜结果，再用实验核对。')+
 `<div class="tabs">${A('lab','全部 '+LAB.length,'chip '+(!id?'active':''))}${CH.map(u=>A('lab/c'+u.id,chName(u.id),'chip '+(id==='c'+u.id?'active':''))).join('')}</div>
 <div class="labgrid">${set.map(l=>{
 let c=ls(l.lesson).ch,d=LabDefs[l.id];let header=d?labPreview(l.id):miniArt(c)
 return A('lab/'+l.id,`<div class="labthumb">${header}</div><div class="labcopy"><small>${chName(c)} · ${ls(l.lesson).sec}</small><h3>${l.name}</h3><p>${l.desc}</p></div>`,'clickcard labcard ch'+c)
 }).join('')}</div>`
 }
 return pageHead(lab.name,lab.desc,A('lab',I('LayoutGrid',17)+'全部实验','btn'))+
 `<article class="card workbench" id="labRoot" data-lab="${lab.id}"></article>`+section('关联小节')+`<div class="trail">${namesOfLab(id).map(lessonTag).join('')}</div>`
}
const labDefaults=d=>Object.fromEntries(Object.entries(d.controls).map(([k,opt])=>[k,opt.at(-1)]));
function labValues(d,id){
 const v=labDefaults(d);
 Object.entries(d.controls).forEach(([k,o])=>{let p=S.labs[id]?.[k];if(Number.isFinite(p))v[k]=Array.isArray(o[1])?clamp(Math.round(p),0,o[1].length-1):clamp(p,o[1],o[2])});return v
}
function labPreview(id){
 const d=LabDefs[id];return d.render(labDefaults(d)).drawing
}
function labControls(d,v){
 return Object.entries(d.controls).map(([k,o])=>{
 if(Array.isArray(o[1]))return `<label class="labsel"><span>${M(o[0])}</span><select data-labkey="${k}" aria-label="${esc(o[0])}">${o[1].map((s,i)=>`<option value="${i}" ${v[k]===i?'selected':''}>${esc(s)}</option>`).join('')}</select></label>`;
 return `<div class="rangeitem"><label for="param-${k}">${M(o[0])}<output id="val-${k}">${round(v[k])}</output></label><input type="range" aria-label="${esc(o[0])}" data-labkey="${k}" id="param-${k}" min="${o[1]}" max="${o[2]}" step="${o[3]}" value="${v[k]}"></div>`
 }).join('')
}
function mountLab(){
 const node=$('#labRoot'),id=node.dataset.lab,d=LabDefs[id];if(!d)return;
 const v=labValues(d,id);
 node.innerHTML=`<div class="demo"><div class="lab-prompt">${I('MousePointer2',19)}${M(d.prom)}</div><div class="labpanel"><div id="stage"></div><div class="controls">
 <div class="spread"><h3>调整参数</h3>${B('labReset',I('RotateCcw',15)+'重置','textlink')}</div>
 <div id="labControls">${labControls(d,v)}</div>
 ${d.presets.length?`<div class="presets">${d.presets.map(([t],i)=>B('labPreset',t,'chip',i)).join('')}</div>`:''}
 </div></div>
 <div class="lab-results" id="labResults"></div>
 <details class="answer"><summary>${I('CircleHelp',18)}<span>${M(d.challenge)}</span>${I('ChevronDown',18)}</summary><div>${P(d.answer)}</div></details>
 ${route==='lesson'?`<div class="inline fulllab">${A('lab/'+id,I('Maximize2',15)+'在实验页展开','textlink')}</div>`:''}</div>`
 showLab()
}
function showLab(){
 let id=$('#labRoot').dataset.lab,d=LabDefs[id],v=labValues(d,id),r=d.render(v);
 $('#stage').innerHTML=r.drawing+`<div class="lab-legend">${(r.legend||[]).map(([c,t])=>`<span style="--leg:${c}">${t}</span>`).join('')}</div>`
 $('#labResults').innerHTML=`<div class="liveformula">${[r.math].flat().map(t=>tex(t,true)).join('')}</div>${P(r.note)}`
 for(let [k,x] of Object.entries(v)){let a=$('#val-'+k);if(a)a.textContent=round(x)}
 if(id==='norm'&&v.p===21)$('#val-p').textContent='∞';
 if(id==='story'){$('#param-k').closest('.rangeitem').hidden=v.mode!==2;$('#param-t').closest('.rangeitem').hidden=v.mode!==3}
 if(id==='exp'){$('#param-rate').closest('.rangeitem').hidden=[0,4].includes(v.mode)}
}
function labInput(b){
 if(!b.dataset.labkey)return
 let id=$('#labRoot').dataset.lab;
 (S.labs[id]??={})[b.dataset.labkey]=+b.value;save();showLab()
}
function labAct(a,v,b){
 if(a==='trylab'){
 let el=$('#inlineExperiment');el.hidden=!el.hidden;b.textContent=el.hidden?'动手试试':'收起实验'
 if(!el.hidden){el.innerHTML=`<div id="labRoot" data-lab="${v}"></div>`;mountLab();scrollToId('inlineExperiment')}else el.innerHTML=''
 }
 if(['labPreset','labReset'].includes(a)){
 let id=$('#labRoot').dataset.lab,d=LabDefs[id];
 S.labs[id]=a==='labPreset'?{...labValues(d,id),...d.presets[+v][1]}:{};save();$('#labControls').innerHTML=labControls(d,labValues(d,id));showLab()
 }
}
function plot(ext=4,center=[250,160],scale=0){
 const z=scale||134/ext,to=([x,y])=>[center[0]+x*z,center[1]-y*z],o=to([0,0])
 let step=ext<=2.2?.5:ext>9?Math.ceil(ext/6):1,grid='';
 for(let i=-Math.ceil(250/z/step);i<=Math.ceil(250/z/step);i++){
 let f=i*step,x=to([f,0])[0],y=to([0,f])[1];
 grid+=line([x,0],[x,320],dim,.85)+line([0,y],[500,y],dim,.85);
 if(i!==0&&i%Math.max(1,Math.ceil(40/(step*z)))===0){
 if(x>15&&x<476)grid+=txt([x,o[1]+18],round(f,1),'var(--soft)',13)
 if(y>17&&y<303)grid+=txt([o[0]-10,y+4],round(f,1),'var(--soft)',13,'end')}
 }
 grid+=arrow([0,o[1]],[493,o[1]],'var(--soft)',1.2,7)+arrow([o[0],320],[o[0],7],'var(--soft)',1.2,7)
 const vec=(v,c,t='',base=[0,0],off=[8,-10],w=2.8)=>{let end=to(add(base,v));return arrow(to(base),end,c,w,10)+(t?textAt(add(end,off),t,c):'')};
 const join=(arr,c=blue,w=2,op='')=>path(arr.map(to),c,w,'none',op)
 const fig=(stuff,title)=>svg(grid+stuff,500,320,'labsvg',title)
 const segment=(a,b,c,w=1.4,opt='')=>line(to(a),to(b),c,w,opt)
 const point=(v,c=blue,r=4)=>dot(to(v),r,c,`stroke="var(--paper)" stroke-width="1.4"`)
 const loop=(fn,c=blue,w=2.3,fill='none',op='')=>path(sample(200,t=>to(fn(t*2*Math.PI))),c,w,fill,op)
 return {o,z,to,grid,vec,join,fig,segment,point,loop}
}
const textAt=([x,y],s,c=ink,fs=16)=>txt([clamp(x,35,465),clamp(y,20,311)],s,c,fs,'middle','font-weight="600" paint-order="stroke" stroke="var(--paper)" stroke-width="3"');
const result=(drawing,math,note,legend)=>({drawing,math,note,legend}),leg=(...a)=>a.map((t,i)=>[[blue,aqua,orange,lilac][i],t]);
const trig=t=>[Math.cos(t),Math.sin(t)];
define('shear','把剪切系数从负数拖到正数。哪一条边不再垂直？',{k:['剪切系数 k',-.65,1.15,.05,.65]},({k})=>
 result(cube(k,'shlab'),R`A=${matrixTex([[1,0,k],[0,1,0],[0,0,1]])},\quad\det A=1`,R`高度为 $z$ 的截面平移 $${k}z$。棱长变为 $\sqrt{1+k^2}\approx ${round(Math.hypot(1,k))}$，底面积与垂直高度仍为 1。`,[[blue,'变换后'],['#8ca0ce','虚线为原形']]),'剪切一定保持长度和角度吗？','除恒等情形外，一般会改变。原来的竖直单位向量变成 $(k,0,1)^T$，长度变成 $\\sqrt{1+k^2}$，和第一坐标轴的内积变成 $k$。',[['无剪切',{k:0}],['向左',{k:-.6}],['向右',{k:.95}]])
define('basis','固定向量，再改变第二根基向量的倾斜程度。',{a:['新基的倾斜量',-1.5,1.5,.1,.6],x:['向量横坐标',-3,3,.25,2],y:['向量纵坐标',-2.5,2.5,.25,1.5]},({a,x,y})=>{
 let u=[1,0],v=[a,1],c=x-a*y,p=[x,y],g=plot(Math.max(3,Math.abs(c)*.66)),s='';
 for(let i=-8;i<=8;i++)s+=g.segment([i-6*a,-6],[i+6*a,6],aqua,1.2,'opacity=".29"')
 s+=g.vec([c,0],aqua)+g.vec(mul(v,y),orange,'',[c,0])+g.vec(p,blue,'x',[0,0],[10,-11])+g.vec(u,aqua,'b₁',[0,0],[7,23],2)+g.vec(v,orange,'b₂',[0,0],[-9,-10],2)+g.point(p)
 return result(g.fig(s,'斜坐标系和向量的基分量'),R`P=${two(1,a,0,1)},\quad [x]_{\rm new}=${vecTex([c,y])},\quad P[x]_{\rm new}=${vecTex(p)}`,R`从原点先走 $${round(c)}$ 倍的第一根基向量，再走 $${round(y)}$ 倍的第二根，终点就是 $${vecStr(p)}$。给定目标坐标时，只要解 $c_1=x_1-a x_2,\ c_2=x_2$。`,leg('同一向量','第一基分量','第二基分量'))
},'改变倾斜量时，什么情况下新旧坐标始终相同？','若纵坐标为 0，向量全部位于第一根基向量上。只改变第二根基，对它没有影响。',[['标准基',{a:0}],['固定方向',{y:0,x:2}],['相消',{a:1,x:2,y:2}]])
define('metric','调整纵向权重，观察同一对向量按新内积测得的夹角。',{h:['纵向权重 h',.25,4,.05,1.8]},({h})=>{
 let g=plot(2.25),u=[1,1],v=[1,-1],ang=Math.acos((1-h)/(1+h))*180/Math.PI
 let s=g.loop(t=>[Math.cos(t),Math.sin(t)/Math.sqrt(h)],lilac,2.3,'var(--psoft)','fill-opacity=".5"')+g.vec(u,blue,'u')+g.vec(v,aqua,'v',[0,0],[10,20])
 return result(g.fig(s,'度量矩阵变化导致单位椭圆变化'),R`G=${two(1,0,0,h)},\quad \cos\theta=\frac{1-h}{1+h},\quad\theta\approx ${round(ang,1)}^\circ`,R`$u=(1,1)^T,\ v=(1,-1)^T$ 的加权内积是 $${round(1-h)}$，长度都为 $${round(Math.sqrt(1+h))}$。图上的坐标固定，紫色椭圆是按新度量定义的单位圆。按新度量看两方向${h>1?'成钝角':h<1?'成锐角':'正交'}。`,[[blue,'u'],[aqua,'v'],[lilac,'加权单位圆']])
},'h 取什么值时两向量正交？','令 $1-h=0$，得 $h=1$。这是标准内积。',[['标准内积',{h:1}],['纵向昂贵',{h:4}],['横向昂贵',{h:.25}]])
define('project','让橙色残差缩到最短，再看它与目标直线的夹角。',{x:['目标横坐标',-3,3,.2,2.4],y:['目标纵坐标',-2.5,2.5,.1,2],h:['相对垂线偏角（度）',-58,58,1,23]},({x,y,h})=>{
 const p=[x,y],f=x-y*Math.tan(deg(h)),g=plot(Math.max(3,Math.abs(f)*.72)),s=
 g.segment([-12,0],[12,0],aqua,2.7)+g.segment(p,[x,0],dim,2.5,dash)+g.vec(p,blue,'x')+g.vec([f,0],aqua,'p',[0,0],[0,29])+g.segment(p,[f,0],orange,2.8,dash)+g.point(p)+g.point([f,0],aqua,4.5)
 return result(g.fig(s,'投影到水平直线的投影点及斜向残差'),R`p=${vecTex([f,0])},\quad\|x-p\|=${round(Math.hypot(x-f,y))},\quad d_{\min}=${round(Math.abs(y))}`,y===0?'目标就在投影线上，任何合法投影都保持它不变。':h===0?'残差与整条水平线垂直，已达到唯一最短距离。此时投影矩阵也是对称阵。':R`此时残差比最短距离多 $${round(Math.hypot(x-f,y)-Math.abs(y))}$。沿固定方向投影得到 $P=${two(1,-Math.tan(deg(h)),0,0)}$，仍满足 $P^2=P$。`,leg('目标向量','投影','残差'))
},'斜投影和正交投影的值域相同，哪一部分不同？','核不同。投影方向上的整条直线都被送到零，正交投影额外要求核与值域垂直。',[['正交投影',{h:0}],['斜投影',{h:37}],['点在线上',{y:0}]])
define('gram','先保留第一列，再从第二列扣掉已经解释的部分。',{step:['正交化步骤',['原始两列','找第一根单位向量','扣除投影','归一化并写 QR'],2],a:['第二列横坐标',-2,3,.25,1],b:['第二列纵坐标',-2,3,.25,2.5]},({step,a,b})=>{
 let u=[2,1],v=[a,b],q=unit(u),r=prod(q,v),z=mul(q,r),w=add(v,z,-1),wlen=mag(w),q2=unit(w),g=plot(3.5);
 let s=g.vec(u,blue,'a₁')+g.vec(v,lilac,'a₂',[0,0],[-6,-12]);
 if(step>0)s+=g.vec(q,aqua,'q₁',[0,0],[0,24])
 if(step>1)s+=g.segment(z,v,orange,2,dash)+g.point(z,orange)+g.vec(w,orange,'v₂')+g.segment(w,v,aqua,1.3,dash)
 if(step===3&&wlen>1e-7)s+=g.vec(q2,aqua,'q₂',[0,0],[-10,-9])
 return result(g.fig(s,'施密特正交化的分量变化'),[R`A=${two(2,a,1,b)}`,R`q_1=${vecTex(q)},\quad r_{11}=\sqrt5`,R`r_{12}=${round(r)},\quad v_2=${vecTex(w)},\quad\|v_2\|=${round(wlen)}`,wlen>1e-7?R`Q\approx${two(q[0],q2[0],q[1],q2[1])},\quad R\approx${two(Math.sqrt(5),r,0,wlen)}`:R`v_2=0,\qquad r(A)=1`][step],[R`$a_1=(2,1)^T$，$a_2=${vecStr(v)}^T$。先看看两条方向是否重合。`,'用第一列除以长度，得到单位方向。下一步投影只需做一次内积。','虚线从投影点连到第二列终点，橙色实向量是把这段残差平移回原点。',wlen<1e-7?'第二列已在第一列的张成空间中，无法用零残差单位化。需要另补正交方向。':'绿色为两条单位正交方向。将 R 的第二列乘回 Q 可恢复第二个输入列。'][step],[[blue,'第一列'],[lilac,'第二列'],[aqua,'单位方向'],[orange,'残差']])
},'如果第二列是第一列的倍数，会发生什么？','余量为零。此时可补一根垂直方向得到完整 Q，但 R 对应的对角元为零，不能要求正对角。',[['初始',{step:0}],['完成 QR',{step:3,a:1,b:2.5}],['两列相关',{step:3,a:2,b:1}]])
function apply2([a,b,c,d],[x,y]){return [a*x+b*y,c*x+d*y]}
function drawnGrid(g,A){
 let s='';for(let i=-6;i<=6;i++)s+=g.segment(apply2(A,[i,-8]),apply2(A,[i,8]),blue,1.1,'opacity=".38"')+g.segment(apply2(A,[-8,i]),apply2(A,[8,i]),blue,1.1,'opacity=".38"')
 return s
}
define('map','修改矩阵的四个元素，观察单位正方形的像。',{a:['第一行 · a',-2.5,2.5,.25,1.5],b:['第一行 · b',-2.5,2.5,.25,.5],c:['第二行 · c',-2.5,2.5,.25,-.5],d:['第二行 · d',-2.5,2.5,.25,1.25]},({a,b,c,d})=>{
 let u=[a,c],v=[b,d],f=a*d-b*c,g=plot(Math.max(3,Math.abs(c+d),Math.abs(a+b)*.65)),s=drawnGrid(g,[a,b,c,d])+g.join([[0,0],[1,0],[1,1],[0,1],[0,0]],'var(--muted)',1.4,dash)+poly([[0,0],u,add(u,v),v].map(g.to),blue,1.8,blue,'fill-opacity=".14"')+g.vec(u,blue,'Ae₁')+g.vec(v,aqua,'Ae₂',[0,0],[-18,-8])+g.point(add(u,v),orange);
 return result(g.fig(s,'二维线性变换与基向量的像'),R`A=${two(a,b,c,d)},\quad\det A=${round(f,4)},\quad r(A)=${f?2:a||b||c||d?1:0}`,f===0?'两列相关，面积变成零。矩阵不可逆，至少一个非零方向被压缩为零。':R`原来面积为 1 的正方形，现在面积为 $${round(Math.abs(f),4)}$。${f<0?'行列式为负，定向翻转。':'行列式为正，定向保持。'}橙色点是两列之和，也就是 $(1,1)^T$ 的像。`,leg('第一列','第二列','两列之和'))
},'为什么只看两根基向量就能画出整个网格？','任一点 $x=x_1e_1+x_2e_2$，由线性可知 $Ax=x_1Ae_1+x_2Ae_2$，所以整张网格都由两列决定。',[['恒等',{a:1,b:0,c:0,d:1}],['剪切',{a:1,b:1,c:0,d:1}],['镜像',{a:-1,b:0,c:0,d:1}],['压成直线',{a:1,b:2,c:.5,d:1}]])
define('eigen','转动输入向量，找出变换前后仍共线的方向。',{t:['变换类型',['对称拉伸','90° 旋转','单位剪切','负向拉伸','各向同性'],0],ang:['向量角度（度）',0,360,1,30]},({t,ang})=>{
 let mat=[[2,1,1,2],[0,-1,1,0],[1,1,0,1],[-2,0,0,1],[2,0,0,2]][t],v=trig(deg(ang)),w=apply2(mat,v),g=plot(3.35),s=g.loop(trig,'var(--soft)',1,'none',dash)+g.loop(a=>apply2(mat,trig(a)),aqua,1.5,'var(--gsoft)','fill-opacity=".45"');
 let dirs=[[45,135],[],[0],[0,90],[]][t];for(let i of dirs){let u=trig(deg(i));s+=g.segment(mul(u,-9),mul(u,9),orange,1.55,dash)}
 s+=g.vec(w,aqua,'Av',[0,0],[11,-10],3.3)+g.vec(v,blue,'v',[0,0],[12,20])+g.point(w,aqua);
 const det=v[0]*w[1]-v[1]*w[0],lam=prod(v,w),sp=['1,3','i,-i','1,1','-2,1','2,2'][t];
 return result(g.fig(s,'实特征方向与向量的像'),R`A=${two(...mat)},\quad R_A(v)=${round(lam)},\quad\det[v,Av]=${round(det,5)}`,R`特征值为 $${sp}$。`+(Math.abs(det)<1e-7?R`两箭头共线，此时 $Av=${round(lam)}v$。`:t===1?'旋转后的向量总和原向量垂直，所以实平面中没有特征方向。':'两向量仍张开一个面积非零的平行四边形。把它们调到共线，Rayleigh 商就等于该方向的特征值。')+(t===4?' 任意非零方向都是特征方向。':''),leg('输入 v','输出 Av','实特征直线'))
},'只有一条特征直线的二阶剪切阵为何不能对角化？','需要两根线性无关的特征向量。剪切矩阵的唯一特征值 1 是二重根，但对应空间只有一维。',[['对准最大根',{t:0,ang:45}],['剪切的重根',{t:2,ang:0}],['反向共线',{t:3,ang:0}]])
define('power','分别看归一化方向与实际长度。负的主特征值会产生什么现象？',{a:['第一特征值',-2.5,2.5,.1,1.6],b:['第二特征值',-2.5,2.5,.1,.8],angle:['初始方向（度）',0,180,5,60],k:['乘法次数',0,18,1,4]},({a,b,angle,k})=>{
 let v=trig(deg(angle)).map(x=>Math.abs(x)<1e-12?0:x),seq=Array.from({length:k+1},(_,i)=>[v[0]*a**i,v[1]*b**i]),w=seq.at(-1),m=mag(w),g=plot(1.34),s=g.loop(trig,'var(--soft)',1,'none',dash);
 seq.forEach((p,i)=>{if(mag(p))s+=line(g.o,g.to(unit(p)),orange,1.75,'opacity="'+(.14+.53*i/(k+1))+'"')})
 s+=g.vec(v,blue,'x₀')+g.vec(unit(w),aqua,m?'uₖ':'',[0,0],[15,26]);
 let ev=m?prod(unit(w),apply2([a,0,0,b],unit(w))):0
 return result(g.fig(s,'对角矩阵的幂迭代方向'),R`\rho(A)=${Math.max(Math.abs(a),Math.abs(b))},\quad\|A^kx_0\|_2\approx ${m<.001&&m>0?scientific(m):round(m,4)},\quad R=${m?round(ev):'\\text{未定义}'}`,R`$A=\operatorname{diag}(${a},${b})$。`+(!m?'结果成为零，无法归一化，须停止迭代或更换起点。':Math.abs(a)===Math.abs(b)?'两个根等模，幂法不一定能单独选出某一个方向。':(Math.abs(a)>Math.abs(b)?v[0]:v[1])===0?'起点没有主方向分量，幂迭代看不到模最大的特征值。':'橙色是历史方向，绿色是当前归一化方向。若主值为负，相邻迭代逐渐在同一条直线上翻转。'),leg('初始方向','当前方向','中间方向'))
},'当谱半径小于 1 时，方向还能收敛吗？','能。向量本身趋零与归一化后的方向趋向主特征方向并不冲突。方向只由分量的相对比例决定。',[['逐步收缩',{a:.8,b:.4,k:7,angle:60}],['正负交替',{a:-1.5,b:.8,k:7,angle:45}],['等模竞争',{a:1,b:-1,k:5,angle:45}],['漏掉主根',{a:2,b:1,k:6,angle:90}]])
function scientific(x){let e=Math.floor(Math.log10(Math.abs(x)));return R`${round(x/10**e)}\times10^{${e}}`}
define('reflect','把蓝色向量变到水平正方向，比较两种操作对辅助向量的不同作用。',{ang:['输入角度（度）',5,175,5,55],type:['正交操作',['Givens 旋转','Householder 反射'],1]},({ang,type})=>{
 let a=deg(ang),x=mul(trig(a),2.15),y=[2.15,0],u=[-1,1],c=Math.cos(a),s=Math.sin(a),A=[c,s,type?s:-s,type?-c:c],v=apply2(A,u),g=plot(2.7),z=g.loop(t=>mul(trig(t),2.15),'var(--soft)',1,'none',dash)
 if(type){let b=trig(a/2);z+=g.segment(mul(b,-6),mul(b,6),lilac,1.7,dash)+g.segment(x,y,'var(--muted)',1.25,dash)}
 else z+=g.join(sample(50,t=>mul(trig(a*t),2.15)),orange,2)
 z+=g.vec(x,blue,'x')+g.vec(y,aqua,'y',[0,0],[0,24])+g.segment([0,0],u,orange,1.6,dash)+g.vec(v,orange,'Bu')
 return result(g.fig(z,'旋转与关于直线的镜像'),R`B\approx${two(...A)},\qquad B^TB=I,\quad \det B=${type?-1:1}`,type?'紫色线是镜面。沿镜面的分量保留，法线分量翻转。镜面方向与两条等长向量的和共线。':'旋转将每根向量顺时针转过相同的角度，保留平面的定向。橙色虚线是另一根参考向量。',leg('输入 x','共同目标 y','辅助向量'))
},'为什么旋转与反射可以作用出同一个目标，却仍然不同？','一个向量的像没有确定整个映射。观察与它无关的第二根向量，便会发现旋转与镜像的差异，行列式也分别是 1 与 −1。')
define('qr','从固定的实对称矩阵开始，增加迭代步数，观察两条曲线。',{k:['QR 迭代步数',0,12,1,3]},({k})=>{
 let a=2,b=1,d=2,arr=[];
 for(let i=0;i<=12;i++){
 arr.push([a,b,d]);let r=Math.hypot(a,b),c=a/r,s=b/r;
 [a,b,d]=[a*c*c+2*b*s*c+d*s*s,(d-a)*s*c+b*(c*c-s*s),a*s*s-2*b*s*c+d*c*c]
 }
 let [p,q,u]=arr[k],to=(i,v)=>[43+35.6*i,277-v*76],z='';
 for(let i=0;i<=3;i++)z+=line(to(0,i),to(12,i),dim)+txt([26,to(0,i)[1]+5],i,'var(--muted)',14)
 for(let j=0;j<=12;j++)z+=txt([to(j,0)[0],300],j,'var(--muted)',13)
 z+=line(to(k,0),to(k,3.25),'var(--soft)',1.4,dash)
 ;[[0,blue],[2,aqua],[1,orange]].forEach(([idx,color])=>{
 z+=path(arr.map((r,i)=>to(i,r[idx])),color,2.4)+dot(to(k,arr[k][idx]),5,color,'stroke="var(--paper)" stroke-width="1.5"')
 })
 return result(svg(z,500,320,'labsvg','QR迭代中对角元向特征值靠近，非对角元趋零'),R`A_{${k}}\approx${matrixTex([[round(p,6),round(q,6)],[round(q,6),round(u,6)]])},\quad\operatorname{tr}A_k=4,\quad\det A_k=3`,R`起点为 $A_0=${two(2,1,1,2)}$。各步都满足 $A_{k+1}=Q_k^TA_kQ_k$，所以特征值始终是 3 和 1。当前非对角元为 $${round(q,7)}$。`,leg('第一对角元','第二对角元','非对角元'))
},'某一步对角线数字已经很接近 3 与 1，能直接说它们就是精确特征值吗？','一般不能。有限步下三角部分仍可能非零。可以结合残量和所需精度判断是否足够近。',[['初始',{k:0}],['第一步',{k:1}],['第十步',{k:10}]])
define('spectral','沿两根正交特征方向调整倍率，比较相加后的输出。',{a:['第一特征值',-2,3,.1,2],b:['第二特征值',-2,3,.1,.5],deg:['输入角度（度）',0,360,5,85],ang:['特征轴角度（度）',0,180,5,30]},v=>{
 const u=trig(deg(v.ang)),w=[-u[1],u[0]],x=trig(deg(v.deg)),p=mul(u,prod(u,x)*v.a),q=mul(w,prod(w,x)*v.b),y=add(p,q),g=plot(3.25);
 let s=g.segment(mul(u,-8),mul(u,8),aqua,1.2,dash)+g.segment(mul(w,-8),mul(w,8),orange,1.2,dash)+g.vec(x,blue,'x')+g.vec(p,aqua)+g.vec(q,orange,'',p)+g.vec(y,lilac,'Ax',[0,0],[0,-16])
 return result(g.fig(s,'特征轴上的分量分别缩放再相加'),R`A=${v.a}uu^T${v.b<0?'':'+'}${v.b}vv^T,\qquad Ax\approx ${vecTex(y)}`,v.a===v.b?'两个系数相同，矩阵就是单位阵的标量倍。此时谱分解按不同根分组只剩一个谱阵 I。':'绿、橙两条轴正交。先分别投影，再乘各自特征值，最后首尾相接得到紫色输出。将其中一个倍率设为零会抹掉相应方向。',[[blue,'输入'],[aqua,'第一份'],[orange,'第二份'],[lilac,'输出']])
},'怎样将这个装置调成正交投影？','将一条轴的特征值调到 1，另一条调到 0。这样一份分量原样通过，另一份清零，再做一次结果不变。',[['正交投影',{a:1,b:0}],['镜像反射',{a:1,b:-1}],['恒等',{a:1,b:1}]])
function cell(x,y,w,h,bg,stroke='none',r=6,opt=''){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${stroke}" ${opt}/>`}
define('eliminate','每次只做一次合法行变换。哪些列是原矩阵的主元列？',{s:['消元步骤',0,4,1,2]},({s})=>{
 let arr=[[[1,2,1,0],[2,4,3,-1],[1,2,2,-1]],[[1,2,1,0],[0,0,1,-1],[1,2,2,-1]],[[1,2,1,0],[0,0,1,-1],[0,0,1,-1]],[[1,2,1,0],[0,0,1,-1],[0,0,0,0]],[[1,2,0,1],[0,0,1,-1],[0,0,0,0]]],ops=['A',R`R_2\leftarrow R_2-2R_1`,R`R_3\leftarrow R_3-R_1`,R`R_3\leftarrow R_3-R_2`,R`R_1\leftarrow R_1-R_2`],hint=['第一列从左上角的 1 开始，消去其下方的 2 与 1。','第一列的第二个元素已变为零，继续处理第三行。','第二列恰是第一列的两倍。第三列出现新主元，第二和第三行已经相同。','零行意味着原来的三条约束有冗余。此时为阶梯形，继续向上消元。','到达行最简形。回原矩阵抽第 1、3 列作 B，取最简形非零行作 C，则 A=BC。自由变量为第二和第四个分量。'];
 let z='',row=[-1,1,2,2,0][s]
 for(let j=0;j<4;j++){
 z+=txt([126+j*82,53],'第 '+(j+1)+' 列',j===0||j===2&&s>=2?blue:'var(--muted)',15);
 for(let i=0;i<3;i++){
 let x=126+82*j,y=100+60*i,piv=(!i&&!j||i===1&&j===2&&s>=2)
 z+=cell(x-35,y-24,70,49,piv?'var(--bsoft)':i===row?'var(--gsoft)':'var(--panel)',piv?blue:dim,7)+txt([x,y+8],arr[s][i][j],piv?blue:i===row?aqua:ink,24,'middle','font-family="Georgia"')
 }}
 z+=path([[84,73],[73,73],[73,247],[84,247]],ink,2.4)+path([[415,73],[426,73],[426,247],[415,247]],ink,2.4)+txt([250,284],s===4?'行最简形 · 两个主元':s===3?'行阶梯形 · 一行归零':s===0?'原矩阵':'第 '+s+' 步',ink,16);
 return result(svg(z,500,320,'labsvg','三行四列矩阵的消元过程'),s===4?R`A=${matrixTex([[1,1],[2,3],[1,2]])}${matrixTex(arr[4].slice(0,2))}`:ops[s]+(s===0?'='+matrixTex(arr[0]):''),hint[s],leg('主元','本步操作的行'))
},'如何从最后的矩阵读出零空间的一组基？',R`由 $x_1=-2x_2-x_4,\ x_3=x_4$，取 $x_2,x_4$ 为自由变量，得到 $(-2,1,0,0)^T$ 与 $(-1,0,1,1)^T$。代回最初的矩阵可以核对。`,[['原矩阵',{s:0}],['阶梯形',{s:3}],['满秩分解',{s:4}]])
const casesBlocks=[[[1,2],[2,2]],[[2,2],[1,1]],[[1,1,2],[]],[[2,2],[]],[[3],[1,1]],[[1,2,3],[2]]];
const pFactor=(l,e)=>e?((l===0?'z':'(z-2)')+(e===1?'':'^{'+e+'}')):'';
define('smith','把根 0 和 2 的初等因子分行，从右边对齐后按列相乘。',{mode:['块的长度',['0 根 1、2 阶，2 根 2、2 阶','0 根 2、2 阶，2 根 1、1 阶','只有 0 根，1、1、2 阶','只有 0 根，2、2 阶','0 根 3 阶，2 根 1、1 阶','0 根 1、2、3 阶，2 根 2 阶'],4]},({mode})=>{
 const [a,b]=casesBlocks[mode],n=[...a,...b].reduce((n,v)=>n+v,0),left=n-Math.max(a.length,b.length),rows=[a,b].map(arr=>[...Array(n-arr.length).fill(0),...arr]),cw=392/n;
 let z=txt([249,35],'每一格记录该根的指数',ink,17);let ps=[];
 for(let j=0;j<n;j++){
 let x=80+cw*(j+.5);z+=txt([x,72],'d'+(j+1),j===n-1?lilac:'var(--muted)',16)
 for(let i=0;i<2;i++){
 let active=rows[i][j]>0,c=i===0?blue:aqua,y=117+74*i;
 z+=cell(x-cw*.44,y-27,cw*.88,54,active?(i?'var(--gsoft)':'var(--bsoft)'):'var(--panel)',active?c:dim,7)+txt([x,y+8],rows[i][j],active?c:'var(--soft)',22)
 }
 if(j===n-1)z+=cell(x-cw*.49,50,cw*.98,183,'none',lilac,9,'stroke-dasharray="5 4" stroke-width="1.8"')
 ps.push((pFactor(0,rows[0][j])+pFactor(2,rows[1][j]))||'1')
 }
 z+=txt([46,121],'根 0',blue,16)+txt([46,197],'根 2',aqua,16)+txt([246,271],'前 '+left+' 个不变因子为 1，最后一列给出最小多项式',ink,15)
 return result(svg(z,500,320,'labsvg','同一根的指数右对齐排列'),[R`(d_1,\ldots,d_{${n}})=\left(${ps.join(',\\ ')}\right)`,R`m_A(z)=${ps.at(-1)},\quad\chi_A(z)=${pFactor(0,a.reduce((p,c)=>p+c,0))}${pFactor(2,b.reduce((p,c)=>p+c,0))}`],R`所有块的阶数加起来为 $${n}$，所以应写 $${n}$ 个不变因子。每一行的指数向右不下降，因此相邻列满足整除关系。`,[[blue,'根 0'],[aqua,'根 2'],[lilac,'最大指数']])
},'缺位应该补 0 还是补 1？','表格记录指数，所以缺位补 0。写成实际因子时，零次幂等于 1。')
const partitions=[[2,2],[2,1,1],[3,1],[4],[1,1,1,1],[3,2,1]];
define('jordan','让 N 沿每条链前进一步。比较“2 + 2”和“2 + 1 + 1”两个方案。',{mode:['同一特征根的块',partitions.map(a=>a.join(' + ')),1],k:['核的幂次 k',0,4,1,1]},({mode,k})=>{
 let parts=partitions[mode],n=parts.reduce((p,c)=>p+c,0),max=parts[0],b=j=>parts.reduce((t,r)=>t+Math.min(Math.max(j,0),r),0);
 let z=txt([250,30],'每次作用 N，链向左移动一格',ink,16),dy=201/parts.length;
 for(let i=0;i<parts.length;i++){
 let y=53+(i+.5)*dy;z+=txt([61,y+5],parts[i]+' 阶块',ink,16)
 for(let j=0;j<parts[i];j++){
 let x=152+87*j;
 if(j>0)z+=arrow([x-21,y],[x-65,y],'var(--soft)',1.7,7)
 z+=dot([x,y],18,j<k?'var(--gsoft)':'var(--bsoft)',`stroke="${j<k?aqua:blue}" stroke-width="1.65"`)+txt([x,y+5],'v'+(j+1),j<k?aqua:blue,15)
 }}
 z+=txt([250,291],'核维数  '+Array.from({length:max+1},(_,j)=>b(j)).join('  ·  '),ink,17)
 let f=R`b_{${k}}=\dim\ker N^{${k}}=${b(k)},\qquad\operatorname{rank}N^{${k}}=${n-b(k)}`;
 return result(svg(z,500,320,'labsvg','若尔当链示意图，绿色节点已进入核'),[R`\chi_A(z)=(z-\lambda)^{${n}},\qquad m_A(z)=(z-\lambda)^{${max}}`,f],R`这里 $N=A-\lambda I$。总维数 ${n}，几何重数 ${parts.length}，最大块 ${max} 阶。${k===0?'零次幂是单位阵，核为零空间。':`本次核维数增加了 ${b(k)-b(k-1)}，恰好等于至少 ${k} 阶的块数。`}`,leg('尚未归零','已被 Nᵏ 送到零'))
},'为什么 2 + 2 与 2 + 1 + 1 的最小多项式相同？','最大块都是二阶，故同一个二次因子便能消去所有块。特征向量却分别有 2 和 3 个独立方向，矩阵不能相似。',[['2 + 2',{mode:0,k:1}],['2 + 1 + 1',{mode:1,k:1}],['四阶单块',{mode:3,k:2}]])
define('svd','看单位圆怎样经过两个正交操作和一次按轴拉伸。',{step:['观察阶段',['输入单位圆','旋转到右奇异基','沿两轴拉伸','转到输出基'],3],s:['第一轴伸缩 s',0,3,.1,2.1],r:['第二轴伸缩 r',0,3,.1,.8],theta:['输出旋转（度）',-90,90,5,30]},({step,s,r,theta})=>{
 let f=t=>{let q=trig(t);if(step>0)q=turn(q,deg(-25));if(step>1)q=[s*q[0],r*q[1]];if(step===3)q=turn(q,deg(theta));return q};
 let g=plot(3.25),z=g.loop(trig,'var(--soft)',1.4,'none',dash)+g.loop(f,blue,2.7,blue,'fill-opacity=".09"')
 for(let i=0;i<24;i++)z+=g.point(f(i*Math.PI/12),i===0?orange:blue,i===0?5:2.6)
 if(step<2||s>0)z+=g.vec(f(deg(25)),aqua,['v₁','e₁','s e₁','s u₁'][step])
 if(step<2||r>0)z+=g.vec(f(deg(115)),lilac,['v₂','e₂','r e₂','r u₂'][step])
 let hi=Math.max(s,r),lo=Math.min(s,r);
 return result(g.fig(z,'圆的像与两条伸缩轴'),[R`A=R_{${theta}^\circ}${two(s,0,0,r)}R_{-25^\circ}`,R`\|A\|_2=${hi},\quad\|A\|_F\approx${round(Math.hypot(s,r))},\quad\kappa_2=${lo?round(hi/lo):'\\text{不可逆}'}`],R`图中显示${['原始单位圆','仅做输入旋转后的圆，橙色标记点改变位置','两条坐标轴按给定倍率伸缩的结果','完整变换的像'][step]}。数值对应完整矩阵，图上第 1、2 轴按操作顺序标记。奇异值按降序排列为 $${hi},${lo}$。${lo?'当半轴相等时，圆仍是圆。':hi?'一个奇异值为零，图形坍缩成线段。':'两个奇异值为零，像只剩原点。'}`,[[blue,'当前边界'],[orange,'标记点'],[aqua,'第一轴'],[lilac,'第二轴']])
},'只改变输出旋转角，会改变最大放大倍率吗？','不会。旋转保持二范数，单位圆的像只改变朝向，半轴长度保持。',[['伸缩',{s:2,r:1,step:3}],['秩一',{s:2.2,r:0,step:3}],['保长度',{s:1,r:1,step:3}]])
define('norm','从 p=1 开始增大 p，观察同一方向上的单位边界。',{p:['指数 p（最右端为 ∞）',1,21,.5,2],ang:['方向角（度）',0,360,5,40]},({p,ang})=>{
 let g=plot(1.45),norm=v=>p===21?Math.max(...v.map(Math.abs)):(Math.abs(v[0])**p+Math.abs(v[1])**p)**(1/p),f=t=>{let u=trig(t);return mul(u,1/norm(u))},u=trig(deg(ang)),end=f(deg(ang)),z=g.loop(trig,'var(--soft)',1.2,'none',dash)+g.loop(f,blue,2.7,blue,'fill-opacity=".12"')+g.vec(end,aqua,'p = '+(p===21?'∞':p),[0,0],[13,-11])+g.point(end,aqua,5)
 let l=p===21?'\\infty':p;
 return result(g.fig(z,'二维 p 范数的单位球'),R`\|x\|_{${l}}=1,\quad x\approx ${vecTex(end)},\qquad\|x\|_2\approx ${round(mag(end))}`,R`取固定向量 $(3,4)^T$，这一范数下长度为 $${round(norm([3,4]))}$。${p===1?'单位边界是菱形。':p===2?'单位边界恰好是欧氏圆。':p===21?'极限图形是正方形，最大分量的绝对值为 1。':'随着 p 增大，边界逐渐靠近正方形。'}`,[[blue,'p 范数单位球'],[aqua,'单位向量'],['var(--soft)','欧氏圆']])
},'同一向量的 p 范数随 p 增大而减小，为什么单位球反而变大？','要维持同样的单位长度，某些方向上就能走得更远。例如在对角线上，边界点从 $(1/2,1/2)$ 移到 $(1,1)$。',[['p = 1',{p:1}],['p = 2',{p:2}],['p = ∞',{p:21}]])
define('discs','拖动耦合系数，观察三个圆盘与实际特征值的位置。',{a:['非对角耦合 a',0,1.6,.01,.45],s:['中间坐标缩放 d',.5,2,.05,1]},({a,s})=>{
 const centers=[2,4,6],r=[a*s,2*a/s,a*s],roots=[4-Math.sqrt(4+2*a*a),4,4+Math.sqrt(4+2*a*a)],S=Math.min(48,131/Math.max(2.55,r[1]),223/(2+r[0])),g=plot(4,[250-4*S,159],S);
 let z='';
 for(let i=0;i<3;i++){
 let c=[blue,lilac,aqua][i],x=centers[i],y=g.to([x,0]);
 z+=dot(y,r[i]*g.z,c,`stroke="${c}" stroke-width="1.8" fill-opacity=".13"`)+dot(y,2.9,c)
 z+=textAt([y[0],Math.max(17,y[1]-r[i]*g.z-10)],'R'+(i+1)+' = '+round(r[i],2),c,14)
 }
 roots.forEach(x=>z+=g.point([x,0],orange,5.2))
 return result(g.fig(z,'三个盖尔圆盘与已知精确特征值'),[R`A=${matrixTex([[2,a,0],[a,4,a],[0,a,6]])},\quad D=\operatorname{diag}(1,${s},1)`,R`\lambda\approx ${roots.map(x=>round(x,3)).join(',\\ ')}`],R`画的是 $D^{-1}AD$ 的行圆盘。相邻圆心相距 2，半径和为 $${round(r[0]+r[1])}$。`+(r[0]+r[1]<2-1e-10?'三个圆盘两两分离，能断定每盘有且只有一根。':'圆盘相交或相切，仅用当前圆盘无法逐盘数根。观察橙色点，实际的根仍可能互异。'),[[blue,'第一行'],[lilac,'第二行'],[aqua,'第三行'],[orange,'实际特征值']])
},'为什么调节 d 只改变圆盘，不移动橙色点？','对角矩阵可逆，缩放前后相似，特征多项式不变。此例的特征值是 $4$ 和 $4\\pm\\sqrt{4+2a^2}$。半径却受非对角元素比例影响。',[['独立三盘',{a:.4,s:1}],['三盘重叠',{a:.69,s:1}],['缩放后分离',{a:.69,s:1.4}]])
define('series','让同一个根位于单位圆内、边界或外部，再观察级数部分和。',{a:['特征值 λ',-1.2,1.2,.05,-1],b:['超对角元 b',0,1,.25,1],p:['分母 k 的次数',['0 · 几何级数','1 · 除以 k','2 · 除以 k²'],2],k:['项数 N',3,70,1,28]},({a,b,p,k})=>{
 let s=0,t=0,marr=[[0,0,0]],sumAbs=0;
 for(let i=1;i<=k;i++){let x=a**i/i**p,y=b*i*a**(i-1)/i**p;s+=x;t+=y;sumAbs+=Math.abs(y);marr.push([s,t,sumAbs])}
 let top=Math.max(1,...marr.flat().map(Math.abs))*1.08,scale=110/top,to=(i,v)=>[60+412*i/k,156-v*scale],z='';
 for(let i=-2;i<=2;i++){
 let val=top*i/2,y=to(0,val)[1];z+=line([60,y],[474,y],i?dim:'var(--soft)',1.2)+txt([51,y+4],Math.abs(val)>9999?val.toExponential(0):round(val,2),'var(--muted)',12,'end')
 }
 for(let j=0;j<=4;j++){let i=Math.round(j*k/4);z+=txt([to(i,0)[0],297],i,'var(--muted)',14)}
 ;[blue,aqua,orange].forEach((c,j)=>{if(j&&!b)return;let points=marr.map((v,i)=>to(i,v[j]));z+=path(points,c,j===2?1.8:2.35,'none',j===2?dash:'')+dot(points.at(-1),4,c)})
 let why=Math.abs(a)<1?'根严格在单位圆内，指数衰减控制全部多项式因子，级数绝对收敛。':Math.abs(a)>1?'根在单位圆外，指数增长压过分母，连对角通项也不趋零。':p===0?'边界上的几何级数通项不趋零，级数发散。':b&&p===1?'超对角中 k 被约掉，通项不趋零，级数发散。':b&&p===2?a<0?'右上角是交错调和级数的倍数。级数收敛但不绝对收敛，橙色绝对值和持续增长。':'右上角含正调和级数，级数发散。':p===2?'没有高阶块，平方倒数级数控制每一项，绝对收敛。':a===1?'对角为正调和级数，发散。':'对角为交错调和级数，条件收敛。';
 return result(svg(z,500,320,'labsvg','矩阵幂级数部分和随项数变化'),[R`A=${two(a,b,0,a)},\quad S_N=\sum_{k=1}^N\frac{A^k}{k^{${p}}}`,R`S_{${k}}\approx ${two(s,t,0,s)}`],why+' 图形显示有限步，判断依据是通项公式。',leg('对角部分和','右上角部分和','右上角绝对值和'))
},'边界处同样的根，为什么超对角非零会改变结论？',R`$A^k$ 的右上角为 $kb\lambda^{k-1}$。分母若是 $k^2$，这一项还剩 $1/k$ 量级，恰好能把绝对收敛改变为条件收敛或发散。`,[['绝对收敛',{a:-1,b:0,p:2}],['条件收敛',{a:-1,b:1,p:2}],['发散',{a:1,b:1,p:2}],['圆内收敛',{a:.8,b:1,p:1}]])
define('exp','选择一个线性系统，拖动时间，看初值和当前状态之间的轨迹。',{mode:['系统',['旋转','旋转并衰减','二阶 Jordan 块','投影方向增长','三阶 Jordan 块'],1],t:['时间 t',0,6.3,.05,2.5],rate:['增长率 α',-.8,.5,.05,-.25]},({mode,t,rate})=>{
 let a=[0,-Math.abs(rate),rate,rate,2][mode];
 let at=s=>{let f=Math.exp(a*s);if(mode<2)return mul(trig(s),f)
 if(mode===2)return [s*f,f];if(mode===3)return add([1,1],mul([1,-1],f));return [s*s/2,s]};
 let x=at(t),seq=sample(148,k=>at(t*k)),vmax=Math.max(1,...seq.map(([x,y])=>Math.max(Math.abs(x)*.65,Math.abs(y)))),g=plot(vmax*1.24),z=g.join(seq,blue,2.5)+g.vec(x,aqua,mode===4?'y(t)':'x(t)',[0,0],[x[0]<0?-17:18,-10])+g.point(at(0),orange,5)+g.point(x,aqua,5)
 let A=mode<2?two(a,-1,1,a):mode===2?two(a,1,0,a):mode===3?two(a/2,-a/2,-a/2,a/2):matrixTex([[2,1,0],[0,2,1],[0,0,2]])
 let f=[R`\binom{\cos t}{\sin t}`,R`e^{${a}t}\binom{\cos t}{\sin t}`,R`e^{${a}t}\binom{t}{1}`,R`\binom{1}{1}+e^{${a}t}\binom{1}{-1}`,R`e^{2t}${matrixTex([['t^2/2'],['t'],['1']])}`][mode];
 let why=['旋转生成矩阵反对称，长度保持为 1。纯旋转时增长率固定为 0。','为便于观察衰减，此模式采用负的增长率绝对值。振荡与衰减同时发生。','初值为第二个基向量。超对角的 1 使第一分量多出因子 t，负增长率下它仍最终趋零。','初值分解成恒定的 (1,1) 与沿 (1,−1) 演化的分量。增长率为零时两部分都保持。','对应 2025 年第五题。图上显示剥离指数因子后的前两个坐标 (t²/2,t)，实际状态还需乘回指数，增长率固定为 2。'][mode]
 return result(g.fig(z,'线性系统随时间演化的轨迹'),[R`A=${A},\qquad x(t)=${f}`,mode===4?R`(e^{-2t}x_1,e^{-2t}x_2)\approx${vecTex(x)}`:R`x(${round(t)})\approx ${vecTex(x)}`],why,leg('已走过的轨迹','当前向量','起点'))
},'指数前的多项式因子能否战胜负指数的衰减？','任意固定次数的时间多项式乘上严格负实部的指数，最终都趋于零。若实部恰为零，就需要另外看振荡与块大小。',[['纯旋转',{mode:0,t:3.15}],['稳定螺旋',{mode:1,t:6.3,rate:-.35}],['剪切',{mode:2,rate:0,t:2}],['真题三阶块',{mode:4,t:2}]])
define('story','保持输入不动，切换四个章节。再选“从核出发”，看看哪一步会把向量送到零。',{
 mode:['观察哪一步',['第一章 · 分解与正交投影','第二章 · 施加 A','第三章 · 连乘 A 的幂','第四章 · 指数演化'],0],
 x:['输入横坐标',-3,3,.25,3],y:['输入纵坐标',-3,3,.25,1],
 k:['连乘次数 k',1,4,1,2],t:['时间 t',-.5,.7,.025,.3]},({mode,x,y,k,t})=>{
 const src=[x,y],u=[1,-2],v=[2,1],a=(x-2*y)/5,b=(2*x+y)/5,p=mul(u,a),q=mul(v,b),factor=[1,5,5**k,Math.exp(5*t)][mode]
 let dst=add(mul(p,factor),q,mode===3?1:0)
 const bound=Math.max(3.45,...[src,dst,p,q].map(r=>Math.max(Math.abs(r[0])*.65,Math.abs(r[1]))))*1.12,g=plot(bound)
 let z=g.segment(mul(u,-2*bound),mul(u,2*bound),aqua,1.9,dash)+g.segment(mul(v,-2*bound),mul(v,2*bound),orange,1.65,dash)
 z+=textAt(g.to([-.42*bound,.84*bound]),'u',aqua,17)+textAt(g.to([1.27*bound,.635*bound]),'v',orange,17)
 z+=g.segment(p,src,orange,1.6,dash)+g.segment(q,src,aqua,1.3,dash)+g.vec(q,orange,'',[0,0],[0,0],2)+g.vec(p,aqua,'',[0,0],[0,0],3)
 if(mode===3)z+=g.segment(q,dst,lilac,2,dash)+g.join(sample(64,s=>add(q,p,Math.exp(5*s*t))),lilac,1.9)
 z+=g.vec(src,blue,'',[0,0],[0,0],2.9)+g.point(src,blue,5)
 if(mode>0)z+=g.vec(dst,lilac,'',[0,0],[0,0],2.9)+g.point(dst,lilac,5.2)
 else z+=g.point(p,aqua,4.7)
 let message=[
 '沿绿色直线的分量是投影 p。橙色分量 q 与它垂直。两者按平行四边形法则相加回到输入。',
 '矩阵 A 把 u 方向乘 5，把 v 方向清零。试选“从核出发”，输出立刻成为零向量。',
 '第一次乘法已将 v 方向清零。此后每多乘一次，剩余分量扩大 5 倍。注意观察坐标刻度的变化。',
 '指数演化保留了整个 q，因为零特征值的指数为 1。其余分量按时间指数伸缩。把 t 调回零会还原输入。'][mode]
 let note=(!x&&!y)?'输入为零向量。四种线性操作都会保留零向量。':a===0?(mode===3?'现在 x 在核中，指数演化对任意时间均保留这个初值。':'现在 x 完全沿 v，p 为零。投影和正整数次幂都得到零，改选第四章看指数的区别。'):b===0?'现在 x 完全沿 u，投影就是自身。输出只涉及这一条特征方向。':message
 let expr=[R`Px=p`,R`Ax=5p`,R`A^{${k}}x=${5**k}p`,R`e^{tA}x=e^{${round(5*t)}}p+q`][mode]
 return result(g.fig(z,'输入向量在 u 与 v 上的正交分解及变换后的结果'),[R`p=${vecTex(p)},\quad q=${vecTex(q)},\quad x=p+q`,expr+(mode===3?R`\approx`:'=')+vecTex(dst)],note,
 [[blue,'输入 x'],[aqua,'沿 u 的 p'],[orange,'沿 v 的 q'],...(mode?[[lilac,'变换结果']]:[])])
},'为什么同一个初值在矩阵幂下会消失，在指数下却能保留？',R`取 $x=(2,1)^T$，它恰在 $A$ 的核内。于是 $A^kx=0$ 对 $k\ge1$ 都成立，但指数展开的常数项 $Ix$ 没有消失，所以 $e^{tA}x=x$。`,[['原例',{x:3,y:1}],['从核出发',{x:2,y:1}],['沿 u 出发',{x:1,y:-2}]])

const artLab=(s,t)=>svg(s,500,320,'labsvg',t),fat='font-weight="650"',quiet='var(--muted)'
function labTitle(t,y=36,c=ink){return txt([250,y],t,c,18,'middle',fat)}
function labBox(x,y,w,h,label,c=blue,light=false,fs=20){
 return cell(x-w/2,y-h/2,w,h,c,'none',8,`opacity="${light?.052:.11}"`)+cell(x-w/2,y-h/2,w,h,'none',c,8,`stroke-width="1.3" opacity="${light?.25:.65}"`)+txt([x,y+fs*.34],label,c,fs,'middle',fat)
}
function labTable(x,y,w,h,arr,mark){
 return arr.map((row,i)=>row.map((v,j)=>{
 let c=mark(i,j)
 return labBox(x+j*w,y+i*h,w-6,h-6,v,c||quiet,!c,20)
 }).join('')).join('')
}
define('entry','先选结果矩阵里的一个位置，再按颜色找出左矩阵的一行与右矩阵的一列。',{i:['结果中的行',['第一行','第二行'],0],j:['结果中的列',['第一列','第二列'],1],k:['左阵中心列的上项',-4,4,1,-2]},({i,j,k})=>{
 let a=[[1,k,3],[0,2,-1]],b=[[1,3],[4,-1],[2,1]],out=a.map(r=>[0,1].map(y=>r.reduce((s,x,h)=>s+x*b[h][y],0))),p=a[i].map((x,h)=>x*b[h][j])
 let s=txt([118,71],'A · 2 × 3',blue,17,'middle',fat)+txt([284,42],'B · 3 × 2',aqua,17,'middle',fat)+txt([428,71],'AB',lilac,17,'middle',fat)
 s+=labTable(64,123,53,51,a,(x,y)=>x===i&&blue)+labTable(258,92,53,48,b,(x,y)=>y===j&&aqua)+labTable(402,123,53,51,out,(x,y)=>x===i&&y===j&&lilac)
 s+=txt([210,156],'×',ink,24)+txt([357,156],'=',ink,23)
 s+=range(3,h=>labBox(69+h*108,270,84,46,p[h],blue,false,20)+txt([123+h*108,276],h<2?'+':'=',quiet,21))
 s+=labBox(428,270,82,46,out[i][j],lilac)+txt([250,234],'逐项相乘，再相加',quiet,15)
 const ng=x=>x<0?'('+x+')':String(x)
 return result(artLab(s,'高亮显示行乘列对应的三个乘积'),R`(AB)_{${i+1}${j+1}}=${a[i].map((x,h)=>ng(x)+'\\cdot '+ng(b[h][j])).join('+')}=${out[i][j]}`,i===1?'正在计算第二行。改变第一行中的数字，第二行的结果完全不动。':'这一个元素由三个乘积相加得到。改变左边第一行的中心值，结果中第一行的两个元素都会随之变化。',[[blue,'左边的一行'],[aqua,'右边的一列'],[lilac,'结果元素']])
},'如果交换顺序，BA 有多少个元素？','左边 B 有三行，右边 A 有三列，内侧维数同为二。乘积 BA 是三阶方阵，共九个元素。',[['左上角',{i:0,j:0}],['右下角',{i:1,j:1}],['让右上为 2',{i:0,j:1,k:4}]])
define('numbers','把同一组坐标搬到三种运算下。先猜一下，乘以零会落在哪里？',{mode:['运算约定',['普通实数','把零点移到 3','正数乘法与幂'],2],t:['输入的坐标',-2,2,1,2],c:['数乘系数',-2,2,1,-1]},({mode,t,c})=>{
 const f=x=>mode===0?x:mode===1?x+3:2**x,as=x=>mode===2&&x<0?'1/'+(2**(-x)):String(f(x)),X=x=>250+49*x
 let s='',a=c*t
 const rows=[['坐标',x=>String(x),blue],['普通',x=>String(x),aqua],['平移',x=>String(x+3),aqua],['幂运算',x=>x<0?'1/'+2**(-x):String(2**x),orange]]
 s+=labTitle(['普通实数运算','把加法单位元移到 3','用二的幂标正数'][mode],32)
 ;[rows[0],rows[mode+1]].forEach(([label,fn,col],r)=>{
 const y=96+r*114
 s+=txt([33,y-27],label,quiet,15,'start',fat)+arrow([32,y],[473,y],quiet,1.15,8)
 for(let v=-4;v<=4;v++){
 let x=X(v)
 s+=line([x,y-4],[x,y+4],quiet,1)+txt([x,y+26],fn(v),v===0?lilac:v===(r?a:t)?(r?orange:blue):ink,16,'middle',v===0||v===(r?a:t)?fat:'')
 }
 s+=dot([X(0),y],5.5,lilac)+arrow([X(0),y-12],[X(r?a:t),y-12],r?orange:blue,3.4,9)+dot([X(r?a:t),y],5.4,r?orange:blue)
 })
 s+=line([250,129],[250,187],lilac,1.6,dash)+labBox(100,280,132,42,'零向量  '+as(0),lilac,false,16)+labBox(250,280,135,42,'输入  '+as(t),blue,false,16)+labBox(400,280,135,42,'输出  '+as(a),orange,false,16)
 const formula=[R`x\oplus y=x+y,\quad c\odot x=cx`,R`x\oplus y=x+y-3,\quad c\odot x=c(x-3)+3`,R`x\oplus y=xy,\quad c\odot x=x^c`][mode]
 return result(artLab(s,'输入坐标经数乘后落到所选运算的数轴'),[formula,R`(${c})\odot ${as(t)}=${as(a)},\quad ${as(t)}\oplus ${as(-t)}=${as(0)}`],['直接把坐标当成数，坐标零就表示数字零。','每个数都比它的坐标大三。先减三做普通数乘，最后加回三。','下轴按对数刻度放置正数，沿坐标走一步相当于乘二。坐标零对应数字 1，坐标相反的两个正数互为倒数。'][mode],[[blue,'输入坐标'],[orange,'数乘结果'],[lilac,'零向量']])
},'在正数空间里，为什么 1 的负向量仍然是 1？','这里相加就是相乘。零向量是 1，要求 $1\\oplus v=1$ 便得到 $v=1$。任何向量空间中，零向量的负向量都是它自身。',[['乘零',{c:0}],['取负向量',{c:-1}],['加倍',{c:2}]])
define('span','紫色点是两个方向按比例相加的结果。把第二根箭头转到与第一根平行会怎样？',{t:['方向夹角（度）',0,180,5,55],a:['第一向量的系数',-2,2,.25,1.25],b:['第二向量的系数',-2,2,.25,1]},({t,a,b})=>{
 let u=[1,0],v=trig(deg(t)),w=add(mul(u,a),mul(v,b)),g=plot(3),flat=t===0||t===180,s=''
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)s+=dot(g.to(add(mul(u,i),mul(v,j))),2.7,aqua,'opacity=".5"')
 s+=flat?g.segment([-6,0],[6,0],lilac,6,'opacity=".2"'):poly([[0,0],u,add(u,v),v].map(g.to),blue,1.4,blue,'fill-opacity=".09"')
 s+=g.segment([a,0],w,orange,2.2,dash)+g.segment(mul(v,b),w,blue,1.4,dash)+g.vec(u,blue,'u',[0,0],[8,37])+g.vec(v,orange,'v',[0,0],[0,-11])+g.point(w,lilac,6.5)+textAt(add(g.to(w),[12,-14]),'w',lilac)+labBox(415,29,142,36,'维数  '+(flat?1:2),lilac,false,16)
 return result(g.fig(s,'线性组合点阵与两个生成向量'),[R`w=au+bv\approx${vecTex(w)}`,R`\det[u,v]=\sin ${t}^\circ\approx ${round(v[1])}`],flat?'两个方向平行。即使两个系数都变化，也只能到达横轴上的点。每个可达点都有无穷多组系数。':'点阵展示的是整数系数组合。让两个系数取遍实数，就能铺满整个平面。两箭头不平行时，每个点只对应一组系数。',[[blue,'u'],[orange,'v'],[lilac,'组合 w']])
},'把方向调成 180°，再让两个系数相同，为什么组合为零？','此时 $v=-u$，所以 $au+bv=(a-b)u$。令两个系数相等且非零，直接得到一条非平凡零关系。',[['平行',{t:0}],['垂直',{t:90}],['相消',{t:180,a:1,b:1}]])
define('closure','两点都在直线 y = h 上，改变线性组合，看看结果是否还在线上。',{h:['直线高度 h',-1.5,1.5,.25,1],a:['左点系数 a',-1,1,.25,1],b:['右点系数 b',-1,1,.25,1]},({h,a,b})=>{
 let u=[-1.5,h],v=[1.5,h],w=add(mul(u,a),mul(v,b)),g=plot(3.4),ok=Math.abs(w[1]-h)<1e-8
 let s=g.segment([-10,h],[10,h],aqua,3.4)+g.point(u,blue,6)+g.point(v,blue,6)+textAt(add(g.to(u),[-13,-12]),'u',blue)+textAt(add(g.to(v),[13,-12]),'v',blue)
 s+=g.segment(w,[w[0],h],orange,2.3,dash)+g.point(w,orange,6)+textAt(add(g.to(w),[17,21]),'w',orange)+labBox(400,32,167,40,ok?'在线上':'离开直线',ok?aqua:orange,false,17)
 return result(g.fig(s,'直线上两个点与线性组合结果'),[R`w=au+bv=${vecTex(w)}`,R`w_2=(a+b)h=${round(w[1])}${ok?'=':'\\ne'} h`],h===0?'只要直线经过原点，纵坐标始终为零。所有线性组合都会留在这条直线上。':ok?'这一组系数之和恰好是一，所以结果在线上。换成两个一或者两个零，再检查封闭性。':'找到了反例。两个点都在集合里，线性组合却在集合外。一个反例就足以排除子空间。',[[blue,'已知点'],[aqua,'待检验的集合'],[orange,'组合结果']])
},'为什么只试取中点可能误判？','取中点时两个系数均为 $1/2$，它们的和固定为一。平移过的直线也对这种组合封闭，而子空间要求任意线性组合都可行。',[['相加',{a:1,b:1}],['取中点',{a:.5,b:.5}],['乘零',{a:0,b:0}],['移到原点',{h:0}]])
define('sets','固定 U 为横轴，把 W 改成纵轴或横轴。图中的紫色点 p 是否属于所选集合？',{mode:['运算',['交空间','并集','和空间'],1],same:['第二个子空间 W',['纵轴','横轴'],0],x:['横坐标',-3,3,.5,2],y:['纵坐标',-2,2,.5,1]},({mode,same,x,y})=>{
 let g=plot(3.1),u=y===0,v=same?u:x===0,k=mode===0?u&&v:mode===1?u||v:same?u:true
 let W=same?'U':'\\operatorname{span}(e_2)',op=['\\cap','\\cup','+'][mode],shape=same?'U':['\\{0\\}','\\{(x,y):xy=0\\}','\\mathbb R^2'][mode]
 let s=mode===2&&!same?cell(0,0,500,320,blue,'none',0,'opacity=".08"'):''
 s+=g.segment([-7,0],[7,0],blue,3.2)+g.segment(same?[-7,0]:[0,-7],same?[7,0]:[0,7],aqua,3.2,same?dash:'')
 if(!mode&&!same)s+=g.point([0,0],orange,8)
 if(mode===2&&!same)s+=g.segment([x,0],[x,y],aqua,2.4,dash)+g.segment([0,y],[x,y],blue,2.4,dash)+g.point([x,0])+g.point([0,y],aqua)
 s+=g.point([x,y],lilac,6)+textAt(add(g.to([x,y]),[14,-12]),'p',lilac)+labBox(389,33,182,38,k?'p 属于所选集合':'p 在集合之外',k?aqua:orange,false,16)
 return result(g.fig(s,'两条坐标轴的交、并和向量和'),[R`U=\operatorname{span}(e_1),\quad W=${W}`,R`p=${vecStr([x,y])}${k?'\\in':'\\notin'} U${op} W=${shape}`],same?'两子空间重合。交、并与和此时都是同一条直线，并集也具有线性结构。':['交集要求两个条件同时成立，两条不同的轴只在原点相交。原点用橙色标出。','并集只保留两条坐标轴。两个非零坐标同时出现就会离开并集，例如把两条轴各自的单位向量相加。','任意平面点都可以拆成横轴向量与纵轴向量的和。虚线把这两个分量和目标点连了起来。'][mode],[[blue,'U'],[aqua,'W'],[lilac,'待判定点 p']])
},'把 p 固定在 (1,1)，在哪一种运算下它属于结果？','U 和 W 为两条不同坐标轴时，只有和空间包含这个点，因为 $(1,1)=(1,0)+(0,1)$。若两条轴重合，三种运算都无法得到它。',[['交',{mode:0,same:0}],['并',{mode:1,same:0}],['和',{mode:2,same:0}],['重合',{same:1}]])
define('dims','在六维空间内，U 和 W 各选若干根标准基向量。试着让它们一个方向也不重合。',{a:['U 的维数',1,6,1,4],b:['W 的维数',1,6,1,5],j:['希望重合的维数',0,6,1,3]},({a,b,j})=>{
 const small=Math.max(0,a+b-6),large=Math.min(a,b),m=clamp(j,small,large)
 let s=range(6,i=>txt([100+67*i,42],'e'+String.fromCharCode(8321+i),quiet,19,'middle',fat))
 ;[['U',blue],['W',aqua],['交',orange],['和',lilac]].forEach(([label,col],k)=>{
 s+=txt([42,90+57*k],label,ink,18,'middle',fat)
 s+=range(6,i=>{let u=i<a,v=i<m||i>=a&&i<a+b-m,on=[u,v,u&&v,u||v][k]
 return labBox(100+67*i,84+57*k,56,41,on?'✓':'·',on?col:quiet,!on,18)})
 })
 s+=txt([250,302],j===m?'交空间维数为 '+m+'，和空间维数为 '+(a+b-m):'希望值不可行，已取最近可行值 '+m,j===m?ink:orange,16,'middle',fat)
 return result(artLab(s,'两个坐标子空间及其共有方向'),[R`${small}\le\dim(U\cap W)\le ${large}`,R`\dim(U+W)=${a}+${b}-${m}=${a+b-m}`],j<small?'如果再少一个公共方向，和空间就会超出六维。因此交空间必须至少包含上述下界这么多个方向。':j>large?'公共部分不能比任一原空间还大。当交的维数达到较小维数时，较小的子空间包含在另一个子空间中。':'上面两行分别列出两组基。公共方向在维数相加时多算了一次，所以求和空间要减掉一次交。这幅图选的是共同坐标基，其他子空间也遵循相同维数公式。',[[blue,'U 的基'],[aqua,'W 的基'],[orange,'共同方向'],[lilac,'全部方向']])
},'两个四维子空间在六维空间里能构成直和吗？','不能。它们的交至少有 $4+4-6=2$ 维，违反交只有零向量的条件。',[['必须相交',{a:4,b:4,j:0}],['恰好直和',{a:2,b:4,j:0}],['包含',{a:3,b:5,j:3}]])
define('arrows','沿箭头逆向看每个输出。有没有找不到输入的点？有没有无法唯一还原的点？',{mode:['映射',['一对一对应','两个输入合并','增加一个输出','四个输入与三种输出'],1],j:['追踪输出',['a','b','c'],1]},({mode,j})=>{
 const n=[3,3,4,3][mode],pairs=[[2,0,1],[1,1,0],[2,0,1],[1,0,1,2]][mode],m=pairs.length
 let pos=(i,k)=>160+(i-(k-1)*.5)*60,p=Array.from({length:n},(_,i)=>pairs.filter(x=>x===i).length),inject=p.every(x=>x<2),sur=p.every(x=>x>0)
 let s=txt([93,32],'定义域 X',blue,17,'middle',fat)+txt([407,32],'陪域 Y',aqua,17,'middle',fat)
 s+=pairs.map((v,i)=>arrow([119,pos(i,m)],[380,pos(v,n)],v===j?lilac:quiet,v===j?3:1.3,10)).join('')
 s+=pairs.map((v,i)=>labBox(93,pos(i,m),50,41,i+1,v===j?lilac:blue,false,19)).join('')
 s+=range(n,i=>labBox(407,pos(i,n),50,41,'abcd'[i],p[i]?(i===j?lilac:aqua):orange,false,20))
 s+=labBox(155,295,136,36,inject?'是单射':'非单射',inject?aqua:orange,false,16)+labBox(345,295,136,36,sur?'是满射':'非满射',sur?aqua:orange,false,16)
 let pre=pairs.flatMap((v,i)=>v===j?[i+1]:[])
 return result(artLab(s,'检查每个输出点有多少原像'),[R`f^{-1}(\{${'abcd'[j]}\})=${pre.length?'\\{'+pre.join(',')+'\\}':'\\varnothing'}`,R`|X|=${m},\quad |Y|=${n},\quad |f(X)|=${p.filter(x=>x).length}`],(inject?'每个输出至多收到一支箭头。':'有输出收到两支箭头，无法唯一恢复输入。')+(sur?'所有输出都能被达到。':'有输出点没有任何原像。')+(inject&&sur?'可以把箭头全部反向，得到逆映射。':'这里用的原像集合记号并不要求逆映射存在。'),[[blue,'输入点'],[aqua,'可达输出'],[lilac,'追踪路径'],[orange,'未达到']])
},'保留原来的每支箭头，仅给陪域增加一个新点，会改变单射性吗？','不会。输入的像之间是否相同没有改变。新增点没有原像，满射性却会消失。',[['双射',{mode:0}],['只有单射',{mode:2}],['只有满射',{mode:3}],['两者都无',{mode:1}]])
define('modpow','用二次关系把每个高次幂压回两列。向前多走一步，观察两个系数如何更新。',{mode:['采用的关系',['z² = 3z − 2','z² = 2z − 1','z² = −1','z² = z + 1'],0],k:['目标幂次 k',2,10,1,5]},({mode,k})=>{
 let [s,p]=[[3,-2],[2,-1],[0,-1],[1,1]][mode],pairs=[[0,1]]
 for(let i=1;i<=k;i++){let [a,b]=pairs.at(-1);pairs.push([s*a+b,p*a])}
 let [a,b]=pairs[k],[c,d]=pairs[k-1],first=Math.max(k-4,0),x=[85,250,411]
 let z=['幂次','一次项 a','常数项 b'].map((t,i)=>txt([x[i],38],t,[quiet,blue,aqua][i],17,'middle',fat)).join('')
 for(let i=first;i<=k;i++){
 const y=77+46*(i-first)
 z+=labBox(x[0],y,116,39,'k = '+i,i===k?lilac:quiet,i!==k,16)+labBox(x[1],y,132,39,pairs[i][0],blue,i!==k,18)+labBox(x[2],y,132,39,pairs[i][1],aqua,i!==k,18)
 }
 const poly=(a,b)=>!a?String(b):(a===1?'':a===-1?'-':a)+'z'+(!b?'':(b>0?'+':'')+b)
 let rule=['3z-2','2z-1','-1','z+1'][mode]
 return result(artLab(z,'高次幂对二次多项式取余后的两个系数'),[R`z^2\equiv ${rule},\qquad z^{${k}}\equiv ${poly(a,b)}`,R`(a_{${k}},b_{${k}})=(${a},${b})`],R`上一步的系数是 $(${c},${d})$。把 $az+b$ 乘以 $z$ 后，用 $z^2\equiv sz+p$ 代换，得到新系数 $(sa+b,pa)$，这里 $s=${s},p=${p}$。若矩阵满足同一二次关系，最后一行就给出 $A^{${k}}=${a}A${b<0?'':'+'}${b}I$。`,[[blue,'一次项'],[aqua,'常数项'],[lilac,'当前幂次']])
},'二次关系为 $z^2=-1$ 时，为什么每四步回到原样？',R`两边再平方得到 $z^4\equiv1$。对应矩阵满足 $A^2=-I$，所以 $A^4=I$。`,[['互异根',{mode:0,k:5}],['重根',{mode:1,k:5}],['四步循环',{mode:2,k:4}],['递推数列',{mode:3,k:7}]])
define('collapse','让矩阵第二行逐渐接近第一行。比较网格被压扁和两个不同输入发生重合的时刻。',{h:['行差 h',-1,1,.125,.5],t:['沿候选核方向移动',-1.5,1.5,.25,1]},({h,t})=>{
 let A=[1,1,1,1+h],g=plot(3.5),x=[1-t,t],y=apply2(A,x),s=''
 for(let i=-6;i<=6;i++){s+=g.segment(apply2(A,[i,-8]),apply2(A,[i,8]),aqua,1.3,'opacity=".36"')+g.segment(apply2(A,[-8,i]),apply2(A,[8,i]),aqua,1.3,'opacity=".36"')}
 s+=g.segment([4,-3],[-3,4],blue,1.55,dash)+g.vec(x,blue,'x',[0,0],[-8,20])+g.vec(y,orange,'Ax',[0,0],[19,-7])+g.point([1,1],lilac,5)+labBox(394,32,189,37,'秩 '+(h?2:1)+'  ·  核维数 '+(h?0:1),h?blue:orange,false,16)
 return result(g.fig(s,'输入沿直线移动，输出与方格变化'),[R`A=${two(...A)},\quad\det A=${h}`,R`x=${vecTex(x)},\quad Ax=${vecTex(y)}`],h===0?'两行相同，整个网格挤到一条直线上。移动输入滑块，输出恒为 (1,1)。消失的方向是 (−1,1)，也就是核的基。':'矩阵可逆，输出网格仍有面积。蓝色输入沿 (−1,1) 移动时，输出沿纵向变化，倍率和行差有关。',[[blue,'输入 x'],[aqua,'像网格'],[orange,'输出 Ax'],[lilac,'初始输出']])
},'矩阵秩降到一时，为什么核的维数恰好加一？','输入空间始终有两个维度。消失的那条输入直线进入核，商掉这一维后只剩一个可分辨的输出方向，所以秩与零度之和仍为二。',[['可逆',{h:1}],['降秩',{h:0}],['翻转',{h:-.5}]])
define('poly','系数是坐标，三个取值也可以当成坐标。调整系数，观察三个固定横坐标上的高度。',{a:['常数项 a',-2,2,.5,1],b:['一次项 b',-2,2,.5,1],c:['二次项 c',-2,2,.5,2]},({a,b,c})=>{
 let fun=t=>a+b*t+c*t*t,pts=[-1,0,1].map(fun),x=t=>250+139*t,y=v=>160-21*v
 let plotline=sample(160,i=>[x(3.4*i-1.7),y(fun(3.4*i-1.7))]),s=range(7,i=>line([15,y(2*i-6)],[485,y(2*i-6)],dim,1))
 s+=arrow([15,160],[486,160],quiet,1,6)+arrow([250,308],[250,11],quiet,1,6)+path(plotline,blue,3)
 for(let i=0;i<3;i++){
 let u=x(i-1),v=y(pts[i])
 s+=line([u,160],[u,v],aqua,2,dash)+dot([u,v],5,aqua)+textAt([u,v<70?v+25:v-12],(i-1)+',  '+round(pts[i]),aqua,15)
 }
 return result(artLab(s,'多项式曲线与它在三个不同点的取值'),[R`p(t)=a+bt+ct^2`,R`${matrixTex([[1,-1,1],[1,0,0],[1,1,1]])}${vecTex([a,b,c])}=${vecTex(pts)}`],R`记三点高度为 $u,v,w$，则 $a=v$、$b=(w-u)/2$、$c=(w+u)/2-v$。这里反算得到 $(${a},${b},${c})$。取值映射是双射，记录三个数就能还原多项式。`,[[blue,'多项式的图像'],[aqua,'三个取值']])
},'如果允许三次项，只取这三个点还够吗？',R`不够。非零多项式 $(t+1)t(t-1)$ 在这三个点全为零，加上它的任意倍都不改变三个取值。`,[['常函数',{a:1,b:0,c:0}],['奇函数',{a:0,b:2,c:0}],['偶函数',{a:-1,b:0,c:2}]])
define('left','固定 A=(1,1)ᵀ，让 B=(s,1−s) 恢复一维输入。拖动 s 看 AB 把同一个点投到哪里。',{s:['左逆参数 s',-.5,1.5,.05,.8],x:['输入点横坐标',-2,2,.25,2],y:['输入点纵坐标',-2,2,.25,-1]},({s,x,y})=>{
 let f=s*x+(1-s)*y,h=(x+y)*.5,p=[x,y],q=[f,f],o=[h,h],g=plot(Math.max(2.8,Math.abs(f)*1.15)),z=''
 z+=g.segment([-6,-6],[6,6],aqua,2.6)+g.segment(mul([1-s,-s],-9),mul([1-s,-s],9),lilac,1.5,dash)+g.segment(p,o,quiet,1.7,dash)+g.segment(p,q,orange,2.8)+g.point(p,blue,5)+g.point(o,quiet,4.4)+g.point(q,orange,6)
 z+=textAt(add(g.to(p),[18,-11]),'x',blue)+textAt(add(g.to(q),[3,24]),'Px',orange)
 return result(g.fig(z,'不同左逆给出一条固定像、可变核的投影'),[R`BA=1,\quad P=AB=${two(s,1-s,s,1-s)}`,R`Px=${vecTex(q)},\quad\|x-Px\|_2\approx${round(mag(add(p,q,-1)))}`],s===.5?'此时 P 对称，残差垂直于目标直线。在所有投到这条线的点中，正交投影的误差最小。':x===y?'输入点已经在目标直线上，所以此时任何左逆都把它投到原处。选一个不在直线上的点，再观察区别。':'P 始终满足平方等于自身。紫色虚线是它的核，橙色残差与这条线平行。让 s 回到 0.5，投影就沿垂直方向进行。',[[blue,'输入点'],[aqua,'像空间'],[lilac,'核空间'],[orange,'投影与残差']])
},'若只要求 BA=1，s 有唯一解吗？',R`没有。对所有实数 $s$ 都有 $s+(1-s)=1$。再要求 $AB$ 对称才会得到唯一的 $s=1/2$。`,[['斜投影',{s:1}],['正交投影',{s:.5}],['点在像中',{x:1,y:1}]])
define('lu','按顺序把原矩阵变成上三角。右边每用掉一个乘子，左边就补回一个乘子。',{k:['消元步骤',0,3,1,2]},({k})=>{
 const U=[[[2,2,0],[4,5,1],[-2,1,6]],[[2,2,0],[0,1,1],[-2,1,6]],[[2,2,0],[0,1,1],[0,3,6]],[[2,2,0],[0,1,1],[0,0,3]]][k]
 const L=[[1,0,0],[k>=1?2:0,1,0],[k>=2?-1:0,k>=3?3:0,1]],pos=[[9,9],[1,0],[2,0],[2,1]][k]
 const op=['初始 · L 为单位阵','第二行减去第一行的 2 倍','第三行加上第一行','第三行减去第二行的 3 倍'][k]
 let s=labTitle(op,39)+txt([127,87],'左因子',blue,17,'middle',fat)+txt([373,87],k===3?'上三角阵 U':'当前消元结果',aqua,17,'middle',fat)
 s+=labTable(69,128,58,51,L,(i,j)=>i===pos[0]&&j===pos[1]?orange:i===j||L[i][j]?blue:'')+txt([250,185],'×',quiet,26)+labTable(315,128,58,51,U,(i,j)=>i===pos[0]&&j===pos[1]?orange:i===pos[0]?aqua:i===j?lilac:'')
 s+=txt([250,292],k===3?'三个主元相乘，行列式为 6':'两块矩阵的乘积仍等于原矩阵',quiet,16)
 const m=[0,2,-1,3][k]
 return result(artLab(s,'两矩阵相乘在逐步消元中保持原矩阵'),[R`A=${matrixTex([[2,2,0],[4,5,1],[-2,1,6]])}`,k?R`l_{${pos[0]+1}${pos[1]+1}}=${m},\quad R_{${pos[0]+1}}\gets R_{${pos[0]+1}}-(${m})R_{${pos[1]+1}}`:R`L_0=I,\ U_0=A`],['用第一主元 2 做除数。要消去第二行的 4，先算 4/2。','第二行变成 (0,1,1)。L 的相应位置记入 2，就能把刚减去的第一行的两倍加回去。','这里乘子是 −1。操作是减去负一倍，也就是加第一行，所以 L 的第三行首项必须记录 −1。','最后消去 3，第三个主元为 6−3=3。将 L 的第三行与 U 各列相乘会还原 (−2,1,6)。'][k],[[blue,'L'],[aqua,'变动行'],[orange,'乘子与目标位置'],[lilac,'对角元']])
},'从第 2 步到第 3 步，为什么 L 的第 3 行第 1 列不用更新？','此处没有交换行，当前扣除的是消元后的第二行，它的首项已经为零。更新只需要把第 3 行第 2 列的乘子写成 3。',[['原矩阵',{k:0}],['消完首列',{k:2}],['完成分解',{k:3}]])
define('chol','观察 A 的二次型在整个单位圆上的变化。拖动参数，找出最小值与最后一个开方项同时触零的位置。',{a:['非对角元 a',-3,3,.1,1.5],t:['单位向量方向（度）',0,180,1,135]},({a,t})=>{
 const u=trig(deg(t)),f=z=>2+a*Math.sin(2*deg(z)),y=v=>239-35*v,x=v=>46+v*2.35,j=2-a*a/2,k=f(t)
 let s=cell(45,y(0),423,43,orange,'none',0,'opacity=".08"')+range(7,i=>line([45,y(i-1)],[468,y(i-1)],i===1?quiet:dim,1)+txt([29,y(i-1)+5],i-1,quiet,13))
 s+=path(sample(180,u=>[x(180*u),y(f(180*u))]),blue,3)+line([x(t),y(0)],[x(t),y(k)],aqua,2.3,dash)+dot([x(t),y(k)],5,aqua)+range(5,i=>txt([x(i*45),303],45*i+'°',quiet,15))
 s+=labTitle('最小值 '+round(2-Math.abs(a))+'    ·    '+(j>0?'正定':j===0?'半正定、奇异':'不定'),31,j>0?aqua:orange)
 const math=[R`A=${two(2,a,a,2)},\quad x^TAx=2+a\sin(2\theta)\approx${round(k)}`,R`c_{11}=\sqrt{2},\ c_{21}=a/\sqrt{2},\ c_{22}^2=2-a^2/2=${round(j)}`]
 return result(artLab(s,'单位向量二次型与角度的关系'),math,j>0?'蓝线始终在零线上方，两个开方项都为正，可以得到严格正对角的 Cholesky 因子。':j===0?'蓝线在某个方向恰好碰到零，矩阵失去严格正定性。最后的对角元只能为零，因子不再可逆。':'蓝线进入负半轴，最后一个开方项也为负。此时实数域无法写成实矩阵与其转置的乘积。',[[blue,'二次型'],[aqua,'当前方向'],[orange,'负值区间']])
},'当 a=2 时，哪个单位向量会被消掉？',R`矩阵两行相同，$x=(1,-1)^T/\sqrt2$ 与其反向量都在核中。角度滑块调到 135° 时显示的是后者。`,[['正定',{a:1,t:135}],['临界',{a:2,t:135}],['不定',{a:2.7,t:135}]])
define('fit','在三个观测点中改变中间点的高度。调出自己的候选直线，看看竖直误差的平方和能否小于绿色直线。',{h:['中间观测值',-2,4,.25,3.5],m:['候选斜率',-2,2,.25,.5],c:['候选截距',-2,3,.25,.5]},({h,m,c})=>{
 let Y=[0,h,2],b=(h+2)/3,x=u=>250+120*u,y=v=>194-32*v,loss=(p,q)=>Y.reduce((s,z,i)=>s+(z-(p*(i-1)+q))**2,0),best=loss(1,b),cand=loss(m,c),s=''
 for(let j=-3;j<=5;j++)s+=line([21,y(j)],[480,y(j)],j===0?quiet:dim,1)+txt([13,y(j)+4],j,quiet,13)
 const ray=(m,c,col,opt='')=>line([x(-1.8),y(c-1.8*m)],[x(1.8),y(c+1.8*m)],col,2.6,opt)
 s+=ray(1,b,aqua)+ray(m,c,orange,dash)
 Y.forEach((v,i)=>{
 let u=i-1; s+=line([x(u),y(v)],[x(u),y(u*m+c)],orange,2.4)+dot([x(u),y(u*m+c)],4.1,orange)+dot([x(u),y(v)],5.6,blue)+txt([x(u),310],u,quiet,14)
 })
 s+=labBox(137,29,198,36,'候选误差²  '+round(cand,2),orange,false,16)+labBox(361,29,198,36,'最小误差²  '+round(best,2),aqua,false,16)
 return result(artLab(s,'三点直线拟合与残差线段'),[R`A=${matrixTex([[-1,1],[0,1],[1,1]])},\quad b=${vecTex(Y)}`,R`\hat m=1,\quad \hat c=\frac{${round(h+2)}}3\approx ${round(b)},\quad\|A\hat x-b\|_2^2\approx ${round(best)}`],R`设计矩阵的两列正交，模平方分别是 2 和 3。因此斜率为两端高度差除以 2，截距为三点的平均高度。候选误差平方比最小值多 $2(m-1)^2+3(c-\hat c)^2\approx ${round(Math.max(0,cand-best))}$。`,[[blue,'观测点'],[aqua,'最小二乘直线'],[orange,'候选与残差']])
},'为什么只调整中间点时最佳斜率不变？','中间点的横坐标是零。在斜率的内积公式里，它的权重为零。若横坐标不关于零对称，这个结论通常就不成立。',[['恰好共线',{h:1,m:1,c:1}],['最佳拟合',{h:4,m:1,c:2}],['偏移截距',{h:4,m:1,c:1}]])
define('schur','在上三角阵中保留两个特征值不动，只改变右上角。观察橙色特征直线是否还与蓝色直线垂直。',{h:['右上角 h',-4,4,.25,2],mode:['对角元',['两个不同根 1 与 2','两个相同根 1 与 1'],0]},({h,mode})=>{
 let b=mode?1:2,g=plot(3.4),one=mode&&h!==0,v=one?[1,0]:unit([h,b-1]),theta=mode?90:Math.acos(Math.abs(v[0]))*180/Math.PI
 if(mode&&!h)v=[0,1]
 let z=g.segment([-8,0],[8,0],blue,2.4)+g.vec([2,0],blue,'u',[0,0],[8,36])
 if(!one)z+=g.segment(mul(v,-10),mul(v,10),orange,2)+g.vec(mul(v,2.3),orange,'v')
 z+=labBox(250,35,300,40,one?'只剩一个特征方向':mode?'每个非零向量都是特征向量':'两条直线夹角  '+round(theta,1)+'°',h?orange:aqua,false,17)
 return result(g.fig(z,'上三角矩阵的特征方向与正交性'),[R`T=${two(1,h,0,b)},\quad (TT^T)_{11}-(T^TT)_{11}=${round(h*h)}`,R`\dim E_1=${mode&&!h?2:1}`+(mode?'':R`,\qquad E_2=\operatorname{span}\{(${h},1)^T\}`)],one?'重根与非零超对角元同时出现，两个代数重数只给出一条特征方向。连一般的相似对角化都不成立。':h===0?'上三角阵已经是对角阵，正规性成立。可以用标准正交基进行对角化。':'根不同，方向仍足够构成基，所以相似对角化可行。但两个方向不垂直，矩阵不正规，不能酉对角化。',[[blue,'第一特征方向'],[orange,'第二特征方向']])
},'复 Schur 分解对任何方阵都可行，为什么不能直接删去超对角项？','上三角形式保留了特征值，却仍可能有方向间的耦合。酉相似能得到对角阵当且仅当原阵正规。',[['可酉对角化',{mode:0,h:0}],['方向倾斜',{mode:0,h:3}],['单个块',{mode:1,h:1}],['重根无耦合',{mode:1,h:0}]])
define('smithops','每一步都在多项式环里可逆。改变代入值，检查变换前后同一点的秩是否相等。',{k:['初等变换步数',0,4,1,2],t:['代入 t 的数值',-2,2,.25,0]},({k,t})=>{
 let a=[[[t,1],[0,t]],[[1,t],[t,0]],[[1,t],[0,-t*t]],[[1,0],[0,-t*t]],[[1,0],[0,t*t]]][k],u=[[['t','1'],['0','t']],[['1','t'],['t','0']],[['1','t'],['0','−t²']],[['1','0'],['0','−t²']],[['1','0'],['0','t²']]][k]
 let op=['原矩阵','交换两列','第二行减去第一行的 t 倍','第二列减去第一列的 t 倍','第二行乘以 −1'][k]
 let z=labTitle(op)+txt([124,86],'保留变量 t',blue,18,'middle',fat)+txt([378,86],'代入 t = '+t,aqua,18,'middle',fat)+labTable(81,136,86,68,u,(i,j)=>i===j?blue:'')+arrow([222,170],[278,170],quiet,2,9)+labTable(335,136,86,68,a,(i,j)=>i===j?aqua:'')+labBox(125,278,190,46,'多项式秩  2',blue,false,17)+labBox(375,278,190,46,'代值后的秩  '+(t?2:1),t?aqua:orange,false,17)
 return result(artLab(z,'多项式矩阵消元与代值秩'),[R`D_1(t)=1,\quad D_2(t)=t^2`,R`\text{Smith}=\operatorname{diag}(1,t^2)`],['有一个元素是常数 1，它能作为第一主元。原行列式为 t²，多项式意义下不恒为零。','交换使行列式变号，首一化后行列式因子不变。','乘以 t 再加到另一行，能用相反操作撤销。它和直接把一行乘以 t 有本质区别。','先前消出的零保留在左下角。两个非零对角元已满足整除关系。','最后只差一个非零常数倍，把末项首一化即可。代入 t=0 时末项消失，秩降为一。'][k],[[blue,'多项式'],[aqua,'代入后的数值']])
},'直接把最后的 t² 除掉，化成单位阵可以吗？','不可以。除以非常数多项式不是多项式环上的可逆初等变换。代入 t=0 时，这个操作还会改变秩。',[['开始',{k:0}],['标准形',{k:4}],['特殊点',{t:0}],['普通点',{t:1.5}]])
define('matnorm','改变任意矩阵元，观察整行、整列的贡献。试着找一个四种读数各不相同的例子。',{a:['第一行第一列',-5,5,1,3],b:['第一行第二列',-5,5,1,-1],c:['第二行第一列',-5,5,1,2],d:['第二行第二列',-5,5,1,2]},({a,b,c,d})=>{
 let table=[[a,b],[c,d]],abs=Math.abs,r=[abs(a)+abs(b),abs(c)+abs(d)],v=[abs(a)+abs(c),abs(b)+abs(d)],rmax=Math.max(...r),cmax=Math.max(...v)
 let sum=a*a+b*b+c*c+d*d,det=a*d-b*c,sigma=Math.sqrt((sum+Math.sqrt(Math.max(0,sum*sum-4*det*det)))/2)
 let s=txt([132,37],'矩阵元素',ink,17,'middle',fat)+labTable(89,94,86,75,table,()=>lilac)
 s+=range(2,i=>labBox(89+86*i,238,80,45,v[i],blue,v[i]<cmax,19)+labBox(265,94+75*i,65,64,r[i],aqua,r[i]<rmax,19))
 s+=txt([132,289],'列绝对值之和',blue,16)+txt([265,43],'绝对行和',aqua,14)
 const values=[['1',cmax,blue],['∞',rmax,aqua],['2',sigma,orange],['F',Math.sqrt(sum),lilac]]
 s+=values.map(([key,x,col],i)=>{
 let y=55+i*68
 return txt([331,y],key,col,17,'start',fat)+txt([466,y],round(x),col,17,'end',fat)+cell(330,y+11,137,13,dim)+cell(330,y+11,13.7*x,13,col)
 }).join('')
 return result(artLab(s,'绝对行和、绝对列和与四种矩阵范数的比较'),[R`\|A\|_1=${cmax},\quad\|A\|_\infty=${rmax},\quad\|A\|_F=\sqrt{${sum}}`,R`\|A\|_2=\sqrt{\frac{${sum}+\sqrt{${sum*sum-4*det*det}}}{2}}\approx ${round(sigma)}`],R`列、行分别把绝对值相加后再取最大。F 范数把所有元素的平方加起来再开方。对这张二阶实矩阵，$A^TA$ 的迹为 $${sum}$，行列式为 $${det*det}$，最大特征值再开方就是谱范数。`,[[blue,'诱导 1'],[aqua,'诱导 ∞'],[orange,'谱范数'],[lilac,'F 范数']])
},'为什么单位阵的一、二、无穷范数相同，F 范数却更大？',R`单位阵对任何向量都不改变长度，所以每种诱导范数都等于一。二阶单位阵累计两个单位长度的列，F 范数为 $\sqrt2$。`,[['单位阵',{a:1,b:0,c:0,d:1}],['秩一阵',{a:2,b:1,c:4,d:2}],['四个不同的读数',{a:3,b:-2,c:0,d:1}]])
define('ray','绿色、橙色是固定的两个特征方向。转动蓝色单位向量，看它把权重分给谁。',{t:['向量方向（度）',0,180,1,60],a:['水平特征值',-3,5,.5,4],b:['竖直特征值',-3,5,.5,-1]},({t,a,b})=>{
 let [u,v]=trig(deg(t)),r=a*u*u+b*v*v,X=x=>172+x*119,Y=y=>157-119*y
 let s=dot([172,157],119,'none',`stroke="${dim}" stroke-width="2"`)+line([25,157],[318,157],aqua,1.8)+line([172,18],[172,294],orange,1.8)
 s+=line([X(u),Y(v)],[X(u),157],aqua,2,dash)+line([X(u),Y(v)],[172,Y(v)],orange,2,dash)+arrow([172,157],[X(u),Y(v)],blue,3,11)+dot([X(u),Y(v)],5,blue)
 s+=textAt([X(u)+13,Y(v)-10],'x',blue)+txt([411,35],'Rayleigh 商',ink,16,'middle',fat)
 let y=z=>204-25*z
 for(let i=-3;i<=5;i++)s+=line([370,y(i)],[404,y(i)],dim,1.5)+txt([353,y(i)+5],i,quiet,14)
 s+=line([389,y(a)],[389,y(b)],lilac,7,'opacity=".35"')+dot([389,y(a)],6,aqua)+dot([389,y(b)],6,orange)+line([377,y(r)],[427,y(r)],blue,2.5)+txt([435,y(r)+5],round(r,2),blue,16,'start',fat)
 s+=txt([172,312],'水平方向权重 '+round(u*u)+'  ·  竖直方向权重 '+round(v*v),quiet,14)
 return result(artLab(s,'单位圆方向与瑞利商的位置'),[R`x\approx ${vecTex([u,v])},\quad A=${two(a,0,0,b)}`,R`x^TAx=${a}\cos^2\theta+(${b})\sin^2\theta\approx ${round(r)}`],a===b?'两根相等，任何单位向量给出同一个值。此时所有非零方向都是特征方向。':R`两个权重分别是投影长度的平方，总和为一。所以读数必在 $[${Math.min(a,b)},${Math.max(a,b)}]$ 内。向量与较大特征值方向平行时取到最大值。`,[[blue,'单位向量与读数'],[aqua,'水平方向'],[orange,'竖直方向']])
},'把两个特征值互换，哪些方向上的读数保持不变？','若两个值不同，需要两个权重相等。在上半圆对应 45° 与 135°。若原本相等，任何方向都不变。',[['水平',{t:0}],['各占一半',{t:45}],['竖直',{t:90}],['同一根',{a:2,b:2}]])
define('condition','同样的右端扰动，沿哪个方向会造成更大的解误差？把小奇异值从 1 调低到 0.01。',{k:['最小奇异值 σ',.01,1,.01,.05],h:['扰动大小（%）',1,10,1,5],mode:['扰动方向',['竖直方向','水平方向'],0]},({k,h,mode})=>{
 let dy=mode?0:h/100,dx=mode?h/100:0,delta=dy/k+dx,fac=mode?1:1/k,top=Math.max(1,delta),s=''
 let axis=(X,title,H,a,b,c)=>{
 let o=[X-64,232],x=u=>o[0]+108*u,y=v=>232-137*v/H
 return txt([X,37],title,c,17,'middle',fat)+arrow([X-90,232],[X+95,232],quiet,1.2,7)+arrow([o[0],254],[o[0],66],quiet,1.2,7)+line([X-72,y(H)],[X+80,y(H)],dim,1,dash)+txt([X-78,y(H)+5],round(H,2),quiet,13,'end')+arrow(o,[x(1),232],quiet,1.8,7)+arrow(o,[x(a),y(b)],c,2.7,8)+dot([x(1),232],4.5,quiet)+dot([x(a),y(b)],5,c)+line([x(1),232],[x(a),y(b)],orange,3)
 }
 s+=axis(123,'右端向量 b',top,1+dx,dy,blue)+axis(379,'解向量 x',top,1+dx,dy/k,aqua)+arrow([225,156],[268,156],quiet,1.7,7)+txt([246,138],'A⁻¹',quiet,17)
 s+=labBox(122,292,192,40,'相对变化 '+h+'%',blue,false,17)+labBox(377,292,192,40,'相对变化 '+round(delta*100,1)+'%',aqua,false,17)
 return result(artLab(s,'右端扰动及经过逆矩阵放大的解变化'),[R`A=${two(1,0,0,k)},\quad\kappa_2(A)\approx ${round(1/k)}`,R`\delta b=${vecTex([dx,dy])},\quad \delta x\approx${vecTex([dx,dy/k])}`],R`从 $b=x=(1,0)^T$ 出发，基准长度均为一。当前相对误差放大约 $${round(fac)}$ 倍。${mode?'沿水平方向，逆矩阵没有放大误差。':'沿竖直方向，逆矩阵把误差乘以最小奇异值的倒数，刚好达到最坏界。'}`,[[blue,'扰动后的 b'],[aqua,'扰动后的 x'],[orange,'变化量']])
},'若把 A 和 b 同时乘 100，二范数条件数会变吗？','不会。全部奇异值同时乘 100，最大与最小奇异值的比值保持不变。',[['稳定',{k:1}],['最大放大',{mode:0,k:.01}],['安全方向',{mode:1,k:.01}]])
function labCurves(series,labels,step,k,caption){
 let X=i=>48+419*i/step,lo=Math.min(0,...series.flat()),hi=Math.max(.2,...series.flat()),Y=v=>263-199*(v-lo)/(hi-lo),cols=[blue,orange,aqua,lilac]
 let z=labTitle(caption,32)
 for(let i=0;i<=4;i++){
 let v=lo+(hi-lo)*i/4
 z+=line([48,Y(v)],[470,Y(v)],dim,1.2)+txt([41,Y(v)+4],round(v,1),quiet,13,'end')
 }
 z+=line([48,Y(0)],[473,Y(0)],quiet,1.2)+line([X(k),50],[X(k),271],quiet,1.2,dash)
 for(let i=0;i<=step;i+=Math.ceil(step/6))z+=txt([X(i),288],i,quiet,14)
 series.forEach((vals,i)=>{
 z+=path(vals.map((v,j)=>[X(j),Y(v)]),cols[i],2.8,'none',i===1?dash:'')+dot([X(k),Y(vals[k])],5.1,cols[i],`stroke="var(--paper)" stroke-width="1.5"`)
 })
 z+=txt([251,312],'幂次 k',quiet,15)
 return artLab(z,labels.join('与')+'随幂次变化的轨迹')
}
define('transient','两个矩阵有相同的特征值。把超对角元从零调大，看看长期趋势和前几步变化的区别。',{a:['对角值 λ',0,1,.05,.8],h:['超对角元 h',0,3,.25,2],k:['观察第 k 步',0,24,1,5]},({a,h,k})=>{
 const rows=Array.from({length:25},(_,j)=>a**j),off=rows.map((r,i)=>i?h*i*rows[i-1]:0),vals=rows.map((x,j)=>x+off[j]),max=Math.max(...vals),labels=['幂的无穷范数','谱半径的幂']
 const math=[R`A=${two(a,h,0,a)},\quad A^{${k}}\approx ${two(rows[k],off[k],0,rows[k])}`,R`\|A^{${k}}\|_\infty\approx ${round(vals[k])},\quad \rho(A^{${k}})\approx ${round(rows[k])}`]
 return result(labCurves([vals,rows],labels,24,k,'前 25 项中最高值 '+round(max)+'  ·  第 '+vals.indexOf(max)+' 步'),math,a===1?(h?'谱半径为一且存在二阶块，右上角随 k 线性增长，所以不存在有限极限。':'矩阵为单位阵，所有幂都相同。'):R`$k\ge1$ 时，右上角为 $kh\lambda^{k-1}$。即使前几项比一大，因 $0\le\lambda<1$，两条曲线最终都会趋零。图中只显示有限步，长期结论来自公式。`,[[blue,labels[0]],[orange,labels[1]]])
},'取 λ=0，虽然第一次的范数可以大于一，但第二次结果是什么？','矩阵只剩右上角一项，平方立刻为零。图中的第 0 步是单位阵，第一步是原矩阵，第二步已经到达零。',[['先升再降',{a:.8,h:2,k:4}],['无耦合',{a:.8,h:0,k:4}],['临界',{a:1,h:1,k:10}],['两步归零',{a:0,h:2,k:2}]])
define('geom','将 A=diag(q,−q) 的各次幂逐项求和。第一方向同号，第二方向交替，比较两个截断误差。',{q:['公比的模 q',.1,.9,.05,.75],k:['保留到第 k 次幂',0,18,1,4]},({q,k})=>{
 let s1=Array.from({length:19},(_,j)=>q**(j+1)/(1-q)),s2=s1.map((x,j)=>q**(j+1)/(1+q)),sum1=(1-q**(k+1))/(1-q),sum2=(1-(-q)**(k+1))/(1+q)
 let labels=['同号方向的误差','交替方向的误差']
 return result(labCurves([s1,s2],labels,18,k,'保留 '+(k+1)+' 项  ·  最大误差 '+(s1[k]>.001?round(s1[k],4):s1[k].toExponential(2))),[R`S_{${k}}\approx${two(sum1,0,0,sum2)},\quad(I-A)^{-1}\approx${two(1/(1-q),0,0,1/(1+q))}`,R`\|(I-A)^{-1}-S_{${k}}\|_2=\frac{${q}^{${k+1}}}{1-${q}}\approx ${scientific(s1[k])}`],R`同号方向的尾项不会抵消，所以恰好达到几何级数的统一尾界。交替方向的尾项分母为 $1+q$，比同号方向小。图中横轴是最后保留的幂次，项数还要加一。`,[[blue,labels[0]],[orange,labels[1]]])
},'若只保留单位阵，误差从第几次幂开始？',R`从一次幂开始，对应 $k=0$，尾界为 $q/(1-q)$。`,[['收敛快',{q:.35,k:4}],['收敛慢',{q:.9,k:4}],['增加项数',{q:.9,k:18}]])
define('jets','比较同一函数和它的插值多项式。将两个一阶块换成一个二阶块，注意零点的切线如何变化。',{mode:['最小多项式',['z(z−1) · 两个不同根','z² · 一个二阶块','z²(z−1) · 混合','z³ · 一个三阶块'],2],t:['指数参数 t',.2,1.5,.1,1]},({mode,t})=>{
 let slope=mode===0?Math.expm1(t):t,second=mode===2?Math.expm1(t)-t:mode===3?t*t/2:0
 const F=z=>Math.exp(t*z),G=z=>1+slope*z+second*z*z,diff=mode!==0,mix=mode===0||mode===2
 let X=z=>208+159*z,Y=v=>252-39*v,s=''
 for(let i=0;i<=5;i++)s+=line([27,Y(i)],[480,Y(i)],i===0?quiet:dim,1)+txt([16,Y(i)+4],i,quiet,13)
 s+=line([208,50],[208,295],quiet,1)+line([X(1),50],[X(1),294],dim,1,dash)
 for(let i=-1;i<=1;i++)s+=txt([X(i),281],i,quiet,14)
 const curve=(fn,c,opt='')=>path(sample(180,u=>[X(u*2.48-1.13),Y(fn(u*2.48-1.13))]),c,3,'none',opt)
 s+=curve(F,blue)+curve(G,orange,dash)
 if(diff)s+=line([X(-.74),Y(1-.74*t)],[X(.74),Y(1+.74*t)],aqua,1.7)
 s+=dot([X(0),Y(1)],6,lilac)+(mix?dot([X(1),Y(F(1))],6,lilac):'')
 s+=labBox(159,21,252,32,['匹配两个点的函数值','零点匹配到一阶导数','零点匹配导数，另取一点','零点匹配到二阶导数'][mode],lilac,false,15)
 const sf=R`f(z)=e^{${t}z},\quad r(z)\approx 1+${round(slope,4)}z${second?'+'+round(second,4)+'z^2':''}`
 return result(artLab(s,'由块大小决定插值的节点与零点切线'),[sf,[R`r(0)=1,\quad r(1)=e^t`,R`r(0)=1,\quad r'(0)=t`,R`r(0)=1,\quad r'(0)=t,\quad r(1)=e^t`,R`r(0)=1,\quad r'(0)=t,\quad r''(0)=t^2`][mode]],['矩阵可对角化，只要直线通过两个指定的函数值。零点的斜率无需相同。','一个二阶零根块需要零点处的函数值和导数。连接两点的割线现在要换成零点切线。','先确定零点的函数值和切线，再补一个二次项让曲线通过另一个指定点。','这就是零点处的二次 Taylor 多项式。此时不强求两条曲线在 1 处重合。'][mode]+' 两条曲线无需处处相同，满足指定条件就能在这个矩阵上给出相同结果。',[[blue,'指数函数'],[orange,'插值多项式'],[lilac,'指定节点'],...(diff?[[aqua,'零点切线']]:[])])
},'混合条件下，二次项系数如何得到？',R`先写 $r(z)=1+tz+cz^2$，满足零点两条条件。再令 $r(1)=1+t+c=e^t$，得到 $c=e^t-1-t$。`,[['割线',{mode:0}],['切线',{mode:1}],['混合',{mode:2}],['二阶导数',{mode:3}]])
define('flow','同一个常系数系统，分别画出初值和外力贡献的曲线。改变特征值的正负号，再观察它们的总和。',{a:['增长率 a',-2,.5,.25,-1],b:['恒定外力 b',-2,2,.25,1],x:['初值 x₀',-2,2,.25,-1],t:['当前时刻 t',0,4,.1,1.5]},({a,b,x,t})=>{
 const base=s=>x*Math.exp(a*s),extra=s=>a?b*Math.expm1(a*s)/a:s*b,F=s=>base(s)+extra(s)
 let vals=[base,extra,F].flatMap(f=>sample(60,i=>f(4*i))),lo=Math.min(-.5,...vals),hi=Math.max(.5,...vals),X=s=>57+102*s,Y=v=>257-192*(v-lo)/(hi-lo)
 let z=labTitle('常系数方程的一条特征方向',33)
 for(let j=0;j<=4;j++){
 let v=lo+(hi-lo)*j/4
 z+=line([57,Y(v)],[470,Y(v)],dim,1.2)+txt([49,Y(v)+4],round(v,1),quiet,13,'end')+txt([X(j),279],j,quiet,14)
 }
 z+=line([57,Y(0)],[473,Y(0)],quiet,1.4)+line([X(t),50],[X(t),262],quiet,1.4,dash)
 ;[base,extra,F].forEach((f,j)=>{let c=[blue,orange,aqua][j];z+=path(sample(120,i=>[X(4*i),Y(f(4*i))]),c,j===2?3:2.1,'none',j===2?'':dash)+dot([X(t),Y(f(t))],5,c)})
 z+=txt([260,306],'时间 t',quiet,15)
 let m=a?R`x(t)=e^{at}x_0+\frac{b}{a}(e^{at}-1)`:R`x(t)=x_0+bt`
 return result(artLab(z,'初始值演化与外力响应相加得到完整解'),[R`x'=${a}x+(${b}),\quad x(0)=${x}`,m+R`,\qquad x(${t})\approx${round(F(t))}`],a===0?(b?'增长率为零，外力以固定速率累积，位置随时间作一次变化。':'既没有增长也没有外力，解始终停在初始位置。'):R`平衡位置满足 $ax_*+b=0$，即 $x_*=-b/a=${round(-b/a)}$。${a<0?'增长率为负，任意初值最终都靠近平衡位置。':Math.abs(a*x+b)<1e-9?'初值恰好是平衡位置，解保持常数。稍微改动初值便会离开。':'增长率为正，初值偏离平衡位置的部分会指数增长。'}`,[[blue,'初值贡献'],[orange,'外力贡献'],[aqua,'完整解']])
},'为什么先画一条方向就足够理解可对角化系统？',R`若 $A=P\Lambda P^{-1}$，用 $y=P^{-1}x$ 换元，得到 $y'=\Lambda y+P^{-1}b$。每个坐标独立解一个标量方程，最后再乘 $P$ 合成。`,[['衰减',{a:-1,b:0,x:2}],['受迫稳定',{a:-1,b:1,x:-1}],['匀速',{a:0,b:.5,x:-1}],['偏离平衡',{a:.5,b:1,x:-1.75}]])

const refsFor=l=>[[l.ch,l.ppt,'课件'],[5,l.note,'笔记'],[5,l.drill,'习题']].filter(a=>a[1]!=='0').map(([i,p,t])=>docLink(i,p,t+' '+p+' 页')).join(''), lRelated=l=>EX.filter(q=>q.links.includes(l.id));
const chapterTabs=(key,n,all=true,prep=true)=>`<div class="tabs">${(all?A(key,'全部','chip '+(n===undefined?'active':'')):'')}${CH.slice(prep?0:1).map(c=>A(key+'/'+c.id,c.id?chName(c.id):'预备知识','chip '+(String(c.id)===String(n)?'active':''))).join('')}</div>`;
const stateIcon=l=>done(l)?I('CircleCheckBig',18,'pass'):S.read[l.id]?I('BookOpenCheck',18,'readico'):I('Circle',16,'muted');

// 章节学习
function chapterPage(c){
 const ch=CH[c];if(!ch)return;
 let list=byCh(c),n=computedCounts(list),next=list.find(l=>l.id===S.last&&!S.read[l.id])||list.find(l=>!S.read[l.id])||list[0];
 return `<div class="ch${c} chapter-page">
 <section class="card chapterintro"><div><div class="eyetag">${chName(c)} · ${list.length} 个小节</div><h1>${ch.name}</h1><p>${ch.intro}</p><div class="actions">${A(resumeStudy(next),I('BookOpen',17)+(n.read||next.id===S.last?'继续学习':'开始学习'),'btn primary')}${A('quiz/'+c,I('ListChecks',17)+'章节自测','btn')}${A('map/'+c,I('Network',17)+'思维导图','btn')}</div></div><div class="bigchapterart">${miniArt(c.id)}</div></section>
 ${storyBar(c)}
 <div class="twocol">
 <section>${section('章节目录' ,`<small>已读 ${n.read} / ${list.length}　自测通过 ${n.pass} 节</small>`)}
 <div class="card grouped">${ch.secs.map((name,j)=>{
 let s=c+'.'+(j+1),items=list.filter(l=>l.sec===s);
 return `<div class="secgroup"><h3><span>${s}</span>${name}${A('class/'+s,I('PlayCircle',16)+'动画课','textlink mc-enter')}</h3>${items.map(l=>A('lesson/'+l.id,`${stateIcon(l)}<span><b>${l.title}</b><small>${M(l.why)}</small>${rowFacts(l)}</span><div class="tailmeta">${l.lab!=='0'?I('FlaskConical',16):''}${S.marked[l.id]?I('Bookmark',16):''}<small>${unitFor(l).length} 篇详解 · ${l.tests.length} 题自测</small></div>`,'lessrow')).join('')}</div>`
 }).join('')}</div></section>
 <aside class="rightcol"><div class="card rail"><h3>${I('Target')}本章要回答</h3><p>${ch.ask}</p>${A('case',I('Route',16)+'一题串联四章','textlink')}${A('formula/'+c,I('SquareFunction',16)+'本章公式与方法','textlink')}${A('recall/'+c,I('PanelsTopLeft',16)+'本章闭卷回忆','textlink')}</div>
 ${c?`<div class="card rail"><h3>${I('ScrollText')}真题考点</h3><small>三年共 ${examsOf(c).length} 题按本章归类</small>${examList(examsOf(c).slice(-4))}${A('exam/ch'+c,'查看本章全部真题','textlink')}${A('exam/topics/'+topicRows.find(r=>r.ch===c).k,'按考点拆开练习','textlink')}</div>`:''}
 <div class="card rail"><h3>${I('ClipboardCheck')}核对本章范围</h3>${chapterReview(c)}</div></aside>
 </div></div>`
}
function computedCounts(list){return{read:list.filter(l=>S.read[l.id]).length,pass:list.filter(done).length}}
function examList(items){return `<div class="exlist">${items.map(e=>A('examq/'+e.id,`<span><small>${label(e)} · ${e.points} 分</small>${esc(e.topic)}</span>${rec(e.id)?.ok?I('CircleCheck',16,'pass'):I('FilePenLine',16)}`,'exlink')).join('')}</div>`}
function lessonTag(l){return A('lesson/'+l.id,`<span>${l.sec}</span>${l.title}`,'lessonref')}
function lessonScore(l){return l.tests.filter(q=>rec(q.id)?.ok).length+' / '+l.tests.length+' 题正确'}
function scrollToId(id,focus=false){let node=document.getElementById(id);if(!node)return;node.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});if(focus)$('textarea',node)?.focus({preventScroll:true})}
const mapConnections=[
 ['从坐标到相似','换基时基向量右乘，坐标反向变化。同一变换的矩阵因此左右各换一次。','107 205 206 311'],
 ['从投影到谱阵','在一条线上的投影，推广为每个特征子空间上的投影，便能分开计算矩阵函数。','111 113 314 415'],
 ['从正交到 QR','每一步扣掉旧方向的分量，所有扣除的系数排成上三角。换序迭代保留特征值。','110 114 212 306 307'],
 ['从重根到导数','重数差说明特征向量缺失，最大块长度决定矩阵函数要补几阶导数。','209 310 318 416 417'],
 ['从放大到收敛','奇异值控制单步放大，谱半径控制幂是否趋零，边界还要追踪 Jordan 块。','320 404 407 410 412'],
 ['从零空间到最小二乘','解不存在时，把目标投到值域。正交残差给出法方程，QR 给出三角解法。','003 105 112 113 306']
];
function mapPage(v){
 const c=v===undefined?null:CH[v];
 return pageHead('知识图谱','从一个问题出发，沿分支查看它需要的概念和下一步能解决的问题。',A('case/mix/'+(c?c.id:0),I('Route',17)+'串讲与综合题','btn primary'))+
 chapterTabs('map',v)+`<div class="card mindcard ${c?'ch'+c.id:''}"><div class="mindmap"><div class="maproot">${c?A('chapter/'+c.id,`<b>${c.name}</b><small>${c.ask}</small>`):'<b>矩阵理论</b><small>一个线性变换的四个问题</small>'}</div><div class="mapbranches">${(c?c.secs:CH.slice(1)).map((sec,i)=>{
 let num=c?c.id:i+1,group=c?c.id+'.'+(i+1):'',items=c?byCh(c.id).filter(l=>l.sec===group):sec.secs;
 return `<div class="mapbranch ch${num} ${c&&Number(args[1])===i+1?'selected':''}"><div class="mapnode">${c?A('lesson/'+items[0].id,'<small>'+group+'</small>'+sec):A('map/'+num,`<small>${chName(num)}</small>${sec.name}`)}</div>
 <div class="mapleaves">${items.map((u,j)=>c?A('lesson/'+u.id,u.title,'mapleaf'):A('map/'+num+'/'+(j+1),u,'mapleaf')).join('')}</div></div>`}).join('')}</div></div></div>`+
 section(c?'跨章联系':'跨章节的六条线索')+`<div class="crosslinks">${mapConnections.filter(r=>!c||r[2].split(' ').some(id=>id[0]===String(c.id))).map(([title,body,links])=>`<section class="card"><h3>${title}</h3><p>${body}</p><div class="trail">${links.split(' ').map(id=>lessonTag(ls(id))).join('')}</div></section>`).join('')}</div>`
}
function casePage(){
 if(args[0]==='power')return powerCase()
 if(args[0]==='mix')return storyPage(+args[1]||0)
 const parts=[
 ['沿着一条直线，保留哪个分量？','令 $u=(1,-2)^T$，直线 $W=\\operatorname{span}(u)$。把 $x$ 拆成 $p+q$，其中 $p\\in W,\\ q\\perp W$。设 $p=cu$，从 $u^T(x-cu)=0$ 得 $c=u^Tx/5$。','P=\\frac{uu^T}{5}=\\frac15\\begin{bmatrix}1&-2\\\\-2&4\\end{bmatrix},\\quad p=Px,\\ q=(I-P)x','取 $x=(3,1)^T$，不看后面先算投影。','沿线分量为 $(1/5,-2/5)^T$，剩余 $(14/5,7/5)^T$。后者与 $u$ 的内积为零。','113','project'],
 ['把投影放大五倍，哪些方向会消失？','令 $T(x)=5Px$。它先把 $x$ 分到两条互相垂直的直线上，只放大沿 $u$ 的部分。令 $v=(2,1)^T$，则 $u^Tv=0$。','A=uu^T=\\begin{bmatrix}1&-2\\\\-2&4\\end{bmatrix},\\quad Au=5u,\\quad Av=0','在有序基 $(u,v)$ 下，$T$ 的矩阵是什么？','两列分别为 $(5,0)^T,(0,0)^T$。因此新矩阵是 $\\operatorname{diag}(5,0)$，核为 $\\operatorname{span}(v)$，像为 $W$，两者维数相加恰为 2。','205','basis'],
 ['能不能直接读出一百次幂？','矩阵实对称，故正规。$P$ 和 $I-P$ 分别挑出特征值 5 和 0 的方向。二者幂等，互相乘为零。第二次作用时，已经消失的方向不会再出现。','A=5P+0(I-P),\\quad A^k=5^kP=5^{k-1}A\\quad(k\\ge1)','写出 $A^{100}$ 与最小多项式。','$A^{100}=5^{99}A$。两个不同特征值都存在，且 $A^2-5A=0$，所以 $m_A(z)=z(z-5)$。','314','spectral'],
 ['换成指数函数，消失的方向为什么回来了？','把幂改成矩阵函数后，每个特征方向的权重从 $\\lambda$ 变成 $f(\\lambda)$。对指数函数，$f(0)=1$，所以核内的初始分量保留原样。','e^{tA}=e^{5t}P+(I-P)=I+\\frac{e^{5t}-1}{5}A','若 $x(0)=v$，解 $x\\prime=Ax$ 会怎样变化？','因为 $Pv=0$，所以 $e^{tA}v=v$，状态始终不变。一般初值满足 $x(t)=e^{5t}Px(0)+(I-P)x(0)$。','418','exp']
 ];
 return pageHead('一题串联四章','同一条直线，同一个矩阵。从拆向量开始，一直算到连续时间的演化。',saveBtn('case',true))+caseTabs(false)+
 `<section class="card workbench casebench"><h2>同一个初值，四步观察</h2><p>固定两条垂直的方向 ${tex('u=(1,-2)^T')} 与 ${tex('v=(2,1)^T')}。投影记为 ${tex('P')}，再令 ${tex('A=5P')}。下方每一步都从你设定的同一个初值出发。</p><div id="labRoot" data-lab="story"></div></section>`+
 `<div class="casegrid">${parts.map(([title,body,math,q,answer,id,lab],i)=>`<section class="card reader ch${i+1}"><div class="eyetag">${chName(i+1)} · ${CH[i+1].name}</div><h2>${title}</h2>${P(body)}<div class="keymath">${tex(math,true)}</div>
 <details class="answer"><summary>${I('CircleHelp',18)}<span>${M(q.replace('x\\prime','x^\\prime'))}</span>${I('ChevronDown',16)}</summary>${P(answer)}</details>
 <div class="actions">${lessonTag(ls(id))}${A('lab/'+lab,I('FlaskConical',16)+'相关实验','textlink')}</div></section>`).join('')}</div><div class="callout">${I('ScrollText',20)}<div>把 ${tex('u')} 换成三维向量，就到了 2025 年第六题。试着独立写出两个谱阵，再核对答案。<div class="actions">${A('examq/25-6','练习原题','btn primary small')}${A('map','回到知识图谱','btn small')}</div></div></div>`
}
const methods=[
 ['子集能否构成线性空间','先问数域与运算是否给定。沿用原运算时先查零向量，再把任意线性组合代入条件。','103 104 108','反例优先试坐标轴、对角阵或两个稀疏元素。'],
 ['求交、求和或判直和','给的是生成向量，求和拼列，求交解公共向量。给的是齐次约束，求交把约束叠起来。','104 108 111','直和要交为零；分解整个空间还要覆盖。'],
 ['找正交补或最近点','列空间的正交补解共轭转置的核。要投影就让残差与基的每一列垂直。','112 113 114','先看是否标准内积。不要混淆投影系数与投影向量。'],
 ['求基下的矩阵与换基','逐列写基向量的像。新基在旧基下的坐标组成过渡阵，读清输入与输出是否使用同一套基。','107 205 206','相似用逆，度量矩阵合同用共轭转置。'],
 ['判断相似或对角化','判相似先用迹、秩和特征多项式快速排除，必要时比完整 Jordan 形。判单纯看最大块是否都为一阶。','209 311 317 318','同谱不够，特征多项式和最小多项式同时相同也未必够。'],
 ['在分解题里选择路线','找独立列用满秩分解。多次回代用 LU，正定可用 Cholesky。要求正交或最小二乘用 QR。要主拉伸用 SVD。','303 304 305 306 320','每次先写出因子尺寸，再检查乘积与结构。'],
 ['求高次幂或矩阵函数','先看是否有幂递推。能对角化就用谱阵，有块就按超对角写导数。只知最小多项式时用插值。','310 313 415 416 417','高阶块会引入导数，代入零点和一阶导数可快速验算。'],
 ['判定正规、正交或酉','正交和酉先查列是否标准正交。正规检查与共轭转置是否可交换。保内积性质还要考虑所在基。','211 312 314','谱实或特征值模为 1 都不能单独推出正规。'],
 ['求范数、谱半径或圆盘界','先辨向量与矩阵。最大列和、最大行和适合快速上界。若要求根的分布与个数，先画盖尔圆盘。','401 403 404 407 408 409','求谱范数要对最大奇异值动手，不能把它当作谱半径。'],
 ['判断矩阵幂或级数收敛','先分清幂趋零、幂有极限、几何级数、一般幂级数。比较谱半径与收敛半径，等号时独立查边界块。','410 411 412 413','边界向量的模不变，也可能在振荡。对高阶块要检查多项式因子。'],
 ['指数求导与系统演化','固定矩阵对时间求导可以提出 A。先看幂等或幂零结构，换基以后要把初值一道变换。','414 416 417 418','只有核的分量才在指数演化中权重恒为 1，其他单位模的权重可能旋转。']
];
function formulaPage(v){
 const arr=v===undefined?LS:byCh(v);
 return pageHead('公式与方法','先按问题选解法，再查公式适用的条件。展开任一公式，可以看到推导、用法和易错点。',iconBtn('print','Printer','打印公式表'))+
 `<div class="card chooseguide"><h2>${I('Signpost',20)} 遇到这类题，先做什么？</h2><select id="methodSelect" aria-label="选择题型">${methods.map((m,i)=>`<option value="${i}">${m[0]}</option>`).join('')}</select><div id="methodResult">${showMethod(0)}</div></div>`+
 section('公式速查',B('flip',I('Layers',17)+'抽背公式','btn small',v??'all'))+chapterTabs('formula',v)+
 `<div class="formularows">${arr.map(l=>`<details class="card formulaitem ch${l.ch}"><summary><span class="pill">${l.sec}</span><b>${l.title}</b>${I('ChevronDown',17)}<div class="keymath">${form(l)}</div></summary><div>${paras(l.expl)}<div class="callout caution">${I('TriangleAlert',17)}<div>${M(l.risk)}</div></div><div class="actions">${A('lesson/'+l.id,'查看本节','btn small primary')}${refsFor(l)}</div></div></details>`).join('')}</div>`;
}
function showMethod(i){
 let [,text,rel,trap]=methods[i];return `<p>${text}</p><div class="trail">${rel.split(' ').map(id=>lessonTag(ls(id))).join('')}</div><small>${I('Lightbulb',15)} ${trap}</small>`
}
let deck=[];
function flash(v){
 if(v!=='next'&&v!=='again')deck=mix(v==='all'?LS:byCh(v))
 else if(v==='again')deck.push(deck.shift());else deck.shift()
 if(!deck.length){mod('本轮抽背结束',P('你已经逐张检查过这一组公式。可以用一轮随堂自测，再看是否能独立应用。')+'<div class="actions">'+A('quiz','前往自测','btn primary')+'</div>');return}
 let l=deck[0];mod('公式抽背 · 剩余 '+deck.length+' 张',`<div class="eyetag">${l.sec} · ${l.title}</div>${P(l.why)}<p class="caption">先回忆核心公式和适用条件，再展开核对。</p><details class="answer"><summary>${I('Eye')}核对公式${I('ChevronDown',16)}</summary><div class="keymath">${form(l)}</div>${P(l.risk)}<div class="actions">${B('flip','还要再背','btn','again')}${B('flip','我记住了','btn primary','next')}${lessonTag(l)}</div></details>`)
}
function caseTabs(power){
 return `<div class="tabs casetabs">${A('case','从投影到指数','chip '+(power===false?'active':''))}${A('case/power','一百次幂的三种解法','chip '+(power===true?'active':''))}${A('case/mix/0','两杯水的 30 个问题','chip '+(power==='mix'?'active':''))}</div>`
}
function powValues(n){
 const k=BigInt(n),b=4n**k,s=(b-1n)/3n,t=1n-s,vals=[s+1n,s,2n*s,2n*s+1n]
 return `<div class="keymath">${tex(R`A^{${n}}=${s}A${t<0n?'':'+'}${t}I`,true)}</div>
 <div class="matrixvalues">${vals.map((x,j)=>`<div><span>${tex(R`(A^{${n}})_{${['11','12','21','22'][j]}}`)}</span><code class="${n>12?'manydigits':''}">${x}</code></div>`).join('')}</div>
 <small>${n===0?'零次幂等于单位矩阵。':n===1?'一次幂回到原矩阵。':n===2?'二次幂直接验证了降幂关系。':n===100?'第 100 次幂的 4 个元素均为整数。':'右上角每前进一步变成原来的 4 倍再加 1。'} 此处使用整数运算，换行处仍是同一个数。</small>`
}
function powerCase(){
 let methods=[
 ['用降幂递推','手上已有一个低次零化多项式。','310',82,'例 3.5.5',[
 R`由 Cayley–Hamilton 定理，$(A-I)(A-4I)=0$，所以 $A^2=5A-4I$。往后每次乘 $A$，再把 $A^2$ 换掉即可。`,
 R`设 $A^n=s_nA+t_nI$，起点 $(s_0,t_0)=(0,1)$。乘一次得到 $s_{n+1}=5s_n+t_n$，$t_{n+1}=-4s_n$。两式相加，发现 $s_n+t_n=1$ 始终成立。`,
 R`代回得到 $s_{n+1}=4s_n+1$。展开是 $1+4+\cdots+4^{n-1}$，所以 $s_n=(4^n-1)/3$，$t_n=(4-4^n)/3$。`]],
 ['换到特征基','需要同时理解方向或求不同初值的演化。','311',94,'例 3.6.3',[
 R`解两次齐次方程。根 1 的特征向量可取 $(1,-1)^T$，根 4 的可取 $(1,2)^T$。两列无关，正好组成一组基。`,
 R`令 $P=\begin{bmatrix}1&1\\-1&2\end{bmatrix}$，则 $P^{-1}=\frac13\begin{bmatrix}2&-1\\1&1\end{bmatrix}$。从 $AP=P\operatorname{diag}(1,4)$ 得到相似分解。`,
 R`连乘时相邻的逆矩阵抵消，只剩 $A^n=P\operatorname{diag}(1,4^n)P^{-1}$。这两根特征向量并不正交，所以不能拿转置代替逆。`]],
 ['分成两个谱阵','知道不同的根，想直接得到矩阵函数。','313',122,'例 3.7.2',[
 R`用一次函数在两个根处分别取 1 和 0，得到 $G_1=(4I-A)/3$，$G_4=(A-I)/3$。先验 $G_1+G_4=I$。`,
 R`由 $(A-I)(A-4I)=0$ 知 $G_1G_4=G_4G_1=0$。再乘一次 $G_i(G_1+G_4)$，得 $G_i^2=G_i$。`,
 R`于是 $A^n=G_1+4^nG_4$。展开后，$A$ 与 $I$ 的系数正好是第一种方法中的 $s_n,t_n$。任意矩阵函数只需把权重换成 $f(1),f(4)$。`]]
 ];
 return pageHead('一百次幂的三种解法','第三章三次出现同一个矩阵。第一次减少运算，第二次分开方向，第三次直接构造投影。',A('examq/24-3-2',I('ScrollText',16)+'挑战 2024 真题','btn primary'))+caseTabs(true)+
 `<section class="card reader powerintro"><h2>从同一个特征多项式开始</h2>
 ${tex(R`A=\begin{bmatrix}2&1\\2&3\end{bmatrix},\quad\chi_A(z)=(z-1)(z-4)`,true)}
 ${P(R`题目要求 $A^{100}$。两个根不同，已经保证两条独立的特征方向。另一个有用的事实是 $A^2=5A-4I$。下面三条路线只用到这两件事。`)}</section>
 <div class="powroutes">${methods.map(([name,when,id,p,no,blocks],i)=>`<article class="card reader ch${i+1}"><div class="spread"><span class="eyetag">${no}</span>${docLink(3,p,'课件 '+p+' 页')}</div><h2>${name}</h2><p class="caption">适合的情形 · ${when}</p>${steps(blocks)}<div class="trail">${lessonTag(ls(id))}</div></article>`).join('')}</div>
 <section class="card reader powerintro"><h2>三条路汇到同一个式子</h2>
 <div class="keymath">${tex(R`A^n=\frac{4^n-1}{3}A+\frac{4-4^n}{3}I`,true)}${tex(R`=\frac13\begin{bmatrix}4^n+2&4^n-1\\2(4^n-1)&2\cdot4^n+1\end{bmatrix}`,true)}</div>
 <div class="powerbar"><label for="powRange">幂次 <b id="powCount">2</b></label><input type="range" min="0" max="100" value="2" step="1" id="powRange">${[0,1,2,100].map(n=>B('pown',String(n),'chip',n)).join('')}</div>
 <div id="powOut">${powValues(2)}</div>
 <details class="answer"><summary>${I('Lightbulb',17)}拓展一步，改求矩阵指数怎么做？${I('ChevronDown',17)}</summary>${P(R`谱阵没有变，只需替换两个方向上的权重。$e^{tA}=e^tG_1+e^{4t}G_4$。令 $t=0$ 得 $I$，再在零点求导得到 $G_1+4G_4=A$。这正是从第三章走到第四章的关键。`)}</details>
 <div class="actions">${A('lesson/415','进入矩阵函数','btn') }${A('examq/24-3-2','换成三阶阵做真题','btn primary')}</div></section>`
}
function powChange(n){$('#powRange').value=n;$('#powCount').textContent=n;$('#powOut').innerHTML=powValues(n)}

const getQ=id=>qBy(id)||eBy(id);
const session=()=>S.sessions.practice;

// 随堂自测
function parseNumber(raw){
 let s=String(raw??'').trim().normalize('NFKC').replace(/[−—–]/g,'-').replace(/\s+/g,'');if(!/^[-+]?(?:(?:\d+(?:\.\d*)?)|(?:\.\d+))(?:\/[-+]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(s))return NaN;
 let [a,b]=s.split('/');return (+a)/(b==null?1:+b)
}
function isRight(q,v){return q.type==='number'?Number.isFinite(parseNumber(v))&&Math.abs(parseNumber(v)-Number(q.answer))<1e-7:q.type==='tf'?String(q.correct)===String(v):Number(v)===0}
function qControls(q,ctx,result,order){
 const v=result?.value,disabled=result?'disabled':'',cid=ctx+'~'+q.id
 if(q.type==='number')return `<form class="num-form" data-number="${cid}"><input maxlength="64" id="num${q.id}" name="number" required autocomplete="off" aria-label="数值答案" value="${esc(v)}" placeholder="输入数字或分数" ${disabled}>${!result?'<button class="btn primary" type="submit">核对答案</button>':''}<small aria-live="polite"></small></form>`
 const options=q.type==='tf'?['正确','错误']:q.options;
 return `<div class="options ${q.type==='tf'?'tf':''}">${(order||options.map((_,i)=>i)).map((i,j)=>{
 const value=q.type==='tf'?i===0:i,correct=isRight(q,value),chosen=v!=null&&String(v)===String(value);
 return B('pick',`<i>${String.fromCharCode(65+j)}</i><span>${M(options[i])}</span>${result&&(chosen||correct)?I(correct?'CircleCheck':'CircleX',18):''}`,cx('option',result&&correct?'right':result&&chosen?'incorrect':''),cid+'~'+value,disabled)
 }).join('')}</div>`
}
const localOrder=Object.create(null)
function microQuestion(q,i,ctx='lesson'){
 let quiz=ctx==='practice',result=quiz?session().results[q.id]:rec(q.id),order=q.type==='choice'?(quiz?session().orders[q.id]:(localOrder[q.id]??=mix([0,1,2]))):null;
 return `<div class="qheading"><b>${quiz?chName(q.chapter):(i+1)+' / '+ls(q.lesson).tests.length} · ${q.type==='number'?'数值题':q.type==='tf'?'真题判断':'单选题'}</b>${saveBtn(q.id)}</div>
 <div class="stem">${M(q.stem)}</div>${qControls(q,ctx,result,order)}
 ${result?`<div class="feedback ${result.ok?'good':'bad'}"><strong>${I(result.ok?'CircleCheckBig':'CircleX',18)}${result.ok?'回答正确':'再想一步'}</strong>
 ${!result.ok?`<div>正确答案为 ${q.type==='tf'?M(q.answer):M(String(q.answer))}</div>`:''}
 ${q.type==='tf'?steps(q.steps):P(q.explain)}${q.target?reviewPrompt(q,quiz):''}${quiz?`<div class="trail">${lessonTag(ls(q.lesson||q.links[0]))}${q.type==='tf'?A('examq/'+q.id,'完整解析','textlink'):''}</div>`:B('retry','重新作答','textlink',q.id)}</div>`:''}`
}
function gradeMicro(ctx,id,val){
 let q=getQ(id);if(!q)return;
 let ok=isRight(q,val)
 if(q.type==='number'&&!Number.isFinite(parseNumber(val))){let nb=$('#num'+id);$('small',nb.form).textContent='请填一个有效的数字或分数，例如 −2 或 1/2。';nb.focus();return}
 if(ctx==='practice'){
  let s=session();if(!s||s.finished||s.results[id])return;s.results[id]={ok,value:val};record(id,ok,val,ok?1:0,1);
  $('#activequestion').innerHTML=microQuestion(q,s.index,'practice');$('#pract-nav').innerHTML=practiceNav(s);$('#pract-stats').innerHTML=practiceStats(s);
  $('#pract-bottom').innerHTML=practiceBottom(s);
 }else{
  record(id,ok,val);const l=ls(q.lesson);
  let item=$('#q'+id);item.innerHTML=microQuestion(q,l.tests.indexOf(q));$('#lessonScore').textContent=lessonScore(l)
  if(done(l))toast('本节自测已全部答对。');side();
 }
 if($('#activequestion .feedback')&&innerWidth<676)$('#activequestion .feedback').scrollIntoView({block:'nearest',behavior:'smooth'})
}
function retryMicro(id){
 let q=qBy(id),l=ls(q.lesson),old=S.records[id];delete localOrder[id];delete S.records[id];$('#q'+id).innerHTML=microQuestion(q,l.tests.indexOf(q));S.records[id]=old;
}
const quizDesc={diag:['入门自测','每章 3 题，帮你确定从哪里开始复习。'],mixed:['四章综合','每章随机抽取 5 道题，交叉检验理解。'],real:['历年判断','汇集三年原卷中的判断题，专练反例与条件。'],wrong:['错题重做','集中订正随堂题和真题判断。其他真题可在错题页逐道重练。']};
function qids(mode){
 if(mode==='diag')return DATA.diag.slice()
 if(mode==='mixed')return mix([1,2,3,4].flatMap(c=>mix(QS.filter(q=>q.chapter===c)).slice(0,5))).map(q=>q.id)
 if(mode==='real')return mix(EX.filter(q=>q.type==='tf')).map(q=>q.id)
 if(mode==='wrong')return mix(wrongIds().filter(id=>getQ(id)?.type!=='written'))
 return mix(QS.filter(q=>q.chapter===+mode)).map(q=>q.id)
}
function quizPage(v){
 if(v!=='undefined'&&v!==undefined&&(Object.hasOwn(quizDesc,v)||CH[v])){
  let [title,sub]=quizDesc[v]||[CH[v].name+' · 章节自测','每节练习由概念辨析到具体应用。可选随机抽题或完整练习。'],ids=qids(v);
  const s=session(),ongoing=s&&!s.finished;
  return pageHead(title,sub,A('quiz','自测中心','btn'))+
  `<div class="card quizsetup"><div class="setupillustration">${miniArt(+v||1)}</div><div><h2>本轮练习</h2><p>${ids.length} 道可用题目 · 即时反馈 · 自动记录错题</p><p>选项每轮重新排列。遇到数值题可以输入整数、小数或分数。每次作答后可以查看解释，再决定要不要回看对应小节。</p>
  ${ongoing?`<div class="callout">${I('Info')}<div>还有一轮「${esc(s.title)}」尚未结束。开始新练习会替换未完成的题单，已作答记录会保留。<div class="actions">${A('practice','继续上次练习','textlink')}</div></div></div>`:''}
  <div class="actions">${ids.length?B('beginQuiz','开始 '+ids.length+' 题','btn primary',v):A('quiz/mixed','开始综合自测','btn primary')}${ids.length>12&&!['mixed','diag'].includes(v)?B('beginQuiz','随机 10 题','btn',v+'/10'):''}</div></div></div>
  ${section('考查范围')}<div class="quickgrid quiztopics">${distinct(ids.map(id=>getQ(id).chapter)).sort().map(c=>quadSummary(+c,ids.filter(id=>getQ(id).chapter===c))).join('')}</div>`
 }
 const s=session(),wrong=qids('wrong').length
 return pageHead('随堂自测','用单选、数值与真题判断检验理解。答题记录与已读进度分开统计。',A('progress',I('ChartNoAxesColumn',18)+'学习记录','btn'))+
 `${s&&!s.finished?`<div class="resume-row card"><div><small>上次练习 · 已答 ${Object.keys(s.results).length} / ${s.ids.length}</small><h3>${esc(s.title)}</h3></div>${A('practice','继续练习','btn primary')}</div>`:''}
 <div class="quizmodes">${Object.entries(quizDesc).map(([m,[t,d]],i)=>A('quiz/'+m,`<div class="spread">${I(['ClipboardList','Shuffle','CheckCheck','RotateCcw'][i],24)}<span class="pill">${qids(m).length} 题</span></div><h2>${t}</h2><p>${d}</p>`,'clickcard mode ch'+(i+1))).join('')}</div>
 ${recallLaunch()}${trainHead()}
 ${section('按章节练习',`<small>共 ${QS.length} 道随堂题</small>`)}
 <div class="card grouped">${CH.map(c=>{
  let arr=QS.filter(q=>q.chapter===c.id),n=arr.filter(q=>rec(q.id)?.ok).length;
  return A('quiz/'+c.id,`<div><small>${chName(c.id)} · ${arr.length} 题</small><h3>${c.name}</h3></div><div>${bar(n,arr.length)}<small>最近答对 ${n} / ${arr.length}</small></div><span>${I('PlayCircle',20)}</span>`,'quizrow ch'+c.id)
 }).join('')}</div>`+
 (wrongIds().length>wrong?`<p class="helpnote">计算和证明题的错题保留在 ${A('saved','错题与收藏','textlink')} 中，需对照解题步骤自评。</p>`:'')
}
function quadSummary(c,ids){
 let n=ids.filter(id=>rec(id)?.ok).length;
 return `<div class="card ch${c}"><span class="pill">${chName(c)}</span><h3>${CH[c].name}</h3><p>上次答对 ${n} / ${ids.length} 题</p>${bar(n,ids.length)}</div>`
}
function beginQuiz(v){
 let [mode,count]=v.split('/'),ids=qids(mode);if(count)ids=ids.slice(0,+count);if(!ids.length)return toast('目前没有待重做的题目。')
 let title=quizDesc[mode]?.[0]||CH[mode].name+' · 自测'
 S.sessions.practice={title,mode,ids,orders:Object.fromEntries(ids.map(id=>[id,mix([0,1,2])])),started:Date.now(),index:0,results:{}};save();goto('practice')
}
function practiceStats(s){let answers=Object.values(s.results);return `<span>已答 ${answers.length} / ${s.ids.length}</span><span>正确 ${answers.filter(r=>r.ok).length}</span>`}
function practiceNav(s){return s.ids.map((id,i)=>B('gotoQuiz',i+1,cx('navnum',s.index===i&&'current',s.results[id]&&(s.results[id].ok?'good':'bad')),i)).join('')}
function practiceBottom(s){
 const end=s.index===s.ids.length-1,all=s.ids.every(id=>s.results[id]);
 return `<div class="actions">${s.index?B('gotoQuiz','上一题','btn',s.index-1):''}${!end?B('gotoQuiz',s.results[s.ids[s.index]]?'下一题':'暂时跳过','btn primary',s.index+1):!all?B('gotoQuiz','继续未答题','btn primary',s.ids.findIndex(id=>!s.results[id])):''}${all||end?B('finishQuiz','查看结果','btn '+(end?'primary':'')):''}</div>`
}
function practicePage(){
 const s=session();if(!s)return quizPage()
 if(s.finished)return practiceResult(s)
 let q=getQ(s.ids[s.index])
 return pageHead(esc(s.title),'第 '+(s.index+1)+' 题，共 '+s.ids.length+' 题',B('finishQuiz','结束练习','btn'))+`<div class="twocol"><div class="card reader questionbox"><div id="activequestion">${microQuestion(q,s.index,'practice')}</div><div id="pract-bottom">${practiceBottom(s)}</div></div><aside class="card rail"><div class="spread"><h3>答题卡</h3></div><div id="pract-stats" class="spread caption">${practiceStats(s)}</div><div class="qnav" id="pract-nav">${practiceNav(s)}</div></aside></div>`
}
function finishQuiz(force=false){
 let s=session(),answered=Object.keys(s.results).length;if(!force&&answered<s.ids.length)return mod('结束这轮练习？',P('尚有 '+(s.ids.length-answered)+' 题未作答。结束后，未答题计入本轮总题数，不写入错题记录。')+`<div class="actions">${B('finishSure','结束并查看结果','btn primary')}${B('close','继续答题','btn')}</div>`)
 s.finished=Date.now();historyAdd(s.title,Object.values(s.results).filter(r=>r.ok).length,s.ids.length,'quiz');save();render()
}
function historyAdd(title,pts,max,kind){S.history.unshift({title,pts,max,kind,at:Date.now()});S.history.length=Math.min(S.history.length,100)}
function scoreRing(n,m){
 return `<div class="score-ring" style="--pct:${pct(n,m)}%"><div><b>${pct(n,m)}<small>%</small></b><span>${n} / ${m}</span></div></div>`
}
function practiceResult(s){
 let n=s.ids.filter(id=>s.results[id]?.ok).length,miss=s.ids.filter(id=>!s.results[id]?.ok),tally=distinct(s.ids.map(id=>getQ(id).chapter)).sort();
 return pageHead('本轮结果',esc(s.title)+' · '+new Date(s.finished).toLocaleString('zh-CN'),A('quiz','自测中心','btn'))+`<div class="card result-top">${scoreRing(n,s.ids.length)}<div><h2>答对 ${n} 题，答错 ${Object.values(s.results).length-n} 题，未答 ${s.ids.length-Object.values(s.results).length} 题</h2><p>${n===s.ids.length?'本轮全部通过。可以转入历年真题，检查独立推导的能力。':'建议先读下方对应小节，再重做仍未答对的题目。'}</p><div class="actions">${miss.length?B('retrySet','重做未通过的题','btn primary'):A('exam','历年真题','btn primary')}${A('progress','查看学习记录','btn')}</div></div></div>
 <div class="result-bars card">${tally.map(c=>{let ids=s.ids.filter(id=>getQ(id).chapter===c),n=ids.filter(id=>s.results[id]?.ok).length;return `<div class="ch${c}"><span>${CH[c].name}</span>${bar(n,ids.length)}<small>${n} / ${ids.length}</small></div>`}).join('')}</div>
 ${section('逐题回顾')}<div class="card grouped">${s.ids.map(id=>{let q=getQ(id),r=s.results[id];return `<div class="reviewrow"><span class="pill ${!r?'warn':r.ok?'good':'bad'}">${!r?'未答':r.ok?'正确':'需复习'}</span><div>${P(q.stem)}<div class="caption">${r?'你的答案为 '+M(q.type==='choice'?q.options[r.value]:q.type==='tf'?r.value==='true'?'正确':'错误':r.value)+'　':''}参考答案为 ${M(String(q.answer))}</div>${P(q.explain||q.steps[0])}${lessonTag(ls(q.lesson||q.links[0]))}</div></div>`}).join('')}</div>`
}
function redoSet(){let old=session(),ids=old.ids.filter(id=>!old.results[id]?.ok);if(!ids.length)return;S.sessions.practice={title:'本轮重做',mode:'retry',ids,index:0,started:Date.now(),orders:Object.fromEntries(ids.map(id=>[id,mix([0,1,2])])),results:{}};save();render()}


// 往年真题
const YEARS=[2025,2024,2023],paperqs=y=>EX.filter(q=>q.year===+y),sumPts=qs=>qs.reduce((n,q)=>n+q.points,0),paperState=y=>S.sessions['p'+y];
const pnames={
 2023:'题头标有 15 空、10 道判断、5 道计算。所给 PDF 实际可见 13 空、8 道判断、4 道计算和两道 10 分题，按可见内容共 86 分。',
 2024:'解答题题头写 41 分，4 道题逐题标分为 13、13、13、5，合计 44 分。按逐题分值加上判断 10 分、填空 27 分，共 81 分。',
 2025:'按原题分值共 100 分。第二大题按每空 4 分计，其中第 3 题含两个空。'
};
const autos={
 '23-1-4':[['维数',4]],
 '23-1-5':[['$\\|Ax\\|_1$',8],['$\\|Ax\\|_2$',Math.sqrt(22)],['$\\|Ax\\|_\\infty$',3]],
 '23-1-6':[['$\\|A\\|_1$',3],['$\\rho(A)$',3],['$\\rho(A^5)$',243]],
 '24-2-1':[['交空间维数',1]],'24-2-3':[['行列式',0]],
 '24-2-4':[['$\\|A\\|_1$',4],['$\\|Ax\\|_\\infty$',3],['$\\|A\\|_F$',Math.sqrt(18)]],
 '24-2-6':[['判断',1]],'25-2-2':[['特征值之和',6]],'25-2-3':[['$\\rho(A)$',2],['$\\ell\\ (n\\ge2)$',1]]
};
function numericRoot(raw){
 let str=String(raw||'').normalize('NFKC').replace(/\s+/g,'').replace(/根号|\\?sqrt/gi,'√').replaceAll('{','(').replaceAll('}',')')
 const m=str.match(/^([+-]?(?:\d+(?:\.\d+)?)?)\*?√(?:\((\d+(?:\.\d+)?)\)|(\d+(?:\.\d+)?))$/)
 if(m){return (m[1]==='-'?-1:m[1]==='+'||m[1]===''?1:+m[1])*Math.sqrt(+(m[2]||m[3]))}
 return parseNumber(str)
}
const automatic=q=>q.type==='tf'||!!autos[q.id], yesNo=q=>q.id==='24-2-6',esingle=id=>(S.sessions.single??={})[id]??={},hasPts=r=>r&&Number.isFinite(r.pts),hasDraft=(q,r)=>r&&(q.type==='tf'||yesNo(q)?r.choice!=null:autos[q.id]?autos[q.id].every((_,i)=>r.fields?.[i]?.trim()):!!(r.paper||r.text?.trim()));
const examStats=y=>{let arr=paperqs(y),p=paperState(y),as=p?.answers??{};return {arr,p,as,answered:arr.filter(q=>hasDraft(q,as[q.id])).length,pending:arr.filter(q=>!hasPts(as[q.id])).length,earned:arr.reduce((n,q)=>n+(as[q.id]?.pts||0),0),total:sumPts(arr)}};
function examPage(){
 if(args[0]==='topics')return topicPage()
 const v=args[0]||'',ch=Number(v.slice(2)),filterCH=v.startsWith('ch')&&CH[ch]?ch:0,yFilter=YEARS.includes(+v)?+v:0;
 return pageHead('历年真题','按整卷检验复习成效，也可以按章节拆开练。每道题都能回到原题、参考解和相关小节。',A('exam/topics',I('ChartNoAxesColumn',17)+'考点分布','btn primary')+docLink(6,3,'打开原卷','btn'))+
 `<div class="papers">${YEARS.map((year,i)=>{
  let {p,arr,answered,pending,earned,total}=examStats(year);
  let pts=p?.submitted?(pending?'待自评 '+pending+' 题':'已评 '+earned+' / '+total+' 分'):p?'已答 '+answered+' / '+arr.length:'整卷练习';
  return `<div class="paper-card ch${[1,2,3][i]} card"><div class="spread"><span class="pill">${pts}</span>${I('ScrollText',24)}</div><h2>${year}<small>年期末试题</small></h2><p>${arr.length} 题 · 实录 ${total} 分</p><div class="actions">${A('paper/'+year,I(p?.submitted?'ClipboardCheck':'Timer',17)+(p?.submitted?'查看试卷':p?'继续作答':'整卷计时'),'btn '+(i?'':'primary'))}${A('exam/'+year,'逐题练习','textlink')}</div></div>`
 }).join('')}</div>
 <details class="answer examnotice"><summary>${I('Info',17)}原卷分数与核对说明${I('ChevronDown',17)}</summary><div>${YEARS.map(y=>P(y+' 年 · '+pnames[y])).join('')}${P('三套卷按材料可见的独立题号收录。综合题的多个分问保留在同一道题内。题面统一了部分标点和公式记号，数学表述以原题页为准。涉及参考解的歧义和修订均在对应解析中标明。')}</div></details>
 ${section('逐题练习',`<small id="excount"></small>`)}
 <div class="filters"><select id="exYear" aria-label="筛选年份"><option value="0">全部年份</option>${YEARS.map(y=>`<option ${y===yFilter?'selected':''}>${y}</option>`).join('')}</select>
 <select id="exCh" aria-label="筛选章节"><option value="0">全部章节</option>${CH.slice(1).map(c=>`<option value="${c.id}" ${c.id===filterCH?'selected':''}>${chName(c.id)} · ${c.name}</option>`).join('')}</select>
 <select id="exType" aria-label="筛选题型"><option value="">全部题型</option><option value="tf">判断题</option><option value="blank">填空题</option><option value="hard">计算与证明</option><option value="fix">含核对说明</option></select>
 <select id="exState" aria-label="筛选练习状态"><option value="">全部状态</option><option value="todo">尚未评分</option><option value="error">待复习</option><option value="pass">已通过</option></select></div>
 <div id="examList" class="card grouped"></div>`
}
let currentExamIds=[]
function filterEx(){
 let year=+$('#exYear').value,c=+$('#exCh').value,t=$('#exType').value,status=$('#exState').value;
 let arr=YEARS.flatMap(paperqs).filter(q=>(!year||year===q.year)&&(!c||q.chapter===c)&&(!t||(t==='tf'?q.type==='tf':t==='blank'?q.section.includes('填空'):t==='fix'?q.correction:q.type!=='tf'&&!q.section.includes('填空')))&&(!status||(status==='todo'?!rec(q.id):status==='pass'?rec(q.id)?.ok:rec(q.id)&&!rec(q.id).ok)));
 currentExamIds=arr.map(q=>q.id);
 $('#excount').textContent=arr.length+' 道题';$('#examList').innerHTML=arr.length?arr.map(q=>examRow(q)).join(''):empty('FilterX','没有符合条件的题目','换一个年份、题型或状态再试。',B('clearEx','清除筛选','btn'))
}
function examRow(q){
 let r=rec(q.id);return A('examq/'+q.id,`<div class="qid"><b>${label(q)}</b><small>${q.section.split('、')[1]} · ${q.points} 分</small></div><span class="pill ch${q.chapter}">${chName(q.chapter)}</span><div class="qtopic">${q.topic}${q.correction?' '+I('Info',15,'muted'):''}</div>${r?`<span class="pill ${r.ok?'good':'warn'}">${r.ok?'已通过':'待复习'}</span>`:'<small>未评分</small>'}${I('FilePenLine',18,'muted')}`,'examrow')
}
function getRecFor(q,inpaper){return inpaper?(paperState(q.year).answers[q.id]??={}):esingle(q.id)}
function draftArea(q,r,shown,inpaper){
 let key=(inpaper?'p':'s')+'~'+q.id,automaticQ=automatic(q),html='';
 if(q.type==='tf'||yesNo(q)){
  let correct=yesNo(q)?true:q.correct;
  html=`<div class="options tf">${(yesNo(q)?['是','不是']:['正确','错误']).map((t,i)=>{
   let v=i===0,chosen=r.choice===v;
   return B('exPick',`<i>${i?'B':'A'}</i><span>${t}</span>${shown&&v===correct?I('CircleCheck',17):''}`,cx('option',shown?(correct===v?'right':chosen?'incorrect':''):chosen?'chosen':''),key+'~'+v,`aria-pressed="${chosen}" ${shown?'disabled':''}`)
  }).join('')}</div>`;
 }else if(autos[q.id]){
  let vals=autos[q.id];html=`<div class="fillauto">${vals.map(([k,v],i)=>`<label>${M(k)}<input data-exfield="${key}~${i}" value="${esc(r.fields?.[i])}" autocomplete="off" aria-label="答案 ${i+1}" maxlength="50" class="${shown?(isFillOK(q,r,i)?'correctfield':'wrongfield'):''}" ${shown?'readonly':''} placeholder="填写数值"></label>`).join('')}</div>${!shown?'<small>可填数字、分数或根式，例如 √5、2sqrt(3)。近似值允许绝对误差 0.0001。</small>':''}`
 }else{
  html=shown?`<div class="draftshown"><small>你的作答</small><div>${r.text?.trim()?esc(r.text):r.paper?'已在纸上作答':'未填写'}</div></div>`:
  `<textarea class="workbox" rows="5" data-extext="${key}" aria-label="作答区" placeholder="写下答案或关键推导。也可以在纸上完成，勾选下方选项。">${esc(r.text||'')}</textarea><label class="checkline"><input type="checkbox" data-onpaper="${key}" ${r.paper?'checked':''}>我已在纸上作答</label>`
 }
 return `<div id="draft${q.id}">${html}</div>`
}
function isFillOK(q,r,i){return Math.abs(numericRoot(r.fields?.[i])-autos[q.id][i][1])<=.000100001}
function judgeAuto(q,r){
 if(q.type==='tf'||yesNo(q))return r.choice===(yesNo(q)?true:q.correct)?q.points:0;
 let vals=autos[q.id];return Math.round(vals.filter((_,i)=>isFillOK(q,r,i)).length*q.points/vals.length*100)/100
}
function pushGrade(q,r,score){r.pts=score;record(q.id,score===q.points,r.choice??r.fields??(r.paper?'纸上作答':r.text||''),score,q.points)}
function solutionBlock(q,r,inpaper){
 let key=(inpaper?'p':'s')+'~'+q.id;
 return `<div class="solutionarea"><div class="answerbar"><div class="spread"><b>${I('CheckCheck',18)} 参考答案</b>${hasPts(r)?`<span class="pill ${r.pts===q.points?'good':'warn'}">得分 ${r.pts} / ${q.points}</span>`:'<span class="pill warn">请对照步骤自评</span>'}</div>${P(q.answer)}</div>
 ${q.correction?`<div class="callout caution">${I('FileSearch',19)}<div><b>原资料核对</b>${P(q.correction)}</div></div>`:''}
 <h3>分步解析</h3>${steps(q.steps)}<div class="callout">${I('Lightbulb',18)}<div><b>易错点</b>${P(q.pitfall)}</div></div>
 ${automatic(q)?'':`<div class="rubric"><h3>核对你的步骤</h3><p class="caption">勾选做到的步骤，按等权估算分数，也可手动调整。自评分仅用于复习，不代表官方评分细则。</p>
 ${q.rubric.map((line,i)=>`<label class="checkline"><input type="checkbox" data-rubric="${key}~${i}" ${r.checks?.[i]?'checked':''}><span>${M(line)}</span></label>`).join('')}
 <form data-score="${key}" class="scoreform"><label>本题得分 <input id="score${q.id}" name="points" type="number" min="0" max="${q.points}" step=".5" value="${hasPts(r)?r.pts:''}" required> / ${q.points}</label><button type="submit" class="btn primary small">${hasPts(r)?'更新得分':'保存得分'}</button>${B('full','全部正确','btn small',key)}${B('zero','暂未掌握','btn small',key)}</form></div>`}
 <div class="actions">${docLink(6,q.page,'原题 '+q.page+' 页')}${docLink(6,q.solution,'原解析 '+q.solution+' 页')}</div><div class="trail">${q.links.map(id=>lessonTag(ls(id))).join('')}</div></div>`
}
function singlePage(id){
 let q=eBy(id);if(!q)return;let r=esingle(q.id);
 if(!currentExamIds.includes(id))currentExamIds=paperqs(q.year).map(t=>t.id)
 let i=currentExamIds.indexOf(id),after=eBy(currentExamIds[i+1]),before=eBy(currentExamIds[i-1])
 return pageHead(q.topic,label(q)+' · '+q.section.split('、')[1]+' · '+q.points+' 分',`${saveBtn(id,true)}${A('exam/'+q.year,'同年真题','btn')}`)+
 `<div class="twocol"><article class="card reader examdetail"><div class="spread"><span class="pill ch${q.chapter}">${CH[q.chapter].name}</span>${docLink(6,q.page,'原题 '+q.page+' 页')}</div>
 <div class="stem">${M(q.stem)}</div>${draftArea(q,r,!!r.shown,false)}
 ${r.shown?solutionBlock(q,r,false)+`<div class="actions">${B('retryEx',I('RotateCcw',16)+'重新作答','btn',id)}${after?A('examq/'+after.id,'下一题','btn primary'):A('exam','返回题库','btn primary')}</div>`:`<div class="answerbuttons actions">${B('reveal',automatic(q)?'核对答案':'看解析并自评','btn primary',id)}${B('hint',I('Lightbulb',16)+'先看提示','btn',id)}</div><div id="hint${q.id}" hidden class="callout">${I('Lightbulb',18)}<div>${M(q.hint)}</div></div>`}
 <div class="lessonprevnext">${before?A('examq/'+before.id,`<small>上一题</small>${before.topic}`):'<span></span>'}${after?A('examq/'+after.id,`<small>下一题</small>${after.topic}`):''}</div></article>
 <aside class="rightcol"><div class="card rail"><h3>关联知识点</h3>${A('exam/topics/'+topicFor(q).k,I('ChartNoAxesColumn',16)+'同一考点的三年真题','textlink')}${q.links.map(id=>lessonTag(ls(id))).join('')}</div><div class="card rail"><h3>同类练习</h3>${examList(EX.filter(e=>e.id!==id&&e.links.some(x=>q.links.includes(x))).slice(0,4))||''}${A('quiz/'+q.chapter,'本章自测','textlink')}</div></aside></div>`
}
function reveal(id,force=false){
 const q=eBy(id),r=esingle(id);if(!force&&!hasDraft(q,r))return mod('先查看解析？',P('还没有记录完整作答。可以直接查看解析，不会自动把未作答的题计成错题。')+`<div class="actions">${B('seeAnswer','查看解析','btn primary',id)}${B('close','继续作答','btn')}</div>`)
 r.shown=true;if(automatic(q)&&hasDraft(q,r))pushGrade(q,r,judgeAuto(q,r));save();render(true);$('.solutionarea')?.scrollIntoView({block:'start',behavior:'smooth'})
}
function scoreWritten(key,score){
 let [ctx,id]=key.split('~'),q=eBy(id),r=getRecFor(q,ctx==='p');if(!Number.isFinite(score)||score<0||score>q.points)return;
 if(score===q.points)r.checks=q.rubric.map(()=>true)
 if(score===0)r.checks=q.rubric.map(()=>false)
 pushGrade(q,r,score);if(ctx==='p')logPaper(q.year);
 render(true);toast('已记录 '+score+' / '+q.points+' 分')
}
function createPaper(y){
 S.sessions['p'+y]={year:+y,index:0,answers:{},start:Date.now(),elapsed:0,uid:'paper'+y+'-'+Date.now(),paused:false};save();render();
}
function timeText(ms){let n=Math.max(0,Math.floor(ms/1000));return num(Math.floor(n/3600))+':'+num(Math.floor(n%3600/60))+':'+num(n%60)}
function elapsed(p){return p.elapsed+(!p.paused&&!p.submitted?Date.now()-p.start:0)}
function runClock(){let p=paperState(+args[0]);if(!p||p.paused||p.submitted)return;clockId=setInterval(()=>{if($('#paperClock'))$('#paperClock').textContent=timeText(elapsed(p))},500)}
function paperNav(y){
 let {arr,p,as}=examStats(y);
 return distinct(arr.map(q=>q.section)).map(part=>`<div><small>${part}</small><div class="qnav">${arr.map((q,i)=>{
 if(q.section!==part)return '';let r=as[q.id]
 return B('paperTo',Number(q.no)||part.split('、')[0],cx('navnum',i===p.index&&'current',p.submitted?hasPts(r)?r.pts===q.points?'good':'bad':'pending':hasDraft(q,r)?'filled':''),y+'~'+i,`aria-label="${label(q)}"`)}).join('')}</div></div>`).join('')
}
function paperHeadInfo(y){
 let {answered,pending,earned,total,p,arr}=examStats(y);
 return p.submitted?`<b>${earned} / ${total} 分</b><small>${pending?'待自评 '+pending+' 题':'评分完成'}</small>`:`<b>已答 ${answered} / ${arr.length} 题</b>${bar(answered,arr.length)}`
}
function paperPage(y){
 if(!YEARS.includes(+y))return;
 let {arr,p,pending,earned,total,as}=examStats(y);
 if(!p)return pageHead(y+' 年期末试题',arr.length+' 题 · 实录 '+total+' 分',A('exam','返回题库','btn'))+`<div class="card examintro"><div class="eyetag">${I('Timer',18)}整卷计时</div><h2>准备一支笔和演算纸</h2><p>整卷练习使用正向计时，没有设定强制时限。离开试卷前可暂停，暂停期间题目隐藏。作答与进度会保存在本机。</p><p>判断和部分填空自动判分，其余题可在网页输入或纸上作答。交卷后，按分步解析与核对项自评。整卷作答与逐题练习分开保存。</p>
 <div class="callout">${I('Info',18)}<div>${pnames[y]}</div></div><div class="actions">${B('newPaper',I('Play',17)+'开始计时','btn primary',y)}${A('exam/'+y,'改为逐题练习','btn')}</div></div>`
 let q=arr[p.index],r=getRecFor(q,true),review=!!p.submitted;
 const header=pageHead(y+' 年期末试题',review?'交卷后核对 · '+(pending?'还有 '+pending+' 道题待自评':'已完成本轮评分'):'整卷练习 · 答案自动暂存到本机',`<span class="timerface">${I('Timer',17)}<span id="paperClock">${timeText(elapsed(p))}</span></span>${!review?B('pause',p.paused?'继续':'暂停','btn',y):B('resetPaper','重新开卷','btn',y)}`)
 if(p.paused&&!review)return header+empty('PauseCircle','计时已暂停','返回后可从第 '+(p.index+1)+' 题继续。',B('pause','继续作答','btn primary',y))
 let todo=arr.findIndex((x,i)=>!hasPts(as[x.id])&&i!==p.index)
 return header+`${review?`<div class="card paperresult"><div class="spread"><h2>${pending?'已评得分':'本次得分'}　${earned} / ${total}</h2>${todo!==-1?B('paperTo','定位待评题','btn small primary',y+'~'+todo):A('progress','学习记录','textlink')}</div>
 <div class="inline">${CH.slice(1).map(c=>{let list=arr.filter(u=>u.chapter===c.id);return `<span class="pill ch${c.id}">${chName(c.id)}　${list.reduce((n,t)=>n+(as[t.id]?.pts||0),0)} / ${sumPts(list)}</span>`}).join('')}</div><small>每题按主要章节计一次。${pnames[y]}</small></div>`:''}
 <div class="twocol paperbody"><article class="card reader examdetail">
 <div class="spread"><b>${q.section} ${Number(q.no)?'· 第 '+q.no+' 题':''}</b><span class="pill">${q.points} 分</span></div><div class="stem">${M(q.stem)}</div>
 ${draftArea(q,r,review,true)}${review?solutionBlock(q,r,true):''}
 <div class="actions papernext">${p.index?B('paperTo','上一题','btn',y+'~'+(p.index-1)):''}${p.index<arr.length-1?B('paperTo','下一题','btn primary',y+'~'+(p.index+1)):!review?B('handin','交卷','btn primary',y):A('exam','返回题库','btn') }${review&&todo!==-1?B('paperTo','下一道待评题','btn',y+'~'+todo):''}</div></article>
 <aside class="rightcol"><div class="card rail paperrail"><h3>答题卡</h3><div id="paperInfo">${paperHeadInfo(y)}</div><div id="paperNav">${paperNav(y)}</div>${review?'<small>绿色为满分，红色为需复习，橙色为待自评。</small>':B('handin','交卷核对','btn',y)}</div></aside></div>`
}
function handIn(y){
 let {arr,answered,total}=examStats(y)
 mod('确认交卷？',P('已答 '+answered+' / '+arr.length+' 题。交卷后不能继续改本轮答案。未答题先计 0 分，纸上作答的主观题可在解析下补记得分。全卷按 '+total+' 分计。')+`<div class="actions">${B('handInSure','交卷并核对','btn primary',y)}${B('close','返回试卷','btn')}</div>`)
}
function submitPaper(y){
 let {p,arr,as}=examStats(y);if(p.submitted)return;
 p.elapsed=elapsed(p);p.submitted=Date.now();
 for(let q of arr){let r=as[q.id]??={};if(automatic(q))pushGrade(q,r,judgeAuto(q,r));else if(!hasDraft(q,r))pushGrade(q,r,0)}
 p.index=0;logPaper(y);save();render()
}
function logPaper(y){
 let {p,pending,earned,total}=examStats(y);if(!p.submitted||pending)return;
 let it=S.history.find(x=>x.uid===p.uid);if(it){it.pts=earned}else{historyAdd(y+' 年整卷',earned,total,'paper');S.history[0].uid=p.uid}
 save()
}
function assignment(a,v,b){
 let [ctx,id,val]=v.split('~'),q=eBy(id)
 switch(a){
 case 'exPick':{
   let r=getRecFor(q,ctx==='p');r.choice=val==='true';save();$('#draft'+id).outerHTML=draftArea(q,r,false,ctx==='p');if(ctx==='p')updatePaperSide(q.year);break
 }
 case 'hint':$('#hint'+v).hidden=!$('#hint'+v).hidden;break;
 case 'reveal':reveal(v);break;
 case 'seeAnswer':reveal(v,true);break;
 case 'retryEx':S.sessions.single[v]={};save();render();break;
 case 'full':scoreWritten(v,q.points);break;
 case 'zero':scoreWritten(v,0);break;
 case 'clearEx':if(args[0])goto('exam');else render();break;
 case 'newPaper':createPaper(v);break;
 case 'resetPaper':mod('重新开始这套试卷？',P('本轮的草稿和逐题评分会被新试卷替换。已经完成的总分记录、错题、笔记和收藏会保留。')+`<div class="actions">${B('newPaper','重新开始','btn primary',v)}${B('close','取消','btn')}</div>`);break;
 case 'pause':{let p=paperState(v);p.elapsed=elapsed(p);p.start=Date.now();p.paused=!p.paused;save();render();break}
 case 'paperTo':paperState(ctx).index=+id;save();render();break;
 case 'handin':handIn(v);break;
 case 'handInSure':submitPaper(v);break;
 }
}
function updatePaperSide(y){if($('#paperInfo')){$('#paperInfo').innerHTML=paperHeadInfo(y);$('#paperNav').innerHTML=paperNav(y)}}
function exInput(b){
 if(['exCh','exYear','exType','exState'].includes(b.id))filterEx()
 let d=b.dataset,k=d.extext||d.onpaper||d.rubric||d.exfield;
 if(!k)return;let [ctx,id,i]=k.split('~'),q=eBy(id),r=getRecFor(q,ctx==='p')
 if(d.extext)r.text=b.value;if(d.onpaper)r.paper=b.checked
 if(d.exfield){(r.fields??=[])[i]=b.value}
 if(d.rubric){(r.checks??=[])[i]=b.checked;$('#score'+id).value=Math.round(2*q.points*r.checks.filter(Boolean).length/q.rubric.length)/2}
 save();if(ctx==='p')updatePaperSide(q.year)
}

const topicRows=[
 ['空间与封闭性','102 103','先把集合写成对元素的限制，再把两个元素的任意线性组合代进去。遇到矩阵幂，试着把最高次幂写回已有的几项。','举反例时，先证明两个对象分别在集合内，再说明它们的和为什么出界。'],
 ['基、维数与求交','104 106 107 108','把“可以拼出”翻译成有解，把“唯一表示”翻译成齐次方程只有零解。两个解空间取交时，把约束上下拼在一起。','基向量个数不能超过环境维数。和空间的维数要减去重复计算的交空间维数。'],
 ['内积、正交补与直和','109 111 112 113','先确定数域和内积。求正交补要让未知向量与每个生成向量都正交。一般投影用值域与核描述。','用维数和检查是否漏解。对正交投影还要核对自伴性，仅有幂等性不够。'],
 ['线性、核与像','203 204','从任意线性组合出发检验映射。复合映射先写出先后次序，再问输出落在哪个空间、什么输入会变成零。','写出定义域的维数，验算秩与零度之和。包含关系要分别检查两个方向。'],
 ['表示矩阵与换基','205 206','先按次序摆好新基在旧基下的列，再写每个基向量的像。若只换同一空间的基，解 $PB=AP$ 就能得到新矩阵。','把新矩阵逐列乘回去。迹、行列式、秩中任何一项变化，都说明计算有问题。'],
 ['特征值与正交变换','208 209 211','秩一矩阵先看迹和核。遇到“同谱就相似”可试单位阵与同根的二阶 Jordan 块。讨论保长时先辨认基是否标准正交。','特征值求和按代数重数计，复数内积记得共轭。一般基下要把度量矩阵带进保内积条件。'],
 ['满秩、QR 与 Schur','302 303 306 308','先判秩，再确认题目要求的是独立列、标准正交列还是上三角相似形。分解中出现零残差，先检查列是否相关。','把因子乘回去，并分别检查秩与正交性。要求正对角的薄 QR 需要列满秩。'],
 ['正规性与谱分解','312 313 314','检查是否与共轭转置可交换。若能对角化，先找各特征方向的投影，再把特征值当作权重。','谱阵相加得单位阵，不同谱阵的乘积为零。将权重换回原特征值后应还原原矩阵。'],
 ['因子、最小多项式与 Jordan 块','310 317 318','已知初等因子就直接读块，已知秩则先转成核维数。相邻核维数的差给出至少有这么长的链数。','各块阶数相加为总阶数，同根最大块长度等于最小多项式中的对应指数。'],
 ['范数与谱半径','401 404','先分辨待求量是向量长度、矩阵诱导范数，还是特征值模的最大值。算乘积范数先做乘法。','矩阵 1 范数取绝对列和的最大值，无穷范数取绝对行和的最大值。谱半径不超过任何次乘矩阵范数。'],
 ['盖尔圆盘与根的分布','408','圈出对角元，按行算其余元素绝对值之和。比较圆心距与半径和，必要时尝试对角相似缩放。','孤立圆盘按代数重数只含一个根。实矩阵的非实根成共轭对，可据此判断根是否为实数。'],
 ['矩阵幂与级数收敛','410 412 413','先区分幂趋零、幂存在极限和级数收敛。把谱半径与收敛半径比较，在边界逐块检查通项与导数。','几何级数相乘后应只剩首尾项。有限个部分和看似稳定，仍要证明余项趋零。'],
 ['矩阵函数与指数','414 415 416 418','先找低次幂递推，再看能否用谱阵。若有高阶 Jordan 块，超对角从一阶导数开始，还要除以阶乘。','用 $F(0)=I$ 与 $F^\\prime(t)=AF(t)$ 双重检查矩阵指数。零特征值对应指数权重为 1。']
].map(([name,ids,how,check],k)=>{
 const parts=ids.split(' '),qs=EX.filter(q=>parts.includes(q.links[0]))
 return {name,k,parts,qs,how,check,ch:+ids[0]}
});
const topicFor=q=>topicRows.find(r=>r.qs.includes(q))
function topicPage(){
 const qOrder=[2023,2024,2025];
 let n=Number(args[1]),sel=topicRows[n]||topicRows[4],yr=YEARS.includes(+args[2])?+args[2]:0
 let chosen=sel.qs.filter(q=>!yr||q.year===yr);if(!chosen.length){chosen=sel.qs;yr=0}
 currentExamIds=chosen.map(q=>q.id)
 return pageHead('三年考点分布','选一行看解题思路，选一个年份的格子练那一年的题。每题按主要考点归入一组。',A('exam',I('ScrollText',17)+'历年真题','btn'))+
 `<div class="topicpage"><section class="card heatcard" id="heatstart"><div class="heatr head"><b>考点</b>${qOrder.map(y=>`<b>${y}</b>`).join('')}<b>合计</b></div>${CH.slice(1).map(c=>{
 let arr=examsOf(c.id)
 return `<div class="heatch ch${c.id}"><span>${chName(c.id)} · ${c.name}</span><small>${arr.length} 题</small></div>${topicRows.filter(r=>r.ch===c.id).map(r=>{
 let {name,qs,k}=r,p='exam/topics/'+k;
 return `<div class="heatr ch${c.id} ${sel===r?'selected':''}">${A(p,name,'hname')}
 ${qOrder.map(y=>{let slice=qs.filter(q=>q.year===y),pts=sumPts(slice);return slice.length?A(p+'/'+y,`<b>${slice.length} 题</b><small>${pts} 分</small>`,'hcell '+(r===sel&&yr===y?'chosen':''),'style="--temp:'+Math.min(30,7+pts)+'%" aria-label="'+esc(name)+'，'+y+' 年 '+slice.length+' 题 '+pts+' 分"'):'<span class="hzero">—</span>'}).join('')}
 ${A(p,`<b>${qs.length} 题</b><small>${sumPts(qs)} 分</small>`,'hcell hsum '+(r===sel&&!yr?'chosen':''))}
 </div>`}).join('')}`}).join('')}
 <div class="heatr hfoot"><b>三份试卷</b>${qOrder.map(y=>paperqs(y)).concat([EX]).map(qs=>`<span><b>${qs.length} 题</b><small>${sumPts(qs)} 分</small></span>`).join('')}</div>
 <small class="hdnote">格子颜色越深，该组在这份真题中的分值越高。短横线表示材料中没有以该考点为主的题。分值取自现有题面，不用于预测下一次考试。</small></section>
 <aside id="focusTopic" class="ch${sel.ch}"><article class="card topicguide"><div class="spread"><span class="pill">${chName(sel.ch)} · ${yr?yr+' 年':'三年合计'}</span>${yr?A('exam/topics/'+sel.k,'本组三年','textlink'):'<small>'+chosen.length+' 题 · '+sumPts(chosen)+' 分</small>'}</div>
 <h2>${sel.name}</h2><div class="spread"><span class="caption">最近一次满分 ${chosen.filter(q=>rec(q.id)?.ok).length} / ${chosen.length} 题</span>${bar(chosen.filter(q=>rec(q.id)?.ok).length,chosen.length)}</div>
 <h3>拿到题先做什么？</h3>${P(sel.how)}<h3>算完怎样检查？</h3>${P(sel.check)}
 <div class="trail">${distinct(chosen.map(q=>q.links[0])).map(id=>lessonTag(ls(id))).join('')}</div>
 <div class="spread"><h3>对应真题</h3>${A('examq/'+(chosen.find(q=>!rec(q.id)?.ok)||chosen[0]).id,I('FilePenLine',15)+'开始练习','textlink')}</div>${examList(chosen)}
 <div class="backheat">${B('scroll',I('ChartNoAxesColumn',15)+'回到分布表','textlink','heatstart')}</div></article></aside></div>`
}

const drills2=[
 ['coord','求新基下的坐标','107','把同一向量从标准坐标转到一组斜基。'],
 ['foot','投影点与误差','113','求直线上的最近点，再检查残差。'],
 ['weight','加权内积','109','同一对向量，换一把尺子再算正交性。'],
 ['kern','核与像的维数','204','通过消元构造一个核向量。'],
 ['poly','多项式上的映射','205','把平移和微分写成矩阵的列。'],
 ['swap','相似换基','206','算出新矩阵的全部四个元素。'],
 ['ortho','正对角 QR','306','亲手算出上三角因子与第二个单位向量。'],
 ['rank1','秩一矩阵的幂','313','从唯一的非零特征值算高次幂。'],
 ['blocks','从核维数反推块','318','由核维数的变化找出每种 Jordan 块。'],
 ['length','范数与谱半径','404','一张矩阵，四个容易混淆的量。'],
 ['disk','对角缩放与圆盘','409','调整坐标，重新计算盖尔圆盘。'],
 ['evolve','三阶块的指数','416','去掉指数因子后，求剩余的上三角部分。']
].map(([id,title,lid,desc])=>({id,title,lid,desc,ch:+lid[0]}));
const trainSign=a=>a>0?'+'+a:a<0?String(a):'',trainCoeff=a=>a===1?'':a===-1?'-':String(a)
function fracT(x,y){
 if(x===0)return '0'
 let a=Math.abs(x),b=Math.abs(y);while(b)[a,b]=[b,a%b]
 let z=Math.abs(y/a);return (x*y<0?'-':'')+(z===1?String(Math.abs(x/a)):R`\frac{${Math.abs(x/a)}}{${z}}`)
}
function puzzle(id,seed){
 let take=arr=>{let i=seed%arr.length;seed=Math.floor(seed/arr.length);return arr[i]},nz=()=>take([-3,-2,-1,1,2,3]),low=()=>take([-2,-1,1,2]),f=fracT,g=trainSign,h=trainCoeff;
 let pack=(prompt,labels,answers,hint,steps,mis,params)=>({prompt,labels,answers,hint,steps,mis,params});
 if(id==='coord'){
  let a=low(),b=low(),x=nz(),y=nz(),v=x-a*y,u=y-b*v,P=two(1+a*b,a,b,1)
  return pack(R`已知有序基 $B=(b_1,b_2)$，把基向量按列写成 $P=${P}$。向量 $x=${vecTex([x,y])}$ 给出的是标准坐标。求 $[x]_B=(c_1,c_2)^T$。`,['c_1','c_2'],[v,u],R`解 $Pc=x$。用第一行减去第二行的 $${a}$ 倍。`,[
  R`$\det P=(1+ab)-ab=1$，这里 $a=${a},b=${b}$ 是右上和左下元素。两列的确构成基。`,
  R`消去第二个未知数得 $c_1=${x}-(${a})\cdot(${y})=${v}$。再代回第二行，$c_2=${y}-(${b})\cdot(${v})=${u}$。`,
  R`代回矩阵乘积 $P${vecTex([v,u])}=${vecTex([x,y])}$，恢复了给定向量。`],['标准坐标等于基矩阵乘新坐标。先确认乘法方向。','回代时用第二行，留意负系数。'],[a,b,x,y])
 }
 if(id==='foot'){
  let a=nz(),b=take([1,2,3]),x=nz(),y=nz(),s=a*x+b*y,t=a*a+b*b,c=x*x+y*y,err=c*t-s*s;
  return pack(R`在标准欧氏内积下，把 $x=${vecTex([x,y])}$ 正交投影到由 $u=${vecTex([a,b])}$ 张成的直线上。求投影 $p=(p_1,p_2)^T$ 和误差的平方。`,['p_1','p_2',R`\|x-p\|_2^2`],[a*s/t,b*s/t,err/t],R`令 $p=cu$，用 $u^T(x-cu)=0$ 定出 $c$。`,[
  R`内积为 $u^Tx=${s}$，长度平方为 $u^Tu=${t}$，投影系数是 $c=${f(s,t)}$。`,
  R`系数乘回方向向量，$p=(${f(a*s,t)},${f(b*s,t)})^T$。`,
  R`残差与投影正交。由勾股关系，$\|x-p\|_2^2=${c}-\frac{${s*s}}{${t}}=${f(err,t)}$。`],['投影系数还要乘方向向量的第一分量。','两个投影分量必须来自同一个倍数。','这里求的是距离平方，无需开根号。'],[a,b,x,y])
 }
 if(id==='weight'){
  let a=nz(),b=low(),c=nz(),d=low(),m=take([1,2,3]),n=take([2,3,4]),p=m*a*c+n*b*d,U=m*a*a+n*b*b,V=m*c*c+n*d*d;
  return pack(R`取 $(x,y)_G=y^TGx$，$G=\operatorname{diag}(${m},${n})$。给定 $u=(${a},${b})^T,\ v=(${c},${d})^T$，求下列三个量。`,['(u,v)_G',R`\|u\|_G^2`,R`\|u-v\|_G^2`],[p,U,U+V-2*p],R`先算 $Gu$ 和 $Gv$，或把每个坐标对的乘积乘上对应权重。`,[
  R`对角权重都为正，所以这是一个内积。$Gu=(${m*a},${n*b})^T$，故 $v^TGu=${p}$，两者${p===0?'正交':p>0?'夹锐角或同向':'夹钝角或反向'}。`,
  R`分别让每个向量与自身做内积，得到 $u^TGu=${U}$ 和 $v^TGv=${V}$。`,
  R`展开差向量的长度平方，得到 $${U}+${V}-2(${p})=${U+V-2*p}$。也可以直接代入 $u-v=(${a-c},${b-d})^T$。`],['按坐标加权后再求和。','先平方每个分量，再乘对应权重。','先作差再算长度，或检查展开式中的交叉项。'],[a,b,c,d,m,n])
 }
 if(id==='kern'){
  let a=low(),b=nz(),c=nz(),d=low(),x=a*c-b,y=-c,M=matrixTex([[1,a,b],[d,1+a*d,c+b*d]])
  return pack(R`线性映射 $T:\mathbb R^3\to\mathbb R^2$ 的标准矩阵是 $A=${M}$。求核与像的维数，并用 $z=(z_1,z_2,1)^T$ 给出核的一组基。`,[R`\dim N(T)`,R`\dim R(T)`,'z_1','z_2'],[1,2,x,y],R`第二行减去第一行的 $${d}$ 倍，再令第三个未知数为 1。`,[
  R`行变换将矩阵化为 $${matrixTex([[1,a,b],[0,1,c]])}$，主元列为第 1、2 列。`,
  R`像空间维数是 2，核维数为 $3-2=1$。自由变量取 1，第二行给出 $z_2=${y}$。`,
  R`第一行给出 $z_1=-(${a})(${y})-(${b})=${x}$。可直接验算 $A(${x},${y},1)^T=0$。`],['用定义域维数减去主元个数。','像空间的维数是主元个数。','把已求出的第二个分量代回首行。','最后一个分量已经取为 1。'],[a,b,c,d])
 }
 if(id==='poly'){
  let a=nz(),b=nz(),d=a+b;
  return pack(R`在次数不超过 2 的实多项式空间中，$T(p)(t)=p(t${g(a)})${b>0?'+':''}${h(b)}p'(t)$。在基 $(1,t,t^2)$ 下记表示矩阵为 $A$，求三个上三角元素和迹。`,['a_{12}','a_{13}','a_{23}',R`\operatorname{tr}A`],[d,a*a,2*d,3],R`把 1、$t$ 和 $t^2$ 依次送进 $T$。当 $p(t)=t^2$ 时，导数项等于 $${h(2*b)}t$。`,[
  R`常数的导数为零，$T(1)=1$。一次多项式的像为 $T(t)=t${g(a)}${g(b)}=t${g(d)}$。`,
  R`展开 $T(t^2)=(t${g(a)})^2${2*b>0?'+':''}${h(2*b)}t$。常数项为 $${a*a}$，一次项系数为 $${2*d}$。`,
  R`将三列依次排好得到 $A=${matrixTex([[1,d,a*a],[0,1,2*d],[0,0,1]])}$。对角元均为 1，迹为 3。`],['一次多项式的导数是 1。','二次项平移后有常数项。','平移展开和导数都会贡献一次项。','把对角线上三个数字相加。'],[a,b])
 }
 if(id==='swap'){
  let a=nz(),b=low(),c=low(),d=nz(),k=low(),u=a-k*c,v=a*k+b-k*(k*c+d),w=k*c+d
  return pack(R`已知线性变换在旧基 $E$ 下的矩阵 $A=${two(a,b,c,d)}$。新基为 $EP$，其中 $P=${two(1,k,0,1)}$。求新矩阵 $B$ 的四个元素。`,['b_{11}','b_{12}','b_{21}','b_{22}'],[u,v,c,w],R`先算 $AP$，再列 $PB=AP$。也可直接左乘 $P^{-1}$。`,[
  R`输入先换成旧坐标，所以先右乘 $P$。$AP=${two(a,a*k+b,c,c*k+d)}$。`,
  R`输出换回新坐标时，$P^{-1}=${two(1,-k,0,1)}$。左乘后 $B=${two(u,v,c,w)}$。`,
  R`新旧矩阵的迹都为 $${a+d}$，行列式都为 $${a*d-b*c}$。再将 $PB$ 与 $AP$ 逐项核对。`],['左乘逆阵相当于第一行减去第二行的相应倍数。','先写好 AP 的第二列，再左乘逆矩阵。','P 的第一列是第一标准基向量。','左乘这个逆阵不改变第二行。'],[a,b,c,d,k])
 }
if(id==='ortho'){
  let [a,b]=take([[3,4],[4,-3],[-3,4],[4,3],[3,-4],[-4,-3]]),k=take([1,2,3]),m=nz(),n=nz(),sg=Math.sign(n),x=m*a-n*b,y=m*b+n*a
  return pack(R`令 $A=${two(k*a,x,k*b,y)}$。求 $A=QR$，要求 $Q$ 正交且 $R$ 上三角、对角元为正。请给出 $R$ 的非固定元素和 $Q$ 的第二列。`,['r_{11}','r_{12}','r_{22}','q_{12}','q_{22}'],[k*5,m*5,Math.abs(n)*5,-sg*b/5,sg*a/5],R`先取 $q_1=a_1/\|a_1\|_2$，再求 $r_{12}=q_1^Ta_2$。余量的方向会决定第二列的符号。`,[
  R`第一列长度 $r_{11}=${5*k}$，故 $q_1=(${f(a,5)},${f(b,5)})^T$。`,
  R`内积 $q_1^Ta_2=${m*5}$。沿第一列的部分为 $(${a*m},${b*m})^T$，扣除后余量为 $(${-b*n},${a*n})^T$。`,
  R`余量长度为 $${5*Math.abs(n)}$。单位化得到 $q_2=(${f(-sg*b,5)},${f(sg*a,5)})^T$。最终 $R=${two(5*k,m*5,0,5*Math.abs(n))}$。检查 $q_1^Tq_2=0$。`],['首列长度为正。','这里取的是与单位向量的内积。','取残差长度，切勿保留负号。','第二列要与残差同向。','第二列要与第一列正交且与残差同向。'],[a,b,k,m,n])
 }
 if(id==='rank1'){
  let a=low(),b=take([1,2,3]),n=take([3,4,5,6]),t=a*a+b*b,scale=t**(n-1),M=two(a*a,a*b,a*b,b*b)
  return pack(R`令 $u=(${a},${b})^T$，$A=uu^T$。记非零特征值为 $\lambda$，$P$ 为对应的正交谱阵。已知 $A^{${n}}=cA$，求下列各量。`,[R`\lambda`,'p_{11}','p_{12}','c'],[t,a*a/t,a*b/t,scale],R`先算 $Au=(u^Tu)u$。如果 $v\perp u$，那么 $Av=0$。`,[
  R`$A=${M}$，且 $u^Tu=${t}$。两个特征值分别为 $${t}$ 与 0。`,
  R`谱阵 $P=uu^T/(u^Tu)=A/${t}$。由此 $p_{11}=${f(a*a,t)},\ p_{12}=${f(a*b,t)}$。`,
  R`利用 $P^2=P$ 得 $A^{${n}}=${t}^{${n}}P=${t}^{${n-1}}A$，所以 $c=${scale}$。`],['特征值等于向量长度的平方。','谱阵还要除以非零特征值。','先核对两个分量的符号。','写成原矩阵的倍数后，指数要减少 1。'],[a,b,n])
 }
 if(id==='blocks'){
  let [p,q,r]=take([[0,1,1],[1,2,0],[2,1,1],[1,0,2],[0,0,2],[3,0,1],[1,1,1],[0,3,0],[2,2,0],[2,0,1],[1,2,1],[0,2,1],[3,1,0],[0,0,1],[4,0,0]]),a=nz(),n=p+2*q+3*r,b=p+q+r,c=b+q+r,l=r?3:q?2:1
  return pack(R`一个 $${n}$ 阶矩阵 $A$ 只有特征值 $${a}$。记 $N=A${g(-a)}I$，有 $\dim\ker N=${b}$，$\dim\ker N^2=${c}$，$\dim\ker N^3=${n}$。设 $n_j$ 为恰好 $j$ 阶的块数，$m_A$ 为最小多项式。`,['n_1','n_2','n_3',R`\deg m_A`],[p,q,r,l],R`核维数先作一次差，得到至少 $j$ 阶的块数。再作差，得到恰好 $j$ 阶的块数。`,[
  R`第三次幂的核已是全空间，故不存在四阶及以上的块。将维数列补成 $0,${b},${c},${n},${n}$。`,
  R`一阶差分得到 $${b},${c-b},${n-c},0$。依次相减得到各阶块数 $${p},${q},${r}$，总阶数 $${p}+2\cdot${q}+3\cdot${r}=${n}$。`,
  R`最大块的阶数是 $${l}$，故 $m_A(z)=(z${g(-a)})^{${l}}$。`],['一阶块数等于全部块数减去至少二阶的块数。','至少二阶的块还包括三阶块。','第三次增加的核维数来自三阶块。','最小多项式只看每个根的最大块。'],[p,q,r,a])
 }
if(id==='length'){
  let a=nz(),b=nz(),d=take([-4,-2,-1,1,2,4]),x=Math.abs(a),y=Math.abs(b),z=Math.abs(d),f2=x*x+y*y+z*z
  return pack(R`已知 $A=${two(a,b,0,d)}$。分别求两个诱导范数、Frobenius 范数的平方和谱半径。`,[R`\|A\|_1`,R`\|A\|_\infty`,R`\|A\|_F^2`,R`\rho(A)`],[Math.max(x,y+z),Math.max(x+y,z),f2,Math.max(x,z)],R`列和与行和都要先取绝对值。上三角矩阵的特征值可以直接读出。`,[
  R`两列的绝对值和分别为 $${x},${y+z}$，取大得 $\|A\|_1=${Math.max(x,y+z)}$。`,
  R`两行的绝对值和分别为 $${x+y},${z}$，取大得 $\|A\|_\infty=${Math.max(x+y,z)}$。元素的模平方加起来是 $${f2}$。`,
  R`三角阵的特征值为 $${a}$ 和 $${d}$，故 $\rho(A)=${Math.max(x,z)}$。它不超过上面两个诱导范数。`],['1 范数看列。','无穷范数看行。','所求的是平方，不能再开根号。','取对角元的最大绝对值。'],[a,b,d])
 }
 if(id==='disk'){
  let a=nz(),b=nz(),c=nz(),d=low(),s=take([2,3,4]),v=s*Math.abs(a),w=Math.abs(b),u=Math.abs(c),z=s*Math.abs(d),M=matrixTex([[2,a,b],[c,5,0],[0,d,9]])
  return pack(R`已知 $A=${M}$，$D=\operatorname{diag}(1,${s},1)$。写出 $D^{-1}AD$ 三个行圆盘的半径，再求第二个圆盘与实轴交点中较小的一个。`,['R_1','R_2','R_3','5-R_2'],[v+w,u/s,z,5-u/s],R`$b_{ij}=a_{ij}d_j/d_i$。圆心是对角元，半径排除对角元。`,[
  R`$D^{-1}AD=${matrixTex([[2,a*s,b],[f(c,s),5,0],[0,d*s,9]])}$。第二列非对角元乘 $${s}$，第二行非对角元除以 $${s}$。`,
  R`其余元素不变，故 $R_1=${v}+${w}=${v+w}$，$R_2=${f(u,s)}$，$R_3=${z}$。`,
  R`第二个圆盘在实轴上最靠左的位置是 $5-R_2=${f(5*s-u,s)}$。相似缩放改变盘的大小，但特征值不变。`],['第一行只把第二列的元素放大。','检查缩放比有没有倒置。','对非对角元素取绝对值。','左端点等于圆心减半径。'],[a,b,c,d,s])
 }
 if(id==='evolve'){
  let a=nz(),b=low(),c=low(),t=take([-2,-1,1,2,3]),j=b*t,k=c*t,A=matrixTex([[a,b,0],[0,a,c],[0,0,a]])
  return pack(R`给定 $A=${A}$。在 $t=${t}$ 时，求 $B=e^{${h(-a)}t}e^{tA}$ 的三个严格上三角元素及行列式。`,['b_{12}','b_{23}','b_{13}',R`\det B`],[j,k,j*k/2,1],R`写成 $A=${h(a)}I+N$。因为 $N^3=0$，去掉标量指数后只剩三项。`,[
  R`$N=A${g(-a)}I$ 是严格上三角阵。$N^2$ 仅第 1 行第 3 列非零，该元素为 $${b*c}$。`,
  R`$B=e^{tN}=I+tN+\frac{t^2}{2}N^2$，所以第 1 行第 2 列为 $${j}$，第 2 行第 3 列为 $${k}$。`,
  R`右上角还要除以 $2!$，得到 $B=${matrixTex([[1,j,f(j*k,2)],[0,1,k],[0,0,1]])}$。对角线上全是 1，故行列式为 1。`],['第一条超对角线只需乘时间。','核对时间与原元素的正负号。','两条相邻边的乘积要乘时间的平方并除以 2。','标量指数已经抵消。'],[a,b,c,t])
 }
}

const currentVariant=id=>S.variants[id],trainList=c=>drills2.filter(d=>!c||d.ch===Number(c));
function variantCheck(s,q){
 return q.answers.map((x,i)=>Math.abs(numericRoot(s.fields[i])-x)<=.0001000001)
}
function puzzleState(s){
 if(!s)return ['还没练习','']
 if(s.outcome==='independent')return ['独立通过','good']
 if(s.outcome==='guided')return ['辅助完成','warn']
 if(s.outcome==='wrong')return ['再试一次','warn']
 if(s.outcome==='seen')return ['看过解析','warn']
 return ['正在练习','']
}
const vCount=(c=0)=>trainList(c).filter(v=>currentVariant(v.id)?.outcome==='independent').length
function startVariant(id){
 let old=currentVariant(id),last=old?puzzle(id,old.seed).prompt:'',seed=Math.floor(Math.random()*10000000)
 while(puzzle(id,seed).prompt===last)seed++;
 S.variants[id]={seed,fields:[],shown:false,hint:false,tries:0,checked:false,submitted:old?.submitted||0,firstOK:old?.firstOK||0,outcome:old?.outcome||''}
 save()
}
function trainHead(){
 let tested=Object.values(S.variants).reduce((n,s)=>n+s.submitted,0),passed=vCount()
 return `<section class="card trainlink"><div><h2>${I('Dices',23)} 变式计算</h2><p>四章各 3 类，自动换数出题。分步填写，逐项核对，练习遇到新数据也能独立计算。</p>
 <small>最近独立通过 ${passed} / 12 类　已提交 ${tested} 题</small></div>${A('train',I('Play',17)+'进入练习','btn primary')}</section>`
}
function trainPage(id){
 let v=lookup(drills2,id)
 if(!v){
 let groups=CH.slice(1);
 return pageHead('变式计算','12 类题目，共 13,398 种数据组合。每类保留当前题目的草稿，随时可以回来接着算。',A('quiz','自测中心','btn'))+
 `<div class="callout">${I('Target',20)}<div><b>最近独立通过 ${vCount()} / 12 类</b> <span>新题第一次提交就全部正确，并且事先没有展开提示或解析，记为独立通过。其他情况可换题再试。每类按最近一次作答统计，与随堂题和真题分开记录。</span></div></div>`+
 groups.map(c=>`<section class="ch${c.id}">${section(chName(c.id)+' · '+c.name,`<small>独立通过 ${vCount(c.id)} / 3</small>`)}<div class="vargrid">${trainList(c.id).map(d=>{
 let s=currentVariant(d.id),[txt,cl]=puzzleState(s);
 return A('train/'+d.id,`<div class="spread"><span class="pill ${cl}">${txt}</span>${I('Dices',18)}</div><h3>${d.title}</h3><p>${d.desc}</p>${s?.submitted?`<small>已答 ${s.submitted} 题 · 独立通过 ${s.firstOK} 题</small>`:''}`,'card clickcard varcard')}).join('')}</div></section>`).join('')
 }
 if(!currentVariant(id))startVariant(id);
 let s=currentVariant(id),q=puzzle(id,s.seed),checks=variantCheck(s,q),hit=checks.filter(Boolean).length,ok=hit===checks.length,shown=s.shown||s.checked&&ok,checked=s.checked||s.shown,l=ls(v.lid),n=drills2.indexOf(v),after=drills2[(n+1)%drills2.length];
 return pageHead(v.title,'第 '+(n+1)+' 类，共 12 类 · '+chName(v.ch)+' · '+CH[v.ch].name,A('train',I('LayoutGrid',16)+'全部变式','btn'))+
 `<div class="twocol ch${v.ch}"><section class="card reader varpaper">
 <div class="spread"><span class="pill">${I('Dices',15)} 换数练习</span>${B('roll',I('Shuffle',16)+'换一道题','textlink',id)}</div>
 <div class="stem">${M(q.prompt)}</div>
 <form id="varform" data-variant="${id}"><div class="varfields">${q.labels.map((t,i)=>`<label class="varbox ${checked?(checks[i]?'vpass':'vmiss'):''}">${tex(t)}<input maxlength="40" data-vindex="${i}" aria-label="第 ${i+1} 项答案" value="${esc(s.fields[i])}" autocomplete="off" required ${shown?'readonly':''} placeholder="填写答案">${checked?I(checks[i]?'Check':'X',16):''}</label>`).join('')}</div>
 <small id="varhelp" aria-live="polite">可以输入整数、小数或分数。近似值允许绝对误差 0.0001。</small>
 ${!shown?`<div class="actions"><button type="submit" class="btn primary">${s.tries?'再次核对':'逐项核对'}</button>${B('puzzleHint',I('Lightbulb',16)+(s.hint?'收起提示':'给我提示'),'btn',id)}${B('puzzleSolve','查看解析','textlink',id)}</div>`:''}</form>
 ${s.hint&&!shown?`<div class="callout">${I('Lightbulb',18)}${P(q.hint)}</div>`:''}
 ${s.checked?`<div class="feedback ${ok?'good':'bad'}" id="varfeedback" role="status"><strong>${I(ok?'CircleCheckBig':'CircleHelp')} ${ok?s.outcome==='independent'?'首次独立通过':'已全部答对，再换一题试试':'答对 '+hit+' / '+checks.length+' 项'}</strong>${ok?'':checks.map((x,i)=>x?'':`<div>${tex(q.labels[i])}　${M(q.mis[i])}</div>`).join('')}</div>`:''}
 ${shown?`<div class="solutionarea"><h3>推导与验算</h3>${steps(q.steps)}
 <div class="actions">${B('roll',I('Shuffle',17)+'同类再练','btn primary',id)}${A('train/'+after.id,'下一类题','btn')}</div></div>`:''}
 </section><aside class="rightcol"><div class="card rail"><h3>本类练习</h3><p>已提交 ${s.submitted} 道，独立通过 ${s.firstOK} 道。</p>${bar(s.firstOK,s.submitted)}<small>每组数据只统计第一次提交，订正不会反复计数。</small></div>
 <div class="card rail"><h3>相关方法</h3>${lessonTag(l)}${l.lab!=='0'?A('lab/'+l.lab,I('FlaskConical',16)+'用实验看原理','textlink'):''}${examList(lRelated(l).slice(0,3))}</div></aside></div>`
}
function vInput(el){
 if(!el.dataset.vindex)return;
 let s=currentVariant(args[0]);s.fields[Number(el.dataset.vindex)]=el.value;
 if(s.checked){s.checked=false;$('#varfeedback')?.remove();for(let row of $$('.varbox')){row.classList.remove('vpass','vmiss');$('svg.ico',row)?.remove()}}
 save()
}
function vSubmit(id){
 let s=currentVariant(id),q=puzzle(id,s.seed),bad=q.answers.findIndex((x,i)=>!Number.isFinite(numericRoot(s.fields[i])));
 if(bad>=0){$('#varhelp').textContent='第 '+(bad+1)+' 项无法识别。请填数值，分数可写成 −2/3。';$('[data-vindex="'+bad+'"]').focus();return}
 if(s.shown)return;
 let passed=variantCheck(s,q).every(Boolean),ind=passed&&!s.tries&&!s.help
 if(!s.tries){s.submitted++;if(ind)s.firstOK++}
 s.tries++;s.checked=true;s.outcome=ind?'independent':passed?'guided':'wrong';s.shown=passed;save();render(true)
 $('#varfeedback')?.scrollIntoView({block:'nearest',behavior:'smooth'})
}
function vAction(a,id){
 if(!['roll','puzzleHint','puzzleSolve'].includes(a))return;
 if(a==='roll'){startVariant(id);render();return}
 let s=currentVariant(id);s.help=true;
 if(a==='puzzleHint')s.hint=!s.hint;
 else{s.shown=true;if(!s.tries)s.outcome='seen'}
 save();render(true);
 if(a==='puzzleSolve')$('.solutionarea')?.scrollIntoView({block:'start',behavior:'smooth'})
}


// 资料库
const bookShort=i=>i===5?'复习笔记':i===6?'真题与解析':chName(i)+'课件',offline=()=>!!$('#worker64'),dKey=r=>'d'+r.chapter+'-'+r.no;
function libraryPage(v){
 const drill=v?.startsWith('drills'),fix=v==='fix',n=+(v||'').slice(6)||0;
 let base=pageHead('资料库',v==='source'?'六份原件共 837 页。页码含封面与原有空白页，可按需查证。':'按符号、编号或习题检索，点击标题直达对应的课程讲解。',B('search',I('Search',17)+'搜索资料','btn'))+
 `<div class="tabs">${A('library','符号速查 · '+TERMS.length,'chip '+(!v||v==='term'?'active':''))}${A('library/index','课件编号 · '+DATA.entries.length,'chip '+(v?.startsWith('index')?'active':''))}${A('library/notes','笔记正文 · '+DATA.noteRefs.length,'chip '+(v?.startsWith('notes')?'active':''))}${A('library/drills','笔记习题 · '+DR.length,'chip '+(drill?'active':''))}${A('library/fix','核对与勘误','chip '+(fix?'active':''))}${A('library/source','资料与来源','chip '+(v==='source'?'active':''))}</div>`;
 if(!v||v==='term')return base+dictionaryPage(args[1])
 if(v?.startsWith('notes'))return noteIndex(base,v.length>5?+v.slice(5):null)
 if(v?.startsWith('index'))return numberIndex(base,+v.slice(5))
 if(drill)return base+`<div class="filters drfilters"><select id="drChapter" aria-label="习题章节"><option value="0">全部章节</option>${CH.slice(1,4).map(c=>`<option value="${c.id}" ${c.id===n?'selected':''}>${chName(c.id)}</option>`).join('')}</select><select id="drStatus" aria-label="习题状态"><option value="0">全部状态</option><option value="1">尚未完成</option><option value="2">已完成</option><option value="3">含核对说明</option></select><input id="drText" placeholder="按题号或关键词查找" aria-label="查找笔记习题" type="search"><small id="drtotal"></small></div>
 <div class="callout">${I('Info',17)}<span>保留笔记末尾三组原编号。部分条目是性质汇总或原页划去的题，均会注明。每题都能在这里读到题面、提示、推理与结论。完成标记由你自己勾选。第四章另见 ${A('quiz/4','章节自测','textlink')} 与 ${A('exam/ch4','对应真题','textlink')}。</span></div><div class="card grouped" id="drList"></div>`
 if(fix)return base+lectureCorrections()+section('真题口径与解析')+`<div class="card fixlist">${YEARS.map(y=>`<div><b>${y} 年 · ${sumPts(paperqs(y))} 分</b>${P(pnames[y])}</div>`).join('')}${EX.filter(q=>q.correction).map(q=>`<div>${A('examq/'+q.id,label(q)+' · '+q.topic,'textlink')}${P(q.correction)}<div class="inline">${docLink(6,q.page,'原题')}${docLink(6,q.solution,'原解析')}</div></div>`).join('')}</div>`+
 section('笔记习题的条件与更正')+`<div class="card fixlist">${DR.filter(r=>r.errata).map(r=>`<div><b>${chName(r.chapter)} · 习题 ${r.no}　${r.title}</b>${P(r.errata)}${docLink(5,r.page,'原文 '+r.page+' 页')}</div>`).join('')}</div>`
 return base+publicSources()+section('四章课件、复习笔记与真题')+`<div class="docgrid">${DOC.map(d=>`<article class="card docitem ch${d.id<=4?d.id:1}"><header><div class="docicon">${I(d.id<=4?'Presentation':d.id===5?'BookMarked':'ScrollText',25)}</div><span><small>${bookShort(d.id)} · ${d.pages} 页</small><h3>${d.name.replace('.pdf','')}</h3></span></header>
 <div class="actions">${docLink(d.id,S.bookpages[d.id]||1,S.bookpages[d.id]?'继续第 '+S.bookpages[d.id]+' 页':'阅读原文','btn small primary')}${B('dlPDF',I('Download',15)+'下载 PDF','btn small',d.id)}</div>
 <details class="doctoc"><summary>展开目录</summary><div>${d.toc.map(([p,t])=>B('openpdf',`<small>${p}</small><span>${t}</span>`,'docline',d.id+'-'+p)).join('')}</div></details></article>`).join('')}</div>
 ${publicExtras()}${section('阅读约定')}<div class="card fixlist"><div><b>页码与章节</b>${P('课程按四章课件顺序编排。复习笔记的第一部分预备知识单列，后面的章节编号随之平移。奇异值分解按笔记补入第三章。第一章课件前 7 页为课程介绍，第 8 页为章节目录，可在原文中查阅。')}</div><div><b>符号与方法</b>${P(R`默认讨论同一数域、有限维空间与列向量。复内积沿用课件第一变量线性的约定，标准形式为 $(x,y)=y^Hx$。$A^H$ 表示共轭转置，$N(A)$ 和 $R(A)$ 分别指核与像。若题面另有约定，以题面为准。`)}</div><div><b>练习来源</b>${P('各小节的概念讲解、演算示例与自测依材料重新编写。历年真题按可见题号整理，参考解析含独立推导与核验提示。若有疑问，可并排对照原资料。')}</div></div>`
}
function filterDr(){
 let c=+$('#drChapter').value,s=+$('#drStatus').value,k=$('#drText').value.trim();
 let arr=DR.filter(r=>(!c||r.chapter===c)&&(!s||(s===1?!S.drill[dKey(r)]:s===2?S.drill[dKey(r)]:r.errata))&&(!k||(k.match(/^\d+$/)?r.no===k:normStr([r.title,r.guide,r.errata,r.stem,...(r.steps||[]),r.answer].join("")).includes(normStr(k)))))
 $('#drtotal').textContent='共 '+arr.length+' 条';$('#drList').innerHTML=arr.length?arr.map(r=>drillRow(r)).join(''):empty('FilterX','暂无匹配习题','试试清除筛选条件，或只输入一个关键词。',B('clearDr','清空筛选','btn'))
}
let pdfJob=null, pdfCache={},workerURL='',resizePDF=0,activeFile=null,jobid=0;
async function bookBytes(i){
 let embedded=$('#book'+i);if(embedded)return bytes64(embedded.textContent)
 let r=await fetch(bookPath(i));if(!r.ok)throw Error('未能打开原文件');return new Uint8Array(await r.arrayBuffer())
}
function bytes64(s){let b=atob(s.trim()),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function download(data,name,type='application/json'){
 let url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),40000)
}
let readerTask;
async function loadReader(){
 if(window.pdfjsLib)return
 if(!readerTask)readerTask=new Promise((yes,no)=>{
  let script=document.createElement('script'),pkg=$('#reader64')
  script.src=pkg?URL.createObjectURL(new Blob([bytes64(pkg.textContent)],{type:'application/javascript'})) : 'assets/vendor/pdf.min.js'
  script.onload=script.onerror=()=>{if(pkg)URL.revokeObjectURL(script.src);script.remove()
   if(window.pdfjsLib)yes();else{readerTask=null;no(Error('原件阅读器载入失败。可重试或下载原件。'))}}
  document.head.append(script)
 })
 return readerTask
}
async function getPDF(i){
 await loadReader()
 if(!workerURL)workerURL=offline()?URL.createObjectURL(new Blob([bytes64($('#worker64').textContent)],{type:'application/javascript'})) : 'assets/vendor/pdf.worker.min.js';
 window.pdfjsLib.GlobalWorkerOptions.workerSrc=workerURL;
 if(!pdfCache[i]){
   let opt={data:await bookBytes(i),isEvalSupported:false,enableXfa:false,disableFontFace:false,useWorkerFetch:false,CMapReaderFactory:class{async fetch({name}){if(name!=="Adobe-GB1-UCS2")throw Error(name);return {cMapData:bytes64(DATA.cmap),compressionType:1}}},verbosity:0,stopAtErrors:false,enableHWA:false}
   pdfCache[i]=pdfjsLib.getDocument(opt).promise;
   pdfCache[i].catch(()=>delete pdfCache[i])
 }
 return pdfCache[i]
}
function openPdf(i,p){
 let d=DOC[i-1];if(!d)return;
 activeFile={i,p:clamp(p,1,d.pages),z:1};
 mod(d.name.replace('.pdf',''),`<div class="readcontrols">
 <select id="docSection" aria-label="选择原文小节">${d.toc.map(([num,t])=>`<option value="${num}">${num} · ${t}</option>`).join('')}</select>
 <div class="pagechange">${B('pgback','上一页','chip')}<form id="docJump"><label><input type="number" required min="1" max="${d.pages}" value="${p}" aria-label="原文页码" id="pagenum"> / ${d.pages}</label></form>${B('pgforward','下一页','chip')}</div>
 <div class="zoomrow">${iconBtn('smaller','ZoomOut','缩小')}${B('pagefit','适宽','textlink')}${iconBtn('bigger','ZoomIn','放大')}${iconBtn('dlPDF','Download','下载原文件',i)}</div></div>
 <div id="docpaper"><div class="loading">正在读取原文…</div></div>`,'readbox',bookShort(i)+' · PDF 原文')
 renderPDF()
}
async function renderPDF(){
 if(!activeFile||!$('#docpaper'))return
 let {i,p,z}=activeFile,d=DOC[i-1],box=$('#docpaper'),job=++jobid;
 if(pdfJob){try{pdfJob.cancel()}catch{}pdfJob=null}
 $('#docSection').value=d.toc.filter(r=>r[0]<=p).at(-1)?.[0]||1;$('#pagenum').value=p;
 $('[data-act=pgback]').disabled=p===1;$('[data-act=pgforward]').disabled=p===d.pages;$('[data-act=pagefit]').textContent= z===1?'适宽':Math.round(z*100)+'%'
 S.bookpages[i]=p;save();box.setAttribute('aria-busy','true')
 try{
  let pdf=await getPDF(i),page=await pdf.getPage(p);if(job!==jobid||!box.isConnected)return;
  let view=page.getViewport({scale:1}),w=Math.min(box.clientWidth-(innerWidth>675?36:13),1050)*z,px=clamp(Math.max(window.devicePixelRatio||1,1.6),1,2.35),scale=Math.min(3450,w*px)/view.width,port=page.getViewport({scale})
  let canvas=document.createElement('canvas');canvas.width=Math.round(port.width);canvas.height=Math.round(port.height);canvas.style.width=w+'px';canvas.setAttribute('aria-label',d.name+' 第 '+p+' 页');
  let ctx=canvas.getContext('2d',{alpha:false});pdfJob=page.render({canvasContext:ctx,viewport:port,annotationMode:0});await pdfJob.promise;
  if(job!==jobid||!box.isConnected)return;box.replaceChildren(canvas);box.scrollTo(0,0);box.removeAttribute('aria-busy');pdfJob=null;page.cleanup()
 }catch(e){if(job===jobid&&box.isConnected){console.error('PDF',e);box.innerHTML=empty('FileWarning','本页暂时无法显示','可以重试，或下载此资料后在本机 PDF 阅读器中打开第 '+p+' 页。',B('pagefit','重新载入','btn')+' '+B('dlPDF','下载原文','btn primary',i))}}
}
function setPage(page){if(!activeFile)return;activeFile.p=clamp(Math.round(page)||1,1,DOC[activeFile.i-1].pages);renderPDF()}
function zoom(z){activeFile.z=clamp(z,.6,3);renderPDF()}
$('#modal').addEventListener('close',()=>{if(!$('#modal').open){activeFile=null;jobid++;if(pdfJob){try{pdfJob.cancel()}catch{}pdfJob=null}$('#modal').innerHTML=''}})
window.addEventListener('resize',()=>{if(activeFile){clearTimeout(resizePDF);resizePDF=setTimeout(()=>renderPDF(),175)}})
document.addEventListener('keydown',e=>{
 if(activeFile&&$('#modal').open&&$('#docpaper')&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPage(activeFile.p+(e.key==='ArrowLeft'?-1:1))}
 }
})
const normStr=t=>String(t).toLowerCase().normalize('NFKC').replace(/[\s.\-—−–_\\$·^{}()（）,，·]+/g,'').replace(/[∥‖]/g,'||').replace(/若尔当|约当/g,'jordan').replace(/施密特|史密特/g,'schmidt').replace(/盖尔什戈林|盖尔|盖氏|格什戈林|gershgorin/g,'盖尔').replace(/厄米特|厄米|hermitian|赫尔米特/g,'hermite').replace(/舒尔/g,'schur').replace(/史密斯/g,'smith').replace(/诺伊曼/g,'neumann').replace(/奇异值分解/g,'svd').replace(/施瓦茨|施瓦兹/g,'schwarz').replace(/迹矩阵/g,'迹')
let searchPool=null;
function buildSearch(){
 let pool=[];
 const addEntry=(type,title,sub,to,extra='')=>pool.push({type,title,sub,to,base:normStr(title),keywords:normStr([title,sub,extra].join(' '))})
 STUDY.forEach(u=>addEntry('逐点精讲',u.title,ls(u.lid).sec+' · '+u.ref+' · '+(u.example?'例题动画':'知识点动画'),'film/'+u.id,window.MATRIX_FILMS[u.id][0]+' 动画 '+u.ref))
 LS.forEach(l=>addEntry('动画课',l.sec+' '+l.title,CH[l.ch].name+' · 分步动画与考点练习',classroom.path(l),'动画课堂 '+CH[l.ch].secs[l.sec.split('.')[1]-1]+' '+l.tags+' '+window.MATRIX_TALKS[l.id].map(s=>s.title).join(' ')))
 LS.forEach(l=>addEntry('小节',l.title,l.sec+' · '+CH[l.ch].name,'lesson/'+l.id,[l.tags,l.why,l.feel,l.entry.stem,l.entry.why,l.formula,...l.expl,l.ex,l.risk].join(' ')))
 STORY.forEach(s=>addEntry('串讲',s.title,chName(s.ch)+' · 两杯水的 30 个问题','case/mix/'+s.ch+'/'+s.id,[...s.body,s.stem,s.solution].join(' ')))
 TERMS.forEach(t=>addEntry('符号',t.sig+'　'+t.name,t.group+' · '+ls(t.lid).title,'library/term/'+t.id,t.explain+' '+symbolKey(t.sig)))
 LAB.forEach(l=>addEntry('实验',l.name,l.desc,'lab/'+l.id,CH[ls(l.lesson).ch].name))
 YEARS.flatMap(paperqs).forEach(q=>addEntry('真题',q.topic,label(q)+' · '+q.section,'examq/'+q.id,q.stem+q.hint+q.links.map(id=>ls(id).title).join(' ')))
 DR.forEach(r=>addEntry('习题',r.title,'笔记习题 '+r.chapter+' · 第 '+r.no+' 题，原文 '+r.page+' 页','drill:'+dKey(r),[r.stem,r.guide,...(r.steps||[]),r.answer].join(' ')))
 UNIT.forEach(u=>addEntry(u.example?'例题演算':'知识详解',u.ref+' · '+u.title,ls(u.lid).title,unitLink(u),[u.brief,u.ref.replace('例','例题'),...u.body,u.check,u.response,u.prompt].join(' ')))
 DATA.noteRefs.forEach(n=>addEntry('笔记正文',n.ref+' · '+n.title,'笔记 '+n.page+' 页 · '+ls(n.lid).title,noteLink(n),'笔记 '+n.ref))
 LS.filter(l=>l.focus).forEach(l=>addEntry('考点讲解',l.focus.title,l.title,'lesson/'+l.id+'/examway',[l.focus.stem,l.focus.tip,...l.focus.skills].join(' ')))
 DOC.forEach(d=>d.index.forEach((str,j)=>{let t=d.toc.filter(a=>a[0]<=j+1).at(-1);addEntry('原页',bookShort(d.id)+' · 第 '+(j+1)+' 页',t?.[1]||d.name,'pdf:'+d.id+'-'+(j+1),str)}))
 return pool
}
function openSearch(){
 if(activeFile){activeFile=null;jobid++}
 mod('搜索课程与原资料',`<div class="searchline">${I('Search',19)}<input id="searchField" aria-label="搜索课程" placeholder="输入概念、题型、年份或课件例号" autocomplete="off" type="search"></div>
 <div class="tagpanel">${['换基','正交补','QR','Jordan','谱分解','盖尔圆盘','矩阵指数','2025'].map(t=>B('fillSearch',t,'chip',t)).join('')}</div>
 <div id="searchOut"></div>`,'searchbox')
 $('#searchField').focus();displaySearch()
}
function displaySearch(){
 if(!searchPool)searchPool=buildSearch()
 const term=$('#searchField').value.trim(),k=normStr(term),words=term.split(/\s+/g).map(normStr).filter(Boolean);
 const pool=searchPool.filter(r=>words.every(w=>r.keywords.includes(w))).sort((a,b)=>Number(b.base.includes(k))-Number(a.base.includes(k)));
 if(!k){$('#searchOut').innerHTML=`<div class="searchwelcome">${I('Command',19)}<p>可检索 ${LS.length} 节中的 ${UNIT.length} 篇详解、${LAB.length} 个实验、${EX.length} 道真题、${DR.length} 条习题，以及原资料中可提取的文字。<br>用空格组合关键词，例如「2024 矩阵指数」。</p></div>`;return}
 let html=['动画课','小节','符号','知识详解','例题演算','考点讲解','串讲','真题','习题','实验','笔记正文','原页'].map(t=>{
 let arr=pool.filter(r=>r.type===t);
 if(!arr.length)return ''
 return `<section class="sresult"><h3>${t} <small>${arr.length}</small></h3>${(t==='原页'?arr.slice(0,180):arr).map(r=>{
 let item=`<b>${M(r.title)}</b><span>${esc(r.sub)}</span>`
 return r.to.includes(':')?B('sGo',item,'searchhit',r.to):A(r.to,item,'searchhit')
 }).join('')}${arr.length>180?'<small>原页命中较多，显示前 180 条。增加关键词可缩小范围。</small>':''}</section>`
 }).join('')
 $('#searchOut').innerHTML=html||empty('SearchX','没有找到这个词','可用短关键词试试，例如“谱阵”或“投影”。')
}
function reviewEntry(id,mode){
 const q=qBy(id),e=eBy(id),l=ls(id),d=DR.find(t=>dKey(t)===id),r=rec(id)
 if(d)return drillRow(d);if(unitBy(id))return savedUnit(unitBy(id));
 if(id==='case')return `<div class="bookrow">${A('case','一题串联四章','textlink')}${saveBtn(id)}</div>`;
 if(l)return `<div class="bookrow"><div><small>${chName(l.ch)} · ${l.sec}</small><h3>${A('lesson/'+l.id,l.title)}</h3>${S.notes[id]?.trim()?`<div class="notecontent">${esc(S.notes[id])}</div>`:''}<div class="inline">${A('lesson/'+l.id,'返回讲解','textlink')}${l.lab!=='0'?A('lab/'+l.lab,'互动实验','textlink'):''}</div></div>${saveBtn(id)}</div>`
 if(!(q||e))return ''
 const link=q?ls(q.lesson):ls(e.links[0]),path=q?'lesson/'+q.lesson:'examq/'+e.id;
 return `<div class="bookrow"><div><small>${q?'随堂自测 · '+link.title:label(e)+' · '+e.topic}${r?'　已答 '+r.count+' 次 · 错过 '+r.fail+' 次':''}</small>
 ${e?`<h3>${e.topic}</h3>`:P(q.stem)}
 <div class="inline">${q?B('practiceOne','重练本题','textlink',id):B('reopenEx','重练真题','textlink',id)}${q?A(reviewPath(q,'saved'),'复习知识点','textlink'):A('lesson/'+link.id+'/in'+e.id,'复习知识点','textlink')}${e?A(path,'上次作答','textlink'):''}</div></div>${saveBtn(id)}</div>`
}
function savedPage(v){
 let mode=['marks','notes','fixed'].includes(v)?v:'wrong',groups={wrong:['待复习',wrongIds()],marks:['我的收藏',marks()],notes:['我的笔记',Object.keys(S.notes).filter(id=>ls(id)&&S.notes[id]?.trim())],fixed:['已订正',Object.keys(S.records).filter(id=>rec(id)?.fail&&rec(id).ok)]},items=groups[mode][1].sort((a,b)=>(rec(b)?.at||0)-(rec(a)?.at||0))
 return pageHead('错题与收藏','最近一次未得满分的题会留在待复习清单，重新答对后进入已订正。',qids('wrong').length?A('quiz/wrong',I('RotateCcw',17)+'集中重练','btn primary'):'')+
 `<div class="tabs">${Object.entries(groups).map(([k,[n,arr]])=>A('saved/'+k,n+' '+arr.length,'chip '+(k===mode?'active':''))).join('')}</div>
 <div class="savedlist">${items.length?`<div class="card grouped">${items.map(id=>reviewEntry(id,mode)).join('')}</div>`:empty('Bookmark',({wrong:'暂时没有待复习的错题',marks:'还没有收藏',notes:'还没有笔记',fixed:'还没有订正记录'})[mode],({wrong:'完成一次入门自测，看看哪些概念值得多花一点时间。',marks:'小节、随堂题、真题和笔记习题旁都有收藏按钮。',notes:'每一节末尾都能写笔记。试着用自己的话解释一个刚学会的概念。',fixed:'做错后再答对的题会出现在这里，方便以后回顾。'})[mode],mode==='wrong'?A('quiz/diag','做入门自测','btn primary'):A('home','学习总览','btn'))}</div>`
}
function progressPage(){
 const answered=QS.filter(q=>rec(q.id)),passed=answered.filter(q=>rec(q.id).ok),real=EX.filter(q=>rec(q.id)),pending=wrongIds(),seen=real.filter(q=>rec(q.id).ok).length,drCount=DR.filter(d=>S.drill[dKey(d)]).length;
 const studyRec=LS.map(l=>{
 const qq=l.tests.map(t=>rec(t.id)).filter(Boolean),rel=EX.filter(e=>e.links[0]===l.id&&rec(e.id)&&!rec(e.id).ok)
 return {l,qq,rel,score:qq.filter(r=>!r.ok).length*2+rel.length*3+(S.read[l.id]&&qq.length<l.tests.length?1:0)}
 }).filter(t=>t.score>0).sort((a,b)=>b.score-a.score).slice(0,5)
 return pageHead('学习记录','已读代表完成阅读。小节通过要求该节全部随堂题最近一次都答对，真题与笔记习题单独统计。',B('settings',I('CloudDownload',18)+'进度备份','btn'))+
 `<div class="quizmodes">${[['已读小节',nRead(),LS.length,'BookOpen'],['自测通过',nDone(),LS.length,'CircleCheckBig'],['真题满分',seen,EX.length,'ScrollText'],['笔记习题完成',drCount,DR.length,'NotebookPen']].map(([t,n,m,ic],i)=>`<div class="card statcard ch${i+1}"><div class="spread">${t}${I(ic,20)}</div><div><b>${n}</b> / ${m}</div>${bar(n,m)}</div>`).join('')}</div>
 ${masterSummary()}
 ${storyBar(undefined,true)}
 ${section('按章核验',pending.length?A('saved','待复习 '+pending.length+' 题','textlink'):A('quiz','自测中心','textlink'))}
 <div class="card grouped"><div class="tabscroll"><table class="statstable"><thead><tr><th>章节</th><th>已读 / 小节</th><th>随堂题已答</th><th>最近答对</th><th>首次正确率</th><th>真题已评</th><th>待复习</th></tr></thead><tbody>
 ${CH.map(c=>{let l=byCh(c.id),qs=QS.filter(q=>q.chapter===c.id),ans=qs.filter(q=>rec(q.id)),es=examsOf(c.id),tested=es.filter(q=>rec(q.id)),bad=[...ans,...tested].filter(q=>!rec(q.id).ok).length;
 return `<tr class="ch${c.id}"><td>${A('chapter/'+c.id,c.name,'textlink')}</td><td>${nRead(c.id)} / ${l.length}</td><td>${ans.length} / ${qs.length}</td><td>${ans.filter(q=>rec(q.id).ok).length}</td><td>${ans.length?pct(ans.filter(q=>rec(q.id).first).length,ans.length)+'%':'—'}</td><td>${es.length?tested.length+' / '+es.length:'—'}</td><td>${bad?A('saved',bad+' 题','textlink'):'0'}</td></tr>`}).join('')}</tbody></table></div></div>
 <p class="helpnote">首次正确率只统计已作答的随堂题。共答 ${answered.length} 道，最近一次答对 ${passed.length} 道。真题按主要章节统计，多次重做以最近评分为准。</p>
 <div class="crosslinks"><section><div class="section-title"><h2>建议复习</h2></div><div class="card rail">${studyRec.length?studyRec.map(({l,qq,rel})=>`<div class="recommend">${lessonTag(l)}<small>${rel.length?rel.length+' 道真题未获满分。':''}${qq.length<l.tests.length?'本节自测尚未全部完成。':qq.filter(r=>!r.ok).length?'回看本节易错点，再试一次。':'随堂题已通过。'}</small></div>`).join(''):`<p>${answered.length?'目前没有未订正的随堂题。巩固已学内容后，可用历年试题检查完整推导。':'先从 12 道题开始。练习后，这里会优先列出有错题的小节和读完后尚未自测的内容。'}</p>${A(answered.length?'exam':'quiz/diag',answered.length?'进入真题':'开始入门自测','btn primary')}`}</div></section>
 <section>${section('练习历史')}<div class="card rail">${S.history.length?S.history.slice(0,12).map(r=>`<div class="spread logrow"><div><b>${esc(r.title)}</b><small>${new Date(r.at).toLocaleString('zh-CN')}</small></div><span class="pill">${r.pts} / ${r.max} ${r.kind==='paper'?'分':'题'}</span></div>`).join(''):'<p>结束一次自测，或完成整卷评分后，这里会显示按时间排列的结果。</p>'}</div></section></div>
 ${trainHead()}
 ${section('数据保存在当前浏览器')}<div class="callout">${I('HardDrive',18)}<div>${storageOK?'在线版与离线版的进度彼此独立。切换设备、浏览器或文件位置前，建议导出一份备份。':'当前浏览器阻止本地存储，关页前请先导出进度。'}<div class="actions">${B('backup','导出进度','btn small')}${B('settings','导入与设置','btn small')}</div></div></div>`
}
function settings(){
 mod('阅读与学习设置',`<div class="settingsection"><h3>正文字号</h3><div class="tabs">${[.95,1,1.125,1.25].map((s,i)=>B('textSize',['紧凑','标准','较大','大字'][i],'chip '+(S.size===s?'selected':''),s)).join('')}</div></div>
 <div class="settingsection"><h3>进度备份</h3><p>本机保存阅读进度、笔记、收藏、实验参数和答题记录。在线版与离线版不会自动同步，导出后可在另一端导入。</p>
 <div class="actions">${B('backup',I('Download',16)+'导出进度','btn primary') }${B('import',I('Upload',16)+'导入备份','btn')}<input hidden type="file" accept=".json,application/json" id="restoreFile"></div><div id="restoreInfo"></div></div>
 <div class="settingsection"><h3>键盘操作</h3><p>按下 <kbd>⌘ K</kbd> 或 <kbd>Ctrl K</kbd> 搜索。阅读原文时可用左右方向键翻页，按 <kbd>Esc</kbd> 关闭弹窗。</p></div>
 <div class="settingsection"><h3>关于手册</h3><p>${offline()?'离线单文件版':'网页版'} · ${LS.length} 个小节 · ${QS.length} 道自测 · ${EX.length} 道真题<br>四章按课程课件编排。参考材料与核对说明见 ${A('library/fix','资料库','textlink')}。</p>
 <details class="licences"><summary>开源组件与许可</summary>${DATA.licenses}</details></div>`,'settingsbox')
}
function backup(){
 const date=new Date();download(JSON.stringify({app:'matrix-handbook',state:S,exported:date.toISOString()},null,2),'矩阵理论学习记录-'+date.getFullYear()+'-'+num(date.getMonth()+1)+'-'+num(date.getDate())+'.json')
}
let pendingState=null;
function validateBackup(obj){
 if(obj?.app!=='matrix-handbook'||obj?.state?.v!==1)throw Error('不是本手册的备份文件')
 let d=safeState(obj.state);const textMap=(o,pred)=>Object.keys(o).every(k=>!['__proto__','prototype','constructor'].includes(k)&&pred(o[k],k)),validRec=(r)=>r&&typeof r.ok==='boolean'&&Number.isFinite(r.count)&&Number.isFinite(r.fail)&&Number.isFinite(r.pts)&&Number.isFinite(r.max);
 if(!textMap(d.mastery,(v,id)=>unitBy(id)&&[1,-1].includes(v))||!textMap(d.notes,(s,id)=>typeof s==='string'&&ls(id))||!textMap(d.records,(r,id)=>validRec(r)&&getQ(id))||!textMap(d.bookpages,(n,k)=>DOC[k-1]&&Number.isInteger(n)&&n>0&&n<=DOC[k-1].pages)||!d.history.every(x=>x&&typeof x.title==='string'&&Number.isFinite(x.at)&&Number.isFinite(x.pts)&&Number.isFinite(x.max)))throw Error('备份记录格式有误')
 if(!textMap(d.variants,(v,id)=>lookup(drills2,id)&&v&&typeof v==='object'&&Number.isSafeInteger(v.seed)&&v.seed>=0&&Array.isArray(v.fields)&&v.fields.length<=5&&v.fields.every(x=>x==null||typeof x==='string')&&[v.submitted,v.firstOK,v.tries].every(m=>Number.isSafeInteger(m)&&m>=0)&&v.firstOK<=v.submitted))throw Error('变式练习记录格式有误')
 if(d.sessions.positions&&(typeof d.sessions.positions!=='object'||!textMap(d.sessions.positions,(pos,lid)=>ls(lid)&&typeof pos==='string'&&/^[a-zA-Z0-9_-]+$/.test(pos))))throw Error('阅读位置有误')
 if(d.sessions.story&&!textMap(d.sessions.story,(r,id)=>storyBy(id)&&r&&typeof r.ok==='boolean'&&typeof r.first==='boolean'&&typeof r.value==='string'&&Number.isSafeInteger(r.tries)&&r.tries>0))throw Error('综合题记录有误')
 recCheck(d)
 let a=d.sessions.practice
 if(a&&(!Array.isArray(a.ids)||!a.ids.length||!a.ids.every(id=>qBy(id)||eBy(id)?.type==='tf')||!Number.isInteger(a.index)||!a.ids[a.index]||!a.results||!a.orders||!a.ids.every(id=>Array.isArray(a.orders[id])&&a.orders[id].length===3&&a.orders[id].every(i=>Number.isInteger(i)&&i>=0&&i<=2))))throw Error('自测进度无法识别')
 if(a&&Object.values(a.results).some(r=>!r||typeof r.ok!=='boolean'||!['number','string','boolean'].includes(typeof r.value)))throw Error('自测答案格式有误')
 let okSheet=s=>s&&typeof s==='object'&&textMap(s,(r,id)=>eBy(id)&&r&&typeof r==='object'&&(!r.text||typeof r.text==='string')&&(!r.checks||Array.isArray(r.checks))&&(!r.fields||Array.isArray(r.fields)&&r.fields.every(x=>x==null||typeof x==='string'))&&(!('pts'in r)||Number.isFinite(r.pts)))
 for(let y of YEARS){let p=d.sessions['p'+y];if(p&&(!okSheet(p.answers)||!Number.isInteger(p.index)||!paperqs(y)[p.index]||!Number.isFinite(p.elapsed)||!Number.isFinite(p.start)))throw Error('试卷进度无法识别')}
 if(d.sessions.single&&!okSheet(d.sessions.single))throw Error('单题作答记录格式有误')
 return d
}
async function importProgress(file){
 if(!file)return;
 try{
 if(file.size>5*1024*1024)throw Error('文件太大，请选择导出的 JSON 记录文件')
 let obj=JSON.parse(await file.text(),(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v);
 pendingState=validateBackup(obj);
 $('#restoreInfo').innerHTML=`<div class="callout caution">${I('Info',17)}<div>备份内有 ${Object.keys(pendingState.records).length} 条作答与 ${Object.keys(pendingState.notes).length} 条笔记。导入将替换本机当前记录，请先导出需要保留的进度。<div class="actions">${B('confirmRestore','确认替换','btn small')}${B('settings','取消','btn small')}</div></div></div>`
 }catch(e){pendingState=null;$('#restoreInfo').textContent='无法导入。'+e.message}
}
function oneQuiz(id){S.sessions.practice={title:'错题重练',ids:[id],index:0,mode:'retry',orders:{[id]:mix([0,1,2])},results:{},started:Date.now()};save();goto('practice')}
let scrollDrill=null
function libraryAct(a,v,b,e){
 switch(a){
 case 'settings':settings();break;
 case 'search':openSearch();break;
 case 'fillSearch':$('#searchField').value=v;displaySearch();$('#searchField').focus();break;
 case 'sGo':{
 let [type,value]=v.split(':');if(type==='pdf')openPdf(...value.split('-').map(Number));else{scrollDrill=value;goto('library/drills'+value.slice(1,2))}break}
 case 'drill':{S.drill[v]=!S.drill[v];save();if($('#drList')&&['1','2'].includes($('#drStatus').value))filterDr();else b.outerHTML=drillDone(v);break}
 case 'clearDr':goto('library/drills');break
 case 'openpdf':openPdf(...v.split('-').map(Number));break;
 case 'dlPDF':bookBytes(+v).then(a=>download(a,DOC[v-1].name,'application/pdf')).catch(()=>toast('未能下载原文件，请检查连接。'));break;
 case 'pgback':setPage(activeFile.p-1);break;
 case 'pgforward':setPage(activeFile.p+1);break;
 case 'pagefit':zoom(1);break;
 case 'bigger':zoom(activeFile.z+.25);break;
 case 'smaller':zoom(activeFile.z-.25);break;
 case 'practiceOne':if(session()&&!session().finished)mod('替换未完成的自测？',P('重练这一题会替换当前自测的题单。已有答题记录保留。')+`<div class="actions">${B('redoOne','重练本题','btn primary',v)}${A('practice','继续自测','btn')}</div>`);else oneQuiz(v);break
 case 'redoOne':oneQuiz(v);break;
 case 'reopenEx':(S.sessions.single??={})[v]={};save();goto('examq/'+v);break;
 case 'textSize':S.size=+v;save();applyTheme();settings();fitMath();break;
 case 'backup':backup();break;
 case 'import':$('#restoreFile').click();break;
 case 'confirmRestore':if(pendingState){S=pendingState;pendingState=null;save();applyTheme();goto('progress');toast('学习记录已导入。')}break;
 }
}
function libInput(b){
 switch(b.id){
 case 'searchField':displaySearch();break;
 case 'docSection':setPage(+b.value);break;
 case 'enChapter':case 'enKind':case 'enQuery':filterEntries();break;
 case 'ntChapter':case 'ntKind':case 'ntQuery':filterNotes();break;
 case 'drChapter':case 'drText':case 'drStatus':filterDr();break;
 case 'restoreFile':importProgress(b.files[0]);break;
 }
}
function libSubmit(f){if(f.id==='docJump')setPage(+$('#pagenum').value)}
function afterLibrary(){if($('#termList'))refreshTerms();if($("#ntList"))filterNotes();if($('#enList'))filterEntries();if($('#drList')){filterDr();if(scrollDrill){const id=scrollDrill;scrollDrill=null;requestAnimationFrame(()=>scrollToId(id))}}}
function numberIndex(base,ch){
 return base+`<div class="filters refilters"><select id="enChapter" aria-label="课件章节"><option value="0">全部章节</option>${CH.slice(1).map(c=>`<option value="${c.id}" ${c.id===ch?'selected':''}>${chName(c.id)}</option>`).join('')}</select><select id="enKind" aria-label="选择条目类型"><option value="">全部类型</option>${['定义','定理','推论','命题','引理','例'].map(k=>`<option value="${k}">${k==='例'?'例题':k}</option>`).join('')}</select><input id="enQuery" type="search" placeholder="编号或关键词，例如 3.4.3" aria-label="按标号或关键词检索"><small id="enNum"></small></div>
 <p class="helpnote">按原编号整理。点标题阅读该条的完整推导或解法。原编号重复的地方用页码区分，原件可在资料库查证。</p><div id="enList" class="card grouped"></div>`
}
function filterEntries(){
 let c=+$('#enChapter').value,k=$('#enKind').value,q=$('#enQuery').value.trim().normalize('NFKC').replace(/\s+/g,'').replace('例题','例'),list=UNIT.filter(u=>u.origin==='lecture'&&(!c||u.ch===c)&&u.ref.startsWith(k)&&(!q||u.ref.includes(q)||(!/\d\.\d/.test(q)&&normStr(u.title+u.brief+ls(u.lid).title+u.body.join('')).includes(normStr(q)))))
 $('#enNum').textContent='共 '+list.length+' 条';$('#enList').innerHTML=list.length?list.map(u=>originalEntry(u)).join(''):empty('SearchX','暂时没有匹配的编号','试着使用简短关键词，或在全站搜索中查找。',B('search','搜索全站','btn'))
}
function lectureCorrections(){
 const checks=[
 [['u1059'],'勾股等式何时能反推正交',R`把平方展开，交叉项之和是 $2\operatorname{Re}(x,y)$。实内积下，和式满足勾股等式就能反推正交。复内积下要多检查虚部。例如 $x=1,\ y=i$ 满足 $|x+y|^2=2$，却有 $(x,y)=-i$。`],
 [['u3022'],'第二列怎样影响 QR',R`题面第二列是 $(3,1,0)^T$。第 51 页部分解答用了 $(0,1,0)^T$，第 54 页的 $QR$ 乘回去给出 $(3,1,4)^T$。按题面，第一列单位化为 $q_1=(3,0,4)^T/5$。第二列在它上面的系数是 $9/5$，扣除后长度是 $13/5$。`],
 [['u3025'],'用正交性和对称性查 QR 迭代',R`第 58 页的 $Q$ 取正对角 $R$ 的约定，第三列是 $(1,-2,5)^T/\sqrt{30}$，中间数应约为 $-0.3651$。与前两列分别做内积都得零。对称矩阵经 $Q^TAQ$ 仍对称，所以第 59 页要让对称位置一致。`],
 [['u3035'],'三阶块求逆需要保留二次项',R`第 75 页中令 $N=A-I$，则 $N^3=0$，$N^2$ 的右上角是 $1$。因为 $(I+N)(I-N+N^2)=I$，所求逆矩阵的右上角也应为 $1$。把它改成零会导致乘回去时这个位置为 $-1$。`],
 [['u3091','u3091b'],'同一例号指向两题',R`第 163 页比较两张多项式矩阵，它们初等因子相同而秩不同。第 169 页问一个 $n>1$ 的单 Jordan 块是否单纯，它只有一个独立特征方向。两题均保留为可独立练习的例题。`],
 [['u4015'],'范数等于一时不能直接断定幂收敛到零',R`第 29 页的判据需要严格小于号。$\|A\|<1$ 时用 $\|A^k\|\le\|A\|^k$ 挤到零。若把条件放宽成 $\|A\|\le1$，取 $A=I$，有 $\|I\|_2=1$，然而每一项仍为 $I$。`],
 [['u4017','u4023'],'同一编号下的两条范数结论',R`第 34 页是 Frobenius 范数的性质。第 44 页是常见诱导范数的计算公式。用二阶单位矩阵能立即区分两者，$\|I_2\|_F=\sqrt2$，而 $\|I_2\|_2=1$。`],
 [['u4077'],'对角阵取指数的零特征方向',R`第 124 页最后一式中，$A+B=\operatorname{diag}(2,0)$，所以 $e^{A+B}=\operatorname{diag}(e^2,1)$。右下角应为 $e^0=1$，也可以用矩阵指数可逆来检查。`]
 ]
 return section('课件中的条件、计算与重号')+`<div class="card fixlist">${checks.map(([ids,name,note])=>{
 let list=ids.map(unitBy),u=list[0]
 return `<div><b>${u.ref} · ${name}</b>${P(note)}<div class="actions">${list.map(t=>A(unitLink(t),t.title,'textlink')).join('')}</div></div>`
 }).join('')}</div>`
}


// 综合串讲
const ARC=DATA.arc,STORY=ARC.flatMap(c=>c.parts),storyBy=id=>lookup(STORY,id),scRecord=s=>S.sessions.story?.[s.id],scPassed=s=>!!scRecord(s)?.ok;
const scTarget=s=>'case/mix/'+s.ch+'/'+s.id
function storyBar(c,recordView=false){
 const lane=ARC[c],set=lane?.parts||STORY,pass=set.filter(scPassed).length,seen=set.filter(scRecord),start=set.find(s=>!scPassed(s)),bad=seen.filter(s=>!scPassed(s))
 let title=lane?'章节串讲 · '+lane.title:'两杯水的 30 个问题'
 let desc=recordView?`综合题最近答对 ${pass} / ${set.length} 道，首次答对 ${seen.filter(s=>scRecord(s).first).length} 道。这里单独统计跨小节的应用。`:lane?'用同一个例子串联本章 '+set.length+' 个主题，边推导边计算。':'从三次测量推回两杯浓度，再算出交换一百轮后还差多少。用 30 道综合题串联预备知识和四章。'
 return `<section class="card story-bar ch${lane?.ch??1}"><div class="story-flex"><i>${I('FlaskRound',23)}</i><div><h3>${title}</h3><p>${desc}</p></div>${A(lane?'case/mix/'+lane.ch:start&&seen.length?scTarget(start):'case/mix/0',lane?'本章串讲':start&&seen.length?'继续串讲':'从头串讲','btn small')}</div>
 ${!lane?`<div class="arc-trail">${ARC.map(a=>A('case/mix/'+a.ch,`<span>${chName(a.ch)}</span><span>${a.parts.filter(scPassed).length} / ${a.parts.length}</span>${bar(a.parts.filter(scPassed).length,a.parts.length)}`,'ch'+a.ch)).join('')}</div>`:''}
 ${recordView&&bad.length?`<div class="arc-wrong"><small>需要重做</small>${bad.map(s=>A(scTarget(s),s.title,'textlink')).join('')}</div>`:''}
 </section>`
}
function storyPage(c){
 const a=ARC[c];if(!a)return
 return pageHead('两杯水的 30 个问题','从一次观测讲到长期变化。每个主题都有推导和一道可提交的应用题，题目按课程内容自编。',A('progress',I('ClipboardCheck',17)+'学习记录','btn'))+caseTabs('mix')+
 `<section class="arc-page ch${c}"><nav class="arc-switch" aria-label="选择串讲章节">${ARC.map(a=>A('case/mix/'+a.ch,`<small>${chName(a.ch)}</small><b>${['倒推初值','校正读数','反复混合','选择分解','长期变化'][a.ch]}</b>`,'ch'+a.ch+(a.ch===c?' chosen':''),a.ch===c?'aria-current="page"':'')).join('')}</nav>
 <article class="card arc-intro"><div><h2>${a.title}</h2>${P(a.intro)}<div class="arc-eq">${M(a.eq)}</div></div>
 ${storyDemo(c)}</article>
 <div class="arc-columns"><div class="arc-body">${a.parts.map(s=>`<article class="card reader" id="st${s.id}"><div class="eyetag">${s.sec}　${CH[c].secs[+s.sec.split('.')[1]-1]}</div>
 <h2>${s.title}</h2>${paras(s.body)}
 <section class="arc-question"><h3>${I('PencilLine',17)}推一步，算一算</h3>${P(s.stem)}
 <div id="sc${s.id}">${storyForm(s)}</div></section>
 <div class="arc-lessons"><small>精读相关小节</small>${s.lids.map(id=>A('lesson/'+id,ls(id).title,'textlink')).join('')}</div>
 </article>`).join('')}
 <section class="card reader arc-end"><h2>${c===4?'把四章连起来':'怎样接到下一章'}</h2>${P(a.bridge)}
 <div class="actions">${A('chapter/'+c,chName(c)+'目录','btn')}${A('quiz/'+c,'章节自测','btn')}${c===4?A('progress','查看学习记录','btn primary'):A('case/mix/'+(c+1),'接着读'+chName(c+1),'btn primary')}</div></section></div>
 <aside class="arc-aside"><div class="card arc-side"><h3>本章串讲</h3><div id="scScore">${storyMeter(a)}</div><div class="arc-nav">
 ${a.parts.map(s=>B('scroll',`<i id="marker${s.id}">${scIcon(s)}</i>${s.title}`,'lt-major','st'+s.id)).join('')}</div>
 ${A('scope/'+c,'核对本章考点','textlink')}</div></aside></div></section>`
}
function scIcon(s){return scPassed(s)?I('CircleCheckBig',16,'pass'):scRecord(s)?I('RotateCcw',16,'revisit'):I('Circle',16)}
function storyMeter(a){
 const n=a.parts.filter(scPassed).length,k=a.parts.length
 return `<small>已答对 ${n} / ${k} 道　首次通过 ${a.parts.filter(s=>scRecord(s)?.first).length} 道</small>${bar(n,k)}`
}
function storyForm(s,reset=false){
 const r=reset?null:scRecord(s)
 return r?`<div class="sc-verdict ${r.ok?'good':'bad'}" role="status"><b>${r.ok?'答对了':'再算一次'}</b>　你填的是 ${esc(r.value)}　·　第 ${r.tries} 次</div>
 ${r.ok?'':P(s.hint)}${r.ok?P(s.solution):foldAnswer('核对完整解法',P(s.solution),'ListOrdered')}
 ${B('storyTry',I('RotateCcw',16)+'再做一次','textlink',s.id)}`:
 `<form data-story="${s.id}"><div><input type="text" aria-label="${s.sec} 综合题答案" autocomplete="off" maxlength="50" placeholder="可填整数、小数或分数" required><button class="btn primary" type="submit">核对</button></div>
 <small class="sc-validation" role="alert"></small></form>${foldAnswer('想看提示',P(s.hint))}${foldAnswer('展开完整解法',P(s.solution),'ListOrdered')}`
}
function retryStory(id){
 const s=storyBy(id),box=$('#sc'+id)
 if(!s||!box)return
 box.innerHTML=storyForm(s,true);$('input',box).focus()
}
function gradeStory(f){
 const s=storyBy(f.dataset.story)
 if(!s)return;
 let value=$('input',f).value.trim(),num=parseNumber(value)
 if(!Number.isFinite(num)){ $('.sc-validation',f).textContent='请输入数字或分数，例如 −2 或 1/2。';return }
 const ok=Math.abs(num-parseNumber(s.value))<1e-6,r=scRecord(s),pos=f.closest('.arc-question')
 ;(S.sessions.story??={})[s.id]={ok,first:r?.first??ok,value,tries:(r?.tries||0)+1}
 save()
 $('#sc'+s.id).innerHTML=storyForm(s)
 $('#marker'+s.id).innerHTML=scIcon(s)
 $('#scScore').innerHTML=storyMeter(ARC[s.ch])
 if(pos.getBoundingClientRect().bottom>innerHeight-24)pos.scrollIntoView({behavior:'instant',block:'nearest'})
}
const arcControls=[
 ['每杯交换比例',0,.5,.025,.25],
 ['中间仪器读数',1,10,.25,4],
 ['交换轮数',0,10,1,1],
 ['单位向量角度',-45,135,5,20],
 ['流逝时间',0,8,.1,2]
]
function storyDemo(c){
 let [label,min,max,step,init]=arcControls[c]
 return `<figure class="arc-demo"><div id="mixGraph"></div>
 <label for="mixRange"><b>${label}</b><output id="mixValue" for="mixRange">${init}</output></label>
 <input id="mixRange" data-ch="${c}" type="range" min="${min}" max="${max}" step="${step}" value="${init}">
 <figcaption id="mixExplain"></figcaption><small class="demo-note">可拖动比较，下面的推导沿用题设。</small></figure>`
}
function updateStoryArt(){
 const slide=$('#mixRange'),v=+slide.value,c=+slide.dataset.ch,fg=ink,L=blue,R=aqua
 let drawing='',note='',value=c===0?round(100*v)+'%':c===3?v+'°':String(v)
 if(c===0||c===2){
  const d=c===0?2*(1-2*v):2*Math.pow(.5,v),a=6+d,b=6-d;
  const vessel=(x,n,key,col)=>{
   return `<rect x="${x-49}" y="35" width="98" height="90" rx="8" fill="${col}" opacity=".07"/>
   <rect x="${x-49}" y="35" width="98" height="90" rx="8" fill="${col}" opacity="${.12+n*.055}"/>`+
    path([[x-49,20],[x-49,125],[x+49,125],[x+49,20]],col,2.25)+line([x-48,35],[x+48,35],col,1.8)+
    txt([x,87],round(n,4),fg,22,'middle',fat)+txt([x,149],key,col,15,'middle',fat)
  }
  drawing=vessel(82,a,'左杯',L)+vessel(318,b,'右杯',R)+arrow([143,60],[257,60],L,2,8)+arrow([257,99],[143,99],R,2,8)+txt([200,85],c===0?value:'每轮 25%',fg,15)
  note='由 8 和 4 出发，和为 12，差为 '+round(2*d,6)+'。'+(c===0?(v===.5?'两杯相同，原始差值无法倒推。':'交换越多，差值越小。'):'每轮浓度差减半。')
 }else if(c===1){
  const a=(14+v)/3,X=i=>61+i*139,Y=z=>142-11*z
  for(let i=0;i<3;i++){
   let data=[9,v,5][i],pred=a+2*(1-i)
   drawing+=line([X(i),17],[X(i),144],dim,1.4)+line([X(i),Y(data)],[X(i),Y(pred)],orange,2.3,dash)+dot([X(i),Y(data)],5.5,L)+dot([X(i),Y(pred)],4.5,R)+txt([X(i),161],['左杯','平均','右杯'][i],fg,15,'middle')
  }
  drawing+=line([X(0),Y(a+2)],[X(2),Y(a-2)],R,2.4)+txt([200,15],'实测点与最佳拟合直线',fg,14,'middle',fat)
  note='校正为 ('+[a+2,a,a-2].map(t=>round(t,3)).join('，')+')。蓝点为观测，绿线为合法读数。'
 }else if(c===3){
  const q=deg(v),x=[Math.cos(q),Math.sin(q)],y=[3*x[0]+x[1],x[0]+3*x[1]],o=[125,85],pt=([a,b])=>[o[0]+a*19,o[1]-b*19]
  const ring=sample(120,t=>{let a=Math.cos(2*Math.PI*t),b=Math.sin(2*Math.PI*t);return pt([3*a+b,a+3*b])})
  drawing=line([35,85],[215,85],dim,1.3)+line([125,6],[125,164],dim,1.3)+poly(ring,lilac,2.3,'var(--psoft)')+dot(o,19,'none','stroke="'+L+'" stroke-dasharray="3 2" stroke-width="1.5"')+arrow(o,pt(y),lilac,3,8)+arrow(o,pt(x),L,3,6)+txt([290,52],'输入长度  1',L,16,'middle',fat)+txt([290,86],'输出长度',lilac,16,'middle',fat)+txt([290,117],round(Math.hypot(...y),3),lilac,24,'middle',fat)
  note='把单位圆映成椭圆。试试 45° 和 −45°，两条半轴恰好对应两个奇异值。'
 }else{
  const X=t=>40+41*t,Y=y=>88-28*(y-6),a=2*Math.exp(-v/2)
  for(let n of [4,6,8])drawing+=line([35,Y(n)],[375,Y(n)],dim,1.25,n===6?dash:'')+txt([22,Y(n)+5],n,quiet,14)
  for(let n=0;n<=8;n+=2)drawing+=txt([X(n),164],n,quiet,13)
  drawing+=line([X(v),17],[X(v),147],quiet,1.4,dash)
  for(let dir of [1,-1]){
   const col=dir>0?L:R
   drawing+=path(sample(100,u=>[X(8*u),Y(6+dir*2*Math.exp(-4*u))]),col,2.7)+dot([X(v),Y(6+dir*a)],5.5,col)+txt([287,dir>0?37:139],(dir>0?'左杯  ':'右杯  ')+round(6+dir*a,3),col,16,'middle',fat)
  }
  note='横轴为时间，纵轴为浓度。蓝、绿曲线趋向同一条水平线，浓度差为 '+round(2*a,3)+'。'
 }
 $('#mixGraph').innerHTML=svg(drawing,400,172,'arc-svg',note)
 $('#mixExplain').textContent=note;$('#mixValue').textContent=value
}


// 符号表
const TERMS=DATA.terms,termBy=id=>lookup(TERMS,id),termButton=(l,big=false)=>B('termBtn',(big?I('BookA',16)+'符号速查':'符号'),big?'textlink':'learnJump',l.id,'aria-label="本节符号速查"')
function termCard(t,local=false){
 const l=ls(t.lid)
 return `<article class="term-card ch${l.ch}" data-word="${t.id}"><header><span>${M(t.sig)}</span><b>${t.name}</b></header>${P(t.explain)}${local?'':A('lesson/'+t.lid,chName(l.ch)+' · '+l.title,'textlink')}</article>`
}
function termReading(l){
 const {keys,prior}=l.entry
 return `${prior.length?`<div class="term-prior"><b>用到的基础</b><div class="actions">${prior.map(id=>A('lesson/'+id,ls(id).title,'textlink')).join('')}</div></div>`:''}
 <div class="term-body">${keys.map(k=>termCard(termBy(k),true)).join('')}</div>
 ${A('library','查看全部 '+TERMS.length+' 条符号解释','textlink')}`
}
function termSummary(l){
 return `<details class="lesson-connect term-fold"><summary>${I('BookA',17)}本节符号${l.entry.prior.length?'与先修知识':''}<small>${l.entry.keys.length} 条</small>${I('ChevronDown',16)}</summary>${termReading(l)}</details>`
}
function openTerms(id){
 let l=ls(id);if(!l)return
 mod('本节符号速查',termReading(l),'word-modal',l.title)
}
const symbolKey=s=>s.replace(/\\(operatorname|mathbb|mathcal|text|left|right|begin|end)\b/g,'').replace(/[\\^_{}$]/g,'').replace(/lambda/g,'λ').replace(/theta/g,'θ').replace(/oplus/g,'⊕').replace(/odot/g,'⊙').replace(/sigma/g,'σ').replace(/rho/g,'ρ').replace(/infty/g,'∞').replace(/perp/g,'⊥').replace(/succ/g,'≻').replace(/forall/g,'∀').replace(/exists/g,'∃').replace(/sum/g,'∑').replace(/prod/g,'∏').replace(/Delta/g,'Δ').replace(/Sigma/g,'Σ').replace(/mid/g,'∣')
function dictionaryPage(id){
 const t=termBy(id)
 return `<div class="filters term-filters"><select aria-label="符号类别" id="termGroup"><option value="">全部类别</option>${distinct(TERMS.map(t=>t.group)).map(g=>`<option value="${g}">${g}</option>`).join('')}</select>
 <input id="termSearch" type="search" placeholder="输入符号或名字，例如 ρ、核、重数" aria-label="搜索符号" value="${esc(t?.name||'')}"><small id="termCount" aria-live="polite"></small></div><div id="termList"></div>`
}
function refreshTerms(){
 let g=$('#termGroup').value,search=$('#termSearch').value.trim(),words=search.split(/\s+/).map(normStr).filter(Boolean)
 const set=TERMS.filter(t=>(!g||g===t.group)&&words.every(w=>normStr([t.name,t.sig,symbolKey(t.sig),t.explain,ls(t.lid).title].join(' ')).includes(w))).sort((a,b)=>Number(b.name===search)-Number(a.name===search))
 $('#termCount').textContent='共 '+set.length+' 条'
 $('#termList').innerHTML=set.length?distinct(set.map(t=>t.group)).map(g=>section(g)+`<section class="card term-grid">${set.filter(t=>t.group===g).map(t=>termCard(t)).join('')}</section>`).join('')+((g||search)?`<div class="term-all">${A('library','显示全部符号','btn small')}</div>`:''):empty('SearchX','没有这个写法','试试中文名称，或在全课检索中查找。',A('library','显示全部','btn')+B('search','搜索全课','btn'))
}
function miniCase(l){
 let item=l.entry
 return `<section class="quickcase"><header>${I('Lightbulb',17)}先试一试<small>不计分</small></header>${P(item.stem)}
 <div class="caseopts">${mix([0,1]).map(i=>B('miniCase',M(item.choices[i]),'caseopt',l.id+'~'+i,'aria-pressed="false"')).join('')}</div>
 <details class="caseAnswer"><summary>${I('ChevronDown',15)}<span aria-live="polite">展开思路</span></summary>${P(item.why)}</details></section>`
}
function pickCase(b,v){
 let [lid,pick]=v.split('~'),l=ls(lid),box=b.closest('.quickcase'),out=$('.caseAnswer',box)
 if(!box||!l||!out)return
 for(let el of $$('.caseopt',box)){
  let ok=el.dataset.v.endsWith('~0')
  el.setAttribute('aria-pressed',String(el===b))
  el.classList.toggle('is-right',ok);el.classList.toggle('is-wrong',!ok&&el===b)
  el.querySelector('.ico')?.remove()
  if(el===b||ok)el.insertAdjacentHTML('afterbegin',I(ok?'CircleCheck':'CircleX',16))
 }
 $('summary span',out).textContent=pick==='0'?'答对了，看看为什么':'再想一步，看看关键条件'
 out.open=true
}


// 知识详解
const UNIT=DATA.units, NIDX=DATA.noteRefs, suppFor=l=>['method','examway'].map((anchor,i)=>({id:anchor+l.id,anchor,ch:l.ch,lid:l.id,example:true,ref:i?'考法练习':'随堂例题',title:i?l.focus.title:l.title+' · 随堂例题'}))
const STUDY=UNIT.concat(LS.flatMap(suppFor)), unitBy=id=>lookup(STUDY,id),unitFor=l=>UNIT.filter(u=>u.lid===l.id).sort((a,b)=>(a.lead??99)-(b.lead??99)),assessFor=l=>unitFor(l).concat(suppFor(l)),drillsFor=l=>DR.filter(d=>d.lid===l.id),unitLink=u=>'lesson/'+u.lid+'/'+(u.anchor||u.id),noteLink=n=>'lesson/'+n.lid+'/'+(n.target.startsWith('l')?'recap':n.target),readOK=u=>S.mastery[u.id]===1, revisit=u=>S.mastery[u.id]===-1;
const rowFacts=l=>`<span class="rowFacts">${unitFor(l).filter(u=>!u.example).length} 个知识点　${exCount(l)} 道例题${lRelated(l).length?'　'+lRelated(l).length+' 道关联真题':''}</span>`
const exCount=l=>unitFor(l).filter(u=>u.example).length+1+Number(!!l.focus)
function homeLearning(){
 return `<section class="startstrip card"><div>${I('ClipboardCheck',23)}<div><h3>考点清单</h3><p>逐节检查掌握程度，区分三年真题与补充练习。</p></div></div>
 <div class="stripcounts">${[['scope',STUDY.filter(u=>!u.example).length,'知识点'],['scope',STUDY.filter(u=>u.example).length,'讲解例题'],['quiz',QS.length,'随堂自测']].map(([u,n,t])=>A(u,`<strong>${n}</strong><small>${t}</small>`)).join('')}</div>${A('scope','查看清单','btn small')}</section>`
}
function masterSummary(){
 const good=STUDY.filter(readOK).length,bad=STUDY.filter(revisit).length
 return `<section class="master-summary card"><div><h3>${I('ClipboardCheck',20)}知识与例题自评</h3><p>已掌握 ${good} / ${STUDY.length} 条，标为再复习 ${bad} 条。自评和答题结果分别统计。</p>${bar(good,STUDY.length)}</div><div class="actions">${A('recall','查看闭卷记录','btn small')}${bad?A('scope/all/review','复习已标记内容','btn primary small'):''}${A('scope','查看考点清单','btn small')}</div></section>`
}
function chapterReview(c){
 let units=UNIT.filter(u=>u.ch===c),lecture=units.filter(u=>u.origin==='lecture').length
 return `<p>本章有 ${units.filter(u=>!u.example).length} 篇知识详解和 ${STUDY.filter(u=>u.ch===c&&u.example).length} 道讲解例题，含各节的随堂例题与考法练习。</p>${A('scope/'+c,'逐节核对考点','textlink')}${lecture?A('library/index'+c,'课件编号 · '+lecture,'textlink'):''}${A('library/notes'+c,'笔记正文 · '+NIDX.filter(n=>n.ch===c).length,'textlink')}${c&&c<4?A('library/drills'+c,'笔记习题与解法','textlink'):''}`
}
const levelTag=u=>readOK(u)?I('CircleCheckBig',15,'pass'):revisit(u)?I('RotateCcw',15,'revisit'):I(u.example?'PenLine':'BookOpen',15)
function levelControls(u){
 return `<div class="levelpicker" data-level="${u.id}">${B('master',I(readOK(u)?'CircleCheckBig':'Circle',16)+(readOK(u)?'已掌握':'我会了'),'levelbtn '+(readOK(u)?'yes':''),u.id+'~1',`aria-pressed="${readOK(u)}"`)}${B('master',I('RotateCcw',15)+'再复习','levelbtn '+(revisit(u)?'later':''),u.id+'~-1',`aria-pressed="${revisit(u)}"`)}</div>`
}
function changeMaster(v,b){
 const [id,lv]=v.split('~'),u=unitBy(id);if(!u)return;
 if(S.mastery[id]===+lv)delete S.mastery[id];else S.mastery[id]=+lv;save()
 $$('.levelpicker').filter(x=>x.dataset.level===id).forEach(x=>x.outerHTML=levelControls(u))
 $$('[data-statusunit="'+id+'"]').forEach(x=>x.innerHTML=levelTag(u))
 if(route==='scope')filterScope()
 if(route==='lesson'){
 let list=assessFor(ls(u.lid))
 $$('[data-learned]').forEach(el=>el.textContent=list.filter(readOK).length+' / '+list.length)
 }
 toast(readOK(u)?'已记为掌握。可以用自测验证。':revisit(u)?'已加入考点清单中的「再复习」。':'已清除本条自评。')
}
function savedUnit(u){return `<div class="bookrow"><div><small>${ls(u.lid).title} · ${u.ref}</small><h3>${A(unitLink(u),M(u.title))}</h3>${levelControls(u)}</div>${saveBtn(u.id)}</div>`}
function workLink(target,s,cls='',attrs=''){return B('learnJump',s,'learnJump '+cls,target,attrs)}
function asideIndex(l,menu=false){
 let parts=unitFor(l),related=lRelated(l),drills=drillsFor(l)
 let row=(t,s,ic,count='')=>workLink(t,(['method','examway'].includes(t)?`<i data-statusunit="${t+l.id}">${levelTag(unitBy(t+l.id))}</i>`:I(ic,16))+`<span>${s}</span>${count?`<small>${count}</small>`:''}`,'lt-major')
 return `<div class="lesson-index ${menu?'flytoc':''}">${row('concept','本节路线','Waypoints')}
 <div class="ltline"></div>${parts.map(u=>workLink(u.id,`<i data-statusunit="${u.id}">${levelTag(u)}</i><span>${M(u.title)}</span>`,'lt-unit')).join('')}
 <div class="ltline"></div>${row('recap','要点归纳','SquareFunction')}${labBy(l.lab)?row('experiment','互动实验','FlaskConical'):''}${row('method','方法与演算','ListOrdered')}${l.focus?row('examway','考点拆解','Target'):''}${row('check','随堂自测','ListChecks',l.tests.length)}
 ${related.length?row('related','历年真题','ScrollText',related.length):''}${drills.length?row('drillwork','笔记习题','PencilLine',drills.length):''}${row('lesson-note','个人笔记','NotebookPen')}${row('finish','完成本节','CheckCheck')}</div>`
}
function showUnitMenu(){const l=ls(args[0]);if(l)mod(l.title,asideIndex(l,true),'unitmenu','本节目录')}
function jumpLearn(id,quick=false){
 let node=document.getElementById(id);if(!node)return
 closeMod();
 if(node.closest('details'))node.closest('details').open=true
 node.scrollIntoView({behavior:quick||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})
 if(node.classList.contains('teach-unit')){node.classList.remove('landed');void node.offsetWidth;node.classList.add('landed')}
}
let scrollTick=0,nowReading='',recordPosition;
function memoriseStop(lid,id){
 if(route!=='lesson'||args[0]!==lid||!id||!document.getElementById(id)?.hasAttribute('data-readstop'))return
 if(S.sessions.positions?.[lid]!==id){
  (S.sessions.positions??={})[lid]=id;save()
 }
}
function resumeStudy(l){
 let id=S.sessions.positions?.[l.id]
 return 'lesson/'+l.id+(id&&id!=='concept'&&/^[a-zA-Z0-9_-]+$/.test(id)&&!S.read[l.id]?'/'+id:'')
}
function trackReading(){
 if(route!=='lesson')return
 let positions=$$('[data-readstop]'),aim=positions.filter(n=>n.getBoundingClientRect().top<Math.min(innerHeight*.34,235)).at(-1)||positions[0]
 if(!aim||nowReading===aim.id)return;
 nowReading=aim.id
 clearTimeout(recordPosition)
 const at=args[0],spot=aim.id
 recordPosition=setTimeout(()=>memoriseStop(at,spot),550)
 const box=$('.pin .lesson-index')
 if(box)for(let n of $$('button',box)){
 const on=n.dataset.v===aim.id;n.classList.toggle('on',on)
 if(on){let y=n.getBoundingClientRect().top-box.getBoundingClientRect().top
 if(y<0||y+n.offsetHeight>box.clientHeight)box.scrollTop+=y-box.clientHeight*.34}
 }
}
window.addEventListener('scroll',()=>{if(route!=='lesson'||scrollTick)return;scrollTick=requestAnimationFrame(()=>{scrollTick=0;trackReading()})},{passive:true})
function afterLearning(keep){
 nowReading='';
 if(route==='scope'){filterScope();return}
 if(route!=='lesson')return
 let target=args[1],back=qBy(args[2])
 if(back&&back.lesson===args[0]&&target===back.target)questionAnchor(back,args[3])
 let here=nowPath(),baseline=window.scrollY
 requestAnimationFrame(()=>{
 if(here!==nowPath())return
 if(!keep&&target&&document.getElementById(target)){
 let touched=false,stop=()=>touched=true
 window.addEventListener('wheel',stop,{passive:true,once:true});window.addEventListener('touchstart',stop,{passive:true,once:true})
 if(Math.abs(window.scrollY-baseline)<75)jumpLearn(target,true)
 const ready=document.readyState==='complete'?Promise.resolve():new Promise(r=>window.addEventListener('load',r,{once:true}))
 ready.then(()=>document.fonts.ready).then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(here===nowPath()&&!touched&&document.getElementById(target))jumpLearn(target,true)
 window.removeEventListener('wheel',stop);window.removeEventListener('touchstart',stop)
 })))
 }
 trackReading()
 })
}
function holdWork(b){
 let hidden=b.getAttribute('aria-pressed')!=='true';
 $$('.lessonSolution').forEach(d=>d.open=!hidden);
 b.setAttribute('aria-pressed',String(hidden))
 b.innerHTML=I(hidden?'Eye':'EyeOff',16)+(hidden?'显示全部例解':'先隐藏例解')
}
function unitArticle(u){
 let refs=NIDX.filter(n=>n.target===u.id),pname=u.origin==='lecture'?u.ref+(['定理4.2.3','例3.8.8'].includes(u.ref)?' · 第 '+u.page+' 页':''):u.ref
 let notes=refs.length&&!u.ref.startsWith('笔记例')?`<small class="dualsource">笔记 ${refs.map(n=>n.ref).join('、')}</small>`:''
 let sectionEnd=`<div class="unitCheck">${I('Lightbulb',18)}<div>${P(u.check)}${u.response?foldAnswer('核对追问的答案',P(u.response),'CircleHelp','response'):''}</div></div>`
 return `<section class="teach-unit ${u.example?'worked-unit':'knowledge-unit'}" id="${u.id}" data-readstop>
 <div class="unit-meta"><span>${I(u.example?'PenLine':'BookOpen',15)}${pname}</span>${notes}${films.entry(u.id)}${saveBtn(u.id)}</div>
 <h2>${M(u.title)}</h2>
 ${u.example?P(u.body[0])+workout(u.body.slice(1),sectionEnd):paras(u.body)+sectionEnd}
 <div class="unit-bottom">${levelControls(u)}${workLink('concept','回到本节路线','backUnit')}</div></section>`
}
function workout(arr,more=''){
 return `<details open class="lessonSolution"><summary>${I('ListOrdered',17)}分步解答${I('ChevronDown',16)}</summary><div>${steps(arr)}${more}</div></details>`
}
function foldAnswer(title,contents,ic='Lightbulb',cls=''){
 return `<details class="answer ${cls}"><summary>${I(ic,17)}<span>${title}</span>${I('ChevronDown',16)}</summary><div>${contents}</div></details>`
}
function drillDone(key){let done=!!S.drill[key];return B('drill',I(done?'CircleCheck':'Circle',16)+(done?'已完成':'标记完成'),'btn small '+(done?'subtle':''),key,`aria-pressed="${done}"`)}
function drillRow(r,inside=false){
 let key=dKey(r)
 return `<article class="drillrow ch${r.chapter}" id="${key}"><header><span class="pill">习题${cn[r.chapter]} · ${r.no}</span>${r.errata?'<span class="pill warn">含核对说明</span>':''}<h3>${M(r.title)}</h3>${saveBtn(key)}</header>
 ${P(r.stem||r.guide)}
 ${r.stem?foldAnswer('先看提示',P(r.guide))+foldAnswer('完整解法与结论',steps(r.steps)+`<div class="answerbar"><b>结论</b>${P(r.answer)}</div>`+(r.errata?`<div class="callout caution">${I('TriangleAlert',18)}<div><b>核对题设</b>${P(r.errata)}</div></div>`:''),'BookOpenCheck','solveFull'):''}
 <div class="actions">${drillDone(key)}${!inside&&r.lid?A('lesson/'+r.lid,'学习 · '+ls(r.lid).title,'textlink drillLink'):''}${!inside?docLink(5,r.page,'原页 '+r.page+(r.end!==r.page?'–'+r.end:'')):''}</div></article>`
}
function examInside(q,l){
 return `<article class="drillrow ch${q.chapter}" id="in${q.id}"><header><span class="pill">${label(q)} · ${q.points} 分</span><small>${q.links[0]===l.id?'本节主考':'关联应用'}</small><h3>${M(q.topic)}</h3>${saveBtn(q.id)}</header>
 ${P(q.stem)}${foldAnswer('先看提示',P(q.hint))}
 ${foldAnswer('完整解析与核对要点',steps(q.steps)+`<div class="answerbar"><b>参考答案</b>${P(q.answer)}</div>`+
 (q.rubric?.length?`<h4>作答后逐项核对</h4><ul class="inrubric">${q.rubric.map(s=>`<li>${M(s)}</li>`).join('')}</ul>`:'')+
 `<div class="unitCheck">${I('Lightbulb',18)}<div>${P(q.pitfall)}</div></div>`+(q.correction?`<div class="callout caution">${I('TriangleAlert',16)}<div><b>原资料核对</b>${P(q.correction)}</div></div>`:''),'BookOpenCheck','solveFull')}
 <div class="actions">${A('examq/'+q.id,I('PencilLine',16)+(rec(q.id)?'查看作答记录':'作答与评分'),'btn small')}${rec(q.id)?`<small>最近得分 ${rec(q.id).pts} / ${rec(q.id).max}</small>`:''}</div></article>`
}
function lessonPage(id){
 let l=ls(id);if(!l)return
 S.last=id;save()
 let variant=drills2.find(v=>v.lid===id),c=CH[l.ch],arr=byCh(l.ch),pos=arr.indexOf(l),idx=LS.indexOf(l),prev=LS[idx-1],next=LS[idx+1],related=lRelated(l).sort((a,b)=>Number(b.links[0]===id)-Number(a.links[0]===id)||b.year-a.year),lab=labBy(l.lab)
 let parts=unitFor(l),ideas=parts.filter(u=>!u.example),ex=parts.filter(u=>u.example),drills=drillsFor(l),mainExam=related.filter(q=>q.links[0]===id),focus=l.focus
 let labOpen=!!lab
 let counts=[[ideas[0]?.id||'recap','BookOpen',ideas.length,'知识点'],[ex[0]?.id||'method','PencilLine',exCount(l),'例题'],['check','ListChecks',l.tests.length,'自测'],['related','ScrollText',related.length,'关联真题'],['drillwork','NotebookText',drills.length,'笔记习题']]
 let intro=`<section class="card reader lesson-lead" id="concept" data-readstop>
 <div class="spread"><h2>${I('Waypoints',20)}本节学习路线</h2>${B('holdWork',I('EyeOff',16)+'先隐藏例解','textlink hide-examples','','aria-pressed="false"')}</div>
 ${focus?`<ul class="objectives">${focus.skills.map((x,i)=>`<li>${I('Check',16)}<span>${M(x)}</span></li>`).join('')}</ul>`:`<div class="quick-goals">${parts.slice(0,4).map(u=>workLink(u.id,I('Check',16)+M(u.title))).join('')}</div>`}
 <div class="opening"><h3>${M(l.why)}</h3>${P(l.feel)}</div>${miniCase(l)}${termSummary(l)}${lessonTrail(l,prev,next)}</section>`
 let labUnit=lab?`<div class="lesson-lab" id="experiment" data-readstop><div class="inlab"><div><i>${I('FlaskConical',20)}</i><span><strong>${lab.name}</strong><small>${lab.desc}</small></span></div>${B('trylab',labOpen?'收起实验':'动手试试','btn small',l.lab)}</div><div id="inlineExperiment" ${labOpen?'':'hidden'}>${labOpen?`<div id="labRoot" data-lab="${l.lab}"></div>`:''}</div></div>`:''
 const handleExam=mainExam.length?`这三份试卷中有 ${mainExam.length} 道题主要考查本节${related.length>mainExam.length?'，另有 '+(related.length-mainExam.length)+' 道题用到相关方法':''}。`:related.length?'在所给三份试卷中，这部分主要作为其他题目的解题工具。':'所给三份试卷中暂未对应到独立试题。下面的练习用来检验方法，考试范围以课程要求为准。'
 let realLinks=`<div class="examfacts"><span>${I('CalendarDays',16)}2023–2025</span><p>${handleExam}</p>${related.length?`<div class="examchips">${related.map(q=>workLink('in'+q.id,label(q)+' '+q.topic,'examtag')).join('')}</div>`:''}</div>`
 return `<div class="ch${l.ch} lesson-deep">
 <div class="lesson-head"><div class="spread"><span class="eyetag">${A('chapter/'+l.ch,chName(l.ch)+' · '+c.name)}<span class="sep">/</span>${l.sec} ${c.secs[l.sec.split('.')[1]-1]}</span><div class="inline">${saveBtn(id,true)}${iconBtn('note','NotebookPen','添加笔记',id)}${iconBtn('print','Printer','打印本节')}</div></div>
 <h1>${l.title}</h1><div class="lessonCounts">${A(classroom.path(l),I('PlayCircle',17)+'看动画讲解','learnJump lCount enter-text')}${workLink(parts[0].id,I('BookOpenText',16)+'阅读正文','lCount enter-text')}${counts.filter(([a,b,n])=>n).map(([t,ic,n,label])=>workLink(t,I(ic,16)+`<span>${n} ${label==='知识点'?'个':'道'}${label}</span>`,'lCount')).join('')}${lab?workLink('experiment',I('FlaskConical',16)+'互动实验','lCount'):''}${A('recall/'+id,I('PanelsTopLeft',16)+'闭卷回忆','learnJump lCount rec-jump')}</div></div>
 <div class="mobile-contents">${B('unitMenu',I('ListTree',18)+'本节目录','textlink')}${termButton(l)}${workLink(parts[0].id,'正文')}${workLink('examway','考点')}${workLink('check','自测')}${workLink('finish','完成')}</div>
 <div class="twocol learning">
 <article class="contentcol">
 ${intro}
 ${parts.length?`<div class="card course-reader">${parts.map(u=>unitArticle(u)).join('')}</div>`:''}
 <section class="card reader" id="recap" data-readstop><h2>${I('SquareFunction',21)}把本节串起来</h2><div class="keymath">${form(l)}</div>${paras(l.expl)}
 ${labUnit}${['310','311','313'].includes(l.id)?A('case/power',I('Route',17)+'同一个矩阵，比较三种求幂方法','textlink triplelink'):''}</section>
 <section class="card reader" id="method" data-readstop><h2>${I('ListOrdered',21)}解题方法</h2>${steps(l.how)}
 <div class="worked"><div class="eyetag">随堂例题</div>${films.entry('method'+l.id,'看这题的动画')}${P(l.ex)}${workout(l.solution)}${quickLevel('method',l)}</div>
 <div class="callout caution">${I('TriangleAlert',19)}<div><b>容易出错的地方</b>${P(l.risk)}</div></div></section>
 <section class="card reader" id="examway" data-readstop><h2>${I('Target',21)}考点拆解</h2>
 ${focus?`<h3>${M(focus.title)}</h3>${P(focus.tip)}${realLinks}<div class="worked"><div class="eyetag">考法练习 · 自编</div>${films.entry('examway'+l.id,'看这题的动画')}${P(focus.stem)}${workout(focus.steps)}${quickLevel('examway',l)}</div>`:realLinks}</section>
 <section class="card reader" id="check" data-readstop><div class="spread"><h2>${I('CircleCheckBig',21)}随堂自测</h2><small id="lessonScore">${lessonScore(l)}</small></div>
 ${l.tests.map((q,i)=>`<div class="checkitem" id="q${q.id}">${microQuestion(q,i)}</div>`).join('')}
 ${variant?`<div class="spread varlesson"><small>把这个方法用在另一组数上</small>${A('train/'+variant.id,I('Dices',17)+'变式计算 · '+variant.title,'btn small')}</div>`:''}
 </section>
 ${related.length?`<section class="card reader inner-drills" id="related" data-readstop><h2>${I('ScrollText',21)}历年真题 <small>${related.length} 道</small></h2><p class="helpnote">先在纸上作答，再展开解析。需要记录分数时可进入单题作答。</p>${related.map(q=>examInside(q,l)).join('')}</section>`:''}
 ${drills.length?`<section class="card reader inner-drills" id="drillwork" data-readstop><h2>${I('NotebookText',21)}笔记习题 <small>${drills.length} 条</small></h2>${drills.map(d=>drillRow(d,true)).join('')}</section>`:''}
 <section id="lesson-note" data-readstop class="card reader"><div class="spread"><h2>${I('NotebookPen',20)}我的笔记</h2><small id="noteState">自动保存在本机</small></div><textarea data-note="${id}" rows="4" aria-label="本节笔记" placeholder="合上解法，写下为什么成立、用到哪些条件、哪里需要反例…">${esc(S.notes[id]||'')}</textarea>
 <details class="sourcelines"><summary>本节来源与原页对照 ${I('ChevronDown',14)}</summary><div class="actions">${refsFor(l)}${l.ch?A('library/index'+l.ch,'课件编号','textlink'):''}${A('library/notes'+l.ch,'笔记正文编号','textlink')}</div><p>原页只用于核对符号、图示与印刷差异。随堂题及考法练习按本节内容编写。</p></details></section>
 <div id="finish" data-readstop class="card nextcard"><div class="eyetag">${next?'接下来想一想':'学完四章以后'}</div>${P(l.bridge)}<div class="actions">${B('read',I(S.read[id]?'CheckCheck':'Check',17)+(S.read[id]?'已读 · 撤销':'标记已读'),'btn',id)}${next?B('next',I('BookOpen',17)+(next.ch===l.ch?'完成并读下一节':'进入'+chName(next.ch)),'btn primary',id):B('next','完成并查看学习记录','btn primary',id)}${A('scope/'+l.ch,'核对考点','textlink')}${A('case/mix/'+l.ch+'/'+l.sec.replace('.','_'),'本节的综合应用','textlink')}</div></div>
 <div class="lessonprevnext">${prev?A('lesson/'+prev.id,`<small>上一节</small>${prev.title}`):'<span></span>'}${next?A('lesson/'+next.id,`<small>下一节</small>${next.title}`):''}</div>
 </article>
 <aside class="rightcol"><div class="pin"><div class="card readpin"><div class="spread pinhead"><h3>本节目录</h3><small>已掌握 <span data-learned>${assessFor(l).filter(readOK).length} / ${assessFor(l).length}</span></small></div>${asideIndex(l)}
 <div class="pin-foot">${A('chapter/'+l.ch,I('BookOpen',16)+'本章目录','textlink')}${termButton(l,true)}</div></div></div></aside>
 </div></div>`
}
function originalEntry(u){
 return `<div class="originalentry ch${u.ch}">${A(unitLink(u),`<b>${u.ref}</b><span>${M(u.title)}</span>`,'entryJump')}
 <div class="actions">${A(unitLink(u),I('BookOpenText',15)+'阅读'+(u.example?'题面与解法':'完整讲解'),'textlink')}<small>${ls(u.lid).title} · 第 ${u.page} 页</small>${['例3.5.5','例3.6.3','例3.7.2'].includes(u.ref)?A('case/power','一题三解','textlink'):''}</div></div>`
}
function noteIndex(base,ch){
 return base+`<div class="filters refilters"><select id="ntChapter" aria-label="笔记正文所属章节"><option value="">全部章节</option>${CH.map(c=>`<option value="${c.id}" ${c.id===ch?'selected':''}>${chName(c.id)}</option>`).join('')}</select><select id="ntKind" aria-label="笔记条目类型"><option value="">全部类型</option>${['定义','定理','推论','命题','引理','例'].map(k=>`<option value="${k}">${k==='例'?'例题':k}</option>`).join('')}</select><input id="ntQuery" type="search" placeholder="笔记原编号、概念或页码" aria-label="检索笔记内容"><small id="ntNum"></small></div>
 <p class="helpnote">复习笔记将预备知识列为第一章，本表按网页的课程章节归类，保留笔记原编号。笔记与课件重合的地方合并讲解，点击任一标题直接读正文。</p><div id="ntList" class="card grouped"></div>`
}
function filterNotes(){
 const c=$('#ntChapter').value,k=$('#ntKind').value,q=$('#ntQuery').value.trim().normalize('NFKC').replace(/\s+/g,'').replace('例题','例')
 const list=NIDX.filter(n=>(c===''||n.ch===+c)&&n.ref.startsWith(k)&&(!q||n.ref.includes(q)||n.page===+q||normStr(n.title+ls(n.lid).title).includes(normStr(q))))
 $('#ntNum').textContent='共 '+list.length+' 条'
 $('#ntList').innerHTML=list.length?list.map(n=>`<div class="originalentry ch${n.ch}">${A(noteLink(n),`<b>${n.ref}</b><span>${M(n.title)}</span>`,'entryJump')}<div class="actions">${A(noteLink(n),I('BookOpenText',15)+'阅读讲解','textlink')}<small>笔记第 ${n.page} 页 · ${ls(n.lid).title}</small></div></div>`).join(''):empty('SearchX','没有匹配的笔记编号','请换用页码或较短的关键词。')
}
let currentScope='all'
function scopePage(v){
 const c=v!=null&&/^[0-4]$/.test(v)?+v:null,parts=UNIT.filter(u=>c===null||u.ch===c)
 currentScope=['all','exam','review','wrong','unread','pass'].includes(args[1])?args[1]:'all'
 const classPool=c===null?LS:byCh(c)
 return pageHead('考点清单','点知识点看定理和推导，点例题看完整演算。每条都可以单独自评。',A('progress',I('ChartSpline',18)+'学习记录','btn'))+
 `<div class="card scopeintro"><div class="scope-top">${[[parts.filter(u=>!u.example).length,'知识详解','BookOpen'],[classPool.reduce((s,l)=>s+exCount(l),0),'讲解例题','PenLine'],[classPool.reduce((s,l)=>s+l.tests.length,0),'随堂自测','ListChecks'],[c===null?EX.length:examsOf(c).length,'主考真题','ScrollText']].map(([n,t,ic])=>`<div>${I(ic,18)}<span>${t}</span><b>${n}</b></div>`).join('')}</div>
 <p>按题号核对 2023、2024、2025 三份资料。每题只计入一个主考小节，涉及的其他小节列作关联。考法练习按讲义编写，未标为真题的内容不代表曾经考过。</p>
 <div class="scope-src"><small>全课材料</small>${[['library/index',DATA.entries.length,'课件条目'],['library/notes',NIDX.length,'笔记正文条目'],['library/drills',DR.length,'笔记习题'],['exam/topics',EX.length,'真题']].map(([u,n,t])=>A(u,t+' '+n,'textlink')).join('')}</div></div>`+
 chapterTabs('scope',c===null?undefined:v)+
 `<div class="scope-filters"><div class="actions">${[['all','全部'],['exam','有真题'],['review','再复习'],['wrong','有错题'],['unread','还未读'],['pass','自测通过']].map(([key,t])=>B('scopeFilter',t,'chip '+(currentScope===key?'active':''),key,`aria-pressed="${currentScope===key}"`)).join('')}</div><input id="scopeText" placeholder="查知识点、考题或编号" aria-label="筛选考点" type="search"></div>
 <div id="scopelist" data-ch="${c??''}"></div>`
}
function scopeFilter(key,button){
 currentScope=key
 for(let el of $$('[data-act="scopeFilter"]')){el.classList.toggle('active',el===button);el.setAttribute('aria-pressed',String(el===button))}
 filterScope()
}
const scopeUnit=u=>`<span class='ff-pair'>${A(unitLink(u),`<i data-statusunit="${u.id}">${levelTag(u)}</i>${M(u.anchor==='method'?'随堂例题':u.title)}`,'sc-unit')}${films.entry(u.id,'动画')}</span>`
function filterScope(){
 let node=$('#scopelist');if(!node)return;
 const c=node.dataset.ch,words=$('#scopeText').value.trim().split(/\s+/).map(normStr).filter(Boolean)
 let pool=c===''?LS:byCh(c)
 let lessons=pool.filter(l=>{
 const us=assessFor(l),rl=lRelated(l)
 if(currentScope==='review'&&!us.some(revisit))return false
 if(currentScope==='wrong'&&![...l.tests,...rl].some(q=>rec(q.id)&&!rec(q.id).ok))return false
 if(currentScope==='unread'&&S.read[l.id])return false
 if(currentScope==='pass'&&!done(l))return false
 if(currentScope==='exam'&&!rl.length)return false
 if(!words.length)return true
 const text=normStr([l.title,l.sec,l.tags,l.focus?.title,...(l.focus?.skills||[]),...us.map(u=>u.title+u.ref+u.brief),...rl.map(q=>label(q)+q.topic),...drillsFor(l).map(d=>d.title)].join(' '))
 return words.every(w=>text.includes(w))
 })
 const cols=CH.filter(c=>lessons.some(l=>l.ch===c.id))
 node.innerHTML=lessons.length?cols.map(c=>`<section class="sc-block ch${c.id}">${section(chName(c.id)+(c.id?' · '+c.name:''),`<div class="actions">${A('recall/'+c.id,'本章闭卷回忆','textlink')}${A('chapter/'+c.id,'本章目录','textlink')}</div>`)}
 <div class="card scope-group">${lessons.filter(l=>l.ch===c.id).map(scopeLesson).join('')}</div></section>`).join(''):empty('ClipboardCheck','当前没有匹配的小节',currentScope==='review'?'在任意详解下标记「再复习」，就能集中查看。':'试试其他章节、状态或关键词。',A('scope','回到全部考点','btn'))
}
function scopeLesson(l){
 const units=assessFor(l).filter(u=>currentScope!=='review'||revisit(u)),related=lRelated(l),dl=drillsFor(l),n=units.filter(readOK).length,
 known=units.filter(u=>!u.example),worked=units.filter(u=>u.example&&u.anchor!=='examway')
 const row=(a,b)=>b?`<div class="scope-row"><b>${a}</b><div>${b}</div></div>`:''
 return `<article class="scope-lesson"><header>${A('lesson/'+l.id,stateIcon(l)+`<span>${l.sec}　${l.title}</span>`)}<small>${currentScope==='review'?units.length+' 条待复习':'掌握 '+n+' / '+units.length}</small></header>
 ${row('知识点',known.map(scopeUnit).join(''))}${row('例题',worked.map(scopeUnit).join(''))}
 ${row('考法',units.filter(u=>u.anchor==='examway').map(scopeUnit).join(''))}
 ${currentScope==='review'?'':row('真题',related.map(q=>A('lesson/'+l.id+'/in'+q.id,label(q)+' · '+q.topic+(q.links[0]!==l.id?'（关联）':''),'sc-unit')).join('')||'<small>所给试卷暂未对应到本节</small>')}
 <div class="sc-tools">${A(classroom.path(l),I('PlayCircle',16)+'动画讲解','textlink')}${A('lesson/'+l.id+'/check',I('ListChecks',16)+'自测 '+l.tests.filter(q=>rec(q.id)?.ok).length+' / '+l.tests.length,'textlink')}${A('recall/'+l.id,'闭卷回忆','textlink')}${dl.length?A('lesson/'+l.id+'/drillwork','笔记习题 '+dl.length+' 条','textlink'):''}${l.lab!=='0'?A('lesson/'+l.id+'/experiment','互动实验','textlink'):''}</div></article>`
}
function quickLevel(k,l){
 const u=unitBy(k+l.id)
 return `<div class="unit-bottom">${levelControls(u)}${saveBtn(u.id)}</div>`
}
function lessonTrail(l,prev,next){
 const topic=CH[l.ch].secs[+l.sec.split('.')[1]-1]
 const where=curr=>A('lesson/'+curr.id,esc(curr.title))
 return `<details class="lesson-connect"><summary>${I('Network',17)}这节与前后内容怎么连起来${I('ChevronDown',16)}</summary><div class="pathsteps">
 ${prev?`<div><span>承接</span><div>${where(prev)}${P(prev.bridge)}</div></div>`:''}
 <div><span>本节</span><div>${A('map/'+l.ch+'/'+l.sec.split('.')[1],esc(topic)+' · 查看知识图谱')}${P(l.focus.tip)}</div></div>
 ${next?`<div><span>后续</span><div>${where(next)}${P(l.bridge)}</div></div>`:''}</div></details>`
}
function reviewPath(q,back){return 'lesson/'+q.lesson+'/'+q.target+'/'+q.id+'/'+back}
function reviewPrompt(q,quiz){
 let l=ls(q.lesson),label=unitBy(q.target)?.title||({method:'解题方法与演算',examway:l.focus.title,recap:l.title})[q.target]
 let title=I('BookOpen',16)+'复习 · '+M(label)
 return `<div class="reviewprompt">${quiz?A(reviewPath(q,'practice'),title,'textlink'):B('qRead',title,'textlink',q.id)}</div>`
}
function questionAnchor(q,back){
 let el=document.getElementById(q.target);if(!el)return
 $$('.reading-return').forEach(n=>n.remove())
 let n=ls(q.lesson).tests.indexOf(q)+1
 let go=back==='class'?A(classroom.path(ls(q.lesson)),I('Undo2',16)+'回到动画课堂','textlink'):back==='practice'?A('practice',I('Undo2',16)+'回到练习','textlink'):back==='saved'?A('saved',I('Undo2',16)+'回到错题','textlink'):B('qBack',I('Undo2',16)+'回到第 '+n+' 题','textlink',q.id)
 let tip=`<div class="reading-return"><span>${I('Target',17)}随堂自测 · 第 ${n} 题</span>${go}</div>`
 el.insertAdjacentHTML('afterbegin',tip);el.insertAdjacentHTML('beforeend',tip)
}


// 闭卷回忆
const recallSet=()=>S.sessions.recitation, recallLedger=()=>S.sessions.sayback||{}, kCount=()=>STUDY.filter(u=>!u.example).length
function recallLaunch(l){
 let s=recallSet(),target=l==null?'recall':'recall/'+l
 return `<div class="card rec-intro"><span class="rec-ico">${I('PanelsTopLeft',23)}</span><div><h3>闭卷回忆</h3>
 <p>试着说出条件、推导和反例，或独立做一道例题。${l==null?'全课有 '+kCount()+' 个知识点和 '+(STUDY.length-kCount())+' 道讲解例题。':''}</p></div>
 <div class="actions">${s&&!s.end?A('recall/go','继续上次','textlink'):''}${A(target,'选择范围','btn small')}</div></div>`
}
function recallPage(v){
 let s=recallSet(),live=v==='go'&&s
 if(live)return s.end?recResults(s):recPlay(s)
 let focus=ls(v),ch=focus?focus.ch:/^[0-4]$/.test(v)?+v:''
 const subset=ch===''?LS:byCh(ch)
 return pageHead('闭卷回忆','先在纸上写或口头讲，再展开推导和解答。你来判断是否掌握，客观题分数单独记录。',A('scope',I('ClipboardCheck',17)+'考点清单','btn'))+
 `${s&&!s.end?`<div class="resume-row card"><div><small>上次回忆 · 已评 ${Object.keys(s.grades).length} / ${s.ids.length}</small><h3>${esc(s.title)}</h3></div>${A('recall/go','继续回忆','btn primary')}</div>`:''}
 <section class="rec-choose card">
 <div class="rec-head"><span class="rec-ico">${I('PanelsTopLeft',23)}</span><div><h2>这一轮想检验什么？</h2><p>每张卡都有完整的参考讲解。草稿与自评自动保存。</p></div></div>
 <div class="rec-pickers">
 <label>章节<select id="recCh"><option value="">全部章节</option>${CH.map(c=>`<option value="${c.id}" ${ch===c.id?'selected':''}>${c.id?chName(c.id)+' · ':''}${c.name}</option>`).join('')}</select></label>
 <label>小节<select id="recLesson">${recLessonOptions(subset,focus?.id)}</select></label>
 <label>内容<select id="recType"><option value="all">知识点与例题</option><option value="know">讲出概念与推导</option><option value="ex">独立完成例题</option></select></label>
 <label>状态<select id="recStatus"><option value="all">所有状态</option><option value="new">还没闭卷检查</option><option value="later" ${v==='later'?'selected':''}>标记为再复习</option><option value="mark">收藏的条目</option><option value="weak">自测做错的知识点</option></select></label>
 </div>
 <div class="rec-pick-bottom"><div><strong id="recCount" aria-live="polite"></strong>${s&&!s.end?'<p>新题单将替换当前轮次，过去的自评和草稿仍保留。</p>':'<p>建议每次选一个小节，分段完成。</p>'}</div><div id="recActions" class="actions"></div></div>
 </section>
 ${section('闭卷检查记录',A('progress','查看学习记录','textlink'))}
 <div class="card grouped">${CH.map(c=>recChapter(c)).join('')}</div>
 <p class="helpnote">只有展开讲解后主动做出的闭卷自评记在这里。阅读时点击「我会了」会更新考点清单，不会增加闭卷检查数。</p>`
}
function recLessonOptions(subset,sel){return '<option value="">全部小节</option>'+subset.map(l=>`<option value="${l.id}" ${sel===l.id?'selected':''}>${l.sec}　${esc(l.title)}</option>`).join('')}
function recChapter(c){
 const units=STUDY.filter(u=>u.ch===c.id),grades=recallLedger(),n=units.filter(u=>grades[u.id]?.lv).length,good=units.filter(u=>grades[u.id]?.lv===1).length
 return A('recall/'+c.id,`<div><small>已检查 ${n} / ${units.length} 条</small><h3>${c.name}</h3></div><div>${bar(good,units.length)}<small>复述或演算通过 ${good}　再练 ${n-good}</small></div><span>${I('ChevronRight',19)}</span>`,'quizrow ch'+c.id)
}
function recFilter(input){
 if(!$('#recCh'))return []
 let ch=$('#recCh').value
 if(input?.id==='recCh')$('#recLesson').innerHTML=recLessonOptions(ch===''?LS:byCh(+ch))
 let lid=$('#recLesson').value,cat=$('#recType').value,st=$('#recStatus').value,marked=recallLedger()
 let weak=new Set(QS.filter(q=>rec(q.id)&&!rec(q.id).ok).map(q=>['method','examway'].includes(q.target)?q.target+q.lesson:q.target))
 let items=LS.filter(l=>(ch===''||l.ch===+ch)&&(!lid||l.id===lid)).flatMap(assessFor).filter(u=>
 (cat==='all'||(cat==='ex')===u.example)&&
 (st==='all'||st==='new'&&!marked[u.id]?.lv||st==='later'&&revisit(u)||st==='mark'&&S.marked[u.id]||st==='weak'&&weak.has(u.id)))
 let n=items.length,k=items.filter(u=>!u.example).length
 $('#recCount').textContent=n?k+' 个知识点　'+(n-k)+' 道例题':'当前没有符合条件的条目'
 $('#recActions').innerHTML=n?B('recStart','顺序练 '+n+' 条','btn primary','all')+B('recStart',n>10?'随机抽 10 条':'打乱顺序','btn','mix'):B('recReset','清空筛选','btn')
 return items
}
function recStart(shuffle=false){
 const options=recFilter();if(!options.length)return
 let title=$('#recLesson').value?ls($('#recLesson').value).title:$('#recCh').value?CH[$('#recCh').value].name:'全课复习'
 recNew((shuffle?mix(options).slice(0,10):options).map(u=>u.id),title)
}
function recNew(ids,title){
 if(!ids.length)return;
 S.sessions.recitation={ids,index:0,title,grades:{},end:false,open:false,writing:{}}
 save();if(nowPath()==='recall/go')render();else goto('recall/go')
}
function recContent(u){
 let l=ls(u.lid),check=u.check?`<div class="unitCheck">${I('Lightbulb',19)}<div>${P(u.check)}${u.response?P(u.response):''}</div></div>`:''
 if(u.anchor==='method')return [l.ex,steps(l.solution)+`<div class="unitCheck">${I('TriangleAlert',18)}<div>${P(l.risk)}</div></div>`]
 if(u.anchor==='examway')return [l.focus.stem,steps(l.focus.steps)+`<div class="unitCheck">${I('Lightbulb',18)}<div>${P(l.focus.tip)}</div></div>`]
 if(u.example)return [u.body[0],steps(u.body.slice(1))+check]
 return [u.prompt,paras(u.body)+check]
}
function recPlay(s){
 let id=s.ids[s.index],u=unitBy(id),l=ls(u.lid),good=Object.values(s.grades).filter(x=>x===1).length,n=s.ids.length,num=Object.keys(s.grades).length
 const [quest,ans]=recContent(u),previous=recallLedger()[id]?.draft||'',current=s.writing?.[id]??(s.writing?false:true),draft=current?previous:''
 return `<section class="rec-play ch${l.ch}">
 <div class="spread rec-header"><div><span class="eyetag">${chName(l.ch)}　/　${esc(l.title)}</span><h1>${u.example?'独立演算':'闭卷复述'}</h1></div>${A('recall','暂停并离开','btn small')}</div>
 <div class="rec-progress"><b>第 ${s.index+1} / ${n} 条</b>${bar(num,n)}<small>已自评 ${num}　通过 ${good}</small></div>
 <section class="card rec-card"><div class="spread"><small>${u.ref}${s.grades[id]?s.grades[id]===1?' · 本轮已通过':' · 本轮需再练':''}</small>${saveBtn(id)}</div>
 <div class="rec-question">${P(quest)}</div>
 <label class="rec-drafthead" for="recDraft">草稿 <small>选填，自动保存本次输入</small></label>
 ${previous&&!current?'<details id="pastRec" class="lesson-connect"><summary>'+I('History',15)+'上次草稿'+I('ChevronDown',15)+'</summary><p style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(previous)+'</p></details>':''}
 <textarea id="recDraft" rows="3" maxlength="2500" placeholder="试着用自己的话说明理由，记下关键步骤或反例。也可以在纸上演算。">${esc(draft)}</textarea>
 <div class="spread rec-reveal">${B('recSee',I(s.open?'EyeOff':'Eye',17)+(s.open?'收起讲解':'展开讲解核对'),'btn '+(s.open?'':'primary'))}${s.index?B('recPrev','上一条','textlink'):''}</div>
 <div id="recSolution" ${s.open?'':'hidden'}>
 <h2>${M(u.title)}</h2>${ans}
 <div class="rec-rules"><b>给自己把关</b>${u.example?'是否独立列出了正确条件，算到结论，并能验算？':'能否不用原文说出前提、关键推理和结论？有没有遗漏适用范围？'}</div>
 <div class="actions rec-bottom">${B('recGrade',I('RotateCcw',17)+'还要再练','btn','-1')}${B('recGrade',I('CheckCheck',17)+(s.index===n-1?'掌握并看结果':'掌握，下一条'),'btn primary','1')}${films.entry(u.id)}${A(unitLink(u),'读完整小节','textlink')}</div>
 </div></section><p class="helpnote">自评会同步到考点清单。回到「闭卷回忆」可以从当前进度继续。</p></section>`
}
function recResults(s){
 const redo=s.ids.filter(id=>s.grades[id]!==1),n=s.ids.length,good=n-redo.length
 return pageHead('本轮回忆结果','以下结果来自你的闭卷自评。用随堂自测和真题作答继续检验。',A('recall','重新选题','btn'))+
 `<div class="card rec-choose"><div class="rec-head"><span class="rec-ico">${I('ClipboardCheck',24)}</span><div><h2>${esc(s.title)}</h2><p>本轮通过 ${good} / ${n} 条　还要再练 ${redo.length} 条</p></div></div>${bar(good,n)}
 <div class="actions rec-denouement">${redo.length?B('recAgain',I('RotateCcw',17)+'重做这 '+redo.length+' 条','btn primary'):''}${A('quiz','随堂自测','btn')}${A('scope','查看考点','textlink')}</div></div>
 ${section(redo.length?'回到这些讲解':'本轮已全部通过')}<div class="card grouped rec-list">${(redo.length?redo:s.ids).map(id=>savedUnit(unitBy(id))).join('')}</div>`
}
function recInput(b){
 if(['recCh','recLesson','recType','recStatus'].includes(b.id))recFilter(b)
 if(b.id==='recDraft'){
  let s=recallSet();if(!s)return
  let item=((S.sessions.sayback??={})[s.ids[s.index]]??={});
  (s.writing??={})[s.ids[s.index]]=true;item.draft=b.value;save()
 }
}
function recAct(a,v,b){
 let s=recallSet()
 if(a==='recStart')return recStart(v==='mix')
 if(a==='recReset'){for(let x of $$('.rec-pickers select'))x.selectedIndex=0;recFilter($('#recCh'));return}
 if(!s)return
 if(a==='recAgain')return recNew(s.ids.filter(id=>s.grades[id]!==1),s.title)
 if(a==='recPrev'){if(s.index>0)s.index--;s.open=false;save();render();return}
 if(a==='recSee'){
  let n=$('#recSolution');s.open=!s.open;n.hidden=!s.open;save()
  b.innerHTML=I(s.open?'EyeOff':'Eye',17)+(s.open?'收起讲解':'展开讲解核对')
  b.classList.toggle('primary',!s.open)
  if(s.open&&b.getBoundingClientRect().top>innerHeight*.55)b.scrollIntoView({block:'center'})
  return
 }
 if(a==='recGrade'&&s.open){
  const id=s.ids[s.index],item=((S.sessions.sayback??={})[id]??={})
  s.grades[id]=+v;item.lv=+v;item.at=Date.now();S.mastery[id]=+v
  if(s.index+1<s.ids.length)s.index++;else s.end=true
  s.open=false;save();render()
 }
}
function recCheck(d){
 let s=d.sessions.recitation,valid=x=>x===1||x===-1
 if(s&&(!Array.isArray(s.ids)||!s.ids.length||new Set(s.ids).size!==s.ids.length||s.ids.some(id=>!unitBy(id))||typeof s.title!=='string'||!Number.isInteger(s.index)||!s.ids[s.index]||!s.grades||Object.entries(s.grades).some(([key,value])=>!s.ids.includes(key)||!valid(value))))throw Error('闭卷回忆进度有误')
 if(s?.writing&&(typeof s.writing!=='object'||Object.entries(s.writing).some(([id,v])=>v!==true||!s.ids.includes(id))))throw Error('草稿标记有误')
 if(d.sessions.sayback&&Object.entries(d.sessions.sayback).some(([key,row])=>!unitBy(key)||!row||row.lv!=null&&!valid(row.lv)||row.draft!=null&&typeof row.draft!=='string'))throw Error('闭卷回忆草稿无法读取')
}


// 页面操作
function bindEvents(){
 window.addEventListener('hashchange',()=>render());
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(a&&a.getAttribute('href')!=='#content'){
   closeMod();if(a.getAttribute('href').slice(1)===nowPath()){e.preventDefault();render()}
  }
  if(e.target===$('#cover'))document.body.classList.remove('show-nav')
  if(e.target===$('#modal')&&(e.clientX<e.target.getBoundingClientRect().left||e.clientX>e.target.getBoundingClientRect().right||e.clientY<e.target.getBoundingClientRect().top||e.clientY>e.target.getBoundingClientRect().bottom))closeMod();
  const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
  const akey=b.dataset.act,v=b.dataset.v;
  switch(akey){
   case 'menu':document.body.classList.toggle('show-nav');break;
   case 'theme':S.theme=S.theme==='light'?'dark':'light';applyTheme();save();top();break;
   case 'close':closeMod();break;
   case 'shearwhy':mod('为什么体积没有变？',P('剪切把每个点 $(x,y,z)$ 移到 $(x+kz,y,z)$。每一层只发生平移，层的面积与高度都没变。')+tex('A=\\begin{bmatrix}1&0&k\\\\0&1&0\\\\0&0&1\\end{bmatrix},\\quad\\det A=1',true)+P('这是上三角矩阵，对角元之积恒为 1。它改变部分向量的长度、夹角，却保持体积。')+`<div class="actions">${A('lab/shear','进入剪切实验','btn primary')}${A('lesson/002','复习行列式','btn')}</div>`);break;
   case 'mark':S.marked[v]=!S.marked[v];save();$$('[data-act="mark"]').filter(el=>el.dataset.v===v).forEach(el=>el.outerHTML=saveBtn(v,el.classList.contains('btn')));if(route==='saved')render(true);toast(S.marked[v]?'已加入收藏':'已取消收藏');break;
   default: act(akey,v,b,e)
  }
 });
 document.addEventListener('input',e=>{
  const b=e.target;if(b.id==='heroRange')heroUpdate(b.value)
  else if(typeof onInput!=='undefined')onInput(b)
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')document.body.classList.remove('show-nav')
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
 })
}
function act(a,v,b,e){
 if(['recStart','recReset','recAgain','recPrev','recSee','recGrade'].includes(a))return recAct(a,v,b)
 switch(a){
  case 'read':S.read[v]=!S.read[v];save();render(true);return;
  case 'next':S.read[v]=true;save();let l=LS[LS.indexOf(ls(v))+1];goto(l?'lesson/'+l.id:'progress');return;
  case 'note':scrollToId('lesson-note',true);return;
  case 'scroll':scrollToId(v);return;
  case 'learnJump':jumpLearn(v);return;
  case 'qRead':{let q=qBy(v);if(q&&route==='film'){goto('lesson/'+q.lesson+'/'+q.target);return}if(q&&route==='class'){goto(reviewPath(q,'class'));return}if(q){questionAnchor(q,'lesson');jumpLearn(q.target)}return}
  case 'qBack':{let q=qBy(v);if(q){$$('.reading-return').forEach(n=>n.remove());jumpLearn('q'+q.id)}return}
  case 'master':changeMaster(v,b);return;
  case 'holdWork':holdWork(b);return;
  case 'storyTry':retryStory(v);return;
  case 'termBtn':openTerms(v);return;
  case 'miniCase':pickCase(b,v);return;
  case 'unitMenu':showUnitMenu();return;
  case 'scopeFilter':scopeFilter(v,b);return;
  case 'print':window.print();return;
  case 'pown':powChange(v);return;
  case 'flip':flash(v);return;
  case 'pick':gradeMicro(...v.split('~'));return;
  case 'retry':retryMicro(v);return;
  case 'beginQuiz':beginQuiz(v);return;
  case 'gotoQuiz':session().index=+v;save();render();return;
  case 'finishQuiz':finishQuiz();return;
  case 'finishSure':finishQuiz(true);return;
  case 'retrySet':redoSet();return;
  default:if(typeof moreAct!=='undefined')moreAct(a,v,b,e)
 }
}
function onInput(b){
 if(['termSearch','termGroup'].includes(b.id))refreshTerms()
 if(route==='recall')recInput(b)
 if(b.id==='mixRange')updateStoryArt()
 if(b.id==='scopeText')filterScope();
 if(b.id==='powRange')powChange(b.value);
 if(b.dataset.note){S.notes[b.dataset.note]=b.value;save();$('#noteState').textContent=storageOK?'已保存到本机':'未能保存，请导出记录'}
 if(b.id==='methodSelect')$('#methodResult').innerHTML=showMethod(+b.value)
 if(typeof inputExtra!=='undefined')inputExtra(b)
}
document.addEventListener('submit',e=>{
 let f=e.target;e.preventDefault();
 if(f.dataset.story){gradeStory(f);return}
 if(f.dataset.number){let [ctx,id]=f.dataset.number.split('~');gradeMicro(ctx,id,f.elements.namedItem('number').value)}
 if(typeof submitExtra!=='undefined')submitExtra(f)
});
function moreAct(a,v,b,e){
 assignment(a,v,b);vAction(a,v)
 if(typeof libraryAct!=='undefined')libraryAct(a,v,b,e)
 if(typeof labAct!=='undefined')labAct(a,v,b,e)
}
function inputExtra(b){
 exInput(b);vInput(b)
 if(typeof libInput!=='undefined')libInput(b)
 if(typeof labInput!=='undefined')labInput(b)
}
function submitExtra(f){
 if(f.dataset.variant)vSubmit(f.dataset.variant)
 if(f.dataset.score)scoreWritten(f.dataset.score,Number(f.elements.namedItem('points').value))
 if(typeof libSubmit!=='undefined')libSubmit(f)
}
let fitTick=0;
function fitMath(){
 cancelAnimationFrame(fitTick);
 fitTick=requestAnimationFrame(()=>{
  let slots=$$('.formula,.imath').filter(n=>n.clientWidth);
  for(let n of slots){n.style.removeProperty('--math-scale');n.classList.remove('panmath')}
  let scales=slots.map(n=>n.clientWidth+2<n.scrollWidth?Math.max(.82,Math.min(1,(n.clientWidth-5)/n.scrollWidth)):1)
  slots.forEach((n,i)=>{if(scales[i]<1)n.style.setProperty('--math-scale',scales[i])})
  let pan=slots.filter(n=>n.clientWidth+2<n.scrollWidth);
  for(let n of pan){n.classList.add('panmath');n.setAttribute('title','左右滑动查看完整公式');n.tabIndex=0}
  for(let n of slots)if(!n.classList.contains('panmath')){n.removeAttribute('title');n.removeAttribute('tabindex')}
 })
}
const watchMath=new MutationObserver(rows=>{
 if(rows.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches('.imath,.formula')||n.querySelector('.imath,.formula')))))fitMath()
})
for(let n of [$('#content'),$('#modal')])watchMath.observe(n,{childList:true,subtree:true});
document.addEventListener('toggle',fitMath,true);
window.addEventListener('resize',fitMath);window.addEventListener('load',()=>document.fonts.ready.then(fitMath));
let paperExpand=[];
window.addEventListener('beforeprint',()=>{paperExpand=$$('.arc-page details.answer:not([open]),.page-lesson .caseAnswer:not([open]),.page-lesson details.answer:not([open]),.page-lesson .lessonSolution:not([open])');paperExpand.forEach(n=>n.open=true)})
window.addEventListener('afterprint',()=>{paperExpand.forEach(n=>n.open=false);paperExpand=[]})


// GitHub Pages uses relative asset paths so a project subdirectory also works.
const GH_HOME='https://github.com/ZiQuanWW/BUAA-2026-Matrix-Theory'
const GH_SOURCE='https://github.com/taotaoboom/buaa-matrix-theory'
const GH_PAGES='https://ziquanww.github.io/BUAA-2026-Matrix-Theory/'
const GH_OFFLINE='offline/矩阵理论·交互学习手册.html'
const ghAnchor=(url,label,cls='textlink')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`
function bookPath(i){return (i<=4?'PPT/':'buaa-matrix-theory/')+DOC[i-1].name}
function handbookLink(){
 return offline()?ghAnchor(GH_PAGES,'打开在线版','btn small'):`<a class="btn small" href="${GH_OFFLINE}" download="矩阵理论·交互学习手册.html">${I('Download',16)}下载离线版</a>`
}
function sourcesFooter(){
 return `<footer class="source-foot"><div><b>北航矩阵理论与应用 Ⅰ</b><span> · 2026 年课程复习</span></div>
 <div class="gh-source-line">${A('library/source','资料与来源','textlink')}${ghAnchor(GH_HOME+'/tree/main/PPT','2026 年课程 PPT')}${ghAnchor(GH_SOURCE,'taotaoboom/buaa-matrix-theory')}${ghAnchor(GH_HOME,'GitHub 仓库')}${handbookLink()}</div></footer>`
}
function publicSources(){
 return `<section class="card public-sources"><div class="spread"><h2>资料来源</h2>${handbookLink()}</div>
 <p>四章讲解按北航《矩阵理论与应用 Ⅰ》${ghAnchor(GH_HOME+'/tree/main/PPT','2026 年课程 PPT')} 编排。第一章公开版第 2、3 页已移除课程群二维码，原页码不变。</p>
 <p>复习笔记、往年题与补充资料来自 ${ghAnchor(GH_SOURCE,'taotaoboom/buaa-matrix-theory')}。网页的串讲、互动实验和自测按课程内容另行编写。${ghAnchor(GH_HOME+'#readme','查看仓库与复习说明')}</p></section>`
}
function publicExtras(){
 const list=[
 ['2025矩阵理论期末试卷+答案.pdf','2025 年另一份试卷和答案','共 6 页，与题库中的 2025 年试题不同。'],
 ['2017-2021期末考试真题.pdf','2017—2021 年期末试题','共 44 页，采用原仓库可正常阅读的历史版本。'],
 ['2025届矩阵理论复习重点.png','2025 届复习重点','可用来对照遗漏，考试范围以本学期通知为准。'],
 ['[考试大纲]矩阵理论与应用 I.pdf','《矩阵理论与应用 Ⅰ》考试大纲','原仓库所附大纲，供了解章节关系和题型。'],
 ['笔记可编辑Latex.zip','复习笔记的 LaTeX 源文件','需要修改或重新排版笔记时可下载。']]
 return section('补充资料',ghAnchor(GH_SOURCE,'上游原仓库'))+
 `<div class="card gh-extras">${list.map(([file,title,tip])=>{
  let path='buaa-matrix-theory/'+encodeURIComponent(file)
  return `<div><div><h3>${title}</h3><p>${tip}</p></div>${ghAnchor((offline()?GH_PAGES:'./')+path,file.endsWith('.zip')?'下载 ZIP':file.endsWith('png')?'查看图片':'打开 PDF','btn small')}</div>`
 }).join('')}</div><p class="helpnote">这五份补充资料不计入网页题库和得分。${offline()?'打开补充资料或访问 GitHub 需要联网，六份核心资料已随单文件保存。':''}</p>`
}

const classFrame=window.createMatrixBoard({LabDefs,labDefaults,plot,artLab,labBox,labTable,add,mul,arrow,line,txt,dot,poly,plane,range,sample,dash,dim,ink,blue,aqua,orange,lilac,quiet,round,turn,trig,deg,textAt});
const classroom=window.createClassroom({LS,CH,EX,frame:classFrame,I,A,M,P,tex,esc,unitFor,unitLink,steps,examInside,microQuestion,lessonScore,getState:()=>S,save,fitMath});
const fig=window.createFilmFigures({svg,add,mul,line,dot,path,poly,txt,sample,dash,dim,blue,aqua,orange,lilac,ink,arrow});
const films=window.createUnitFilms({LS,CH,I,A,M,P,tex,esc,assessFor,unitLink,saveBtn,levelControls,normStr,save,getState:()=>S,fig,microQuestion,lessonScore});
boot();
})();
