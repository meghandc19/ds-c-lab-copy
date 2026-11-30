(function () {
  const programs = window.PROGRAMS || [];
  const grid = document.getElementById("program-grid");
  const toast = document.getElementById("toast");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalCode = document.getElementById("modal-code");
  const modalCopyBtn = document.getElementById("modal-copy");
  const modalCloseBtn = document.getElementById("modal-close");

  let activeProgram = null;
  let toastTimer = null;
  const resetTimers = new Map();

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  function showToast(message) {
    toast.textContent = message;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.textContent = "";
    }, 1800);
  }

  async function handleCopy(program, buttonEl, labelEl) {
    try {
      await copyText(program.code);
      buttonEl.classList.add("copied");
      const originalLabel = labelEl.dataset.defaultLabel;
      labelEl.textContent = "Copied!";
      showToast(`Program ${program.id} copied`);

      if (resetTimers.has(program.id)) {
        clearTimeout(resetTimers.get(program.id));
      }
      const timer = setTimeout(() => {
        buttonEl.classList.remove("copied");
        labelEl.textContent = originalLabel;
      }, 1400);
      resetTimers.set(program.id, timer);
    } catch {
      showToast("Copy failed — click View to copy manually");
    }
  }

  function openModal(program) {
    activeProgram = program;
    modalTitle.textContent = `${program.id}. ${program.title}`;
    modalCode.textContent = program.code;
    modalCopyBtn.textContent = "Copy";
    modalCopyBtn.classList.remove("copied");
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    activeProgram = null;
  }

  programs.forEach((program) => {
    const item = document.createElement("div");
    item.className = "program-item";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "copy-btn";
    copyBtn.title = `Copy Program ${program.id}: ${program.title}`;
    copyBtn.setAttribute("aria-label", `Copy Program ${program.id}: ${program.title}`);

    const num = document.createElement("span");
    num.className = "num";
    num.textContent = String(program.id);

    const label = document.createElement("span");
    label.className = "status-label";
    label.dataset.defaultLabel = program.title;
    label.textContent = program.title;

    copyBtn.append(num, label);
    copyBtn.addEventListener("click", () => handleCopy(program, copyBtn, label));

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn-small";
    viewBtn.textContent = "View";
    viewBtn.setAttribute("aria-label", `View Program ${program.id}`);
    viewBtn.addEventListener("click", () => openModal(program));

    item.append(copyBtn, viewBtn);
    grid.appendChild(item);
  });

  modalCopyBtn.addEventListener("click", async () => {
    if (!activeProgram) return;
    try {
      await copyText(activeProgram.code);
      modalCopyBtn.textContent = "Copied!";
      modalCopyBtn.classList.add("copied");
      showToast(`Program ${activeProgram.id} copied`);
      setTimeout(() => {
        modalCopyBtn.textContent = "Copy";
        modalCopyBtn.classList.remove("copied");
      }, 1400);
    } catch {
      showToast("Copy failed");
    }
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) {
      closeModal();
      return;
    }
    if (modalBackdrop.hidden && /^[1-6]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const btn = grid.children[idx]?.querySelector(".copy-btn");
      if (btn) btn.click();
    }
  });
})();
