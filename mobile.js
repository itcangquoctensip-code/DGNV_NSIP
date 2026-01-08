(function () {

  const MAX_INPUT = 100;
  const MAX_SCORE = 1000;

  /* ================== HELPER ================== */
  function toNumber(v) {
    const n = Number(v);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function getWeight(criteria) {
    // Lấy số trong (hệ số: X)
    const title = criteria.querySelector("b")?.textContent || "";
    const match = title.match(/hệ số:\s*(\d+)/i);
    return match ? Number(match[1]) : 1;
  }

  function getRank(score) {
    if (score >= 800) return "A";
    if (score >= 500) return "B";
    return "C";
  }

  /* ================== CORE ================== */
  function calculate() {
    let totalSelf = 0;
    let totalManager = 0;

    document.querySelectorAll(".criteria").forEach(criteria => {
      const inputs = criteria.querySelectorAll("input[type='number']");
      if (inputs.length < 2) return;

      const weight = getWeight(criteria);

      const selfInput = inputs[0];
      const managerInput = inputs[1];

      // ---- Giới hạn từng ô 0–100 (KHÔNG phá placeholder)
      [selfInput, managerInput].forEach(input => {
        if (input.value !== "") {
          let v = toNumber(input.value);
          if (v > MAX_INPUT) v = MAX_INPUT;
          input.value = v;
        }
      });

      // ---- Tính điểm ("" = 0)
      totalSelf += toNumber(selfInput.value) * weight;
      totalManager += toNumber(managerInput.value) * weight;
    });

    updateTotal(".total-box.self", totalSelf);
    updateTotal(".total-box.manager", totalManager);
  }

  /* ================== RENDER ================== */
  function updateTotal(selector, score) {
    const box = document.querySelector(selector);
    if (!box) return;

    const finalScore = Math.min(score, MAX_SCORE);

    box.querySelector(".total-score").textContent = Math.round(finalScore);

    const rank = getRank(finalScore);
    box.querySelectorAll("input[type='radio']").forEach(radio => {
      radio.checked = radio.value === rank;
    });
  }

  /* ================== EVENT ================== */
  document
    .querySelectorAll(".criteria input[type='number']")
    .forEach(input => input.addEventListener("input", calculate));

})();
// ===== HR OPTIONS: chỉ được chọn 1 =====
document.querySelectorAll(".hr-options input[type='checkbox']")
  .forEach(checkbox => {
    checkbox.addEventListener("change", function () {
      if (this.checked) {
        document
          .querySelectorAll(".hr-options input[type='checkbox']")
          .forEach(cb => {
            if (cb !== this) cb.checked = false;
          });
      }
    });
  });
(function () {

  const MAX_AVG = 1000;

  const avgInput = document.querySelector(".avg-score");
  const hrRadios = document.querySelectorAll("input[name='hr-rank']");

  if (!avgInput || hrRadios.length === 0) return;

  function getRank(score) {
    if (score >= 800) return "A";
    if (score >= 500) return "B";
    return "C";
  }

  avgInput.addEventListener("input", function () {
    let value = parseFloat(this.value);

    // ❌ không cho NaN hoặc số âm
    if (isNaN(value) || value < 0) value = 0;

    // ❌ không vượt max
    if (value > MAX_AVG) value = MAX_AVG;

    this.value = value;

    // ✅ tự động xếp loại
    const rank = getRank(value);

    hrRadios.forEach(radio => {
      radio.checked = radio.value === rank;
    });
  });

})();


/* ================== HANDLE DELETE ================== */
const deleteBtn = document.querySelector(".button-delete");

if (deleteBtn) {
  deleteBtn.addEventListener("click", function () {
    const ok = confirm("Bạn có chắc chắn muốn xóa toàn bộ dữ liệu đã nhập không?");
    if (!ok) return;

    /* ---- Xóa input number & text ---- */
    document.querySelectorAll("input").forEach(input => {
      if (input.type === "number" || input.type === "text" || input.type === "date") {
        input.value = "";
      }

      if (input.type === "radio" || input.type === "checkbox") {
        input.checked = false;
      }
    });

    /* ---- Xóa textarea ---- */
    document.querySelectorAll("textarea").forEach(t => {
      t.value = "";
    });

    /* ---- Reset tổng điểm ---- */
    document.querySelectorAll(".total-score").forEach(el => {
      el.textContent = "0";
    });

    /* ---- Xóa cảnh báo max ---- */
    document.querySelectorAll(".input-max-warning").forEach(el => {
      el.classList.remove("input-max-warning");
    });

  });
}
