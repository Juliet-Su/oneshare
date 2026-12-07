// Дерево сторінок навігатора.
// Формат гілки:
// { branch: "Назва гілки", pages: [ page, page, ... ] }
// Формат сторінки:
// { title: "Назва сторінки", path: "тека/файл.html", children: [ page, ... ] }
// path — завжди шлях від кореня репозиторію (без провідного "./" чи "../").
// Гілка додається в цей масив разом зі своєю першою сторінкою —
// порожніх гілок тут не буває.
window.NAV_TREE = [
  {
    branch: "Ресерч",
    pages: [
      {
        title: "Research",
        path: "research/research.html",
        children: [
          { title: "Звідки дані", path: "research/research.html#sources" },
          {
            title: "1. Конкуренти",
            path: "research/research.html#competitors",
            children: [
              { title: "Матриця", path: "research/research.html#matrix" },
              { title: "Патерни ринку", path: "research/research.html#patterns-market" },
              { title: "Відмінності", path: "research/research.html#differences" }
            ]
          },
          {
            title: "2. Бенчмарк",
            path: "research/research.html#benchmark",
            children: [
              { title: "Вимір", path: "research/research.html#dimension" },
              { title: "Оцінка", path: "research/research.html#scores" },
              { title: "Три механізми", path: "research/research.html#mechanisms" }
            ]
          },
          { title: "3. Патерни", path: "research/research.html#patterns" },
          { title: "4. Висновки", path: "research/research.html#conclusions" },
          { title: "Скріни", path: "research/research.html#screens" }
        ]
      }
    ]
  }
];
