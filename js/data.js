const EVENT_DATA = [
  /* === ДЕКАБРЬ 2026 (АКТУАЛЬНЫЕ) === */
  {
    "id": "diskretka-kr-2",
    "subject": "diskretka",
    "type": "Контрольная",
    "date": "2026-12-08T10:00:00",
    "active": true,
    "theme": "amber",
    "title": "Дискретная математика",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "8 Декабря" },
      { "label": "Доборы", "value": "15.12 и 22.12", "class": "text-amber-400" },
      { "label": "Формат", "value": "Контрольная работа", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Темы:</strong> Предикаты и кванторы; отображения и отношения; образы и прообразы; бинарные отношения.",
    "files": []
  },
  {
    "id": "proga-kr-3",
    "subject": "proga",
    "type": "Контрольная",
    "date": "2026-12-09T10:00:00",
    "active": true,
    "theme": "emerald",
    "title": "Программирование (Python)",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "9 Декабря (предварительно)" },
      { "label": "Тема", "value": "Циклы", "class": "text-emerald-400" },
      { "label": "Формат", "value": "6 заданий (3 теория + 3 практика)", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Структура работы:</strong> 1) определение; 2) алгоритмы + реализация; 3) определение + программа; 4) последовательность чисел; 5) бесконечная сумма + рек. соотношение полностью; 6) конечная сумма + рек. соотношение части слагаемого.<br><span class='block mt-1 text-gray-400'>В разборе: трассировочная таблица, рек. соотношения, else в циклах, break/continue, флаг, Евклид (НОД/НОК), формула Герона, машинный эпсилон, факторизация, простота числа.</span>",
    "files": [
      {
        "name": "Скачать разбор (.ipynb)",
        "href": "https://drive.google.com/uc?export=download&id=14WVp98Nlmbzz_YKsuX0vMD-gaswqzmTj",
        "directDownload": true,
        "recommended": true
      }
    ]
  },
  {
    "id": "matan-retakes",
    "subject": "matan",
    "type": "Пересдача",
    "date": "2026-12-12T10:00:00",
    "active": true,
    "theme": "purple",
    "title": "Математический анализ",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "12 Декабря (предварительно)", "sub": "Пересдачу КР-1 с 05.12 перенесли на неделю" },
      { "label": "Формат", "value": "Сразу две пересдачи (КР-1 и КР-2)" },
      { "label": "Потолок баллов", "value": "Максимум 75%", "class": "text-amber-400", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Материалы:</strong> Демо-варианты КР-1 и КР-2, а также файл со всеми реальными вариантами первой контрольной.",
    "files": [
      {
        "name": "Демо КР-1 + КР-2",
        "href": "https://drive.google.com/file/d/1rL28FoMPhegyE37RsDj6NsgmR3LChBP6/view?usp=drivesdk",
        "recommended": true
      },
      {
        "name": "Все варианты КР-1",
        "href": "https://drive.google.com/file/d/1c2pdOVwm7mg4C83xUW22KREfY5Bv_0El/view?usp=drivesdk"
      }
    ]
  },
  {
    "id": "matan-kr-3",
    "subject": "matan",
    "type": "Контрольная 3",
    "date": "2026-12-14T10:00:00",
    "active": true,
    "theme": "purple",
    "title": "Математический анализ",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "14 Декабря" },
      { "label": "Статус", "value": "Инфа уточняется", "class": "text-purple-300", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Примечание:</strong> Точной информации по количеству заданий и демо-варианту пока нет. Материалы появятся здесь по мере поступления.",
    "files": []
  },
  {
    "id": "diskretka-dobor-1",
    "subject": "diskretka",
    "type": "Добор",
    "date": "2026-12-15T10:00:00",
    "scheduleOnly": true,
    "active": true,
    "theme": "amber",
    "title": "Дискретная математика",
    "details": [
      { "label": "Дата", "value": "15 Декабря" }
    ],
    "files": []
  },
  {
    "id": "diskretka-dobor-2",
    "subject": "diskretka",
    "type": "Добор",
    "date": "2026-12-22T10:00:00",
    "scheduleOnly": true,
    "active": true,
    "theme": "amber",
    "title": "Дискретная математика",
    "details": [
      { "label": "Дата", "value": "22 Декабря" }
    ],
    "files": []
  },
  {
    "id": "matan-kollok-2",
    "subject": "matan",
    "type": "Коллоквиум 2",
    "date": "2026-12-22T08:50:00",
    "active": true,
    "theme": "purple",
    "title": "Математический анализ",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "22 Декабря", "sub": "Время по группам уточняется" },
      { "label": "С собой", "value": "Паспорт / студак / права" },
      { "label": "Формат", "value": "4 вопроса (без доказательств, с преамбулами)" },
      { "label": "Программа", "value": "8 тем (30 вопросов)", "class": "text-purple-300", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Правила (предварительно):</strong> Опоздание = осечка всей группе. Выходить нельзя. За телефон - удаление. При сомнениях могут спросить по всей программе. Точная разбалловка и перевод в БРС уточняются.<br><span class='block mt-1 text-gray-400'>Разделы: дифференцируемость и производная, параметрические функции, основные теоремы (Ролля, Лагранжа, Коши), формула Тейлора, монотонность, экстремумы, выпуклость и перегибы, асимптоты.</span>",
    "files": [
      {
        "name": "Программа (30 вопр.)",
        "href": "https://drive.google.com/file/d/1UdaD9pdEXgAopIgHGzUGJqRT664EtKQy/view?usp=drivesdk",
        "recommended": true
      }
    ]
  },
  {
    "id": "algem-kollok-2",
    "subject": "algem",
    "type": "Коллоквиум 2",
    "date": null,
    "active": true,
    "theme": "cyan",
    "title": "Алгебра и Геометрия",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "Уточняется", "sub": "Контрольная и коллоквиум - даты уточняются" },
      { "label": "Формат", "value": "Письменно-устный (1 пара)", "class": "text-cyan-400" },
      { "label": "Структура", "value": "5 вопросов (2 с док-вом, 3 без)" },
      { "label": "Максимум", "value": "20 баллов", "class": "text-emerald-400", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Программа (2 раздела, 24 вопроса):</strong> IV. Комплексные числа (7 вопр.: формы, модуль, сопряжение, формулы Эйлера и Муавра, корни n-й степени). V. Многочлены (17 вопр.: степень, деление с остатком, НОД/Евклид, Безу, кратность, разложение над C и R, Виет, Горнер, рац. корни).",
    "files": [
      {
        "name": "Программа (24 вопр.)",
        "href": "https://drive.google.com/file/d/1POU4bgs9GoiMRkj2Fl0kLkb4mfDbwIgZ/view?usp=drivesdk",
        "recommended": true
      }
    ]
  },

  /* === НОЯБРЬ 2026 (АРХИВ) === */
  {
    "id": "matan",
    "subject": "matan",
    "type": "Коллоквиум 1",
    "date": "2026-11-10T08:50:00",
    "active": true,
    "theme": "purple",
    "title": "Математический анализ",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "10 Ноября", "sub": "ММ-1: 8:50 | ММ-2: 9:50 | ММ-3: 10:40" },
      { "label": "Формат", "value": "4 вопроса (30 мин)" },
      { "label": "Структура", "value": "Без доказательств (с преамбулами)" },
      { "label": "Для зачета", "value": "10 баллов (11 БРС)", "class": "text-emerald-400", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Строгие правила:</strong> С собой паспорт/студак. Опоздание = осечка группе. Выходить нельзя. За телефон - удаление. Программа: 11 тем (39 вопросов).",
    "files": [
      { "name": "Шпора", "href": "https://drive.google.com/file/d/15_DR84ognN2g6O5Ee6FokBfqKPBMLA-Y/view?usp=drive_link" },
      { "name": "Шпора +", "href": "https://drive.google.com/file/d/1QBHSBJ9bVlpnN6DkQNQ04JAuThn0IPPP/view?usp=drive_link" },
      { "name": "Конспект", "href": "https://drive.google.com/file/d/153Jf6syeuCnlYMmEBNVYJ2FYCDwAQ9Wb/view?usp=drive_link" },
      { "name": "Письм. конспект", "href": "https://drive.google.com/file/d/1JR7kVYlZXBdkjGcai3FSmogU_2ss0Pbp/view?usp=drive_link" },
      { "name": "Методичка", "href": "https://drive.google.com/file/d/1wuOixnUVgd2O9NSRkapuTiIpf5Ni_y0S/view?usp=drive_link", "recommended": true },
      { "name": "Темы (39 вопр.)", "href": "https://drive.google.com/file/d/17Z5CqZPjn592K7tg13RGIiRnxi_2YOkY/view?usp=drive_link" }
    ]
  },
  {
    "id": "proga-kr",
    "subject": "proga",
    "type": "Контрольная",
    "date": "2026-11-11T08:00:00",
    "active": true,
    "theme": "emerald",
    "title": "Программирование",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "11 Ноября" },
      { "label": "Формат", "value": "7 заданий" },
      { "label": "Темы", "value": "Логика, условия, тернарники", "class": "text-emerald-400" },
      { "label": "Ограничения", "value": "Строго по ТЗ", "class": "text-amber-400", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Структура (7 задач):</strong> 1) Упрощение логики; 2) Составная логика без range/all/any; 3) Трассировочные таблицы; 4) Условие по графику (вложенные); 5) Точка отрезку (строго через all()); 6) Один тернарник (8-ричная система); 7) Формула без max/min и без тернарника.",
    "files": [
      { "name": "Демо-вариант КР", "href": "https://drive.google.com/file/d/1IWSzHCTVn5ntRNmSTeEB8HI8VjNMvKOg/view?usp=drive_link", "recommended": true }
    ]
  },
  {
    "id": "algem",
    "subject": "algem",
    "type": "Коллоквиум 1",
    "date": "2026-11-13T10:00:00",
    "active": true,
    "theme": "cyan",
    "title": "Алгебра и Геометрия",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "13 Ноября", "sub": "Время: 1 пара" },
      { "label": "Формат", "value": "Письменно-устный", "class": "text-cyan-400" },
      { "label": "Структура", "value": "5 вопросов (2 с док-вом, 3 без)" },
      { "label": "Максимум", "value": "20 баллов", "class": "text-emerald-400", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Аудитории:</strong> Часть 1 (ММ-1 полностью + 12 чел. ММ-2) - ауд. 311. Часть 2 (остальные ММ-2 + ММ-3) - уточняется.",
    "files": [
      { "name": "Шпора", "href": "https://drive.google.com/file/d/1ZfgmlAmq2q1ckQuEoSxVJIM0tzJU7RWd/view?usp=drive_link" },
      { "name": "Шпора +", "href": "https://drive.google.com/file/d/1nxM7bHjIJvpwCqjX3txOsPVXCdPkjffv/view?usp=drivesdk" },
      { "name": "Конспект", "href": "https://drive.google.com/file/d/1aAX1u6KIUDjG6W8ZatpbrG-FKxwJ4s8F/view?usp=drive_link" },
      { "name": "Письм. конспект", "href": "https://drive.google.com/file/d/1zY_EBnrpxiS1ZTVMLHFOHjRHnKNQC5Ua/view?usp=drive_link" },
      { "name": "Методичка", "href": "https://drive.google.com/file/d/1zyNttCjO56URttmQECTKlAbdr2ZUxkVg/view?usp=drivesdk", "recommended": true },
      { "name": "Темы", "href": "https://drive.google.com/file/d/1JFiZ9jR6kfGsHfHMFIVET3kmAT5jOoEE/view?usp=drive_link" }
    ]
  },
  {
    "id": "matan-kr",
    "subject": "matan",
    "type": "Контрольная 2",
    "date": "2026-11-16T08:00:00",
    "active": true,
    "theme": "purple",
    "title": "Математический анализ",
    "tgLink": "https://t.me/+r4aFXNhfIe02Y2Ji",
    "details": [
      { "label": "Дата", "value": "16 Ноября" },
      { "label": "Формат", "value": "8 заданий" },
      { "label": "Развесовка", "value": "2+1+2+2+2+2+2+2" },
      { "label": "Максимум", "value": "15 баллов", "class": "text-emerald-400", "borderNone": true }
    ],
    "rules": "<strong class='block mb-1'>Структура работы:</strong> №1 - исследование на непрерывность, точки разрыва и их род. №2-8 - вычисление пределов (многочлены, корни, показательно-степенные, тригонометрия).",
    "files": [
      { "name": "Демо-вариант КР", "href": "https://drive.google.com/file/d/1NO2fGy34ebT9mIW3TGmC-FJhjQCXTtr5/view?usp=drive_link", "recommended": true }
    ]
  }
];
