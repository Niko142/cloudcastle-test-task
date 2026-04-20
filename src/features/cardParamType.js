// Конфигурация параметров в зависимости от названия
const PARAM_TYPE_COLORS = {
  Снаряжение: "#be955b",
  Реликвия: "#219653",
};

export const initCardParamType = () => {
  const paramElements = document.querySelectorAll(".params_type");

  paramElements.forEach((el) => {
    const type = el.textContent.trim();

    const currentColor = PARAM_TYPE_COLORS[type];

    if (currentColor) {
      el.style.color = currentColor;
    }
  });
};
