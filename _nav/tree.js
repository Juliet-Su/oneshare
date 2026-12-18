// Дерево сторінок навігатора.
//
// Формат сторінки:
// { title: "Назва", path: "тека/файл.html", icon: "home", children: [ ... ] }
//
// path  — завжди шлях від кореня репозиторію (без провідного "./" чи "../").
//         Для розділу всередині сторінки — з якорем: "тека/файл.html#anchor".
// icon  — необов'язково, для верхнього рівня: "home" | "search" | "doc" | "layers".
// children — вкладені сторінки або розділи; показуються з відступом під лінією.
//
// Нова сторінка додається сюди в тому самому кроці, у якому створюється.
window.NAV_TREE = [
  {
    title: "Старт",
    path: "index.html",
    icon: "home"
  },
  {
    title: "Ресерч",
    path: "research/research.html",
    icon: "search",
    children: [
      { title: "Звідки дані", path: "research/research.html#sources" },
      { title: "Конкуренти", path: "research/research.html#competitors" },
      { title: "Бенчмарк", path: "research/research.html#benchmark" },
      { title: "Патерни", path: "research/research.html#patterns" },
      { title: "Висновки", path: "research/research.html#conclusions" },
      { title: "Скріни", path: "research/research.html#screens" }
    ]
  },
  {
    title: "Персони",
    path: "personas.html",
    icon: "layers",
    children: [
      { title: "Картки персон", path: "personas.html#personas" },
      { title: "Ієрархія jobs", path: "personas.html#jobs" },
      { title: "JTBD-матриця", path: "personas.html#matrix" },
      { title: "Ядро MVP", path: "personas.html#mvp" },
      { title: "Невідоме", path: "personas.html#gaps" }
    ]
  }
];
