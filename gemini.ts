@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@100..900&display=swap');
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@theme {
  --font-serif: "Cormorant Garamond", serif;
  --font-sans: "Inter", sans-serif;
  
  --color-earth-50: #fdfcfb;
  --color-earth-100: #f7f3ef;
  --color-earth-200: #eee7de;
  --color-earth-300: #e0d4c6;
  --color-earth-400: #cbb6a3;
  --color-earth-500: #b59881;
  --color-earth-600: #a1816a;
  --color-earth-700: #866a58;
  --color-earth-800: #6f584a;
  --color-earth-900: #5c4a3f;
  --color-earth-950: #312721;

  --color-leaf-50: #f4f8f4;
  --color-leaf-100: #e6f0e6;
  --color-leaf-200: #cfe1cf;
  --color-leaf-300: #abc8ab;
  --color-leaf-400: #7fa67f;
  --color-leaf-500: #5a855a;
  --color-leaf-600: #466a46;
  --color-leaf-700: #3a563a;
  --color-leaf-800: #314631;
  --color-leaf-900: #2b3c2b;
  --color-leaf-950: #172117;
}

body {
  @apply bg-earth-100 text-earth-950 font-sans;
}

.serif {
  @apply font-serif;
}

.markdown-body {
  @apply prose max-w-none;
}

.markdown-body h1, .markdown-body h2, .markdown-body h3 {
  @apply font-serif font-semibold text-earth-900 mt-6 mb-4;
}

.markdown-body p {
  @apply mb-4 leading-relaxed;
}

.markdown-body ul, .markdown-body ol {
  @apply ml-6 mb-4 list-disc;
}

.markdown-body li {
  @apply mb-2;
}

.markdown-body strong {
  @apply text-earth-900 font-semibold;
}
