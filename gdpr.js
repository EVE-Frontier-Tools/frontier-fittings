function attachAsciiNoise(node, options = {}) {
  if (!node) {
    return;
  }

  const {
    charset = "01{}[]()<>/\\\\|=+-_*.:;",
    blankChance = 0.45,
    minCols = 40,
    minRows = 4,
    intervalMs = 190,
  } = options;

  const randomGlyph = () => (Math.random() < blankChance ? " " : charset[Math.floor(Math.random() * charset.length)]);
  const numberOr = (value, fallback) => (Number.isFinite(value) ? value : fallback);

  const computeGrid = (rect) => {
    const style = window.getComputedStyle(node);
    const fontSize = numberOr(parseFloat(style.fontSize), 10);
    const lineHeight = numberOr(parseFloat(style.lineHeight), fontSize * 1.15);
    const letterSpacing = numberOr(parseFloat(style.letterSpacing), 0);

    if (!attachAsciiNoise.measureCanvas) {
      attachAsciiNoise.measureCanvas = document.createElement("canvas");
    }

    const ctx = attachAsciiNoise.measureCanvas.getContext("2d");
    if (!ctx) {
      return {
        cols: minCols,
        rows: minRows,
      };
    }

    ctx.font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
    const glyphWidth = Math.max(1, ctx.measureText("0000000000").width / 10 + letterSpacing);
    const padX = numberOr(parseFloat(style.paddingLeft), 0) + numberOr(parseFloat(style.paddingRight), 0);
    const padY = numberOr(parseFloat(style.paddingTop), 0) + numberOr(parseFloat(style.paddingBottom), 0);
    const cols = Math.max(minCols, Math.ceil((rect.width - padX) / glyphWidth) + 3);
    const rows = Math.max(minRows, Math.ceil((rect.height - padY) / lineHeight) + 1);

    return { cols, rows };
  };

  const drawAscii = () => {
    const rect = node.getBoundingClientRect();
    const { cols, rows } = computeGrid(rect);
    let frame = "";

    for (let row = 0; row < rows; row += 1) {
      let line = "";
      for (let col = 0; col < cols; col += 1) {
        line += randomGlyph();
      }
      frame += line + (row < rows - 1 ? "\n" : "");
    }

    node.textContent = frame;
  };

  drawAscii();
  window.setInterval(drawAscii, intervalMs);
  window.addEventListener("resize", drawAscii);
}

function setupAsciiNoise() {
  attachAsciiNoise(document.querySelector(".topbar-ascii"), {
    blankChance: 0.45,
    minCols: 40,
    minRows: 4,
    intervalMs: 190,
  });

  attachAsciiNoise(document.querySelector(".footer-ascii"), {
    blankChance: 0.52,
    minCols: 56,
    minRows: 4,
    intervalMs: 230,
  });
}

function setupRevealObserver() {
  const revealNodes = document.querySelectorAll(".reveal");
  if (!revealNodes.length) {
    return;
  }

  if (typeof window.IntersectionObserver !== "function") {
    revealNodes.forEach((node) => node.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0 },
  );

  revealNodes.forEach((node) => observer.observe(node));
}

setupRevealObserver();
setupAsciiNoise();
