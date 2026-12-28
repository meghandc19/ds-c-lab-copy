(function () {
  const programs = window.PROGRAMS || [];
  const grid = document.getElementById("program-grid");
  const toast = document.getElementById("toast");
  const downloadAllBtn = document.getElementById("download-all");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalCode = document.getElementById("modal-code");
  const modalCopyBtn = document.getElementById("modal-copy");
  const modalCloseBtn = document.getElementById("modal-close");

  let activeProgram = null;
  let toastTimer = null;
  let pendingDigit = null;
  let pendingTimer = null;
  const resetTimers = new Map();
  const programControls = new Map();

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch {
        // Fallback to textarea copy below
      }
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (!ok) {
      throw new Error("Copy failed");
    }
  }

  function showToast(message) {
    toast.textContent = message;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.textContent = "";
    }, 1800);
  }

  function clearPendingKey() {
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    pendingDigit = null;
  }

  async function handleCopy(program, buttonEl, labelEl) {
    try {
      await copyText(program.code);
      buttonEl.classList.add("copied");
      const originalLabel = labelEl.dataset.defaultLabel;
      labelEl.textContent = "Copied!";
      showToast(`${program.id}. ${program.title} copied`);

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

  function triggerCopyById(id) {
    const controls = programControls.get(id);
    if (!controls) {
      showToast(`Program ${id} not found (use 1–${programs.length})`);
      return;
    }
    handleCopy(controls.program, controls.copyBtn, controls.label);
  }

  function openModal(program) {
    clearPendingKey();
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

  function downloadAllPrograms() {
    clearPendingKey();
    if (!programs.length) return;
    const text = programs
      .map((program) => `${program.title}\n${program.code}`)
      .join("\n\n\n");
    const blob = new Blob([text + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ds-c-lab-programs.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Downloaded ds-c-lab-programs.txt");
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
    copyBtn.addEventListener("click", () => {
      clearPendingKey();
      handleCopy(program, copyBtn, label);
    });

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn-small view-btn";
    viewBtn.textContent = "View";
    viewBtn.setAttribute("aria-label", `View Program ${program.id}: ${program.title}`);
    viewBtn.addEventListener("click", () => openModal(program));

    programControls.set(program.id, { program, copyBtn, label });
    item.append(copyBtn, viewBtn);
    grid.appendChild(item);
  });

  if (downloadAllBtn) {
    downloadAllBtn.addEventListener("click", downloadAllPrograms);
  }

  modalCopyBtn.addEventListener("click", async () => {
    if (!activeProgram) return;
    try {
      await copyText(activeProgram.code);
      modalCopyBtn.textContent = "Copied!";
      modalCopyBtn.classList.add("copied");
      showToast(`${activeProgram.id}. ${activeProgram.title} copied`);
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
    if (e.key === "Escape") {
      if (!modalBackdrop.hidden) {
        closeModal();
        return;
      }
      if (pendingDigit !== null) {
        clearPendingKey();
        showToast("Key selection cancelled");
        return;
      }
    }

    if (!modalBackdrop.hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;

    const target = e.target;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }

    if (e.key === "Enter" && pendingDigit !== null) {
      e.preventDefault();
      const id = Number(pendingDigit);
      clearPendingKey();
      triggerCopyById(id);
      return;
    }

    if (!/^[0-9]$/.test(e.key)) return;
    const digit = e.key;

    if (pendingDigit === null) {
      const hasTwoDigitMatch = programs.some(
        (p) => String(p.id).startsWith(digit) && String(p.id).length > 1
      );

      if (hasTwoDigitMatch) {
        pendingDigit = digit;
        showToast(`Key "${digit}" — waiting 1s for 10–12...`);
        pendingTimer = setTimeout(() => {
          const id = Number(pendingDigit);
          clearPendingKey();
          triggerCopyById(id);
        }, 1000);
      } else if (programControls.has(Number(digit))) {
        triggerCopyById(Number(digit));
      } else {
        showToast(`Press 1–${programs.length} to copy`);
      }
      return;
    }

    const combined = pendingDigit + digit;
    const combinedId = Number(combined);
    clearPendingKey();
    if (programControls.has(combinedId)) {
      triggerCopyById(combinedId);
    } else {
      showToast(`No program ${combined} (use 1–${programs.length})`);
    }
  });
})();
