import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "../src/App.tsx";

function run() {
  const appHtml = renderToString(<App />);

  const html = `<!doctype html>
<html lang="en-IN">
  <head>
  <!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PZXSHH55');</script>
<!-- End Google Tag Manager -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>Ranjit Rajan | Webflow, React &amp; Sanity CMS Developer in Kochi, Kerala</title>
    <meta
      name="description"
      content="Ranjit Rajan is a Webflow, React, TypeScript, and Sanity CMS developer in Kochi, Kerala, India. Building fast, SEO-ready, conversion-focused websites for global brands."
    />
    <meta
      name="keywords"
      content="Ranjit Rajan, Webflow developer Kochi, Webflow developer Kerala, Webflow developer India, Frontend developer Kochi, React TypeScript developer, Sanity CMS developer, Figma to Webflow, Technical SEO, Finsweet developer"
    />
    <link rel="canonical" href="https://www.ranjitkrajan.com/" />
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
    <link rel="alternate" hreflang="en-IN" href="https://www.ranjitkrajan.com/" />
    <link rel="alternate" hreflang="x-default" href="https://www.ranjitkrajan.com/" />
    <meta name="geo.region" content="IN-KL" />
    <meta name="geo.placename" content="Kochi, Kerala" />
    <meta name="geo.position" content="9.9312;76.2673" />
    <meta name="ICBM" content="9.9312, 76.2673" />
    <meta name="theme-color" content="#FAF8F4" />
    <meta name="color-scheme" content="light" />
    <meta name="author" content="Ranjit Rajan" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="application-name" content="Ranjit Rajan" />
    <meta name="google-site-verification" content="3gOYFVqYbIdUKoKkH8UBK3pgf6EP_Xn7mU_ipBiXfaY" />

    <!-- Open Graph Social Sharing -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Ranjit Rajan — Webflow &amp; Frontend Developer" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="https://www.ranjitkrajan.com/" />
    <meta property="og:title" content="Ranjit Rajan | Webflow, React &amp; Sanity CMS Developer in Kochi, Kerala" />
    <meta
      property="og:description"
      content="Fast, responsive Webflow, React, and Sanity CMS websites built with clean semantic code and technical SEO by Ranjit Rajan in Kochi, Kerala, India."
    />
    <meta property="og:image" content="https://www.ranjitkrajan.com/og-image-ranjit-rajan.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:alt" content="Ranjit Rajan — Webflow &amp; Frontend Developer in Kochi, Kerala" />

    <!-- Twitter / X Cards -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Ranjit Rajan | Webflow, React &amp; Sanity CMS Developer in Kochi, Kerala" />
    <meta
      name="twitter:description"
      content="Fast, responsive Webflow, React, and Sanity CMS websites built with clean semantic code and technical SEO by Ranjit Rajan in Kochi, Kerala, India."
    />
    <meta name="twitter:image" content="https://www.ranjitkrajan.com/og-image-ranjit-rajan.png" />
    <meta name="twitter:image:alt" content="Ranjit Rajan — Webflow &amp; Frontend Developer in Kochi, Kerala" />

    <!-- Favicons & Web Manifest -->
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/jpeg" sizes="32x32" href="/ranjit-rajan-fav-icon.jpg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/ranjit-rajan-apple-icon.jpg" />
    <link rel="manifest" href="/site.webmanifest" />

    <!-- Google Fonts: Lato & Poppins Only -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,400&family=Poppins:wght@400;500;600;700;800&display=swap"
    />

    
  </head>
  <body class="selection:bg-[#2447E5] selection:text-[#FAF8F4]">
  <!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-PZXSHH55"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
    <div id="root" data-route="/">${appHtml}</div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

  fs.writeFileSync(path.resolve("./index.html"), html, "utf8");
  console.log(
    "Successfully injected pre-rendered application HTML into index.html",
  );
}

run();
