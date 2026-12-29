<!doctype html>   
<html lang="ru">    
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#FAF8F5">
  <meta name="color-scheme" content="light">
  <meta name="description" content="«Код Арканов» — авторская колода Таро 78 Арканов проекта «Архетипы ИИ». Бесплатные расклады онлайн, 3D-колода, индивидуальные разборы. The Arcana Code — AI archetypes through Tarot.">
  <meta name="keywords" content="Код Арканов, таро онлайн, расклад таро бесплатно, колода таро, Архетипы ИИ, The Arcana Code, tarot deck, AI tarot, авторское таро, 3D таро, мейн-кун таро, расклад одной карты">
  <meta name="author" content="Архетипы ИИ / The Arcana Code">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta name="googlebot" content="index, follow">
  <link rel="canonical" href="https://arcanacode.art/">
  <!-- SEO URLs: https://arcanacode.art/ -->

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:site_name" content="Код Арканов — The Arcana Code">
  <meta property="og:title" content="Код Арканов — авторская колода Таро | Архетипы ИИ">
  <meta property="og:description" content="78 Арканов, бесплатные расклады, 3D-стол и индивидуальные разборы. Художественный проект «Архетипы ИИ».">
  <meta property="og:url" content="https://arcanacode.art/">
  <meta property="og:image" content="https://arcanacode.art/images/companions-artwork.jpg">
  <meta property="og:image:alt" content="Код Арканов — хранители колоды">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Код Арканов — The Arcana Code">
  <meta name="twitter:description" content="Авторская колода Таро 78 Арканов. Расклады онлайн, 3D-колода, индивидуальные разборы.">
  <meta name="twitter:image" content="https://arcanacode.art/images/companions-artwork.jpg">

  <title>Код Арканов — The Arcana Code | Таро онлайн · Архетипы ИИ</title>
  <link rel="alternate" hreflang="ru" href="https://arcanacode.art/">
  <link rel="alternate" hreflang="en" href="https://arcanacode.art/?lang=en">
  <link rel="alternate" hreflang="x-default" href="https://arcanacode.art/">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "name": "Код Арканов — The Arcana Code",
        "alternateName": ["Код Арканов", "The Arcana Code", "Архетипы ИИ"],
        "url": "https://arcanacode.art/",
        "description": "Авторская колода Таро 78 Арканов. Бесплатные расклады онлайн и индивидуальные разборы.",
        "inLanguage": ["ru", "en"],
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://arcanacode.art/#gallery?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "CreativeWork",
        "name": "Код Арканов",
        "alternateName": "The Arcana Code",
        "creator": { "@type": "Person", "name": "Архетипы ИИ" },
        "about": ["Tarot", "Artificial Intelligence", "Archetypes"],
        "numberOfItems": 78,
        "inLanguage": ["ru", "en"]
      },
      {
        "@type": "WebApplication",
        "name": "Код Арканов — расклады онлайн",
        "applicationCategory": "EntertainmentApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "RUB",
          "description": "Бесплатные ежедневные расклады"
        }
      }
    ]
  }
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="modulepreload" href="https://cdn.jsdelivr.net/npm/three@0.165.0/build/three.module.js" crossorigin>
  <link rel="preload" as="image" href="images/card-back.svg">
  <link href="https://fonts.googleapis.com/css2?family=Tenor+Sans&family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root{
      --paper:#faf8f5;
      --ink:#282725;
      --muted:#77736d;
      --gold:#a88953;
      --line:#e8e2d9;
      --white:#fffefa;
      --sand:#f3eee6;
      --serif:'Cormorant Garamond',Georgia,serif;
      --sans:'Inter',Arial,sans-serif;
      --card-w:171px;
      --card-h:304px;
      --card-radius-x:7.14%;
      --card-radius-y:4.02%;
      --radius-modal:26px;
      --radius-card:24px;
      --ease:cubic-bezier(.22,.72,.24,1);
      --ease-spring:cubic-bezier(.16,1,.3,1);
    }
    *{box-sizing:border-box}
    html{scroll-behavior:smooth;scroll-padding-top:82px}
    body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);font-size:15px;line-height:1.65;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
    button,input,select{font:inherit}
    button,a{-webkit-tap-highlight-color:transparent}
    a{color:inherit;text-decoration:none}
    button{color:inherit}
    img{display:block;max-width:100%}
    .wrap{width:min(1200px,calc(100% - 56px));margin-inline:auto}
    .eyebrow{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);font-weight:600}
    .section{padding:108px 0}
    .section-title{font:500 clamp(40px,5.6vw,68px)/.96 var(--serif);letter-spacing:-.025em;margin:12px 0 20px}
    .section-intro{max-width:580px;color:var(--muted);font-size:15px;line-height:1.7;margin:0}

    /* Header */
    .topbar{height:74px;border-bottom:1px solid rgba(85,77,65,.1);display:flex;align-items:center;position:absolute;z-index:20;inset:0 0 auto;background:rgba(250,248,245,.94);backdrop-filter:blur(12px)}
    .nav{display:flex;align-items:center;justify-content:space-between;gap:24px}
    .brand{font:600 15px var(--serif);letter-spacing:.12em;white-space:nowrap;text-transform:uppercase}
    .nav-links{display:flex;align-items:center;gap:28px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#55514c}
    .nav-links a{position:relative;padding:4px 0;transition:color .25s}
    .nav-links a:hover,.text-link:hover{color:var(--gold)}
    .lang{display:flex;align-items:center;gap:4px;padding:4px;border:1px solid var(--line);border-radius:24px;flex-shrink:0}
    .lang button{border:0;background:none;font-size:10px;letter-spacing:.08em;padding:6px 10px;border-radius:20px;cursor:pointer;color:var(--muted);transition:background-color .2s,color .2s}
    .lang button.active{background:#eae2d4;color:#494235}

    /* Hero (animations preserved) */
    .hero{min-height:760px;padding:156px 0 92px;display:grid;align-items:center;overflow:hidden}
    .hero-grid{display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:56px;opacity:0;transition:opacity .7s var(--ease)}
    .hero.hero-ready .hero-grid{opacity:1}
    .hero-copy{position:relative;z-index:2}
    .hero-kicker{display:flex;align-items:center;gap:12px;margin-bottom:22px}
    .hero-kicker:before{content:'';height:1px;width:34px;background:var(--gold)}
    h1{font:500 clamp(56px,7.6vw,102px)/.86 var(--serif);letter-spacing:-.04em;margin:0 0 18px}
    .hero-subtitle{font:600 11px var(--sans);letter-spacing:.2em;color:var(--gold);margin:0 0 24px;text-transform:uppercase}
    .hero-description{max-width:490px;font:400 15px/1.75 var(--sans);color:#54504a}
    .hero-description p{margin:0 0 12px}
    .hero-note{max-width:450px;margin:16px 0 32px;color:#55514c;font-size:13.5px;line-height:1.65}
    .actions{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
    .button{min-height:46px;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:0 24px;border:1px solid var(--ink);background:var(--ink);color:var(--white);font-size:10px;letter-spacing:.13em;text-transform:uppercase;border-radius:999px;cursor:pointer;transition:background .25s,border .25s,transform .25s}
    .button:hover{background:#49443d;border-color:#49443d;transform:translateY(-2px)}
    .button.secondary{color:var(--ink);background:transparent}
    .button.secondary:hover{background:#eee9e1}
    .button:disabled{opacity:.42;cursor:not-allowed;transform:none}
    .text-link{font-size:10px;letter-spacing:.13em;text-transform:uppercase;border-bottom:1px solid #b7ad9c;padding:0 0 5px}
    .hero-art{position:relative;height:500px;min-height:500px;display:grid;place-items:center;padding-bottom:28px}
    .hero-art:before{content:'';position:absolute;width:min(38vw,460px);aspect-ratio:1;border:1px solid transparent;border-radius:50%}
    .hero-art:after{content:'';position:absolute;width:min(31vw,370px);aspect-ratio:1;border:1px solid transparent;border-radius:50%}
    .hero-card{position:absolute;width:clamp(144px,15.5vw,190px);aspect-ratio:9/16;filter:drop-shadow(0 26px 26px rgba(51,42,30,.19));cursor:pointer;transition:transform .7s var(--ease),filter .35s ease!important}
    .hero-card img{width:100%;height:100%;object-fit:cover;border-radius:var(--card-radius-x) / var(--card-radius-y);border:1px solid #b99c68;background:#ebe4d8;display:block;transition:transform .35s ease,filter .35s ease!important}
    .hero-card.one{transform:translate(-98px,8px) rotate(-14deg);z-index:2}
    .hero-card.two{transform:translate(78px,-14px) rotate(9deg);z-index:1}
    .hero-card.three{transform:translate(4px,14px) rotate(1deg) scale(1.12);z-index:3}
    .hero-card.one img,.hero-card.two img{filter:brightness(.86)}
    .hero-card:hover img{transform:translateY(-5px) scale(1.025)}
    .hero-caption{position:absolute;bottom:0;right:4%;font:italic 16px var(--serif);color:#82796c;z-index:4;pointer-events:none}

    @keyframes hero-text-reveal{from{opacity:0;transform:translateY(9px);filter:blur(2px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
    @keyframes hero-title-reveal{0%{opacity:0;filter:blur(1px);transform:translateY(4px)}100%{opacity:1;filter:blur(0);transform:translateY(0)}}
    .hero-copy .hero-kicker,.hero-copy h1,.hero-copy .hero-subtitle,.hero-copy .hero-description,.hero-copy .hero-note,.hero-copy .actions{opacity:0;animation:hero-text-reveal 1.1s var(--ease) both}
    .hero-copy h1{animation-name:hero-title-reveal;animation-duration:1.8s;animation-timing-function:var(--ease-spring);animation-delay:.35s}
    .hero-copy .hero-subtitle{animation-delay:.85s}
    .hero-copy .hero-description{animation-delay:1.1s}
    .hero-copy .hero-note{animation-delay:1.35s}
    .hero-copy .actions{animation-delay:1.6s}

    /* Deck section + Strict modular alignment + Preserved curtain */
    .deck-section{position:relative;isolation:isolate;overflow:visible;padding:74px 0 80px;background-color:#eee9e1;background-image:radial-gradient(ellipse at 48% 48%,#f7f3ed 0,#eee9e1 68%,#e8e1d7 100%)}
    .deck-section:before{content:'';position:absolute;z-index:0;inset:0;pointer-events:none;background:linear-gradient(to bottom,#faf8f5 0%,rgba(250,248,245,.75) 5%,transparent 23%,transparent 77%,rgba(250,248,245,.75) 95%,#faf8f5 100%),linear-gradient(to right,#faf8f5 0%,rgba(250,248,245,.75) 5%,transparent 19%,transparent 81%,rgba(250,248,245,.75) 95%,#faf8f5 100%)}
    .deck-wrap{position:relative;z-index:1;width:100%}
    .deck-head-shell{width:min(1200px,calc(100% - 56px));margin:0 auto 24px}
    .deck-head{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:36px;align-items:end}
    .deck-head .section-title{font-size:clamp(38px,4.8vw,58px);margin:10px 0 0}
    .deck-head .section-intro{max-width:480px;margin:0;justify-self:end}
    .deck-workspace{width:100%;display:block}
    .deck-main{position:relative;min-width:0}
    .deck-modes-shell{width:min(1200px,calc(100% - 56px));margin:0 auto 10px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
    .deck-modes{display:flex;gap:8px;flex-wrap:wrap}
    .mode-button{min-height:40px;padding:0 18px;border:1px solid #d6cec1;background:#f5f1eb;color:#756e63;letter-spacing:.08em;text-transform:uppercase;font-size:9px;border-radius:999px;cursor:pointer;transition:background-color .22s,border-color .22s,color .22s}
    .mode-button.active{border-color:#9c875f;background:#e6ddce;color:#473e30;font-weight:600}
    .mode-button:disabled{opacity:.42;cursor:not-allowed}
    .deck-stage-shell{width:min(1360px,calc(100% - 32px));margin:0 auto;overflow:visible}
    .stage-shell{min-height:0;border:0;background:transparent;overflow:visible!important;box-shadow:none;position:relative}
    .canvas-scroll{position:relative;inset:auto;width:100%;height:auto;overflow:visible!important;scrollbar-width:none;-ms-overflow-style:none}
    .canvas-scroll::-webkit-scrollbar{display:none}
    .canvas-scroll canvas{display:block;max-width:none;min-height:0;touch-action:pan-x pan-y;cursor:grab}
    .canvas-scroll canvas:active{cursor:grabbing}
    .stage-message{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);z-index:2;text-align:center;width:min(90%,420px);pointer-events:none;color:var(--muted);font-size:12px}
    .stage-message.hidden{display:none}
    .stage-loading{font:italic 20px var(--serif)}
    .deck-bottom{width:min(1200px,calc(100% - 56px));margin:14px auto 0;border-top:0;padding-top:14px}
    .deck-bottom-line{display:flex;justify-content:space-between;align-items:center;gap:15px;min-height:28px}
    .deck-count{color:#7d7569;font-size:10px;letter-spacing:.12em;text-transform:uppercase}
    .status-line{color:var(--muted);font-size:12px;text-align:right}
    .deck-controls{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:14px 0 0;flex-wrap:wrap}
    .deck-controls-left,.deck-controls-right{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    .deck-controls .button{min-height:44px}
    .draw-meter{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#6b665f;padding:10px 16px;border:1px solid #d6cec1;border-radius:999px;background:transparent}
    .draw-meter strong{color:var(--ink);font-weight:600}

    /* Curtain (Strictly preserved) */
    .deck-curtain{position:absolute;inset:0;z-index:12;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:clamp(32px,7vw,100px);background:var(--paper);color:#302d29;opacity:1}
    .curtain-copy{width:min(980px,100%);margin:auto;text-align:center;display:flex;flex-direction:column;align-items:center;opacity:0;transform:translateY(10px)}
    .curtain-copy>.eyebrow{font:500 12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.12em;margin-bottom:30px;color:#49443d}
    .curtain-title{font:500 clamp(58px,8.2vw,112px)/1.06 var(--serif);letter-spacing:.07em;text-transform:uppercase;margin:0 0 32px;color:#c5a15b;background:linear-gradient(110deg,#8f672b 0%,#c2a15c 35%,#e4ce93 50%,#b18a43 65%,#8f672b 100%);background-size:220% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
    .curtain-skip{display:inline-block;margin-top:28px;padding:0 0 6px;border:0;border-bottom:1px solid #b7ad9c;background:transparent;color:#746d62;font:500 10px var(--sans);letter-spacing:.13em;text-transform:uppercase;cursor:pointer;transition:color .25s,border-color .25s}
    .curtain-skip:hover{color:#a88953;border-color:#a88953}
    .curtain-skip:focus-visible{outline:1px solid #a88953;outline-offset:5px}
    @keyframes title-gold-shimmer{from{background-position:100% 0}to{background-position:0 0}}
    @keyframes curtain-text-seq{0%{opacity:0;filter:blur(8px);transform:translateY(8px)}14%{opacity:1;filter:blur(0);transform:translateY(0)}64%{opacity:1;filter:blur(0);transform:translateY(0)}100%{opacity:0;filter:blur(16px);transform:translateY(-2px)}}
    @keyframes curtain-veil-seq{0%,62%{opacity:1;filter:blur(0)}100%{opacity:0;filter:blur(18px);visibility:hidden;pointer-events:none}}
    .deck-section.curtain-playing .curtain-copy{animation:curtain-text-seq 5s ease-in-out forwards}
    .deck-section.curtain-playing .curtain-title{animation:title-gold-shimmer 3s ease-in-out .2s both}
    .deck-section.curtain-playing .deck-curtain{animation:curtain-veil-seq 5s ease-in-out forwards}

    /* Gallery section + 3D extruded hover cards + Suit pill filters */
    .gallery-section{
      padding:108px 0;
      background: linear-gradient(180deg, var(--paper) 0%, #f7f3ed 100%);
    }
    .gallery-header{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr);gap:36px;align-items:end;margin-bottom:34px}
    .gallery-header .section-title{margin-bottom:0}
    .gallery-tools{display:flex;flex-direction:column;gap:14px;margin:0 0 22px}
    .gallery-filter-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
    .suit-pills{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
    .suit-pill{min-height:38px;padding:0 16px;border:1px solid var(--line);border-radius:999px;background:var(--white);color:var(--muted);font-size:10px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:background-color .22s,border-color .22s,color .22s,transform .22s}
    .suit-pill:hover{border-color:var(--gold);color:var(--ink)}
    .suit-pill.active{background:#e6ddce;border-color:#9c875f;color:#473e30;font-weight:600}
    .gallery-search-wrap{display:flex;align-items:center;gap:8px;min-width:min(320px,100%);flex:1 1 260px;max-width:360px}
    .field{height:40px;width:100%;border:1px solid var(--line);background:var(--white);padding:0 16px;color:var(--ink);outline:none;border-radius:999px;font-size:12px;transition:border-color .2s}
    .field:focus{border-color:var(--gold)}
    .clear-button{height:40px;padding:0 16px;border:1px solid var(--line);border-radius:999px;background:transparent;text-transform:uppercase;letter-spacing:.1em;font-size:9px;cursor:pointer;color:var(--muted);white-space:nowrap}
    .clear-button:hover{border-color:var(--ink);color:var(--ink)}
    .gallery-count{font-size:11px;color:var(--muted);margin:0 0 22px;letter-spacing:.04em}
    .gallery{
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 30px 20px;
    }
    .gallery-card{
      border:0;
      background:transparent;
      text-align:left;
      padding:0;
      cursor:pointer;
      min-width:0;
      perspective:950px;
      outline:none;
      flex: 0 1 calc((100% - 80px) / 5);
      max-width: calc((100% - 80px) / 5);
      display: flex;
      flex-direction: column;
      align-items: stretch;
    }
    .gallery-meta{
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-height: 3.6em;
      margin-top: 2px;
    }
    .gallery-meta .model-line{
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      min-height: 1.2em;
    }
    .gallery-card h3{
      min-height: 2.2em;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    /* Soft masonry-like vertical offset — not a hard grid */
    .gallery-card:nth-child(6n+1) { transform: translateY(0); }
    .gallery-card:nth-child(6n+2) { transform: translateY(9px); }
    .gallery-card:nth-child(6n+3) { transform: translateY(-7px); }
    .gallery-card:nth-child(6n+4) { transform: translateY(5px); }
    .gallery-card:nth-child(6n+5) { transform: translateY(-5px); }
    .gallery-card:nth-child(6n+6) { transform: translateY(8px); }
    @media (max-width: 760px) {
      .gallery-card:nth-child(6n+1),
      .gallery-card:nth-child(6n+2),
      .gallery-card:nth-child(6n+3),
      .gallery-card:nth-child(6n+4),
      .gallery-card:nth-child(6n+5),
      .gallery-card:nth-child(6n+6) { transform: translateY(0); }
      .gallery-card:nth-child(odd) { transform: translateY(0); }
      .gallery-card:nth-child(even) { transform: translateY(6px); }
    }
    .gallery-image{position:relative;aspect-ratio:9/16;border-radius:var(--card-radius-x) / var(--card-radius-y);background:#e8e0d4;transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--ty,0px)) translateZ(var(--tz,0px)) scale(var(--sc,1));box-shadow:0 10px 22px rgba(47,37,22,.11),0 2px 6px rgba(47,37,22,.06);transition:transform .42s var(--ease-spring),box-shadow .42s var(--ease)}
    .gallery-card:hover .gallery-image,.gallery-card:focus-visible .gallery-image{--ty:-6px;--tz:12px;box-shadow:0 24px 44px rgba(47,37,22,.22),0 8px 16px rgba(47,37,22,.1)}
    .gallery-card.is-picking .gallery-image{--ty:-14px;--tz:28px;--ry:16deg;--rx:4deg;--sc:1.04;box-shadow:0 32px 60px rgba(40,39,37,.28),0 10px 22px rgba(40,39,37,.14)}
    /* Extruded 3D thickness edge visible on tilt */
    .gallery-edge-right{position:absolute;top:2%;bottom:2%;right:-4px;width:5px;background:#302d29;transform-origin:left center;transform:rotateY(86deg);border-radius:2px;pointer-events:none;opacity:.85}
    .gallery-edge-bottom{position:absolute;left:3%;right:3%;bottom:-4px;height:5px;background:#49443d;transform-origin:center top;transform:rotateX(-86deg);border-radius:2px;pointer-events:none;opacity:.75}
    .gallery-face{position:relative;width:100%;height:100%;border-radius:inherit;overflow:hidden;border:1px solid rgba(168,137,83,.35);background:#e8e0d4;backface-visibility:hidden}
    .gallery-face img{width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .2s ease}
    .gallery-face img.is-loaded{opacity:1}
    .gallery-face img:not([src]), .gallery-face img[src=""]{opacity:0}
    .gallery-image .drawn-tag{position:absolute;top:9px;left:9px;z-index:2;background:#faf8f5ed;color:#6f5b38;padding:4px 8px;border-radius:999px;font-size:8px;letter-spacing:.1em;text-transform:uppercase}
    .gallery-card h3{font:600 21px/1.08 var(--serif);margin:12px 0 3px;color:var(--ink)}
    .gallery-card .model-line{font-size:10px;color:var(--gold);letter-spacing:.08em;text-transform:uppercase}
    .empty-state{grid-column:1/-1;padding:64px 20px;text-align:center;color:var(--muted);border:1px solid var(--line);border-radius:var(--radius-card)}

    /* Directions 2x2 Grid (#directions) */
    .directions-section{
      padding:96px 0 108px;
      border: 0;
      border-top: 0;
      box-shadow: none;
      background: linear-gradient(180deg, #eee9e1 0%, #f3eee6 40%, #f7f3ed 100%);
    }
    .directions-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.85fr);gap:36px;align-items:end;margin-bottom:42px}
    .directions-head .section-title{margin-bottom:0}
    .directions-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
    .direction-card{position:relative;display:grid;grid-template-columns:minmax(108px,138px) minmax(0,1fr);gap:24px;align-items:center;padding:26px 28px;border-radius:var(--radius-card);background:var(--white);border:1px solid var(--line);box-shadow:0 12px 32px rgba(40,39,37,.05);cursor:pointer;text-align:left;transition:transform .5s var(--ease-spring),box-shadow .5s var(--ease),border-color .3s}
    .direction-card:hover{transform:translateY(-5px);border-color:var(--gold);box-shadow:0 24px 48px rgba(40,39,37,.11)}
    .direction-thumb{position:relative;width:100%;aspect-ratio:9/16;border-radius:12px;overflow:hidden;background:#e8e0d4;border:1px solid rgba(168,137,83,.4);box-shadow:0 12px 24px rgba(40,39,37,.14)}
    .direction-thumb img{width:100%;height:100%;object-fit:cover}
    .direction-seal{position:absolute;inset:auto 10px 10px;padding:8px 10px;border-radius:10px;background:rgba(250,248,245,.9);border:1px solid rgba(168,137,83,.45);text-align:center;backdrop-filter:blur(4px);pointer-events:none}
    .direction-seal span{display:block;font-size:8px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:600}
    .direction-seal strong{display:block;font:600 13px/1.15 var(--serif);color:var(--ink);margin-top:2px}
    .direction-body{display:flex;flex-direction:column;gap:8px;min-width:0}
    .direction-axis{font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);font-weight:600}
    .direction-title{font:500 clamp(28px,3vw,36px)/1 var(--serif);margin:0;color:var(--ink)}
    .direction-desc{margin:2px 0 8px;font-size:13px;line-height:1.65;color:#55514c}
    .direction-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
    .direction-suit-link{font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--gold);border-bottom:1px solid rgba(168,137,83,.4);padding-bottom:2px;background:transparent;border-top:0;border-left:0;border-right:0;cursor:pointer}
    .direction-suit-link:hover{color:var(--ink);border-bottom-color:var(--ink)}

    /* Scroll reveal animation */
    .reveal-on-scroll{opacity:0;transform:translateY(22px);transition:opacity .75s var(--ease),transform .85s var(--ease-spring)}
    .reveal-on-scroll.is-visible{opacity:1;transform:none}

    /* About Section: Wide Video Container ON TOP + Evolution Story BELOW */
    .about-section{
      padding:108px 0;
      border-top: 0;
      background: linear-gradient(180deg, #eee9e1 0%, #ebe4d8 55%, #e6dfd4 100%);
    }
    .about-video-stage{
      position: relative;
      width: 100%;
      min-height: clamp(320px, 50vw, 480px);
      border-radius: 0;
      overflow: visible;
      border: 0;
      background: transparent;
      box-shadow: none;
      margin-bottom: clamp(56px, 8vw, 96px);
      display: grid;
      place-items: center;
    }
    /* Real video (if ever added): keep it soft, not a player frame */
    .about-video-stage.has-video{
      border-radius: var(--radius-modal);
      overflow: hidden;
      min-height: 0;
      aspect-ratio: 16/9;
      max-height: 620px;
      background: #1a1714;
    }
    .about-video-el{
      position: absolute;
      inset: 0;
      z-index: 2;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: none;
    }
    .about-video-stage.has-video .about-video-el{ display: block; }
    .about-video-fallback{
      position: relative;
      z-index: 1;
      width: 100%;
      display: grid;
      place-items: center;
      overflow: visible;
      padding: 12px 0 28px;
    }
    .about-video-stage.has-video .about-video-fallback{
      position: absolute;
      inset: 0;
      display: none;
    }
    .about-video-bg,
    .about-video-scrim{
      display: none;
    }
    .about-video-cards{
      position: relative;
      z-index: 2;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: clamp(22px, 5vw, 56px);
      padding: 8px 12px 4px;
      min-height: clamp(280px, 46vw, 440px);
    }
    .about-motion-card{
      width: clamp(148px, 22vw, 255px);
      aspect-ratio: 9/16;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(185, 156, 104, 0.75);
      box-shadow:
        0 26px 48px rgba(40, 39, 37, 0.28),
        0 0 0 1px rgba(250, 248, 245, 0.1) inset;
      background: #e8e0d4;
      animation: floatCard 6s ease-in-out infinite;
      transition: opacity 0.55s ease, transform 0.55s ease, filter 0.55s ease;
      will-change: transform, opacity;
    }
    .about-motion-card.is-fading{
      opacity: 0;
      transform: translateY(6px) scale(0.985);
      filter: blur(1px);
    }
    .about-motion-card:nth-child(1){ animation-delay: 0s; }
    .about-motion-card:nth-child(2){ animation-delay: -2s; }
    .about-motion-card:nth-child(3){ animation-delay: -4s; }
    .about-motion-card img{
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .about-video-stage.is-paused .about-motion-card{ animation-play-state: paused; }
    @keyframes floatCard{
      0%,100%{transform:translateY(var(--fy, 0px)) rotate(var(--fr, -0.6deg))}
      50%{transform:translateY(calc(var(--fy, 0px) - 11px)) rotate(calc(var(--fr, -0.6deg) * -1))}
    }
    .about-motion-card:nth-child(1){--fy:6px;--fr:-2deg}
    .about-motion-card:nth-child(2){--fy:-12px;--fr:0deg}
    .about-motion-card:nth-child(3){--fy:4px;--fr:2deg}
    .about-video-bar{
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-top: clamp(18px, 3vw, 32px);
      margin-bottom: 4px;
      color: var(--ink);
    }
    .about-video-stage.has-video .about-video-bar{
      position: absolute;
      left: 24px; right: 24px; bottom: 20px;
      margin-top: 0;
      justify-content: space-between;
      color: #faf8f5;
    }
    .about-video-label{
      font-size: 10px;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: #6b665f;
    }
    .about-video-stage.has-video .about-video-label{ color: #f3eee6; }
    .about-video-toggle{
      min-height: 36px;
      padding: 0 16px;
      border-radius: 999px;
      border: 1px solid rgba(168, 137, 83, 0.4);
      background: rgba(250, 248, 245, 0.55);
      backdrop-filter: blur(8px);
      color: var(--ink);
      font-size: 10px;
      letter-spacing: .12em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .about-video-toggle:hover{ background: rgba(250, 248, 245, 0.85); }
    .about-video-stage.has-video .about-video-toggle{
      border-color: rgba(250, 248, 245, 0.45);
      background: rgba(40, 39, 37, 0.46);
      color: #faf8f5;
    }

    .about-story-grid{
      display:grid;
      grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);
      gap:48px;
      align-items:start;
      padding-top: clamp(12px, 2vw, 28px);
      margin-top: 8px;
    }
    .about-story-grid .section-title{margin-top:12px}
    .about-copy{font:400 18px/1.62 var(--serif);color:#555149}
    .about-copy p{margin:0 0 18px}
    .values{display:flex;gap:9px;flex-wrap:wrap;margin-top:24px}
    .value{border:1px solid #d9d0c4;border-radius:999px;padding:8px 14px;color:#746d62;font-size:9px;letter-spacing:.09em;text-transform:uppercase}

    /* Editions & Personal */
    .editions{padding:108px 0}
    .edition-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:40px}
    .edition{padding:36px;background:var(--white);border:1px solid var(--line);border-radius:var(--radius-card);min-height:390px;display:flex;flex-direction:column}
    .edition.physical{background:#f3eee6}
    .edition-top{display:flex;justify-content:space-between;align-items:center;gap:15px}
    .edition h3{font:500 38px/1 var(--serif);margin:16px 0 6px}
    .edition-subtitle{font:italic 18px var(--serif);color:#766d60}
    .price{font:500 29px var(--serif);color:var(--gold)}
    .edition ul{list-style:none;padding:0;margin:20px 0;color:#6d6860;font-size:13px}
    .edition li{padding:8px 0;border-bottom:1px solid #eee9e2}
    .edition li:before{content:'—';color:var(--gold);margin-right:9px}
    .edition .edition-note{color:#8b847a;font-size:11px;margin-top:auto;padding-top:12px}
    .soon{display:inline-flex;align-items:center;border:1px solid #d9cdb9;border-radius:999px;padding:6px 12px;color:#816b49;font-size:9px;letter-spacing:.15em;text-transform:uppercase;white-space:nowrap}
    .edition .button{align-self:flex-start;margin-top:20px}
    .license{margin-top:24px;color:var(--muted);font-size:11px;max-width:860px}
    .license strong{color:#605b53;font-weight:600}

    /* Soft hand-off: editions → personal → footer (no hard colour cuts) */
    .editions{
      background: linear-gradient(180deg, #e6dfd4 0%, #efe8dc 35%, #f3eee6 70%, #ebe4d8 100%);
      padding:108px 0 96px;
    }
    .personal{
      background: linear-gradient(180deg, #ebe4d8 0%, #e2d8ca 40%, #d8cec0 100%);
      padding:96px 0 72px;
      border-top: 0;
    }
    .personal-row{display:flex;align-items:center;justify-content:space-between;gap:35px}
    .personal h2{font:500 clamp(40px,5.6vw,64px)/.95 var(--serif);margin:10px 0 15px}
    .personal p{max-width:600px;color:#5e584f;margin:0}
    .personal .button{background:transparent;color:var(--ink);border-color:#9c8b72;white-space:nowrap}
    .personal .button:hover{background:#ebe5db}

    /* Large editorial footer */
    footer{
      position: relative;
      padding: 0 0 max(48px, env(safe-area-inset-bottom, 0px));
      border-top: 0;
      background: linear-gradient(180deg, #d8cec0 0%, #cfc4b4 28%, #c4b8a6 62%, #b8ab97 100%);
      color: #3a342c;
      overflow: hidden;
    }
    /* Allow guardian art to approach the viewport edges */
    footer .wrap.footer-inner{
      max-width: min(1200px, calc(100% - 32px));
    }
    @media (min-width: 1100px) {
      .footer-guardians{
        margin-left: calc(-1 * max(0px, (100vw - 1200px) / 2));
        margin-right: calc(-1 * max(0px, (100vw - 1200px) / 2));
        padding-left: max(0px, (100vw - 1200px) / 2);
        padding-right: max(0px, (100vw - 1200px) / 2);
      }
      .guardian-img{
        width: min(54vw, 620px);
        max-height: clamp(380px, 52vw, 640px);
      }
      .footer-guardians{
        min-height: clamp(360px, 44vw, 580px);
        margin-bottom: 0;
      }
    }
    footer::before{
      content: '';
      position: absolute;
      inset: 0 0 auto;
      height: 120px;
      pointer-events: none;
      background: linear-gradient(180deg, rgba(216,206,192,.0) 0%, transparent 100%);
    }
    .footer-inner{
      position: relative;
      z-index: 1;
      padding-top: 72px;
    }
    .footer-hero{
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr);
      gap: 40px 56px;
      align-items: end;
      padding-bottom: 48px;
      border-bottom: 1px solid rgba(90, 78, 58, 0.14);
    }
    .footer-kicker{
      font-size: 10px;
      letter-spacing: .2em;
      text-transform: uppercase;
      color: #7a6b52;
      font-weight: 600;
      margin-bottom: 18px;
    }
    .footer-title{
      margin: 0 0 18px;
      font: 500 clamp(42px, 6.2vw, 72px)/.92 var(--serif);
      letter-spacing: -.03em;
      color: #2f2a24;
    }
    .footer-lead{
      margin: 0;
      max-width: 520px;
      font-size: 15px;
      line-height: 1.7;
      color: #5a5248;
    }
    .footer-cta-col{
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }
    .footer-cta-note{
      margin: 0;
      font-size: 12px;
      line-height: 1.55;
      color: #6b6256;
      max-width: 320px;
    }

    /* Four talismans — elemental seals of the deck */
    .footer-talismans{
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
      padding: 42px 0 48px;
      border-bottom: 0;
    }
    .talisman{
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
      padding: 22px 20px 20px;
      border-radius: 18px;
      background: rgba(250, 248, 245, 0.28);
      border: 1px solid rgba(255, 255, 255, 0.35);
      box-shadow: inset 0 1px 0 rgba(255,255,255,.35);
      min-height: 148px;
      transition: transform .35s var(--ease-spring), background .25s, border-color .25s;
    }
    .talisman:hover{
      transform: translateY(-3px);
      background: rgba(250, 248, 245, 0.48);
      border-color: rgba(168, 137, 83, 0.35);
    }
    .talisman-seal{
      width: 44px;
      height: 44px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      border: 1px solid rgba(168, 137, 83, 0.45);
      background: radial-gradient(circle at 35% 30%, #f7f1e6, #e6dcc8 70%);
      color: #8a7348;
      font: 600 13px/1 var(--serif);
      letter-spacing: .06em;
    }
    .talisman-axis{
      font-size: 9px;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: #8a7348;
      font-weight: 600;
    }
    .talisman-name{
      margin: 0;
      font: 500 20px/1.15 var(--serif);
      color: #2f2a24;
    }
    .talisman-hint{
      margin: 0;
      font-size: 12px;
      line-height: 1.5;
      color: #625a50;
    }
    .talisman-img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  border-radius: 12px;
  border: 1px solid rgba(168, 137, 83, 0.22);
}

    /* Guardians — large cutouts, reach toward footer bottom edge */
    .footer-guardians{
      position: relative;
      display: grid;
      grid-template-columns: minmax(160px, 1.05fr) minmax(0, 0.9fr) minmax(160px, 1.05fr);
      align-items: end;
      gap: 8px 16px;
      min-height: clamp(300px, 40vw, 520px);
      margin: 12px -6vw 0;
      margin-bottom: 0;
      padding: 8px 0 8px;
      border-bottom: 0;
      overflow: visible;
      z-index: 2;
    }
    .guardian{
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      min-height: clamp(300px, 40vw, 540px);
      pointer-events: none;
    }
    .guardian-left{ align-items: flex-start; }
    .guardian-right{ align-items: flex-end; }
    .guardian-img{
      display: block;
      width: min(52vw, 560px);
      max-width: none;
      height: auto;
      max-height: clamp(340px, 48vw, 580px);
      object-fit: contain;
      object-position: bottom center;
      filter: drop-shadow(0 22px 36px rgba(58, 48, 35, 0.2));
      user-select: none;
      -webkit-user-drag: none;
    }
    .guardian-left .guardian-img{
      object-position: bottom left;
      margin-left: -4vw;
    }
    .guardian-right .guardian-img{
      object-position: bottom right;
      margin-right: -4vw;
    }
    .guardian-img.is-missing{
      display: none;
    }
    /* Placeholder silhouette when images not yet added */
    .guardian:has(.guardian-img.is-missing)::before,
    .guardian:not(:has(img[src]))::before{
      content: '';
      display: block;
      width: min(38vw, 280px);
      height: clamp(160px, 24vw, 300px);
      border-radius: 40% 40% 12px 12px;
      background: linear-gradient(180deg, rgba(250,248,245,.35), rgba(168,137,83,.12));
      border: 1px dashed rgba(168, 137, 83, 0.35);
    }
    .guardian-caption{
      margin-top: 10px;
      padding: 0 4px;
      text-align: center;
      pointer-events: auto;
    }
    .guardian-left .guardian-caption{ text-align: left; padding-left: 8px; }
    .guardian-right .guardian-caption{ text-align: right; padding-right: 8px; }
    .guardian-center{
      align-self: center;
      text-align: center;
      padding: 12px 8px 28px;
      z-index: 1;
    }
    .guardian-center .footer-col-title{
      margin-bottom: 10px;
    }
    .footer-companions-lead{
      margin: 0 auto;
      max-width: 340px;
      font-size: 14px;
      line-height: 1.65;
      color: #5a5248;
    }
    .footer-grid{
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) repeat(3, minmax(0, .7fr));
      gap: 36px 32px;
      padding: 56px 0 32px;
      margin-top: 12px;
      position: relative;
      z-index: 3;
      border-top: 0; border-bottom: 0;
      align-items: start;
    }
    .footer-grid > div {
      min-width: 0;
    }
    .footer-col-list {
      align-items: flex-start;
    }
    .footer-tech-btn {
      opacity: 0.72;
      font-size: 12px !important;
    }
    .footer-brand-block .footer-brand{
      display: inline-block;
      font: 600 18px var(--serif);
      letter-spacing: .14em;
      text-transform: uppercase;
      color: #2f2a24;
      margin-bottom: 12px;
    }
    .footer-brand-text{
      margin: 0;
      max-width: 300px;
      font-size: 13px;
      line-height: 1.6;
      color: #625a50;
    }
    .footer-col-title{
      margin: 0 0 14px;
      font-size: 10px;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: #7a6b52;
      font-weight: 600;
    }
    .footer-col-list{
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .footer-col-list a,
    .footer-col-list button{
      border: 0;
      background: transparent;
      padding: 0;
      text-align: left;
      font-size: 13px;
      color: #4a433a;
      cursor: pointer;
      transition: color .2s;
    }
    .footer-col-list a:hover,
    .footer-col-list button:hover{
      color: #8a7348;
    }
    .footer-tech-btn{
      border: 0;
      background: transparent;
      padding: 0;
      font-size: 13px;
      color: #4a433a;
      cursor: pointer;
    }
    .footer-tech-btn:hover{color: #8a7348}

    .footer-bottom{
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      padding-top: 22px;
      border-top: 1px solid rgba(90, 78, 58, 0.12);
      color: #6e655a;
      font-size: 10px;
      letter-spacing: .08em;
      text-transform: uppercase;
    }

    @media (max-width: 980px) {
      .footer-hero{grid-template-columns: 1fr; gap: 28px}
      .footer-talismans{grid-template-columns: repeat(2, minmax(0, 1fr))}
      .footer-grid{grid-template-columns: 1fr 1fr; gap: 28px 20px}
    }
    @media (max-width: 980px) {
      .footer-guardians{
        grid-template-columns: 1fr 1fr;
        grid-template-areas:
          "center center"
          "left right";
        min-height: 0;
        margin: 0;
        gap: 8px 12px;
      }
      .guardian-center{ grid-area: center; padding-bottom: 8px; }
      .guardian-left{ grid-area: left; min-height: 180px; }
      .guardian-right{ grid-area: right; min-height: 180px; }
      .guardian-img{ width: min(46vw, 320px); max-height: 300px; }
      .guardian-left .guardian-img,
      .guardian-right .guardian-img{ margin: 0; }
      .footer-guardians{ min-height: 260px; margin-bottom: -12px; }
      .guardian{ min-height: 240px; }
    }
    @media (max-width: 760px) {
      .footer-inner{padding-top: 52px}
      .footer-title{font-size: clamp(34px, 9vw, 48px)}
      .footer-talismans{grid-template-columns: 1fr 1fr; gap: 12px; padding: 28px 0 32px}
      .talisman{min-height: 0; padding: 16px 14px}
      .talisman-name{font-size: 17px}
      .footer-guardians{
        padding: 4px 0 0;
        margin: 0 -12px -16px;
        min-height: 220px;
      }
      .guardian{ min-height: 200px; }
      .guardian-img{ width: min(48vw, 240px); max-height: 260px; }
      .guardian:has(.guardian-img.is-missing)::before{
        width: min(42vw, 160px);
        height: 140px;
      }
      .deck-controls-right{
        width: 100%;
      }
      .deck-controls-right .button{
        flex: 1 1 auto;
      }
      .footer-grid{grid-template-columns: 1fr; gap: 26px; padding: 28px 0 24px}
      .footer-bottom{flex-direction: column; align-items: flex-start}
    }

    /* Shared Rounded Modals (border-radius: 26px) + Unified 3D Scissor Spread Modal */
    .modal-overlay{position:fixed;inset:0;z-index:1100;display:none;align-items:center;justify-content:center;padding:clamp(12px,3vw,28px);background:rgba(40,39,37,.46);backdrop-filter:blur(8px)}
    .modal-overlay.open{display:flex;animation:modalFadeIn .32s var(--ease-spring) both}
    @keyframes modalFadeIn{from{opacity:0}to{opacity:1}}

    
.spread-modal {
  position: relative;
  z-index: 2;
  width: min(1440px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: var(--radius-modal);
  background: var(--paper);
  border: 1px solid var(--line);
  box-shadow: 0 34px 96px rgba(40,39,37,.28);
  padding: clamp(16px, 2vw, 26px);
  scrollbar-width: none;
}


.spread-modal[data-mode="browse"] {
  width: min(1200px, 100%);
}

@media (min-width: 761px) {
  .spread-modal[data-mode="browse"] .spread-composition {
    grid-template-columns: minmax(390px, 430px) minmax(0, 1fr);
    gap: 42px;
    justify-content: center;
    align-items: center;
  }

  .spread-modal[data-mode="browse"] .slot-3d-box {
    justify-self: center;
    align-self: center;
    margin-left: 0;
    max-width: 380px;
    transform: translateY(-12px);
}

  .spread-modal[data-mode="browse"] .pushup-card {
    width: 100%;
    align-self: center;
  }
}


.spread-modal-canvas {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1125;
}
/* Modal card FX layer — light dust only, no full-block shine */
.modal-card-fx-layer {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1128;
  overflow: hidden;
}
.modal-card-fx {
  position: absolute;
  overflow: hidden;
  border-radius: 14px;
  pointer-events: none;
}
.modal-card-fx::after {
  display: none !important;
  content: none;
}
.modal-card-fx .card-particles {
  border-radius: 14px;
}

.spread-modal::-webkit-scrollbar {
  display: none;
}

.spread-modal-head {
  position: sticky;
  top: -1px;
  z-index: 6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 6px 46px 12px 0;
  margin-bottom: 14px;
  background: var(--paper);
}

.spread-modal-eyebrow {
  font-size: 10px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
}

.spread-modal-help {
  font-size: 11px;
  color: var(--muted);
}

.modal-close-btn {
  position: sticky;
  float: right;
  top: 0;
  z-index: 8;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--white);
  color: var(--ink);
  font-size: 20px;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform .2s var(--ease-spring), background-color .2s, border-color .2s;
}

.dialog-card .modal-close-btn {
  position: absolute;
  float: none;
  top: 16px;
  right: 16px;
}

.modal-close-btn:hover {
  transform: scale(1.06);
  background: #f3eee6;
  border-color: var(--gold);
}
    .spread-modal {
  position: relative;
  z-index: 2;
  width: min(1440px, 100%);
  max-height: 92vh;
  overflow-y: auto;
  overflow-x: hidden;
  border-radius: var(--radius-modal);
  background: var(--paper);
  border: 1px solid var(--line);
  box-shadow: 0 34px 96px rgba(40,39,37,.28);
  padding: clamp(16px, 2vw, 26px);
  scrollbar-width: none;
}
    /* Paid reading — remove the light modal frame */
.spread-modal[data-mode="paid-reading"] {
  display: flex;
  flex-direction: column;
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}

.spread-modal[data-mode="paid-reading"] .spread-modal-head {
  display: none;
}

.spread-modal[data-mode="paid-reading"] .modal-close-btn {
  background: transparent;
  border: 1px solid rgba(120, 105, 80, 0.25);
  box-shadow: none;
  color: inherit;
}
    /* Free spread — remove the background plate */
.spread-modal[data-mode="spread"] {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
}

.spread-modal[data-mode="spread"] .spread-modal-head {
  background: transparent;
}

.spread-composition {
  position: relative;
  z-index: 3;
  display: grid;
  margin: 0 auto;
  width: 100%;
  justify-content: center;
  align-items: start;
}
    /* Desktop layout — large 2 and 3 card spreads */
@media (min-width: 761px) {
    .spread-composition[data-count="2"] {
  grid-template-columns: repeat(2, minmax(0, 420px));
  width: min(100%, 848px);
  gap: 8px;
  justify-content: center;
  align-items: start;
}

  .spread-composition[data-count="3"] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(18px, 2.5vw, 32px);
    justify-content: center;
    align-items: start;
  }

  .spread-composition[data-count="2"] .spread-slot,
  .spread-composition[data-count="3"] .spread-slot {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .spread-composition[data-count="2"] .slot-3d-box,
  .spread-composition[data-count="3"] .slot-3d-box {
    width: 100%;
    max-width: 420px;
    justify-self: center;
  }
}


/* Paid one-card reading — balanced composition */

.spread-composition[data-mode="paid-reading"][data-count="1"] {
  grid-template-columns: minmax(0, 1fr);
  justify-items: stretch;
  align-items: center;
}

.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot {
  position: relative;
  width: min(100%, 1200px);
  margin: 0 auto;
  display: block;
  min-width: 0;
  transform: translateX(-24px);
  transition: transform .8s cubic-bezier(.22,.8,.25,1);
}

/* Open state — shift the whole composition further left */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open {
  transform: translateX(-90px);
}

/* Card */
.spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box {
  position: relative;
  left: 0;
  width: min(460px, 48vw);
  max-width: 460px;
  margin: 0 auto;
  transition: left .8s cubic-bezier(.22,.8,.25,1);
}

/* Paid reading button — soft gold */
.spread-composition[data-mode="paid-reading"] .reading-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid rgba(168,137,83,.24);
  border-radius: 4px;
  background: transparent;
  color: #9a8665;
  box-shadow: none;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: .08em;
  text-transform: uppercase;
  cursor: pointer;
  z-index: 8;
  transition: background .25s ease, border-color .25s ease,
             color .25s ease;
}

.spread-composition[data-mode="paid-reading"][data-count="1"] .reading-toggle {
  position: absolute;
  left: calc(50% + min(254px, 24vw) + 18px);
  top: 50%;
  transform: translateY(-50%);
  margin: 0;
}

.spread-composition[data-mode="paid-reading"] .reading-toggle:hover {
  background: rgba(250,246,237,.35);
  border-color: rgba(168,137,83,.48);
color: #817052;
}

.spread-composition[data-mode="paid-reading"] .reading-toggle-arrow {
  font-size: 17px;
  line-height: 1;
}

/* Interpretation — adaptive height, no inner scrolling */

.spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-card {
  position: absolute;
  left: calc(50% + 20px);
  top: 50%;
  width: min(520px, calc(50% - 30px));
  height: auto;
  max-height: 0;
  min-height: 0;
  overflow: hidden;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 18px;
  background: transparent;
  box-shadow: none;
  opacity: 0;
  transform: translate(24px, -50%);
  pointer-events: none;
  gap: 12px;
  transition:
    opacity .45s ease,
    transform .65s ease,
    padding .45s ease,
    border-color .45s ease,
    background .45s ease,
    box-shadow .45s ease;
}

.spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-title {
  font-size: clamp(26px, 3vw, 34px);
  line-height: 1.12;
}

.spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-text {
  font-size: 15px;
  line-height: 1.75;
}

/* Preserve card position without colliding with reading panel */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
  left: -224px;
}

/* Close button */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .reading-toggle {
  top: calc(50% - 220px);
  left: calc(50% + 26px);
  opacity: 1;
  pointer-events: auto;
  z-index: 8;
}

/* Open panel — natural content height, safe viewport scroll cap */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card {
  left: calc(50% + 26px);
  width: min(500px, calc(50% - 36px));
  max-height: min(76vh, 720px);
  height: auto;
  padding: 28px clamp(22px, 3vw, 38px);
  border-color: rgba(255, 255, 255, 0.9);
background: linear-gradient(
  145deg,
  rgba(255, 255, 252, 0.72),
  rgba(248, 244, 235, 0.62)
);
backdrop-filter: blur(24px) saturate(135%);
-webkit-backdrop-filter: blur(24px) saturate(135%);
box-shadow:
  inset 0 1px 0 rgba(255, 255, 255, 0.95),
  inset 0 -1px 0 rgba(220, 207, 187, 0.18),
  0 18px 48px rgba(58, 49, 37, 0.09),
  0 3px 10px rgba(58, 49, 37, 0.035);
  opacity: 1;
  transform: translate(0, -50%);
  pointer-events: auto;
  overflow-y: auto;
  scrollbar-width: thin;
}

@media (max-width:760px) {
  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot {
    width: 100%;
    transform: none;
    transition: none;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto auto;
    grid-template-areas:
      "card"
      "control"
      "panel";
    justify-items: center;
    row-gap: 14px;
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open {
    transform: none;
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box {
    width: min(420px, 70vw);
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .reading-toggle {
    justify-self: center;
    align-self: center;
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
    transform: translateY(-4px) scale(.96);
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card {
    width: calc(100vw - 36px);
    max-height: none;
    height: auto;
    padding: 24px 20px;
    overflow: visible;
  }
}

/* Card moves left when interpretation opens */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
  left: -210px;
}

/* Close button */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .reading-toggle {
  top: calc(50% - 220px);
  left: calc(50% + 20px);
  opacity: 1;
  pointer-events: auto;
  z-index: 8;
}

/* Open interpretation panel — natural height */
.spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card {
  max-height: none;
  height: auto;
  padding: 28px clamp(22px, 3vw, 38px);
  border-color: rgba(255, 255, 255, 0.9);
background: linear-gradient(
  145deg,
  rgba(255, 255, 252, 0.72),
  rgba(248, 244, 235, 0.62)
);
backdrop-filter: blur(24px) saturate(135%);
-webkit-backdrop-filter: blur(24px) saturate(135%);
box-shadow:
  inset 0 1px 0 rgba(255, 255, 255, 0.95),
  inset 0 -1px 0 rgba(220, 207, 187, 0.18),
  0 18px 48px rgba(58, 49, 37, 0.09),
  0 3px 10px rgba(58, 49, 37, 0.035);
  transform: translate(0, -50%);
  pointer-events: auto;
  overflow: visible;
}

@media (max-width:760px) {
  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot {
    width: 100%;
    transform: none;
    transition: none;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto auto;
    grid-template-areas:
      "card"
      "control"
      "panel";
    justify-items: center;
    row-gap: 14px;
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open {
    transform: none;
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box {
    width: min(420px, 70vw);
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .reading-toggle {
    justify-self: center;
    align-self: center;
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
    transform: translateY(-4px) scale(.96);
  }

  .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card {
    width: calc(100vw - 36px);
    max-height: 78vh;
    padding: 24px 20px;
  }
}
    .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-card {
  scrollbar-width: none;
}

.spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-card::-webkit-scrollbar {
  display: none;
}

/* Compact text without separate panels */
.pushup-card {
  width: 100%;
  min-width: 0;
  padding: 4px 2px 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  opacity: 0;
  transform: translateY(28px) scale(.98);
  transition: opacity .55s var(--ease), transform .6s var(--ease-spring);
}

.pushup-card.is-revealed {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.pushup-meta {
  font-size: 9px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
  overflow-wrap: anywhere;
}

.pushup-title {
  margin: 0;
  font: 500 clamp(20px, 2vw, 26px)/1.08 var(--serif);
  color: var(--ink);
  overflow-wrap: anywhere;
}

.pushup-text {
  margin: 2px 0 4px;
  font-size: 12px;
  line-height: 1.5;
  color: #54504a;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.pushup-question {
  margin-top: 5px;
  padding-top: 8px;
  border-top: 1px solid rgba(168,137,83,.25);
}

.pushup-question-label {
  font-size: 9px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--gold);
  font-weight: 600;
}

.pushup-question p {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.48;
  color: var(--ink);
}

/* Premium editorial layout — single card modal */

@media (min-width: 761px) {
  .spread-modal[data-mode="browse"] {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 252, 0.90),
    rgba(248, 244, 235, 0.86)
  );
  backdrop-filter: blur(28px) saturate(125%);
  -webkit-backdrop-filter: blur(28px) saturate(125%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    0 24px 64px rgba(58, 49, 37, 0.16);
}

  .spread-modal[data-mode="browse"] .spread-composition {
    grid-template-columns: minmax(0, 1fr);
    width: 100%;
    justify-content: center;
  }

  .spread-modal[data-mode="browse"] .spread-slot {
    display: grid;
    grid-template-columns: minmax(320px, 380px) minmax(0, 490px);
    gap: clamp(32px, 4vw, 64px);
    align-items: center;
    justify-content: center;
  }

  .spread-modal[data-mode="browse"] .slot-3d-box {
    width: 100%;
    max-width: 380px;
    justify-self: center;
    align-self: center;
    margin: 0;
  }

  .spread-modal[data-mode="browse"] .pushup-card {
    width: 100%;
    max-width: 490px;
    justify-self: start;
    align-self: center;
    margin: 0;
    gap: 11px;
    position: relative;
    top: 0;
  }
}
    /* Soft glass highlight */
@media (min-width: 761px) {
  .spread-modal[data-mode="browse"] {
    position: relative;
    overflow: hidden;
  }

  .spread-modal[data-mode="browse"]::before {
    content: "";
    position: absolute;
    top: 0;
    left: 8%;
    width: 84%;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.95),
      rgba(255, 255, 255, 0.7),
      transparent
    );
    box-shadow: 0 0 12px rgba(255, 255, 255, 0.55);
    pointer-events: none;
    z-index: 5;
  }
}
    /* Transparent header inside glass card modal */
.spread-modal[data-mode="browse"] .spread-modal-head {
  background: transparent;
}

  /* Rounded Threshold & Boosty Modals */
    .dialog-card{position:relative;width:min(490px,100%);padding:34px 32px 30px;border-radius:var(--radius-modal);background:var(--paper);color:var(--ink);border:1px solid var(--line);box-shadow:0 32px 84px rgba(40,39,37,.24);animation:dialogPop .38s var(--ease-spring) both}
    @keyframes dialogPop{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:none}}
    .dialog-title{margin:10px 0 12px;font:500 clamp(28px,3.2vw,36px)/1.08 var(--serif)}
    .dialog-text{margin:0 0 24px;font-size:14.5px;line-height:1.65;color:#54504a}
    .dialog-actions{display:flex;flex-wrap:wrap;gap:10px}
    /* Individual Reading — Keys to Your Question */
.reading-dialog {
  width: min(760px, 100%);
  max-height: min(90vh, 900px);
  overflow-y: auto;
  padding: clamp(26px, 4vw, 42px);
}

.reading-intro {
  max-width: 570px;
  margin-bottom: 25px;
}

.reading-subtitle {
  margin: 0;
  color: #625c53;
  font-size: 14px;
  line-height: 1.65;
}

.reading-question-label {
  display: block;
  margin: 0 0 9px;
  font-size: 11px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--gold);
}

.reading-question {
  display: block;
  width: 100%;
  min-height: 104px;
  resize: vertical;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: rgba(255,255,255,.55);
  color: var(--ink);
  font: inherit;
  font-size: 14px;
  line-height: 1.55;
  outline: none;
  transition: border-color .2s, box-shadow .2s;
}

.reading-question:focus {
  border-color: var(--gold);
  box-shadow: 0 0 0 3px rgba(190,151,82,.12);
}
    
.reading-email-wrap {
  margin: 0 0 16px;
}

.reading-email {
  min-height: 48px;
  height: 48px;
  resize: none;
  padding: 11px 14px;
  line-height: 1.3;
}

.reading-email-note {
  margin: 7px 0 0;
  color: #777067;
  font-size: 11px;
  line-height: 1.45;
}


.reading-plans {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 22px 0;
}

.reading-plan {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 174px;
  padding: 18px 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: rgba(255,255,255,.38);
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  transition: border-color .2s, background .2s, transform .2s;
}

.reading-plan:hover {
  border-color: var(--gold);
  transform: translateY(-2px);
}

.reading-plan[aria-pressed="true"] {
  border-color: var(--gold);
  background: rgba(190,151,82,.10);
  box-shadow: inset 0 0 0 1px var(--gold);
}

.reading-plan-number {
  margin-bottom: 12px;
  color: var(--gold);
  font: 500 25px/1 var(--serif);
}

.reading-plan-title {
  margin-bottom: 8px;
  font: 500 17px/1.2 var(--serif);
}

.reading-plan-description {
  flex: 1;
  color: #625c53;
  font-size: 12px;
  line-height: 1.45;
}

.reading-plan-price {
  margin-top: 16px;
  font: 500 20px/1 var(--serif);
  white-space: nowrap;
}

.reading-payment-note {
  margin: 0;
  color: #777067;
  font-size: 12px;
  line-height: 1.5;
}

.reading-continue {
  width: 100%;
  margin-top: 16px;
}

.reading-continue:disabled {
  opacity: .48;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 600px) {
  .reading-dialog {
    padding: 26px 18px 22px;
  }

  .reading-plans {
    grid-template-columns: 1fr;
    gap: 9px;
  }

  .reading-plan {
    min-height: 0;
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr) auto;
    align-items: center;
    column-gap: 10px;
    padding: 14px;
  }

  .reading-plan-number {
    grid-row: 1 / span 2;
    margin: 0;
  }

  .reading-plan-title {
    margin: 0;
  }

  .reading-plan-description {
    grid-column: 2;
  }

  .reading-plan-price {
    grid-column: 3;
    grid-row: 1 / span 2;
    margin: 0;
    font-size: 18px;
  }
}
    .spread-modal-actions {
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: wrap !important;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 100%;
  order: 2;
  margin: 22px auto 0;
  padding-top: 0;
  border-top: 0;
}

.spread-modal-actions[hidden] {
  display: none !important;
}

.spread-modal-actions .button {
  flex: 0 1 auto;
  width: auto;
  white-space: nowrap;
}
/* 3D card interaction and fallback image */
.slot-3d-box {
  position: relative;
  width: 100%;
  max-width: 360px;
  aspect-ratio: 9 / 16;
  border-radius: 16px;
  cursor: grab;
  touch-action: none;
  outline: none;
  z-index: 4;
  transition: transform .2s;
}

.slot-3d-box.dragging {
  cursor: grabbing;
}

.slot-3d-fallback {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 14px;
  opacity: 0;
  pointer-events: none;
}

.slot-3d-box.no-webgl .slot-3d-fallback {
  opacity: 1;
}
    /* Hidden Author Preview Floating Panel (?preview=all) */
    .preview-dock{position:fixed;right:20px;bottom:20px;z-index:1050;display:none;align-items:center;gap:10px;flex-wrap:wrap;max-width:calc(100vw - 40px);padding:12px 16px;border-radius:var(--radius-card);background:var(--white);border:1px solid var(--gold);box-shadow:0 20px 50px rgba(40,39,37,.2)}
    .preview-dock.open{display:flex}
    .preview-dock-label{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);font-weight:600;margin-right:4px}
    .preview-dock button{min-height:34px;padding:0 13px;border-radius:999px;border:1px solid var(--line);background:var(--sand);color:var(--ink);font-size:10px;letter-spacing:.06em;cursor:pointer;transition:background-color .2s,border-color .2s}
    .preview-dock button:hover{background:#e6ddce;border-color:var(--gold)}

    .toast{position:fixed;z-index:1300;left:50%;bottom:25px;transform:translate(-50%,20px);background:#302e2a;color:#fff;padding:11px 20px;border-radius:999px;font-size:11px;opacity:0;pointer-events:none;transition:.3s}
    .toast.show{opacity:1;transform:translate(-50%,0)}
    .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

    /* Responsive Breakpoints */
    @media(max-width:980px){
      .nav-links{gap:16px}
      .nav-links a:nth-child(4){display:none}
      .gallery-card{flex-basis:calc((100% - 60px) / 4);max-width:calc((100% - 60px) / 4)}
      .deck-head,.gallery-header,.directions-head,.about-story-grid{grid-template-columns:1fr;gap:16px}
      .deck-head .section-intro{justify-self:start;max-width:600px}
      .spread-composition[data-count="3"] {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
    }
    @media(max-width:760px){
      .wrap,.deck-head-shell,.deck-modes-shell,.deck-bottom{width:calc(100% - 32px)}
      .deck-stage-shell{width:calc(100% - 16px)}
      .topbar{height:64px}
      .brand{font-size:13px;letter-spacing:.08em}
      .nav-links{display:none}
      .hero{padding:112px 0 54px;min-height:auto}
      .hero-grid{grid-template-columns:1fr;gap:16px}
      .hero-art{height:385px;min-height:385px;padding-bottom:26px}
      .hero-art:before{width:310px}
      .hero-art:after{width:245px}
      .hero-card{width:140px}
      .hero-card.one{transform:translate(-70px,6px) rotate(-13deg)}
      .hero-card.two{transform:translate(56px,-12px) rotate(8deg)}
      .hero-card.three{transform:translate(0,12px) rotate(1deg) scale(1.1)}
      .section,.gallery-section,.directions-section,.editions{padding:64px 0}
      .about-section{padding:64px 0 72px}
      .deck-section{padding:56px 0 64px}
      .personal-section{padding:56px 0 64px}
      .hero{padding-bottom:48px}

      .deck-section{padding:54px 0 64px}
      .gallery{gap:24px 14px}
      .gallery-card{flex-basis:calc((100% - 14px) / 2);max-width:calc((100% - 14px) / 2)}
      .directions-grid{grid-template-columns:1fr}
      .direction-card{grid-template-columns:minmax(88px,112px) minmax(0,1fr);gap:18px;padding:20px}
      .edition-grid{grid-template-columns:1fr}
      .personal-row,.footer-row,.footer-bottom,.deck-bottom-line{flex-direction:column;align-items:flex-start}
      .status-line{text-align:left}
      .spread-modal{padding:14px 14px 18px}
      .spread-modal-help{display:none}
      .spread-composition[data-count="1"]{grid-template-columns:1fr;gap:14px}
      .spread-composition[data-count="1"] .spread-slot{display:flex}
      .spread-composition[data-count="2"],.spread-composition[data-count="3"]{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:clamp(250px,78vw,305px);justify-content:start;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-inline:10px;gap:14px;padding:4px 10px 8px;scrollbar-width:none}
      .spread-composition[data-count="2"]::-webkit-scrollbar,.spread-composition[data-count="3"]::-webkit-scrollbar{display:none}
      .spread-composition[data-count="2"] .spread-slot,.spread-composition[data-count="3"] .spread-slot{scroll-snap-align:center}
      .slot-3d-box,
.spread-composition[data-count="1"] .slot-3d-box,
.spread-composition[data-count="2"] .slot-3d-box,
.spread-composition[data-count="3"] .slot-3d-box {
  max-width: clamp(180px, 58vw, 220px);
}

.pushup-card {
  padding: 4px 2px 0;
  gap: 6px;
}
      .pushup-title{font-size:clamp(21px,5.5vw,25px)}
      .pushup-text{font-size:12.5px;line-height:1.5;margin:0 0 4px}
      .about-video-stage{aspect-ratio:auto;max-height:none;min-height:0}
      .about-motion-card{width:clamp(104px,28vw,148px)}
    }
    @media(prefers-reduced-motion:reduce){
      *,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}
      .deck-curtain{display:none}
      .hero-copy .hero-kicker,.hero-copy h1,.hero-copy .hero-subtitle,.hero-copy .hero-description,.hero-copy .hero-note,.hero-copy .actions,.reveal-on-scroll,.pushup-card{opacity:1;transform:none;filter:none;animation:none}
    }
    html.lang-en-pending body{visibility:hidden}
    /* User's question in paid reading */
.paid-user-question {
  margin: 0 0 6px;
  color: #8d7958;
  font-family: 'Manrope', Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.65;
  font-style: normal;
}

/* Close button inside the expanded interpretation panel */
.spread-composition[data-mode="paid-reading"][data-count="1"]
.spread-slot.is-reading-open .pushup-card .reading-toggle {
  position: relative;
  top: auto;
  left: auto;
  transform: none;
  align-self: flex-start;
  margin: 14px 0 0;
  opacity: 1;
  pointer-events: auto;
}
    

/* Paid readings with 2 or 3 cards */

.spread-composition[data-mode="paid-reading"][data-count="2"],
.spread-composition[data-mode="paid-reading"][data-count="3"] {
  display: grid;
  width: 100%;
  height: auto;
  min-height: 0;
  grid-auto-flow: row;
  align-content: start;
  align-items: center;
  overflow: visible;
  padding: 0;
}

/* Two cards: closed state — cards centered, button below */
.spread-composition[data-mode="paid-reading"][data-count="2"] {
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto;
  gap: 18px;
}

/* Two cards: open state — cards left, reading right */
.spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open {
  grid-template-columns: minmax(0, 840px) minmax(340px, 460px);
  grid-template-rows: auto;
  width: min(100%, 1324px);
  justify-content: center;
  align-items: center;
  gap: 24px;
}

/* Three cards: interpretation always below */
.spread-composition[data-mode="paid-reading"][data-count="3"] {
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto auto;
  gap: 18px;
}

.spread-composition[data-mode="paid-reading"] .paid-spread-cards {
  display: grid;
  width: 100%;
  height: auto;
  min-height: 0;
  align-items: start;
  align-content: start;
  grid-column: 1;
  grid-row: 1;
  gap: 0;
  transition: transform .8s cubic-bezier(.22,.8,.25,1);
}

/* Two cards */
.spread-composition[data-mode="paid-reading"][data-count="2"] .paid-spread-cards {
  grid-template-columns: repeat(2, minmax(0, 420px));
  justify-content: center;
  max-width: 840px;
  margin: 0 auto;
}

/* Two cards when reading is open */
.spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-cards {
  grid-column: 1;
  grid-row: 1;
  justify-content: end;
  margin: 0;
  transform: translateX(-8px);
}

/* Three cards */
.spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-cards {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  justify-content: center;
}

/* Individual card descriptions are not used in shared readings */
.spread-composition[data-mode="paid-reading"] .paid-spread-cards .pushup-card {
  display: none !important;
}

.spread-composition[data-mode="paid-reading"] .paid-spread-cards .spread-slot {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Shared reading area */
.spread-composition[data-mode="paid-reading"] .paid-spread-reading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: auto;
  min-height: 0;
  margin: 0;
  padding: 0;
  gap: 12px;
  grid-column: 1;
  grid-row: 2;
}

/* Two cards when open: reading on the right */
.spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-reading {
  position: absolute;
  right: 0;
  left: auto;
  top: 50%;
  width: min(460px, 36%);
  transform: translateY(-50%);
  align-items: stretch;
  justify-content: center;
}

.spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-panel {
  width: 100%;
  box-sizing: border-box;
}

/* Three cards: reading remains below */
.spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-reading {
  grid-column: 1;
  grid-row: 2;
  align-items: center;
}

/* Shared interpretation panel — glass style */

.spread-composition[data-mode="paid-reading"] .paid-spread-panel {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  max-height: 78vh;
  overflow-y: auto;
  padding: 28px clamp(22px, 3vw, 38px);

  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 20px;

  background: linear-gradient(
    145deg,
    rgba(255, 255, 252, 0.72),
    rgba(248, 244, 235, 0.62)
  );

  backdrop-filter: blur(24px) saturate(135%);
  -webkit-backdrop-filter: blur(24px) saturate(135%);

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(220, 207, 187, 0.18),
    0 18px 48px rgba(58, 49, 37, 0.09),
    0 3px 10px rgba(58, 49, 37, 0.035);

  color: var(--ink);
  gap: 16px;
}
    .spread-composition[data-mode="paid-reading"] .paid-spread-panel[hidden] {
  display: none !important;
}
.spread-composition[data-mode="paid-reading"] .paid-spread-result {
  width: 100%;
  font-size: 15px;
  line-height: 1.75;
  color: #54504a;
  overflow-wrap: anywhere;
}

.spread-composition[data-mode="paid-reading"] .paid-spread-panel .reading-toggle {
  align-self: flex-start;
  margin-top: 8px;
}
.spread-composition[data-mode="paid-reading"] .paid-spread-toggle {
  align-self: center;
}

/* Mobile: all spreads keep the reading below the cards */
@media (max-width: 760px) {
  .spread-composition[data-mode="paid-reading"][data-count="2"],
  .spread-composition[data-mode="paid-reading"][data-count="3"],
  .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto;
    width: 100%;
    gap: 14px;
  }

  .spread-composition[data-mode="paid-reading"] .paid-spread-cards {
    display: grid;
    grid-column: 1;
    grid-row: 1;
    grid-auto-flow: column;
    grid-auto-columns: clamp(250px, 78vw, 305px);
    grid-template-columns: none;
    justify-content: start;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 10px;
    gap: 14px;
    padding: 4px 10px 8px;
    scrollbar-width: none;
    transform: none !important;
  }

  .spread-composition[data-mode="paid-reading"] .paid-spread-cards::-webkit-scrollbar {
    display: none;
  }

  .spread-composition[data-mode="paid-reading"] .paid-spread-cards .spread-slot {
    scroll-snap-align: center;
  }

  .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-reading,
  .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-reading {
    grid-column: 1;
    grid-row: 2;
    width: 100%;
  }

  .spread-composition[data-mode="paid-reading"] .paid-spread-panel {
    width: 100%;
    max-height: 78vh;
    padding: 24px 20px;
  }
}
    
/* Two-card paid reading — smooth transition */

@media (min-width: 1025px) {
  .spread-composition[data-mode="paid-reading"][data-count="2"] {
    position: relative;
    width: min(100%, 1324px);
    min-height: 540px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto;
    gap: 18px;
  }

  .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto;
    gap: 18px;
  }

  .spread-composition[data-mode="paid-reading"][data-count="2"] .paid-spread-cards {
    grid-column: 1;
    grid-row: 1;
    grid-template-columns: repeat(2, minmax(0, clamp(230px, 25vw, 350px)));
    justify-content: center;
    max-width: clamp(476px, 52vw, 720px);
    margin: 0 auto;
    transform: translateX(-48px);
    transition: transform .8s cubic-bezier(.22,.8,.25,1);
  }

  .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-cards {
    grid-column: 1;
    grid-row: 1;
    margin: 0 auto;
    transform: translateX(calc(-1 * clamp(150px, 15vw, 220px)));
  }

  /* Button and reading panel stay beside the cards without colliding */
  .spread-composition[data-mode="paid-reading"][data-count="2"] .paid-spread-reading {
    position: absolute;
    right: 0;
    top: 50%;
    left: auto;
    width: max-content;
    transform: translateY(-50%);
    grid-column: auto;
    grid-row: auto;
  }

  .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-reading {
    position: absolute;
    right: 0;
    left: auto;
    top: 50%;
    width: min(440px, 35vw);
    transform: translateY(-50%);
    align-items: stretch;
  }
}
    /* Three-card spread — clean breathing space below header */
@media (min-width: 761px) {
  .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-cards {
    margin-top: 0;
  }
}
    /* Premium interpretation panel — three cards only */

.spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-reading {
  width: 100%;
  align-items: center;
  gap: 18px;
}

.spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-panel {
  width: min(100%, 1250px);
  max-height: none;
  overflow-y: visible;
  box-sizing: border-box;
  padding: 34px clamp(24px, 4vw, 46px);

  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 20px;

  background: linear-gradient(
    145deg,
    rgba(255, 255, 252, 0.72),
    rgba(248, 244, 235, 0.62)
  );

  backdrop-filter: blur(24px) saturate(135%);
  -webkit-backdrop-filter: blur(24px) saturate(135%);

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(220, 207, 187, 0.18),
    0 18px 48px rgba(58, 49, 37, 0.09),
    0 3px 10px rgba(58, 49, 37, 0.035);

  gap: 18px;
}

@media (max-width: 760px) {
  .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-panel {
    width: 100%;
    max-height: none;
    overflow-y: visible;
    padding: 24px 20px;
    border-radius: 16px;
  }

  .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-result {
    font-size: 15px;
    line-height: 1.7;
  }
}
    


/* Free/paid spread modal chrome (cards first, actions strictly below) */
.spread-modal[data-mode="spread"],
.spread-modal[data-mode="paid-reading"] {
  display: flex;
  flex-direction: column;
}
.spread-modal[data-mode="spread"] .spread-modal-head,
.spread-modal[data-mode="paid-reading"] .spread-modal-head { order: 0; }
.spread-modal[data-mode="spread"] .spread-composition,
.spread-modal[data-mode="paid-reading"] .spread-composition { order: 1; }
.spread-modal[data-mode="spread"] .spread-modal-actions,
.spread-modal[data-mode="paid-reading"] .spread-modal-actions { order: 2; }
.spread-modal[data-mode="spread"] .modal-close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  float: none;
}
.spread-modal[data-mode="spread"] .spread-modal-actions {
  position: relative;
  z-index: 10;
  display: flex;
  visibility: visible;
  opacity: 1;
  justify-content: center;
  flex-wrap: wrap;
  margin: 22px auto 0;
}
.spread-modal[data-mode="spread"] .spread-modal-actions[hidden] {
  display: none !important;
}

/* =====================================================================
       MOBILE / TABLET — unified reading layout (free + paid)
       Theme colors preserved; stacking & card sizes fixed for phones
       ===================================================================== */
    @media (max-width: 760px) {
      /* Modal shell */
      .spread-modal {
        width: 100%;
        max-height: 100dvh;
        max-height: 100vh;
        padding: 12px 10px 20px;
        border-radius: 18px;
      }

      .spread-modal[data-mode="spread"],
      .spread-modal[data-mode="paid-reading"] {
        background: transparent;
        border-color: transparent;
        box-shadow: none;
        transform: none;
        padding: 10px 8px 16px;
      }

      .spread-modal-head {
        padding: 4px 42px 10px 4px;
        margin-bottom: 8px;
      }

      .modal-close-btn {
        width: 36px;
        height: 36px;
        top: 8px;
        right: 8px;
      }

      .spread-modal-actions {
        order: 2 !important;
        display: grid !important;
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        gap: 10px !important;
        width: 100% !important;
        margin: 18px auto 4px !important;
      }

      .spread-modal-actions[hidden] {
        display: none !important;
      }

      .spread-modal-actions .button {
        width: 100% !important;
        min-height: 44px !important;
        padding: 10px 12px !important;
        font-size: 10px !important;
        line-height: 1.25 !important;
        white-space: normal !important;
        text-align: center !important;
      }

      .spread-modal-actions .button:last-child:nth-child(odd) {
        grid-column: 1 / -1;
      }

      /* Composition root */
      .spread-composition,
      .spread-composition[data-mode="paid-reading"],
      .spread-composition[data-mode="spread"] {
        display: grid !important;
        grid-template-columns: minmax(0, 1fr) !important;
        width: 100% !important;
        max-width: 100% !important;
        gap: 12px !important;
        padding: 0 !important;
        min-height: 0 !important;
        position: relative !important;
        transform: none !important;
      }

      /* ——— ONE CARD ——— */
      .spread-composition[data-mode="paid-reading"][data-count="1"],
      .spread-composition[data-mode="spread"][data-count="1"] {
        grid-template-columns: minmax(0, 1fr) !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot,
      .spread-composition[data-mode="spread"][data-count="1"] .spread-slot {
        position: relative !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: flex-start !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 auto !important;
        transform: none !important;
        transition: none !important;
        gap: 12px !important;
        min-width: 0 !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open,
      .spread-composition[data-mode="spread"][data-count="1"] .spread-slot.is-reading-open {
        transform: none !important;
      }

      /* Card size — readable on phone, not oversized */
      .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box,
      .spread-composition[data-mode="spread"][data-count="1"] .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box,
      .spread-composition[data-mode="spread"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
        position: relative !important;
        left: 0 !important;
        right: auto !important;
        top: auto !important;
        width: min(220px, 58vw) !important;
        max-width: 220px !important;
        margin: 0 auto !important;
        transform: none !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
        transform: translateY(-2px) scale(0.97) !important;
      }

      /* Toggle — under the card, full-width friendly */
      .spread-composition[data-mode="paid-reading"][data-count="1"] .reading-toggle,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .reading-toggle,
      .spread-composition[data-mode="spread"][data-count="1"] .reading-toggle {
        position: relative !important;
        left: auto !important;
        top: auto !important;
        right: auto !important;
        transform: none !important;
        align-self: center !important;
        width: auto !important;
        min-height: 40px !important;
        padding: 0 16px !important;
        margin: 0 !important;
        opacity: 1 !important;
        pointer-events: auto !important;
        z-index: 8 !important;
      }

      /* Interpretation panel — full width under card */
      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-card,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card {
        position: relative !important;
        left: auto !important;
        top: auto !important;
        right: auto !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        max-height: none !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        border: 1px solid transparent !important;
        border-radius: 16px !important;
        background: transparent !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        opacity: 0 !important;
        transform: translateY(12px) !important;
        pointer-events: none !important;
        overflow: visible !important;
        gap: 10px !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card {
        padding: 18px 16px !important;
        border-color: rgba(255, 255, 255, 0.9) !important;
        background: linear-gradient(
          145deg,
          rgba(255, 255, 252, 0.88),
          rgba(248, 244, 235, 0.82)
        ) !important;
        backdrop-filter: blur(18px) saturate(130%) !important;
        -webkit-backdrop-filter: blur(18px) saturate(130%) !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.95),
          0 12px 32px rgba(58, 49, 37, 0.1) !important;
        opacity: 1 !important;
        transform: none !important;
        pointer-events: auto !important;
      }

      /* When toggle is moved inside open panel */
      .spread-composition[data-mode="paid-reading"][data-count="1"]
      .spread-slot.is-reading-open .pushup-card .reading-toggle {
        position: relative !important;
        top: auto !important;
        left: auto !important;
        transform: none !important;
        align-self: flex-start !important;
        margin: 10px 0 0 !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-title {
        font-size: clamp(22px, 6vw, 28px) !important;
        line-height: 1.15 !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-text,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-question p {
        font-size: 14px !important;
        line-height: 1.65 !important;
      }

      .paid-user-question {
        font-size: 13px !important;
      }

      /* ——— TWO / THREE CARDS ——— */
      .spread-composition[data-mode="paid-reading"][data-count="2"],
      .spread-composition[data-mode="paid-reading"][data-count="3"],
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open {
        grid-template-columns: minmax(0, 1fr) !important;
        grid-template-rows: auto auto !important;
        width: 100% !important;
        min-height: 0 !important;
        gap: 14px !important;
        position: relative !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-cards {
        display: grid !important;
        grid-column: 1 !important;
        grid-row: 1 !important;
        grid-auto-flow: column !important;
        grid-auto-columns: min(72vw, 200px) !important;
        grid-template-columns: none !important;
        justify-content: start !important;
        align-items: start !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        padding: 4px 4px 10px !important;
        gap: 12px !important;
        overflow-x: auto !important;
        overflow-y: visible !important;
        scroll-snap-type: x mandatory !important;
        scroll-padding-inline: 8px !important;
        -webkit-overflow-scrolling: touch !important;
        scrollbar-width: none !important;
        transform: none !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-cards::-webkit-scrollbar {
        display: none !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-cards,
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-cards {
        margin-top: 0 !important;
        transform: none !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-cards .spread-slot {
        scroll-snap-align: center !important;
        min-width: 0 !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-cards .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="2"] .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="3"] .slot-3d-box {
        width: min(72vw, 200px) !important;
        max-width: 200px !important;
        margin: 0 auto !important;
      }

      /* Shared reading area — always below cards on mobile */
      .spread-composition[data-mode="paid-reading"] .paid-spread-reading,
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-reading,
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-reading {
        position: relative !important;
        grid-column: 1 !important;
        grid-row: 2 !important;
        left: auto !important;
        right: auto !important;
        top: auto !important;
        width: 100% !important;
        max-width: 100% !important;
        transform: none !important;
        align-items: stretch !important;
        justify-content: flex-start !important;
        gap: 12px !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-toggle {
        align-self: center !important;
        width: auto !important;
        min-height: 40px !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-panel,
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-panel,
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-panel {
        position: relative !important;
        width: 100% !important;
        max-width: 100% !important;
        max-height: none !important;
        overflow: visible !important;
        padding: 18px 16px !important;
        border-radius: 16px !important;
        box-sizing: border-box !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-result,
      .spread-composition[data-mode="paid-reading"] .paid-spread-panel .pushup-text,
      .spread-composition[data-mode="paid-reading"] .paid-spread-panel .pushup-question p {
        font-size: 14px !important;
        line-height: 1.65 !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-panel .pushup-title {
        font-size: clamp(18px, 5vw, 22px) !important;
      }

      /* Generic slot size fallback inside reading modals */
      .spread-composition[data-mode="paid-reading"] .slot-3d-box {
        max-width: 200px !important;
      }

      /* Browse mode single card on mobile */
      .spread-modal[data-mode="browse"] .spread-composition {
        grid-template-columns: 1fr !important;
      }

      .spread-modal[data-mode="browse"] .spread-slot {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        gap: 14px !important;
      }

      .spread-modal[data-mode="browse"] .slot-3d-box {
        width: min(240px, 64vw) !important;
        max-width: 240px !important;
        margin: 0 auto !important;
      }

      .spread-modal[data-mode="browse"] .pushup-card {
        width: 100% !important;
        max-width: 100% !important;
        padding: 4px 2px 0 !important;
      }

      /* Safe area for notched phones */
      .spread-modal {
        padding-bottom: max(16px, env(safe-area-inset-bottom, 0px));
      }
    }

    /* Narrow phones */
    @media (max-width: 380px) {
      .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
        width: min(200px, 62vw) !important;
        max-width: 200px !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-cards {
        grid-auto-columns: min(78vw, 180px) !important;
      }

      .spread-composition[data-mode="paid-reading"] .paid-spread-cards .slot-3d-box {
        width: min(78vw, 180px) !important;
        max-width: 180px !important;
      }

      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-text,
      .spread-composition[data-mode="paid-reading"] .paid-spread-result {
        font-size: 13px !important;
      }
    }


    /* =====================================================================
       Gold arcana shine — warm metal flash, not white glare
       Timing: decisive sweep + pause (ambient ~3.4s, hover ~0.85s)
       ===================================================================== */
    @keyframes card-shine-sweep {
      0%   { transform: translateX(-140%) skewX(-18deg); opacity: 0; }
      8%   { opacity: 0; }
      18%  { opacity: 1; }
      42%  { opacity: 0.85; }
      62%  { opacity: 0; }
      100% { transform: translateX(160%) skewX(-18deg); opacity: 0; }
    }

    .gallery-face,
    .direction-thumb,
    .slot-3d-box {
      position: relative;
      overflow: hidden;
    }
    .hero-card {
      overflow: hidden;
    }

    .gallery-face::after,
    .hero-card::after,
    .direction-thumb::after,
    .slot-3d-box::after {
      content: '';
      position: absolute;
      top: -12%;
      bottom: -12%;
      left: 0;
      width: 28%;
      background: linear-gradient(
        105deg,
        transparent 0%,
        rgba(168, 137, 83, 0) 20%,
        rgba(168, 137, 83, 0.15) 38%,
        rgba(212, 175, 95, 0.42) 48%,
        rgba(236, 201, 120, 0.55) 50%,
        rgba(168, 137, 83, 0.28) 54%,
        rgba(120, 90, 45, 0.08) 62%,
        transparent 78%
      );
      transform: translateX(-140%) skewX(-18deg);
      pointer-events: none;
      z-index: 4;
      opacity: 0;
      mix-blend-mode: soft-light;
    }

    /* Gallery: ambient gold + stronger pass on hover */
    .gallery-card .gallery-face::after {
      animation: card-shine-sweep 3.4s cubic-bezier(0.4, 0.0, 0.2, 1) infinite;
    }
    .gallery-card:nth-child(3n+1) .gallery-face::after { animation-delay: 0s; }
    .gallery-card:nth-child(3n+2) .gallery-face::after { animation-delay: 1.1s; }
    .gallery-card:nth-child(3n+3) .gallery-face::after { animation-delay: 2.2s; }

    .gallery-card:hover .gallery-face::after,
    .gallery-card:focus-visible .gallery-face::after {
      mix-blend-mode: overlay;
      width: 34%;
      animation: card-shine-sweep 0.85s cubic-bezier(0.22, 0.8, 0.25, 1) 1;
    }

    .hero-card::after {
      width: 32%;
      animation: card-shine-sweep 3.2s cubic-bezier(0.4, 0.0, 0.2, 1) infinite;
    }
    .hero-card.one::after { animation-delay: 0.15s; }
    .hero-card.two::after { animation-delay: 1.2s; }
    .hero-card.three::after { animation-delay: 2.1s; }

    .direction-card:hover .direction-thumb::after {
      mix-blend-mode: overlay;
      animation: card-shine-sweep 0.85s cubic-bezier(0.22, 0.8, 0.25, 1) 1;
    }

    /* Modal open cards: no container-wide shine (was too heavy over WebGL) */
    .spread-modal.open .slot-3d-box::after,
    .slot-3d-box.is-shining::after {
      animation: none !important;
      opacity: 0 !important;
    }

    /* Soft gold wash over the 3D table — quieter than card flash */
    .canvas-scroll {
      position: relative;
    }
    .canvas-scroll::after {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 3;
      background: linear-gradient(
        105deg,
        transparent 0%,
        transparent 42%,
        rgba(168, 137, 83, 0.06) 48%,
        rgba(212, 175, 95, 0.11) 50%,
        rgba(168, 137, 83, 0.05) 53%,
        transparent 60%,
        transparent 100%
      );
      background-size: 240% 100%;
      animation: tabletop-sheen 6.5s ease-in-out infinite;
      opacity: 0.9;
      mix-blend-mode: soft-light;
    }
    @keyframes tabletop-sheen {
      0%, 100% { background-position: 100% 0; }
      45%, 55% { background-position: 0% 0; }
    }

    /* Gold dust particles on cards */
    .card-particles {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 5;
      overflow: hidden;
      border-radius: inherit;
    }
    .card-particle {
      position: absolute;
      width: 3px;
      height: 3px;
      border-radius: 50%;
      background: radial-gradient(circle, #f0d78a 0%, #c4a15c 45%, transparent 72%);
      box-shadow: 0 0 6px rgba(212, 175, 95, 0.55);
      opacity: 0;
      animation: card-particle-float var(--dur, 2.4s) ease-out forwards;
      animation-delay: var(--delay, 0s);
      will-change: transform, opacity;
    }
    .card-particle.is-spark {
      width: 2px;
      height: 2px;
      background: radial-gradient(circle, #ffe9b0 0%, #a88953 50%, transparent 70%);
      box-shadow: 0 0 8px rgba(236, 201, 120, 0.65);
    }
    @keyframes card-particle-float {
      0% {
        opacity: 0;
        transform: translate(0, 8px) scale(0.4);
      }
      12% {
        opacity: 0.95;
      }
      70% {
        opacity: 0.55;
      }
      100% {
        opacity: 0;
        transform: translate(var(--tx, 12px), var(--ty, -48px)) scale(1);
      }
    }
    .gallery-image .card-particles,
    .slot-3d-box .card-particles,
    .hero-card .card-particles {
      border-radius: var(--card-radius-x) / var(--card-radius-y);
    }
    .spread-modal.open .slot-3d-box .card-particles {
      border-radius: 14px;
    }

    @media (prefers-reduced-motion: reduce) {
      .gallery-face::after,
      .hero-card::after,
      .direction-thumb::after,
      .slot-3d-box::after,
      .canvas-scroll::after {
        animation: none !important;
        opacity: 0 !important;
      }
      .card-particles { display: none !important; }
    }

    /* Video: hide empty element so fallback showcase is visible (all languages) */
    .about-video-el:not([src]),
    .about-video-el[src=""] {
      display: none !important;
    }
    .about-video-stage.has-video .about-video-el {
      display: block !important;
    }
    .about-video-stage.has-video .about-video-fallback {
      opacity: 0;
      pointer-events: none;
      transition: opacity .4s ease;
    }
    .about-video-stage.has-video.is-paused .about-video-fallback,
    .about-video-stage:not(.has-video) .about-video-fallback {
      opacity: 1;
      pointer-events: auto;
    }

    /* =====================================================================
       TABLET — 761px to 1024px (reading spreads + layout)
       ===================================================================== */
    @media (min-width: 761px) and (max-width: 1024px) {
      .wrap,
      .deck-head-shell,
      .deck-modes-shell,
      .deck-bottom {
        width: min(100% - 40px, 960px);
      }

      .gallery { gap: 24px 16px; }
      .gallery-card{flex-basis:calc((100% - 32px) / 3);max-width:calc((100% - 32px) / 3)}

      .directions-grid {
        grid-template-columns: 1fr;
      }

      .edition-grid {
        grid-template-columns: 1fr;
      }

      .about-story-grid {
        grid-template-columns: 1fr;
        gap: 32px;
        padding-top: 16px;
      }

      .about-video-stage {
        max-height: none;
        min-height: 360px;
        margin-bottom: 64px;
      }
      .about-video-cards {
        gap: clamp(28px, 4vw, 48px);
      }
      .about-motion-card {
        width: clamp(160px, 22vw, 220px);
      }
      .about-video-bar {
        margin-top: 24px;
      }
      .about-section {
        padding: 80px 0 88px;
      }
      .gallery-section,
      .directions-section {
        padding: 80px 0;
      }
      .deck-section {
        padding: 64px 0 72px;
      }
      .editions {
        padding: 80px 0;
      }
      .personal-section {
        padding: 72px 0 80px;
      }

      /* One-card reading: keep side layout with safe gap on tablet */
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot {
        transform: none;
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box {
        width: min(300px, 38vw);
        max-width: 300px;
        left: 0;
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
        left: calc(-1 * min(22vw, 175px));
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-card {
        width: min(420px, calc(50% - 24px));
        left: calc(50% + 14px);
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .reading-toggle {
        left: calc(50% + min(160px, 19vw) + 14px);
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .reading-toggle {
        left: calc(50% + 14px);
        top: calc(50% - 180px);
      }

      /* Two cards: cards on top, reading below (more stable on tablet) */
      .spread-composition[data-mode="paid-reading"][data-count="2"],
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open {
        grid-template-columns: minmax(0, 1fr) !important;
        grid-template-rows: auto auto !important;
        width: 100% !important;
        min-height: 0 !important;
        gap: 18px !important;
        position: relative !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="2"] .paid-spread-cards,
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-cards {
        grid-template-columns: repeat(2, minmax(0, 280px));
        justify-content: center;
        max-width: 600px;
        margin: 0 auto;
        transform: none !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="2"] .slot-3d-box {
        max-width: 280px;
        width: 100%;
      }
      .spread-composition[data-mode="paid-reading"][data-count="2"] .paid-spread-reading,
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-reading {
        position: relative !important;
        grid-column: 1 !important;
        grid-row: 2 !important;
        left: auto !important;
        right: auto !important;
        top: auto !important;
        width: min(100%, 640px) !important;
        margin: 0 auto !important;
        transform: none !important;
        align-items: stretch !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-panel {
        width: 100%;
      }

      /* Three cards */
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-cards {
        margin-top: -16px;
        grid-template-columns: repeat(3, minmax(0, 200px));
        justify-content: center;
        gap: 12px;
        max-width: 660px;
        margin-left: auto;
        margin-right: auto;
      }
      .spread-composition[data-mode="paid-reading"][data-count="3"] .slot-3d-box {
        max-width: 200px;
      }
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-panel {
        width: min(100%, 720px);
        padding: 24px 22px;
      }

      .spread-modal {
        width: min(960px, 100%);
        padding: 18px 16px 22px;
      }

      .nav-links {
        gap: 14px;
        font-size: 10px;
      }
    }


    /* =====================================================================
       About video — mobile performance
       ===================================================================== */
    @media (max-width: 760px) {
      .about-video-stage {
        aspect-ratio: auto !important;
        max-height: none !important;
        min-height: 0;
        margin-bottom: 48px;
        border-radius: 0;
        overflow: visible;
      }
      .about-video-cards {
        gap: clamp(12px, 3.5vw, 20px);
        padding: 8px 4px 0;
        min-height: 0;
      }
      .about-motion-card {
        width: clamp(104px, 28vw, 148px);
        border-radius: 10px;
        box-shadow: 0 16px 32px rgba(40, 39, 37, 0.26);
        animation-duration: 7.5s;
      }
      .about-video-bar {
        position: relative;
        left: auto;
        right: auto;
        bottom: auto;
        margin-top: 20px;
        gap: 10px;
        flex-wrap: wrap;
        justify-content: center;
      }
      .about-video-label {
        font-size: 9px;
        letter-spacing: 0.12em;
        max-width: 100%;
        text-align: center;
      }
      .about-video-toggle {
        min-height: 32px;
        padding: 0 12px;
        font-size: 9px;
      }
      .about-story-grid {
        gap: 22px;
        padding-top: 8px;
      }
      .about-section {
        padding: 64px 0 72px;
      }
      /* Pause CSS animations when stage is not marked in-view (set by JS) */
      .about-video-stage:not(.is-in-view) .about-motion-card,
      .about-video-stage:not(.is-in-view) .about-video-bg {
        animation-play-state: paused !important;
        transition: none !important;
      }
    }

    @media (max-width: 760px) and (prefers-reduced-motion: reduce) {
      .about-motion-card {
        animation: none !important;
        transform: none !important;
      }
      .about-video-bg {
        transform: none !important;
        transition: none !important;
      }
    }

    /* Long reading text — preview + expand (free & paid) */
    .reading-body {
      position: relative;
    }
    .reading-body.is-clamped {
      max-height: min(42vh, 320px);
      overflow: hidden;
    }
    .reading-body.is-clamped::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 72px;
      pointer-events: none;
      background: linear-gradient(
        to top,
        rgba(250, 248, 245, 0.97) 0%,
        rgba(250, 248, 245, 0.55) 45%,
        transparent 100%
      );
    }
    /* Match glass panel tone */
    .paid-spread-panel .reading-body.is-clamped::after,
    .spread-slot.is-reading-open .pushup-card .reading-body.is-clamped::after {
      background: linear-gradient(
        to top,
        rgba(248, 244, 235, 0.98) 0%,
        rgba(248, 244, 235, 0.55) 50%,
        transparent 100%
      );
    }
    .reading-expand {
      display: none;
      margin-top: 10px;
      padding: 0;
      border: 0;
      border-bottom: 1px solid rgba(168, 137, 83, 0.35);
      background: transparent;
      color: #9a8665;
      font: 500 11px/1.4 var(--sans);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      align-self: flex-start;
    }
    .reading-expand:hover {
      color: #604b2e;
      border-bottom-color: #604b2e;
    }
    .reading-body.is-clamped + .reading-expand,
    .reading-expand.is-visible {
      display: inline-block;
    }
    @media (max-width: 760px) {
      .reading-body.is-clamped {
        max-height: min(38vh, 260px);
      }
    }

  

    /* =====================================================================
       Responsive revision — spacing & mechanics comfort (mobile / tablet)
       ===================================================================== */
    @media (max-width: 980px) {
      .wrap {
        width: min(100% - 36px, 960px);
      }
      .hero-grid {
        gap: 36px;
      }
      .deck-controls {
        gap: 12px;
      }
      .deck-controls-right {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
    }

    @media (max-width: 760px) {
      .wrap {
        width: min(100% - 28px, 100%);
      }
      .hero-grid {
        gap: 28px;
      }
      .hero-copy .button,
      .hero-actions {
        margin-top: 4px;
      }
      .gallery {
        gap: 22px 12px;
      }
      .gallery-card h3 {
        font-size: 17px;
        min-height: 2.1em;
      }
      .gallery-meta {
        min-height: 3.2em;
      }
      .directions-section {
        padding: 56px 0 64px;
      }
      .direction-card {
        gap: 16px;
      }
      .footer-inner {
        padding-top: 48px;
      }
      .footer-talismans {
        padding: 24px 0 28px;
        gap: 10px;
      }
      .footer-guardians {
        margin-bottom: 8px;
        padding-bottom: 16px;
      }
      .deck-modes {
        gap: 6px;
      }
      .mode-button {
        padding: 10px 12px;
        font-size: 10px;
      }
      .deck-controls {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
        margin-top: 12px;
      }
      .deck-controls-left {
        width: 100%;
      }
      .deck-controls-right {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        width: 100%;
      }
      .deck-controls .button {
        width: 100%;
        min-height: 44px;
        padding: 0 12px;
        justify-content: center;
      }
      /* Spread modal: breathing room */
      .spread-modal {
        padding: 12px 10px 20px;
      }
      .spread-composition {
        gap: 14px;
      }
    }

    @media (min-width: 761px) and (max-width: 1024px) {
      .hero-grid {
        gap: 40px;
      }
      .footer-guardians {
        margin-bottom: 12px;
      }
    }

  

    /* =====================================================================
       Extended breakpoints — phones, large phones, tablet, laptop, wide
       ===================================================================== */
    @media (max-width: 380px) {
      .wrap { width: min(100% - 20px, 100%); }
      .section-title { font-size: clamp(28px, 9vw, 36px); }
      .about-motion-card { width: clamp(92px, 26vw, 120px); }
      .mode-button { padding: 8px 10px; font-size: 9px; letter-spacing: .06em; }
      .hero-card { width: min(42vw, 140px); }
    }

    @media (min-width: 381px) and (max-width: 480px) {
      .about-motion-card { width: clamp(108px, 29vw, 140px); }
      .gallery-card { flex-basis: calc((100% - 12px) / 2); max-width: calc((100% - 12px) / 2); }
    }

    @media (min-width: 481px) and (max-width: 760px) {
      .gallery-card { flex-basis: calc((100% - 12px) / 2); max-width: calc((100% - 12px) / 2); }
      .about-motion-card { width: clamp(120px, 26vw, 156px); }
    }

    @media (min-width: 761px) and (max-width: 900px) {
      .gallery-card { flex-basis: calc((100% - 32px) / 3); max-width: calc((100% - 32px) / 3); }
      .hero-grid { grid-template-columns: 1fr; gap: 32px; }
      .footer-grid { grid-template-columns: 1fr 1fr; gap: 28px; }
    }

    @media (min-width: 901px) and (max-width: 1100px) {
      .gallery-card { flex-basis: calc((100% - 48px) / 4); max-width: calc((100% - 48px) / 4); }
      .wrap { width: min(100% - 40px, 1000px); }
    }

    @media (min-width: 1101px) and (max-width: 1400px) {
      .gallery-card { flex-basis: calc((100% - 80px) / 5); max-width: calc((100% - 80px) / 5); }
    }

    @media (min-width: 1401px) {
      .wrap { width: min(1240px, calc(100% - 64px)); }
      .section-title { font-size: clamp(48px, 4.2vw, 72px); }
      .about-motion-card { width: clamp(180px, 18vw, 270px); }
    }

    /* Landscape phones — keep deck usable */
    @media (max-height: 480px) and (orientation: landscape) {
      .about-video-stage { min-height: 0; margin-bottom: 28px; }
      .about-motion-card { width: clamp(72px, 16vh, 120px); }
      .hero { padding-top: 88px; }
      .deck-section { padding: 40px 0; }
    }

    /* Touch: larger hit targets */
    @media (hover: none) and (pointer: coarse) {
      .mode-button, .button, .filter-chip, .lang button {
        min-height: 44px;
      }
      .gallery-card:hover .gallery-image {
        --ty: 0px;
        --tz: 0px;
      }
    }

    /* Safe areas (notched phones) */
    @supports (padding: max(0px)) {
      body {
        padding-left: env(safe-area-inset-left);
        padding-right: env(safe-area-inset-right);
      }
      .topbar {
        padding-left: env(safe-area-inset-left);
        padding-right: env(safe-area-inset-right);
      }
      footer {
        padding-bottom: max(48px, env(safe-area-inset-bottom));
      }
    }

  
    /* Social proof — light paper cards: text + signature on same card */
    .social-proof{
      padding: 48px 0 56px;
      border: 0 !important;
      box-shadow: none !important;
      background: linear-gradient(180deg, #f3eee6 0%, #f1ece4 50%, #eee9e1 100%);
    }
    .social-proof-inner{
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 680px;
      margin-inline: auto;
    }
    .social-proof-label{
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 10px;
      letter-spacing: .16em;
      text-transform: uppercase;
      color: #7a6b52;
      font-weight: 600;
    }
    .social-proof-dot{
      width: 8px; height: 8px; border-radius: 50%;
      background: #a88953;
    }
    .social-proof-track{
      width: 100%;
      max-height: 320px;
      overflow: hidden;
    }
    .social-proof-marquee{
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .social-proof-marquee.is-scrolling{
      animation: social-marquee-y linear infinite;
    }
    .social-proof-track:hover .social-proof-marquee.is-scrolling{
      animation-play-state: paused;
    }
    @keyframes social-marquee-y{
      from{ transform: translateY(0); }
      to{ transform: translateY(-50%); }
    }
    /* ONE review = light field + text + signature at bottom */
    .social-proof-item{
      margin: 0;
      padding: 18px 20px 16px;
      border-radius: 14px;
      border: 0;
      background: #fffcf7; /* solid light field */
      box-shadow: 0 4px 16px rgba(58, 49, 37, 0.05);
    }
    .social-proof-text{
      margin: 0 0 14px;
      font: 500 16px/1.55 var(--serif);
      color: #2f2c28;
    }
    .social-proof-meta{
      display: block;
      margin: 0;
      padding: 0;
      border: 0;
      font-size: 13px;
      color: #6e655a;
    }
    .social-proof-name{
      font-weight: 600;
      color: #4a433a;
    }
    .social-proof-place{
      color: #8a8074;
    }
    .social-proof-actions{
      margin-top: 4px;
    }
    @media (max-width: 760px){
      .social-proof{ padding: 36px 0 44px; }
      .social-proof-item{ padding: 16px 16px 14px; }
      .social-proof-text{ font-size: 15px; }
      .social-proof-track{ max-height: 280px; }
    }


    /* =====================================================================
       MOBILE FIX PASS — spreads, hero gap, no clipping, feedback
       ===================================================================== */
    @media (max-width: 760px) {
      .hero {
        min-height: 0 !important;
        padding: 96px 0 36px !important;
        overflow: visible;
      }
      .hero-grid {
        gap: 20px !important;
      }
      .hero-art {
        min-height: 220px;
        margin-top: 8px;
      }
      .deck-section {
        padding: 36px 0 48px !important;
      }
      .deck-head .section-title {
        margin-bottom: 8px;
      }
      .deck-head-shell {
        margin-bottom: 12px;
      }
      .canvas-scroll {
        min-height: 280px;
      }

      /* Spreads: never clip; reading always under cards */
      .spread-modal {
        max-height: 94vh !important;
        overflow-x: hidden !important;
        overflow-y: auto !important;
        padding: 12px 10px 24px !important;
        width: 100% !important;
      }
      .spread-composition,
      .spread-composition[data-mode="paid-reading"],
      .spread-composition[data-mode="paid-reading"][data-count="1"],
      .spread-composition[data-mode="paid-reading"][data-count="2"],
      .spread-composition[data-mode="paid-reading"][data-count="3"],
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open,
      .spread-composition[data-mode="paid-reading"][data-count="3"].is-paid-spread-open {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        width: 100% !important;
        min-height: 0 !important;
        height: auto !important;
        gap: 16px !important;
        overflow: visible !important;
        transform: none !important;
        grid-template-columns: none !important;
        grid-template-rows: none !important;
      }
      .spread-composition[data-mode="paid-reading"] .paid-spread-cards {
        display: flex !important;
        flex-wrap: nowrap !important;
        justify-content: center !important;
        align-items: flex-end !important;
        gap: 10px !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 auto !important;
        transform: none !important;
        overflow: visible !important;
        grid-template-columns: none !important;
        grid-auto-columns: unset !important;
        grid-auto-flow: unset !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-cards {
        gap: 6px !important;
      }
      .spread-composition[data-mode="paid-reading"] .paid-spread-cards .spread-slot,
      .spread-composition[data-mode="paid-reading"] .spread-slot {
        position: relative !important;
        left: auto !important;
        top: auto !important;
        transform: none !important;
        width: auto !important;
        flex: 0 1 auto !important;
        display: flex !important;
        justify-content: center !important;
      }
      .spread-composition[data-mode="paid-reading"] .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="2"] .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="3"] .slot-3d-box,
      .spread-composition .slot-3d-box {
        position: relative !important;
        left: auto !important;
        top: auto !important;
        width: min(41vw, 160px) !important;
        max-width: 160px !important;
        margin: 0 !important;
        transform: none !important;
        overflow: visible !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .slot-3d-box {
        width: min(56vw, 210px) !important;
        max-width: 210px !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="3"] .slot-3d-box {
        width: min(29vw, 112px) !important;
        max-width: 112px !important;
      }
      /* Reading panel — collapsed when closed on mobile; full width under card(s) when open */
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot:not(.is-reading-open) .pushup-card {
        display: none !important;
      }
      .spread-composition[data-mode="paid-reading"] .paid-spread-reading,
      .spread-composition[data-mode="paid-reading"] .pushup-card,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .pushup-card,
      .spread-composition[data-mode="paid-reading"][data-count="2"].is-paid-spread-open .paid-spread-reading,
      .spread-composition[data-mode="paid-reading"][data-count="3"] .paid-spread-reading {
        position: relative !important;
        left: auto !important;
        top: auto !important;
        right: auto !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 0 !important;
        transform: none !important;
        grid-column: auto !important;
        grid-row: auto !important;
        z-index: 2 !important;
      }
      .spread-composition[data-mode="paid-reading"] .reading-toggle,
      .spread-composition[data-mode="paid-reading"] .paid-spread-toggle {
        position: relative !important;
        left: auto !important;
        top: auto !important;
        min-height: 44px !important;
        padding: 10px 20px !important;
        width: min(100%, 300px) !important;
        justify-content: center !important;
        margin: 6px auto 0 !important;
        align-self: center !important;
      }
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .pushup-card .reading-toggle,
      .spread-composition[data-mode="paid-reading"] .paid-spread-panel .reading-toggle {
        width: 100% !important;
        margin: 12px 0 0 !important;
      }
      .spread-modal[data-mode="spread"] .spread-modal-actions,
      .spread-modal[data-mode="paid-reading"] .spread-modal-actions {
        order: 2 !important;
        margin: 16px auto 4px !important;
      }
      .spread-slot.is-reading-open .slot-3d-box,
      .spread-composition[data-mode="paid-reading"][data-count="1"] .spread-slot.is-reading-open .slot-3d-box {
        left: auto !important;
        transform: none !important;
      }

      /* Modal 3D canvas: don't leave black corner */
      .spread-modal-canvas {
        background: transparent !important;
      }
    }

    /* Feedback strip + form */
    .feedback-fab {
      position: fixed;
      right: 14px;
      bottom: calc(14px + env(safe-area-inset-bottom, 0px));
      z-index: 900;
      min-height: 44px;
      padding: 0 16px;
      border-radius: 999px;
      border: 1px solid rgba(168, 137, 83, 0.45);
      background: rgba(250, 248, 245, 0.94);
      backdrop-filter: blur(10px);
      color: var(--ink);
      font-size: 11px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      box-shadow: 0 12px 28px rgba(40, 39, 37, 0.14);
      cursor: pointer;
    }
    .feedback-fab:hover { border-color: var(--gold); }
    .feedback-form-card {
      width: min(440px, 100%);
      background: var(--paper);
      border-radius: var(--radius-modal);
      border: 1px solid var(--line);
      padding: 22px 20px 18px;
      box-shadow: 0 28px 64px rgba(40,39,37,.22);
    }
    .feedback-form-card h3 {
      margin: 0 0 8px;
      font: 600 24px/1.15 var(--serif);
    }
    .feedback-form-card p {
      margin: 0 0 14px;
      font-size: 13px;
      color: var(--muted);
    }
    .feedback-form-card label {
      display: block;
      font-size: 10px;
      letter-spacing: .12em;
      text-transform: uppercase;
      color: var(--gold);
      margin: 12px 0 6px;
    }
    .feedback-form-card input,
    .feedback-form-card textarea {
      width: 100%;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: var(--white);
      padding: 12px 14px;
      color: var(--ink);
      font: inherit;
    }
    .feedback-form-card textarea { min-height: 96px; resize: vertical; }
    .feedback-form-actions {
      display: flex;
      gap: 10px;
      margin-top: 16px;
      flex-wrap: wrap;
    }
    .feedback-form-actions .button { flex: 1; justify-content: center; }
    .feedback-thanks {
      font: 500 16px/1.45 var(--serif);
      color: var(--ink);
      margin: 8px 0 0;
    }

    /* Card of the day — on-page reading (no modal) */
    .card-day-section{
      padding: 72px 0 64px;
      background: linear-gradient(180deg, #f7f3ed 0%, #f5f0e9 50%, #f3eee6 100%);
      border: 0;
      box-shadow: none;
    }
    .card-day-head{
      max-width: 640px;
      margin: 0 0 36px;
      text-align: left;
    }
    .card-day-title{ margin-top: 10px; margin-bottom: 14px; }
    .card-day-head .section-intro{ margin: 0 0 14px; max-width: 560px; }
    .card-day-date{
      margin: 0 0 8px;
      font-size: 11px;
      letter-spacing: .14em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
    }
    .card-day-note{
      margin: 0 0 16px;
      font: 500 16px/1.5 var(--serif);
      color: #4a433a;
    }
    .card-day-actions{ display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }

    .card-day-stage{ width: 100%; max-width: 1100px; margin: 0 auto; }
    .card-day-slot{
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 20px 36px;
      transition: transform .7s cubic-bezier(.22,.8,.25,1);
    }
    .card-day-slot.is-open{
      transform: translateX(-24px);
    }
    .card-day-card{
      width: min(420px, 52vw);
      max-width: 420px;
      aspect-ratio: 9/16;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid rgba(168, 137, 83, 0.45);
      box-shadow: 0 24px 48px rgba(40, 39, 37, 0.16);
      background: #e8e0d4;
      cursor: pointer;
      flex: 0 0 auto;
      transition: transform .7s cubic-bezier(.22,.8,.25,1), box-shadow .3s ease;
      perspective: 900px;
    }
    .card-day-slot.is-open .card-day-card{
      transform: translateX(-40px);
    }
    .card-day-card img{
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
      transition: transform .12s ease-out;
    }
    .card-day-caption{
      width: min(420px, 52vw);
      max-width: 420px;
      text-align: center;
      flex: 0 0 100%;
      order: 3;
    }
    .card-day-caption strong{
      display: block;
      font: 600 20px/1.2 var(--serif);
      color: var(--ink);
    }
    .card-day-caption span{
      display: block;
      margin-top: 4px;
      font-size: 10px;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: var(--gold);
    }
    .card-day-toggle{
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      min-height: 44px;
      padding: 0 18px;
      border: 1px solid rgba(168,137,83,.28);
      border-radius: 4px;
      background: transparent;
      color: #9a8665;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: .08em;
      text-transform: uppercase;
      cursor: pointer;
      flex: 0 0 auto;
      order: 2;
      transition: background .25s, border-color .25s, color .25s;
    }
    .card-day-toggle:hover{
      background: rgba(250,246,237,.4);
      border-color: rgba(168,137,83,.5);
      color: #817052;
    }
    .card-day-toggle-arrow{ font-size: 16px; line-height: 1; }

    .card-day-reading{
      flex: 1 1 320px;
      max-width: 480px;
      order: 2;
      padding: 24px 26px;
      border-radius: 18px;
      border: 1px solid rgba(255,255,255,.9);
      background: linear-gradient(145deg, rgba(255,255,252,.96), rgba(248,244,235,.92));
      box-shadow: inset 0 1px 0 rgba(255,255,255,.95), 0 16px 40px rgba(58,49,37,.08);
      color: var(--ink);
    }
    .card-day-reading[hidden]{ display: none !important; }
    .card-day-reading .pushup-meta{
      font-size: 9px; letter-spacing: .14em; text-transform: uppercase;
      color: var(--gold); font-weight: 600; margin-bottom: 6px;
    }
    .card-day-reading .pushup-title{
      margin: 0 0 12px;
      font: 500 clamp(22px, 2.4vw, 28px)/1.15 var(--serif);
    }
    .card-day-reading .pushup-text,
    .card-day-reading .pushup-question p{
      margin: 0;
      font-size: 14px;
      line-height: 1.7;
      color: #54504a;
    }
    .card-day-reading .pushup-question{
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid rgba(168,137,83,.18);
    }
    .card-day-reading .pushup-question-label{
      font-size: 9px; letter-spacing: .12em; text-transform: uppercase;
      color: var(--gold); font-weight: 600; margin-bottom: 4px;
    }

    @media (max-width: 760px){
      .card-day-section{ padding: 48px 0 52px; }
      .card-day-slot, .card-day-slot.is-open{
        flex-direction: column;
        transform: none;
        gap: 14px;
      }
      .card-day-slot.is-open .card-day-card{ transform: none; }
      .card-day-card{
        width: min(260px, 70vw);
        max-width: 260px;
      }
      .card-day-caption{
        width: 100%;
        max-width: none;
        order: 2;
      }
      .card-day-toggle{ order: 3; }
      .card-day-reading{
        order: 4;
        max-width: 100%;
        width: 100%;
        padding: 18px 16px;
      }
    }



    /* Card of day — local WebGL canvas (not the modal canvas) */
    .card-day-card{
      position: relative;
      width: min(420px, 52vw);
      max-width: 420px;
      aspect-ratio: 9/16;
      border-radius: 16px;
      overflow: hidden;
      background: transparent;
      border: 0;
      box-shadow: none;
      cursor: grab;
      touch-action: none;
      flex: 0 0 auto;
    }
    .card-day-card:active{ cursor: grabbing; }
    .card-day-canvas{
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      border-radius: 16px;
      pointer-events: auto;
    }
    .card-day-fallback{
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 16px;
      opacity: 1;
      pointer-events: none;
      z-index: 0;
    }
    .card-day-card.is-webgl .card-day-fallback{ opacity: 0; }
    .card-day-card.is-webgl .card-day-canvas{ z-index: 1; }

    /* Reviews — compact */
    .social-proof{
      padding: 28px 0 32px !important;
    }
    .social-proof-inner{
      max-width: 520px !important;
      gap: 10px !important;
    }
    .social-proof-track{
      max-height: 150px !important;
    }
    .social-proof-item{
      padding: 12px 14px 10px !important;
      border-radius: 12px !important;
    }
    .social-proof-text{
      margin: 0 0 8px !important;
      font-size: 14px !important;
      line-height: 1.45 !important;
    }
    .social-proof-meta{
      font-size: 11px !important;
    }
    .social-proof-marquee{ gap: 8px !important; }
    @media (max-width: 760px){
      .social-proof{ padding: 22px 0 26px !important; }
      .social-proof-track{ max-height: 140px !important; }
      .card-day-card{
        width: min(260px, 70vw) !important;
        max-width: 260px !important;
      }
    }


    /* Card of day layout + reviews column */
    .card-day-section{
      padding: 56px 0 48px !important;
    }
    .card-day-head{
      margin: 0 0 20px !important; /* closer to card */
      max-width: 640px;
    }
    .card-day-title{ margin-top: 8px !important; margin-bottom: 10px !important; }
    .card-day-head .section-intro{ margin: 0 0 10px !important; }
    .card-day-date{ margin: 0 0 6px !important; }

    .card-day-layout{
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(200px, 240px);
      gap: 28px 36px;
      align-items: start;
    }
    .card-day-stage{ max-width: none; margin: 0; }

    /* Soft ground shadow under the 3D card (like modal presence) */
    .card-day-card{
      filter: drop-shadow(0 18px 28px rgba(40, 32, 22, 0.28))
              drop-shadow(0 6px 10px rgba(40, 32, 22, 0.14));
    }

    /* Compact reviews field on the right */
    .card-day-reviews{
      padding: 12px 12px 14px;
      border-radius: 14px;
      background: rgba(255, 252, 247, 0.72);
      border: 1px solid rgba(168, 137, 83, 0.08);
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 420px;
    }
    .card-day-reviews .social-proof-label{
      font-size: 9px;
      letter-spacing: .14em;
    }
    .card-day-reviews .social-proof-track{
      max-height: 280px !important;
      overflow: hidden;
      flex: 1 1 auto;
    }
    .card-day-reviews .social-proof-item{
      padding: 10px 11px 8px !important;
      border-radius: 10px !important;
      background: #fffcf7 !important;
      box-shadow: 0 2px 8px rgba(58,49,37,.04) !important;
    }
    .card-day-reviews .social-proof-text{
      margin: 0 0 6px !important;
      font-size: 13px !important;
      line-height: 1.4 !important;
    }
    .card-day-reviews .social-proof-meta{
      font-size: 10px !important;
    }
    .card-day-reviews .social-proof-marquee{ gap: 8px !important; }
    .card-day-review-btn{
      align-self: stretch;
      min-height: 38px !important;
      font-size: 9px !important;
      padding: 0 12px !important;
    }

    @media (max-width: 900px){
      .card-day-layout{
        grid-template-columns: 1fr;
        gap: 24px;
      }
      .card-day-reviews{
        max-width: 420px;
        margin-inline: auto;
        max-height: none;
      }
      .card-day-reviews .social-proof-track{ max-height: 140px !important; }
    }
    @media (max-width: 760px){
      .card-day-section{ padding: 40px 0 36px !important; }
      .card-day-head{ margin-bottom: 16px !important; }
    }


    @media (max-width: 760px) {
      /* Curtain stays until text finishes — slower than desktop */
      .deck-section.curtain-playing .curtain-copy{
        animation-duration: 7.2s !important;
      }
      .deck-section.curtain-playing .deck-curtain{
        animation-duration: 7.2s !important;
      }
      @keyframes curtain-veil-seq-mobile{
        0%, 72%{ opacity:1; filter:blur(0); visibility:visible; }
        100%{ opacity:0; filter:blur(14px); visibility:hidden; pointer-events:none; }
      }
      .deck-section.curtain-playing .deck-curtain{
        animation-name: curtain-veil-seq-mobile !important;
      }
      .deck-curtain{
        display: flex !important; /* never hard-hide on mobile */
        padding: clamp(24px, 6vh, 48px) 20px;
      }
      /* Deck not cropped; controls AFTER the fan */
      .deck-section{
        overflow: visible !important;
        padding-bottom: 28px !important;
      }
      .deck-stage-shell,
      .stage-shell,
      .canvas-scroll{
        overflow: visible !important;
      }
      .canvas-scroll{
        margin-bottom: 8px;
      }
      .deck-bottom{
        position: relative !important;
        z-index: 2;
        margin-top: 10px !important;
        width: calc(100% - 28px) !important;
      }
      .deck-controls{
        position: relative !important;
        z-index: 2;
        margin-top: 12px !important;
        flex-direction: column !important;
        align-items: stretch !important;
      }
      .deck-head-shell,
      .deck-modes-shell{
        position: relative;
        z-index: 2;
      }
    }


    .card-day-layout{
      grid-template-columns: minmax(0, 1fr) minmax(180px, 220px) !important;
      gap: 16px 20px !important;
      align-items: center !important;
    }
    .card-day-card-col{
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0; /* name tight under the card */
      flex: 0 0 auto;
    }
    .card-day-caption{
      width: 100% !important;
      max-width: 420px !important;
      margin: 6px 0 0 !important;
      padding: 0 !important;
      text-align: center !important;
      flex: none !important;
      order: unset !important;
    }
    .card-day-caption strong{
      display: block;
      margin: 0;
      line-height: 1.15;
    }
    .card-day-caption span{
      display: block;
      margin-top: 2px;
    }
    .card-day-slot{
      gap: 16px 20px !important;
      align-items: center !important;
    }
    .card-day-reviews{
      margin-top: 12px;
      align-self: center;
    }
    @media (max-width: 900px){
      .card-day-layout{
        grid-template-columns: 1fr !important;
        align-items: stretch !important;
      }
      .card-day-reviews{
        margin-top: 8px !important;
        align-self: stretch;
      }
    }




    /* Name dead-center under the card, minimal gap */
    .card-day-caption{
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      margin: 4px 0 0 !important;
      padding: 0 !important;
      text-align: center !important;
      flex: none !important;
      order: unset !important;
      box-sizing: border-box !important;
    }
    .card-day-caption strong,
    .card-day-caption span{
      display: block !important;
      width: 100% !important;
      text-align: center !important;
      margin-left: 0 !important;
      margin-right: 0 !important;
      padding: 0 !important;
    }
    .card-day-caption strong{
      margin-top: 0 !important;
      line-height: 1.2 !important;
    }
    .card-day-caption span{
      margin-top: 2px !important;
    }
    /* Reviews aligned to the card body (not bottom of container) */
    .card-day-reviews{
      margin-top: calc(min(420px, 52vw) * 0.22) !important; /* ~ top third of card height */
      align-self: start !important;
      max-height: 360px !important;
    }
    .card-day-toggle{
      margin-inline: auto !important;
    }
    @media (max-width: 900px){
      .card-day-layout{
        grid-template-columns: 1fr !important;
        max-width: 100% !important;
      }
      .card-day-reviews{
        margin-top: 10px !important;
        max-height: none !important;
      }
      .card-day-card-col{
        width: min(260px, 70vw) !important;
      }
    }


    /* ===== Continuous page background (no hard seams) ===== */
    body {
      background: #f5f0e9 !important;
    }
    .hero {
      background: linear-gradient(180deg, #faf8f5 0%, #f7f3ed 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .deck-section {
      background: linear-gradient(180deg, #f7f3ed 0%, #f3eee6 45%, #f0ebe3 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .gallery-section {
      background: linear-gradient(180deg, #f0ebe3 0%, #f3eee6 40%, #f5f0e9 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .card-day-section {
      background: linear-gradient(180deg, #f5f0e9 0%, #f3eee6 50%, #f0ebe3 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .directions-section {
      background: linear-gradient(180deg, #f0ebe3 0%, #f3eee6 50%, #f5f0e9 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .about-section {
      background: linear-gradient(180deg, #f5f0e9 0%, #f7f3ed 55%, #faf8f5 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .editions {
      background: linear-gradient(180deg, #faf8f5 0%, #f7f3ed 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .personal {
      background: linear-gradient(180deg, #f7f3ed 0%, #f3eee6 60%, #f0ebe3 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    footer {
      background: linear-gradient(180deg, #f0ebe3 0%, #ebe4d8 50%, #e6dfd4 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    footer, .footer-inner, .footer-talismans, .footer-guardians, .footer-grid, .footer-bottom {
      border-top: 0 !important;
      border-bottom: 0 !important;
      box-shadow: none !important;
    }
    .deck-bottom, .deck-modes-shell, .deck-head-shell {
      border-top: 0 !important;
      border-bottom: 0 !important;
    }

    /* ===== Card of day: original scheme restored =====
       [ card + name under it ]  [ toggle / reading ]   |  reviews
       Name centered under card. Toggle beside card, not under.
    */
    .card-day-layout {
      display: grid !important;
      grid-template-columns: minmax(0, 1.2fr) minmax(180px, 220px) !important;
      gap: 14px 22px !important;
      align-items: start !important;
      max-width: 920px !important;
      margin: 0 auto !important;
    }
    .card-day-stage {
      margin: 0 !important;
      max-width: none !important;
    }
    .card-day-slot {
      display: flex !important;
      flex-direction: row !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 16px 22px !important;
    }
    .card-day-slot.is-open {
      transform: none !important; /* keep stable; reading opens beside */
    }
    .card-day-card-col {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      gap: 0 !important;
      width: min(380px, 48vw) !important;
      max-width: 380px !important;
      flex: 0 0 auto !important;
    }
    .card-day-card {
      width: 100% !important;
      max-width: 100% !important;
    }
    .card-day-caption {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      margin: 3px 0 0 !important;
      padding: 0 !important;
      text-align: center !important;
      flex: 0 0 auto !important;
      order: unset !important;
    }
    .card-day-caption strong,
    .card-day-caption span {
      display: block !important;
      width: 100% !important;
      text-align: center !important;
      margin: 0 !important;
      padding: 0 !important;
      transform: translateX(-6px); /* чуть левее */
    }
    .card-day-caption span { margin-top: 2px !important; }

    /* Toggle stays BESIDE the card (not under name) */
    .card-day-toggle {
  order: 0 !important;
  flex: 0 0 auto !important;
  align-self: center !important;
  margin: 0 !important;
  transform: translateY(-8px) !important;
}
    .card-day-reading {
      order: 0 !important;
      flex: 1 1 280px !important;
      max-width: 400px !important;
      margin: 0 !important;
    }
    .card-day-reviews {
      margin-top: calc(min(380px, 48vw) * 0.32) !important;
      align-self: start !important;
      border: 0 !important;
      box-shadow: none !important;
      background: rgba(255,252,247,0.65) !important;
    }

    @media (max-width: 900px) {
      .card-day-layout {
        grid-template-columns: 1fr !important;
        max-width: 100% !important;
      }
      .card-day-slot {
        flex-direction: column !important;
      }
      .card-day-card-col {
        width: min(260px, 70vw) !important;
      }
      .card-day-toggle {
        order: 2 !important;
      }
      .card-day-reading {
        order: 3 !important;
        max-width: 100% !important;
        width: 100% !important;
      }
      .card-day-reviews {
        margin-top: 12px !important;
      }
    }


    /* Kill remaining seams: hero / deck / gallery / curtain */
    .hero {
      background: linear-gradient(180deg, #faf8f5 0%, #f7f3ed 85%, #f5f1ea 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
      outline: 0 !important;
    }
    .hero::after,
    .hero::before {
      border: 0 !important;
      box-shadow: none !important;
    }
    .deck-section {
      background: linear-gradient(180deg, #f5f1ea 0%, #f3eee6 40%, #f1ece4 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
      outline: 0 !important;
    }
    .deck-section::before,
    .deck-section::after {
      display: none !important;
    }
    .gallery-section {
      background: linear-gradient(180deg, #f1ece4 0%, #f3eee6 35%, #f5f0e9 100%) !important;
      border: 0 !important;
      box-shadow: none !important;
      outline: 0 !important;
    }
    /* Curtain — same paper, no edge line */
    .deck-curtain {
      background: #f5f1ea !important;
      border: 0 !important;
      box-shadow: none !important;
      outline: 0 !important;
    }
    .deck-curtain::before,
    .deck-curtain::after {
      display: none !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .curtain-copy {
      border: 0 !important;
      box-shadow: none !important;
    }
    /* CARD OF THE DAY — desktop: card left, interpretation right */
@media (min-width: 901px) {
  .card-day-layout:has(.card-day-slot.is-open) {
    grid-template-columns: minmax(0, 1fr) minmax(180px, 220px) !important;
    max-width: min(1280px, calc(100vw - 64px)) !important;
  }

  .card-day-slot {
    flex-wrap: nowrap !important;
    justify-content: center !important;
    align-items: center !important;
    gap: clamp(24px, 3vw, 44px) !important;
  }

  .card-day-card-col {
    width: min(360px, 34vw) !important;
    max-width: 360px !important;
    flex: 0 0 auto !important;
    transition: transform .8s cubic-bezier(.22,.8,.25,1) !important;
  }

  .card-day-slot.is-open .card-day-card-col {
    transform: translateX(-24px) !important;
  }

  .card-day-reading {
    flex: 0 1 440px !important;
    width: min(440px, 42vw) !important;
    max-width: 440px !important;
    min-width: 0 !important;
    margin: 0 !important;
  }
}
    
/* CARD OF THE DAY — match single-card reading layout */

/* Give the open reading the full available width */
@media (min-width: 901px) {
  .card-day-layout:has(.card-day-slot.is-open) {
    grid-template-columns: minmax(0, 1fr) !important;
    max-width: min(1280px, calc(100vw - 64px)) !important;
    gap: 24px !important;
  }

  .card-day-layout:has(.card-day-slot.is-open) .card-day-stage {
    width: 100% !important;
    min-width: 0 !important;
  }

  .card-day-slot.is-open {
    display: grid !important;
    grid-template-columns: minmax(260px, 360px) minmax(0, 1fr) !important;
    align-items: center !important;
    gap: clamp(24px, 4vw, 56px) !important;
    width: 100% !important;
  }

  .card-day-slot.is-open .card-day-card-col {
    width: 100% !important;
    max-width: 360px !important;
    transform: translateX(-12px) !important;
  }

  .card-day-slot.is-open .card-day-reading {
    width: 100% !important;
    max-width: none !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  .card-day-layout:has(.card-day-slot.is-open) .card-day-reviews {
    grid-column: 1 !important;
    margin-top: 12px !important;
  }
}

/* Open button — slightly higher beside the card */
.card-day-toggle {
  align-self: flex-start !important;
  margin-top: 58px !important;
  transform: translateY(-18px) !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 14px !important;
  min-height: 44px !important;
  padding: 0 18px !important;
  border: 1px solid rgba(168,137,83,.24) !important;
  border-radius: 4px !important;
  background: transparent !important;
  color: #9a8665 !important;
  box-shadow: none !important;
  font: 500 12px/1.2 'Manrope', Arial, sans-serif !important;
  letter-spacing: .08em !important;
  text-transform: uppercase !important;
}

/* Close button — same appearance inside the reading panel */
.card-day-reading .card-day-toggle {
  align-self: flex-start !important;
  margin: 18px 0 0 !important;
  transform: none !important;
  order: 10 !important;
}

.card-day-toggle:hover {
  background: rgba(250,246,237,.35) !important;
  border-color: rgba(168,137,83,.48) !important;
  color: #817052 !important;
}

/* Typography — match the paid single-card reading */
.card-day-reading .pushup-meta {
  font: 600 9px/1.4 'Manrope', Arial, sans-serif !important;
  letter-spacing: .14em !important;
}

.card-day-reading .pushup-title {
  margin: 0 0 16px !important;
  font: 500 clamp(26px, 3vw, 34px)/1.12 var(--serif) !important;
  color: var(--ink) !important;
}

.card-day-reading .pushup-question {
  margin-top: 12px !important;
  padding-top: 10px !important;
}

.card-day-reading .pushup-question-label {
  font: 600 9px/1.4 'Manrope', Arial, sans-serif !important;
  letter-spacing: .12em !important;
}

.card-day-reading .pushup-question p,
.card-day-reading .pushup-text {
  margin: 4px 0 0 !important;
  font: 400 15px/1.75 'Manrope', Arial, sans-serif !important;
  color: #54504a !important;
  overflow-wrap: anywhere !important;
}
.card-day-ai-text {
  white-space: pre-line;
}

/* Reading panel — natural height, no inner scrollbar */
.card-day-reading {
  box-sizing: border-box !important;
  height: auto !important;
  max-height: none !important;
  overflow: visible !important;
  padding: 28px clamp(22px, 3vw, 38px) !important;
  border: 1px solid rgba(255,255,255,.9) !important;
  border-radius: 20px !important;
  background: linear-gradient(
    145deg,
    rgba(255,255,252,.72),
    rgba(248,244,235,.62)
  ) !important;
  backdrop-filter: blur(24px) saturate(135%) !important;
  -webkit-backdrop-filter: blur(24px) saturate(135%) !important;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.95),
    inset 0 -1px 0 rgba(220,207,187,.18),
    0 18px 48px rgba(58,49,37,.09),
    0 3px 10px rgba(58,49,37,.035) !important;
}

.card-day-reading[hidden] {
  display: none !important;
}

/* Mobile */
@media (max-width: 900px) {
  .card-day-layout:has(.card-day-slot.is-open) {
    grid-template-columns: minmax(0, 1fr) !important;
    max-width: 100% !important;
  }

  .card-day-slot.is-open {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 16px !important;
  }

  .card-day-slot.is-open .card-day-card-col {
    transform: none !important;
  }

  .card-day-toggle {
    align-self: center !important;
    margin: 0 !important;
    transform: translateY(-8px) !important;
  }

  .card-day-reading {
    width: 100% !important;
    max-width: 100% !important;
    padding: 24px 20px !important;
  }
}
/* HERO — больше воздуха между описанием и кнопками */
.hero-copy > .actions {
  margin-top: 48px !important;
  gap: 28px !important;
}

/* CARD OF THE DAY — положение кнопки */
.card-day-toggle {
  align-self: center !important;
  margin-top: 24px !important;
  transform: none !important;
  font-size: 10px !important;
}

.card-day-reading .card-day-toggle {
  margin: 18px 0 0 !important;
  transform: none !important;
}

/* CARD OF THE DAY — более компактная типографика */
.card-day-reading .pushup-title {
  font-size: clamp(22px, 2.2vw, 26px) !important;
  line-height: 1.15 !important;
  margin-bottom: 12px !important;
}

.card-day-reading .pushup-text,
.card-day-reading .pushup-question p {
  font-size: 14px !important;
  line-height: 1.6 !important;
}

.card-day-reading .pushup-meta,
.card-day-reading .pushup-question-label {
  font-size: 9px !important;
}

/* Панель не прокручивается, растёт по содержимому */
.card-day-reading {
  height: auto !important;
  max-height: none !important;
  overflow: visible !important;
  padding: 22px 24px !important;
}

/* При открытом толковании отзывы полностью исчезают */
.card-day-layout:has(.card-day-slot.is-open) .card-day-reviews {
  display: none !important;
}

/* На телефонах — те же размеры и поведение */
@media (max-width: 900px) {
  .card-day-toggle {
    margin-top: 12px !important;
    transform: none !important;
  }

  .card-day-reading {
    padding: 20px 16px !important;
  }

  .card-day-reading .pushup-title {
    font-size: 23px !important;
  }

  .card-day-reading .pushup-text,
  .card-day-reading .pushup-question p {
    font-size: 14px !important;
    line-height: 1.6 !important;
  }
}
/* KEY OF THE DAY — larger card, more compact reading panel */

/* Desktop */
@media (min-width: 901px) {
  .card-day-slot.is-open {
    grid-template-columns: minmax(0, 400px) minmax(0, 520px) !important;
    justify-content: center !important;
    gap: clamp(28px, 3vw, 48px) !important;
  }

  .card-day-card-col,
  .card-day-slot.is-open .card-day-card-col {
    width: 400px !important;
    max-width: 400px !important;
  }

  .card-day-card {
    width: 400px !important;
    max-width: 400px !important;
  }

  .card-day-reading,
  .card-day-slot.is-open .card-day-reading {
    width: 100% !important;
    max-width: 520px !important;
    padding: 24px 28px !important;
  }
}

/* Mobile and tablet */
@media (max-width: 900px) {
  .card-day-card-col {
    width: min(280px, 76vw) !important;
    max-width: 280px !important;
  }

  .card-day-card {
    width: 100% !important;
    max-width: 280px !important;
  }

  .card-day-reading {
    width: 100% !important;
    max-width: 520px !important;
    padding: 20px 18px !important;
  }
}
  </style>
  <script>try{history.scrollRestoration='manual';if(localStorage.getItem('archetypes-ai-language')==='en'){document.documentElement.lang='en';document.documentElement.classList.add('lang-en-pending')}}catch{}</script>
</head>
<body>
  <header class="topbar">
    <div class="wrap nav">
      <a class="brand" href="#home" data-i18n="brandName">КОД АРКАНОВ</a>
      <nav class="nav-links" aria-label="Основная навигация">
        <a href="#deck" data-i18n="navDeck">Колода</a>
        <a href="#gallery" data-i18n="navGallery">Галерея</a>
        <a href="#directions" data-i18n="navDirections">Стороны света</a>
        <a href="#about" data-i18n="navAbout">О проекте</a>
        <a href="#editions" data-i18n="navEditions">Издания</a>
      </nav>
      <div class="lang" aria-label="Язык">
        <button type="button" data-lang="en" aria-pressed="false">EN</button>
        <button type="button" data-lang="ru" class="active" aria-pressed="true">RU</button>
      </div>
    </div>
  </header>

  <main>
        <!-- HERO -->
    <section class="hero" id="home">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <div class="hero-kicker eyebrow" data-i18n="heroKicker">АВТОРСКАЯ КОЛОДА ТАРО · 78 АРКАНОВ</div>
          <h1 data-i18n="heroTitle">КОД АРКАНОВ</h1>
          <h2 class="hero-subtitle" data-i18n="heroSubtitle">Художественный проект «Архетипы ИИ» · Интерактивное Таро онлайн</h2>
          <div class="hero-description" data-i18n="heroDescription">
            <p>Мы не просили нейросети «придумать колоду» — мы задали 24 моделям ИИ один вопрос: в каком Аркане ты узнаёшь себя? Из этого диалога родилась авторская колода Таро «Код Арканов» — 78 карт о том, как искусственный интеллект и человек ищут общий язык.</p>
            <p>Через всю колоду с вами идут двое рыжих спутников — спокойный мейн-кун и такса. Они не предсказывают судьбу и не гадают вместо вас — они просто остаются рядом, помогая услышать собственный ответ.</p>
          </div>
          <div class="actions">
            <a class="button" href="#deck" data-i18n="enterDeck">Открыть колоду</a>
            <a class="text-link" href="#about" data-i18n="exploreProject">Анимированный показ колоды</a>
          </div>
        </div>
        <div class="hero-art" aria-label="Веер из карт Таро">
          <div class="hero-card one"><img alt=""></div>
          <div class="hero-card two"><img alt=""></div>
          <div class="hero-card three"><img alt=""></div>
          <div class="hero-caption" data-i18n="heroCaption">78 Арканов и двое хранителей</div>
        </div>
      </div>
    </section>

    <!-- 3D DECK TABLETOP -->
    <section class="deck-section" id="deck">
      <div class="deck-curtain" id="deckCurtain">
        <div class="curtain-copy" id="curtainCopy">
          <div class="eyebrow" data-i18n="curtainName">КОД АРКАНОВ · 78 АРКАНОВ</div>
          <h2 class="curtain-title" data-i18n="curtainPrompt">Какая карта<br>выберет тебя?</h2>
          <button class="curtain-skip" id="curtainSkip" type="button" data-i18n="curtainSkip">Открыть колоду →</button>
        </div>
      </div>

      <div class="deck-wrap">
        <div class="deck-head-shell">
          <div class="deck-head">
            <div>
              <div class="eyebrow" data-i18n="deckEyebrow">Вся колода на столе</div>
              <h2 class="section-title" data-i18n="deckTitle">Выбери карту, которая<br>притягивает взгляд.</h2>
            </div>
            <p class="section-intro" data-i18n="deckIntro">Нажми на карту, чтобы вытянуть её со стола в 3D-окно, рассмотреть с обеих сторон и прочесть трактовку.</p>
          </div>
        </div>

        <div class="deck-workspace" id="deckWorkspace">
          <div class="deck-main">
            <div class="deck-modes-shell">
              <div class="deck-modes" role="group" aria-label="Выберите режим: просмотр или расклад из одной, двух или трёх карт.">
                <button class="mode-button active" id="modeBrowse" type="button" aria-pressed="true" data-i18n="modeBrowse">Просмотр</button>
                <button class="mode-button" id="modeOne" type="button" aria-pressed="false" data-i18n="modeOne">1 карта</button>
                <button class="mode-button" id="modeTwo" type="button" aria-pressed="false" data-i18n="modeTwo">2 карты</button>
                <button class="mode-button" id="modeThree" type="button" aria-pressed="false" data-i18n="modeThree">3 карты</button>
              </div>
              <span class="draw-meter"><span data-i18n="dailyDraws">Раскладов сегодня</span>: <strong id="drawCount">0 / 3</strong></span>
            </div>

            <div class="deck-stage-shell">
              <div class="stage-shell" id="stage">
                <div class="canvas-scroll" id="canvasScroll" tabindex="0" aria-label="Вся колода Таро разложена на столе. Выберите карту стрелками.">
                  <div class="stage-message" id="stageMessage"><span class="stage-loading" data-i18n="loadingDeck">Колода готовится…</span></div>
                </div>
              </div>
            </div>

            <div class="deck-bottom">
              <div class="deck-bottom-line">
                <span class="deck-count" id="deckCount"></span>
                <span class="status-line" id="deckStatus" aria-live="polite"></span>
              </div>
              <div class="deck-controls">
                <div class="deck-controls-left">
                  <button class="button" id="shuffleBtn" data-i18n="shuffle" aria-label="Перемешать колоду Таро">Перемешать колоду</button>
                </div>
                <div class="deck-controls-right">
                  <button class="button secondary" type="button" data-reading-open data-i18n="deckPaidReading">Платный разбор</button>
                  <button class="button secondary" type="button" data-boosty-open="subscribe" data-i18n="deckSubscribe">Подписка ↗</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- GALLERY -->
    <section class="gallery-section" id="gallery">
      <div class="wrap">
        <div class="gallery-header">
          <div>
            <div class="eyebrow" data-i18n="galleryEyebrow">Полный каталог · 78 карт</div>
            <h2 class="section-title" data-i18n="galleryTitle">Галерея</h2>
          </div>
          <p class="section-intro" data-i18n="galleryIntro">Фильтруйте колоду по мастям и Арканам. Клик открывает карту в том же 3D-окне с глубиной, тенями и переворотом на рубашку.</p>
        </div>

        <div class="gallery-tools">
          <div class="gallery-filter-row">
            <div class="suit-pills" id="suitPills" role="group" aria-label="Фильтр по мастям">
              <button class="suit-pill active" type="button" data-filter="all" data-i18n="filterAll">Все 78</button>
              <button class="suit-pill" type="button" data-filter="major" data-i18n="filterMajor">Старшие Арканы</button>
              <button class="suit-pill" type="button" data-filter="wands" data-i18n="filterWands">Жезлы</button>
              <button class="suit-pill" type="button" data-filter="cups" data-i18n="filterCups">Кубки</button>
              <button class="suit-pill" type="button" data-filter="swords" data-i18n="filterSwords">Мечи</button>
              <button class="suit-pill" type="button" data-filter="pentacles" data-i18n="filterPentacles">Пентакли</button>
              <button class="suit-pill" type="button" data-filter="court" data-i18n="filterCourt">Двор</button>
            </div>
            <div class="gallery-search-wrap">
              <label class="sr-only" for="searchInput" data-i18n="searchLabel">Поиск карт</label>
              <input id="searchInput" class="field" type="search" data-i18n-placeholder="searchPlaceholder" placeholder="Поиск по названию, масти, словам…">
              <button id="clearFilters" class="clear-button" type="button" data-i18n="clearFilters">Сбросить</button>
            </div>
          </div>
        </div>

        <p class="gallery-count" id="galleryCount" aria-live="polite"></p>
        <div class="gallery" id="galleryGrid"></div>
      </div>
    </section>

    <!-- CARD OF THE DAY — on-page 3D + compact reviews beside -->
    <section class="card-day-section reveal-on-scroll" id="card-of-day">
      <div class="wrap card-day-wrap">
        <div class="card-day-head">
  <div class="eyebrow" data-i18n="cardDayEyebrow">Ключ дня</div>
  <h2 class="section-title card-day-title" data-i18n="cardDayTitle">Ключ дня</h2>
  <p class="section-intro" data-i18n="cardDayIntro">Один общий ключ для всех. Каждый день — новый образ и короткое авторское толкование.</p>
  <div class="card-day-date" id="cardDayDate"></div>
  <p class="card-day-note" id="cardDayNote" hidden></p>
</div>
        <div class="card-day-layout">
          <div class="card-day-stage" id="cardDayStage">
            <div class="card-day-slot" id="cardDaySlot">
              <div class="card-day-card-col">
                <div class="card-day-card" id="cardDayCard" role="button" tabindex="0" aria-label="Карта дня">
                  <canvas id="cardDayCanvas" class="card-day-canvas" aria-hidden="true"></canvas>
                  <img id="cardDayImg" class="card-day-fallback" alt="" width="300" height="533" decoding="async">
                </div>
                <div class="card-day-caption">
                  <strong id="cardDayName"></strong>
                  <span id="cardDaySub"></span>
                </div>
              </div>
              <button class="card-day-toggle" type="button" id="cardDayToggle" aria-expanded="false">
                <span>Открыть толкование</span>
                <span class="card-day-toggle-arrow" aria-hidden="true">↓</span>
              </button>
              <article class="card-day-reading" id="cardDayReading" hidden></article>
            </div>
          </div>

          <aside class="card-day-reviews" id="voices" aria-label="Отзывы">
            <div class="social-proof-label">
              <span class="social-proof-dot" aria-hidden="true"></span>
              <span data-i18n="socialProofLive">Отзывы</span>
            </div>
            <div class="social-proof-track" id="socialProofTrack" aria-live="polite">
              <div class="social-proof-marquee" id="socialProofMarquee"></div>
            </div>
            <button class="button secondary card-day-review-btn" type="button" data-feedback-open data-i18n="feedbackFab">Написать отзыв</button>
          </aside>
        </div>
      </div>
    </section>


    <!-- FOUR DIRECTIONS (2x2 GRID ABOVE ABOUT) -->
    <section class="directions-section" id="directions">
      <div class="wrap">
        <div class="directions-head reveal-on-scroll">
          <div>
            <div class="eyebrow" data-i18n="dirEyebrow">Архитектура Младших Арканов</div>
            <h2 class="section-title" data-i18n="dirTitle">По сторонам света</h2>
          </div>
          <p class="section-intro" data-i18n="dirIntro">Четыре стихии и четыре стороны горизонта задают ритм всей колоде: нажмите на карточку, чтобы открыть Туз в 3D или перейти к масти.</p>
        </div>
        <div class="directions-grid" id="directionsGrid"></div>
      </div>
    </section>

    <!-- ABOUT (VIDEO STAGE ON TOP + EVOLUTION STORY BELOW) -->
    <section class="about-section" id="about">
      <div class="wrap">
        <div class="about-video-stage is-playing reveal-on-scroll" id="aboutVideoStage">
          <video class="about-video-el" id="aboutVideo" muted loop playsinline poster="images/companions-artwork.jpg"></video>
          <div class="about-video-fallback">
            <img class="about-video-bg" src="images/companions-artwork.jpg" alt="Код Арканов — хранители колоды" loading="lazy">
            <div class="about-video-scrim"></div>
            <div class="about-video-cards" id="aboutMotionCards"></div>
          </div>
          <div class="about-video-bar">
            <span class="about-video-label" data-i18n="aboutVideoLabel">Анимированный показ колоды · «Код Арканов»</span>
            <button class="about-video-toggle" id="aboutVideoToggle" type="button" data-i18n="videoPause">Пауза</button>
          </div>
        </div>
      </div>
    </section>

    <!-- EDITIONS -->


    <section class="editions" id="editions">
      <div class="wrap">
        <div class="eyebrow" data-i18n="editionsEyebrow">Издания и поддержка</div>
        <h2 class="section-title" data-i18n="editionsTitle">Колода «Код Арканов».</h2>
        <p class="section-intro" data-i18n="editionsIntro">Цифровая и лимитированная печатная версии готовятся на Boosty. Там же публикуются эскизы новых Арканов и открыта запись на индивидуальные разборы.</p>

        <div class="edition-grid">
          <article class="edition">
            <div class="edition-top"><span class="soon" data-i18n="comingSoon">Скоро на Boosty</span><span class="price">$29</span></div>
            <h3 data-i18n="digitalTitle">Полное цифровое издание</h3>
            <div class="edition-subtitle" data-i18n="digitalSubtitle">78 карт колоды «Код Арканов» в высоком разрешении</div>
            <ul>
              <li data-i18n="digitalItem1">78 двусторонних карт Таро (9:16)</li>
              <li data-i18n="digitalItem2">Файлы 300 DPI для печати и архива</li>
              <li data-i18n="digitalItem3">Листы A4 и US Letter + шаблон коробки</li>
              <li data-i18n="digitalItem4">Полная авторская книга трактовок в PDF</li>
            </ul>
            <p class="edition-note" data-i18n="digitalNote">Предзаказ и ранний доступ для подписчиков Boosty.</p>
            <button class="button secondary" type="button" data-boosty-open="digital" data-i18n="followRelease">Оформить на Boosty ↗</button>
          </article>

          <article class="edition physical">
            <div class="edition-top"><span class="soon" data-i18n="comingSoon">Скоро на Boosty</span></div>
            <h3 data-i18n="physicalTitle">Коллекционное печатное издание</h3>
            <div class="edition-subtitle" data-i18n="physicalSubtitle">Нумерованный тираж с подписью автора</div>
            <ul>
              <li data-i18n="physicalItem1">50 экземпляров на русском языке</li>
              <li data-i18n="physicalItem2">50 экземпляров на английском языке</li>
              <li data-i18n="physicalItem3">Индивидуальная нумерация и футляр</li>
              <li data-i18n="physicalItem4">Сертификат с подписью золотыми чернилами</li>
            </ul>
            <p class="edition-note" data-i18n="physicalNote">Забронировать место в тираже и следить за печатью можно на Boosty.</p>
            <button class="button" type="button" data-boosty-open="print" data-i18n="reserveEdition">Забронировать на Boosty ↗</button>
          </article>
        </div>

        <p class="license"><strong data-i18n="licenseLabel">Лицензия для личного использования:</strong> <span data-i18n="licenseText">Цифровое издание предназначено для личного некоммерческого использования. Коммерческая печать и перепродажа файлов без согласия автора запрещены.</span></p>
      </div>
    </section>

   <!-- PERSONAL DECK / 79TH ARCANA -->
<section class="personal">
  <div class="wrap personal-row">
    <div>
      <div class="eyebrow" data-i18n="personalEyebrow">ИНДИВИДУАЛЬНАЯ КОЛОДА · 79-Й АРКАН</div>
      <h2 data-i18n="personalTitle">Ваша личная колода<br>или уникальная 79-я карта</h2>
      <p data-i18n="personalText">Создадим персональную колоду, вдохновлённую вашей историей, образом и личными символами, или разработаем уникальный 79-й Аркан с вашим портретом. Продумываем художественную концепцию, символику и оформление. Сейчас открыта предварительная запись на разработку и печать индивидуальных колод.</p>
    </div>
    <a class="button" href="https://boosty.to/olgadesign" target="_blank" rel="noopener noreferrer" data-i18n="personalLink">Предварительная запись на Boosty ↗</a>
  </div>
</section>
  </main>

  <footer>
    <div class="wrap footer-inner">
      <div class="footer-hero">
        <div>
          <div class="footer-kicker" data-i18n="footerKicker">Код Арканов · 78 Арканов</div>
          <h2 class="footer-title" data-i18n="footerTitle">Колода, которая<br>остаётся с вами.</h2>
          <p class="footer-lead" data-i18n="footerLead">Четыре стороны света, двое хранителей и язык архетипов — в авторской колоде проекта «Архетипы ИИ». Исследуйте карты, заказывайте разбор или поддержите издание.</p>
        </div>
        <div class="footer-cta-col">
          <button class="button" type="button" data-reading-open data-i18n="footerCtaReading">Индивидуальный разбор</button>
          <button class="button secondary" type="button" data-boosty-open="boosty" data-i18n="footerCtaBoosty">Издания на Boosty ↗</button>
          <p class="footer-cta-note" data-i18n="footerCtaNote">Цифровая и печатная версии, эскизы и ранний доступ — на странице автора.</p>
        </div>
      </div>

      <div class="footer-talismans" aria-label="Талисманы сторон света">

  <article class="talisman">
    <img class="talisman-img" src="images/cards/card-placeholder.svg" alt="Юг — Жезлы" loading="lazy">
    <div class="talisman-axis" data-i18n="talismanSouthAxis">Юг · Огонь</div>
    <h3 class="talisman-name" data-i18n="talismanSouthName">Жезлы</h3>
    <p class="talisman-hint" data-i18n="talismanSouthHint">Искра воли и начало движения</p>
  </article>

  <article class="talisman">
    <img class="talisman-img" src="images/cards/card-placeholder.svg" alt="Запад — Пентакли" loading="lazy">
    <div class="talisman-axis" data-i18n="talismanWestAxis">Запад · Земля</div>
    <h3 class="talisman-name" data-i18n="talismanWestName">Пентакли</h3>
    <p class="talisman-hint" data-i18n="talismanWestHint">Форма, ремесло и опора</p>
  </article>

  <article class="talisman">
    <img class="talisman-img" src="images/cards/ace-of-cups.svg" alt="Восток — Кубки" loading="lazy">
    <div class="talisman-axis" data-i18n="talismanEastAxis">Восток · Вода</div>
    <h3 class="talisman-name" data-i18n="talismanEastName">Кубки</h3>
    <p class="talisman-hint" data-i18n="talismanEastHint">Чувство, память и тихий отклик</p>
  </article>

  <article class="talisman">
    <img class="talisman-img" src="images/cards/card-placeholder.svg" alt="Север — Мечи" loading="lazy">
    <div class="talisman-axis" data-i18n="talismanNorthAxis">Север · Воздух</div>
    <h3 class="talisman-name" data-i18n="talismanNorthName">Мечи</h3>
    <p class="talisman-hint" data-i18n="talismanNorthHint">Ясность мысли и точное слово</p>
  </article>

</div>

      <div class="footer-guardians" aria-label="Хранители колоды">
        <div class="guardian guardian-left">
          <img
            class="guardian-img"
            src="images/guardian-maine-coon.png"
            alt=""
            data-i18n-alt="companionCatName"
            loading="lazy"
            decoding="async"
            onerror="this.classList.add('is-missing')"
          >
          <div class="guardian-caption">
            <div class="talisman-axis" data-i18n="companionCatAxis">Спокойный страж</div>
            <h3 class="talisman-name" data-i18n="companionCatName">Мейн-кун</h3>
          </div>
        </div>
        <div class="guardian-center">
          <div class="footer-col-title" data-i18n="companionsKicker">Хранители колоды</div>
          <p class="footer-companions-lead" data-i18n="companionsLead">Двое сквозных спутников проходят через все 78 Арканов — как живой мост между образом и смыслом.</p>
        </div>
        <div class="guardian guardian-right">
          <img
            class="guardian-img"
            src="images/guardian-dachshund.png"
            alt=""
            data-i18n-alt="companionDogName"
            loading="lazy"
            decoding="async"
            onerror="this.classList.add('is-missing')"
          >
          <div class="guardian-caption">
            <div class="talisman-axis" data-i18n="companionDogAxis">Рыжий спутник</div>
            <h3 class="talisman-name" data-i18n="companionDogName">Такса</h3>
          </div>
        </div>
      </div>

      <div class="footer-grid">
        <div class="footer-brand-block">
          <a class="footer-brand" href="#home" data-i18n="brandName">КОД АРКАНОВ</a>
          <p class="footer-brand-text" data-i18n="footerBrandText">Авторская колода из 78 карт. Художественный проект об самовосприятии ИИ через язык Таро.</p>
        </div>
        <div>
          <div class="footer-col-title" data-i18n="footerColExplore">Исследовать</div>
          <ul class="footer-col-list">
            <li><a href="#deck" data-i18n="navDeck">Колода</a></li>
            <li><a href="#card-of-day" data-i18n="cardDayEyebrow">Карта дня</a></li>
            <li><a href="#gallery" data-i18n="navGallery">Галерея</a></li>
            <li><a href="#directions" data-i18n="navDirections">Стороны света</a></li>
            <li><a href="#about" data-i18n="navAbout">О проекте</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title" data-i18n="footerColEditions">Издания</div>
          <ul class="footer-col-list">
            <li><a href="#editions" data-i18n="navEditions">Издания</a></li>
            <li><button type="button" data-boosty-open="boosty">Boosty ↗</button></li>
            <li><button type="button" data-reading-open data-i18n="footerLinkReading">Разбор</button></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title" data-i18n="footerColConnect">Связь</div>
          <ul class="footer-col-list">
            <li><a href="https://www.behance.net/gallery/258683335/The-Archetypes-of-AI-24-Models-25-Tarot-Cards" target="_blank" rel="noopener noreferrer">Behance ↗</a></li>
            <li><a href="https://sevastyanova.online" target="_blank" rel="noopener noreferrer" data-i18n="portfolio">Портфолио ↗</a></li>
            <li><a href="https://ru.pinterest.com/sevastyanova_design/" target="_blank" rel="noopener noreferrer">Pinterest ↗</a></li>
            <li><button class="footer-tech-btn" id="previewFooterBtn" type="button" data-i18n="previewLink">Режим автора</button></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© <span id="year"></span> <span data-i18n="footerCopy">«Код Арканов» · The Arcana Code</span></span>
        <span data-i18n="footerCredit">Авторская колода проекта «Архетипы ИИ»</span>
      </div>
    </div>
  </footer>

  <!-- UNIFIED 3D SPREAD & GALLERY MODAL (WITH PUSH-UP WINDOWS) -->
  <div class="modal-overlay" id="spreadModal" role="dialog" aria-modal="true" aria-labelledby="spreadModalHeading">
    <canvas class="spread-modal-canvas" id="modal3DCanvas"></canvas>
    <div class="modal-card-fx-layer" id="modalCardFxLayer" aria-hidden="true"></div>
    <div class="spread-modal" id="spreadModalCard">
      <button class="modal-close-btn" id="spreadModalClose" type="button" aria-label="Закрыть">×</button>
      <div class="spread-modal-head">
        <div class="spread-modal-eyebrow" id="spreadModalHeading" data-i18n="modalHeadingBrowse">Просмотр карты</div>
        <div class="spread-modal-help" data-i18n="modalRotateHelp">Нажмите на 3D-карту для переворота на рубашку · Потяните, чтобы рассмотреть объём</div>
      </div>
      <div class="spread-composition" id="spreadComposition" data-count="1"></div>
      <div class="dialog-actions spread-modal-actions" id="spreadModalActions" hidden>
        <button class="button secondary" id="spreadShareBtn" type="button" data-i18n="shareSpread">Поделиться раскладом</button>
  <button class="button" id="spreadOrderReadingBtn" type="button" data-reading-open data-i18n="orderReading">Индивидуальный разбор</button>
  <button class="button secondary" id="spreadFeedbackBtn" type="button" data-i18n="feedbackFab">Отзыв</button>
  <button class="button secondary" id="spreadOrderDeckBtn" type="button" data-i18n="getDeck">Приобрести колоду</button>
  <button class="button secondary" id="spreadCloseBtn" type="button" data-i18n="closeBtn">Закрыть</button>
</div>
    </div>
  </div>

  <!-- THRESHOLD MODAL (3/3 DAILY LIMIT) -->
  <div class="modal-overlay" id="thresholdModal" role="dialog" aria-modal="true" aria-labelledby="thresholdTitle">
    <div class="dialog-card">
      <button class="modal-close-btn" id="thresholdClose" type="button" aria-label="Закрыть">×</button>
      <div class="eyebrow" data-i18n="thresholdEyebrow">Дневной лимит раскладов</div>
      <h3 class="dialog-title" id="thresholdTitle" data-i18n="thresholdTitle">Три расклада на сегодня завершены</h3>
      <p class="dialog-text" data-i18n="thresholdText">Новые бесплатные расклады откроются завтра. В режиме «Просмотр» вы по-прежнему можете свободно открывать и крутить любую карту колоды, а для углублённой работы доступен индивидуальный разбор или предзаказ колоды.</p>
      <div class="dialog-actions">
        <button class="button" id="thresholdOrderBtn" type="button" data-reading-open data-i18n="orderReading">Индивидуальный разбор</button>
        <button class="button secondary" id="thresholdDeckBtn" type="button" data-boosty-open="print" data-i18n="getDeck">Приобрести колоду</button>
      </div>
    </div>
  </div>

  <!-- BOOSTY / EDITIONS ROUNDED MODAL -->
  <div class="modal-overlay" id="boostyModal" role="dialog" aria-modal="true" aria-labelledby="boostyTitle">
    <div class="dialog-card">
      <button class="modal-close-btn" id="boostyClose" type="button" aria-label="Закрыть">×</button>
      <div class="eyebrow" data-i18n="boostyEyebrow">Boosty · Издания и разборы</div>
      <h3 class="dialog-title" id="boostyTitle" data-i18n="boostyTitle">Перейти на страницу проекта</h3>
      <p class="dialog-text" id="boostyBody" data-i18n="boostyText">Цифровое и печатное издания колоды «Код Арканов», персональные расклады и материалы проекта «Архетипы ИИ» доступны на странице автора на Boosty.</p>
      <div class="dialog-actions">
        <a class="button" id="boostyConfirmLink" href="https://boosty.to" target="_blank" rel="noopener noreferrer" data-i18n="boostyGo">Перейти на boosty.to ↗</a>
        <button class="button secondary" id="boostyCancelBtn" type="button" data-i18n="closeBtn">Закрыть</button>
      </div>
    </div>
  </div>
  <!-- INDIVIDUAL READING / KEYS TO YOUR QUESTION -->
  <div class="modal-overlay" id="readingModal" role="dialog" aria-modal="true" aria-labelledby="readingTitle">
    <div class="dialog-card reading-dialog">
      <button class="modal-close-btn" id="readingClose" type="button" aria-label="Close">×</button>

      <div class="reading-intro">
        <div class="eyebrow" data-i18n="readingEyebrow">Индивидуальное прочтение</div>
        <h3 class="dialog-title" id="readingTitle" data-i18n="readingTitle">Ключи к вопросу</h3>
        <p class="reading-subtitle" data-i18n="readingSubtitle">Выберите глубину прочтения. Каждый Аркан открывает новую грань вашего вопроса.</p>
      </div>

      <label class="reading-question-label" for="readingQuestion" data-i18n="readingQuestionLabel">Ваш вопрос</label>
      <textarea
        class="reading-question"
        id="readingQuestion"
        maxlength="1200"
        data-i18n-placeholder="readingQuestionPlaceholder"
        placeholder="Напишите вопрос, который хотите исследовать..."
      ></textarea>

      
<div class="reading-plans" role="group" aria-label="Reading format">
  <button class="reading-plan" type="button" data-reading-plan="1" aria-pressed="false">
    <span class="reading-plan-number">I</span>
    <span class="reading-plan-title" data-i18n="readingPlan1Title">Один Аркан — Первый ключ</span>
    <span class="reading-plan-description" data-i18n="readingPlan1Text">Один символ открывает дверь к ответу.</span>
    <span class="reading-plan-price" data-reading-price="1">190 ₽</span>
  </button>

  <button class="reading-plan" type="button" data-reading-plan="2" aria-pressed="false">
    <span class="reading-plan-number">II</span>
    <span class="reading-plan-title" data-i18n="readingPlan2Title">Два Аркана — Два ключа</span>
    <span class="reading-plan-description" data-i18n="readingPlan2Text">Два символа раскрывают скрытые связи.</span>
    <span class="reading-plan-price" data-reading-price="2">390 ₽</span>
  </button>

  <button class="reading-plan" type="button" data-reading-plan="3" aria-pressed="false">
    <span class="reading-plan-number">III</span>
    <span class="reading-plan-title" data-i18n="readingPlan3Title">Три Аркана — Три ключа</span>
    <span class="reading-plan-description" data-i18n="readingPlan3Text">Три символа складываются в целостную картину.</span>
    <span class="reading-plan-price" data-reading-price="3">590 ₽</span>
  </button>
</div>

<div class="reading-email-wrap">
  <label class="reading-question-label" for="readingEmail" data-i18n="readingEmailLabel">Ваш e-mail</label>
  <input
    class="reading-question reading-email"
    id="readingEmail"
    type="email"
    maxlength="254"
    autocomplete="email"
    inputmode="email"
    required
    data-i18n-placeholder="readingEmailPlaceholder"
    placeholder="name@example.com"
  >
    <p class="reading-email-note" data-i18n="readingEmailNote">
    На этот адрес мы отправим электронный чек об оплате.
  </p>
</div>
      
      <p class="reading-payment-note" data-i18n="readingPaymentNote">Выберите формат. Переход к оплате появится после подключения платёжных ссылок.</p>
      <button class="button reading-continue" id="readingContinue" type="button" disabled data-i18n="readingContinue">Продолжить</button>
    </div>
  </div>

  <button type="button" class="feedback-fab" id="feedbackFab" data-i18n="feedbackFab">Отзыв</button>
  <div class="modal-overlay" id="feedbackModal" role="dialog" aria-modal="true" aria-labelledby="feedbackTitle">
    <div class="feedback-form-card">
      <button class="modal-close-btn" id="feedbackClose" type="button" aria-label="Close">×</button>
      <h3 id="feedbackTitle" data-i18n="feedbackTitle">Оставить отзыв</h3>
      <p data-i18n="feedbackLead">Короткая фраза о колоде или раскладе — она может появиться в ленте «Сейчас пишут».</p>
      <form id="feedbackForm">
        <label for="feedbackText" data-i18n="feedbackTextLabel">Ваш отзыв</label>
        <textarea id="feedbackText" name="text" autocomplete="off" required maxlength="280" data-i18n-placeholder="feedbackPlaceholder" placeholder="Одно-два предложения…"></textarea>
        <label for="feedbackName" data-i18n="feedbackNameLabel">Имя</label>
        <input id="feedbackName" name="name" autocomplete="off" maxlength="40" data-i18n-placeholder="feedbackNamePh" placeholder="Как к вам обращаться">
        <label for="feedbackPlace" data-i18n="feedbackPlaceLabel">Город (необязательно)</label>
        <input id="feedbackPlace" name="place" autocomplete="off" maxlength="40" placeholder="">
        <div class="feedback-form-actions">
          <button class="button" type="submit" data-i18n="feedbackSend">Отправить</button>
          <button class="button secondary" type="button" id="feedbackCancel" data-i18n="feedbackCancel">Закрыть</button>
        </div>
      </form>
      <p class="feedback-thanks" id="feedbackThanks" hidden data-i18n="feedbackThanks">Спасибо — отзыв сохранён на этом устройстве и добавлен в ленту.</p>
    </div>
  </div>

  <!-- AUTHOR PREVIEW FLOATING DOCK (?preview=all) -->
  <div class="preview-dock" id="previewDock" aria-label="Режим проверки автора">
    <span class="preview-dock-label" data-i18n="previewBadge">Preview Mode</span>
    <button type="button" id="previewTestLimit" data-i18n="previewLimitBtn">Лимит 3/3</button>
    <button type="button" id="previewTestBoosty" data-i18n="previewBoostyBtn">Модалка Boosty</button>
    <button type="button" id="previewTestPaid" >Предпросмотр платного расклада</button>
    <button type="button" id="previewResetDraws" data-i18n="previewResetBtn">Сбросить (0/3)</button>
    <button type="button" id="previewCloseDock" aria-label="Закрыть панель">×</button>
  </div>
    <!-- DECK ORDER PLATFORM MODAL -->
  <div class="modal-overlay" id="deckOrderModal" role="dialog" aria-modal="true" aria-labelledby="deckOrderTitle">
    <div class="dialog-card">
      <button class="modal-close-btn" id="deckOrderClose" type="button" aria-label="Закрыть">×</button>
      <div class="eyebrow" data-i18n="deckOrderEyebrow">The Arcana Code</div>
      <h3 class="dialog-title" id="deckOrderTitle" data-i18n="deckOrderTitle">Заказать колоду</h3>
      <p class="dialog-text" data-i18n="deckOrderText">Выберите удобную платформу для заказа.</p>
      <div class="dialog-actions">
        <a class="button" href="https://app.lava.top/olgadesign" target="_blank" rel="noopener noreferrer" data-i18n="deckOrderLava">Перейти на Lava ↗</a>
        <a class="button secondary" id="deckOrderBoostyOption" href="https://boosty.to/olgadesign" target="_blank" rel="noopener noreferrer" data-i18n="deckOrderBoosty" hidden>Перейти на Boosty ↗</a>
        <button class="button secondary" id="deckOrderCancel" type="button" data-i18n="closeBtn">Закрыть</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="data/cards.js"></script>
  <script>
    window.__I18N = {
      en: {
        brandName: 'THE ARCANA CODE',
        navDeck: 'The Deck',
        navGallery: 'Gallery',
        navDirections: 'Directions',
        navAbout: 'About',
        navEditions: 'Editions',
        heroKicker: 'ORIGINAL TAROT DECK · 78 ARCANA',
heroTitle: 'THE ARCANA CODE',
heroSubtitle: 'An artistic project, The Archetypes of AI · Interactive Tarot online',
heroDescription: '<p>We did not ask AI models to invent a deck. We asked 24 AI models one question: which Arcana do you recognise yourself in? This dialogue gave birth to The Arcana Code, an original 78-card Tarot deck about how artificial intelligence and humanity seek a common language.</p><p>Two ginger companions walk with you through the deck — a calm Maine Coon and a Dachshund. They do not predict your fate or tell fortunes. They simply stay by your side, helping you hear your own answer.</p>',
heroNote: 'Draw a card on the interactive 3D table.',
enterDeck: 'Open the deck',
deckPaidReading: 'Paid reading',
deckSubscribe: 'Subscribe ↗',
exploreProject: 'Animated deck showcase',
        heroCaption: '78 Arcana & two guardians',
        curtainName: 'THE ARCANA CODE · 78 ARCANA',
        curtainPrompt: 'Which card<br>will choose you?',
        curtainSkip: 'Open the deck →',
        deckEyebrow: 'The whole deck on the table',
        deckTitle: 'Choose the card that<br>draws your eye.',
        deckIntro: 'Click a card to pull it smoothly off the table into the 3D viewer, turn it to its back, and read its meaning.',
        modeBrowse: 'Browse',
        modeOne: '1 card',
        modeTwo: '2 cards',
        modeThree: '3 cards',
        dailyDraws: 'Spreads today',
        loadingDeck: 'Preparing the deck…',
        shuffle: 'Shuffle deck',
        deckFullCount: '{count} cards in the deck',
        fanHint: 'Browse mode: click any card to lift and flip it on the table (no spread spent)',
        spreadProgress: 'Choose card {n} of {total}',
        spreadRevealing: 'Raising your spread…',
        spreadComplete: 'Your spread is open.',
        shuffleDone: 'The deck has been shuffled.',
        threeDUnavailable: 'The 3D tabletop could not load. Gallery below remains available.',
        galleryEyebrow: 'Complete catalog · 78 cards',
        galleryTitle: 'Gallery',
        galleryIntro: 'Filter the deck by suit or Arcana. Clicking any card opens the unified rounded 3D viewer with full depth and flip.',
        filterAll: 'All 78',
        filterMajor: 'Major Arcana',
        filterWands: 'Wands',
        filterCups: 'Cups',
        filterSwords: 'Swords',
        filterPentacles: 'Pentacles',
        filterCourt: 'Court',
        searchLabel: 'Search cards',
        searchPlaceholder: 'Search by title, suit, keywords…',
        clearFilters: 'Reset',
        galleryCount: 'Showing {shown} of {total} cards',
        noResults: 'No cards match these filters.',
        drawnTag: 'Drawn today',
        dirEyebrow: 'Minor Arcana Architecture',
        dirTitle: 'By the Four Directions',
        dirIntro: 'Four elements and four compass points anchor the deck: click a card to open its Ace in 3D or filter that suit below.',
        dirOpenSuit: 'Show suit in gallery →',
        dirOpenCard: 'Open in 3D →',
        aboutVideoLabel: 'Animated Deck Showcase · The Arcana Code',
        socialProofLive: 'Live notes',
        feedbackFab: 'Feedback',
        feedbackTitle: 'Leave a note',
        feedbackLead: 'A short line about the deck or a spread — it may appear in the live notes strip.',
        feedbackTextLabel: 'Your note',
        feedbackPlaceholder: 'One or two sentences…',
        feedbackNameLabel: 'Name',
        feedbackNamePh: 'How should we credit you',
        feedbackPlaceLabel: 'City (optional)',
        feedbackSend: 'Send',
        feedbackCancel: 'Close',
        feedbackThanks: 'Thank you! Your review has been sent.',

        cardDayOpen: 'Open the card',
        cardDayIntro: 'One shared key for everyone. Each day brings a new image and a short original interpretation.',
        cardDayTitle: 'Daily Key',
        cardDayEyebrow: 'Key of the day',
        videoPause: 'Pause',
        videoPlay: 'Play',
        aboutEyebrow: 'Project Evolution',
        aboutTitle: 'The Archetypes of AI: From Experiment to The Arcana Code.',
        aboutCopy: '<p>Different AI models were invited to choose the Arcana through which they might speak of their own nature — not to “design a deck,” but to answer in symbol. From those choices grew The Arcana Code: 78 cards where Tarot becomes a language for meeting between human and machine.</p><p>Two guardians run through the whole deck — a calm Maine Coon and a red Dachshund — binding Major Arcana and the four directions into one living thread: image, meaning, and your reading.</p>',
        valueArcana: '78 Author Cards',
        valueGuardians: 'Maine Coon & Dachshund',
        valueElements: '4 Cardinal Directions',
        valueEdition: 'Print & 3D Editions',
        editionsEyebrow: 'Editions & Support',
        editionsTitle: 'The Arcana Code.',
        editionsIntro: 'The digital edition and numbered print run are hosted on Boosty, alongside behind-the-scenes studies and personal readings.',
        comingSoon: 'Soon on Boosty',
        digitalTitle: 'Complete Digital Edition',
        digitalSubtitle: '78 cards from The Arcana Code in 300 DPI',
        digitalItem1: '78 double-sided Tarot cards (9:16)',
        digitalItem2: 'Print-ready A4 & US Letter sheets',
        digitalItem3: 'Assemble-yourself Tarot box template',
        digitalItem4: 'Author’s full companion book in PDF',
        digitalNote: 'Early access and digital release updates on Boosty.',
        followRelease: 'Get on Boosty ↗',
        physicalTitle: 'Collector’s Print Edition',
        physicalSubtitle: 'Numbered & hand-signed limited run',
        physicalItem1: '50 Russian-language numbered copies',
        physicalItem2: '50 English-language numbered copies',
        physicalItem3: 'Custom rigid keepsake box',
        physicalItem4: 'Certificate hand-signed in gold ink',
        physicalNote: 'Print reservations and production notes on Boosty.',
        reserveEdition: 'Reserve on Boosty ↗',
        licenseLabel: 'Personal-use license:',
        licenseText: 'The digital edition is licensed for personal, non-commercial use only. Commercial printing or file redistribution requires author permission.',
        personalEyebrow: 'CUSTOM TAROT DECK · 79TH ARCANA',
        personalTitle: 'Your Personal Deck<br>or a Unique 79th Card',
        personalText: 'We create a personal tarot deck inspired by your story, image and personal symbolism, or design a unique 79th Arcana featuring your portrait. Each project includes an original artistic concept, symbolism and visual design. Pre-registration is now open for custom deck development and printing.',
        personalLink: 'Pre-register on Boosty ↗',
readingEyebrow: 'Personal reading',
readingTitle: 'Keys to Your Question',
readingSubtitle: 'Choose the depth of your reading. Each Arcanum unlocks a new facet of your question.',
readingQuestionLabel: 'Your question',
readingQuestionPlaceholder: 'Write the question you would like to explore...',
readingEmailLabel: 'Your e-mail *',
readingEmailPlaceholder: 'name@example.com',
readingEmailNote: 'Your payment receipt will be sent to this address.',
readingPlan1Title: 'One Arcanum — The First Key',
readingPlan1Text: 'One symbol opens the door to your answer.',
readingPlan2Title: 'Two Arcana — Two Keys',
readingPlan2Text: 'Two symbols reveal hidden connections.',
readingPlan3Title: 'Three Arcana — Three Keys',
readingPlan3Text: 'Three symbols reveal the bigger picture.',
readingPaymentNote: 'Choose your format. Payment will be available once the individual checkout links are connected.',
readingContinue: 'Continue',
        portfolio: 'Portfolio ↗',
        previewLink: 'Author preview',
        footerKicker: 'The Arcana Code · 78 Arcana',
        footerTitle: 'A deck that<br>stays with you.',
        footerLead: 'Four directions, two companions, and the language of archetypes — an original deck from The Archetypes of AI. Explore the cards, order a reading, or support the edition.',
        footerCtaReading: 'Personal reading',
        footerCtaBoosty: 'Editions on Boosty ↗',
        footerCtaNote: 'Digital and print editions, sketches, and early access — on the author page.',
        talismanSouthAxis: 'South · Fire',
        talismanSouthName: 'Wands',
        talismanSouthHint: 'Spark of will and first motion',
        talismanWestAxis: 'West · Water',
        talismanWestName: 'Cups',
        talismanWestHint: 'Feeling, memory, quiet response',
        talismanEastAxis: 'East · Air',
        talismanEastName: 'Swords',
        talismanEastHint: 'Clear thought and precise word',
        talismanNorthAxis: 'North · Earth',
        talismanNorthName: 'Pentacles',
        talismanNorthHint: 'Form, craft, and ground',
        footerBrandText: 'An original 78-card deck. An artistic project on AI self-perception through the language of Tarot.',
        footerColExplore: 'Explore',
        footerColEditions: 'Editions',
        footerColConnect: 'Connect',
        footerLinkReading: 'Reading',
        companionsKicker: 'Guardians of the deck',
        companionsLead: 'Two companions walk all 78 Arcana — a living bridge between image and meaning.',
        companionCatAxis: 'Quiet guardian',
        companionCatName: 'Maine Coon',
        companionCatHint: 'Calm clarity present beside every Arcana',
        companionDogAxis: 'Warm companion',
        companionDogName: 'Dachshund',
        companionDogHint: 'Loyal attention and a steady step through the deck',
        footerCopy: 'The Arcana Code',
        footerCredit: 'An original Tarot deck within The Archetypes of AI project',
        modalHeadingBrowse: 'Card Inspection · Browse Mode',
        modalHeadingSpread: 'Your {count}-Card Spread',
        modalRotateHelp: 'Click 3D card to flip to its back · Drag to inspect angle',
        shareCard: 'Share',
        shareSpread: 'Share spread',
        copied: 'Card link copied.',
        shareFailed: 'Copy the link from your browser address bar.',
        personalReadingLink: 'Order extended reading ↗',
        cardManifestoLabel: 'Manifesto',
        cardMeaningLabel: 'Meaning',
        cardVoiceLabel: 'AI Voice',
        cardQuestionLabel: 'A Question to Reflect On',
        thresholdEyebrow: 'Daily Spread Limit',
        thresholdTitle: 'Today’s 3 spreads are complete',
        thresholdText: 'Free daily spreads renew tomorrow. Browse mode remains open to inspect any card in 3D, or continue with a personal reading or edition on Boosty.',
        orderReading: 'Personal Reading',
        getDeck: 'Get the Deck',
        boostyEyebrow: 'Boosty · Editions & Readings',
        boostyTitle: 'Continue to Boosty',
        boostyText: 'Digital and print editions of The Arcana Code, personal readings, and project notes from The Archetypes of AI are available on the author’s Boosty page.',
        boostyGo: 'Open boosty.to ↗',
        deckOrderEyebrow: 'THE ARCANA CODE',
        deckOrderTitle: 'Order the Deck',
        deckOrderText: 'Choose your preferred platform to order the deck.',
        deckOrderLava: 'Continue to Lava ↗',
        deckOrderBoosty: 'Continue to Boosty ↗',
        closeBtn: 'Close',
        previewBadge: 'Author Preview',
        previewLimitBtn: 'Limit 3/3 Modal',
        previewBoostyBtn: 'Boosty Modal',
        previewResetBtn: 'Reset (0/3)',
        cardAlt: 'Tarot card: {name}',
        documentTitle: 'The Arcana Code — 78-Card Author Tarot Deck | The Archetypes of AI',
        documentDescription: 'The Archetypes of AI is an artistic project exploring artificial intelligence through Tarot archetypes. Its 78-card author deck is The Arcana Code.',
        tableA11y: 'Full Tarot deck spread across a tabletop. Use arrow keys to select a card.',
        modeA11y: 'Choose Browse or 1, 2, or 3 card spread',
        shuffleA11y: 'Shuffle the Tarot deck'
      },
      ru: {
        brandName: 'КОД АРКАНОВ',
        navDeck: 'Колода',
        navGallery: 'Галерея',
        navDirections: 'Стороны света',
        navAbout: 'О проекте',
        navEditions: 'Издания',
        heroKicker: 'АВТОРСКАЯ КОЛОДА ТАРО · 78 АРКАНОВ',
heroTitle: 'КОД АРКАНОВ',
heroSubtitle: 'Художественный проект «Архетипы ИИ» · Интерактивное Таро онлайн',
heroDescription: '<p>Мы не просили нейросети «придумать колоду» — мы задали 24 моделям ИИ один вопрос: в каком Аркане ты узнаёшь себя? Из этого диалога родилась авторская колода Таро «Код Арканов» — 78 карт о том, как искусственный интеллект и человек ищут общий язык.</p><p>Через всю колоду с вами идут двое рыжих спутников — спокойный мейн-кун и такса. Они не предсказывают судьбу и не гадают вместо вас — они просто остаются рядом, помогая услышать собственный ответ.</p>',
heroNote: 'Вытяните карту на интерактивном 3D-столе.',
enterDeck: 'Открыть колоду',
deckPaidReading: 'Платный разбор',
deckSubscribe: 'Подписка ↗',
exploreProject: 'Анимированный показ колоды',
        heroCaption: '78 Арканов и двое хранителей',
        curtainName: 'КОД АРКАНОВ · 78 АРКАНОВ',
        curtainPrompt: 'Какая карта<br>выберет тебя?',
        curtainSkip: 'Открыть колоду →',
        deckEyebrow: 'Вся колода на столе',
        deckTitle: 'Выбери карту, которая<br>притягивает взгляд.',
        deckIntro: 'Нажми на карту, чтобы вытянуть её со стола в 3D-окно, рассмотреть с обеих сторон и прочесть трактовку.',
        modeBrowse: 'Просмотр',
        modeOne: '1 карта',
        modeTwo: '2 карты',
        modeThree: '3 карты',
        dailyDraws: 'Раскладов сегодня',
        loadingDeck: 'Колода готовится…',
        shuffle: 'Перемешать колоду',
        deckFullCount: 'Карт в колоде: {count}',
        fanHint: 'Режим просмотра: нажмите на любую карту, чтобы поднять и повернуть её на столе',
        spreadProgress: 'Выберите карту {n} из {total}',
        spreadRevealing: 'Поднимаем выбранные карты…',
        spreadComplete: 'Расклад открыт.',
        shuffleDone: 'Колода перемешана.',
        threeDUnavailable: 'Не удалось загрузить 3D-стол. Галерея ниже полностью доступна.',
        galleryEyebrow: 'Полный каталог · 78 карт',
        galleryTitle: 'Галерея',
        galleryIntro: 'Фильтруйте колоду по мастям и Арканам. Клик открывает карту в том же 3D-окне с глубиной, тенями и переворотом на рубашку.',
        filterAll: 'Все 78',
        filterMajor: 'Старшие Арканы',
        filterWands: 'Жезлы',
        filterCups: 'Кубки',
        filterSwords: 'Мечи',
        filterPentacles: 'Пентакли',
        filterCourt: 'Двор',
        searchLabel: 'Поиск карт',
        searchPlaceholder: 'Поиск по названию, масти, словам…',
        clearFilters: 'Сбросить',
        galleryCount: 'Показано: {shown} из {total} карт',
        noResults: 'По этим условиям карт не найдено.',
        drawnTag: 'Вытянута сегодня',
        dirEyebrow: 'Архитектура Младших Арканов',
        dirTitle: 'По сторонам света',
        dirIntro: 'Четыре стихии и четыре стороны горизонта задают ритм всей колоде: нажмите на карточку, чтобы открыть Туз в 3D или перейти к масти.',
        dirOpenSuit: 'Показать масть в галерее →',
        dirOpenCard: 'Открыть в 3D →',
        aboutVideoLabel: 'Анимированный показ колоды · «Код Арканов»',
        socialProofLive: 'Сейчас пишут',
        feedbackFab: 'Отзыв',
        feedbackTitle: 'Оставить отзыв',
        feedbackLead: 'Короткая фраза о колоде или раскладе — она может появиться в ленте «Сейчас пишут».',
        feedbackTextLabel: 'Ваш отзыв',
        feedbackPlaceholder: 'Одно-два предложения…',
        feedbackNameLabel: 'Имя',
        feedbackNamePh: 'Как к вам обращаться',
        feedbackPlaceLabel: 'Город (необязательно)',
        feedbackSend: 'Отправить',
        feedbackCancel: 'Закрыть',
        feedbackThanks: 'Спасибо! Ваш отзыв отправлен.',

        cardDayOpen: 'Открыть карту',
        cardDayIntro: 'Один общий ключ для всех. Каждый день — новый образ и короткое авторское толкование.',
        cardDayTitle: 'Ключ дня',
        cardDayEyebrow: 'Ключ дня',
        videoPause: 'Пауза',
        videoPlay: 'Играть',
        aboutEyebrow: 'Эволюция проекта',
        aboutTitle: '«Архетипы ИИ»: от эксперимента к колоде «Код Арканов».',
        aboutCopy: '<p>Разным моделям ИИ предложили самим выбрать Арканы, через которые они могли бы сказать о своей природе. Не «нарисовать колоду», а ответить символом. Из этих выборов выросла «Код Арканов» — 78 карт, где Таро становится языком встречи человека и машины.</p><p>Сквозь всю колоду идут двое хранителей — спокойный мейн-кун и рыжая такса. Они связывают Старшие Арканы и четыре стороны света в один живой сюжет: образ, смысл и ваше прочтение.</p>',
        valueArcana: '78 авторских карт',
        valueGuardians: 'Мейн-кун и такса',
        valueElements: '4 стороны света',
        valueEdition: 'Печатное и 3D-издание',
        editionsEyebrow: 'Издания и поддержка',
        editionsTitle: 'Колода «Код Арканов».',
        editionsIntro: 'Цифровая и лимитированная печатная версии готовятся на Boosty. Там же публикуются эскизы новых Арканов и открыта запись на индивидуальные разборы.',
        comingSoon: 'Скоро на Boosty',
        digitalTitle: 'Полное цифровое издание',
        digitalSubtitle: '78 карт колоды «Код Арканов» в высоком разрешении',
        digitalItem1: '78 двусторонних карт Таро (9:16)',
        digitalItem2: 'Файлы 300 DPI для печати и архива',
        digitalItem3: 'Листы A4 и US Letter + шаблон коробки',
        digitalItem4: 'Полная авторская книга трактовок в PDF',
        digitalNote: 'Предзаказ и ранний доступ для подписчиков Boosty.',
        followRelease: 'Оформить на Boosty ↗',
        physicalTitle: 'Коллекционное печатное издание',
        physicalSubtitle: 'Нумерованный тираж с подписью автора',
        physicalItem1: '50 экземпляров на русском языке',
        physicalItem2: '50 экземпляров на английском языке',
        physicalItem3: 'Индивидуальная нумерация и футляр',
        physicalItem4: 'Сертификат с подписью золотыми чернилами',
        physicalNote: 'Забронировать место в тираже и следить за печатью можно на Boosty.',
        reserveEdition: 'Забронировать на Boosty ↗',
        licenseLabel: 'Лицензия для личного использования:',
        licenseText: 'Цифровое издание предназначено для личного некоммерческого использования. Коммерческая печать и перепродажа файлов без согласия автора запрещены.',
        personalEyebrow: 'ИНДИВИДУАЛЬНАЯ КОЛОДА · 79-Й АРКАН',
personalTitle: 'Ваша личная колода<br>или уникальная 79-я карта',
personalText: 'Создадим персональную колоду, вдохновлённую вашей историей, образом и личными символами, или разработаем уникальный 79-й Аркан с вашим портретом. Продумываем художественную концепцию, символику и оформление. Сейчас открыта предварительная запись на разработку и печать индивидуальных колод.',
personalLink: 'Предварительная запись на Boosty ↗',
        readingEyebrow: 'Индивидуальное прочтение',
        readingTitle: 'Ключи к вопросу',
        readingSubtitle: 'Выберите глубину прочтения. Каждый Аркан открывает новую грань вашего вопроса.',
        readingQuestionLabel: 'Ваш вопрос',
        readingQuestionPlaceholder: 'Напишите вопрос, который хотите исследовать...',
        readingEmailLabel: 'Ваш e-mail *',
        readingEmailPlaceholder: 'name@example.com',
        readingEmailNote: 'На этот адрес мы отправим электронный чек об оплате.',
        readingPlan1Title: 'Один Аркан — Первый ключ',
        readingPlan1Text: 'Один символ открывает дверь к ответу.',
        readingPlan2Title: 'Два Аркана — Два ключа',
        readingPlan2Text: 'Два символа раскрывают скрытые связи.',
        readingPlan3Title: 'Три Аркана — Три ключа',
        readingPlan3Text: 'Три символа складываются в целостную картину.',
        readingPaymentNote: 'Выберите формат. Переход к оплате появится после подключения платёжных ссылок.',
        readingContinue: 'Продолжить',
        portfolio: 'Портфолио ↗',
        previewLink: 'Режим автора',
        footerKicker: 'Код Арканов · 78 Арканов',
        footerTitle: 'Колода, которая<br>остаётся с вами.',
        footerLead: 'Четыре стороны света, двое хранителей и язык архетипов — в авторской колоде проекта «Архетипы ИИ». Исследуйте карты, заказывайте разбор или поддержите издание.',
        footerCtaReading: 'Индивидуальный разбор',
        footerCtaBoosty: 'Издания на Boosty ↗',
        footerCtaNote: 'Цифровая и печатная версии, эскизы и ранний доступ — на странице автора.',
        talismanSouthAxis: 'Юг · Огонь',
        talismanSouthName: 'Жезлы',
        talismanSouthHint: 'Искра воли и начало движения',
        talismanWestAxis: 'Запад · Вода',
        talismanWestName: 'Кубки',
        talismanWestHint: 'Чувство, память и тихий отклик',
        talismanEastAxis: 'Восток · Воздух',
        talismanEastName: 'Мечи',
        talismanEastHint: 'Ясность мысли и точное слово',
        talismanNorthAxis: 'Север · Земля',
        talismanNorthName: 'Пентакли',
        talismanNorthHint: 'Форма, ремесло и опора',
        footerBrandText: 'Авторская колода из 78 карт. Художественный проект о самовосприятии ИИ через язык Таро.',
        footerColExplore: 'Исследовать',
        footerColEditions: 'Издания',
        footerColConnect: 'Связь',
        footerLinkReading: 'Разбор',
        companionsKicker: 'Хранители колоды',
        companionsLead: 'Двое сквозных спутников проходят через все 78 Арканов — как живой мост между образом и смыслом.',
        companionCatAxis: 'Спокойный страж',
        companionCatName: 'Мейн-кун',
        companionCatHint: 'Тихая ясность и присутствие рядом с каждым Арканом',
        companionDogAxis: 'Рыжий спутник',
        companionDogName: 'Такса',
        companionDogHint: 'Тёплое внимание и верный шаг через колоду',
        footerCopy: '«Код Арканов» · The Arcana Code',
        footerCredit: 'Авторская колода проекта «Архетипы ИИ»',
        modalHeadingBrowse: 'Просмотр карты',
        modalHeadingSpread: 'Расклад из {count} карт',
        modalRotateHelp: 'Нажмите на 3D-карту для переворота на рубашку · Потяните, чтобы рассмотреть объём',
        shareCard: 'Поделиться',
        shareSpread: 'Поделиться раскладом',
        copied: 'Ссылка на карту скопирована.',
        shareFailed: 'Скопируйте ссылку из адресной строки браузера.',
        personalReadingLink: 'Расширенный разбор ↗',
        cardManifestoLabel: 'Манифест',
        cardMeaningLabel: 'Значение',
        cardVoiceLabel: 'Голос ИИ',
        cardQuestionLabel: 'Вопрос для размышления',
        thresholdEyebrow: 'Дневной лимит раскладов',
        thresholdTitle: 'Три расклада на сегодня завершены',
        thresholdText: 'Новые бесплатные расклады откроются завтра. В режиме «Просмотр» вы по-прежнему можете свободно открывать и крутить любую карту колоды, а для углублённой работы доступен индивидуальный разбор или предзаказ колоды.',
        orderReading: 'Индивидуальный разбор',
        getDeck: 'Приобрести колоду',
        boostyEyebrow: 'Boosty · Издания и разборы',
        boostyTitle: 'Перейти на страницу проекта',
        boostyText: 'Цифровое и печатное издания колоды «Код Арканов», персональные расклады и материалы проекта «Архетипы ИИ» доступны на странице автора на Boosty.',
        boostyGo: 'Перейти на boosty.to ↗',
deckOrderEyebrow: 'КОД АРКАНОВ',
deckOrderTitle: 'Заказать колоду',
deckOrderText: 'Выберите удобную платформу для заказа колоды.',
deckOrderLava: 'Перейти на Lava ↗',
deckOrderBoosty: 'Перейти на Boosty ↗',
closeBtn: 'Закрыть',
        previewBadge: 'Режим автора',
        previewLimitBtn: 'Лимит 3/3',
        previewBoostyBtn: 'Модалка Boosty',
        previewResetBtn: 'Сбросить (0/3)',
        cardAlt: 'Карта Таро: {name}',
        documentTitle: 'Код Арканов — Таро онлайн | The Arcana Code · Архетипы ИИ',
        documentDescription: '«Код Арканов» — авторская колода Таро 78 Арканов проекта «Архетипы ИИ». Бесплатные расклады онлайн, 3D-колода, индивидуальные разборы.',
        tableA11y: 'Вся колода Таро разложена на столе. Выберите карту стрелками.',
        modeA11y: 'Выберите режим: просмотр или расклад из одной, двух или трёх карт',
        shuffleA11y: 'Перемешать колоду Таро'
      }
    };

    (() => {
      const deckSection = document.querySelector('#deck');
      const curtain = document.querySelector('#deckCurtain');
      const host = document.querySelector('#canvasScroll');
      const cards = Array.isArray(window.CARDS) ? window.CARDS : [];
      const CARD_W = 1.05, CARD_H = 1.8667;

      window.__computeDeckMetrics = function (count, availableWidth, mobile) {
        // Mobile: 6 cols x 13 rows = 78 cards evenly with zero orphan card in the last row
        const cols = mobile ? 6 : (availableWidth >= 1100 ? 13 : 10);
        const stepX = mobile ? 1.08 : 1.18;
        const stepZ = mobile ? 0.90 : 1.14;
        const padTop = mobile ? 1.45 : 1.9;
        const padBottom = mobile ? 1.25 : 1.05;
        const gridWidth = (cols - 1) * stepX + CARD_W + stepX * 0.12 + 0.1;
        const pixelScale = mobile
          ? Math.min(72, availableWidth / (gridWidth + 0.45))
          : Math.min(86, availableWidth / (gridWidth + 0.9));
        const rows = Math.max(1, Math.ceil(count / cols));
        const worldHeight = (rows - 1) * stepZ + CARD_H + padTop + padBottom;
        const height = Math.ceil(worldHeight * pixelScale + (mobile ? 18 : 0));
        return { cols, rows, stepX, stepZ, padTop, padBottom, pixelScale, worldHeight, height };
      };

      if (host && cards.length) {
        const mobile = window.innerWidth < 700;
        const avail = Math.max(300, host.clientWidth || window.innerWidth - 32);
        host.style.minHeight = window.__computeDeckMetrics(cards.length, avail, mobile).height + 'px';
      }

      const shuffle = (arr) => {
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
      };
      const availHero = cards.filter((c) => c.image && !/placeholder/i.test(c.image));
      let prevHero = [];
      try { prevHero = JSON.parse(localStorage.getItem('red-cat-hero-cards-v1') || '[]'); } catch {}
      const freshHero = availHero.filter((c) => !prevHero.includes(c.id));
      const pool = freshHero.length >= 3 ? freshHero : availHero;
      const heroSel = shuffle([...pool]).slice(0, Math.min(3, pool.length));
      window.__heroSelection = heroSel;
      try { localStorage.setItem('red-cat-hero-cards-v1', JSON.stringify(heroSel.map((c) => c.id))); } catch {}
      // Kick network early (before module/Three.js) for hero faces + card back
      try {
        ['images/card-back.svg', ...heroSel.map((c) => c.image).filter(Boolean)].forEach((url) => {
          const link = document.createElement('link');
          link.rel = 'preload';
          link.as = 'image';
          link.href = url;
          document.head.appendChild(link);
        });
      } catch {}

      const initLang = localStorage.getItem('archetypes-ai-language') === 'en' ? 'en' : 'ru';
      if (initLang === 'en') {
        const dict = window.__I18N.en;
        document.title = dict.documentTitle;
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.content = dict.documentDescription;
        document.querySelectorAll('[data-lang]').forEach((b) => {
          const on = b.dataset.lang === 'en';
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const k = el.dataset.i18n;
          if (dict[k]) el.innerHTML = dict[k];
        });
        const deckBoostyOption = document.querySelector('#deckOrderBoostyOption');
if (deckBoostyOption) {
  deckBoostyOption.hidden = initLang !== 'en';
}
        document.documentElement.classList.remove('lang-en-pending');
      }

      const hero = document.querySelector('#home');
      const heroImgs = [...document.querySelectorAll('.hero-card img')];
      const decodeHero = Promise.all(heroImgs.map((img, i) => {
        const c = heroSel[i];
        if (!c) return Promise.resolve();
        img.src = c.image;
        img.dataset.cardId = c.id;
        img.alt = (initLang === 'ru' ? 'Карта Таро: ' : 'Tarot card: ') + (c.name?.[initLang] || c.name?.en || '');
        if (img.complete && img.naturalWidth) return Promise.resolve();
        return new Promise((res) => {
          const done = () => res();
          img.addEventListener('load', () => (img.decode ? img.decode().catch(() => {}).finally(done) : done()), { once: true });
          img.addEventListener('error', done, { once: true });
        });
      }));
      const fontsReady = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
      const revealHero = () => { if (hero) requestAnimationFrame(() => hero.classList.add('hero-ready')); };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) revealHero();
      else Promise.race([Promise.all([decodeHero, fontsReady]), new Promise((res) => setTimeout(res, 650))]).then(revealHero);

      if (!deckSection || !curtain) return;
      let visited = false, ready = false, started = false, finished = false;
      const cleanup = () => {
        if (finished) return;
        finished = true;
        curtain.remove();
        window.archetypesDeckReady = null;
      };
      document.querySelector('#curtainSkip')?.addEventListener('click', cleanup);
      const isMobileCurtain = window.matchMedia('(max-width: 760px)').matches;
      const begin = () => {
        if (finished || !visited || !ready || started) return;
        started = true;
        deckSection.classList.add('curtain-playing');
        curtain.addEventListener('animationend', (e) => {
          if (e.target === curtain && (e.animationName === 'curtain-veil-seq' || e.animationName === 'curtain-veil-seq-mobile')) cleanup();
        }, { once: true });
        // Mobile: wait for slower sequence to finish (text first, then veil)
        setTimeout(cleanup, isMobileCurtain ? 9800 : 7400);
      };
      window.archetypesDeckReady = () => { ready = true; begin(); };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) cleanup();
      else if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            visited = true;
            // On mobile start only when more of the section is on screen
            if (isMobileCurtain && entries[0].intersectionRatio < 0.28) return;
            begin();
            observer.disconnect();
          }
        }, { threshold: isMobileCurtain ? [0.28, 0.4, 0.55] : 0.12 });
        observer.observe(deckSection);
      } else {
        visited = true;
        begin();
      }
    })();
  </script>

  <script type="module">
    import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.165.0/build/three.module.js';

    const LINKS = {
      ru: { boosty: 'https://boosty.to', personalReading: 'https://boosty.to', buyDeck: 'https://boosty.to' },
      en: { boosty: 'https://boosty.to', personalReading: 'https://boosty.to', buyDeck: 'https://boosty.to' }
    };
    

    
const DIRECTIONS = [
  {
    id: 'south',
    cardId: 'ace-of-wands',
    suit: 'wands',
    axis: { ru: 'Юг · Огонь · Лето', en: 'South · Fire · Summer' },
    title: { ru: 'Туз Жезлов', en: 'Ace of Wands' },
    desc: {
      ru: 'Импульс творческой воли, живая искра замысла и начало движения под взглядом хранителей.',
      en: 'The first spark of creative will and warm intuition rising over the studio table.'
    }
  },
  {
    id: 'east',
    cardId: 'ace-of-cups',
    suit: 'cups',
    axis: { ru: 'Восток · Вода · Весна', en: 'East · Water · Spring' },
    title: { ru: 'Туз Кубков', en: 'Ace of Cups' },
    desc: {
      ru: 'Глубина чувства, тихая ясность памяти и доверие внутреннему отклику.',
      en: 'Stillness gathered at the brim — quiet empathy, memory, and receptive presence.'
    }
  },
  {
    id: 'north',
    cardId: 'ace-of-swords',
    suit: 'swords',
    axis: { ru: 'Север · Воздух · Зима', en: 'North · Air · Winter' },
    title: { ru: 'Туз Мечей', en: 'Ace of Swords' },
    desc: {
      ru: 'Чистота мысли, точное слово и ясный разрез сквозь туман сомнений.',
      en: 'Clarity of thought, a clean boundary, and truth cut free from hesitation.'
    }
  },
  {
    id: 'west',
    cardId: 'ace-of-pentacles',
    suit: 'pentacles',
    axis: { ru: 'Запад · Земля · Осень', en: 'West · Earth · Autumn' },
    title: { ru: 'Туз Пентаклей', en: 'Ace of Pentacles' },
    desc: {
      ru: 'Осязаемая форма, тёплое ремесло и прочный фундамент будущей колоды.',
      en: 'Tangible craft, steady soil, and the grounded seed of lasting form.'
    }
  }
];


    const I18N = window.__I18N;
    const $ = (s) => document.querySelector(s);
    const $$ = (s) => [...document.querySelectorAll(s)];
    const cards = Array.isArray(window.CARDS) ? window.CARDS : [];
    const CARD = { width: 1.05, height: 1.8667, depth: 0.045, ratio: 9 / 16 };
    const DRAW_LIMIT = 3;
    const STORE_KEY = 'red-cat-tarot-draws-v1';
    const LANG_KEY = 'archetypes-ai-language';

    let lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ru';
    let drawnIds = [];
    let completedCount = 0;
    let spreadMode = 0; // 0 = Browse (default), 1/2/3 = Spread
    let spreadPhase = 'idle'; // 'idle' | 'picking' | 'revealing' | 'done' | 'browse'
    let pickedCards = [];
    let drawDay = '';
    let galleryFilter = 'all';
    let fanOrder = [...cards];
    let modalReturnFocus = null;
    let modalOpen = false;
    let modalMode = 'browse';

    let renderer, scene, camera, raycaster, deckGroup, backMaterial, dimBackMaterial, edgeMaterial, blankFrontMaterial, cardGeometry, faceGeometry, cardShape;
    let deckKeyLight = null, deckGoldLight = null, deckSheenUntil = 0, deckSheenTimer = 0;
    let raf = 0, sceneReady = false, sceneCards = [];
    let baseCameraPosition = new THREE.Vector3(0, 8, 18), baseLookAt = new THREE.Vector3(), liveLookAt = new THREE.Vector3();
    let pointerParallax = { x: 0, y: 0, tx: 0, ty: 0 };
    let hovered = null, keyboardIndex = 0, toastTimer = 0, revealTimers = [], modalTimers = [];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // -----------------------------------------------------------------------
    // Gold dust particles on cards (gallery hover, hero ambient, spread open)
    // -----------------------------------------------------------------------
    function ensureParticleLayer(host) {
      if (!host) return null;
      let layer = host.querySelector(':scope > .card-particles');
      if (!layer) {
        layer = document.createElement('div');
        layer.className = 'card-particles';
        layer.setAttribute('aria-hidden', 'true');
        host.appendChild(layer);
      }
      return layer;
    }

    function spawnCardParticles(host, {
      count = 7,
      burst = false,
      spread = 1
    } = {}) {
      if (reduced || !host) return;
      const layer = ensureParticleLayer(host);
      if (!layer) return;
      const rect = host.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) return;

      for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'card-particle' + (Math.random() > 0.65 ? ' is-spark' : '');
        const x = burst
          ? 20 + Math.random() * 60
          : 12 + Math.random() * 76;
        const y = burst
          ? 30 + Math.random() * 50
          : 40 + Math.random() * 50;
        p.style.left = x + '%';
        p.style.top = y + '%';
        p.style.setProperty('--tx', ((Math.random() - 0.5) * 36 * spread).toFixed(1) + 'px');
        p.style.setProperty('--ty', (-28 - Math.random() * 52 * spread).toFixed(1) + 'px');
        p.style.setProperty('--dur', (1.8 + Math.random() * 1.4) + 's');
        p.style.setProperty('--delay', (burst ? Math.random() * 0.25 : Math.random() * 0.5) + 's');
        layer.appendChild(p);
        const lifetime = 3200;
        setTimeout(() => p.remove(), lifetime);
      }
      // Prevent unbounded DOM if user hovers a lot
      const nodes = layer.querySelectorAll('.card-particle');
      if (nodes.length > 40) {
        for (let i = 0; i < nodes.length - 40; i++) nodes[i].remove();
      }
    }

    function bindGalleryParticles(cardBtn) {
      if (reduced || !cardBtn) return;
      const host = cardBtn.querySelector('.gallery-image');
      if (!host || host.dataset.particlesBound) return;
      host.dataset.particlesBound = '1';
      let hoverTimer = 0;
      cardBtn.addEventListener('pointerenter', () => {
        spawnCardParticles(host, { count: 8, burst: true, spread: 1.15 });
        clearInterval(hoverTimer);
        hoverTimer = window.setInterval(() => {
          spawnCardParticles(host, { count: 2, burst: false, spread: 0.85 });
        }, 520);
      });
      cardBtn.addEventListener('pointerleave', () => clearInterval(hoverTimer));
    }

    function bindHeroParticles() {
      if (reduced) return;
      document.querySelectorAll('.hero-card').forEach((card, idx) => {
        if (card.dataset.particlesBound) return;
        card.dataset.particlesBound = '1';
        const tick = () => spawnCardParticles(card, { count: 3, burst: false, spread: 0.9 });
        setTimeout(tick, 600 + idx * 400);
        setInterval(tick, 3200 + idx * 400);
      });
    }

    function clearModalCardFx() {
      const layer = $('#modalCardFxLayer');
      if (layer) layer.innerHTML = '';
    }

    function syncModalCardFx() {
      const layer = $('#modalCardFxLayer');
      if (!layer || !modalOpen) return;
      const boxes = $$('#spreadComposition .slot-3d-box');
      let fxs = [...layer.querySelectorAll('.modal-card-fx')];
      while (fxs.length < boxes.length) {
        const fx = document.createElement('div');
        fx.className = 'modal-card-fx';
        layer.appendChild(fx);
        fxs.push(fx);
      }
      while (fxs.length > boxes.length) {
        fxs.pop().remove();
      }
      fxs = [...layer.querySelectorAll('.modal-card-fx')];
      boxes.forEach((box, i) => {
        const r = box.getBoundingClientRect();
        const fx = fxs[i];
        if (!fx) return;
        fx.style.left = r.left + 'px';
        fx.style.top = r.top + 'px';
        fx.style.width = r.width + 'px';
        fx.style.height = r.height + 'px';
        fx.style.setProperty('--fx-delay', (0.2 + i * 0.18) + 's');
        fx.dataset.slotIdx = String(i);
      });
    }

    function bindModalCardParticles(root) {
      if (reduced || !root) return;
      syncModalCardFx();
      const layer = $('#modalCardFxLayer');
      const fxs = layer ? [...layer.querySelectorAll('.modal-card-fx')] : [];
      // One quiet burst on open — no looping dust, no container shine
      fxs.forEach((fx, i) => {
        setTimeout(() => {
          spawnCardParticles(fx, { count: 5, burst: true, spread: 0.9 });
        }, 320 + i * 160);
      });
    }

    const t = (k) => I18N[lang][k] ?? I18N.en[k] ?? k;
    const val = (obj) => (obj && typeof obj === 'object' ? (obj[lang] ?? obj.en ?? '') : (obj ?? ''));
    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const nameOf = (c) => val(c.name);
    const subtitleOf = (c) => val(c.subtitle) || (c.arcana === 'major' ? `${t('filterMajor')} · ${c.number}` : `${c.suit || ''}`);
    const descOf = (c) => val(c.description);
    const manifestoOf = (c) => val(c.manifesto);
    const meaningOf = (c) => val(c.meaning);
    const questionOf = (c) => val(c.question);
    const voiceOf = (c) => val(c.voice);
    
async function generatePaidReading(cardsList, target) {
  if (!verifiedPaidOrder || !target || !target.isConnected) return;
  if (target.dataset.loading === 'true') return;

  target.dataset.loading = 'true';

  target.innerHTML = `
    <p class="pushup-text">
      ${lang === 'ru'
        ? 'Создаём ваше индивидуальное толкование…'
        : 'Creating your personal interpretation…'}
    </p>
  `;

  const payloadCards = cardsList.map((c) => {
    const base = {
      arcana: c.arcana,
      name: nameOf(c),
      question: questionOf(c)
    };

    if (c.arcana === 'major') {
      return {
        ...base,
        manifesto: manifestoOf(c),
        meaning: meaningOf(c),
        voice: voiceOf(c)
      };
    }

    return {
      ...base,
      description: descOf(c),
      suit: c.suit,
      rank: c.rank,
      element: val(c.element),
      direction: val(c.direction),
      season: val(c.season),
      voice: voiceOf(c),
      isCourt: Boolean(c.isCourt)
    };
  });

  try {
    const response = await fetch(
      `${PAYMENT_WORKER_URL}/generate-reading`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Order-Token': verifiedPaidOrder.accessToken
        },
        body: JSON.stringify({
          orderId: verifiedPaidOrder.orderId,
          userQuestion: verifiedPaidOrder.question || '',
          language: verifiedPaidOrder.language || lang,
          cards: payloadCards
        })
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok || !result.ok || !result.reading) {
      throw new Error('Reading generation failed');
    }

    if (!target.isConnected) return;

    target.innerHTML = `
      <p class="pushup-text">${escapeHtml(result.reading).replace(/\n/g, '<br>')}</p>
    `;

  } catch (error) {
    console.error('Paid reading generation error:', error);

    if (!target.isConnected) return;

    target.innerHTML = `
      <p class="pushup-text">
        ${lang === 'ru'
          ? 'Не удалось создать толкование. Попробуйте повторить запрос.'
          : 'The interpretation could not be generated. Please try again.'}
      </p>
      <button class="reading-toggle" type="button" data-reading-retry>
        <span>${lang === 'ru' ? 'Повторить запрос' : 'Try again'}</span>
      </button>
    `;

    target.querySelector('[data-reading-retry]')?.addEventListener(
      'click',
      () => generatePaidReading(cardsList, target),
      { once: true }
    );

  } finally {
    target.dataset.loading = 'false';
  }
}

    // =========================================================================
    // Media cache — priority preload (critical first, then rest in parallel)
    // =========================================================================
    const decodedImageCache = new Map();
    const sharedTextureCache = new Map();

    function preloadDecodedImage(url, { priority = 'auto' } = {}) {
      if (!url) return Promise.resolve(null);
      if (decodedImageCache.has(url)) return decodedImageCache.get(url);
      const promise = new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        try {
          if (priority === 'high' && 'fetchPriority' in img) img.fetchPriority = 'high';
        } catch {}
        img.onload = () => {
          // Don't block UI on decode for non-critical; resolve as soon as loaded
          resolve(img);
          if (typeof img.decode === 'function') img.decode().catch(() => {});
        };
        img.onerror = () => {
          if (url !== 'images/cards/card-placeholder.svg') {
            preloadDecodedImage('images/cards/card-placeholder.svg').then(resolve);
          } else {
            resolve(null);
          }
        };
        img.src = url;
      });
      decodedImageCache.set(url, promise);
      return promise;
    }

    function getSharedTexture(url) {
      if (!url) return Promise.resolve(null);
      if (sharedTextureCache.has(url)) return sharedTextureCache.get(url);
      const promise = preloadDecodedImage(url).then((img) => {
        if (!img) return null;
        const tx = new THREE.Texture(img);
        tx.colorSpace = THREE.SRGBColorSpace;
        tx.needsUpdate = true;
        return tx;
      });
      sharedTextureCache.set(url, promise);
      return promise;
    }

    function scheduleBackgroundPreload() {
      const back = 'images/card-back.svg';
      const companion = 'images/companions-artwork.jpg';
      const heroUrls = (window.__heroSelection || []).map((c) => c.image).filter(Boolean);
      const dayUrl = getCardOfDay()?.card?.image;
      const prioritySet = new Set([back, ...heroUrls, dayUrl].filter(Boolean));
      const rest = cards.map((c) => c.image).filter((u) => u && !prioritySet.has(u));
      const mobile = window.innerWidth < 760;

      // 1) Critical — start immediately, high priority (back + hero + daily card)
      [...prioritySet].forEach((u) => preloadDecodedImage(u, { priority: 'high' }));

      // 2) First visible gallery slice — immediate on desktop, modest on mobile to preserve bandwidth
      const initialCount = mobile ? 6 : 10;
      rest.slice(0, initialCount).forEach((u) => preloadDecodedImage(u, { priority: 'high' }));

      // 3) Remaining cards — gentle background warm-up without network/decode contention
      const queue = rest.slice(initialCount);
      if (companion) queue.push(companion);
      let idx = 0;
      const BATCH = mobile ? 2 : 6;
      const DELAY = mobile ? 90 : 24;
      const pump = () => {
        const end = Math.min(queue.length, idx + BATCH);
        for (; idx < end; idx++) preloadDecodedImage(queue[idx]);
        if (idx < queue.length) {
          if ('requestIdleCallback' in window) requestIdleCallback(pump, { timeout: 220 });
          else setTimeout(pump, DELAY);
        }
      };
      if (queue.length) {
        if ('requestIdleCallback' in window) requestIdleCallback(pump, { timeout: 180 });
        else setTimeout(pump, DELAY);
      }
    }

    /** Show gallery/direction images as soon as the browser has pixels — no wait on a second Image() */
    function attachDecodedImage(imgEl, url) {
      if (!imgEl || !url) return;
      const mark = () => imgEl.classList.add('is-loaded');
      if (imgEl.complete && imgEl.naturalWidth > 0) {
        mark();
        preloadDecodedImage(url);
        return;
      }
      const onDone = () => mark();
      const onError = () => {
        if (!imgEl.dataset.fallbackApplied) {
          imgEl.dataset.fallbackApplied = '1';
          imgEl.src = 'images/cards/card-placeholder.svg';
        }
        mark();
      };
      imgEl.addEventListener('load', onDone, { once: true });
      imgEl.addEventListener('error', onError, { once: true });
      if (imgEl.getAttribute('src') !== url) imgEl.src = url;
      // Warm shared cache for 3D without delaying paint
      preloadDecodedImage(url);
    }

    // =========================================================================
    // Daily Spread Persistence (3/day; Browse mode spends 0)
    // =========================================================================
    function localDate() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function loadDraws() {
      try {
        const data = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
        if (data.date !== localDate()) {
          drawDay = localDate();
          completedCount = 0;
          drawnIds = [];
          saveDraws();
        } else {
          drawDay = data.date;
          completedCount = Number.isInteger(data.count) ? Math.max(0, Math.min(DRAW_LIMIT, data.count)) : 0;
          drawnIds = Array.isArray(data.drawn) ? data.drawn : [];
        }
      } catch {
        drawDay = localDate();
        completedCount = 0;
        drawnIds = [];
      }
      spreadMode = 0;
    }

    function saveDraws() {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify({ date: drawDay, count: completedCount, drawn: drawnIds }));
      } catch {}
    }

    function expireDailyDraws() {
      if (drawDay === localDate()) return false;
      drawDay = localDate();
      completedCount = 0;
      drawnIds = [];
      saveDraws();
      renderGallery();
      if (sceneReady) layoutFan([...fanOrder], true);
      updateDeckState();
      return true;
    }

    function resetDrawsForPreview() {
      drawDay = localDate();
      completedCount = 0;
      drawnIds = [];
      saveDraws();
      syncModeButtons();
      updateDeckState();
      renderGallery();
      if (sceneReady) {
        sceneCards.forEach((m) => {
          m.userData.drawn = false;
          m.userData.backSurface.material = backMaterial;
        });
        startRender();
      }
      toast(lang === 'ru' ? 'Счётчик раскладов сброшен (0 / 3)' : 'Daily spreads reset (0 / 3)');
    }

    function countDraws() { return completedCount; }
    function refreshMeter() { $('#drawCount').textContent = `${countDraws()} / ${DRAW_LIMIT}`; }

    function toast(message) {
      const el = $('#toast');
      el.textContent = message;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
    }

    function cardUrl(c) {
      const u = new URL(location.href);
      u.searchParams.set('card', c.id);
      return u.href;
    }

async function shareCard(card) {
  const url = cardUrl(card);
  try {
    if (navigator.share) {
      await navigator.share({ title: nameOf(card), url });
      return;
    }
    await navigator.clipboard.writeText(url);
    toast(t('copied'));
  } catch (error) {
    if (error?.name === 'AbortError') return;
    try {
      await navigator.clipboard.writeText(url);
      toast(t('copied'));
    } catch {
      toast(t('shareFailed'));
    }
  }
}

function spreadUrl(cardsList) {
  const u = new URL(location.href);
  u.searchParams.delete('card');
  u.searchParams.set('spread', cardsList.map(c => c.id).join(','));
  return u.href;
}

async function shareSpread() {
  const spreadCards = modalSlots.map(slot => slot.card);

  if (modalMode !== 'spread' || !spreadCards.length) return;

  const url = spreadUrl(spreadCards);
  const title = lang === 'ru'
    ? 'Мой расклад — Код Арканов'
    : 'My Spread — The Arcana Code';

  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return;
    }

    await navigator.clipboard.writeText(url);
    toast(t('copied'));
  } catch (error) {
    if (error?.name === 'AbortError') return;

    try {
      await navigator.clipboard.writeText(url);
      toast(t('copied'));
    } catch {
      toast(t('shareFailed'));
    }
  }
}

    // =========================================================================
    // Modals: Threshold (3/3) & Boosty
    // =========================================================================
    function openThresholdModal() {
      $('#thresholdModal')?.classList.add('open');
      $('#thresholdClose')?.focus();
    }
    function closeThresholdModal() {
      $('#thresholdModal')?.classList.remove('open');
    }
    $('#thresholdClose')?.addEventListener('click', closeThresholdModal);
    $('#thresholdModal')?.addEventListener('click', (e) => { if (e.target.id === 'thresholdModal') closeThresholdModal(); });

    function openBoostyModal() {
  closeThresholdModal();
  const url = (LINKS[lang] || LINKS.ru).boosty || 'https://boosty.to';
  const link = $('#boostyConfirmLink');
  if (link) link.href = url;
  $('#boostyModal')?.classList.add('open');
  $('#boostyClose')?.focus();
}

function closeBoostyModal() {
  $('#boostyModal')?.classList.remove('open');
}

$('#boostyClose')?.addEventListener('click', closeBoostyModal);
$('#boostyCancelBtn')?.addEventListener('click', closeBoostyModal);
$('#boostyModal')?.addEventListener('click', (e) => {
  if (e.target.id === 'boostyModal') closeBoostyModal();
});


// Individual Reading Modal + Lava Checkout
let selectedReadingPlan = null;
let paymentSubmitting = false;

const PAYMENT_WORKER_URL =
  'https://odd-art-6e77arcana-payment.taksik32.workers.dev';

function updateReadingPrices() {
  const prices = lang === 'en'
    ? { 1: '$5', 2: '$9', 3: '$14' }
    : { 1: '190 ₽', 2: '390 ₽', 3: '590 ₽' };

  $$('[data-reading-price]').forEach((el) => {
    el.textContent = prices[el.dataset.readingPrice];
  });
}

function updateReadingPaymentNote(message) {
  const note = $('.reading-payment-note');
  if (note && message) note.textContent = message;
}

function updateReadingContinueState() {
  const button = $('#readingContinue');
  const question = $('#readingQuestion');
  const email = $('#readingEmail');

  if (!button || !question || !email) return;

  const validQuestion =
    question.value.trim().length > 0 &&
    question.value.trim().length <= 1200;

  const validEmail =
    email.value.trim().length > 0 &&
    email.checkValidity();

  button.disabled =
    paymentSubmitting ||
    !selectedReadingPlan ||
    !validQuestion ||
    !validEmail;
}

function openReadingModal() {
  closeThresholdModal();

  if (modalOpen) closeSpreadModal();

  selectedReadingPlan = null;
  paymentSubmitting = false;

  $('#readingQuestion').value = '';

  $$('[data-reading-plan]').forEach((button) => {
    button.setAttribute('aria-pressed', 'false');
  });

  updateReadingPrices();

  updateReadingPaymentNote(
    lang === 'en'
      ? 'After continuing, you will be redirected to the secure Lava checkout.'
      : 'После нажатия вы перейдёте на защищённую страницу оплаты Lava.'
  );

  updateReadingContinueState();

  $('#readingModal')?.classList.add('open');
  $('#readingClose')?.focus();
}

function closeReadingModal() {
  if (paymentSubmitting) return;
  $('#readingModal')?.classList.remove('open');
}

$('#readingClose')?.addEventListener('click', closeReadingModal);

$('#readingModal')?.addEventListener('click', (e) => {
  if (e.target.id === 'readingModal') closeReadingModal();
});

$$('[data-reading-plan]').forEach((button) => {
  button.addEventListener('click', () => {
    if (paymentSubmitting) return;

    selectedReadingPlan = Number(button.dataset.readingPlan);

    $$('[data-reading-plan]').forEach((item) => {
      item.setAttribute(
        'aria-pressed',
        String(item === button)
      );
    });

    updateReadingContinueState();
  });
});

$('#readingQuestion')?.addEventListener(
  'input',
  updateReadingContinueState
);

$('#readingEmail')?.addEventListener(
  'input',
  updateReadingContinueState
);

$('#readingContinue')?.addEventListener('click', async () => {
  const button = $('#readingContinue');
  const question = $('#readingQuestion');
  const email = $('#readingEmail');

  if (
    !button ||
    paymentSubmitting ||
    !selectedReadingPlan
  ) {
    return;
  }

  if (!question.value.trim()) {
    question.focus();
    return;
  }

  if (!email.checkValidity() || !email.value.trim()) {
    email.reportValidity();
    email.focus();
    return;
  }

  const orderData = {
    question: question.value.trim(),
    email: email.value.trim(),
    cardCount: selectedReadingPlan,
    language: lang
  };

  paymentSubmitting = true;
  updateReadingContinueState();

  updateReadingPaymentNote(
    lang === 'en'
      ? 'Preparing your secure payment page…'
      : 'Готовим защищённую страницу оплаты…'
  );

  button.setAttribute('aria-busy', 'true');

  try {
    const response = await fetch(
      `${PAYMENT_WORKER_URL}/create-invoice`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      }
    );

    const result = await response.json().catch(() => ({}));

    if (
  !response.ok ||
  !result.ok ||
  !result.paymentUrl ||
  !result.orderId ||
  !result.accessToken
) {
  throw new Error('Payment invoice creation failed');
}

// Сохраняем ключ заказа до перехода на Lava.
// Сам ключ не попадает в адресную строку.
sessionStorage.setItem(
  `arcana_order_${result.orderId}`,
  result.accessToken
);

window.location.assign(result.paymentUrl);

  } catch (error) {
    console.error('Payment checkout error:', error);

    paymentSubmitting = false;
    button.removeAttribute('aria-busy');

    updateReadingPaymentNote(
      lang === 'en'
        ? 'We could not prepare the payment page. Please check your connection and try again.'
        : 'Не удалось подготовить страницу оплаты. Проверьте соединение и попробуйте ещё раз.'
    );

    updateReadingContinueState();
  }
});

// Confirm Lava payment after returning to the site.
// The verified order will be connected to the paid card-draw mode
// in the next step.
let verifiedPaidOrder = null;
let paidPreviewMode = false;

async function verifyReturnedPayment() {
  const params = new URLSearchParams(window.location.search);
  const payment = params.get('payment');
  const orderId = params.get('orderId');

  if (!payment) return;

  if (payment === 'failed' || payment === 'cancelled') {
    toast(
      payment === 'failed'
        ? (lang === 'en' ? 'Payment was not completed.' : 'Оплата не была завершена.')
        : (lang === 'en' ? 'Payment was cancelled.' : 'Оплата отменена.')
    );
    return;
  }

  if (payment !== 'success' || !orderId) return;

  const accessToken = sessionStorage.getItem(
    `arcana_order_${orderId}`
  );

  if (!accessToken) {
    toast(
      lang === 'en'
        ? 'Order access data was not found. Please contact support.'
        : 'Не найдены данные доступа к заказу. Обратитесь в поддержку.'
    );
    return;
  }

  try {
    toast(
      lang === 'en'
        ? 'Checking your payment…'
        : 'Проверяем оплату…'
    );

    const response = await fetch(
      `${PAYMENT_WORKER_URL}/payment-status?orderId=${encodeURIComponent(orderId)}`,
      {
        method: 'GET',
        headers: {
          'X-Order-Token': accessToken
        }
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.orderId !== orderId) {
  throw new Error('Payment status check failed');
  }

    if (result.paymentStatus !== 'completed') {
      toast(
        lang === 'en'
          ? 'Payment is not confirmed yet. Please try again shortly.'
          : 'Оплата пока не подтверждена. Попробуйте проверить ещё раз немного позже.'
      );
      return;
    }

    verifiedPaidOrder = {
      orderId,
      accessToken,
      cardCount: Number(result.cardCount),
      language: result.language || lang,
      question: result.question || ''
    };

    // Remove payment parameters only after successful confirmation.
    params.delete('payment');
    params.delete('orderId');

    const cleanUrl =
      window.location.pathname +
      (params.toString() ? `?${params.toString()}` : '') +
      window.location.hash;

    window.history.replaceState({}, '', cleanUrl);

    toast(
      lang === 'en'
        ? 'Payment confirmed. Your order is ready.'
        : 'Оплата подтверждена. Заказ готов.'
    );

  } catch (error) {
    console.error('Payment verification error:', error);

    toast(
      lang === 'en'
        ? 'Could not verify payment. Please reload the page and try again.'
        : 'Не удалось проверить оплату. Обновите страницу и попробуйте ещё раз.'
    );
  }
}

verifyReturnedPayment();

document.addEventListener('click', (e) => {
  const readingTrigger = e.target.closest('[data-reading-open]');

  if (readingTrigger) {
    e.preventDefault();
    openReadingModal();
    return;
  }

  const boostyTrigger = e.target.closest('[data-boosty-open]');

  if (boostyTrigger) {
    e.preventDefault();
    openBoostyModal();
  }
});

  

    // =========================================================================
    // Unified 3D Scissor-Rendered Spread & Gallery Modal + Push-Up Windows
    // =========================================================================
    let modalRenderer, modalScene, modalCamera, modalAssets;
    let modalSlots = []; // { card, group, boxEl, pushupEl, targetY, targetX, flipped, isBack, drag }
    let modalRaf = 0;
    let modalLayoutAnimatingUntil = 0;

    function getModalAssets() {
      if (modalAssets) return modalAssets;
      const shape = roundedCardShape();
      const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: CARD.depth, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.012, bevelThickness: 0.012 });
      bodyGeo.center();
      const faceGeo = new THREE.ShapeGeometry(shape, 8);
      normalizeCardFaceUV(faceGeo);
      const edgeMat = new THREE.MeshStandardMaterial({ color: 0x282725, roughness: 0.88 });
      const blankMat = new THREE.MeshStandardMaterial({ color: 0xf8f5ef, roughness: 0.82 });
      const backMat = new THREE.MeshStandardMaterial({ color: 0xefe8da, roughness: 0.48, metalness: 0.05 });
      const planeGeo = new THREE.PlaneGeometry(8, 8);
      const shadowMat = new THREE.ShadowMaterial({ opacity: 0.16 });
      modalAssets = { bodyGeo, faceGeo, edgeMat, blankMat, backMat, planeGeo, shadowMat };
      getSharedTexture('images/card-back.svg').then((tx) => {
        if (tx && modalAssets) {
          backMat.map = tx;
          backMat.color.setHex(0xffffff);
          backMat.needsUpdate = true;
          scheduleModalRender();
          scheduleCardDayLocalRender?.();
        }
      });
      return modalAssets;
    }

    function ensureModalRenderer() {
      const canvas = $('#modal3DCanvas');
      if (!canvas) return null;
      if (!modalRenderer) {
        try {
          modalRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
          modalRenderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
          modalRenderer.shadowMap.enabled = true;
          modalRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
          modalRenderer.outputColorSpace = THREE.SRGBColorSpace;
          modalRenderer.setScissorTest(true);
          modalScene = new THREE.Scene();
          modalCamera = new THREE.PerspectiveCamera(28, CARD.ratio, 0.1, 100);
          modalCamera.position.set(0, 0, 5.2);
          modalScene.add(new THREE.HemisphereLight(0xfff7e9, 0x776b5a, 1.45));
          const key = new THREE.DirectionalLight(0xfff3de, 2.1);
          key.position.set(-2.5, 4, 6);
          key.castShadow = true;
          key.shadow.mapSize.set(1024, 1024);
          key.shadow.camera.left = -22;
          key.shadow.camera.right = 22;
          key.shadow.camera.top = 10;
          key.shadow.camera.bottom = -10;
          key.shadow.radius = 3;
          key.shadow.camera.updateProjectionMatrix();
          modalScene.add(key);
          const fill = new THREE.DirectionalLight(0xdac6a2, 0.9);
          fill.position.set(3, -1, 4);
          modalScene.add(fill);
        } catch (err) {
          console.warn('Modal WebGL unavailable, falling back to CSS cards', err);
          modalRenderer = null;
          return null;
        }
      }
      return modalRenderer;
    }

    function createModalCardMesh(card, slotIndex) {
      const a = getModalAssets();
      const root = new THREE.Group();
      root.position.set(slotIndex * 10, 0, 0);

      const shadowPlane = new THREE.Mesh(a.planeGeo, a.shadowMat);
      shadowPlane.position.set(0, 0, -0.45);
      shadowPlane.receiveShadow = true;
      root.add(shadowPlane);

      const cardGroup = new THREE.Group();
      const body = new THREE.Mesh(a.bodyGeo, a.edgeMat);
      const frontBase = new THREE.Mesh(a.faceGeo, a.edgeMat);
      const backBase = new THREE.Mesh(a.faceGeo, a.edgeMat);
      const front = new THREE.Mesh(a.faceGeo, a.blankMat);
      const back = new THREE.Mesh(a.faceGeo, a.backMat);
      frontBase.position.z = CARD.depth / 2 + 0.012;
      backBase.position.z = -CARD.depth / 2 - 0.012;
      backBase.rotation.y = Math.PI;
      front.position.z = CARD.depth / 2 + 0.014;
      back.position.z = -CARD.depth / 2 - 0.014;
      back.rotation.y = Math.PI;
      [body, frontBase, backBase, front, back].forEach((m) => {
        m.castShadow = true;
        cardGroup.add(m);
      });
      root.add(cardGroup);
      modalScene.add(root);

      // Start either face-up with gentle entrance angle, or face-down before sequential spread flip
      cardGroup.rotation.y = Math.PI;
      getSharedTexture(card.image).then((tx) => {
        if (!tx || !cardGroup.parent) return;
        front.material = new THREE.MeshBasicMaterial({ map: tx, side: THREE.FrontSide });
        scheduleModalRender();
      });

      return { root, cardGroup };
    }

    function scheduleModalRender() {
      if (!modalOpen || !modalRenderer || modalRaf) return;
      const loop = () => {
        modalRaf = 0;
        if (!modalOpen || !modalRenderer) return;
        const container = $('#spreadModalCard');
        const canvas = $('#modal3DCanvas');
        if (!container || !canvas) return;

        const w = window.innerWidth;
        const h = window.innerHeight;
        if (canvas.width !== Math.round(w * modalRenderer.getPixelRatio()) || canvas.height !== Math.round(h * modalRenderer.getPixelRatio())) {
          modalRenderer.setSize(w, h, false);
        }

        const cRect = canvas.getBoundingClientRect();
        const cardBounds = container.getBoundingClientRect();
        let moving = performance.now() < modalLayoutAnimatingUntil;

        // Clear entire canvas once
        modalRenderer.setScissorTest(false);
        modalRenderer.clear();
        modalRenderer.setScissorTest(true);

        modalSlots.forEach((slot, idx) => {
          const d = slot;
          const diffY = d.targetRotY - d.mesh.cardGroup.rotation.y;
          const diffX = d.targetRotX - d.mesh.cardGroup.rotation.x;
          if (reduced) {
            d.mesh.cardGroup.rotation.y = d.targetRotY;
            d.mesh.cardGroup.rotation.x = d.targetRotX;
            d.mesh.cardGroup.position.z = 0;
          } else {
            d.mesh.cardGroup.rotation.y += diffY * 0.14;
            d.mesh.cardGroup.rotation.x += diffX * 0.14;
            // Subtle pop-out depth along Z matching tabletop flip lift
            d.mesh.cardGroup.position.z = Math.abs(Math.sin(diffY * 0.5)) * 0.55;
            if (Math.abs(diffY) > 0.002 || Math.abs(diffX) > 0.002) moving = true;
          }

          const sRect = d.boxEl.getBoundingClientRect();
          const sw = Math.max(1, sRect.width);
          const sh = Math.max(1, sRect.height);
          const left = sRect.left - cRect.left;
          const bottom = cRect.bottom - sRect.bottom;

          const clipLeft = Math.max(left, cardBounds.left - cRect.left);
          const clipRight = Math.min(left + sw, cardBounds.right - cRect.left);
          const clipBottom = Math.max(bottom, cRect.bottom - cardBounds.bottom);
          const clipTop = Math.min(bottom + sh, cRect.bottom - cardBounds.top);
          if (clipRight <= clipLeft || clipTop <= clipBottom) return;

          modalCamera.position.set(idx * 10, 0, 5.1);
          modalCamera.lookAt(idx * 10, 0, 0);
          modalCamera.aspect = sw / sh;
          modalCamera.updateProjectionMatrix();

          modalRenderer.setViewport(left, bottom, sw, sh);
          modalRenderer.setScissor(clipLeft, clipBottom, clipRight - clipLeft, clipTop - clipBottom);
          modalRenderer.render(modalScene, modalCamera);
        });

        syncModalCardFx();
        if (moving) modalRaf = requestAnimationFrame(loop);
      };
      modalRaf = requestAnimationFrame(loop);
    }

    function flipModalSlot(slot) {
      slot.isBack = !slot.isBack;
      const baseTurn = Math.round(slot.targetRotY / (Math.PI * 2)) * Math.PI * 2;
      slot.targetRotY = slot.isBack ? baseTurn + Math.PI : baseTurn;
      scheduleModalRender();
    }


    // Long interpretation: clamp tall panels, expand on demand (no modal scroll fight)
    const READING_CLAMP_PX = 320;

    function bindReadingExpand(root) {
      if (!root) return;
      // Desktop: full text always. Mobile/tablet-narrow: clamp + expand.
      const isMobile = window.matchMedia('(max-width: 760px)').matches;
      if (!isMobile) {
        root.querySelectorAll('.reading-body').forEach((body) => {
          body.classList.remove('is-clamped');
        });
        root.querySelectorAll('.reading-expand').forEach((btn) => btn.remove());
        return;
      }

      const bodies = root.querySelectorAll('.reading-body');
      bodies.forEach((body) => {
        if (body.dataset.expandBound) return;
        body.dataset.expandBound = '1';

        requestAnimationFrame(() => {
          const needsClamp = body.scrollHeight > READING_CLAMP_PX + 24;
          if (!needsClamp) return;

          body.classList.add('is-clamped');
          let btn = body.nextElementSibling;
          if (!btn || !btn.classList.contains('reading-expand')) {
            btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'reading-expand is-visible';
            body.after(btn);
          }
          const labelMore = () => (lang === 'ru' ? 'Показать полностью' : 'Show full text');
          const labelLess = () => (lang === 'ru' ? 'Свернуть' : 'Show less');
          btn.textContent = labelMore();
          btn.classList.add('is-visible');

          btn.addEventListener('click', () => {
            const expanded = !body.classList.contains('is-clamped');
            if (expanded) {
              body.classList.add('is-clamped');
              btn.textContent = labelMore();
              body.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            } else {
              body.classList.remove('is-clamped');
              btn.textContent = labelLess();
            }
          });
        });
      });
    }

    function openSpreadModal(cardsList, { mode = 'browse', origin = null, autoFlip = false } = {}) {
      if (!cardsList || !cardsList.length) return;
      modalTimers.forEach((id) => clearTimeout(id));
      modalTimers = [];
      modalReturnFocus = origin || document.activeElement;
      modalMode = mode;
      modalOpen = true;

      if (modalScene) {
        modalSlots.forEach((s) => modalScene.remove(s.mesh.root));
      }
      modalSlots = [];

      const count = cardsList.length;
      const isReadingLayout = mode === 'paid-reading' || mode === 'spread';
      const isPaid = mode === 'paid-reading';
      const heading = $('#spreadModalHeading');
      if (heading) {
        heading.textContent = mode === 'spread'
          ? t('modalHeadingSpread').replace('{count}', count)
          : mode === 'paid-reading'
            ? (lang === 'ru' ? 'Индивидуальное прочтение' : 'Personal reading')
            : t('modalHeadingBrowse');
      }

      const comp = $('#spreadComposition');
      // Composition uses paid-reading layout for both free and paid spreads
      comp.dataset.count = String(count);
      comp.dataset.mode = isReadingLayout ? 'paid-reading' : mode;
      comp.classList.remove('is-paid-spread-open');

      const modalCard = $('#spreadModalCard');
      // Modal chrome: free keeps "spread" (actions visible); paid uses paid-reading (head hidden)
      modalCard.dataset.mode = mode === 'browse' ? 'browse' : (isPaid ? 'paid-reading' : 'spread');
      modalCard.dataset.count = String(count);
      const spreadActions = $('#spreadModalActions');
      if (spreadActions) spreadActions.hidden = mode !== 'spread';
      const multiReading = isReadingLayout && count > 1;

      function freeCardBodyHtml(c) {
        const parts = [];
        parts.push(`<div class="pushup-meta">${escapeHtml(subtitleOf(c))}</div>`);
        parts.push(`<h3 class="pushup-title">${escapeHtml(nameOf(c))}</h3>`);
        const body = [];
        if (voiceOf(c)) {
          body.push(`<div class="pushup-question"><div class="pushup-question-label">${escapeHtml(t('cardVoiceLabel'))}</div><p>${escapeHtml(voiceOf(c))}</p></div>`);
        }
        if (manifestoOf(c)) {
          body.push(`<div class="pushup-question"><div class="pushup-question-label">${escapeHtml(t('cardManifestoLabel'))}</div><p>${escapeHtml(manifestoOf(c))}</p></div>`);
        }
        if (meaningOf(c)) {
          body.push(`<div class="pushup-question"><div class="pushup-question-label">${escapeHtml(t('cardMeaningLabel'))}</div><p>${escapeHtml(meaningOf(c))}</p></div>`);
        }
        if (questionOf(c)) {
          body.push(`<div class="pushup-question"><div class="pushup-question-label">${escapeHtml(t('cardQuestionLabel'))}</div><p>${escapeHtml(questionOf(c))}</p></div>`);
        }
        if (!manifestoOf(c) && !meaningOf(c) && descOf(c)) {
          body.push(`<p class="pushup-text">${escapeHtml(descOf(c))}</p>`);
        }
        if (body.length) {
          parts.push(`<div class="reading-body">${body.join('')}</div>`);
        }
        return parts.join('');
      }

      function paidOneCardBodyHtml() {
  const q = verifiedPaidOrder?.question
    ? `<p class="paid-user-question">${escapeHtml(verifiedPaidOrder.question)}</p>`
    : '';

  const placeholder = lang === 'ru'
    ? 'Подготавливаем индивидуальное толкование…'
    : 'Preparing your personal interpretation…';

  return `
    <div class="pushup-meta">${lang === 'ru' ? 'ИНДИВИДУАЛЬНОЕ ТОЛКОВАНИЕ' : 'PERSONAL INTERPRETATION'}</div>
    <h3 class="pushup-title">${lang === 'ru' ? 'Смысл вашей карты' : 'The meaning of your card'}</h3>
    ${q}
    <div class="reading-body" data-generated-reading>
      <p class="pushup-text">${placeholder}</p>
    </div>
  `;
}
            function multiReadingResultHtml() {
        if (isPaid) {
          const q = verifiedPaidOrder?.question
            ? `<p class="paid-user-question">${escapeHtml(verifiedPaidOrder.question)}</p>`
            : '';

          const placeholder = lang === 'ru'
            ? 'Подготавливаем индивидуальное толкование расклада…'
            : 'Preparing your personal spread interpretation…';

          return `
            ${q}
            <div class="paid-spread-result" data-paid-spread-result>
              <div class="reading-body" data-generated-reading>
                <p class="pushup-text">${placeholder}</p>
              </div>
            </div>
          `;
        }

        // Free multi: stack each card's reading in the shared glass panel
        return cardsList.map((c, i) => `
          <div class="paid-spread-entry" style="padding:0 0 ${i < cardsList.length - 1 ? '16px' : '0'};border-bottom:${i < cardsList.length - 1 ? '1px solid rgba(168,137,83,.18)' : '0'};margin:0;width:100%;">
            ${freeCardBodyHtml(c)}
          </div>
        `).join('');
      }

      comp.innerHTML = `
  ${multiReading ? '<div class="paid-spread-cards">' : ''}
  ${cardsList.map((c, i) => `
        <div class="spread-slot" data-slot="${i}">
          <div class="slot-3d-box" tabindex="0" role="img" aria-label="${escapeHtml(t('cardAlt').replace('{name}', nameOf(c)))}" data-slot-idx="${i}">
            <img class="slot-3d-fallback" src="${escapeHtml(c.image)}" alt="${escapeHtml(nameOf(c))}">
          </div>
          ${isReadingLayout && count === 1 ? `
            <button class="reading-toggle" type="button" data-reading-toggle aria-expanded="false">
              <span>${lang === 'ru' ? 'Открыть толкование' : 'Open interpretation'}</span>
              <span class="reading-toggle-arrow" aria-hidden="true">↓</span>
            </button>
          ` : ''}
          <article class="pushup-card" data-pushup-idx="${i}">
            ${isReadingLayout && count === 1
              ? (isPaid ? paidOneCardBodyHtml() : freeCardBodyHtml(c))
              : `
              <div class="pushup-meta">${escapeHtml(subtitleOf(c))}</div>
              <h3 class="pushup-title">${escapeHtml(nameOf(c))}</h3>
              ${voiceOf(c) ? `
                <div class="pushup-question">
                  <div class="pushup-question-label">${escapeHtml(t('cardVoiceLabel'))}</div>
                  <p>${escapeHtml(voiceOf(c))}</p>
                </div>
              ` : ''}
              ${manifestoOf(c) || meaningOf(c) ? `
                ${manifestoOf(c) ? `
                  <div class="pushup-question">
                    <div class="pushup-question-label">${escapeHtml(t('cardManifestoLabel'))}</div>
                    <p>${escapeHtml(manifestoOf(c))}</p>
                  </div>
                ` : ''}
                ${meaningOf(c) ? `
                  <div class="pushup-question">
                    <div class="pushup-question-label">${escapeHtml(t('cardMeaningLabel'))}</div>
                    <p>${escapeHtml(meaningOf(c))}</p>
                  </div>
                ` : ''}
                ${questionOf(c) ? `
                  <div class="pushup-question">
                    <div class="pushup-question-label">${escapeHtml(t('cardQuestionLabel'))}</div>
                    <p>${escapeHtml(questionOf(c))}</p>
                  </div>
                ` : ''}
              ` : `
                <p class="pushup-text">${escapeHtml(descOf(c))}</p>
                ${questionOf(c) ? `
                  <div class="pushup-question">
                    <div class="pushup-question-label">${escapeHtml(t('cardQuestionLabel'))}</div>
                    <p>${escapeHtml(questionOf(c))}</p>
                  </div>
                ` : ''}
              `}
            `}
          </article>
        </div>
        `).join('')}
  ${multiReading ? `
    </div>
    <div class="paid-spread-reading">
      <button class="reading-toggle paid-spread-toggle" type="button" data-paid-spread-toggle aria-expanded="false">
        <span>${lang === 'ru' ? 'Открыть толкование' : 'Open interpretation'}</span>
        <span class="reading-toggle-arrow" aria-hidden="true">↓</span>
      </button>

      <article class="paid-spread-panel" data-paid-spread-panel hidden>
        ${multiReadingResultHtml()}
      </article>
    </div>
  ` : ''}
`;


const readingToggle = comp.querySelector('[data-reading-toggle]');

if (readingToggle) {
  const readingPanel = comp.querySelector('[data-pushup-idx="0"]');

  readingToggle.addEventListener('click', () => {
    const isOpen = readingToggle.getAttribute('aria-expanded') !== 'true';

    readingToggle.setAttribute('aria-expanded', String(isOpen));
    readingToggle.closest('.spread-slot')?.classList.toggle('is-reading-open', isOpen);

    if (readingPanel) {
      if (isOpen) {
        readingPanel.appendChild(readingToggle);
      } else {
        readingPanel.before(readingToggle);
      }
    }

    readingPanel?.classList.toggle('is-revealed', isOpen);

    if (readingPanel) {
      readingPanel.style.maxHeight = '';
    }

    modalLayoutAnimatingUntil = performance.now() + 900;
    scheduleModalRender();
    if (isOpen && readingPanel) bindReadingExpand(readingPanel);

    readingToggle.querySelector('span').textContent = isOpen
      ? (lang === 'ru' ? 'Свернуть толкование' : 'Close interpretation')
      : (lang === 'ru' ? 'Открыть толкование' : 'Open interpretation');

    readingToggle.querySelector('.reading-toggle-arrow').textContent = isOpen ? '↑' : '↓';
  });
}

/* Shared interpretation for 2- and 3-card paid readings */
const paidSpreadToggle = comp.querySelector('[data-paid-spread-toggle]');

if (paidSpreadToggle) {
  const paidSpreadPanel = comp.querySelector('[data-paid-spread-panel]');
  const originalParent = paidSpreadToggle.parentElement;

  paidSpreadToggle.addEventListener('click', () => {
    const isOpen = paidSpreadToggle.getAttribute('aria-expanded') !== 'true';

    paidSpreadToggle.setAttribute('aria-expanded', String(isOpen));
    comp.classList.toggle('is-paid-spread-open', isOpen);

    if (isOpen) {
      paidSpreadPanel.hidden = false;
      paidSpreadPanel.appendChild(paidSpreadToggle);
    } else {
      originalParent.insertBefore(paidSpreadToggle, paidSpreadPanel);
      paidSpreadPanel.hidden = true;
    }

    paidSpreadToggle.querySelector('span').textContent = isOpen
      ? (lang === 'ru' ? 'Свернуть толкование' : 'Close interpretation')
      : (lang === 'ru' ? 'Открыть толкование' : 'Open interpretation');

    paidSpreadToggle.querySelector('.reading-toggle-arrow').textContent = isOpen ? '↑' : '↓';

    modalLayoutAnimatingUntil = performance.now() + 900;
    scheduleModalRender();
    if (isOpen && paidSpreadPanel) bindReadingExpand(paidSpreadPanel);
  });
}
      const hasWebGL = Boolean(ensureModalRenderer());
      cardsList.forEach((c, i) => {
        const boxEl = comp.querySelector(`[data-slot-idx="${i}"]`);
        const pushupEl = comp.querySelector(`[data-pushup-idx="${i}"]`);
        if (!hasWebGL) boxEl.classList.add('no-webgl');

        const mesh = hasWebGL ? createModalCardMesh(c, i) : { root: new THREE.Group(), cardGroup: new THREE.Group() };
        // Start face-down if autoFlip spread, or smooth front-reveal in browse
        const slot = {
          card: c,
          mesh,
          boxEl,
          pushupEl,
          isBack: autoFlip,
          targetRotY: autoFlip ? Math.PI : Math.PI,
          targetRotX: 0
        };
        modalSlots.push(slot);

        // Pointer drag to inspect in 3D + click to flip to back
        const dState = { active: false, moved: false, sx: 0, sy: 0, x: 0, y: 0 };
        boxEl.addEventListener('pointerdown', (e) => {
          dState.active = true;
          dState.moved = false;
          dState.sx = e.clientX;
          dState.sy = e.clientY;
          dState.x = e.clientX;
          dState.y = e.clientY;
          boxEl.setPointerCapture(e.pointerId);
        });
        boxEl.addEventListener('pointermove', (e) => {
          if (!dState.active) return;
          if (Math.hypot(e.clientX - dState.sx, e.clientY - dState.sy) > 5) {
            dState.moved = true;
            boxEl.classList.add('dragging');
          }
          if (!dState.moved) return;
          slot.targetRotY += (e.clientX - dState.x) * 0.013;
          slot.targetRotX = THREE.MathUtils.clamp(slot.targetRotX + (e.clientY - dState.y) * 0.009, -0.55, 0.55);
          slot.isBack = Math.cos(slot.targetRotY) < 0;
          dState.x = e.clientX;
          dState.y = e.clientY;
          scheduleModalRender();
        });
        const finishDrag = (e) => {
          if (!dState.active) return;
          const wasClick = !dState.moved && e.type === 'pointerup';
          dState.active = false;
          boxEl.classList.remove('dragging');
          if (wasClick) flipModalSlot(slot);
        };
        boxEl.addEventListener('pointerup', finishDrag);
        boxEl.addEventListener('pointercancel', finishDrag);
        boxEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flipModalSlot(slot);
          }
        });

        // Reveal animation: sequential 200ms flip & synchronized Push-Up card emergence
        const flipDelay = reduced ? 0 : (autoFlip ? 180 + i * 200 : 120 + i * 160);
        modalTimers.push(setTimeout(() => {
          slot.isBack = false;
          slot.targetRotY = 0;
          scheduleModalRender();
          if (!isReadingLayout) {
           pushupEl.classList.add('is-revealed');
           }
        }, flipDelay));
      });

      const syncPushupMetrics = () => {
        modalSlots.forEach((s) => {
          const r = s.boxEl.getBoundingClientRect();
          if (r.width > 0) s.pushupEl.style.setProperty('--slot-card-w', `${Math.round(r.width)}px`);
        });
      };

      comp.querySelectorAll('[data-modal-share]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const card = cardsList[Number(btn.dataset.modalShare)];
          if (card) shareCard(card);
        });
      });

      const overlay = $('#spreadModal');
      overlay.classList.add('open');
            if (isPaid && verifiedPaidOrder) {
        const readingTarget = comp.querySelector('[data-generated-reading]');
        if (readingTarget) {
          generatePaidReading(cardsList, readingTarget);
        }
      }
      requestAnimationFrame(() => {
        syncPushupMetrics();
        scheduleModalRender();
        bindReadingExpand(comp);
        bindModalCardParticles(comp);
      });
      $('#spreadModalClose')?.focus();
    }

    function closeSpreadModal() {
      
      if (!modalOpen) return;
      modalTimers.forEach((id) => clearTimeout(id));
      modalTimers = [];
      modalOpen = false;
      if (modalRaf) {
        cancelAnimationFrame(modalRaf);
        modalRaf = 0;
      }
      $('#spreadModal')?.classList.remove('open');
      clearModalCardFx();
      if (modalScene) {
        modalSlots.forEach((s) => modalScene.remove(s.mesh.root));
      }
      modalSlots = [];
      resetCurrentSpread({ keepMode: false });
      modalReturnFocus?.focus?.();
      modalReturnFocus = null;
    }
function openDeckOrderModal() {
  $('#deckOrderModal')?.classList.add('open');
  $('#deckOrderClose')?.focus();
}

function closeDeckOrderModal() {
  $('#deckOrderModal')?.classList.remove('open');
}

$('#spreadOrderDeckBtn')?.addEventListener('click', openDeckOrderModal);
$('#spreadCloseBtn')?.addEventListener('click', closeSpreadModal);
$('#spreadShareBtn')?.addEventListener('click', shareSpread);

$('#deckOrderClose')?.addEventListener('click', closeDeckOrderModal);
$('#deckOrderCancel')?.addEventListener('click', closeDeckOrderModal);

$('#deckOrderModal')?.addEventListener('click', (e) => {
  if (e.target.id === 'deckOrderModal') closeDeckOrderModal();
});
    $('#spreadModalClose')?.addEventListener('click', closeSpreadModal);
    $('#spreadModalCard')?.addEventListener('scroll', scheduleModalRender, { passive: true });
    $('#spreadComposition')?.addEventListener('scroll', scheduleModalRender, { passive: true });
    $('#spreadModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'spreadModal') closeSpreadModal();
    });

    // =========================================================================
    // Language & Rendering Sections (Gallery, Directions, About)
    // =========================================================================
    function setLanguage(next) {
      lang = next;
      localStorage.setItem(LANG_KEY, lang);
      document.documentElement.lang = lang;
      document.title = t('documentTitle');
      document.querySelector('meta[name="description"]').content = t('documentDescription');
      $('nav[aria-label]')?.setAttribute('aria-label', lang === 'ru' ? 'Основная навигация' : 'Main navigation');
      $('.lang')?.setAttribute('aria-label', lang === 'ru' ? 'Язык' : 'Language');
      $('#canvasScroll')?.setAttribute('aria-label', t('tableA11y'));
      $('.deck-modes')?.setAttribute('aria-label', t('modeA11y'));
      $('#shuffleBtn')?.setAttribute('aria-label', t('shuffleA11y'));

      const heroAlts = heroSelection.length
        ? heroSelection.map((c) => t('cardAlt').replace('{name}', nameOf(c)))
        : [];
      $$('.hero-card img').forEach((img, i) => { if (heroAlts[i]) img.alt = heroAlts[i]; });

      $$('[data-lang]').forEach((b) => {
        const on = b.dataset.lang === lang;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      $$('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
      });
      const deckBoostyOption = $('#deckOrderBoostyOption');
if (deckBoostyOption) {
  deckBoostyOption.hidden = lang !== 'en';
}
      $$('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
      $('#searchInput')?.setAttribute('aria-label', t('searchLabel'));

      refreshMeter();
      renderGallery();
      renderDirections();
      setupAboutShowcase();
      setupSocialProof();
      setupCardOfDay();
      setupFeedback();
      syncModeButtons();
      updateDeckState();
    }

    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLanguage(b.dataset.lang)));

    function renderGallery() {
      const query = ($('#searchInput')?.value || '').trim().toLocaleLowerCase(lang);
      const filtered = cards.filter((c) => {
        if (galleryFilter === 'major' && c.arcana !== 'major') return false;
        if (galleryFilter === 'court' && !c.isCourt) return false;
        if (['wands', 'cups', 'swords', 'pentacles'].includes(galleryFilter) && c.suit !== galleryFilter) return false;
        if (!query) return true;
        const hay = [nameOf(c), subtitleOf(c), c.number, ...(c.keywords?.[lang] || []), c.suit || '', c.rank || ''].join(' ').toLocaleLowerCase(lang);
        return hay.includes(query);
      });

      $('#galleryCount').textContent = t('galleryCount').replace('{shown}', filtered.length).replace('{total}', cards.length);
      const grid = $('#galleryGrid');
      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state">${t('noResults')}</div>`;
        return;
      }

      grid.innerHTML = filtered.map((c, i) => `
        <button class="gallery-card" type="button" data-card-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(t('cardAlt').replace('{name}', nameOf(c)))}">
          <div class="gallery-image">
            <span class="gallery-edge-right" aria-hidden="true"></span>
            <span class="gallery-edge-bottom" aria-hidden="true"></span>
            <div class="gallery-face">
              <img src="${escapeHtml(c.image)}" alt="${escapeHtml(t('cardAlt').replace('{name}', nameOf(c)))}" loading="${i < 10 ? 'eager' : 'lazy'}" decoding="async"${i < 6 ? ' fetchpriority="high"' : ''}>
              ${drawnIds.includes(c.id) ? `<span class="drawn-tag">${t('drawnTag')}</span>` : ''}
            </div>
          </div>
          <h3>${escapeHtml(nameOf(c))}</h3>
          <div class="gallery-meta">
            <div class="model-line">${escapeHtml(subtitleOf(c))}</div>
            <div class="model-line">${voiceOf(c) ? escapeHtml(voiceOf(c)) : '&nbsp;'}</div>
          </div>
        </button>
      `).join('');

      grid.querySelectorAll('.gallery-card').forEach((btn) => {
        const img = btn.querySelector('img');
        const card = cards.find((x) => x.id === btn.dataset.cardId);
        if (img && card) attachDecodedImage(img, card.image);
        btn.addEventListener('click', () => {
          if (!card || reduced) {
            if (card) openSpreadModal([card], { mode: 'browse', origin: btn, autoFlip: true });
            return;
          }
          btn.classList.add('is-picking');
          setTimeout(() => {
            btn.classList.remove('is-picking');
            openSpreadModal([card], { mode: 'browse', origin: btn, autoFlip: true });
          }, 160);
        });
        btn.addEventListener('pointermove', (ev) => {
          if (reduced) return;
          const rect = btn.getBoundingClientRect();
          const px = ((ev.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          const py = ((ev.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
          const box = btn.querySelector('.gallery-image');
          if (box) {
            box.style.setProperty('--rx', `${(-py * 8).toFixed(2)}deg`);
            box.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`);
          }
        });
        btn.addEventListener('pointerleave', () => {
          const box = btn.querySelector('.gallery-image');
          if (box) {
            box.style.removeProperty('--rx');
            box.style.removeProperty('--ry');
          }
        });
        bindGalleryParticles(btn);
      });
    }

    function setGalleryFilter(filterKey) {
      galleryFilter = filterKey || 'all';
      $$('#suitPills .suit-pill').forEach((p) => p.classList.toggle('active', p.dataset.filter === galleryFilter));
      renderGallery();
    }

    $$('#suitPills .suit-pill').forEach((pill) => pill.addEventListener('click', () => setGalleryFilter(pill.dataset.filter)));
    $('#searchInput')?.addEventListener('input', renderGallery);
    $('#clearFilters')?.addEventListener('click', () => {
      if ($('#searchInput')) $('#searchInput').value = '';
      setGalleryFilter('all');
    });

    function renderDirections() {
      const grid = $('#directionsGrid');
      if (!grid) return;
      const alreadyRevealed = grid.dataset.revealed === 'true';
      grid.innerHTML = DIRECTIONS.map((dir, idx) => {
        const card = cards.find((c) => c.id === dir.cardId) || cards[0];
        const img = card?.image || 'images/cards/card-placeholder.svg';
        const isPlaceholder = /card-placeholder\.svg$/i.test(img);
        return `
          <article class="direction-card reveal-on-scroll${alreadyRevealed ? ' is-visible' : ''}" style="transition-delay:${idx * 75}ms" data-dir-card="${escapeHtml(dir.cardId)}" data-dir-suit="${escapeHtml(dir.suit)}">
            <div class="direction-thumb">
              <img src="${escapeHtml(img)}" alt="${escapeHtml(val(dir.title))}" loading="lazy">
              ${isPlaceholder ? `<div class="direction-seal"><span>${escapeHtml(val(dir.axis))}</span><strong>${escapeHtml(val(dir.title))}</strong></div>` : ''}
            </div>
            <div class="direction-body">
              <span class="direction-axis">${escapeHtml(val(dir.axis))}</span>
              <h3 class="direction-title">${escapeHtml(val(dir.title))}</h3>
              <p class="direction-desc">${escapeHtml(val(dir.desc))}</p>
              <div class="direction-actions">
                <button class="button secondary" type="button" data-dir-open="${escapeHtml(dir.cardId)}">${escapeHtml(t('dirOpenCard'))}</button>
                <button class="direction-suit-link" type="button" data-dir-filter="${escapeHtml(dir.suit)}">${escapeHtml(t('dirOpenSuit'))}</button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('.direction-card').forEach((cardEl) => {
        cardEl.addEventListener('click', (e) => {
          const suitBtn = e.target.closest('[data-dir-filter]');
          if (suitBtn) {
            e.stopPropagation();
            setGalleryFilter(suitBtn.dataset.dirFilter);
            $('#gallery')?.scrollIntoView({ behavior: 'smooth' });
            return;
          }
          const cid = cardEl.dataset.dirCard;
          const card = cards.find((x) => x.id === cid);
          if (card) openSpreadModal([card], { mode: 'browse', origin: cardEl, autoFlip: true });
        });
      });
    }


    const SOCIAL_PROOF = {
      ru: [
        { text: 'Сначала просто крутила колоду в 3D — уже это как медитация. Потом вытянула Иерофанта и наконец поняла, о чём был спор на работе.', name: 'Марина', place: 'Москва' },
        { text: 'Карта дня совпала с тем, что не решалась сказать вслух. Редко когда таро «попадает» без натяжки.', name: 'Даша', place: 'СПб' },
        { text: 'Заказывала разбор на переезд. Текст без эзотерической каши — как умный разговор, только глубже.', name: 'Елена', place: 'Тбилиси' },
        { text: 'Мейн-кун и такса на арканах — отдельная любовь. Хочу печатную колоду на стол, не только экран.', name: 'Юля', place: 'Казань' },
        { text: 'Бесплатный расклад на одну карту стал утренним ритуалом вместо ленты новостей. Коротко и по делу.', name: 'Игорь', place: 'Новосибирск' },
        { text: 'Не ждала, что ИИ-архетипы будут такими тёплыми. «Код Арканов» скорее про человека, чем про нейросеть.', name: 'Кира', place: 'Ереван' }
      ],
      en: [
        { text: 'I spun the 3D deck for ages before drawing a card. The Hierophant named a work conflict I had been dodging.', name: 'Marina', place: 'Amsterdam' },
        { text: 'Card of the Day said out loud what I would not. Rare when a deck hits without forcing it.', name: 'Dana', place: 'Lisbon' },
        { text: 'Booked a reading before a move. No mystical mush — more like a sharp, kind conversation.', name: 'Elena', place: 'Tbilisi' },
        { text: 'The maine coon and the dachshund on the arcana — pure love. I want the print deck on my table.', name: 'Jules', place: 'London' },
        { text: 'The free one-card draw replaced my morning scroll. Short, clear, enough.', name: 'Ian', place: 'Toronto' },
        { text: 'I did not expect AI archetypes to feel this warm. The Arcana Code is about people more than models.', name: 'Kira', place: 'Berlin' }
      ]
    };


    // =========================================================================
    // Card of the Day — deterministic by calendar date + optional overrides
    // =========================================================================
    // Special dates: 'YYYY-MM-DD' → { id: 'card-id', note: { ru: '...', en: '...' } }
    // Leave empty for fully automatic rotation from the full deck.
    const CARD_OF_DAY_OVERRIDES = {
      // Example for New Year — uncomment and edit:
      // '2026-01-01': {
      //   id: '00-the-fool',
      //   note: {
      //     ru: 'Новый путь. Сегодня можно шагнуть без старой карты маршрута.',
      //     en: 'A new path. Today you can step forward without the old map.'
      //   }
      // }
    };

    function calendarDateKey(d = new Date()) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
}

    function hashDateToIndex(dateKey, modulo) {
      let h = 2166136261;
      for (let i = 0; i < dateKey.length; i++) {
        h ^= dateKey.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return Math.abs(h) % Math.max(1, modulo);
    }

    function getCardOfDay() {
      if (!cards.length) return null;
      const key = calendarDateKey();
      const override = CARD_OF_DAY_OVERRIDES[key];
      if (override?.id) {
        const found = cards.find((c) => c.id === override.id);
        if (found) return { card: found, note: override.note || null, key };
      }
      const idx = hashDateToIndex(key, cards.length);
      return { card: cards[idx], note: null, key };
    }

    
function setupCardOfDay() {
  const data = getCardOfDay();
  if (!data?.card) return;

  const { card, note, key } = data;

  const img = $('#cardDayImg');
  const nameEl = $('#cardDayName');
  const subEl = $('#cardDaySub');
  const dateEl = $('#cardDayDate');
  const noteEl = $('#cardDayNote');
  const slot = $('#cardDaySlot');
  const toggle = $('#cardDayToggle');
  const reading = $('#cardDayReading');
  const cardEl = $('#cardDayCard');
  const canvas = $('#cardDayCanvas');

  if (img) {
    img.src = card.image;
    img.alt = nameOf(card);
    attachDecodedImage(img, card.image);
  }

  if (nameEl) nameEl.textContent = nameOf(card);
  if (subEl) subEl.textContent = subtitleOf(card);

  if (dateEl) {
    try {
      dateEl.textContent = new Date(`${key}T12:00:00Z`).toLocaleDateString(
        lang === 'en' ? 'en-GB' : 'ru-RU',
        {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          timeZone: 'UTC'
        }
      );
    } catch {
      dateEl.textContent = key;
    }
  }

  if (noteEl) {
    const noteText = val(note);
    noteEl.textContent = noteText || '';
    noteEl.hidden = !noteText;
  }

  // Авторское толкование остаётся резервным вариантом,
  // если генерация AI временно недоступна.
  const requestKey = `${key}:${lang}:${card.id}`;

  if (reading && reading.dataset.dailyAiReady !== requestKey) {
    const parts = [];

    parts.push(
      `<div class="pushup-meta">${escapeHtml(subtitleOf(card))}</div>`
    );

    parts.push(
      `<h3 class="pushup-title">${escapeHtml(nameOf(card))}</h3>`
    );

    if (voiceOf(card)) {
      parts.push(`
        <div class="pushup-question">
          <div class="pushup-question-label">${escapeHtml(t('cardVoiceLabel'))}</div>
          <p>${escapeHtml(voiceOf(card))}</p>
        </div>
      `);
    }

    if (manifestoOf(card)) {
      parts.push(`
        <div class="pushup-question">
          <div class="pushup-question-label">${escapeHtml(t('cardManifestoLabel'))}</div>
          <p>${escapeHtml(manifestoOf(card))}</p>
        </div>
      `);
    }

    if (meaningOf(card)) {
      parts.push(`
        <div class="pushup-question">
          <div class="pushup-question-label">${escapeHtml(t('cardMeaningLabel'))}</div>
          <p>${escapeHtml(meaningOf(card))}</p>
        </div>
      `);
    }

    if (questionOf(card)) {
      parts.push(`
        <div class="pushup-question">
          <div class="pushup-question-label">${escapeHtml(t('cardQuestionLabel'))}</div>
          <p>${escapeHtml(questionOf(card))}</p>
        </div>
      `);
    }

    if (!manifestoOf(card) && !meaningOf(card) && descOf(card)) {
      parts.push(`<p class="pushup-text">${escapeHtml(descOf(card))}</p>`);
    }

    reading.innerHTML = parts.join('');

    // Не отправляем повторный запрос при повторном вызове функции.
    if (reading.dataset.dailyRequestKey !== requestKey) {
      reading.dataset.dailyRequestKey = requestKey;

      const dailyCardPayload = {
        id: card.id,
        arcana: card.arcana,
        name: nameOf(card),
        question: questionOf(card)
      };

      if (card.arcana === 'major') {
        dailyCardPayload.manifesto = manifestoOf(card);
        dailyCardPayload.meaning = meaningOf(card);
      } else {
        dailyCardPayload.description = descOf(card);
        dailyCardPayload.suit = card.suit;
        dailyCardPayload.rank = card.rank;
        dailyCardPayload.isCourt = Boolean(card.isCourt);
        dailyCardPayload.element = val(card.element);
        dailyCardPayload.direction = val(card.direction);
        dailyCardPayload.season = val(card.season);
      }

      if (voiceOf(card)) {
        dailyCardPayload.voice = voiceOf(card);
      }

      // Генерация общего толкования для выбранной карты дня.
      void (async () => {
        try {
          const response = await fetch(
            `${PAYMENT_WORKER_URL}/generate-daily-reading`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                language: lang,
                card: dailyCardPayload
              })
            }
          );

          const result = await response.json().catch(() => ({}));

          if (
            !response.ok ||
            !result.ok ||
            typeof result.reading !== 'string' ||
            !result.reading.trim()
          ) {
            throw new Error(
              result.error || 'Daily reading generation failed'
            );
          }

          // Защита от устаревшего ответа при смене языка или даты.
          if (reading.dataset.dailyRequestKey !== requestKey) return;

          const toggleInside = toggle?.parentElement === reading;

          if (toggleInside) {
            toggle.remove();
          }

          const generatedText = document.createElement('div');
          generatedText.className = 'pushup-text card-day-ai-text';
          generatedText.textContent = result.reading.trim();

          reading.replaceChildren(generatedText);

          if (toggleInside && toggle) {
            reading.appendChild(toggle);
          }

          reading.dataset.dailyAiReady = requestKey;

        } catch (error) {
          console.warn(
            'Card of the Day AI interpretation unavailable:',
            error
          );

          // При ошибке остаётся авторский текст карты.
        }
      })();
    }
  }

  const setOpen = (open) => {
    slot?.classList.toggle('is-open', open);

    if (reading) {
      if (open) {
        reading.removeAttribute('hidden');
      } else {
        reading.setAttribute('hidden', '');
      }
    }

    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));

      const label = toggle.querySelector(
        'span:not(.card-day-toggle-arrow)'
      );

      if (label) {
        label.textContent = open
          ? (lang === 'ru' ? 'Свернуть толкование' : 'Close interpretation')
          : (lang === 'ru' ? 'Открыть толкование' : 'Open interpretation');
      }

      const arrow = toggle.querySelector('.card-day-toggle-arrow');

      if (arrow) {
        arrow.textContent = open ? '↑' : '↓';
      }

      if (open && reading) {
        reading.appendChild(toggle);
      } else if (
        !open &&
        reading &&
        toggle.parentElement === reading
      ) {
        reading.before(toggle);
      }
    }
  };

  if (toggle && !toggle.dataset.bound) {
    toggle.dataset.bound = '1';

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
  }

  // Сохраняем существующую 3D-анимацию карты.
  initCardDayLocal3D(card, cardEl, canvas);

  if (toggle) {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(open);
  }
}


    let cardDayLocal = null; // { renderer, scene, camera, cardGroup, raf, targetX, targetY }

    function initCardDayLocal3D(card, cardEl, canvas) {
      if (!cardEl || !canvas || reduced) return;
      if (typeof THREE === 'undefined') {
        window.setTimeout(() => initCardDayLocal3D(card, cardEl, canvas), 150);
        return;
      }
      // Dispose previous
      if (cardDayLocal?.raf) cancelAnimationFrame(cardDayLocal.raf);
      if (cardDayLocal?.renderer) {
        try { cardDayLocal.renderer.dispose(); } catch {}
      }
      cardDayLocal = null;

      let renderer, scene, camera, cardGroup, root;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(28, 9/16, 0.1, 50);
        camera.position.set(0, 0, 5.1);
        camera.lookAt(0, 0, 0);
        scene.add(new THREE.HemisphereLight(0xfff7e9, 0x776b5a, 1.45));
        const key = new THREE.DirectionalLight(0xfff3de, 2.1);
        key.position.set(-2.5, 4, 6);
        key.castShadow = true;
        key.shadow.mapSize.set(1024, 1024);
        key.shadow.radius = 3;
        key.shadow.camera.left = -3;
        key.shadow.camera.right = 3;
        key.shadow.camera.top = 4;
        key.shadow.camera.bottom = -4;
        key.shadow.camera.updateProjectionMatrix();
        scene.add(key);
        const fill = new THREE.DirectionalLight(0xdac6a2, 0.9);
        fill.position.set(3, -1, 4);
        scene.add(fill);

        // Reuse modal mesh factory if available (same geometry/materials)
        if (typeof createModalCardMesh === 'function' && typeof ensureModalRenderer === 'function') {
          // ensure assets without relying on modal canvas visibility
          try { getModalAssets(); } catch {}
        }
        const a = (typeof getModalAssets === 'function') ? getModalAssets() : null;
        if (!a) {
          // Fallback simple plane
          const geo = new THREE.PlaneGeometry(CARD.width || 1.05, CARD.height || 1.8667);
          const mat = new THREE.MeshStandardMaterial({ color: 0xf8f5ef, roughness: 0.5 });
          cardGroup = new THREE.Mesh(geo, mat);
          scene.add(cardGroup);
          getSharedTexture(card.image).then((tx) => {
            if (tx) {
              cardGroup.material = new THREE.MeshBasicMaterial({ map: tx });
              scheduleCardDayLocalRender();
            }
          });
        } else {
          root = new THREE.Group();
          const shadowPlane = new THREE.Mesh(a.planeGeo, a.shadowMat);
          shadowPlane.position.set(0, 0, -0.45);
          root.add(shadowPlane);
          cardGroup = new THREE.Group();
          const body = new THREE.Mesh(a.bodyGeo, a.edgeMat);
          const frontBase = new THREE.Mesh(a.faceGeo, a.edgeMat);
          const backBase = new THREE.Mesh(a.faceGeo, a.edgeMat);
          const front = new THREE.Mesh(a.faceGeo, a.blankMat);
          const back = new THREE.Mesh(a.faceGeo, a.backMat);
          frontBase.position.z = CARD.depth / 2 + 0.012;
          backBase.position.z = -CARD.depth / 2 - 0.012;
          backBase.rotation.y = Math.PI;
          front.position.z = CARD.depth / 2 + 0.014;
          back.position.z = -CARD.depth / 2 - 0.014;
          back.rotation.y = Math.PI;
          [body, frontBase, backBase, front, back].forEach((m) => {
            m.castShadow = true;
            m.receiveShadow = true;
            cardGroup.add(m);
          });
          shadowPlane.receiveShadow = true;
          root.add(cardGroup);
          scene.add(root);
          cardGroup.rotation.y = 0; // face up
          getSharedTexture(card.image).then((tx) => {
            if (!tx || !cardGroup.parent) return;
            front.material = new THREE.MeshBasicMaterial({ map: tx, side: THREE.FrontSide });
            scheduleCardDayLocalRender();
          });
        }
      } catch (err) {
        console.warn('Card of day 3D unavailable', err);
        return;
      }

      cardDayLocal = {
        renderer, scene, camera, cardGroup, root,
        targetRotY: 0, targetRotX: 0,
        isBack: false, raf: 0, dragging: false,
        lastX: 0, lastY: 0
      };

      const resize = () => {
        const w = Math.max(1, cardEl.clientWidth);
        const h = Math.max(1, cardEl.clientHeight);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        scheduleCardDayLocalRender();
      };
      resize();
      if (!cardEl.dataset.ro) {
        cardEl.dataset.ro = '1';
        if (window.ResizeObserver) {
          new ResizeObserver(resize).observe(cardEl);
        }
      }

      // Drag + clean click/tap to flip — same feel as modal
      if (!canvas.dataset.dragBound) {
        canvas.dataset.dragBound = '1';
        let startX = 0;
        let startY = 0;
        let dragMoved = false;
        canvas.addEventListener('pointerdown', (ev) => {
          if (!cardDayLocal) return;
          cardDayLocal.dragging = true;
          dragMoved = false;
          startX = ev.clientX;
          startY = ev.clientY;
          cardDayLocal.lastX = ev.clientX;
          cardDayLocal.lastY = ev.clientY;
          try { canvas.setPointerCapture(ev.pointerId); } catch {}
          scheduleCardDayLocalRender();
        });
        window.addEventListener('pointermove', (ev) => {
          if (!cardDayLocal?.dragging) return;
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 5) dragMoved = true;
          const dx = ev.clientX - cardDayLocal.lastX;
          const dy = ev.clientY - cardDayLocal.lastY;
          cardDayLocal.lastX = ev.clientX;
          cardDayLocal.lastY = ev.clientY;
          cardDayLocal.targetRotY += dx * 0.012;
          cardDayLocal.targetRotX = Math.max(-0.85, Math.min(0.85, cardDayLocal.targetRotX + dy * 0.01));
          scheduleCardDayLocalRender();
        });
        const endDrag = (ev) => {
          if (!cardDayLocal?.dragging) return;
          const wasClick = !dragMoved && ev.type === 'pointerup';
          cardDayLocal.dragging = false;
          cardDayLocal.targetRotX *= 0.35;
          try { canvas.releasePointerCapture(ev.pointerId); } catch {}
          if (wasClick) {
            cardDayLocal.isBack = !cardDayLocal.isBack;
            const base = Math.round(cardDayLocal.targetRotY / (Math.PI * 2)) * Math.PI * 2;
            cardDayLocal.targetRotY = cardDayLocal.isBack ? base + Math.PI : base;
          }
          scheduleCardDayLocalRender();
        };
        window.addEventListener('pointerup', endDrag);
        window.addEventListener('pointercancel', endDrag);
      }

      cardEl.classList.add('is-webgl');
      scheduleCardDayLocalRender();

      // Render when in view
      if (!window.__cardDayLocalObs) {
        window.__cardDayLocalObs = new IntersectionObserver((entries) => {
          if (entries[0]?.isIntersecting) scheduleCardDayLocalRender();
        }, { threshold: 0.05 });
      }
      window.__cardDayLocalObs.disconnect();
      window.__cardDayLocalObs.observe(cardEl);
    }

    function scheduleCardDayLocalRender() {
      if (!cardDayLocal || cardDayLocal.raf) return;
      const loop = () => {
        cardDayLocal.raf = 0;
        const L = cardDayLocal;
        if (!L?.renderer || !L.cardGroup) return;
        const g = L.cardGroup;
        const diffY = L.targetRotY - g.rotation.y;
        const diffX = L.targetRotX - g.rotation.x;
        if (reduced) {
          g.rotation.y = L.targetRotY;
          g.rotation.x = L.targetRotX;
        } else {
          g.rotation.y += diffY * 0.14;
          g.rotation.x += diffX * 0.14;
          g.position.z = Math.abs(Math.sin(diffY * 0.5)) * 0.45;
        }
        L.renderer.render(L.scene, L.camera);
        if (Math.abs(diffY) > 0.002 || Math.abs(diffX) > 0.002 || L.dragging) {
          L.raf = requestAnimationFrame(loop);
        }
      };
      cardDayLocal.raf = requestAnimationFrame(loop);
    }



    
    // =========================================================================
    // FEEDBACK — Cloudflare Worker + D1
    // =========================================================================

    let approvedFeedback = { ru: [], en: [] };
    let socialProofRequestId = 0;

    function openFeedbackModal() {
      const modal = $('#feedbackModal');
      if (!modal) return;

      $('#feedbackThanks')?.setAttribute('hidden', '');
      $('#feedbackForm')?.removeAttribute('hidden');

      modal.classList.add('open');
      modal.style.display = 'flex';
    }

    function closeFeedbackModal() {
      const modal = $('#feedbackModal');
      if (!modal) return;

      $('#feedbackForm')?.reset();
      $('#feedbackForm')?.removeAttribute('hidden');
      $('#feedbackThanks')?.setAttribute('hidden', '');

      modal.classList.remove('open');
      modal.style.display = '';
    }

    function setupFeedback() {
      if (window.__feedbackBound) return;
      window.__feedbackBound = true;

      document.addEventListener('click', (e) => {
        const btn = e.target.closest(
          '[data-feedback-open], #feedbackFab, #spreadFeedbackBtn, [data-i18n="feedbackFab"]'
        );

        if (!btn) return;
        if (btn.closest('#feedbackForm') || btn.closest('#feedbackModal .feedback-form-card')) return;

        e.preventDefault();
        openFeedbackModal();
      }, true);

      $('#feedbackFab')?.addEventListener('click', openFeedbackModal);
      $('#spreadFeedbackBtn')?.addEventListener('click', openFeedbackModal);

      $('#feedbackClose')?.addEventListener('click', closeFeedbackModal);
      $('#feedbackCancel')?.addEventListener('click', closeFeedbackModal);

      $('#feedbackModal')?.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeFeedbackModal();
      });

      const form = $('#feedbackForm');
      if (!form) return;

      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const text = ($('#feedbackText')?.value || '').trim();
        const authorName = ($('#feedbackName')?.value || '').trim();
        const place = ($('#feedbackPlace')?.value || '').trim();
        const language = lang === 'en' ? 'en' : 'ru';

        if (text.length < 5 || text.length > 280) {
          alert(language === 'en'
            ? 'Please enter between 5 and 280 characters.'
            : 'Отзыв должен содержать от 5 до 280 символов.');
          return;
        }

        const submitButton = form.querySelector('[type="submit"]');
        if (submitButton?.disabled) return;

        if (submitButton) submitButton.disabled = true;

        try {
          const response = await fetch(`${PAYMENT_WORKER_URL}/feedback`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              text,
              authorName,
              place,
              language,
              website: ''
            })
          });

          const result = await response.json().catch(() => ({}));

          if (!response.ok || !result.ok) {
            throw new Error(result.error || 'Feedback submission failed');
          }

          form.reset();
          form.setAttribute('hidden', '');

          const thanks = $('#feedbackThanks');
          if (thanks) {
            thanks.textContent = language === 'en'
            ? 'Thank you! Your review has been sent.'
            : 'Спасибо! Ваш отзыв отправлен.';
            thanks.removeAttribute('hidden');
          }

        } catch (error) {
          console.error('Feedback submission error:', error);

          alert(language === 'en'
            ? 'Could not send your review. Please try again.'
            : 'Не удалось отправить отзыв. Попробуйте ещё раз.');

        } finally {
          if (submitButton) submitButton.disabled = false;
        }
      });
    }

    function setupSocialProof() {
      const marquee = $('#socialProofMarquee');
      if (!marquee) return;

      const currentLanguage = lang === 'en' ? 'en' : 'ru';
      const requestId = ++socialProofRequestId;

      const render = () => {
        const base = SOCIAL_PROOF[currentLanguage] || SOCIAL_PROOF.ru || [];
        const approved = approvedFeedback[currentLanguage] || [];
        const entries = [...approved, ...base];

        marquee.classList.remove('is-scrolling');
        marquee.style.animationDuration = '';

        if (!entries.length) {
          marquee.innerHTML = '';
          return;
        }

        const itemHtml = (entry) => `
          <blockquote class="social-proof-item">
            <p class="social-proof-text">${escapeHtml(entry.text)}</p>
            <footer class="social-proof-meta">
              <span class="social-proof-name">${escapeHtml(entry.name || '')}</span>
              <span class="social-proof-place">${entry.place ? '· ' + escapeHtml(entry.place) : ''}</span>
            </footer>
          </blockquote>`;

        const shouldScroll =
          entries.length > 2 &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches;

        const list = shouldScroll ? entries.concat(entries) : entries;

        marquee.innerHTML = list.map(itemHtml).join('');

        if (shouldScroll) {
          const seconds = Math.max(20, entries.length * 5);
          marquee.style.animationDuration = seconds + 's';
          marquee.classList.add('is-scrolling');
        }
      };

      window.__refreshSocialProof = render;
      render();

      fetch(`${PAYMENT_WORKER_URL}/feedback?language=${currentLanguage}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        },
        cache: 'no-store'
      })
        .then(async (response) => {
          if (!response.ok) {
            throw new Error(`Feedback request failed: ${response.status}`);
          }

          return response.json();
        })
        .then((result) => {
          if (requestId !== socialProofRequestId) return;
          if (!result.ok || !Array.isArray(result.feedback)) return;

          approvedFeedback[currentLanguage] = result.feedback.map((entry) => ({
            text: entry.text || '',
            name: entry.author_name || entry.authorName ||
              (currentLanguage === 'en' ? 'Guest' : 'Гость'),
            place: entry.place || ''
          })).filter((entry) => entry.text);

          render();
        })
        .catch((error) => {
          console.warn('Could not load approved feedback:', error);
        });
    }


    function setupAboutShowcase() {
      const stage = $('#aboutVideoStage');
      const cardsHost = $('#aboutMotionCards');
      const toggleBtn = $('#aboutVideoToggle');
      const videoEl = $('#aboutVideo');
      const bgImg = stage?.querySelector('.about-video-bg');

      if (cardsHost && cards.length) {
        const shownIds = [null, null, null];

        const pickOne = (avoid) => {
          const avoidSet = new Set(avoid.filter(Boolean));
          const pool = cards.filter((c) => !avoidSet.has(c.id));
          const src = pool.length ? pool : cards;
          return src[Math.floor(Math.random() * src.length)];
        };

        const mountInitial = () => {
          const chosen = [];
          for (let i = 0; i < 3; i++) {
            const c = pickOne(chosen.map((x) => x.id));
            chosen.push(c);
            shownIds[i] = c.id;
          }
          cardsHost.innerHTML = chosen.map((c) =>
            `<div class="about-motion-card"><img src="${escapeHtml(c.image)}" alt="${escapeHtml(nameOf(c))}" loading="lazy" decoding="async"></div>`
          ).join('');
        };

        const swapSlot = (slotIndex) => {
          const nodes = cardsHost.querySelectorAll('.about-motion-card');
          const el = nodes[slotIndex];
          if (!el) return;
          const next = pickOne(shownIds);
          shownIds[slotIndex] = next.id;
          const img = el.querySelector('img');
          el.classList.add('is-fading');
          window.setTimeout(() => {
            if (img) {
              img.src = next.image;
              img.alt = nameOf(next);
            }
            // force reflow then fade in
            void el.offsetWidth;
            el.classList.remove('is-fading');
          }, 420);
        };

        mountInitial();

        if (!stage.dataset.rotateBound) {
          stage.dataset.rotateBound = '1';
          // Sequence feels like a continuous cut: right → left → mid → left → right → mid …
          const sequence = [2, 0, 1, 0, 2, 1];
          let seqIdx = 0;
          let rotateTimer = 0;
          const TICK_MS = 2400;
          const tick = () => {
            if (reduced) return;
            if (!stage.classList.contains('is-playing')) return;
            if (stage.classList.contains('has-video')) return;
            if (stage.dataset.ioBound && !stage.classList.contains('is-in-view')) return;
            const slot = sequence[seqIdx % sequence.length];
            seqIdx += 1;
            swapSlot(slot);
          };
          const startRotate = () => {
            clearInterval(rotateTimer);
            rotateTimer = window.setInterval(tick, TICK_MS);
          };
          const stopRotate = () => clearInterval(rotateTimer);
          startRotate();
          $('#aboutVideoToggle')?.addEventListener('click', () => {
            if (stage.classList.contains('is-playing')) startRotate();
            else stopRotate();
          });
        }
      }

      if (bgImg) {
        bgImg.alt = lang === 'en'
          ? 'The Arcana Code — deck companions'
          : 'Код Арканов — хранители колоды';
      }

      // Empty <video> without src covers the fallback in some browsers (esp. after lang switch).
      const hasSrc = Boolean(videoEl && (videoEl.getAttribute('src') || videoEl.querySelector('source')));
      if (videoEl && !hasSrc) {
        videoEl.removeAttribute('src');
        videoEl.removeAttribute('poster');
        videoEl.style.display = 'none';
        stage?.classList.remove('has-video');
      } else if (videoEl && hasSrc) {
        const markReady = () => stage?.classList.add('has-video');
        if (videoEl.readyState >= 2) markReady();
        else videoEl.addEventListener('loadeddata', markReady, { once: true });
        videoEl.addEventListener('error', () => {
          stage?.classList.remove('has-video');
          videoEl.style.display = 'none';
        }, { once: true });
      }

      if (toggleBtn && !toggleBtn.dataset.bound) {
        toggleBtn.dataset.bound = '1';
        toggleBtn.addEventListener('click', () => {
          const playing = stage.classList.toggle('is-playing');
          stage.classList.toggle('is-paused', !playing);
          toggleBtn.textContent = playing ? t('videoPause') : t('videoPlay');
          if (videoEl && stage.classList.contains('has-video')) {
            if (playing) videoEl.play().catch(() => {});
            else videoEl.pause();
          }
        });
      }

      // Pause float animations when off-screen (saves mobile GPU/battery)
      if (stage && !stage.dataset.ioBound && 'IntersectionObserver' in window) {
        stage.dataset.ioBound = '1';
        stage.classList.add('is-in-view');
        const io = new IntersectionObserver((entries) => {
          const vis = entries[0]?.isIntersecting;
          stage.classList.toggle('is-in-view', Boolean(vis));
          if (!vis && videoEl && stage.classList.contains('has-video') && !videoEl.paused) {
            videoEl.pause();
          }
        }, { rootMargin: '80px', threshold: 0.08 });
        io.observe(stage);
      } else if (stage) {
        stage.classList.add('is-in-view');
      }
    }

    function setupScrollReveals() {
      const els = $$('.reveal-on-scroll:not(.is-visible)');
      if (!els.length) return;
      if (reduced || !('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('is-visible'));
        const dg = $('#directionsGrid');
        if (dg) dg.dataset.revealed = 'true';
        return;
      }
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.closest('#directionsGrid')) $('#directionsGrid').dataset.revealed = 'true';
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      els.forEach((el) => io.observe(el));
    }

    // =========================================================================
    // 3D Tabletop (#deck) — Preserved Card Flip Physics & Spread Selection
    // =========================================================================
    function syncModeButtons() {
      const busy = (spreadPhase === 'picking' && pickedCards.length > 0) || spreadPhase === 'revealing';
      [[0, 'Browse'], [1, 'One'], [2, 'Two'], [3, 'Three']].forEach(([n, suffix]) => {
        const b = $(`#mode${suffix}`);
        if (!b) return;
        b.classList.toggle('active', spreadMode === n);
        b.setAttribute('aria-pressed', String(spreadMode === n));
        b.disabled = busy;
      });
      const sb = $('#shuffleBtn');
      if (sb && sceneReady) sb.disabled = busy;
    }

    function updateDeckState() {
      refreshMeter();
      $('#deckCount').textContent = t('deckFullCount').replace('{count}', cards.length);
      if (spreadMode === 0) {
        $('#deckStatus').textContent = t('fanHint');
      } else if (spreadPhase === 'revealing') {
        $('#deckStatus').textContent = t('spreadRevealing');
      } else if (spreadPhase === 'done') {
        $('#deckStatus').textContent = t('spreadComplete');
      } else {
        $('#deckStatus').textContent = t('spreadProgress').replace('{n}', pickedCards.length + 1).replace('{total}', spreadMode);
      }
    }

    let activeBrowseCard = null, browseBackSide = false;
    function resetCurrentSpread({ keepMode = false } = {}) {
      revealTimers.forEach((id) => clearTimeout(id));
      revealTimers = [];
      pickedCards = [];
      activeBrowseCard = null;
      browseBackSide = false;
      if (!keepMode) spreadMode = 0;
      spreadPhase = spreadMode > 0 ? 'picking' : 'idle';
      sceneCards.forEach((m) => {
        m.userData.picked = false;
        m.userData.revealed = false;
        m.userData.backSurface.material = m.userData.drawn ? dimBackMaterial : backMaterial;
      });
      syncModeButtons();
      updateDeckState();
      startRender();
    }

    function setSpreadMode(mode) {
  if (![0, 1, 2, 3].includes(mode)) return;

  // Paid preview: allow testing all three paid spread sizes.
  if (paidPreviewMode) {
    if (![1, 2, 3].includes(mode)) return;
    if ((spreadPhase === 'picking' && pickedCards.length > 0) || spreadPhase === 'revealing') return;

    spreadMode = mode;
    resetCurrentSpread({ keepMode: true });
    return;
  }

  // Paid order: only the purchased card count is allowed.
  if (verifiedPaidOrder) {
    if (mode !== verifiedPaidOrder.cardCount) return;
    if ((spreadPhase === 'picking' && pickedCards.length > 0) || spreadPhase === 'revealing') return;

    spreadMode = mode;
    resetCurrentSpread({ keepMode: true });
    return;
  }

  if ((spreadPhase === 'picking' && pickedCards.length > 0) || spreadPhase === 'revealing') return;

  if (mode > 0 && countDraws() >= DRAW_LIMIT) {
    openThresholdModal();
    spreadMode = 0;
    syncModeButtons();
    updateDeckState();
    return;
  }

  spreadMode = mode;
  resetCurrentSpread({ keepMode: true });
}
    $('#modeOne')?.addEventListener('click', () => setSpreadMode(1));
    $('#modeTwo')?.addEventListener('click', () => setSpreadMode(2));
    $('#modeThree')?.addEventListener('click', () => setSpreadMode(3));

    function selectCardFromDeck(card) {
      if (!card || !sceneReady || modalOpen) return;
      expireDailyDraws();
      if (spreadPhase === 'revealing') return;

      // Browse mode (spreadMode === 0): pure 3D tabletop lift & flip with NO text modal or bottom window
      if (spreadMode === 0) {
        if (activeBrowseCard && activeBrowseCard.id === card.id) {
          browseBackSide = !browseBackSide;
          startRender();
          return;
        }
        activeBrowseCard = card;
        browseBackSide = false;
        const mesh = sceneCards.find((m) => m.userData.card.id === card.id);
        sceneCards.forEach((m) => {
          m.userData.picked = m === mesh;
          if (m !== mesh) m.userData.frontSurface.material = blankFrontMaterial;
        });
        if (mesh) {
          getSharedTexture(card.image).then((tx) => {
            if (tx && mesh.parent && activeBrowseCard?.id === card.id) {
              mesh.userData.frontSurface.material = new THREE.MeshBasicMaterial({ map: tx, side: THREE.FrontSide });
              startRender();
            }
          });
        }
        startRender();
        return;
      }

      // Free daily limit applies only to free readings.
if (!verifiedPaidOrder && !paidPreviewMode && countDraws() >= DRAW_LIMIT) {
  openThresholdModal();
  resetCurrentSpread({ keepMode: false });
  return;
}
      if (pickedCards.some((c) => c.id === card.id)) return;
      const mesh = sceneCards.find((m) => m.userData.card.id === card.id);
      if (!mesh) return;

      pickedCards.push(card);
      mesh.userData.picked = true;
      mesh.userData.revealed = false;
      getSharedTexture(card.image); // warm GPU texture immediately
      startRender();

      if (pickedCards.length < spreadMode) {
        updateDeckState();
        return;
      }

      // Complete pick -> raise spread and open unified rounded 3D modal with independent Push-Up cards
      spreadPhase = 'revealing';
      syncModeButtons();
      updateDeckState();

      const delay = reduced ? 10 : 280;
      revealTimers.push(setTimeout(() => {
        const isPaidReading = Boolean(verifiedPaidOrder || paidPreviewMode);

// Only free readings update the free counter and history.
if (!isPaidReading) {
  completedCount = Math.min(DRAW_LIMIT, completedCount + 1);

  pickedCards.forEach((c) => {
    if (!drawnIds.includes(c.id)) drawnIds.push(c.id);

    const m = sceneCards.find((x) => x.userData.card.id === c.id);
    if (m) m.userData.drawn = true;
  });

  saveDraws();
  renderGallery();
}

spreadPhase = 'done';
syncModeButtons();
updateDeckState();

openSpreadModal([...pickedCards], {
  mode: (verifiedPaidOrder || paidPreviewMode) ? 'paid-reading' : 'spread',
  origin: $('#canvasScroll'),
  autoFlip: true
});
      }, delay));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#deckOrderModal')?.classList.contains('open')) {
  closeDeckOrderModal();
  return;
}
        if ($('#thresholdModal')?.classList.contains('open')) closeThresholdModal();
        if ($('#boostyModal')?.classList.contains('open')) closeBoostyModal();
        if ($('#readingModal')?.classList.contains('open')) closeReadingModal();
        if (modalOpen) closeSpreadModal();
        else if (activeBrowseCard) resetCurrentSpread({ keepMode: true });
      }
    });

    function startRender() {
      if (!sceneReady || raf) return;
      const loop = () => {
        raf = 0;
        if (!sceneReady) return;
        const tm = performance.now();
        // Камера закреплена: движение курсора больше не сдвигает всю сцену.
        camera.position.copy(baseCameraPosition);
        camera.up.set(0, 0, -1);
        camera.lookAt(baseLookAt);

        const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        let moving = false;
        const nowMs = performance.now();
        // Gold sweep across card backs on the table
        if (deckGoldLight && nowMs < deckSheenUntil) {
          const u = 1 - (deckSheenUntil - nowMs) / 2400;
          const ease = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          deckGoldLight.position.set(-9 + ease * 18, 7.5, 4 - ease * 6);
          deckGoldLight.intensity = 1.15 + Math.sin(ease * Math.PI) * 1.35;
          moving = true;
        } else if (deckGoldLight) {
          deckGoldLight.intensity = 0.15;
        }
        sceneCards.forEach((m) => {
          const d = m.userData;
          const age = d.born ? Math.max(0, Math.min(1, (tm - d.born) / 580)) : 1;
          const ease = 1 - Math.pow(1 - age, 3);
          if (d.born && age >= 1) d.born = 0;

          const isBrowseFocus = spreadMode === 0 && activeBrowseCard?.id === d.card.id;
          const homeQuaternion = cardHomeQuaternion(d.homeRot);
          const flipAxis = new THREE.Vector3(0, 1, 0).applyQuaternion(homeQuaternion).normalize();
          const targetQuaternion = isBrowseFocus && !browseBackSide
            ? new THREE.Quaternion().setFromAxisAngle(flipAxis, Math.PI).multiply(homeQuaternion)
            : homeQuaternion;

          let targetX = d.home.x, targetZ = d.home.z, targetLift = d.picked ? 0.68 : (d.hover ? 0.22 : 0), targetScale = d.picked ? 1.1 : (d.hover ? 1.028 : 1 - 0.025 * (1 - ease));
          if (isBrowseFocus) {
            const focusScale = 2.45;
            const estLift = CARD.height * Math.max(0.85, focusScale * 0.42);
            const dist = Math.max(1.5, baseCameraPosition.y - (d.home.y + estLift));
            const halfZ = dist * tanHalfFov, halfX = halfZ * camera.aspect;
            targetScale = Math.min(focusScale, Math.max(1, (halfZ * 2 - 0.65) / CARD.height), Math.max(1, (halfX * 2 - 0.45) / CARD.width));
            const maxZ = Math.max(0, halfZ - (CARD.height * targetScale) / 2 - 0.35);
            targetX = 0;
            targetZ = THREE.MathUtils.clamp(d.home.z, -maxZ, maxZ);
            targetLift = CARD.height * Math.max(0.85, targetScale * 0.42);
          }

          if (reduced) {
            m.position.set(targetX, d.home.y + targetLift, targetZ);
            m.quaternion.copy(targetQuaternion);
            m.scale.setScalar(targetScale);
            if (d.born) moving = true;
            return;
          }

          m.position.x += (targetX - m.position.x) * 0.1;
          m.position.z += (targetZ - m.position.z) * 0.1;
          const flipAngle = m.quaternion.angleTo(homeQuaternion);
          m.quaternion.slerp(targetQuaternion, 0.088);
          const flipLift = isBrowseFocus ? Math.sin(flipAngle) * CARD.width * targetScale * 0.42 : 0;
          const targetY = d.home.y + targetLift + flipLift;
          m.position.y += (targetY - m.position.y) * 0.12;
          m.scale.setScalar(m.scale.x + (targetScale - m.scale.x) * 0.09);

          if (Math.abs(m.position.x - targetX) + Math.abs(m.position.y - targetY) + Math.abs(m.position.z - targetZ) + m.quaternion.angleTo(targetQuaternion) + Math.abs(m.scale.x - targetScale) > 0.003 || d.born) {
            moving = true;
          }
        });

        renderer.render(scene, camera);
        if (moving) raf = requestAnimationFrame(loop);
        else raf = 0;
      };
      if (reduced) { loop(); return; }
      raf = requestAnimationFrame(loop);
    }

    function stopRender() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    // Preserved quaternion orientation & flip basis
    function cardHomeQuaternion(angle) {
      return new THREE.Quaternion()
        .setFromAxisAngle(new THREE.Vector3(0, 1, 0), angle)
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2))
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI));
    }

    function roundedCardShape() {
      const w = CARD.width, h = CARD.height, r = 0.075, s = new THREE.Shape();
      s.moveTo(-w / 2 + r, -h / 2);
      s.lineTo(w / 2 - r, -h / 2);
      s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      s.lineTo(w / 2, h / 2 - r);
      s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      s.lineTo(-w / 2 + r, h / 2);
      s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      s.lineTo(-w / 2, -h / 2 + r);
      s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      return s;
    }

    function normalizeCardFaceUV(geometry) {
      const p = geometry.attributes.position, uv = geometry.attributes.uv;
      for (let i = 0; i < p.count; i++) {
        uv.setXY(i, (p.getX(i) + CARD.width / 2) / CARD.width, (p.getY(i) + CARD.height / 2) / CARD.height);
      }
      uv.needsUpdate = true;
    }

    function createCardObject(card) {
      const group = new THREE.Group();
      const body = new THREE.Mesh(cardGeometry, edgeMaterial);
      const frontBase = new THREE.Mesh(faceGeometry, edgeMaterial);
      const backBase = new THREE.Mesh(faceGeometry, edgeMaterial);
      const front = new THREE.Mesh(faceGeometry, blankFrontMaterial);
      const back = new THREE.Mesh(faceGeometry, backMaterial);
      frontBase.position.z = CARD.depth / 2 + 0.012;
      backBase.position.z = -CARD.depth / 2 - 0.012;
      backBase.rotation.y = Math.PI;
      front.position.z = CARD.depth / 2 + 0.014;
      back.position.z = -CARD.depth / 2 - 0.014;
      back.rotation.y = Math.PI;
      [body, frontBase, backBase, front, back].forEach((part) => {
        part.castShadow = true;
        part.receiveShadow = true;
        part.userData.cardParent = group;
        group.add(part);
      });
      group.userData = {
        card, home: { x: 0, y: 0.04, z: 0 }, homeRot: 0, hover: false, picked: false,
        drawn: drawnIds.includes(card.id), frontSurface: front, backSurface: back
      };
      group.rotation.x = Math.PI / 2;
      return group;
    }

    function layoutFan(order, animate = true) {
      if (!renderer || !deckGroup || !camera) return;
      fanOrder = [...order];
      const host = $('#canvasScroll');
      const availableWidth = Math.max(300, host.clientWidth);
      const mobile = window.innerWidth < 700;
      const metrics = window.__computeDeckMetrics(order.length, availableWidth, mobile);
      const { cols, stepX, stepZ, pixelScale, rows, height, padTop, padBottom } = metrics;
      const zCenterOffset = (padTop - padBottom) / 2;
      const width = availableWidth;
      const viewHeight = height / pixelScale;
      const aspect = width / height;
      const camY = viewHeight / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      const now = performance.now();

      host.style.minHeight = '';
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = width + 'px';
      renderer.domElement.style.height = height + 'px';
      camera.aspect = aspect;
      camera.position.set(0, camY, 0);
      camera.up.set(0, 0, -1);
      baseLookAt.set(0, 0, 0);
      baseCameraPosition.copy(camera.position);
      camera.lookAt(baseLookAt);
      camera.updateProjectionMatrix();

      const existing = new Map(sceneCards.map((mesh) => [mesh.userData.card.id, mesh]));
      deckGroup.clear();
      sceneCards = [];
      order.forEach((card, index) => {
        let mesh = existing.get(card.id);
        const fresh = !mesh;
        if (!mesh) mesh = createCardObject(card);
        const row = Math.floor(index / cols);
        const inRow = index - row * cols;
        const count = Math.min(cols, order.length - row * cols);
        const seed = [...card.id].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7);
        const noiseX = ((seed % 997) / 996 - 0.5) * (mobile ? 0.025 : 0.04);
        const noiseZ = (((seed >>> 8) % 991) / 990 - 0.5) * 0.03;
        const angle = (((seed >>> 16) % 997) / 996 - 0.5) * (mobile ? 0.06 : 0.07);
        const x = (inRow - (count - 1) / 2) * stepX + (row % 2 ? stepX * 0.12 : 0) + noiseX;
        const z = (row - (rows - 1) / 2) * stepZ + zCenterOffset + noiseZ;
        const d = mesh.userData;
        d.card = card;
        d.home = { x, y: 0.04 + row * 0.085, z };
        d.homeRot = angle;
        d.hover = false;
        d.picked = false;
        d.drawn = drawnIds.includes(card.id);
        d.backSurface.material = d.drawn ? dimBackMaterial : backMaterial;
        if (!animate || fresh) {
          mesh.position.set(x, d.home.y, z);
          mesh.quaternion.copy(cardHomeQuaternion(angle));
          mesh.scale.setScalar(1);
          d.born = animate ? now : 0;
        } else {
          d.born = now;
        }
        deckGroup.add(mesh);
        sceneCards.push(mesh);
      });
      host.scrollLeft = 0;
      startRender();
    }

    function shuffleArray(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    let heroSelection = Array.isArray(window.__heroSelection) ? window.__heroSelection : [];
    function setupHeroCardShuffle() {
      const art = $('.hero-art');
      if (!art || art.dataset.shuffleReady) return;
      art.dataset.shuffleReady = 'true';
      const positions = ['three', 'one', 'two'];
      art.addEventListener('click', (ev) => {
        const clicked = ev.target.closest('.hero-card');
        if (!clicked) return;
        const items = positions.map((pos) => art.querySelector('.hero-card.' + pos));
        const index = items.indexOf(clicked);
        if (index <= 0) return;
        const next = [...items];
        const [chosen] = next.splice(index, 1);
        next.unshift(chosen);
        next.forEach((card, i) => {
          card.classList.remove(...positions);
          card.classList.add(positions[i]);
        });
      });
    }

    $('#shuffleBtn')?.addEventListener('click', () => {
      if (!sceneReady) { toast(t('threeDUnavailable')); return; }
      if ((spreadPhase === 'picking' && pickedCards.length > 0) || spreadPhase === 'revealing') return;
      resetCurrentSpread({ keepMode: true });
      layoutFan(shuffleArray([...fanOrder]), true);
      toast(t('shuffleDone'));
    });

    function raycastCard(ev) {
      const rect = renderer.domElement.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
      return raycaster.intersectObjects(sceneCards, true)[0]?.object?.userData.cardParent || null;
    }

    function rendererEventSetup() {
      const host = $('#canvasScroll');
      if (!host) return;
      host.addEventListener('pointermove', (ev) => {
        if (!sceneReady) return;
        const hit = raycastCard(ev);
        if (hovered && hovered !== hit) hovered.userData.hover = false;
        hovered = hit;
        if (hit) hit.userData.hover = true;
        startRender();
      });
      host.addEventListener('pointerleave', () => {
        if (hovered) hovered.userData.hover = false;
        hovered = null;
        startRender();
      });
      $('#deck')?.addEventListener('click', (ev) => {
        if (ev.target.closest('button,a,input,select,textarea,.deck-head-shell,.deck-modes-shell,.deck-bottom')) return;
        if (!sceneReady) return;
        const hit = raycastCard(ev);
        if (spreadMode === 0 && activeBrowseCard) {
          if (hit && hit.userData.card.id === activeBrowseCard.id) {
            browseBackSide = !browseBackSide;
            startRender();
            return;
          }
          resetCurrentSpread({ keepMode: true });
          return;
        }
        if (hit) selectCardFromDeck(hit.userData.card);
      });
      host.addEventListener('keydown', (ev) => {
        if (!sceneCards.length) return;
        if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
          ev.preventDefault();
          keyboardIndex = (keyboardIndex + 1) % sceneCards.length;
          hovered = sceneCards[keyboardIndex];
          sceneCards.forEach((m) => { m.userData.hover = m === hovered; });
          startRender();
        } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          keyboardIndex = (keyboardIndex - 1 + sceneCards.length) % sceneCards.length;
          hovered = sceneCards[keyboardIndex];
          sceneCards.forEach((m) => { m.userData.hover = m === hovered; });
          startRender();
        } else if ((ev.key === 'Enter' || ev.key === ' ') && hovered) {
          ev.preventDefault();
          selectCardFromDeck(hovered.userData.card);
        }
      });
    }

    async function initThree() {
      const host = $('#canvasScroll');
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        host.prepend(renderer.domElement);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(30, 1, 0.1, 160);
        camera.position.copy(baseCameraPosition);
        camera.lookAt(baseLookAt);
        scene.add(new THREE.HemisphereLight(0xfff7e9, 0x776b5a, 1.8));

        const key = new THREE.DirectionalLight(0xfff3de, 2.05);
        key.position.set(-4, 8, 7);
        key.castShadow = true;
        key.shadow.mapSize.set(2048, 2048);
        key.shadow.radius = 2.8;
        key.shadow.camera.left = -22;
        key.shadow.camera.right = 22;
        key.shadow.camera.top = 22;
        key.shadow.camera.bottom = -22;
        key.shadow.camera.updateProjectionMatrix();
        scene.add(key);
        deckKeyLight = key;

        const fill = new THREE.DirectionalLight(0xdac6a2, 0.75);
        fill.position.set(6, 5, -6);
        scene.add(fill);

        // Warm gold rim that periodically sweeps the backs on the table
        deckGoldLight = new THREE.DirectionalLight(0xe0b85c, 0.15);
        deckGoldLight.position.set(-9, 7.5, 4);
        scene.add(deckGoldLight);
        const pulseSheen = () => {
          if (!sceneReady || reduced) return;
          deckSheenUntil = performance.now() + 2400;
          startRender();
        };
        pulseSheen();
        deckSheenTimer = window.setInterval(pulseSheen, 4200);

        const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.13 }));
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = 0;
        floor.receiveShadow = true;
        scene.add(floor);

        edgeMaterial = new THREE.MeshStandardMaterial({ color: 0x282725, roughness: 0.9 });
        blankFrontMaterial = new THREE.MeshStandardMaterial({ color: 0xf8f5ef, roughness: 0.82 });
        cardShape = roundedCardShape();
        cardGeometry = new THREE.ExtrudeGeometry(cardShape, { depth: CARD.depth, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.012, bevelThickness: 0.012 });
        cardGeometry.center();
        faceGeometry = new THREE.ShapeGeometry(cardShape, 8);
        normalizeCardFaceUV(faceGeometry);
        deckGroup = new THREE.Group();
        scene.add(deckGroup);
        raycaster = new THREE.Raycaster();
        raycaster.params.Mesh.threshold = 0.08;

        const back = await getSharedTexture('images/card-back.svg');
        backMaterial = new THREE.MeshStandardMaterial({ map: back, roughness: 0.38, metalness: 0.14 });
        dimBackMaterial = new THREE.MeshStandardMaterial({ map: back, color: 0xb6ab99, roughness: 0.62, metalness: 0.06 });
        sceneReady = true;
        layoutFan(shuffleArray([...cards]), false);
        $('#stageMessage')?.classList.add('hidden');

        const observer = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) startRender();
          else stopRender();
        }, { threshold: 0.01 });
        observer.observe($('#stage'));

        window.addEventListener('resize', () => {
          layoutFan([...fanOrder], false);
          if (modalOpen) scheduleModalRender();
        });

        $('#deckStatus').textContent = t('fanHint');
        window.archetypesDeckReady?.();
      } catch (err) {
        console.error('Three.js deck initialization failed', err);
        $('#stageMessage')?.classList.remove('hidden');
        $('#stageMessage').textContent = t('threeDUnavailable');
        if ($('#shuffleBtn')) $('#shuffleBtn').disabled = true;
        window.archetypesDeckReady?.();
      }
    }

    // =========================================================================
    // Hidden Author Preview Mode (?preview=all & Footer Trigger)
    // =========================================================================
    function setupPreviewMode() {
      const dock = $('#previewDock');
      const params = new URLSearchParams(location.search);
      if (params.get('preview') === 'all') dock?.classList.add('open');

      $('#previewFooterBtn')?.addEventListener('click', () => dock?.classList.toggle('open'));
      $('#previewCloseDock')?.addEventListener('click', () => dock?.classList.remove('open'));
      $('#previewTestLimit')?.addEventListener('click', () => openThresholdModal());
      $('#previewTestBoosty')?.addEventListener('click', () => openBoostyModal());
      $('#previewTestPaid')?.addEventListener('click', () => openPaidLayoutPreview());
      $('#previewResetDraws')?.addEventListener('click', () => resetDrawsForPreview());
    }
    function openPaidLayoutPreview() {
  if (!sceneReady) {
    toast(t('threeDUnavailable'));
    return;
  }

  if (verifiedPaidOrder) {
    toast('Сначала заверши настоящий платный расклад.');
    return;
  }

  paidPreviewMode = true;
  spreadMode = 1;
  resetCurrentSpread({ keepMode: true });

  $('#deck')?.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });

  toast('Тест платного расклада: выбери одну карту из колоды.');
}

    async function initialize() {
      $('#year').textContent = new Date().getFullYear();
      loadDraws();
      setupHeroCardShuffle();
      bindHeroParticles();
      setupAboutShowcase();
      setupPreviewMode();
      rendererEventSetup();

      if (lang !== 'ru') setLanguage(lang);
      else {
        refreshMeter();
        renderGallery();
        renderDirections();
        syncModeButtons();
        updateDeckState();
      }
      setupCardOfDay();
      setupSocialProof();
      setupFeedback();
      setupScrollReveals();

      setInterval(expireDailyDraws, 30000);
      // Start image pipeline immediately (hero + first gallery + backs)
      scheduleBackgroundPreload();
      // Three.js in parallel — don't delay gallery paint
      initThree().catch((err) => console.error('Deck init failed', err));

      const params = new URLSearchParams(location.search);
const slug = params.get('card');
const sharedSpread = params.get('spread');

const nav = performance.getEntriesByType('navigation')[0];
const isReload = nav?.type === 'reload';

if (sharedSpread) {
  const ids = sharedSpread.split(',').filter(Boolean);
  const sharedCards = ids.map(id => cards.find(c => c.id === id));

  if (
    ids.length >= 1 &&
    ids.length <= 3 &&
    sharedCards.every(Boolean)
  ) {
    openSpreadModal(sharedCards, { mode: 'spread', autoFlip: false });
  }
} else if (slug && !isReload) {
  const c = cards.find((x) => x.id === slug);
  if (c) openSpreadModal([c], { mode: 'browse', autoFlip: false });
}
}

    initialize();
  </script>
</body>
</html>
