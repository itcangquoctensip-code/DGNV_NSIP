(function () {

  function toNumber(v) {
    const n = parseFloat(v);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function getRank(score) {
    if (score >= 80) return "A";
    if (score >= 50) return "B";
    return "C";
  }

  function calculate() {
    let totalSelf = 0;
    let totalManager = 0;

    // duyệt từng tiêu chí
    document.querySelectorAll(".criteria").forEach(criteria => {

      const inputs = criteria.querySelectorAll("input[type='number']");
      const bEl = criteria.querySelector("small b");

      if (inputs.length < 2 || !bEl) return;

      // ép không âm ngay tại input
      inputs.forEach(input => {
        if (input.value !== "" && input.value < 0) {
          input.value = 0;
        }
      });

      const a = toNumber(inputs[0].value); // tự đánh giá
      const c = toNumber(inputs[1].value); // cấp trên
      const b = toNumber(bEl.textContent); // hệ số

      totalSelf += a * b;
      totalManager += c * b;
    });

    updateTotal(".total-box.self", totalSelf);
    updateTotal(".total-box.manager", totalManager);
  }

  function updateTotal(selector, score) {
    const box = document.querySelector(selector);
    if (!box) return;

    // hiển thị tổng điểm
    const scoreEl = box.querySelector(".total-score");
    if (scoreEl) scoreEl.textContent = Math.round(score);

    // auto chọn A / B / C
    const rank = getRank(score);
    box.querySelectorAll("input[type='radio']").forEach(radio => {
      radio.checked = radio.value === rank;
    });
  }

  // ===== CHECKBOX: CHỈ CHỌN 1 =====
  document.querySelectorAll(".hr-options").forEach(group => {
    const checkboxes = group.querySelectorAll("input[type='checkbox']");

    checkboxes.forEach(cb => {
      cb.addEventListener("change", function () {
        if (this.checked) {
          checkboxes.forEach(other => {
            if (other !== this) other.checked = false;
          });
        }
      });
    });
  });

  // lắng nghe mọi thay đổi input
  document.addEventListener("input", calculate);

})();
