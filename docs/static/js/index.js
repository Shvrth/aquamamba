document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Before/After Comparison Slider (Qualitative Visualization)
  const slider = document.getElementById('baSlider');
  const overlay = document.getElementById('baOverlay');
  const handle = document.getElementById('baHandle');
  const beforeImg = document.getElementById('baBeforeImg');
  const afterImg = document.getElementById('baAfterImg');

  let isDragging = false;

  function setSliderPosition(clientX) {
    if (!slider || !overlay || !handle) return;
    const rect = slider.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    overlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left = `${pct}%`;
  }

  if (slider) {
    slider.addEventListener('pointerdown', (e) => {
      isDragging = true;
      slider.setPointerCapture(e.pointerId);
      setSliderPosition(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });

    slider.addEventListener('pointerup', (e) => {
      isDragging = false;
      if (slider.hasPointerCapture(e.pointerId)) {
        slider.releasePointerCapture(e.pointerId);
      }
    });

    slider.addEventListener('pointercancel', () => {
      isDragging = false;
    });
  }

  // Thumbnail switching for Qualitative Visualization
  const qualThumbs = document.querySelectorAll('#thumbnail-qualitative .thumbnail-item');
  qualThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const scene = thumb.dataset.scene;
      if (!scene || !beforeImg || !afterImg) return;

      qualThumbs.forEach((t) => t.classList.remove('thumbnail-selected'));
      thumb.classList.add('thumbnail-selected');

      beforeImg.src = `./static/images/comparisons/input/${scene}`;
      afterImg.src = `./static/images/comparisons/Aqua_Mamba/${scene}`;
    });
  });

  // 2. 3-Column Qualitative Comparison (Input | AquaMamba | Baseline Dropdown)
  const compInputImg = document.getElementById('compInputImg');
  const compOursImg = document.getElementById('compOursImg');
  const compBaselineImg = document.getElementById('compBaselineImg');
  const baselineSelect = document.getElementById('comparisonBaselineSelection');
  const compThumbs = document.querySelectorAll('#thumbnail-comparison .thumbnail-item');

  let currentComparisonScene = '133_img_.png';

  function updateComparisonCards() {
    if (!compInputImg || !compOursImg || !compBaselineImg || !baselineSelect) return;
    const baselineFolder = baselineSelect.value;
    compInputImg.src = `./static/images/comparisons/input/${currentComparisonScene}`;
    compOursImg.src = `./static/images/comparisons/Aqua_Mamba/${currentComparisonScene}`;
    compBaselineImg.src = `./static/images/comparisons/${baselineFolder}/${currentComparisonScene}`;
  }

  if (baselineSelect) {
    baselineSelect.addEventListener('change', updateComparisonCards);
  }

  compThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const scene = thumb.dataset.scene;
      if (!scene) return;
      currentComparisonScene = scene;

      compThumbs.forEach((t) => t.classList.remove('thumbnail-selected'));
      thumb.classList.add('thumbnail-selected');

      updateComparisonCards();
    });
  });

  // 3. Copy BibTeX button
  const copyBtn = document.getElementById('copyBibtexBtn');
  const bibtexCode = document.getElementById('bibtexCode');
  if (copyBtn && bibtexCode) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bibtexCode.innerText.trim());
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = '<span class="icon"><i class="fas fa-check"></i></span><span>Copied</span>';
        setTimeout(() => {
          copyBtn.innerHTML = originalHTML;
        }, 1800);
      } catch {
        // Fallback selection if clipboard API is unavailable
        const range = document.createRange();
        range.selectNodeContents(bibtexCode);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }
});
