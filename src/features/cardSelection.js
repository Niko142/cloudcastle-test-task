export const initCardSelection = () => {
  const MAX_ITEMS = 4; // Максимальное количество выбранных элементов

  const itemButtons = document.querySelectorAll(".button");
  let currentItemsNumber = 0; // Текущее количество выбранных элементов

  //   Обновление disabled состояний в зависимости от кол-ва выбранных элементов
  function updateDisabledState() {
    itemButtons.forEach((item) => {
      if (item.classList.contains("button--active")) {
        item.removeAttribute("disabled");
      } else if (currentItemsNumber >= MAX_ITEMS) {
        item.setAttribute("disabled", "");
      } else {
        item.removeAttribute("disabled");
      }
    });
  }

  //   Обработчик клика по карточкам-кнопкам
  function onButtonClick(i) {
    return () => {
      if (itemButtons[i].classList.contains("button--active")) {
        itemButtons[i].classList.remove("button--active");
        currentItemsNumber--;
      } else {
        itemButtons[i].classList.add("button--active");
        currentItemsNumber++;
      }

      updateDisabledState();
    };
  }

  itemButtons.forEach((button, i) => {
    button.addEventListener("click", onButtonClick(i));
  });
};
