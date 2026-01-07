(function () {

  const MAX_SCORE = 1000;
  const MAX_INPUT = 100; // 🔥 MỖI Ô TỐI ĐA 100

  function toNumber(v) {
    const n = parseFloat(v);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function getRank(score) {
    if (score >= 800) return "A";
    if (score >= 500) return "B";
    return "C";
  }

  function calculate() {
    let totalSelf = 0;
    let totalManager = 0;

    const criterias = document.querySelectorAll(".criteria");

    criterias.forEach(criteria => {
      const inputs = criteria.querySelectorAll("input[type='number']");
      const bEl = criteria.querySelector("small b");
      if (inputs.length < 2 || !bEl) return;

      // 🔒 ÉP GIÁ TRỊ MỖI Ô 0–100
      inputs.forEach(input => {
        let v = toNumber(input.value);
        if (v > MAX_INPUT) v = MAX_INPUT;
        input.value = v;
      });

      const b = toNumber(bEl.textContent);
      totalSelf += toNumber(inputs[0].value) * b;
      totalManager += toNumber(inputs[1].value) * b;
    });

    // kiểm soát tổng (logic bạn đã đúng)
    controlInputs(criterias, totalSelf, 0);
    controlInputs(criterias, totalManager, 1);

    updateTotal(".total-box.self", Math.min(totalSelf, MAX_SCORE));
    updateTotal(".total-box.manager", Math.min(totalManager, MAX_SCORE));
  }

  function controlInputs(criterias, total, index) {
    criterias.forEach(criteria => {
      const inputs = criteria.querySelectorAll("input[type='number']");
      const bEl = criteria.querySelector("small b");
      if (!inputs[index] || !bEl) return;

      const input = inputs[index];
      const b = toNumber(bEl.textContent);
      const current = toNumber(input.value);

      const totalWithoutCurrent = total - (current * b);
      const remain = MAX_SCORE - totalWithoutCurrent;
      const maxValue = remain >= 0 ? Math.floor(remain / b) : 0;

      if (current > maxValue) {
        input.value = maxValue;
        input.classList.add("input-max-warning");
      } else {
        input.classList.remove("input-max-warning");
      }
    });
  }

  function updateTotal(selector, score) {
    const box = document.querySelector(selector);
    if (!box) return;

    box.querySelector(".total-score").textContent = Math.round(score);

    const rank = getRank(score);
    box.querySelectorAll("input[type='radio']").forEach(radio => {
      radio.checked = radio.value === rank;
    });
  }

  document.addEventListener("input", calculate);

})();
