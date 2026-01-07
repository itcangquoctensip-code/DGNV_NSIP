// app.js
const container = document.getElementById("dynamic-form");

FORM_CONFIG.forEach(field => {
  const wrapper = document.createElement("div");
  wrapper.className = "field";

  const label = document.createElement("label");
  label.textContent = field.label;

  let input;
  if (field.type === "textarea") {
    input = document.createElement("textarea");
  } else {
    input = document.createElement("input");
    input.type = field.type;
  }

  input.name = field.name;

  if (field.min !== undefined) input.min = field.min;
  if (field.max !== undefined) input.max = field.max;

  wrapper.appendChild(label);
  wrapper.appendChild(input);
  container.appendChild(wrapper);
});
