(() => {
  'use strict';

  // ---------- Texts ----------
  const T = {
    en: {
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      daysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      longDate: d => `${T.en.months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
      dayDate: d => `${T.en.days[dow(d)]}, ${T.en.months[d.getMonth()].slice(0, 3)} ${d.getDate()}`,
      month: 'Month', week: 'Week', day: 'Day', today: 'Today',
      projects: "Today's tasks", hours24: '24 hours', start: 'START', stop: 'STOP',
      startTimer: 'Start timer', stopTimer: 'Stop timer',
      lunch: 'Lunch', everyDay: 'Every day', color: 'Project color',
      titlePh: 'Project name', projPick: 'Existing projects', addToDial: 'Task done', planRecorded: 'Recorded as done:', addTime: 'Add time', removeTime: 'Remove this time',
      add: 'Add Event', save: 'Save', del: 'Delete', cancel: 'Cancel', dup: 'Duplicate', total: 'Hours',
      more: n => `${n} more`,
      badTime: 'Check the time', badTimeBody: 'The end must be later than the start.',
      notifNone: 'Notifications unavailable', notifNoneBody: 'This browser does not support system notifications.',
      notifOff: 'Notifications off', notifBlocked: 'Notifications blocked', notifBlockedBody: 'Allow notifications for this site in your browser settings.',
      notifOn: 'Notifications on', notifOnBody: m => `I will remind you ${m} min before each event.`,
      inMin: m => `In ${m} min`, startsNow: 'Starting now', bell: 'Event notifications',
      appName: 'Account',
      planner: 'Planner', planEmpty: 'Plan your projects', planCount: n => (n === 1 ? '1 project' : n + ' projects'),
      planHelp: 'Days: the planner works on the project every working day between the start and the deadline: Easy 1 h a day, Medium 2 h, Hard 3 h. Hours: a short task at an exact time.',
      planOver: 'The deadline has passed',
      planStart: 'Start', planDate: 'Date', planDur: 'Duration', planMode: 'Planning mode', modeDays: 'Days', modeHours: 'Hours',
      planLunch: 'Lunch break', planFixed: 'Scheduled', planPast: 'This time has already passed',
      planWork: 'Working time', planFrom: 'From', planTo: 'To', planBlock: 'Focus block', planGap: 'Break', noBreak: 'No break', h: 'h', min: ' min',
      planProjectsTitle: 'Projects', planName: 'Project', planHours: 'Hours', planDeadline: 'Deadline', planDiff: 'Difficulty', diff: ['Easy', 'Medium', 'Hard'],
      planAddTask: 'Add project', removeTask: 'Remove project', planClear: 'Clear plan', planRun: 'Save', planSaved: 'Plan saved',
      planStats: 'Statistics', stWorked: 'Worked', stAhead: 'Still planned', stCount: 'Projects', stAvg: 'Per working day',
      stVs: (d, m) => `${d} vs ${T.en.months[m]}`, stByDay: 'Hours by day', stMonth: 'Projects this month', stAll: 'All projects',
      stActivity: 'Activity', stWeeks: 'last 26 weeks', stEmpty: 'Nothing in the calendar for this month yet.', stNoData: 'Projects from the calendar will be collected here.',
      stDone: 'done', stPlanned: 'planned', stInPlan: 'In plan · deadline', stFinished: 'Finished', stUntil: 'Until', stOf: 'of',
      stBest: 'Busiest day', stStreak: 'Working days in a row', stWeekday: 'Strongest weekday', stLess: 'Less', stMore: 'More',
      stDaysLeft: n => (n === 0 ? 'today' : n === 1 ? '1 day left' : n + ' days left'), stDays: n => (n === 1 ? '1 day' : n + ' days'),
      planSchedule: 'Working hours', planUsual: 'Usual hours', planBreaks: 'Focus and breaks', planReset: 'Back to the usual hours',
      planNoTasks: 'No projects yet. Add the first one.', planNone: 'Add a project with a name and dates first.',
      planNeed: 'To do', planFree: 'free before the last deadline', planDone: 'done', planLeft: 'left',
      planFits: 'Fits', planEnds: 'finishes', planAllDone: 'Nothing left to plan',
      planShort: h => 'Not enough time: ' + h + ' will not fit before the deadline',
      planMade: (b, d) => 'Planned ' + b + (b === 1 ? ' block' : ' blocks') + ' over ' + d + (d === 1 ? ' day' : ' days'), syncLocal: 'This device only',
      accTitle: 'Account', accIn: 'Sign in with Google', accOut: 'Sign out', accAs: 'Signed in as', close: 'Close',
      accHelp: 'Sign in with your Google account to keep the calendar in the cloud and open it on any device.',
      accNoConfig: 'Cloud sign-in is not set up yet.', accErrLoad: 'could not load the cloud library',
      accIsOff: 'Not signed in', accIsOk: 'Synced', accIsBusy: 'Syncing…', accIsError: 'Sync failed',
      accShare: 'View access', accShareHelp: 'People with these Google emails can open your calendar by the link. They can only look.',
      accMailPh: 'name@gmail.com', accAdd: 'Add', accCopy: 'Copy link', accCopied: 'Link copied', accRemove: 'Remove access',
      accNone: 'Nobody has access yet.', accBadMail: 'Enter a full email address', accHas: 'This email is already in the list',
      accOwn: 'This is your own email', accSaved: 'Access saved', accGone: 'Access removed',
      invSending: 'Sending the invitation…', invSent: m => 'Invitation sent to ' + m, invFailed: 'Access saved, but the invitation was not sent',
      pOnline: 'Online now', pOffline: 'Offline', pNever: 'Has not opened it yet', pSeen: when => 'Last visit: ' + when,
      ownOn: 'Own calendar: allowed', ownOff: 'Allow their own calendar', ownTag: 'own calendar', ownGranted: 'Own calendar allowed', ownRevoked: 'Own calendar switched off',
      accNoOwn: 'No cloud calendar for this account: kept on this device only', menuMine: 'My calendar',
      pShowLog: 'Show the visits', pWeek: 'Last 7 days', pVisits: n => n + (n === 1 ? ' visit' : ' visits'), pNoLog: 'No visits in the last 7 days.', pNow: 'now', hShort: 'h',
      ntfTitle: 'Notifications and sounds', ntfSys: 'System notifications', ntfSysHelp: 'Windows pop-ups while the calendar is open, in a tab or as an installed app.',
      ntfLead: 'Remind before a block', ntfVol: 'Volume', ntfSticky: 'Keep on screen until I click', ntfEvents: 'What to notify about', ntfPlay: 'Listen',
      ntfInstall: 'Install as an app', ntfInstallHelp: 'Installed, it opens in its own window and reminds you while it is running.',
      alertNames: { remind: 'Before a block', start: 'Block starts', end: 'Block ends', lunch: 'Lunch', dayEnd: 'End of the working day', timer: 'Timer Start / Stop', visit: 'Invited person is online' },
      sounds: { chime: 'Chime', bell: 'Bell', marimba: 'Marimba', ping: 'Ping', pulse: 'Pulse', alarm: 'Alarm', none: 'No sound' },
      aStart: 'Time to start', aEnd: 'Finished', aLunch: 'Lunch time', aDayEnd: 'The working day is over', aDayEndBody: 'Good job. Time to rest.', aVisit: 'Your calendar is being viewed',
      planAfter: h => 'Not ready by the handover: ' + h + ' is after 11:00 on the deadline day',
      breakLabel: 'Break', breakName: 'Break', planEve: h => h + ' in the evening, after working hours',
      planNoMove: d => 'Handed over on ' + d + ' by 11:00: this block cannot be put later',
      planAuto: 'First free time', planNoRoom: 'No free time on that day', planDurTip: 'Type your own: 2, 1.5, 1:30 or 20m',
      planHoursAuto: 'Count the hours from the difficulty again', planDueTip: 'The day the project is handed over: on that day it is planned for the morning, until 11:00',
      stColName: 'Project', stColStart: 'Start', stColEnd: 'End', stColHours: 'Spent',
      stTasks: 'Current tasks', stNoTasks: 'No tasks in the plan.', stDue: d => 'Deadline ' + d + ', work until 11:00', stOverdue: 'overdue',
      tabCal: 'Calendar', tabTimer: 'Timer',
      menuLang: 'Language', menu: 'Menu', menuNotif: 'Notifications', menuAccess: 'Add a person', on: 'On', off: 'Off',
      accInvite: 'Send the invitation', invSubject: 'Access to my work calendar',
      invBody: (link, mail, name, mine) => `Hello!\n\nI have given you view access to my work calendar.\n\nOpen it here: ${link}\nSign in with this Google account: ${mail}${mine ? '\n\nYou can also keep your own calendar here: ' + mine : ''}\n\n${name}`,
      viewOnly: 'View only', gateTitle: 'Designer Desk', gateSignIn: 'Sign in with the Google account that was given access.',
      gateLoading: 'Opening the calendar…', gateDenied: m => 'No access for ' + m + '. Ask the owner to add this email.',
      gateError: 'Could not open the calendar. Try again later.', gateOther: 'Use another account',
    },
    uk: {
      months: ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'],
      monthsGen: ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'],
      days: ['Понеділок', 'Вівторок', 'Середа', 'Четвер', 'Пʼятниця', 'Субота', 'Неділя'],
      daysShort: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
      longDate: d => `${d.getDate()} ${T.uk.monthsGen[d.getMonth()]} ${d.getFullYear()}`,
      dayDate: d => `${T.uk.days[dow(d)]}, ${d.getDate()} ${T.uk.monthsGen[d.getMonth()]}`,
      month: 'Місяць', week: 'Тиждень', day: 'День', today: 'Сьогодні',
      projects: 'Задачі на день', hours24: '24 години', start: 'СТАРТ', stop: 'СТОП',
      startTimer: 'Запустити таймер', stopTimer: 'Зупинити таймер',
      lunch: 'Обід', everyDay: 'Щодня', color: 'Колір проєкту',
      titlePh: 'Назва проєкту', projPick: 'Наявні проєкти', addToDial: 'Задачу виконано', planRecorded: 'Записано як виконане:', addTime: 'Додати час', removeTime: 'Прибрати цей час',
      add: 'Додати подію', save: 'Зберегти', del: 'Видалити', cancel: 'Скасувати', dup: 'Дублювати', total: 'Годин',
      more: n => `ще ${n}`,
      badTime: 'Перевірте час', badTimeBody: 'Кінець має бути пізніше за початок.',
      notifNone: 'Сповіщення недоступні', notifNoneBody: 'Цей браузер не підтримує системні сповіщення.',
      notifOff: 'Сповіщення вимкнено', notifBlocked: 'Сповіщення заблоковано', notifBlockedBody: 'Дозвольте сповіщення для цього сайту в налаштуваннях браузера.',
      notifOn: 'Сповіщення увімкнено', notifOnBody: m => `Нагадаю за ${m} хв до початку кожної події.`,
      inMin: m => `Через ${m} хв`, startsNow: 'Починається зараз', bell: 'Сповіщення про події',
      appName: 'Акаунт',
      planner: 'Планувальник', planEmpty: 'Розпланувати проєкти',
      planCount: n => n + (n % 10 === 1 && n % 100 !== 11 ? ' проєкт' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' проєкти' : ' проєктів'),
      planHelp: 'Дні: планувальник ставить роботу над проєктом на кожен робочий день між початком і дедлайном: Легко 1 год на день, Середньо 2, Важко 3. Години: коротке завдання на точний час.',
      planOver: 'Дедлайн уже минув',
      planStart: 'Початок', planDate: 'Дата', planDur: 'Тривалість', planMode: 'Режим планування', modeDays: 'Дні', modeHours: 'Години',
      planLunch: 'Обідня перерва', planFixed: 'Заплановано', planPast: 'Цей час уже минув',
      planWork: 'Робочий час', planFrom: 'З', planTo: 'До', planBlock: 'Блок роботи', planGap: 'Перерва', noBreak: 'Без перерви', h: ' год', min: ' хв',
      planProjectsTitle: 'Проєкти', planName: 'Проєкт', planHours: 'Години', planDeadline: 'Дедлайн', planDiff: 'Складність', diff: ['Легко', 'Середньо', 'Важко'],
      planAddTask: 'Додати проєкт', removeTask: 'Прибрати проєкт', planClear: 'Очистити план', planRun: 'Зберегти', planSaved: 'План збережено',
      planStats: 'Статистика', stWorked: 'Відпрацьовано', stAhead: 'Ще заплановано', stCount: 'Проєктів', stAvg: 'За робочий день',
      stVs: (d, m) => `${d} проти ${T.uk.monthsGen[m]}`, stByDay: 'Години по днях', stMonth: 'Проєкти за місяць', stAll: 'Усі проєкти',
      stActivity: 'Активність', stWeeks: 'останні 26 тижнів', stEmpty: 'За цей місяць у календарі ще нічого немає.', stNoData: 'Тут збиратимуться проєкти з календаря.',
      stDone: 'зроблено', stPlanned: 'заплановано', stInPlan: 'У плані · дедлайн', stFinished: 'Завершено', stUntil: 'До', stOf: 'з',
      stBest: 'Найзавантаженіший день', stStreak: 'Робочих днів поспіль', stWeekday: 'Найсильніший день тижня', stLess: 'Менше', stMore: 'Більше',
      stDaysLeft: n => (n === 0 ? 'сьогодні' : 'ще ' + T.uk.stDays(n)),
      stDays: n => n + (n % 10 === 1 && n % 100 !== 11 ? ' день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' дні' : ' днів'),
      planSchedule: 'Робочі години', planUsual: 'Звичайний графік', planBreaks: 'Блоки й перерви', planReset: 'Повернути звичайний графік',
      planNoTasks: 'Проєктів ще немає. Додайте перший.', planNone: 'Спершу додайте проєкт з назвою й датами.',
      planNeed: 'Залишилось', planFree: 'вільно до останнього дедлайну', planDone: 'зроблено', planLeft: 'залишилось',
      planFits: 'Вміщається', planEnds: 'завершення', planAllDone: 'Більше нічого планувати',
      planShort: h => 'Не вистачає часу: ' + h + ' не вміщається до дедлайну',
      planMade: (b, d) => 'Заплановано блоків: ' + b + ', днів: ' + d, syncLocal: 'Лише цей пристрій',
      accTitle: 'Акаунт', accIn: 'Увійти через Google', accOut: 'Вийти', accAs: 'Ви ввійшли як', close: 'Закрити',
      accHelp: 'Увійдіть через Google-акаунт, щоб календар зберігався в хмарі й відкривався на будь-якому пристрої.',
      accShare: 'Доступ для перегляду', accShareHelp: 'Люди з цими Google-поштами можуть відкрити ваш календар за посиланням. Лише перегляд.',
      accMailPh: 'name@gmail.com', accAdd: 'Додати', accCopy: 'Скопіювати посилання', accCopied: 'Посилання скопійовано', accRemove: 'Забрати доступ',
      accNone: 'Доступу ще ні в кого немає.', accBadMail: 'Введіть повну адресу пошти', accHas: 'Ця пошта вже є у списку',
      accOwn: 'Це ваша власна пошта', accSaved: 'Доступ збережено', accGone: 'Доступ забрано',
      invSending: 'Надсилаю запрошення…', invSent: m => 'Запрошення надіслано на ' + m, invFailed: 'Доступ збережено, але запрошення не надіслано',
      pOnline: 'Зараз онлайн', pOffline: 'Офлайн', pNever: 'Ще не відкривали', pSeen: when => 'Останній візит: ' + when,
      ownOn: 'Власний календар: дозволено', ownOff: 'Дозволити власний календар', ownTag: 'власний календар', ownGranted: 'Власний календар дозволено', ownRevoked: 'Власний календар вимкнено',
      accNoOwn: 'Для цього акаунта немає хмарного календаря: лише на цьому пристрої', menuMine: 'Мій календар',
      pShowLog: 'Показати візити', pWeek: 'Останні 7 днів', pVisits: n => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'візит' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'візити' : 'візитів'), pNoLog: 'За останні 7 днів візитів не було.', pNow: 'зараз', hShort: 'год',
      ntfTitle: 'Сповіщення і звуки', ntfSys: 'Системні сповіщення', ntfSysHelp: 'Вікна Windows, поки календар відкритий: у вкладці або як встановлений застосунок.',
      ntfLead: 'Нагадати перед блоком', ntfVol: 'Гучність', ntfSticky: 'Не зникати, доки не натисну', ntfEvents: 'Про що сповіщати', ntfPlay: 'Прослухати',
      ntfInstall: 'Встановити як застосунок', ntfInstallHelp: 'Встановлений, він відкривається окремим вікном і нагадує, поки запущений.',
      alertNames: { remind: 'Перед блоком', start: 'Початок блоку', end: 'Кінець блоку', lunch: 'Обід', dayEnd: 'Кінець робочого дня', timer: 'Таймер Старт / Стоп', visit: 'Запрошена людина онлайн' },
      sounds: { chime: 'Chime', bell: 'Bell', marimba: 'Marimba', ping: 'Ping', pulse: 'Pulse', alarm: 'Alarm', none: 'Без звуку' },
      aStart: 'Час починати', aEnd: 'Завершено', aLunch: 'Час обідати', aDayEnd: 'Робочий день закінчився', aDayEndBody: 'Гарна робота. Час відпочити.', aVisit: 'Ваш календар переглядають',
      planAfter: h => 'Не встигає до здачі: ' + h + ' стоїть після 11:00 у день дедлайну',
      breakLabel: 'Перерва', breakName: 'Перерва', planEve: h => h + ' увечері, після робочих годин',
      planNoMove: d => 'Здача ' + d + ' до 11:00: цей блок не можна поставити пізніше',
      planAuto: 'Перший вільний час', planNoRoom: 'Цього дня немає вільного часу', planDurTip: 'Введіть своє: 2, 1,5, 1:30 або 20хв',
      planHoursAuto: 'Знову рахувати години зі складності', planDueTip: 'День здачі проєкту: цього дня робота над ним планується на ранок, до 11:00',
      stColName: 'Проєкт', stColStart: 'Початок', stColEnd: 'Кінець', stColHours: 'Витрачено',
      stTasks: 'Актуальні задачі', stNoTasks: 'У плані немає задач.', stDue: d => 'Дедлайн ' + d + ', робота до 11:00', stOverdue: 'прострочено',
      tabCal: 'Календар', tabTimer: 'Таймер',
      menuLang: 'Мова', menu: 'Меню', menuNotif: 'Сповіщення', menuAccess: 'Додати людину', on: 'Увімк.', off: 'Вимк.',
      accInvite: 'Надіслати запрошення', invSubject: 'Доступ до мого робочого календаря',
      invBody: (link, mail, name, mine) => `Вітаю!\n\nЯ надав вам доступ на перегляд мого робочого календаря.\n\nВідкрити: ${link}\nУвійдіть через цей Google-акаунт: ${mail}${mine ? '\n\nВи також можете вести власний календар тут: ' + mine : ''}\n\n${name}`,
      viewOnly: 'Лише перегляд', gateTitle: 'Designer Desk', gateSignIn: 'Увійдіть через Google-акаунт, якому надали доступ.',
      gateLoading: 'Відкриваю календар…', gateDenied: m => 'Немає доступу для ' + m + '. Попросіть власника додати цю пошту.',
      gateError: 'Не вдалося відкрити календар. Спробуйте пізніше.', gateOther: 'Інший акаунт',
      accNoConfig: 'Вхід у хмару ще не налаштовано.', accErrLoad: 'не вдалося завантажити хмарну бібліотеку',
      accIsOff: 'Ви не ввійшли', accIsOk: 'Синхронізовано', accIsBusy: 'Синхронізація…', accIsError: 'Помилка синхронізації',
    },
    ru: {
      months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
      monthsGen: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
      days: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
      daysShort: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      longDate: d => `${d.getDate()} ${T.ru.monthsGen[d.getMonth()]} ${d.getFullYear()}`,
      dayDate: d => `${T.ru.days[dow(d)]}, ${d.getDate()} ${T.ru.monthsGen[d.getMonth()]}`,
      month: 'Месяц', week: 'Неделя', day: 'День', today: 'Сегодня',
      projects: 'Задачи на день', hours24: '24 часа', start: 'СТАРТ', stop: 'СТОП',
      startTimer: 'Запустить таймер', stopTimer: 'Остановить таймер',
      lunch: 'Обед', everyDay: 'Каждый день', color: 'Цвет проекта',
      titlePh: 'Название проекта', projPick: 'Существующие проекты', addToDial: 'Задача выполнена', planRecorded: 'Записано как выполненное:', addTime: 'Добавить время', removeTime: 'Убрать это время',
      add: 'Добавить событие', save: 'Сохранить', del: 'Удалить', cancel: 'Отмена', dup: 'Дублировать', total: 'Часов',
      more: n => `ещё ${n}`,
      badTime: 'Проверьте время', badTimeBody: 'Конец должен быть позже начала.',
      notifNone: 'Уведомления недоступны', notifNoneBody: 'Этот браузер не поддерживает системные уведомления.',
      notifOff: 'Уведомления выключены', notifBlocked: 'Уведомления заблокированы', notifBlockedBody: 'Разрешите уведомления для этого сайта в настройках браузера.',
      notifOn: 'Уведомления включены', notifOnBody: m => `Напомню за ${m} мин до начала каждого события.`,
      inMin: m => `Через ${m} мин`, startsNow: 'Начинается сейчас', bell: 'Уведомления о событиях',
      appName: 'Аккаунт',
      planner: 'Планировщик', planEmpty: 'Распланировать проекты',
      planCount: n => n + (n % 10 === 1 && n % 100 !== 11 ? ' проект' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' проекта' : ' проектов'),
      planHelp: 'Дни: планировщик ставит работу над проектом на каждый рабочий день между началом и дедлайном: Легко 1 ч в день, Средне 2, Сложно 3. Часы: короткая задача на точное время.',
      planOver: 'Дедлайн уже прошёл',
      planStart: 'Начало', planDate: 'Дата', planDur: 'Длительность', planMode: 'Режим планирования', modeDays: 'Дни', modeHours: 'Часы',
      planLunch: 'Обеденный перерыв', planFixed: 'Запланировано', planPast: 'Это время уже прошло',
      planWork: 'Рабочее время', planFrom: 'С', planTo: 'До', planBlock: 'Блок работы', planGap: 'Перерыв', noBreak: 'Без перерыва', h: ' ч', min: ' мин',
      planProjectsTitle: 'Проекты', planName: 'Проект', planHours: 'Часы', planDeadline: 'Дедлайн', planDiff: 'Сложность', diff: ['Легко', 'Средне', 'Сложно'],
      planAddTask: 'Добавить проект', removeTask: 'Убрать проект', planClear: 'Очистить план', planRun: 'Сохранить', planSaved: 'План сохранён',
      planStats: 'Статистика', stWorked: 'Отработано', stAhead: 'Ещё запланировано', stCount: 'Проектов', stAvg: 'За рабочий день',
      stVs: (d, m) => `${d} против ${T.ru.monthsGen[m]}`, stByDay: 'Часы по дням', stMonth: 'Проекты за месяц', stAll: 'Все проекты',
      stActivity: 'Активность', stWeeks: 'последние 26 недель', stEmpty: 'За этот месяц в календаре пока ничего нет.', stNoData: 'Здесь будут собираться проекты из календаря.',
      stDone: 'сделано', stPlanned: 'запланировано', stInPlan: 'В плане · дедлайн', stFinished: 'Завершено', stUntil: 'До', stOf: 'из',
      stBest: 'Самый загруженный день', stStreak: 'Рабочих дней подряд', stWeekday: 'Самый сильный день недели', stLess: 'Меньше', stMore: 'Больше',
      stDaysLeft: n => (n === 0 ? 'сегодня' : 'ещё ' + T.ru.stDays(n)),
      stDays: n => n + (n % 10 === 1 && n % 100 !== 11 ? ' день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' дня' : ' дней'),
      planSchedule: 'Рабочие часы', planUsual: 'Обычный график', planBreaks: 'Блоки и перерывы', planReset: 'Вернуть обычный график',
      planNoTasks: 'Проектов пока нет. Добавьте первый.', planNone: 'Сначала добавьте проект с названием и датами.',
      planNeed: 'Осталось', planFree: 'свободно до последнего дедлайна', planDone: 'сделано', planLeft: 'осталось',
      planFits: 'Помещается', planEnds: 'завершение', planAllDone: 'Больше нечего планировать',
      planShort: h => 'Не хватает времени: ' + h + ' не помещается до дедлайна',
      planMade: (b, d) => 'Запланировано блоков: ' + b + ', дней: ' + d, syncLocal: 'Только это устройство',
      accTitle: 'Аккаунт', accIn: 'Войти через Google', accOut: 'Выйти', accAs: 'Вы вошли как', close: 'Закрыть',
      accHelp: 'Войдите через Google-аккаунт, чтобы календарь хранился в облаке и открывался на любом устройстве.',
      accShare: 'Доступ для просмотра', accShareHelp: 'Люди с этими Google-почтами могут открыть ваш календарь по ссылке. Только просмотр.',
      accMailPh: 'name@gmail.com', accAdd: 'Добавить', accCopy: 'Скопировать ссылку', accCopied: 'Ссылка скопирована', accRemove: 'Забрать доступ',
      accNone: 'Доступа пока ни у кого нет.', accBadMail: 'Введите полный адрес почты', accHas: 'Эта почта уже есть в списке',
      accOwn: 'Это ваша собственная почта', accSaved: 'Доступ сохранён', accGone: 'Доступ забран',
      invSending: 'Отправляю приглашение…', invSent: m => 'Приглашение отправлено на ' + m, invFailed: 'Доступ сохранён, но приглашение не отправлено',
      pOnline: 'Сейчас онлайн', pOffline: 'Офлайн', pNever: 'Ещё не открывали', pSeen: when => 'Последний визит: ' + when,
      ownOn: 'Свой календарь: разрешён', ownOff: 'Разрешить свой календарь', ownTag: 'свой календарь', ownGranted: 'Свой календарь разрешён', ownRevoked: 'Свой календарь выключен',
      accNoOwn: 'Для этого аккаунта нет облачного календаря: только на этом устройстве', menuMine: 'Мой календарь',
      pShowLog: 'Показать визиты', pWeek: 'Последние 7 дней', pVisits: n => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? 'визит' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'визита' : 'визитов'), pNoLog: 'За последние 7 дней визитов не было.', pNow: 'сейчас', hShort: 'ч',
      ntfTitle: 'Уведомления и звуки', ntfSys: 'Системные уведомления', ntfSysHelp: 'Окна Windows, пока календарь открыт: во вкладке или как установленное приложение.',
      ntfLead: 'Напомнить перед блоком', ntfVol: 'Громкость', ntfSticky: 'Не исчезать, пока не нажму', ntfEvents: 'О чём уведомлять', ntfPlay: 'Прослушать',
      ntfInstall: 'Установить как приложение', ntfInstallHelp: 'Установленное, оно открывается отдельным окном и напоминает, пока запущено.',
      alertNames: { remind: 'Перед блоком', start: 'Начало блока', end: 'Конец блока', lunch: 'Обед', dayEnd: 'Конец рабочего дня', timer: 'Таймер Старт / Стоп', visit: 'Приглашённый человек онлайн' },
      sounds: { chime: 'Chime', bell: 'Bell', marimba: 'Marimba', ping: 'Ping', pulse: 'Pulse', alarm: 'Alarm', none: 'Без звука' },
      aStart: 'Пора начинать', aEnd: 'Завершено', aLunch: 'Время обеда', aDayEnd: 'Рабочий день закончился', aDayEndBody: 'Хорошая работа. Пора отдохнуть.', aVisit: 'Ваш календарь просматривают',
      planAfter: h => 'Не успевает к сдаче: ' + h + ' стоит после 11:00 в день дедлайна',
      breakLabel: 'Перерыв', breakName: 'Перерыв', planEve: h => h + ' вечером, после рабочих часов',
      planNoMove: d => 'Сдача ' + d + ' до 11:00: этот блок нельзя поставить позже',
      planAuto: 'Первое свободное время', planNoRoom: 'В этот день нет свободного времени', planDurTip: 'Введите своё: 2, 1,5, 1:30 или 20мин',
      planHoursAuto: 'Снова считать часы по сложности', planDueTip: 'День сдачи проекта: в этот день работа над ним планируется на утро, до 11:00',
      stColName: 'Проект', stColStart: 'Начало', stColEnd: 'Конец', stColHours: 'Потрачено',
      stTasks: 'Актуальные задачи', stNoTasks: 'В плане нет задач.', stDue: d => 'Дедлайн ' + d + ', работа до 11:00', stOverdue: 'просрочено',
      tabCal: 'Календарь', tabTimer: 'Таймер',
      menuLang: 'Язык', menu: 'Меню', menuNotif: 'Уведомления', menuAccess: 'Добавить человека', on: 'Вкл.', off: 'Выкл.',
      accInvite: 'Отправить приглашение', invSubject: 'Доступ к моему рабочему календарю',
      invBody: (link, mail, name, mine) => `Здравствуйте!\n\nЯ дал вам доступ на просмотр моего рабочего календаря.\n\nОткрыть: ${link}\nВойдите через этот Google-аккаунт: ${mail}${mine ? '\n\nВы также можете вести свой календарь здесь: ' + mine : ''}\n\n${name}`,
      viewOnly: 'Только просмотр', gateTitle: 'Designer Desk', gateSignIn: 'Войдите через Google-аккаунт, которому дали доступ.',
      gateLoading: 'Открываю календарь…', gateDenied: m => 'Нет доступа для ' + m + '. Попросите владельца добавить эту почту.',
      gateError: 'Не удалось открыть календарь. Попробуйте позже.', gateOther: 'Другой аккаунт',
      accNoConfig: 'Вход в облако ещё не настроен.', accErrLoad: 'не удалось загрузить облачную библиотеку',
      accIsOff: 'Вы не вошли', accIsOk: 'Синхронизировано', accIsBusy: 'Синхронизация…', accIsError: 'Ошибка синхронизации',
    },
  };

  // Project colours: `soft` fills the calendar block, `arc` draws the dial line.
  const PALETTE = [
    { id: 'blue', soft: '#b8d8fc', arc: '#4c8df6' },
    { id: 'yellow', soft: '#fcd68b', arc: '#f6a723' },
    { id: 'pink', soft: '#f6a9d6', arc: '#d96bd0' },
    { id: 'green', soft: '#a8e9be', arc: '#3dd27a' },
    { id: 'purple', soft: '#cdbcfa', arc: '#8a5be8' },
    { id: 'coral', soft: '#fbb9a8', arc: '#f0623e' },
    { id: 'teal', soft: '#a6e6e1', arc: '#22b8b0' },
    { id: 'neutral', soft: '#e9eaee', arc: '#9a9da4' }, // lunch, rest: drawn hatched and kept off the circle
  ];
  const COLOR = Object.fromEntries(PALETTE.map(c => [c.id, c]));
  const colorOf = e => COLOR[e.color] || PALETTE[0];
  const REMIND_MIN = 10;
  const LUNCH = 'lunch';

  // ---------- Helpers ----------
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const pad = n => String(n).padStart(2, '0');
  const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  function dow(d) { return (d.getDay() + 6) % 7; } // Monday = 0
  const weekStart = d => addDays(d, -dow(d));
  const hm = min => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random());

  // Shared link (?u=<owner id>): the calendar of another account, for viewing only. Nothing of
  // it is kept in this browser, and nothing here is ever sent back.
  const GUEST = (() => { const u = new URLSearchParams(location.search).get('u'); return u && /^[A-Za-z0-9]{6,128}$/.test(u) ? u : null; })();
  const GUEST_KEYS = ['cd.view', 'cd.lang']; // the only things a viewer's browser remembers
  if (GUEST) document.body.classList.add('guest');

  const load = (k, fallback) => {
    if (GUEST && !GUEST_KEYS.includes(k)) return fallback;
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; } catch { return fallback; }
  };
  const SYNCED_KEYS = ['cd.events', 'cd.lunch', 'cd.timer3', 'cd.tasks', 'cd.planCfg', 'cd.alerts'];
  let syncQuiet = true; // true while starting up or applying cloud data: those saves are not local edits
  const save = (k, v) => {
    if (GUEST && !GUEST_KEYS.includes(k)) return;
    try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ }
    if (!syncQuiet && SYNCED_KEYS.includes(k)) markDirty();
  };

  // ---------- State ----------
  // A project (event) lives on one date and has one or more time slots: { start, end } in minutes.
  let lang = load('cd.lang', 'en'); // English unless another language was chosen in the menu
  if (!Object.prototype.hasOwnProperty.call(T, lang)) lang = 'en';
  const L = () => T[lang];

  let view = load('cd.view', 'week');
  let sel = new Date(); sel.setHours(0, 0, 0, 0);
  let miniMonth = new Date(sel.getFullYear(), sel.getMonth(), 1);
  let events = load('cd.events', []) || [];
  let lunch = { on: false, title: '', color: 'yellow', onDial: false, slots: [{ start: 720, end: 780 }], ...load('cd.lunch', {}) };
  let draft = null; // project being edited in the popover
  let H = 30; // px per hour, fitted to the viewport so the whole day is visible
  let dragging = false, dragEndedAt = 0, popClosedAt = 0;
  const justActed = () => Date.now() - dragEndedAt < 300 || Date.now() - popClosedAt < 400;

  // One-time data setup: drop the old demo events, add the work blocks for today.
  if (!load('cd.v2', false)) {
    const DEMO = ['Планування тижня', 'Тренування', 'Дизайн-сесія', 'Англійська', 'Обід з друзями', 'Огляд проєкту', 'Прогулянка'];
    events = events.filter(e => !DEMO.includes(e.title)); // a new browser starts with an empty calendar
    save('cd.v2', true);
    save('cd.v3', true);
  }
  // Older saved data: categories -> colours, single start/end -> slots.
  const toSlots = o => {
    if (!Array.isArray(o.slots) || !o.slots.length) o.slots = [{ start: o.start ?? 720, end: o.end ?? 780 }];
    delete o.start; delete o.end; delete o.loc;
  };
  events.forEach(e => {
    if (!COLOR[e.color]) e.color = { work: 'blue', lunch: 'yellow', personal: 'pink' }[e.cat] || 'blue';
    delete e.cat;
    toSlots(e);
  });
  // "Task done" is kept per time slot (`slot.done`): a project with several blocks in a day can
  // have some of them finished. `onDial` stays as the summary "every block is done"; data saved
  // before that (onDial without slot marks) means all of its blocks were ticked.
  const adoptDone = e => { if (e.onDial) e.slots.forEach(x => { x.done = true; }); };
  const syncDone = e => { e.onDial = e.slots.length > 0 && e.slots.every(x => x.done); };
  events.forEach(adoptDone);
  toSlots(lunch);
  if (!lunch.v) { lunch.color = 'neutral'; lunch.v = 2; } // lunch is a neutral break, not a project colour
  if (!load('cd.v3', false)) {
    const preset = { 'Робота-2': 'purple', 'Робота-3': 'teal' };
    events.forEach(e => { if (preset[e.title] && e.color === 'blue') e.color = preset[e.title]; });
    save('cd.v3', true);
  }
  // Earlier versions filled every new browser with three sample blocks dated that day.
  // Remove those untouched copies once (the originals were created on 2026-11-10).
  if (!load('cd.v4', false)) {
    const SAMPLE = { 'Робота-1': '540-840', 'Робота-2': '840-960', 'Робота-3': '960-1020' };
    events = events.filter(e => !(e.date !== '2026-11-10' && !e.onDial && e.slots.length === 1
      && SAMPLE[e.title] === `${e.slots[0].start}-${e.slots[0].end}`));
    save('cd.v4', true);
  }
  const saveEvents = () => { events.forEach(syncDone); save('cd.events', events); };
  const saveLunch = () => save('cd.lunch', lunch);
  saveEvents();

  const lunchOn = k => ({ id: LUNCH, daily: true, date: k, ...lunch, title: lunch.title || L().lunch });
  const firstStart = e => Math.min(...e.slots.map(s => s.start));
  // The lunch break is a per-account setting (Planner -> Working time), shown on working days only.
  const projectsOn = (k, withLunch = true) => events.filter(e => e.date === k).concat(lunch.on && withLunch && dayPlan(k).on ? [lunchOn(k)] : [])
    .sort((a, b) => firstStart(a) - firstStart(b));
  // One calendar block per time slot of every project of the day.
  const blocksOn = k => projectsOn(k).flatMap(e => e.slots.map((s, i) => ({ e, i, start: s.start, end: s.end, done: e.id === LUNCH ? !!e.onDial : !!s.done })))
    .sort((a, b) => a.start - b.start);

  // ---------- Language ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = L()[n.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-ph]').forEach(n => { n.placeholder = L()[n.dataset.i18nPh]; });
    document.querySelectorAll('#lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    $('bell').title = L().bell;
    $('bell').setAttribute('aria-label', L().bell);
    $('fColor').title = L().color;
    $('fColor').setAttribute('aria-label', L().color);
    $('fProjects').setAttribute('aria-label', L().projPick);
    $('fProjAll').setAttribute('aria-label', L().projPick);
    $('fProjAll').title = L().projPick;
    if (GUEST) document.querySelectorAll('[data-i18n="planner"]').forEach(n => { n.textContent = L().planStats; }); // a viewer gets the statistics only
  }
  document.querySelectorAll('#lang button').forEach(b => {
    b.onclick = () => {
      lang = b.dataset.lang;
      save('cd.lang', lang);
      closeEditor();
      applyLang();
      render();
      renderTimer();
      renderHead();
      updatePlanInfo();
      renderAlerts();
      setSyncState($('cloud').dataset.state || 'off'); // also redraws the access list and the people
    };
  });

  // ---------- Sidebar: header + mini calendar ----------
  function renderHead() {
    const now = new Date();
    $('bell').classList.toggle('on', notifOn());
    $('bellState').textContent = notifOn() ? L().on : L().off;
  }

  function renderMini() {
    $('miniTitle').textContent = `${L().months[miniMonth.getMonth()]} ${miniMonth.getFullYear()}`;
    const grid = $('miniGrid');
    grid.replaceChildren();
    const head = el('div', 'mini-row dow');
    L().daysShort.forEach(d => head.append(el('span', '', d)));
    grid.append(head);
    const todayK = key(new Date()), selK = key(sel), m = miniMonth.getMonth();
    let d = weekStart(miniMonth);
    while (d.getMonth() === m || d <= miniMonth) {
      const row = el('div', 'mini-row');
      for (let c = 0; c < 7; c++, d = addDays(d, 1)) {
        const day = d, k = key(day);
        if (day.getMonth() !== m) { row.append(el('span')); continue; } // other months stay blank
        const b = el('button', '', day.getDate());
        b.type = 'button';
        if (k === todayK) b.classList.add('today');
        if (k === selK) { b.classList.add('sel'); row.classList.add('cur'); }
        // Up to three dots: the projects of that day (the daily lunch is not counted).
        const dots = el('em', 'dots');
        projectsOn(k, false).filter(e => e.color !== 'neutral').slice(0, 3).forEach(e => { const i = el('i'); i.style.background = colorOf(e).arc; dots.append(i); });
        b.append(dots);
        b.onclick = () => { select(day); if (compact()) setTab('cal'); };
        row.append(b);
      }
      grid.append(row);
    }
  }

  function select(d, newView) {
    sel = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    miniMonth = new Date(sel.getFullYear(), sel.getMonth(), 1);
    if (newView) { view = newView; save('cd.view', view); }
    closeEditor();
    ensureDialSel(key(sel));
    render();
    renderTimer();
  }

  // ---------- Main ----------
  function renderTop() {
    $('title').textContent = `${L().months[sel.getMonth()]}, ${sel.getFullYear()}`;
    $('navDate').textContent = view === 'month' ? `${L().months[sel.getMonth()]} ${sel.getFullYear()}` : L().dayDate(sel);
    const shown = compact() && view === 'week' ? 'day' : view; // a narrow screen has no week of columns
    document.querySelectorAll('#seg button').forEach(b => b.classList.toggle('on', b.dataset.view === shown));
  }

  function renderStrip() {
    const strip = $('strip');
    strip.dataset.view = view;
    strip.style.display = view === 'month' ? 'none' : '';
    strip.replaceChildren();
    if (view === 'month') return;
    const ico = el('div', 'ico');
    ico.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01" stroke-width="2.2"/></svg>';
    strip.append(ico);
    const w = weekStart(sel), todayK = key(new Date()), selK = key(sel);
    for (let i = 0; i < 7; i++) {
      const d = addDays(w, i), k = key(d);
      const b = el('button');
      b.type = 'button';
      b.append(el('span', 'full', L().days[i]), el('span', 'short', L().daysShort[i]), el('b', '', d.getDate()));
      if (k === selK) b.classList.add('sel');
      if (k === todayK) b.classList.add('now');
      b.onclick = () => select(d);
      strip.append(b);
    }
  }

  // Greedy column packing for overlapping blocks.
  function layout(list) {
    const out = [];
    let cluster = [], clusterEnd = -1;
    const flush = () => {
      const cols = [];
      cluster.forEach(blk => {
        let c = cols.findIndex(end => end <= blk.start);
        if (c < 0) { c = cols.length; cols.push(0); }
        cols[c] = blk.end;
        out.push({ blk, c });
      });
      out.slice(-cluster.length).forEach(o => { o.n = cols.length; });
      cluster = [];
    };
    list.forEach(blk => {
      if (cluster.length && blk.start >= clusterEnd) flush();
      cluster.push(blk);
      clusterEnd = Math.max(clusterEnd, blk.end);
    });
    if (cluster.length) flush();
    return out;
  }

  const GRID_PAD = 16; // top/bottom margin of .grid, must match styles.css
  const DAY_START = 480, DAY_END = 1440; // times a project may use: 8:00 to midnight
  // The visible scale is flexible: it follows the working schedule (Planner -> Working time)
  // and stretches only as far as needed to show projects that lie outside it.
  let VS = DAY_START, VE = DAY_END;
  function viewRange(days) {
    const open = days.map(d => dayPlan(key(d))).filter(dp => dp.on); // hours set for the days on screen
    let s = open.length ? Math.min(...open.map(dp => dp.from)) : planCfg.from;
    let e = open.length ? Math.max(...open.map(dp => dp.to)) : planCfg.to;
    days.forEach(d => blocksOn(key(d)).forEach(b => {
      s = Math.min(s, Math.floor(b.start / 60) * 60);
      e = Math.max(e, Math.ceil(b.end / 60) * 60);
    }));
    VS = s;
    VE = Math.max(e, s + 60);
  }
  const fitHour = () => Math.max(18, ($('body').clientHeight - GRID_PAD * 2) / ((VE - VS) / 60));
  const yOf = min => (min - VS) / 60 * H;
  const blockHeight = (s, e) => Math.max((e - Math.max(s, VS)) / 60 * H, 16);

  // Scale labels use the 24-hour clock: 13:00 follows 12:00.
  const fmt12 = m => hm(m);
  // Fill a block or swatch with a project colour; the neutral one (lunch, rest) is hatched.
  const paint = (node, c) => { node.style.background = c.soft; node.classList.toggle('neutral', c.id === 'neutral'); };

  function renderGrid() {
    const body = $('body');
    const days = view === 'day' || compact() ? [sel] : Array.from({ length: 7 }, (_, i) => addDays(weekStart(sel), i));
    viewRange(days);
    H = fitHour();
    const grid = el('div', 'grid');
    grid.style.setProperty('--cols', days.length);
    grid.style.setProperty('--hour', `${H}px`);
    grid.style.height = `${H * (VE - VS) / 60}px`;

    const hours = el('div', 'hours');
    const step = H < 20 ? 2 : 1;
    const now = new Date(), todayK = key(now);
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const showNow = nowMin >= VS && nowMin <= VE && days.some(d => key(d) === todayK);
    for (let h = VS / 60; h <= VE / 60; h += step) {
      if (showNow && Math.abs(h * 60 - nowMin) / 60 * H < 13) continue; // the "now" label takes this place
      const s = el('span', '', fmt12(h * 60));
      s.style.top = `${yOf(h * 60)}px`;
      hours.append(s);
    }
    if (showNow) {
      const label = el('span', 'nowlabel', fmt12(nowMin));
      label.style.top = `${yOf(nowMin)}px`;
      hours.append(label);
    }
    grid.append(hours);

    days.forEach(d => {
      const k = key(d);
      const col = el('div', 'col');
      col.dataset.date = k;
      if (k === todayK) col.classList.add('is-today');
      layout(blocksOn(k)).forEach(({ blk, c, n }) => {
        const e = blk.e;
        const b = el('button', 'ev');
        b.type = 'button';
        const h = blockHeight(blk.start, blk.end);
        b.classList.toggle('short', h < 48);
        b.dataset.key = trackKey(e);
        b.classList.toggle('active', k === key(sel) && trackKey(e) === dialSel(k));
        b.classList.toggle('done', blk.done);
        paint(b, colorOf(e));
        b.style.top = `${yOf(Math.max(blk.start, VS))}px`;
        b.style.height = `${h}px`;
        b.style.left = `${c / n * 100}%`;
        b.style.width = `${100 / n}%`;
        // Grips: visible handles on the top and bottom edges for stretching the block.
        b.append(el('strong', '', e.title), el('span', '', `${hm(blk.start)} - ${hm(blk.end)}`), el('i', 'grip g-top'), el('i', 'grip g-bottom'));
        b.title = `${e.title}\n${e.slots.map(s => `${hm(s.start)} – ${hm(s.end)}`).join('\n')}`;
        b.onpointerdown = ev => {
          const g = ev.target.classList;
          startDrag(ev, blk, b, g.contains('grip') ? (g.contains('g-top') ? 'top' : 'bottom') : 'move');
        };
        b.onclick = ev => {
          ev.stopPropagation();
          if (justActed()) return;
          if (GUEST) { pickOnDial(e); return; }
          openEditor({ ...e, slots: e.slots.map(s => ({ ...s })), focus: blk.i }, b, null, { x: ev.clientX, y: ev.clientY });
        };
        col.append(b);
      });
      // Short pauses between blocks are drawn as rest: the same hatching, no text or time.
      let lastEnd = null;
      blocksOn(k).forEach(blk => {
        if (lastEnd !== null && blk.start > lastEnd && blk.start - lastEnd <= 30) {
          const rest = el('div', 'rest neutral');
          rest.style.top = `${yOf(lastEnd)}px`;
          rest.style.height = `${(blk.start - lastEnd) / 60 * H}px`;
          col.append(rest);
        }
        lastEnd = lastEnd === null ? blk.end : Math.max(lastEnd, blk.end);
      });
      col.onclick = ev => {
        if (GUEST || ev.target !== col || justActed()) return;
        const start = clamp(VS + Math.floor(ev.offsetY / H * 2) * 30, VS, VE - 60);
        openEditor({ date: k, slots: [{ start, end: start + 60 }] }, null, col, { x: ev.clientX, y: ev.clientY });
      };
      grid.append(col);
    });
    if (showNow) { // current time: a dot and a thin line across the whole grid
      const line = el('div', 'nowline');
      line.style.top = `${yOf(nowMin)}px`;
      grid.append(line);
    }

    body.replaceChildren(grid);
  }

  // A planner block changed by hand becomes part of the plan: an exact-time task takes the new
  // time, a flexible project keeps this block where it is (pinned) on the next planning run.
  // `before` is the block as it was before the editor changed it: a new name or colour belongs to
  // the whole project, so the plan and the project's other blocks take it too.
  function manualEdit(e, before) {
    const t = tasks.find(x => x.id === e.plan);
    if (!t) return;
    if (before && (before.title !== e.title || before.color !== e.color)) {
      t.title = e.title; t.color = e.color;
      events.forEach(x => { if (x.plan === t.id) { x.title = e.title; x.color = e.color; } });
    }
    if (isFixed(t)) {
      const slots = e.slots.map(s => ({ ...s })).sort((a, b) => a.start - b.start);
      t.date = e.date; t.from = slots[0].start; t.to = slots[0].end;
      if (slots.length > 1) t.more = slots.slice(1).map(x => ({ start: x.start, end: x.end })); else delete t.more; // extra time ranges added in the calendar
    } else e.pin = true;
    saveTasks();
  }

  // After a block was stretched or moved, the other projects of that day make room instead of
  // standing side by side: later ones slide down, earlier ones slide up (lunch is stepped over).
  function settleDay(k, anchor) {
    const items = [];
    // Planner blocks that nobody fixed by hand are not shoved around: the planner lays them out
    // again right after, around the block that was just placed.
    const loose = e => { const t = e.plan && !e.pin && tasks.find(x => x.id === e.plan); return !!t && !isFixed(t); };
    events.forEach(e => { if (e.date === k && !loose(e)) e.slots.forEach(s => { if (s !== anchor) items.push({ e, s }); }); });
    const walls = lunch.on && dayPlan(k).on ? lunch.slots : [];
    const moved = new Set();
    const place = (it, start) => {
      const len = it.s.end - it.s.start;
      if (start !== it.s.start) moved.add(it.e);
      it.s.start = start; it.s.end = start + len;
    };
    // A block the anchor landed inside goes after it when most of that block lies below the anchor's start.
    const after = it => it.s.start >= anchor.start || (it.s.end > anchor.start && anchor.start - it.s.start < it.s.end - anchor.start);
    let edge = anchor.end;
    items.filter(after).sort((a, b) => a.s.start - b.s.start).forEach(it => {
      const len = it.s.end - it.s.start;
      let start = Math.max(it.s.start, edge);
      if (start !== it.s.start) walls.forEach(w => { if (start < w.end && start + len > w.start) start = w.end; });
      place(it, Math.min(start, Math.max(DAY_END - len, it.s.start))); // never past midnight
      edge = Math.max(edge, it.s.end);
    });
    edge = anchor.start;
    items.filter(it => !after(it)).sort((a, b) => b.s.end - a.s.end).forEach(it => {
      const len = it.s.end - it.s.start;
      let end = Math.min(it.s.end, edge);
      if (end !== it.s.end) walls.forEach(w => { if (end - len < w.end && end > w.start) end = w.start; });
      place(it, Math.max(end, Math.min(DAY_START + len, it.s.end)) - len); // never before the day starts
      edge = Math.min(edge, it.s.start);
    });
    moved.forEach(e => {
      e.slots.sort((a, b) => a.start - b.start);
      const t = e.plan && tasks.find(x => x.id === e.plan);
      if (t && isFixed(t)) manualEdit(e); // an exact-time task follows its block
    });
  }

  // Minutes of a flexible project's block that lie past its handover: after 11:00 on the deadline
  // day, or on a later day. Moving or editing a block by hand may not make this number grow.
  function pastHandover(t, date, slots) {
    if (isFixed(t) || date < t.deadline) return 0;
    return slots.reduce((sum, x) => sum + (date > t.deadline ? x.end - x.start : Math.max(0, x.end - Math.max(x.start, DUE_CUT))), 0);
  }

  // A block that was moved or edited joins the blocks of the same project it now touches: they
  // become one block. A finished block and an unfinished one stay apart (the tick belongs to each
  // of them). Blocks nobody touched are left alone. Returns the project the block belongs to.
  function mergeDay(k, anchor) {
    const day = () => events.filter(e => e.date === k);
    const home = day().find(e => e.slots.includes(anchor));
    if (!home) return null;
    const name = e => e.title.trim().toLowerCase();
    const kin = b => b === home || (home.plan || b.plan ? home.plan === b.plan : name(home) === name(b) && home.color === b.color);
    for (let n = 0; n < 50; n++) {
      let hit = null;
      for (const b of day()) {
        if (!kin(b)) continue;
        const x = b.slots.find(o => o !== anchor && !o.done === !anchor.done && (o.start === anchor.end || o.end === anchor.start));
        if (x) { hit = { b, x }; break; }
      }
      if (!hit) break;
      if (hit.x.start === anchor.end) anchor.end = hit.x.end; else anchor.start = hit.x.start;
      hit.b.slots = hit.b.slots.filter(o => o !== hit.x);
      if (hit.b !== home && !hit.b.slots.length && trackKey(hit.b) !== trackKey(home)) { // the tracked time moves along
        timer.sessions.forEach(o => { if (o.id === trackKey(hit.b)) o.id = trackKey(home); });
        if (timer.run && timer.run.id === trackKey(hit.b)) timer.run.id = trackKey(home);
      }
    }
    const empty = day().filter(e => !e.slots.length);
    if (empty.length) events = events.filter(e => !empty.includes(e));
    home.slots.sort((a, b) => a.start - b.start);
    return home;
  }
  // Drag the middle of a block to move it, a grip on its top/bottom edge to stretch it (15-min steps).
  function startDrag(ev, blk, b, mode) {
    if (ev.button !== 0 || GUEST) return;
    const e = blk.e;
    const st = { start: blk.start, end: blk.end, date: e.date, moved: false };
    const x0 = ev.clientX, y0 = ev.clientY;
    b.setPointerCapture(ev.pointerId);
    if (mode !== 'move') b.classList.add(`resize-${mode}`); // shows the edge being pulled

    const move = m => {
      const dy = m.clientY - y0;
      if (!st.moved) {
        if (Math.abs(dy) < 4 && Math.abs(m.clientX - x0) < 4) return;
        st.moved = true;
        dragging = true;
        b.classList.add('dragging');
        b.style.left = '0';
        b.style.width = '100%';
      }
      const dmin = Math.round(dy / H * 60 / 15) * 15;
      if (mode === 'top') st.start = clamp(blk.start + dmin, DAY_START, blk.end - 15);
      else if (mode === 'bottom') st.end = clamp(blk.end + dmin, blk.start + 15, DAY_END);
      else {
        const len = blk.end - blk.start;
        st.start = clamp(blk.start + dmin, DAY_START, DAY_END - len);
        st.end = st.start + len;
        if (!e.daily) {
          const col = document.elementsFromPoint(m.clientX, m.clientY).find(n => n.classList.contains('col'));
          if (col && col !== b.parentNode) { col.append(b); st.date = col.dataset.date; }
        }
      }
      const h = Math.max((st.end - st.start) / 60 * H, 16);
      b.classList.toggle('short', h < 48);
      b.style.top = `${yOf(st.start)}px`;
      b.style.height = `${h}px`;
      b.querySelector('span').textContent = `${hm(st.start)} - ${hm(st.end)}`;
    };
    const up = () => {
      b.removeEventListener('pointermove', move);
      b.removeEventListener('pointerup', up);
      b.removeEventListener('pointercancel', up);
      b.classList.remove('resize-top', 'resize-bottom');
      if (!st.moved) return;
      dragging = false;
      dragEndedAt = Date.now();
      if (e.id === LUNCH) {
        lunch.slots[blk.i] = { start: st.start, end: st.end };
        saveLunch();
      } else {
        const real = events.find(x => x.id === e.id);
        const was = real && real.slots[blk.i];
        const owner = real && real.plan && tasks.find(x => x.id === real.plan);
        const slot = was && { ...was, start: st.start, end: st.end }; // the tick stays with the block
        if (was && owner && pastHandover(owner, st.date, [slot]) > pastHandover(owner, real.date, [was])) {
          // The plan is the rule: work on a project ends by 11:00 on the day it is handed over.
          toast(owner.title.trim(), L().planNoMove(shortDate(owner.deadline)));
        } else if (was) {
          let target = real;
          if (st.date !== real.date && real.slots.length > 1) {
            // Only this block goes to the other day; the other blocks of the project stay where they are.
            real.slots.splice(blk.i, 1);
            target = { ...real, id: uid(), date: st.date, slots: [slot] };
            delete target.pin;
            if (owner && isFixed(owner)) { // an exact-time task lives on one day: the moved part becomes an entry of its own
              delete target.plan;
              target.proj = real.plan;
              manualEdit(real);
            }
            events.push(target);
          } else {
            real.slots[blk.i] = slot;
            real.date = st.date;
          }
          settleDay(target.date, slot);
          mergeDay(target.date, slot); // next to a block of the same project: one block
          if (target.plan) manualEdit(target); // it stays where it was put; the plan goes around it
          saveEvents();
          saveTimer();
        }
      }
      planResult = null;
      render();
      renderTimer();
      updatePlanInfo();
      checkReminders();
      autoPlan();
    };
    b.addEventListener('pointermove', move);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
  }

  function renderMonth() {
    const wrap = el('div', 'month');
    L().daysShort.forEach(d => wrap.append(el('div', 'dow', d)));
    const first = new Date(sel.getFullYear(), sel.getMonth(), 1);
    const todayK = key(new Date());
    let d = weekStart(first);
    for (let i = 0; i < 42; i++, d = addDays(d, 1)) {
      const day = d, k = key(day);
      const cell = el('button', 'cell');
      cell.type = 'button';
      if (day.getMonth() !== sel.getMonth()) cell.classList.add('out');
      if (k === todayK) cell.classList.add('now');
      cell.append(el('b', '', day.getDate()));
      const list = projectsOn(k, false); // the daily lunch would only add noise here
      list.slice(0, 2).forEach(e => {
        const chip = el('span', 'chip', `${hm(firstStart(e))} ${e.title}`);
        paint(chip, colorOf(e));
        cell.append(chip);
      });
      if (list.length > 2) cell.append(el('span', 'more', L().more(list.length - 2)));
      cell.onclick = () => select(day, 'day');
      wrap.append(cell);
    }
    $('body').replaceChildren(wrap);
  }

  function render() {
    renderHead();
    renderMini();
    renderTop();
    renderStrip();
    if (view === 'month') renderMonth(); else renderGrid();
  }

  function shift(dir) {
    if (view === 'month') select(new Date(sel.getFullYear(), sel.getMonth() + dir, 1));
    else select(addDays(sel, dir * (view === 'week' || compact() ? 7 : 1)));
  }

  // ---------- Project editor ----------
  const pop = $('pop');
  let ghost = null, popAt = null;
  const timeOptions = from => {
    let html = '';
    for (let m = from; m <= (from > DAY_START ? 1440 : 1425); m += 15) html += `<option value="${m}">${m === 1440 ? '24:00' : hm(m)}</option>`;
    return html;
  };
  const START_OPTS = timeOptions(DAY_START), END_OPTS = timeOptions(DAY_START + 15);

  // Projects a new block can be given to: everything in the calendar but the breaks, newest first.
  const projectChoices = () => statData().filter(p => p.color !== 'neutral').sort((a, b) => b.last.localeCompare(a.last));

  function buildEditor() {
    PALETTE.forEach(c => {
      const b = el('button');
      b.type = 'button';
      b.dataset.color = c.id;
      paint(b, c);
      b.setAttribute('aria-label', c.id);
      b.onclick = () => { setColor(c.id); $('fColors').hidden = true; };
      $('fColors').append(b);
    });
    $('fColor').onclick = () => { $('fColors').hidden = !$('fColors').hidden; placePop(); };
    // Existing projects under the name of a new block, as in the statistics list: picking one fills in
    // its name and its latest colour; a new name is simply typed. Typing narrows the list down;
    // the chevron in the field opens all of it, like a select.
    const nameInput = $('fTitle'), projList = $('fProjects'), projAll = $('fProjAll');
    let picks = [], active = -1, whole = false; // `whole`: the list on screen is not narrowed down
    const showPicks = on => {
      projList.hidden = !on;
      nameInput.setAttribute('aria-expanded', on);
      projAll.setAttribute('aria-expanded', on);
    };
    const pickProject = p => { nameInput.value = p.title; setColor(COLOR[p.color] ? p.color : PALETTE[0].id); showPicks(false); };
    const markOpt = i => {
      active = i;
      [...projList.children].forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', j === i); });
      if (i < 0) { nameInput.removeAttribute('aria-activedescendant'); return; }
      nameInput.setAttribute('aria-activedescendant', projList.children[i].id);
      projList.children[i].scrollIntoView({ block: 'nearest' });
    };
    const renderPicks = all => { // all === true: every project, whatever is typed
      if (!draft || draft.id) { showPicks(false); return; } // only when adding a project
      const q = all === true ? '' : nameInput.value.trim().toLowerCase();
      whole = !q;
      picks = projectChoices().filter(p => p.id.includes(q));
      projList.replaceChildren(...picks.map((p, i) => {
        const b = el('button', 'proj-opt st-pname');
        b.type = 'button';
        b.id = `fProj${i}`;
        b.tabIndex = -1;
        b.setAttribute('role', 'option');
        const dot = el('i');
        dot.style.background = colorOf(p).soft;
        b.append(dot, el('b', '', p.title));
        b.onclick = () => pickProject(p);
        return b;
      }));
      markOpt(-1);
      showPicks(picks.length > 0);
    };
    nameInput.addEventListener('focus', renderPicks);
    nameInput.addEventListener('input', renderPicks);
    nameInput.addEventListener('blur', () => showPicks(false));
    projList.addEventListener('pointerdown', ev => ev.preventDefault()); // keep the focus in the name field while choosing
    // The same keys work from the name field and from the chevron.
    const listKeys = ev => {
      if (projList.hidden) {
        if (ev.key === 'ArrowDown') { ev.preventDefault(); renderPicks(ev.currentTarget === projAll); }
        return;
      }
      const n = picks.length;
      if (ev.key === 'ArrowDown') { ev.preventDefault(); markOpt(active < 0 ? 0 : (active + 1) % n); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); markOpt(active <= 0 ? n - 1 : active - 1); }
      else if (ev.key === 'Enter' && active >= 0) { ev.preventDefault(); pickProject(picks[active]); }
      else if (ev.key === 'Escape') { ev.stopPropagation(); showPicks(false); } // the list closes first, the popover on the next Escape
    };
    nameInput.addEventListener('keydown', listKeys);
    projAll.addEventListener('keydown', listKeys);
    // The chevron: all projects, open or shut. With a mouse the caret goes to the name field, so
    // the arrows and typing work at once; on a touch screen the keyboard stays down.
    projAll.addEventListener('pointerdown', ev => { if (document.activeElement === nameInput) ev.preventDefault(); }); // the name field keeps the focus
    projAll.onclick = () => {
      const shut = !projList.hidden && whole;
      if (document.activeElement !== nameInput && matchMedia('(pointer: fine)').matches) nameInput.focus();
      if (shut) showPicks(false); else renderPicks(true);
    };
    // Opened from the chevron on a touch screen nothing is focused: a tap elsewhere in the popover closes the list.
    pop.addEventListener('pointerdown', ev => { if (!projList.hidden && !ev.target.closest('#fProjects, #fProjAll, #fTitle')) showPicks(false); });
    $('fAddSlot').onclick = () => {
      const last = draft.slots[draft.slots.length - 1];
      const start = clamp(last.end + 60, DAY_START, 1380);
      draft.slots.push({ start, end: Math.min(start + 60, 1440) });
      renderSlots();
      placePop();
    };
    // "Task done" belongs to the block that was clicked (the highlighted time row).
    // A break: a pause the user puts wherever they like. It is not work (no dial, no statistics)
    // and the planner keeps its time free.
    $('fBreak').onchange = () => {
      if (!draft) return;
      const title = $('fTitle');
      if ($('fBreak').checked) {
        if (draft.color !== 'neutral') draft.hue = draft.color;
        setColor('neutral');
        if (!title.value.trim()) title.value = L().breakName;
      } else {
        setColor(draft.hue || PALETTE[0].id);
        if (title.value.trim() === L().breakName) title.value = '';
      }
      placePop();
    };
    $('fDial').onchange = () => {
      if (!draft) return;
      if (draft.id === LUNCH) { draft.onDial = $('fDial').checked; return; }
      (draft.pick ? [draft.pick] : draft.slots).forEach(x => { if ($('fDial').checked) x.done = true; else delete x.done; });
      markPick();
    };
  }
  // Shows which time row the tick is about and whether each row is done.
  function markPick() {
    if (!draft) return;
    const lunchRow = draft.id === LUNCH;
    if (!lunchRow && !draft.slots.includes(draft.pick)) draft.pick = draft.slots[0];
    [...$('fSlots').children].forEach((row, i) => {
      const x = draft.slots[i];
      row.classList.toggle('pick', !lunchRow && draft.slots.length > 1 && x === draft.pick);
      row.classList.toggle('done', !lunchRow && !!x.done);
    });
    $('fDial').checked = lunchRow ? !!draft.onDial : !!draft.pick.done;
    $('fDialFor').textContent = lunchRow || draft.slots.length < 2 ? '' : `${hm(draft.pick.start)} – ${draft.pick.end === 1440 ? '24:00' : hm(draft.pick.end)}`;
  }
  function setColor(id) {
    draft.color = id;
    paint($('fColor'), COLOR[id]);
    document.querySelectorAll('#fColors button').forEach(b => b.classList.toggle('on', b.dataset.color === id));
    if (ghost) ghost.style.borderColor = COLOR[id].arc;
    $('fBreak').checked = id === 'neutral';
    $('fDialRow').hidden = id === 'neutral' && draft.id !== LUNCH; // a break has nothing to tick
  }

  // One row of start/end selects per time slot of the project.
  function renderSlots() {
    $('fSlots').replaceChildren(...draft.slots.map((s, i) => {
      const row = el('div', 'slot');
      const a = el('select'), b = el('select');
      a.innerHTML = START_OPTS; b.innerHTML = END_OPTS;
      a.value = s.start; b.value = s.end;
      a.onchange = () => {
        s.start = +a.value;
        if (s.end <= s.start) { s.end = Math.min(s.start + 60, 1440); b.value = s.end; }
        markPick();
      };
      b.onchange = () => { s.end = +b.value; markPick(); };
      row.onpointerdown = row.onfocusin = () => { if (draft.pick !== s) { draft.pick = s; markPick(); } }; // this row is the one the tick is about
      row.append(a, b);
      if (draft.slots.length > 1) {
        const rm = el('button', 'rm');
        rm.type = 'button';
        rm.title = L().removeTime;
        rm.setAttribute('aria-label', L().removeTime);
        rm.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';
        rm.onclick = () => { draft.slots.splice(i, 1); renderSlots(); placePop(); };
        row.append(rm);
      }
      return row;
    }));
    markPick();
  }

  // Keep the popover beside the click point (right of the cursor, or left when there is no room).
  function placePop() {
    if (pop.hidden || !popAt) return;
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let left = popAt.x + 18;
    if (left + pw > innerWidth - 12) left = popAt.x - pw - 18;
    pop.style.left = `${clamp(left, 12, Math.max(12, innerWidth - pw - 12))}px`;
    pop.style.top = `${clamp(popAt.y - 28, 12, Math.max(12, innerHeight - ph - 12))}px`;
  }

  function openEditor(data, anchor, col, pt) {
    closeEditor();
    draft = { color: PALETTE[events.length % PALETTE.length].id, title: '', onDial: false, ...data };
    draft.pick = draft.slots[data.focus] || draft.slots[0]; // the clicked block
    delete draft.focus;
    if (draft.id && draft.id !== LUNCH) pickOnDial(draft); // the clicked project becomes the one on the dial
    if (col) {
      ghost = el('div', 'ghost');
      ghost.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';
      ghost.style.top = `${yOf(draft.slots[0].start)}px`;
      ghost.style.height = `${(draft.slots[0].end - draft.slots[0].start) / 60 * H}px`;
      col.append(ghost);
      anchor = ghost;
    }
    const isLunch = draft.id === LUNCH;
    $('fProjAll').hidden = !!draft.id || !projectChoices().length; // the list is for a new block, and only when there is something to pick
    $('fTitle').value = draft.title;
    $('fDate').value = draft.date;
    $('fDate').hidden = isLunch;
    $('fDaily').hidden = !isLunch;
    $('fBreakRow').hidden = isLunch || !!draft.plan; // lunch is a break already; a planned project stays a project
    $('fColors').querySelector('[data-color="neutral"]').hidden = !!draft.plan; // the hatched colour means "break"
    $('fColors').hidden = true;
    setColor(draft.color);
    renderSlots();
    $('fSave').textContent = draft.id ? L().save : L().add;
    const canDelete = draft.id && !isLunch;
    $('fDup').hidden = !canDelete;
    $('fDup').title = L().dup;
    $('fDup').setAttribute('aria-label', L().dup);
    const alt = $('fAlt'), altLabel = canDelete ? L().del : L().cancel;
    alt.setAttribute('aria-label', altLabel);
    alt.title = altLabel;
    alt.innerHTML = canDelete
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';

    pop.hidden = false;
    const r = anchor.getBoundingClientRect();
    popAt = pt || { x: r.right, y: r.top };
    placePop();
    if (matchMedia('(pointer: fine)').matches) $('fTitle').focus();
  }

  function closeEditor() {
    pop.hidden = true;
    $('fProjects').hidden = true;
    $('fTitle').setAttribute('aria-expanded', false);
    $('fProjAll').setAttribute('aria-expanded', false);
    draft = null;
    if (ghost) { ghost.remove(); ghost = null; }
  }

  pop.addEventListener('submit', ev => {
    ev.preventDefault();
    if (draft.slots.some(s => s.end <= s.start)) { toast(L().badTime, L().badTimeBody); return; }
    const title = $('fTitle').value.trim();
    const slots = draft.slots.map(s => ({ ...s })).sort((a, b) => a.start - b.start);
    const onDial = draft.id === LUNCH ? $('fDial').checked : slots.every(x => x.done);
    if (draft.id === LUNCH) slots.forEach(x => { delete x.done; });
    if (!title) return;
    if (draft.id === LUNCH) {
      lunch = { on: lunch.on, v: 2, slots, onDial, color: draft.color, title: title === L().lunch ? '' : title };
      saveLunch();
      closeEditor();
      render();
    } else {
      let e = { id: draft.id || uid(), title, date: $('fDate').value, slots, onDial, color: draft.color, ...(draft.plan ? { plan: draft.plan, pin: !!draft.pin } : draft.proj ? { proj: draft.proj } : {}) };
      if (!e.date) return;
      if (!e.plan) {
        // Extra hours entered as a separate block: named like an exact-time task of the plan and
        // on its day, they join that task as one more time range instead of living beside it.
        const t = tasks.find(x => isFixed(x) && x.date === e.date && x.title.trim().toLowerCase() === title.toLowerCase());
        const own = t && events.find(x => x.plan === t.id && x.id !== e.id);
        if (own) {
          events = events.filter(x => x.id !== e.id);
          own.slots.push(...e.slots);
          e = own;
        }
      }
      const before = events.find(x => x.id === e.id);
      const owner = e.plan && tasks.find(x => x.id === e.plan);
      if (owner && before && pastHandover(owner, e.date, e.slots) > pastHandover(owner, before.date, before.slots)) {
        toast(owner.title.trim(), L().planNoMove(shortDate(owner.deadline))); // the plan is the rule
        return;
      }
      events = events.filter(x => x.id !== e.id).concat(e);
      e.slots.slice().forEach(slot => settleDay(e.date, slot)); // neighbours make room
      e.slots.sort((a, b) => a.start - b.start);
      e.slots.slice().forEach(x => { if (e.slots.includes(x)) mergeDay(e.date, x); }); // touching blocks of the same project become one
      if (e.plan) manualEdit(e, before); // what was changed by hand goes into the plan as well
      planResult = null;
      saveEvents();
      if (e.date === key(new Date())) { timer.sel = trackKey(e); saveTimer(); } else otherSel = { day: e.date, id: trackKey(e) };
      select(fromKey(e.date));
    }
    renderTimer();
    checkReminders();
    autoPlan();
  });
  $('fAlt').onclick = () => {
    if (draft && draft.id && draft.id !== LUNCH) {
      const id = draft.id;
      // A deleted block of a flexible project is work the user does not want: the project's hours
      // shrink by what had not begun yet, otherwise the next planning run would put it back.
      const gone = events.find(x => x.id === id), owner = gone && gone.plan && tasks.find(x => x.id === gone.plan);
      const before = owner && !isFixed(owner) ? autoLeft(owner) : 0;
      events = events.filter(x => x.id !== id);
      saveEvents();
      if (owner && !isFixed(owner)) {
        const todayK = key(new Date()), now = nowMinutes();
        const ahead = slotsTotal(gone.date > todayK ? gone.slots : gone.date === todayK ? gone.slots.filter(x => x.start >= now) : []);
        if (ahead > 0) { owner.total = startedOf(owner) + Math.max(0, before - ahead); saveTasks(); }
      }
      // An exact-time task is this one block: deleted in the calendar, it leaves the plan as well
      // (otherwise the next Save would put it back). A flexible project keeps its other blocks.
      const t = draft.plan && tasks.find(x => x.id === draft.plan);
      if (t && isFixed(t)) { tasks = tasks.filter(x => x !== t); planResult = null; saveTasks(); updatePlanInfo(); }
      if (!draft.plan || (t && isFixed(t))) { // a flexible planner project keeps its tracked time: its other blocks may remain
        const id = draft.plan || draft.id;
        if (timer.run && timer.run.id === id) timer.run = null;
        timer.sessions = timer.sessions.filter(s => s.id !== id);
      }
      saveTimer();
    }
    closeEditor();
    render();
    renderTimer();
    autoPlan();
  };
  // Duplicate: a copy of the project on the same day, placed right after the original when there is room.
  $('fDup').onclick = () => {
    const src = events.find(x => x.id === draft.id);
    if (!src) return;
    const first = firstStart(src), last = Math.max(...src.slots.map(s => s.end));
    const shift = Math.min(last - first, DAY_END - last);
    const copy = { ...src, id: uid(), onDial: false, slots: src.slots.map(s => ({ start: s.start + shift, end: s.end + shift })) };
    delete copy.plan; delete copy.pin; // a copy is a manual project, the planner will not move it
    events.push(copy);
    saveEvents();
    closeEditor();
    render();
    renderTimer();
    autoPlan();
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) closeEditor(); });
  // A click anywhere outside the open popover only closes it (it does not start a new event).
  document.addEventListener('pointerdown', e => {
    if (pop.hidden || pop.contains(e.target)) return;
    closeEditor();
    popClosedAt = Date.now();
  }, true);

  // ---------- Notifications ----------
  let swReg = null;
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').then(r => { swReg = r; }).catch(() => {});
  }
  function notifOn() { return 'Notification' in window && Notification.permission === 'granted' && load('cd.notif', false); }

  function toast(title, body) {
    const t = el('div', 'toast');
    t.append(el('b', '', title));
    if (body) t.append(document.createTextNode(body));
    $('toasts').append(t);
    setTimeout(() => t.remove(), 6000);
  }

  function push(title, body, tag) {
    toast(title, body);
    if (!notifOn()) return;
    try {
      if (swReg) swReg.showNotification(title, { body, tag });
      else new Notification(title, { body, tag });
    } catch { /* notification API unavailable in this context */ }
  }

  // ----- Alerts: what to remind about, and with which sound (kept with the account) -----
  // remind: N minutes before a block; start / end: a block begins or finishes; lunch; dayEnd:
  // the working hours of today are over; timer: Start/Stop on the dial; visit: an invited
  // person opened the calendar.
  const ALERT_EVENTS = ['remind', 'start', 'end', 'lunch', 'dayEnd', 'timer', 'visit'];
  const SOUND_IDS = ['chime', 'bell', 'marimba', 'ping', 'pulse', 'alarm', 'none'];
  const ALERT_DEFAULT = {
    vol: 70, lead: 10, sticky: false,
    ev: {
      remind: { on: true, s: 'ping' }, start: { on: true, s: 'chime' }, end: { on: true, s: 'bell' }, lunch: { on: true, s: 'marimba' },
      dayEnd: { on: true, s: 'pulse' }, timer: { on: true, s: 'chime' }, visit: { on: true, s: 'ping' },
    },
  };
  let alerts = ALERT_DEFAULT;
  function setAlerts(saved) { // keeps unknown or broken values out
    const src = saved && typeof saved === 'object' ? saved : {};
    const ev = {};
    ALERT_EVENTS.forEach(name => {
      const x = (src.ev && src.ev[name]) || {}, def = ALERT_DEFAULT.ev[name];
      ev[name] = { on: typeof x.on === 'boolean' ? x.on : def.on, s: SOUND_IDS.includes(x.s) ? x.s : def.s };
    });
    alerts = {
      vol: Number.isFinite(src.vol) ? clamp(Math.round(src.vol), 0, 100) : ALERT_DEFAULT.vol,
      lead: [5, 10, 15, 30].includes(src.lead) ? src.lead : ALERT_DEFAULT.lead,
      sticky: !!src.sticky, ev,
    };
  }
  setAlerts(load('cd.alerts', null));
  const saveAlerts = () => save('cd.alerts', alerts);

  // ----- Sounds: made in the browser, no audio files -----
  let audio = null, master = null, alarmTimer = null;
  function audioReady() {
    try {
      if (!audio) {
        audio = new (window.AudioContext || window.webkitAudioContext)();
        master = audio.createGain();
        master.connect(audio.destination);
      }
      if (audio.state === 'suspended') audio.resume();
      master.gain.value = alerts.vol / 100;
      return true;
    } catch { return false; } // audio unavailable
  }
  // One note: quick attack, smooth fade.
  function note(freq, at, dur, peak, type) {
    const t = audio.currentTime + at, osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(peak, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }
  const SOUNDS = {
    chime: down => (down ? [783.99, 659.25, 523.25] : [523.25, 659.25, 783.99]).forEach((f, i) => note(f, i * 0.13, 0.7, 0.3)),
    bell: () => { note(880, 0, 1.8, 0.3); note(1760, 0, 1.1, 0.1); note(2637, 0, 0.6, 0.05); },
    marimba: down => (down ? [659.25, 523.25, 392] : [392, 523.25, 659.25]).forEach((f, i) => { note(f, i * 0.16, 0.35, 0.34); note(f * 4, i * 0.16, 0.12, 0.07); }),
    ping: () => note(1318.5, 0, 0.4, 0.26),
    pulse: () => [0, 0.28].forEach(at => { note(196, at, 0.32, 0.5); note(98, at, 0.32, 0.3); }),
    alarm: () => [0, 0.2, 0.4, 0.6].forEach(at => note(987.77, at, 0.14, 0.24, 'triangle')),
    none: () => {},
  };
  function stopAlarm() { clearInterval(alarmTimer); alarmTimer = null; }
  // `loop`: the alarm keeps ringing until the next click or key press (two minutes at most).
  function playSound(id, down, loop) {
    if (!SOUNDS[id] || id === 'none' || !audioReady()) return;
    SOUNDS[id](down);
    if (id !== 'alarm' || !loop) return;
    stopAlarm();
    const until = Date.now() + 120000;
    alarmTimer = setInterval(() => { if (Date.now() > until) stopAlarm(); else if (audioReady()) SOUNDS.alarm(); }, 1300);
  }
  ['pointerdown', 'keydown'].forEach(type => document.addEventListener(type, () => { audioReady(); stopAlarm(); }, true));

  // One alert: a line in the corner, a system notification (when allowed) and the sound.
  function alertUser(name, title, body, tag, quiet) {
    const cfg = alerts.ev[name];
    if (!cfg || !cfg.on || GUEST) return false;
    toast(title, body);
    if (notifOn()) {
      const opts = { body, tag, silent: true, requireInteraction: alerts.sticky, icon: 'favicon.svg' };
      try {
        if (swReg) swReg.showNotification(title, opts);
        else new Notification(title, opts);
      } catch { /* notification API unavailable in this context */ }
    }
    if (!quiet) playSound(cfg.s, false, true);
    return true;
  }

  // Looks at today's blocks and the clock; called a few times a minute.
  function checkReminders() {
    if (GUEST) return;
    const now = new Date(), k = key(now), nowMin = now.getHours() * 60 + now.getMinutes();
    const sent = load('cd.sent', {});
    let changed = false, played = false;
    Object.keys(sent).forEach(id => { if (sent[id] !== k) { delete sent[id]; changed = true; } });
    const once = (id, name, title, body) => {
      if (sent[id]) return;
      sent[id] = k;
      changed = true;
      if (alertUser(name, title, body, id, played)) played = true; // one sound at a time
    };
    const just = m => nowMin >= m && nowMin < m + 2; // this very minute (or the one before, if the tab was asleep)
    const dp = dayPlan(k), blocks = blocksOn(k);
    if (dp.on && just(dp.to)) once(`d@${k}`, 'dayEnd', L().aDayEnd, L().aDayEndBody);
    blocks.forEach(blk => {
      const time = `${hm(blk.start)} – ${hm(blk.end)}`, pid = `${blk.e.plan || blk.e.id}@${blk.start}`; // re-planning keeps the same alert
      if (blk.e.id === LUNCH || blk.e.color === 'neutral') { if (just(blk.start)) once(`l:${pid}`, 'lunch', blk.e.id === LUNCH ? L().aLunch : blk.e.title, time); return; }
      if (just(blk.start)) once(`s:${pid}`, 'start', blk.e.title, `${L().aStart} · ${time}`);
      // The end of a block is silent when the next one starts right away or the day is over.
      if (just(blk.end) && !blocks.some(x => x.start === blk.end) && !(dp.on && dp.to === blk.end)) once(`e:${pid}`, 'end', blk.e.title, `${L().aEnd} · ${time}`);
      const left = blk.start - nowMin;
      if (left > 0 && left <= alerts.lead) once(`r:${pid}`, 'remind', blk.e.title, `${L().inMin(left)} · ${time}`);
    });
    if (changed) save('cd.sent', sent);
    extSchedule();
  }

  // The browser extension (toolbar button + side panel) reminds even when no calendar page is
  // open. It cannot read the calendar itself, so the page leaves it a ready list of the alerts
  // of the next 7 days in localStorage ('cd.ext'): time, texts and the sound of each one.
  let extLast = '';
  function extSchedule() {
    const now = Date.now(), list = [];
    const add = (name, at, title, body) => { const cfg = alerts.ev[name]; if (cfg.on && at > now) list.push({ t: at, n: name, title, body, s: cfg.s }); };
    for (let i = 0; i < 7; i++) {
      const day = addDays(new Date(), i), k = key(day), at = m => day.getTime() + m * 60000;
      const dp = dayPlan(k), blocks = blocksOn(k);
      if (dp.on) add('dayEnd', at(dp.to), L().aDayEnd, L().aDayEndBody);
      blocks.forEach(blk => {
        const time = `${hm(blk.start)} – ${hm(blk.end)}`;
        if (blk.e.id === LUNCH || blk.e.color === 'neutral') { add('lunch', at(blk.start), blk.e.id === LUNCH ? L().aLunch : blk.e.title, time); return; }
        add('start', at(blk.start), blk.e.title, `${L().aStart} · ${time}`);
        if (!blocks.some(x => x.start === blk.end) && !(dp.on && dp.to === blk.end)) add('end', at(blk.end), blk.e.title, `${L().aEnd} · ${time}`);
        add('remind', at(blk.start - alerts.lead), blk.e.title, `${L().inMin(alerts.lead)} · ${time}`);
      });
    }
    list.sort((a, b) => a.t - b.t);
    const json = JSON.stringify({ v: 1, vol: alerts.vol, sticky: alerts.sticky, list: list.slice(0, 150) });
    if (json === extLast) return;
    extLast = json;
    try { localStorage.setItem('cd.ext', json); } catch { /* storage unavailable */ }
  }

  // ----- Settings window: Notifications in the header menu -----
  let installEvent = null; // the browser offers to install the site as an app
  addEventListener('beforeinstallprompt', ev => { ev.preventDefault(); installEvent = ev; renderAlerts(); });
  addEventListener('appinstalled', () => { installEvent = null; renderAlerts(); });

  function renderAlerts() {
    const dlg = $('ntfDlg');
    if (!dlg.open) return;
    $('ntfSys').setAttribute('aria-pressed', notifOn());
    $('ntfSticky').setAttribute('aria-pressed', alerts.sticky);
    $('ntfLead').innerHTML = [5, 10, 15, 30].map(m => `<option value="${m}">${m}${L().min}</option>`).join('');
    $('ntfLead').value = alerts.lead;
    $('ntfVol').value = alerts.vol;
    $('ntfInstallBox').hidden = !installEvent;
    $('ntfEvents').replaceChildren(...ALERT_EVENTS.map(name => {
      const cfg = alerts.ev[name], row = el('div', `ntf-row${cfg.on ? '' : ' off'}`);
      const sw = el('button', 'plan-toggle');
      sw.type = 'button';
      sw.setAttribute('aria-pressed', cfg.on);
      sw.append(el('i'), el('span', '', L().alertNames[name]));
      sw.onclick = () => { cfg.on = !cfg.on; saveAlerts(); renderAlerts(); };
      const pick = el('select');
      pick.setAttribute('aria-label', L().alertNames[name]);
      pick.innerHTML = SOUND_IDS.map(id => `<option value="${id}">${L().sounds[id]}</option>`).join('');
      pick.value = cfg.s;
      pick.disabled = !cfg.on;
      pick.onchange = () => { cfg.s = pick.value; saveAlerts(); playSound(cfg.s); };
      const play = el('button', 'ntf-play');
      play.type = 'button';
      play.title = L().ntfPlay;
      play.setAttribute('aria-label', `${L().ntfPlay}: ${L().alertNames[name]}`);
      play.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>';
      play.disabled = !cfg.on || cfg.s === 'none';
      play.onclick = () => playSound(cfg.s);
      row.append(sw, pick, play);
      return row;
    }));
  }

  $('bell').onclick = () => { $('accMenu').hidden = true; $('menuBtn').setAttribute('aria-expanded', false); $('ntfDlg').showModal(); renderAlerts(); };
  $('ntfClose').onclick = () => $('ntfDlg').close();
  $('ntfDlg').addEventListener('click', ev => { if (ev.target === $('ntfDlg')) $('ntfDlg').close(); }); // click on the backdrop
  $('ntfSys').onclick = async () => {
    if (!('Notification' in window)) { toast(L().notifNone, L().notifNoneBody); return; }
    if (notifOn()) {
      save('cd.notif', false);
      toast(L().notifOff);
    } else {
      const p = await Notification.requestPermission();
      if (p !== 'granted') { toast(L().notifBlocked, L().notifBlockedBody); return; }
      save('cd.notif', true);
      push(L().notifOn, L().notifOnBody(alerts.lead), 'cd-on');
    }
    renderHead();
    renderAlerts();
  };
  $('ntfSticky').onclick = () => { alerts.sticky = !alerts.sticky; saveAlerts(); renderAlerts(); };
  $('ntfLead').onchange = () => { alerts.lead = +$('ntfLead').value; saveAlerts(); };
  $('ntfVol').oninput = () => { alerts.vol = +$('ntfVol').value; if (master) master.gain.value = alerts.vol / 100; };
  $('ntfVol').onchange = () => { saveAlerts(); playSound('ping'); };
  $('ntfInstall').onclick = async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice.catch(() => {});
    installEvent = null;
    renderAlerts();
  };

  // ---------- Day dial + timer ----------
  // The dial shows the day selected in the calendar as a gauge: a 270-degree arc from the first
  // working hour of that day (bottom-left) to the last one (bottom-right). Every project of the
  // day owns one ring; lines sit where the time is: blocks ticked "Task done", plus (today only)
  // the Start/Stop sessions. Tracked time belongs to the project (`plan` id for planner projects),
  // so it survives rebuilding the plan.
  let timer = { day: key(new Date()), sessions: [], run: null, sel: null, ...load('cd.timer3', {}) };
  delete timer.mode; delete timer.half;
  function saveTimer() { save('cd.timer3', timer); }
  const trackKey = e => e.plan || e.proj || e.id;
  { // sessions saved by older versions were keyed by the block id
    const toKey = id => { const e = events.find(x => x.id === id); return e ? trackKey(e) : id; };
    timer.sessions.forEach(s => { s.id = toKey(s.id); });
    if (timer.run) timer.run.id = toKey(timer.run.id);
    if (timer.sel) timer.sel = toKey(timer.sel);
  }
  let otherSel = { day: '', id: null }; // project shown in the centre when the selected day is not today
  const dialSel = k => (k === key(new Date()) ? timer.sel : otherSel.day === k ? otherSel.id : null);

  const R_OUT = 108, R_IN = 72, R_STEP = 12;
  const ARC0 = Math.PI * 0.75, ARC = Math.PI * 1.5; // screen angles, clockwise
  const arcPoint = (r, a) => `${(150 + r * Math.cos(a)).toFixed(1)} ${(150 + r * Math.sin(a)).toFixed(1)}`;
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs, parent) => {
    const n = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([a, v]) => n.setAttribute(a, v));
    parent.append(n);
    return n;
  };
  let ringLayer = null, tickLayer = null, arcLayer = null, ringCount = -1, tickMarkup = '', arcMarkup = '';

  // Projects of a day for the dial: one entry per project (lunch and rest are not projects).
  function dialProjects(k) {
    const map = new Map();
    projectsOn(k).forEach(e => {
      if (e.color === 'neutral') return;
      const id = trackKey(e);
      const p = map.get(id) || { id, title: e.title, color: e.color, slots: [], planned: [] };
      p.slots.push(...e.slots);
      p.planned.push(...(e.id === LUNCH ? (e.onDial ? e.slots : []) : e.slots.filter(x => x.done)));
      map.set(id, p);
    });
    return [...map.values()];
  }

  // Segments of a project in minutes from midnight; live tracking exists for today only.
  function segmentsOf(p, isToday) {
    const segs = p.planned.map(s => ({ a: s.start, b: s.end, planned: true }));
    if (!isToday) return segs;
    const mid = fromKey(timer.day).getTime(), toMin = ts => (ts - mid) / 60000;
    timer.sessions.forEach(s => { if (s.id === p.id) segs.push({ a: toMin(s.a), b: toMin(s.b) }); });
    if (timer.run && timer.run.id === p.id) segs.push({ a: toMin(timer.run.t0), b: toMin(Date.now()), live: true });
    return segs;
  }
  const dialTotal = (p, isToday) => segmentsOf(p, isToday).reduce((sum, s) => sum + (s.b - s.a), 0) * 60000;

  function rollover() {
    const k = key(new Date());
    if (timer.day === k) return;
    timer = { ...timer, day: k, sessions: [], run: null, sel: null }; // a new day starts with a clean dial
    const quiet = syncQuiet;
    syncQuiet = true; // the daily reset is not an edit to send to the cloud
    saveTimer();
    syncQuiet = quiet;
  }

  // Which project the centre of the dial shows for day k (kept if still valid, otherwise picked).
  function ensureDialSel(k) {
    const list = dialProjects(k), cur = dialSel(k);
    if (list.some(p => p.id === cur)) return cur;
    let pick = list[0];
    if (k === key(new Date())) {
      const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
      pick = list.find(p => p.slots.some(s => s.start <= nowMin && nowMin < s.end)) || list[0];
      timer.sel = pick ? pick.id : null;
    } else otherSel = { day: k, id: pick ? pick.id : null };
    return pick ? pick.id : null;
  }

  // A clicked block becomes the project in the centre of the dial for its day.
  function pickOnDial(e) {
    if (e.color === 'neutral') return;
    const id = trackKey(e);
    if (e.date === key(new Date())) { timer.sel = id; saveTimer(); } else otherSel = { day: e.date, id };
    renderTimer();
    document.querySelectorAll('.ev.active').forEach(n => n.classList.remove('active'));
    if (e.date === key(sel)) document.querySelectorAll(`.col[data-date="${e.date}"] .ev`).forEach(n => n.classList.toggle('active', n.dataset.key === id));
  }

  function stopRun() {
    if (!timer.run) return;
    if (Date.now() - timer.run.t0 >= 1000) timer.sessions.push({ id: timer.run.id, a: timer.run.t0, b: Date.now() });
    timer.run = null;
  }

  function buildDial() {
    const svg = $('dialSvg');
    ringLayer = svgEl('g', {}, svg);
    tickLayer = svgEl('g', {}, svg);
    arcLayer = svgEl('g', {}, svg);

    $('dialBtn').onclick = () => {
      if (GUEST) return; // a viewer only watches
      rollover();
      if (key(sel) !== timer.day) return; // the timer runs for today only
      const id = ensureDialSel(timer.day);
      if (!id) return; // nothing scheduled today
      const wasRunning = timer.run && timer.run.id === id;
      stopRun();
      if (!wasRunning) timer.run = { id, t0: Date.now() };
      if (alerts.ev.timer.on) playSound(alerts.ev.timer.s, wasRunning);
      saveTimer();
      renderTimer();
    };
  }

  function fmt(ms) { const m = Math.floor(ms / 60000); return `${Math.floor(m / 60)}:${pad(m % 60)}`; }

  function renderTimer() {
    rollover();
    const todayK = timer.day, k = key(sel), isToday = k === todayK;
    const list = dialProjects(k);
    const selId = ensureDialSel(k);
    if (timer.run && !dialProjects(todayK).some(p => p.id === timer.run.id)) timer.run = null; // its project is gone

    // Range of the gauge: the working hours set for this day, stretched to hold blocks outside them.
    const dp = dayPlan(k);
    let from = dp.on ? dp.from : planCfg.from, to = dp.on ? dp.to : planCfg.to;
    blocksOn(k).forEach(b => { from = Math.min(from, Math.floor(b.start / 60) * 60); to = Math.max(to, Math.ceil(b.end / 60) * 60); });
    const span = Math.max(to - from, 60);
    const angle = m => ARC0 + (m - from) / span * ARC;

    $('dialTitle').textContent = isToday ? L().projects : shortDate(k);
    $('dialHalf').textContent = `${L().total} ${fmt(list.reduce((sum, p) => sum + dialTotal(p, isToday), 0))}`;

    // Hour labels along the arc: whole hours only, thinned out for long days.
    const every = span <= 600 ? 60 : span <= 960 ? 120 : 180;
    let marks = '';
    for (let m = from; m <= from + span; m += every) {
      if (m !== from + span && from + span - m < every * 0.6) continue; // too close to the end label
      const a = angle(m), c = Math.cos(a), r = R_OUT + 12;
      marks += `<text class="tick" x="${(150 + r * c).toFixed(1)}" y="${(150 + r * Math.sin(a) + 4).toFixed(1)}" text-anchor="${c < -0.3 ? 'end' : c > 0.3 ? 'start' : 'middle'}">${Math.floor(m / 60)}</text>`;
    }
    if ((span % every) !== 0) { // the end of the day always gets its label
      const a = angle(from + span), c = Math.cos(a), r = R_OUT + 12;
      marks += `<text class="tick" x="${(150 + r * c).toFixed(1)}" y="${(150 + r * Math.sin(a) + 4).toFixed(1)}" text-anchor="start">${Math.floor((from + span) / 60)}</text>`;
    }
    if (marks !== tickMarkup) { tickMarkup = marks; tickLayer.innerHTML = marks; }

    const step = list.length > 1 ? Math.min(R_STEP, (R_OUT - R_IN) / (list.length - 1)) : 0;
    const radius = i => R_OUT - i * step;
    const rings = Math.max(list.length, 1); // an empty day still shows the gauge
    if (ringCount !== rings) {
      ringCount = rings;
      ringLayer.replaceChildren();
      for (let i = 0; i < rings; i++) svgEl('path', { class: 'ring', d: `M${arcPoint(radius(i), ARC0)} A${radius(i)} ${radius(i)} 0 1 1 ${arcPoint(radius(i), ARC0 + ARC)}` }, ringLayer);
    }

    let markup = '';
    const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
    list.forEach((p, i) => {
      const r = radius(i), c = (COLOR[p.color] || PALETTE[0]).arc;
      segmentsOf(p, isToday).forEach(s => {
        const a = clamp(s.a, from, from + span), b = clamp(s.b, from, from + span); // only the part inside the day
        if (b < a || (b === a && !s.live)) return;
        const a1 = angle(a), a2 = angle(b);
        markup += `<path class="arc" d="M${arcPoint(r, a1)} A${r} ${r} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${arcPoint(r, a2)}" stroke="${c}" style="filter:drop-shadow(0 0 4px ${c})"/>`;
        // White dot: only on the selected project, and only until that piece of work is finished.
        if (p.id === selId && (s.live || (s.planned && (k > todayK || (isToday && s.b > nowMin))))) {
          markup += `<circle class="${s.live ? 'live' : ''}" cx="${arcPoint(r, a2).replace(' ', '" cy="')}" r="3.5" fill="#fff"/>`;
        }
      });
    });
    if (markup !== arcMarkup) { arcMarkup = markup; arcLayer.innerHTML = markup; }

    const p = list.find(x => x.id === selId) || { id: null, title: '—', slots: [], planned: [] };
    const t = dialTotal(p, isToday), on = isToday && !!timer.run && timer.run.id === p.id;
    $('dialTime').innerHTML = `${fmt(t)}<small>:${pad(Math.floor(t / 1000) % 60)}</small>`;
    const btn = $('dialBtn'), tone = p.id ? (COLOR[p.color] || PALETTE[0]).soft : '';
    if (btn.dataset.tone !== tone) { // the button takes the colour of the selected project
      btn.dataset.tone = tone;
      btn.style.background = tone;
      btn.classList.remove('swap');
      void btn.offsetWidth; // restart the colour-change animation
      btn.classList.add('swap');
    }
    btn.title = p.id ? p.title : '';
    const icon = !isToday || GUEST ? '' : on ? 'stop' : 'play';
    if ($('dialState').dataset.icon !== icon) {
      $('dialState').dataset.icon = icon;
      $('dialState').innerHTML = icon === 'play' ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>'
        : icon === 'stop' ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>' : '';
    }
    btn.classList.toggle('run', on);
    btn.classList.toggle('idle', !isToday || !!GUEST);
    $('dialBtn').setAttribute('aria-label', isToday ? `${on ? L().stopTimer : L().startTimer}: ${p.title}` : p.title);
  }

  // ---------- Clock: the local time of wherever the person is ----------
  const clockFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const renderClock = () => { $('clock').textContent = clockFmt.format(new Date()); };

  // ---------- Planner ----------
  // The user lists projects; the planner turns them into calendar blocks.
  //   mode "days"  - flexible: N hours spread between a start date and a deadline, inside the
  //                  free working time. Nearest deadline first, at most two focus blocks of one
  //                  project per day while the deadlines allow it, harder work earlier in the day.
  //   mode "hours" - a short task at an exact time: one day, from-to. Flexible work goes around it.
  // Planner blocks are ordinary projects tagged with `plan: <task id>`. Blocks that have already
  // started stay in the calendar and count as done hours; everything later is re-planned.
  let tasks = load('cd.tasks', []) || [];
  let planCfg = { days: [1, 1, 1, 1, 1, 0, 0], from: 600, to: 1080, block: 120, gap: 15, ...load('cd.planCfg', {}) };
  // The default week is fixed: Monday to Friday, 10:00-18:00. Any day can get its own hours.
  planCfg.days = [1, 1, 1, 1, 1, 0, 0]; planCfg.from = 600; planCfg.to = 1080;
  if (!planCfg.byDate || typeof planCfg.byDate !== 'object') planCfg.byDate = {};
  { // exceptions for days long gone are dropped
    const old = key(addDays(new Date(), -21));
    Object.keys(planCfg.byDate).forEach(k => { if (k < old) delete planCfg.byDate[k]; });
  }
  // Working hours of a date: its own hours if they were set for that day, otherwise the usual ones.
  function usualDay(k) { return { on: !!planCfg.days[dow(fromKey(k))], from: planCfg.from, to: planCfg.to }; }
  function dayPlan(k) { return planCfg.byDate[k] || usualDay(k); }
  let planResult = null; // outcome of the last run: { byTask: { id: {...} }, blocks, days }
  const saveTasks = () => save('cd.tasks', tasks);
  const savePlanCfg = () => save('cd.planCfg', planCfg);
  const nowMinutes = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
  const fmtH = min => `${+(min / 60).toFixed(2)}${L().h}`;
  const isFixed = t => t.mode === 'hours';
  const endDate = t => (isFixed(t) ? t.date : t.deadline);
  // Time ranges of an exact-time task: from-to is the first one, further ones are kept in `more`.
  const fixedSlots = t => [{ start: t.from, end: t.to }, ...(t.more || [])].filter(s => s.end > s.start).map(s => ({ ...s })).sort((a, b) => a.start - b.start);
  const slotsTotal = slots => slots.reduce((sum, s) => sum + s.end - s.start, 0);
  const validTasks = () => tasks.filter(t => t.title.trim() && (isFixed(t) ? t.date && t.to > t.from : t.start && t.deadline));
  // Flexible projects need no hour estimate: the load follows from the difficulty,
  // as minutes of work per working day between the start date and the deadline.
  const RATE = [0, 60, 120, 180]; // easy, medium, hard
  const workdays = (fromK, toK) => {
    let n = 0;
    for (let d = fromKey(fromK), i = 0; key(d) <= toK && i < 800; d = addDays(d, 1), i++) n += dayPlan(key(d)).on ? 1 : 0;
    return n;
  };
  // The deadline is the day the project is handed over (by noon), so on that day the work on
  // it may only take the time before 11:00.
  const DUE_CUT = 660;
  const EVENING = [1200, 1260]; // when the work does not fit, a day may run until 20:00, at most until 21:00
  const dueRoom = k => { const dp = dayPlan(k); return dp.on ? Math.max(0, DUE_CUT - Math.max(dp.from, DAY_START)) : 0; };
  // The daily portion of a project on a given date: by difficulty, less on the deadline day.
  const dayRate = (t, k) => (!dayPlan(k).on ? 0 : k === t.deadline ? Math.min(RATE[t.diff], dueRoom(k)) : RATE[t.diff]);
  const rateSum = (t, fromK, toK) => {
    let sum = 0;
    for (let d = fromKey(fromK), i = 0; key(d) <= toK && i < 800; d = addDays(d, 1), i++) sum += dayRate(t, key(d));
    return sum;
  };
  const autoTotal = t => rateSum(t, t.start, t.deadline);
  // The hours of a flexible project are counted from the difficulty unless the user typed their own (`total`, minutes).
  const isManual = t => Number.isFinite(t.total);
  const planTotal = t => (isManual(t) ? t.total : autoTotal(t));
  // Minutes of a project's blocks that have already begun (they stay in the calendar as done).
  const startedOf = t => {
    const todayK = key(new Date()), now = nowMinutes();
    return events.reduce((sum, e) => sum + (e.plan !== t.id || e.date > todayK ? 0 : slotsTotal(e.date < todayK ? e.slots : e.slots.filter(s => s.start < now))), 0);
  };
  const todayCounts = () => { const dp = dayPlan(key(new Date())); return dp.on && nowMinutes() < dp.to; }; // today's working time is not over yet
  function autoLeft(t) { // what is still ahead, from today on
    if (isManual(t)) return Math.max(0, t.total - startedOf(t));
    const todayK = key(new Date()), now = nowMinutes();
    let from = t.start > todayK ? t.start : todayK, doneToday = 0;
    if (from === todayK) {
      if (!todayCounts()) from = key(addDays(new Date(), 1));
      else doneToday = events.reduce((sum, e) => sum + (e.plan === t.id && e.date === todayK ? e.slots.reduce((a, x) => a + (x.start < now ? x.end - x.start : 0), 0) : 0), 0);
    }
    return Math.max(0, rateSum(t, from, t.deadline) - doneToday);
  }
  // "1.5", "1,5", "1:30", "20m", "20 хв", "2h 30m" -> minutes (0 when it is not a duration).
  function parseDur(text) {
    const s = String(text).trim().toLowerCase().replace(',', '.');
    let m = s.match(/^(\d+):(\d{1,2})$/);
    if (m) return +m[1] * 60 + +m[2];
    m = s.match(/^(\d+(?:\.\d+)?)\s*(?:m|min|хв|мин|м)\.?$/);
    if (m) return Math.round(+m[1]);
    m = s.match(/^(\d+(?:\.\d+)?)\s*(?:h|год|ч|г)?\.?(?:\s*(\d+)\s*(?:m|min|хв|мин|м)?\.?)?$/);
    return m ? Math.round(+m[1] * 60 + (+m[2] || 0)) : 0;
  }
  const durText = min => (min < 60 ? `${min}${L().min}` : fmtH(min));

  // The first free time of a date for a task of `dur` minutes: after now (today), outside lunch
  // and the given busy blocks; the working hours come first, the evening after them.
  function firstFree(k, dur, busy) {
    const dp = dayPlan(k);
    let from = Math.max(dp.on ? dp.from : planCfg.from, DAY_START);
    if (k === key(new Date())) from = Math.max(from, Math.ceil((nowMinutes() + 1) / 5) * 5);
    let free = from < DAY_END ? [[from, DAY_END]] : [];
    const cut = (a, b) => {
      free = free.flatMap(([x, y]) => (b <= x || a >= y ? [[x, y]] : [[x, Math.min(a, y)], [Math.max(b, x), y]].filter(([p, q]) => q > p)));
    };
    if (lunch.on && dp.on) lunch.slots.forEach(s => cut(s.start, s.end));
    busy.forEach(e => { const pad = e.color === 'neutral' ? 0 : planCfg.gap; e.slots.forEach(s => cut(s.start - pad, s.end + pad)); });
    const hit = free.find(([x, y]) => y - x >= dur);
    return hit ? hit[0] : null;
  }
  // Exact-time tasks left on "first free time" get their time here, once; from then on they are
  // ordinary exact-time tasks the user can move. Returns the ids that were placed.
  function resolveAuto() {
    const todayK = key(new Date()), placed = [];
    const pending = validTasks().filter(t => isFixed(t) && t.auto);
    if (!pending.length) return placed;
    const { kept } = splitPlanned();
    pending.forEach(t => {
      if (t.date < todayK) return;
      const others = validTasks().filter(x => isFixed(x) && !x.auto && x !== t && x.date === t.date).map(x => ({ slots: fixedSlots(x) }));
      const busy = kept.filter(e => e.plan !== t.id && e.date === t.date).concat(others);
      const dur = t.to - t.from, start = firstFree(t.date, dur, busy);
      if (start == null) return;
      t.from = start; t.to = start + dur; t.auto = false;
      delete t.more;
      placed.push(t.id);
    });
    if (placed.length) saveTasks();
    return placed;
  }

  // What stays in the calendar when the plan is rebuilt: manual projects, planner blocks that have
  // already started, and planner blocks the user edited by hand (pinned). `pinned` = their minutes still ahead.
  function splitPlanned(keepPinned = true) {
    const today = key(new Date()), now = nowMinutes();
    const kept = [], pinned = {};
    const total = slots => slots.reduce((sum, s) => sum + s.end - s.start, 0);
    events.forEach(e => {
      if (!e.plan || !tasks.some(t => t.id === e.plan)) { kept.push(e); return; } // not (or no longer) the planner's
      if (e.pin && keepPinned) {
        const ahead = e.date > today ? e.slots : e.date === today ? e.slots.filter(s => s.start >= now) : [];
        // A hand-placed block stays - unless the plan has changed under it (an earlier deadline)
        // and it now lies past the handover: then it is planned again like any other.
        const t = tasks.find(x => x.id === e.plan);
        if (!(ahead.length && t && pastHandover(t, e.date, ahead) > 0)) {
          kept.push(e);
          pinned[e.plan] = (pinned[e.plan] || 0) + total(ahead);
          return;
        }
      }
      const slots = e.date > today ? [] : e.date === today ? e.slots.filter(s => s.start < now) : e.slots;
      if (slots.length) kept.push({ ...e, slots });
    });
    return { kept, pinned };
  }

  // Free working intervals of a day: working hours minus lunch and fixed projects (with a break around those).
  // `until` stretches the day into the evening (the planner does that when work does not fit).
  function freeIntervals(k, fixed, until) {
    const dp = dayPlan(k);
    if (!dp.on) return [];
    let from = Math.max(dp.from, DAY_START);
    const to = Math.min(Math.max(dp.to, until || 0), DAY_END);
    if (k === key(new Date())) from = Math.max(from, Math.ceil((nowMinutes() + 1) / 15) * 15);
    let free = from < to ? [[from, to]] : [];
    const cut = (a, b) => {
      free = free.flatMap(([x, y]) => (b <= x || a >= y ? [[x, y]] : [[x, Math.min(a, y)], [Math.max(b, x), y]].filter(([p, q]) => q > p)));
    };
    if (lunch.on) lunch.slots.forEach(s => cut(s.start, s.end));
    fixed.forEach(e => {
      const pad = e.color === 'neutral' ? 0 : planCfg.gap; // a break is a pause already
      if (e.date === k) e.slots.forEach(s => cut(s.start - pad, s.end + pad));
    });
    return free.filter(([x, y]) => y - x >= 30);
  }

  function schedule(even) {
    const { kept, pinned } = splitPlanned();
    const today = fromKey(key(new Date())), todayK = key(today), now = nowMinutes();
    const out = [], info = {};

    // Exact-time tasks first: they are placed as given and everything else goes around them.
    // A time that has already passed is still written to the calendar, ticked as done.
    let keep = kept;
    validTasks().filter(isFixed).forEach(t => {
      const old = events.find(e => e.plan === t.id);
      keep = keep.filter(e => e.plan !== t.id); // the task itself says where its block is
      if (t.auto) { info[t.id] = { fixed: true, nofit: true }; return; } // no free time was found for it
      const past = t.date < todayK || (t.date === todayK && t.from < now);
      info[t.id] = { fixed: true, past };
      const slots = fixedSlots(t);
      slots.forEach(x => {
        const was = old && old.slots.find(o => o.start === x.start && o.end === x.end);
        if (was ? was.done : !old && (t.date < todayK || (t.date === todayK && x.start < now))) x.done = true; // a time already gone is recorded as done
      });
      out.push({ id: old ? old.id : uid(), title: t.title.trim(), date: t.date, color: t.color, onDial: slots.every(x => x.done), plan: t.id, slots });
    });
    const busy = keep.concat(out);

    const byDeadline = (a, b) => a.t.deadline.localeCompare(b.t.deadline) || b.t.diff - a.t.diff;
    const firstDay = t => (t.start > todayK ? t.start : todayCounts() ? todayK : key(addDays(today, 1)));
    const list = validTasks().filter(t => !isFixed(t)).map(t => {
      const rem = Math.max(0, autoLeft(t) - (pinned[t.id] || 0)); // hand-placed blocks already cover part of it
      return { t, rem, alloc: {}, have: {}, days: [], short: 0, after: 0, eve: 0, late: 0, last2: null, nothing: rem === 0, over: t.deadline < todayK, quota: 0, placed: 0 };
    }).sort(byDeadline);
    // What a project already has in the calendar from today on (blocks placed by hand, blocks that have begun).
    keep.forEach(e => {
      const c = e.plan && e.date >= todayK && list.find(x => x.t.id === e.plan);
      if (c) c.have[e.date] = (c.have[e.date] || 0) + slotsTotal(e.slots);
    });
    const ext = {}; // days stretched into the evening: date -> the new end of the day

    // The calm plan (`even`): before anything is placed, every project gets its minutes for each
    // day. Projects are served in the order of their handover - the nearest one takes the time it
    // needs first - and each spreads its work evenly over its own days: from its start to the
    // deadline, where only the morning (until 11:00) counts. A day gives no more than it has.
    if (even) {
      const capLeft = {}, mornLeft = {}, eveLeft = {};
      // Work that fits into free intervals as focus blocks with a pause after each one.
      const pack = spans => spans.reduce((sum, [x, y]) => {
        for (let pos = x; y - pos >= 15;) { const len = Math.min(planCfg.block, y - pos); sum += len; pos += len + planCfg.gap; }
        return sum;
      }, 0);
      const see = k => {
        if (k in capLeft) return;
        const free = freeIntervals(k, busy);
        capLeft[k] = pack(free);
        mornLeft[k] = pack(free.filter(([x]) => x < DUE_CUT).map(([x, y]) => [x, Math.min(y, DUE_CUT)]));
        // Evening reserve: what the day gains when it runs until 20:00, and until 21:00.
        eveLeft[k] = EVENING.map(until => Math.max(0, pack(freeIntervals(k, busy, until)) - capLeft[k]));
      };
      const room = (c, k) => Math.max(0, k === c.t.deadline ? Math.min(capLeft[k], mornLeft[k]) : capLeft[k]);
      const give = (c, k, m, noon) => { c.alloc[k] = (c.alloc[k] || 0) + m; capLeft[k] -= m; if (k === c.t.deadline && !noon) mornLeft[k] -= m; };
      const take = (c, k, m) => { c.alloc[k] -= m; capLeft[k] += m; if (k === c.t.deadline) mornLeft[k] += m; };
      list.forEach((q, at) => {
        for (let d = fromKey(firstDay(q.t)), i = 0; key(d) <= q.t.deadline && i < 400; d = addDays(d, 1), i++) {
          const k = key(d);
          if (dayPlan(k).on) { see(k); q.days.push(k); }
        }
        let left = q.rem;
        // 1. Even days: a quarter of an hour at a time goes to the day of the project that has the
        //    least so far (what is already in the calendar counts); a full day is passed over.
        const load = k => (q.have[k] || 0) + (q.alloc[k] || 0);
        for (let n = 0; left > 0 && n < 20000; n++) {
          let best = null;
          q.days.forEach(k => { if (room(q, k) > 0 && (best === null || load(k) < load(best))) best = k; });
          if (best === null) break;
          const m = Math.min(15, room(q, best), left);
          give(q, best, m);
          left -= m;
        }
        // 2. Not enough: the projects served before it move their work off its days to other days
        //    of their own where there is still room (their deadlines stay safe); it takes what is freed.
        if (left > 0) q.days.filter(k => k !== q.t.deadline).reverse().forEach(k => {
          list.slice(0, at).forEach(c => {
            c.days.forEach(j => {
              if (left <= 0 || q.days.includes(j) || !(c.alloc[k] > 0)) return;
              const m = Math.floor(Math.min(c.alloc[k], room(c, j), left) / 15) * 15;
              if (m < 15) return;
              take(c, k, m);
              give(c, j, m);
              const got = Math.min(room(q, k), left);
              give(q, k, got);
              left -= got;
            });
          });
        });
        // 3. Still not enough: its days run into the evening - first until 20:00, then until 21:00.
        EVENING.forEach((until, tier) => {
          for (let pass = 0; left > 0 && pass < 20; pass++) {
            const open = q.days.filter(k => k !== q.t.deadline && eveLeft[k][tier] > 0);
            if (!open.length) break;
            const per = Math.max(15, Math.ceil(left / open.length / 15) * 15);
            open.forEach(k => {
              const m = Math.min(per, eveLeft[k][tier], left);
              if (m <= 0) return;
              q.alloc[k] = (q.alloc[k] || 0) + m;
              eveLeft[k] = eveLeft[k].map(v => v - m);
              ext[k] = Math.max(ext[k] || 0, until);
              left -= m;
            });
          }
        });
        // 4. The last resort is the rest of the deadline day (after 11:00): still better than a day past the deadline.
        if (left > 0 && q.days.includes(q.t.deadline)) {
          const m = Math.min(left, Math.max(0, capLeft[q.t.deadline]));
          if (m > 0) { give(q, q.t.deadline, m, true); left -= m; }
        }
        q.short = left;
      });
    }
    const lastDeadline = list.reduce((m, x) => (x.t.deadline > m ? x.t.deadline : m), todayK);
    const horizon = addDays(fromKey(lastDeadline), 21);

    for (let d = today, n = 0; d <= horizon && n < 180 && list.some(x => x.rem > 0); d = addDays(d, 1), n++) {
      const k = key(d), free = freeIntervals(k, busy, ext[k]);
      // Every day adds the minutes the project was given for it; what the day could not take is caught up later.
      list.forEach(c => { c.quota += c.alloc[k] || 0; });
      if (!free.length) continue;
      const due = c => c.t.deadline === k;

      // 1. Choose today's focus blocks: nearest deadline first, limited per project, not before its start date.
      //    Projects whose deadline has already passed must not starve the ones that can still make it.
      const chunks = [];
      // On the deadline day (and after it) a project takes whatever is still left of it.
      const cap = c => (even && k < c.t.deadline ? c.quota - c.placed : Infinity);
      const open = c => c.rem > 0 && cap(c) >= Math.min(15, c.rem) && (c.t.start || '') <= k;
      //    The blocks are measured against the free intervals one by one: a pause after each block,
      //    none across lunch or another busy time.
      let si = 0, spos = free[0][0];
      for (;;) {
        while (si < free.length && free[si][1] - spos < 15) { si++; if (si < free.length) spos = free[si][0]; }
        if (si >= free.length) break;
        const x = list.find(c => open(c) && c.t.deadline >= k) || list.find(open);
        if (!x) break;
        const here = free[si][1] - spos, want = Math.min(x.rem, cap(x)); // room in this interval; what is left of today's part
        let len = Math.min(planCfg.block, want, here);
        if (want - len > 0 && want - len < 30 && here >= want) len = want; // a little longer rather than a 15-minute stub
        const prev = chunks[chunks.length - 1];
        if (prev && prev.x === x && prev.si === si && len < 30) { // a short rest of the same project joins its block, without a pause
          prev.len += len;
          spos += len;
        } else {
          chunks.push({ x, len, si });
          spos += len + planCfg.gap;
        }
        x.rem -= len;
        x.placed += len;
      }
      // 2. Order them: what is handed over today goes first (the morning is its time), then harder work earlier in the day.
      chunks.sort((a, b) => due(b.x) - due(a.x) || b.x.t.diff - a.x.t.diff || byDeadline(a.x, b.x));
      // 3. Lay them into the free intervals with breaks in between.
      const slotsOf = new Map();
      let i = 0, pos = free[0][0];
      chunks.forEach(c => {
        let left = c.len;
        while (left > 0 && i < free.length) {
          let room = free[i][1] - pos;
          const lack = left - room; // a little short: start earlier and shorten the break before this block
          if (lack > 0 && lack <= planCfg.gap && pos - lack >= free[i][0]) { pos -= lack; room = left; }
          if (room < Math.min(left, 30)) { i++; if (i < free.length) pos = free[i][0]; continue; }
          const take = Math.min(left, room);
          const slots = slotsOf.get(c.x) || [];
          const prev = slots[slots.length - 1];
          if (prev && prev.end === pos) prev.end += take; else slots.push({ start: pos, end: pos + take });
          slotsOf.set(c.x, slots);
          left -= take;
          pos += take + planCfg.gap;
        }
        c.x.rem += left; // did not fit today: goes to the following days
        c.x.placed -= left;
      });
      slotsOf.forEach((slots, x) => {
        out.push({ id: uid(), title: x.t.title.trim(), date: k, color: x.t.color, onDial: false, plan: x.t.id, slots });
        if (k > x.t.deadline) x.late += slots.reduce((sum, s) => sum + s.end - s.start, 0);
        if (k === x.t.deadline) x.after += slots.reduce((sum, s) => sum + Math.max(0, s.end - Math.max(s.start, DUE_CUT)), 0);
        else x.eve += slots.reduce((sum, s) => sum + Math.max(0, s.end - Math.max(s.start, dayPlan(k).to)), 0);
        x.last2 = k;
      });
    }
    list.forEach(x => { info[x.t.id] = { rem: x.rem, late: x.late, last: x.last2, after: x.after, eve: x.eve, nothing: x.nothing, over: x.over }; });
    // Work past the deadline (or not placed at all) weighs far more than work after 11:00 on the deadline day.
    return { kept: keep, out, info, score: list.reduce((sum, x) => sum + (x.late + x.rem) * 1000 + x.after, 0) };
  }

  // `quiet`: the automatic run after any change - no message, the sheet stays as it is.
  const rowSync = new Map(); // task id -> redraws the fields of its row in the open sheet
  function runPlanner(quiet) {
    if (!validTasks().length) { if (quiet !== true) toast(L().planner, L().planNone); return; }
    const placed = resolveAuto();
    let r = schedule(true); // the calm plan: nearest handover first, each project spread evenly over its days...
    if (r.score > 0) { const tight = schedule(false); if (tight.score < r.score) r = tight; } // ...or, when that is not enough, everything as early as possible
    // The calendar is rewritten only when the plan really differs (block ids are new on every run).
    const next = r.kept.concat(r.out);
    const shape = list => JSON.stringify(list.filter(e => e.plan).map(e => [e.plan, e.date, e.title, e.color, e.slots.map(s => [s.start, s.end])]).sort());
    const changed = next.length !== events.length || shape(next) !== shape(events);
    if (changed) { events = next; saveEvents(); }
    planResult = {
      byTask: r.info,
      blocks: r.out.reduce((sum, e) => sum + e.slots.length, 0),
      days: new Set(r.out.map(e => e.date)).size,
    };
    if (changed) { render(); renderTimer(); checkReminders(); }
    updatePlanInfo();
    placed.forEach(id => { const redraw = rowSync.get(id); if (redraw) redraw(); });
    if ($('planDlg').open && planTab === 'stats') renderStats();
    if (quiet === true) return;
    toast(L().planSaved, L().planMade(planResult.blocks, planResult.days));
    // The sheet closes when everything fits; it stays open to show what does not.
    if (!Object.values(r.info).some(x => !x.fixed && x.rem + x.late > 0)) $('planDlg').close();
    else { planTab = 'projects'; renderPlanner(); }
  }

  // The plan follows every change by itself: a new or edited project, a moved deadline,
  // other working hours, a block added, moved or removed in the calendar.
  let planTimer = null;
  function autoPlan() {
    if (GUEST) return;
    clearTimeout(planTimer);
    planTimer = setTimeout(() => { if (dragging || !pop.hidden) autoPlan(); else runPlanner(true); }, 500);
  }

  function clearPlan() {
    clearTimeout(planTimer);
    events = splitPlanned(false).kept;
    saveEvents();
    planResult = null;
    render();
    renderTimer();
    updatePlanInfo();
  }

  const shortDate = k => { const d = fromKey(k); return `${L().daysShort[dow(d)]}, ${L().dayDate(d).split(', ')[1]}`; };

  // Notes under each project, the summary line and the sidebar card.
  function updatePlanInfo() {
    tasks.forEach(normalizeTask);
    const list = validTasks();
    const todayK = key(new Date()), now = nowMinutes();
    const left = t => (isFixed(t) ? slotsTotal(fixedSlots(t).filter(s => t.date > todayK || (t.date === todayK && s.start >= now))) : autoLeft(t));
    document.querySelectorAll('#planTasks .task-note').forEach(note => {
      const t = tasks.find(x => x.id === note.dataset.id), r = planResult && planResult.byTask[note.dataset.id];
      note.className = 'task-note';
      note.textContent = '';
      if (!t) return;
      if (!r) {
        if (!isFixed(t) && t.deadline < todayK) { note.textContent = L().planOver; note.classList.add('bad'); }
      } else if (r.nofit) { note.textContent = L().planNoRoom; note.classList.add('bad'); }
      else if (r.fixed) {
        note.textContent = `${r.past ? L().planRecorded : L().planFixed} ${shortDate(t.date)} · ${fixedSlots(t).map(s => `${hm(s.start)} – ${clock(s.end)}`).join(', ')}`;
        note.classList.add('ok');
      } else if (r.nothing) { note.textContent = r.over ? L().planOver : L().planAllDone; if (r.over) note.classList.add('bad'); }
      else if (r.rem + r.late > 0) { note.textContent = L().planShort(fmtH(r.rem + r.late)); note.classList.add('bad'); }
      else if (r.after > 0) { note.textContent = L().planAfter(fmtH(r.after)); note.classList.add('bad'); }
      else if (r.eve > 0) { note.textContent = `${L().planFits} · ${L().planEnds} ${shortDate(r.last)} · ${L().planEve(fmtH(r.eve))}`; note.classList.add('warn'); }
      else { note.textContent = `${L().planFits} · ${L().planEnds} ${shortDate(r.last)}`; note.classList.add('ok'); }
    });
    document.querySelectorAll('#planTasks input.dur[data-total]').forEach(i => {
      const t = tasks.find(x => x.id === i.dataset.total), r = planResult && planResult.byTask[i.dataset.total];
      if (t && !isManual(t) && i !== document.activeElement) i.value = durText(Math.max(0, autoTotal(t) - ((r && r.lost) || 0)));
    });
    const need = list.reduce((sum, t) => sum + left(t), 0);
    $('planSub').textContent = list.length ? `${L().planCount(list.length)} · ${fmtH(need)}` : L().planEmpty;
  }

  const field = (label, control, cls) => {
    const wrap = el('label', `fld ${cls || ''}`);
    wrap.append(el('span', '', label), control);
    return wrap;
  };
  const segmented = (cls, labels, active, onPick) => {
    const seg = el('div', `seg3 ${cls}`);
    seg.setAttribute('role', 'group');
    labels.forEach((label, i) => {
      const b = el('button', i === active ? 'on' : '', label);
      b.type = 'button';
      b.onclick = () => { [...seg.children].forEach((c, j) => c.classList.toggle('on', j === i)); onPick(i); };
      seg.append(b);
    });
    return seg;
  };

  function taskRow(t) {
    const row = el('div', 'task');
    const edited = () => { planResult = null; saveTasks(); updatePlanInfo(); autoPlan(); };
    // A field for a duration typed by hand: "2", "1.5", "1:30", "20m".
    const durInput = (label, onSet) => {
      const i = el('input', 'dur');
      i.type = 'text';
      i.inputMode = 'decimal';
      i.autocomplete = 'off';
      i.setAttribute('aria-label', label);
      i.title = L().planDurTip;
      i.onfocus = () => i.select();
      i.onkeydown = ev => { if (ev.key === 'Enter') i.blur(); };
      i.onchange = () => onSet(i.value.trim());
      return i;
    };
    // A time select that also shows a time outside its usual 15-minute steps.
    const withTime = (select, v) => {
      if (![...select.options].some(o => +o.value === v)) select.add(new Option(clock(v), v), [...select.options].find(o => +o.value > v) || null);
      select.value = v;
    };
    const sw = el('button', 'swatch t-sw');
    sw.type = 'button';
    sw.title = L().color;
    sw.setAttribute('aria-label', L().color);
    paint(sw, colorOf(t));
    // The same colour row as in the project popover, opened by the swatch.
    const colors = el('div', 'colors task-colors');
    colors.hidden = true;
    PALETTE.filter(c => c.id !== 'neutral').forEach(c => { // the hatched colour is for breaks, not for projects
      const b = el('button', c.id === t.color ? 'on' : '');
      b.type = 'button';
      b.setAttribute('aria-label', c.id);
      paint(b, c);
      b.onclick = () => {
        t.color = c.id;
        paint(sw, c);
        [...colors.children].forEach(x => x.classList.toggle('on', x === b));
        colors.hidden = true;
        edited();
      };
      colors.append(b);
    });
    sw.onclick = () => { colors.hidden = !colors.hidden; };
    const name = el('input', 't-name');
    name.type = 'text'; name.maxLength = 80; name.value = t.title; name.placeholder = L().titlePh;
    name.setAttribute('aria-label', L().planName);
    name.oninput = () => { t.title = name.value; edited(); };

    const fields = el('div', 'task-fields');
    const dateInput = (prop, onSet) => {
      const i = el('input');
      i.type = 'date';
      i.value = t[prop] || '';
      i.oninput = () => { t[prop] = i.value; if (onSet) onSet(); edited(); };
      return i;
    };
    const buildFields = () => {
      fields.className = `task-fields ${isFixed(t) ? 'by-hours' : 'by-days'}`;
      if (isFixed(t)) {
        // Short task at an exact time: date + from/to, the duration follows.
        // Further time ranges of the same day (added here or in the calendar) follow as extra rows.
        // The duration can be typed too (minutes are fine), and "first free time" lets the planner
        // find the place on that day by itself.
        const dur = durInput(L().planDur, raw => {
          const m = parseDur(raw);
          if (m > 0 && !t.more) t.to = Math.min(t.from + clamp(Math.round(m / 5) * 5, 5, DAY_END - DAY_START), DAY_END);
          buildFields();
          edited();
        });
        const shown = () => { dur.value = durText(slotsTotal(fixedSlots(t))); dur.readOnly = !!t.more; };
        const sync = () => { shown(); edited(); };
        const range = (s, a, b, main) => { // s: an object with the two minute values named a and b
          const from = el('select'), to = el('select');
          from.innerHTML = (main ? `<option value="auto">${L().planAuto}</option>` : '') + START_OPTS;
          to.innerHTML = END_OPTS;
          withTime(to, s[b]);
          if (main && t.auto) { from.value = 'auto'; to.disabled = true; } else withTime(from, s[a]);
          from.setAttribute('aria-label', L().planFrom);
          to.setAttribute('aria-label', L().planTo);
          from.onchange = () => {
            if (from.value === 'auto') { t.auto = true; buildFields(); edited(); return; }
            const len = s[b] - s[a]; // moving the start keeps the duration
            if (main) t.auto = false;
            s[a] = +from.value;
            s[b] = Math.min(s[a] + len, DAY_END);
            if (s[b] <= s[a]) s[a] = s[b] - 15;
            buildFields();
            edited();
          };
          to.onchange = () => { s[b] = +to.value; if (s[b] <= s[a]) { s[a] = Math.max(s[b] - 60, DAY_START); withTime(from, s[a]); } sync(); };
          return [from, to];
        };
        const [from, to] = range(t, 'from', 'to', true);
        const extra = (t.more || []).map(s => {
          const row = el('div', 'more-row'), rm = el('button', 'rm');
          rm.type = 'button';
          rm.title = L().removeTime;
          rm.setAttribute('aria-label', L().removeTime);
          rm.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';
          rm.onclick = () => { t.more = t.more.filter(x => x !== s); if (!t.more.length) delete t.more; buildFields(); edited(); };
          row.append(el('span'), ...range(s, 'start', 'end'), rm);
          return row;
        });
        const add = el('button', 'more-add', `+ ${L().addTime}`);
        add.type = 'button';
        add.onclick = () => {
          const last = Math.max(...fixedSlots(t).map(s => s.end)), start = clamp(last + 60, DAY_START, DAY_END - 60);
          t.more = (t.more || []).concat({ start, end: Math.min(start + 60, DAY_END) });
          buildFields();
          edited();
        };
        shown();
        add.hidden = !!t.auto; // more time ranges make sense once the time is known
        fields.replaceChildren(field(L().planDate, dateInput('date')), field(L().planFrom, from), field(L().planTo, to), field(L().planDur, dur), ...extra, add);
      } else {
        // Flexible project: hours spread between the start date and the deadline. They follow from
        // the dates and the difficulty until the user types their own number; an empty field
        // brings the automatic count back.
        let start, deadline;
        const total = durInput(L().planHours, raw => {
          const m = parseDur(raw);
          if (!raw) delete t.total;
          else if (m > 0) t.total = clamp(Math.round(m / 5) * 5, 5, 60000);
          recount();
          edited();
        });
        const back = el('button', 'dur-auto');
        back.type = 'button';
        back.title = L().planHoursAuto;
        back.setAttribute('aria-label', L().planHoursAuto);
        back.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.600-5.900"/><path d="M4 4v5h5"/></svg>';
        back.onclick = () => { delete t.total; recount(); edited(); };
        const box = el('div', 'dur-box');
        total.dataset.total = t.id;
        box.append(total, back);
        const recount = () => { total.value = durText(planTotal(t)); box.classList.toggle('own', isManual(t)); back.hidden = !isManual(t); };
        start = dateInput('start', () => { if (t.deadline < t.start) { t.deadline = t.start; deadline.value = t.deadline; } recount(); });
        deadline = dateInput('deadline', () => { if (t.start > t.deadline) { t.start = t.deadline; start.value = t.start; } recount(); });
        deadline.title = L().planDueTip;
        const diff = segmented('', L().diff, t.diff - 1, i => { t.diff = i + 1; recount(); edited(); });
        recount();
        fields.replaceChildren(field(L().planStart, start), field(L().planDeadline, deadline), field(L().planDiff, diff, 'wide'), field(L().planHours, box));
      }
    };
    rowSync.set(t.id, () => buildFields());
    const mode = segmented('t-mode', [L().modeDays, L().modeHours], isFixed(t) ? 1 : 0, i => {
      t.mode = i ? 'hours' : 'days';
      // A task switched to "Hours" for the first time is a quick one: today, at the first free time.
      if (i && t.auto === undefined) { t.auto = true; t.date = key(new Date()); t.to = Math.min(t.from + 60, DAY_END); delete t.more; }
      buildFields();
      edited();
    });
    mode.setAttribute('aria-label', L().planMode);

    const rm = el('button', 'rm t-rm');
    rm.type = 'button';
    rm.title = L().removeTask;
    rm.setAttribute('aria-label', L().removeTask);
    rm.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
    rm.onclick = () => {
      // Removing a project from the plan never removes anything from the calendar: its blocks
      // stay there as ordinary entries (`proj` keeps their tracked time and shared dial ring).
      events.forEach(e => { if (e.plan === t.id) { e.proj = e.plan; delete e.plan; delete e.pin; } });
      saveEvents();
      tasks = tasks.filter(x => x !== t);
      planResult = null;
      saveTasks();
      render();
      renderTimer();
      renderPlanner();
      autoPlan();
    };
    const note = el('div', 'task-note');
    note.dataset.id = t.id;
    buildFields();
    row.append(sw, name, mode, rm, colors, fields, note);
    return row;
  }

  // Older saved projects have no mode / start date / exact time yet.
  function normalizeTask(t) {
    const todayK = key(new Date());
    const nextHour = clamp(Math.ceil((nowMinutes() + 1) / 60) * 60, DAY_START, DAY_END - 60);
    if (t.mode !== 'hours') t.mode = 'days';
    if (!t.start) t.start = todayK;
    if (!t.deadline) t.deadline = key(addDays(new Date(), 7));
    if (!(t.hours > 0)) t.hours = 2;
    if (!t.diff) t.diff = 2;
    if (!t.date) t.date = todayK;
    if (!(t.from >= DAY_START)) t.from = nextHour;
    if (!(t.to > t.from)) t.to = Math.min(t.from + 60, DAY_END);
    if (t.total != null && !(Number.isFinite(t.total) && t.total >= 0)) delete t.total;
    if (t.more) {
      t.more = Array.isArray(t.more) ? t.more.filter(s => s && s.start >= DAY_START && s.end > s.start && s.end <= DAY_END) : [];
      if (!t.more.length) delete t.more;
    }
    return t;
  }

  // Planner sheet: two tabs. "Projects" lists what to plan; "Schedule" holds the working hours:
  // the week picked in the sheet day by day, the usual hours behind it, and focus/break settings.
  let planTab = 'projects', planWeek = weekStart(new Date());
  const hourly = (a, b) => Array.from({ length: (b - a) / 60 + 1 }, (_, i) => a + i * 60);
  const clock = v => (v === 1440 ? '24:00' : hm(v));
  const fillSelect = (s, values, label, value) => {
    s.innerHTML = values.map(v => `<option value="${v}">${label(v)}</option>`).join('');
    s.value = value;
  };
  // Everything that depends on the working hours: calendar scale, dial, lunch, plan notes.
  const scheduleChanged = () => { planResult = null; savePlanCfg(); render(); renderTimer(); renderPlanner(); autoPlan(); };

  // Hours of one specific date. Setting them back to the usual hours removes the exception.
  function setDay(k, patch) {
    const next = { ...dayPlan(k), ...patch };
    if (next.to <= next.from) { if ('from' in patch) next.to = Math.min(next.from + 60, DAY_END); else next.from = Math.max(next.to - 60, DAY_START); }
    const usual = usualDay(k);
    if (next.on === usual.on && next.from === usual.from && next.to === usual.to) delete planCfg.byDate[k];
    else planCfg.byDate[k] = { on: next.on, from: next.from, to: next.to };
    scheduleChanged();
  }

  function renderPlanWeek() {
    const first = L().dayDate(planWeek).split(', ')[1], last = L().dayDate(addDays(planWeek, 6)).split(', ')[1];
    $('planWeekLabel').textContent = `${first} – ${last}`;
    const todayK = key(new Date());
    $('planWeek').replaceChildren(...Array.from({ length: 7 }, (_, i) => {
      const d = addDays(planWeek, i), k = key(d), dp = dayPlan(k), custom = !!planCfg.byDate[k];
      const row = el('div', `day-row${custom ? ' custom' : ''}${k === todayK ? ' today' : ''}`);
      const chip = el('button', `day-chip${dp.on ? ' on' : ''}`);
      chip.type = 'button';
      chip.setAttribute('aria-pressed', dp.on);
      chip.append(el('span', '', L().daysShort[i]), el('b', '', d.getDate()));
      chip.onclick = () => setDay(k, { on: !dp.on });
      const from = el('select'), to = el('select');
      from.setAttribute('aria-label', L().planFrom);
      to.setAttribute('aria-label', L().planTo);
      fillSelect(from, hourly(DAY_START, DAY_END - 60), hm, dp.from);
      fillSelect(to, hourly(DAY_START + 60, DAY_END), clock, dp.to);
      from.disabled = to.disabled = !dp.on;
      from.onchange = () => setDay(k, { from: +from.value });
      to.onchange = () => setDay(k, { to: +to.value });
      row.append(chip, from, el('span', 'dash', '–'), to);
      return row;
    }));
  }

  function renderPlanner() {
    $('planDlg').dataset.tab = planTab;
    document.querySelectorAll('#planTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === planTab));
    renderPlanWeek();
    const half = (a, b) => Array.from({ length: (b - a) / 30 + 1 }, (_, i) => a + i * 30);
    fillSelect($('planBlock'), [60, 90, 120, 180, 240], fmtH, planCfg.block);
    fillSelect($('planGap'), [0, 10, 15, 30], v => (v ? `${v}${L().min}` : L().noBreak), planCfg.gap);
    fillSelect($('planLunchFrom'), half(DAY_START, DAY_END - 30), hm, lunch.slots[0].start);
    fillSelect($('planLunchTo'), half(DAY_START + 30, DAY_END), clock, lunch.slots[0].end);
    $('planLunch').setAttribute('aria-pressed', !!lunch.on);
    $('planLunchFrom').disabled = $('planLunchTo').disabled = !lunch.on;
    tasks.forEach(normalizeTask);
    rowSync.clear();
    $('planTasks').replaceChildren(...(tasks.length ? tasks.map(taskRow) : [el('p', 'plan-empty', L().planNoTasks)]));
    updatePlanInfo();
    if (planTab === 'stats') renderStats();
  }

  // Blocks that got extra time ranges in the calendar before the plan learned to follow them:
  // an exact-time task still matching the first range of its block takes over the other ranges,
  // so the next Save does not drop them.
  function adoptExtraTimes() {
    let changed = false;
    tasks.forEach(t => {
      if (!isFixed(t) || t.more) return;
      const e = events.find(x => x.plan === t.id);
      if (!e || e.date !== t.date || e.slots.length < 2) return;
      const slots = e.slots.map(s => ({ ...s })).sort((a, b) => a.start - b.start);
      if (slots[0].start !== t.from || slots[0].end !== t.to) return;
      t.more = slots.slice(1).map(x => ({ start: x.start, end: x.end }));
      changed = true;
    });
    if (changed) saveTasks();
  }

  function buildPlanner() {
    const dlg = $('planDlg');
    $('planCard').onclick = () => { if (GUEST) planTab = 'stats'; planWeek = weekStart(sel); statMonth = new Date(sel.getFullYear(), sel.getMonth(), 1); adoptExtraTimes(); renderPlanner(); dlg.showModal(); };
    // Statistics: month arrows, and one tooltip shared by the chart columns, project rows and activity cells.
    const pane = $('planStats'), tip = el('div', 'st-tip');
    tip.hidden = true;
    pane.append(tip);
    pane.addEventListener('click', ev => {
      const b = ev.target.closest('[data-step], [data-stab], [data-sort]');
      if (!b) return;
      if (b.dataset.step) statMonth = new Date(statMonth.getFullYear(), statMonth.getMonth() + +b.dataset.step, 1);
      else if (b.dataset.stab) statTab = b.dataset.stab;
      else statSort = { by: b.dataset.sort, dir: statSort.by === b.dataset.sort ? -statSort.dir : b.dataset.sort === 'name' ? 1 : -1 }; // the same column again turns the order round
      renderStats();
    });
    pane.addEventListener('pointerover', ev => {
      const t = ev.target.closest('[data-tip]');
      if (!t) { tip.hidden = true; return; }
      tip.innerHTML = t.dataset.tip;
      tip.hidden = false;
      const box = pane.getBoundingClientRect(), r = t.getBoundingClientRect();
      tip.style.left = `${clamp(r.left + r.width / 2 - box.left - tip.offsetWidth / 2, 0, Math.max(0, box.width - tip.offsetWidth))}px`;
      tip.style.top = `${r.top - box.top - tip.offsetHeight - 8}px`;
    });
    pane.addEventListener('pointerleave', () => { tip.hidden = true; });
    $('planClose').onclick = () => dlg.close();
    dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); }); // click on the backdrop
    document.querySelectorAll('#planTabs button').forEach(b => { b.onclick = () => { planTab = b.dataset.tab; renderPlanner(); }; });
    $('planWeekPrev').onclick = () => { planWeek = addDays(planWeek, -7); renderPlanWeek(); };
    $('planWeekNext').onclick = () => { planWeek = addDays(planWeek, 7); renderPlanWeek(); };
    [['planBlock', 'block'], ['planGap', 'gap']].forEach(([id, prop]) => {
      $(id).onchange = () => { planCfg[prop] = +$(id).value; scheduleChanged(); };
    });
    // Lunch break: shown in the calendar on working days and kept free by the planner.
    const lunchChanged = () => { planResult = null; saveLunch(); render(); renderTimer(); renderPlanner(); autoPlan(); };
    $('planLunch').onclick = () => { lunch.on = !lunch.on; lunchChanged(); };
    $('planLunchFrom').onchange = $('planLunchTo').onchange = ev => {
      let start = +$('planLunchFrom').value, end = +$('planLunchTo').value;
      if (end <= start) { if (ev.target.id === 'planLunchFrom') end = Math.min(start + 60, DAY_END); else start = Math.max(end - 60, DAY_START); }
      lunch.slots = [{ start, end }];
      lunchChanged();
    };
    $('planAdd').onclick = () => {
      // Newest first; it gets the first project colour that is not taken yet.
      const hues = PALETTE.filter(c => c.id !== 'neutral');
      const free = hues.find(c => !tasks.some(t => t.color === c.id)) || hues[tasks.length % hues.length];
      tasks.unshift(normalizeTask({ id: uid(), title: '', color: free.id }));
      planResult = null;
      planTab = 'projects';
      saveTasks();
      renderPlanner();
      $('planDlg').querySelector('.plan-body').scrollTop = 0;
      document.querySelector('#planTasks .t-name').focus();
    };
    $('planRun').onclick = runPlanner;
    $('planClear').onclick = clearPlan;
    updatePlanInfo();
  }

  // ---------- Statistics (third tab of the planner sheet) ----------
  // Everything is counted from the calendar. A block is "done" once its time has passed or it is
  // ticked "Task done"; what is still ahead is "planned". Lunch and rest (neutral) are not work.
  // Blocks are grouped into projects by name, so hand-made and planned blocks of one project add up.
  let statMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let statTab = 'current', statSort = { by: 'end', dir: -1 }; // the list under the tiles: tasks of the plan, or every project ever
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dm = k => L().dayDate(fromKey(k)).split(', ')[1]; // "Nov 13" / "13 листопада"

  function statData() {
    const todayK = key(new Date()), now = nowMinutes();
    const projects = new Map();
    events.forEach(e => {
      const title = (e.title || '').trim();
      if (e.color === 'neutral' || !title) return;
      const id = title.toLowerCase();
      let p = projects.get(id);
      if (!p) projects.set(id, p = { id, title, color: e.color, done: 0, plan: 0, first: e.date, last: e.date, days: new Map() });
      if (e.date >= p.last) { p.last = e.date; p.color = e.color; p.title = title; } // the latest block names and colours the project
      if (e.date < p.first) p.first = e.date;
      let done = 0, plan = 0;
      e.slots.forEach(s => {
        const len = s.end - s.start;
        const d = s.done || e.date < todayK ? len : e.date > todayK ? 0 : clamp(now - s.start, 0, len);
        done += d; plan += len - d;
      });
      p.done += done; p.plan += plan;
      const day = p.days.get(e.date) || { done: 0, plan: 0 };
      day.done += done; day.plan += plan;
      p.days.set(e.date, day);
    });
    tasks.forEach(t => { const p = projects.get(t.title.trim().toLowerCase()); if (p) { p.task = t; p.color = t.color; } });
    return [...projects.values()];
  }

  function renderStats() {
    const pane = $('planStats'), tip = pane.querySelector('.st-tip');
    const all = statData();
    const todayK = key(new Date());
    const y = statMonth.getFullYear(), m = statMonth.getMonth(), n = new Date(y, m + 1, 0).getDate();
    const pre = `${y}-${pad(m + 1)}-`;
    const unit = L().h.trim();
    const num = min => String(+(min / 60).toFixed(1)).replace('.', lang === 'en' ? '.' : ',');
    const hrs = min => `${num(min)} ${unit}`;
    const tone = p => COLOR[p.color] || PALETTE[0];
    const sumIn = (p, test) => { let done = 0, plan = 0; p.days.forEach((v, k) => { if (test(k)) { done += v.done; plan += v.plan; } }); return { done, plan }; };
    const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="PATH"/></svg>';

    // ----- the chosen month -----
    const list = all.map(p => ({ p, ...sumIn(p, k => k.startsWith(pre)) })).filter(x => x.done + x.plan > 0)
      .sort((a, b) => b.done + b.plan - a.done - a.plan || a.p.title.localeCompare(b.p.title));
    const done = list.reduce((s, x) => s + x.done, 0), ahead = list.reduce((s, x) => s + x.plan, 0);
    const cols = Array.from({ length: n }, (_, i) => {
      const k = pre + pad(i + 1);
      const parts = list.map(x => ({ x, v: x.p.days.get(k) })).filter(q => q.v && q.v.done + q.v.plan > 0);
      return { k, i, parts, done: parts.reduce((s, q) => s + q.v.done, 0), total: parts.reduce((s, q) => s + q.v.done + q.v.plan, 0) };
    });
    const worked = cols.filter(c => c.done > 0).length;
    // Compared with the previous month over the same days, so a month in progress is not judged against a whole one.
    const pm = new Date(y, m - 1, 1), ppre = `${pm.getFullYear()}-${pad(pm.getMonth() + 1)}-`;
    const upTo = todayK.startsWith(pre) ? todayK.slice(8) : '31';
    const prev = all.reduce((s, p) => s + sumIn(p, k => k.startsWith(ppre) && k.slice(8) <= upTo).done, 0);
    const delta = done - prev;
    const vs = prev > 0 && Math.abs(delta) >= 6 ? `<em>${L().stVs(`${delta > 0 ? '▲' : '▼'} ${hrs(Math.abs(delta))}`, pm.getMonth())}</em>` : '';
    const tile = (cls, label, value, small, extra) => `<div class="st-tile ${cls}"><span>${label}</span><b>${value}${small ? `<small>${small}</small>` : ''}</b>${extra || ''}</div>`;

    let html = `<div class="st-head"><h4>${L().months[m]} ${y}</h4><div class="week-nav">
      <button type="button" data-step="-1" aria-label="${L().month} −1">${arrow.replace('PATH', 'm15 5-7 7 7 7')}</button>
      <button type="button" data-step="1" aria-label="${L().month} +1">${arrow.replace('PATH', 'm9 5 7 7-7 7')}</button></div></div>
      <div class="st-tiles">${tile('accent', L().stWorked, num(done), unit, vs)}${tile('', L().stAhead, num(ahead), unit)}${tile('', L().stCount, list.length)}${tile('', L().stAvg, worked ? num(done / worked) : '0', unit, worked ? `<em>${L().stDays(worked)}</em>` : '')}</div>`;

    // ----- current tasks: what is in the plan now, nearest deadline first -----
    {
      const now = nowMinutes();
      const rows = validTasks().map(t => {
        let did = 0, total = 0;
        events.forEach(e => {
          if (e.plan !== t.id) return;
          e.slots.forEach(s => {
            const len = s.end - s.start;
            total += len;
            did += s.done || e.date < todayK ? len : e.date > todayK ? 0 : clamp(now - s.start, 0, len);
          });
        });
        if (!total) total = isFixed(t) ? slotsTotal(fixedSlots(t)) : planTotal(t); // not in the calendar yet
        return { t, end: endDate(t), did, total };
      }).filter(x => x.end >= todayK || x.did < x.total).sort((a, b) => a.end.localeCompare(b.end) || a.t.title.localeCompare(b.t.title));
      const item = x => {
        const c = tone(x.t), left = Math.round((fromKey(x.end) - fromKey(todayK)) / 864e5);
        const when = isFixed(x.t) ? `${shortDate(x.end)} · ${fixedSlots(x.t).map(s => `${hm(s.start)} – ${clock(s.end)}`).join(', ')}` : L().stDue(shortDate(x.end));
        const badge = left < 0 ? `<em class="late">${L().stOverdue}</em>` : `<em${left <= 1 ? ' class="soon"' : ''}>${L().stDaysLeft(left)}</em>`;
        return `<div class="st-task"><i class="st-sw" style="background:${c.soft}"></i>
          <div class="st-main"><b>${esc(x.t.title.trim())}</b><small>${esc(when)}</small></div>
          <div class="st-num">${badge}<span><b>${num(x.did)}</b> ${L().stOf} ${hrs(x.total)}</span></div>
          <div class="st-bar">${x.did > 0 && x.total > 0 ? `<i style="width:${Math.min(100, x.did / x.total * 100).toFixed(2)}%;background:${c.arc}"></i>` : ''}</div></div>`;
      };
      // ----- all projects ever kept in the calendar: name, first and last day, hours spent -----
      // Dates of the table are short enough for a phone: "Nov 13" / "13.11", the year only when it is not this one.
      const withYear = k => {
        const [y, mo, d] = k.split('-'), other = y !== todayK.slice(0, 4);
        return lang === 'en' ? `${T.en.months[+mo - 1].slice(0, 3)} ${+d}${other ? ` '${y.slice(2)}` : ''}` : `${d}.${mo}${other ? `.${y.slice(2)}` : ''}`;
      };
      const projects = all.map(p => {
        const t = p.task && !isFixed(p.task) ? p.task : null; // a planned project runs from its start date to its deadline
        return { p, start: t && t.start < p.first ? t.start : p.first, end: t && t.deadline > p.last ? t.deadline : p.last };
      });
      const order = { name: (a, b) => a.p.title.localeCompare(b.p.title), start: (a, b) => a.start.localeCompare(b.start), end: (a, b) => a.end.localeCompare(b.end), hours: (a, b) => a.p.done - b.p.done };
      projects.sort((a, b) => statSort.dir * order[statSort.by](a, b) || a.p.title.localeCompare(b.p.title));
      const head = (by, label, cls) => `<button type="button" class="${cls || ''}${statSort.by === by ? ' on' : ''}" data-sort="${by}">${label}<i>${statSort.by === by ? (statSort.dir > 0 ? '▲' : '▼') : ''}</i></button>`;
      const line = x => {
        const c = tone(x.p), ahead = x.p.plan > 0 ? `<small>${L().stOf} ${num(x.p.done + x.p.plan)}</small>` : '';
        return `<div class="st-prow"><span class="st-pname"><i style="background:${c.soft}"></i><b title="${esc(x.p.title)}">${esc(x.p.title)}</b></span>
          <span>${esc(withYear(x.start))}</span><span>${esc(withYear(x.end))}</span><span class="st-phours"><b>${num(x.p.done)}</b> ${unit}${ahead}</span></div>`;
      };
      const table = projects.length
        ? `<div class="st-ptable"><div class="st-prow st-phead">${head('name', L().stColName)}${head('start', L().stColStart)}${head('end', L().stColEnd)}${head('hours', L().stColHours, 'st-phours')}</div>
          ${projects.map(line).join('')}</div>`
        : `<p class="st-empty">${L().stNoData}</p>`;
      const tab = (id, label, n) => `<button type="button" role="tab" aria-selected="${statTab === id}" class="${statTab === id ? 'on' : ''}" data-stab="${id}">${label}<small>${n || ''}</small></button>`;
      html += `<div class="st-sec"><div class="st-switch" role="tablist">${tab('current', L().stTasks, rows.length)}${tab('all', L().stAll, projects.length)}</div>
        ${statTab === 'all' ? table : rows.length ? rows.map(item).join('') : `<p class="st-empty">${L().stNoTasks}</p>`}</div>`;
    }

    if (!list.length) html += `<p class="st-empty">${L().stEmpty}</p>`;
    else {
      // Hours by day: one stacked column per day, a project keeps its colour; done is saturated, planned is pale.
      const CH = 140, top = Math.ceil(Math.max(120, ...cols.map(c => c.total)) / 120) * 120;
      const column = c => {
        const seg = (min, bg) => (min > 0 ? `<i style="height:${Math.max(4, min / top * CH).toFixed(1)}px;background-color:${bg}"></i>` : '');
        const segs = c.parts.map(q => seg(q.v.done, tone(q.x.p).arc) + seg(q.v.plan, tone(q.x.p).soft)).join('');
        const rows = c.parts.map(q => `<span><i style="background:${tone(q.x.p).arc}"></i>${esc(q.x.p.title)}<em>${hrs(q.v.done + q.v.plan)}</em></span>`).join('');
        const text = `<b>${esc(shortDate(c.k))}${c.total ? ` · ${hrs(c.total)}` : ''}</b>${rows}`;
        const cls = `${c.k === todayK ? ' now' : ''}${dayPlan(c.k).on ? '' : ' off'}${c.i === 0 || (c.i + 1) % 5 === 0 ? ' k5' : ''}`;
        return `<div class="st-col${cls}" data-tip="${esc(text)}"><div class="st-stack">${segs}</div><span>${c.i + 1}</span></div>`;
      };
      html += `<div class="st-sec"><div class="st-h"><h4>${L().stByDay}</h4><span class="st-lg"><i></i>${L().stDone}<i class="p"></i>${L().stPlanned}</span></div>
        <div class="st-chart"><div class="st-y"><span>${top / 60}</span><span>${top / 120}</span><span>0</span></div><div class="st-cols">${cols.map(column).join('')}</div></div></div>`;
    }

    // ----- all projects ever saved in the calendar -----
    if (!all.length) html += `<p class="st-empty">${L().stNoData}</p>`;
    else {
      // ----- activity: done hours of every day over the last 26 weeks, one hue from light to dark -----
      const dayDone = new Map();
      all.forEach(p => p.days.forEach((v, k) => { if (v.done > 0) dayDone.set(k, (dayDone.get(k) || 0) + v.done); }));
      const WEEKS = 26, first = addDays(weekStart(new Date()), -(WEEKS - 1) * 7);
      let peak = 0;
      for (let i = 0; i < WEEKS * 7; i++) peak = Math.max(peak, dayDone.get(key(addDays(first, i))) || 0);
      let cells = '', lastMonth = -1, lastLabel = -9;
      for (let w = 0; w < WEEKS; w++) {
        const mon = addDays(first, w * 7);
        if (mon.getMonth() !== lastMonth && w - lastLabel > 2 && w < WEEKS - 1) {
          if (lastMonth !== -1 || mon.getDate() <= 7) { cells += `<span class="st-mo" style="grid-column:${w + 2} / span 3;grid-row:1">${L().months[mon.getMonth()].slice(0, 3)}</span>`; lastLabel = w; }
        }
        lastMonth = mon.getMonth();
        for (let d = 0; d < 7; d++) {
          const k = key(addDays(mon, d)), v = dayDone.get(k) || 0;
          const level = v && peak ? Math.min(4, Math.ceil(v / peak * 4)) : 0;
          cells += `<i class="l${level}${k > todayK ? ' fut' : ''}${k === todayK ? ' now' : ''}" style="grid-column:${w + 2};grid-row:${d + 2}" data-tip="${esc(`<b>${esc(shortDate(k))}</b><span>${v ? hrs(v) : '—'}</span>`)}"></i>`;
        }
      }
      [0, 2, 4].forEach(d => { cells += `<span class="st-wd" style="grid-column:1;grid-row:${d + 2}">${L().daysShort[d]}</span>`; });

      // A few facts drawn from the same days.
      let best = null, streak = 0;
      const byDow = Array.from({ length: 7 }, () => ({ sum: 0, n: 0 }));
      dayDone.forEach((v, k) => {
        if (!best || v > best.v) best = { k, v };
        const x = byDow[dow(fromKey(k))];
        x.sum += v; x.n++;
      });
      for (let d = new Date(), i = 0; i < 400; d = addDays(d, -1), i++) {
        const k = key(d);
        if (dayDone.get(k) > 0) streak++;
        else if (i > 0 && dayPlan(k).on) break; // days off do not break the run; today may not have started yet
      }
      const top = byDow.map((x, i) => ({ i, avg: x.n ? x.sum / x.n : 0 })).sort((a, b) => b.avg - a.avg)[0];
      const fact = (label, value, note) => `<div class="st-fact"><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
      html += `<div class="st-sec"><div class="st-h"><h4>${L().stActivity}</h4><small>${L().stWeeks}</small></div><div class="st-heat">${cells}</div>
        <div class="st-scale">${L().stLess}<i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>${L().stMore}</div>
        <div class="st-facts">${fact(L().stBest, best ? esc(shortDate(best.k)) : '—', best ? hrs(best.v) : '')}${fact(L().stStreak, streak, '')}${fact(L().stWeekday, top.avg ? L().days[top.i] : '—', top.avg ? `≈ ${hrs(top.avg)}` : '')}</div></div>`;
    }

    pane.innerHTML = html;
    if (tip) { tip.hidden = true; pane.append(tip); }
  }

  // ---------- Cloud sync (Firebase: Google sign-in + Firestore) ----------
  // After signing in with Google, projects, lunch and the timer live in one Firestore document
  // owned by that account (calendars/{uid}); every signed-in device listens to it in real time.
  const FB_URL = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  const fbConfig = window.FIREBASE_CONFIG || null; // filled in firebase-config.js
  let fb = null, user = null, docRef = null, unsub = null;
  let pushTimer = null, pendingRemote = null, justSignedIn = false, syncError = '';
  let members = [], guestMember = false, noOwn = false; // who may keep their own calendar; is the viewer one of them; this account may not
  let viewers = [], guestOwner = ''; // emails allowed to view this calendar; whose calendar a viewer looks at
  const setLocal = (k, v) => { if (GUEST) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };
  try { localStorage.removeItem('cd.sync'); } catch { /* storage unavailable */ } // old GitHub access token

  function markDirty() {
    setLocal('cd.updated', Date.now());
    setLocal('cd.dirty', true);
    schedulePush();
  }
  function schedulePush() {
    if (!user || GUEST) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushNow, 1200);
  }

  function setSyncState(state) {
    const b = $('cloud');
    b.dataset.state = state;
    const label = noOwn && user && !GUEST ? L().accNoOwn : { off: L().accIsOff, ok: L().accIsOk, busy: L().accIsBusy, error: `${L().accIsError}${syncError ? ': ' + syncError : ''}` }[state];
    b.title = label;
    b.setAttribute('aria-label', label);
    $('syncStatus').textContent = $('menuStatus').textContent = label;
    $('menuBtn').dataset.state = state;
    $('menuBtn').title = L().menu;
    $('menuBtn').setAttribute('aria-label', L().menu);
    $('mAccess').hidden = $('mLink').hidden = !user || !!GUEST || noOwn;
    $('mMine').hidden = !(GUEST && guestMember);
    $('mIn').hidden = !fbConfig || !!user;
    $('mOut').hidden = !user;
    // Under the app name: which account the calendar belongs to.
    $('brandSub').textContent = GUEST ? (guestOwner ? `${guestOwner} · ${L().viewOnly}` : L().viewOnly)
      : user ? (state === 'error' ? `${user.email} · ${L().accIsError}` : user.email) : L().syncLocal;
    $('accHelp').textContent = !fbConfig ? L().accNoConfig : user ? `${L().accAs} ${user.email}${GUEST ? ' · ' + L().viewOnly : ''}` : GUEST ? L().gateSignIn : L().accHelp;
    $('accIn').hidden = !fbConfig || !!user;
    $('accOut').hidden = !user;
    renderAccess();
  }

  // ----- People in the header menu: who was invited, when they last opened the calendar -----
  // A viewer's browser leaves a mark (calendars/{owner}/visits/{viewer}) once a minute while the
  // shared calendar is on screen; a fresh mark means the person is looking at it right now.
  const ONLINE_MS = 150000;
  let visits = new Map(), unsubVisits = null, sharedOpen = false, visitsReady = false; // email -> { id, seen }
  // The mark also keeps the viewer's sessions of the last week: [{ a: start, b: end }] in ms.
  // A mark that comes within ONLINE_MS of the previous one continues the same session.
  const WEEK_MS = 7 * 864e5;
  let beating = false, logOk = true, openPerson = null;
  async function beat() {
    if (!sharedOpen || !user || !GUEST || user.uid === GUEST || document.hidden || beating) return;
    beating = true;
    const ref = fb.doc(fb.$db, 'calendars', GUEST, 'visits', user.uid);
    const base = { email: (user.email || '').toLowerCase(), seen: fb.serverTimestamp() };
    try {
      if (!logOk) { await fb.setDoc(ref, base); return; }
      const snap = await fb.getDoc(ref), now = Date.now();
      const old = snap.exists() && Array.isArray(snap.data().log) ? snap.data().log : [];
      const log = old.filter(s => s && s.a > 0 && s.b >= s.a && now - s.b < WEEK_MS).map(s => ({ a: s.a, b: s.b })).slice(-200);
      const last = log[log.length - 1];
      if (last && now - last.b < ONLINE_MS) last.b = now; else log.push({ a: now, b: now });
      await fb.setDoc(ref, { ...base, log });
    } catch (err) {
      // Rules without the session log: keep at least the "online" mark.
      if (logOk && err.code === 'permission-denied') { logOk = false; fb.setDoc(ref, base).catch(() => { /* access was taken away */ }); }
    } finally { beating = false; }
  }
  const clockOf = ms => { const d = new Date(ms); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  function spanText(ms) {
    const m = Math.max(1, Math.round(ms / 60000));
    return m < 60 ? `${m} ${L().min}` : `${Math.floor(m / 60)} ${L().hShort}${m % 60 ? ` ${m % 60} ${L().min}` : ''}`;
  }
  // Sessions of one person for the last 7 days, newest day first.
  function personLog(v, online) {
    const box = el('div', 'person-log');
    // A mark left before sessions were recorded still counts as one short visit.
    const saved = v && v.log.length ? v.log : v && v.seen ? [{ a: v.seen, b: v.seen }] : [];
    const now = Date.now(), log = saved.filter(s => now - s.b < WEEK_MS).sort((x, y) => y.a - x.a);
    if (!log.length) { box.append(el('p', '', L().pNoLog)); return box; }
    const total = log.reduce((sum, s) => sum + (s.b - s.a), 0);
    box.append(el('p', 'person-sum', `${L().pWeek}: ${L().pVisits(log.length)} · ${spanText(total)}`));
    let day = '';
    log.forEach((s, i) => {
      const k = key(new Date(s.a));
      if (k !== day) { day = k; box.append(el('h5', '', k === key(new Date()) ? L().today : shortDate(k))); }
      const live = online && i === 0;
      const line = el('div', `person-visit${live ? ' live' : ''}`);
      line.append(el('span', '', `${clockOf(s.a)} – ${live ? L().pNow : clockOf(s.b)}`), el('em', '', spanText((live ? now : s.b) - s.a)));
      box.append(line);
    });
    return box;
  }
  function seenText(ms) {
    const d = new Date(ms), time = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    return L().pSeen(key(d) === key(new Date()) ? time : `${shortDate(key(d))}, ${time}`);
  }
  function renderPeople() {
    const box = $('menuPeople');
    box.hidden = !user || !!GUEST || !viewers.length;
    if (box.hidden) return;
    box.replaceChildren(...viewers.flatMap(mail => {
      const v = visits.get(mail), online = !!v && Date.now() - v.seen < ONLINE_MS;
      const row = el('div', `person${online ? ' online' : ''}`);
      const text = el('div', 'person-text');
      const seen = online ? L().pOnline : v && v.seen ? seenText(v.seen) : L().pNever;
      text.append(el('b', '', mail), el('small', '', members.includes(mail) ? `${seen} · ${L().ownTag}` : seen));
      // A press on the person opens their visits of the last week.
      const open = openPerson === mail;
      text.title = `${mail}\n${L().pShowLog}`;
      text.setAttribute('role', 'button');
      text.setAttribute('aria-expanded', open);
      text.tabIndex = 0;
      text.onclick = () => { openPerson = open ? null : mail; renderPeople(); };
      text.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); text.onclick(); } };
      const rm = el('button', 'person-rm');
      rm.type = 'button';
      rm.title = L().accRemove;
      rm.setAttribute('aria-label', `${L().accRemove}: ${mail}`);
      rm.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M10 7V5.2A1.2 1.2 0 0 1 11.2 4h1.6A1.2 1.2 0 0 1 14 5.2V7M6.5 7l.8 11.2A2 2 0 0 0 9.300 20h5.400a2 2 0 0 0 2-1.800L17.500 7M10.200 11v5M13.800 11v5"/></svg>';
      rm.onclick = async () => {
        if (await setViewers(viewers.filter(x => x !== mail), L().accGone)) {
          toast(L().accGone, mail);
          if (v) fb.deleteDoc(fb.doc(fb.$db, 'calendars', user.uid, 'visits', v.id)).catch(() => { /* nothing to clean */ });
        }
      };
      const dot = el('i', 'person-dot');
      dot.title = online ? L().pOnline : L().pOffline;
      row.append(dot, text, ...(isAdmin() ? [ownButton(mail, 'person-rm')] : []), rm);
      if (open) row.classList.add('open');
      return open ? [row, personLog(v, online)] : [row];
    }));
  }

  // ----- Own calendar: the site owner decides which invited people may keep a calendar of their own -----
  const isAdmin = () => !!user && user.uid === window.OWNER_UID;
  function ownButton(mail, cls) {
    const on = members.includes(mail);
    const b = el('button', `${cls} own${on ? ' on' : ''}`);
    b.type = 'button';
    b.title = on ? L().ownOn : L().ownOff;
    b.setAttribute('aria-label', `${b.title}: ${mail}`);
    b.setAttribute('aria-pressed', on);
    b.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11V8a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h5"/><path d="M4 10h16M8 3v4M16 3v4M18 15v6M15 18h6"/></svg>';
    b.onclick = () => setOwn(mail, !on);
    return b;
  }
  async function setOwn(mail, on) {
    const before = members;
    members = on ? [...members, mail] : members.filter(m => m !== mail);
    renderAccess();
    try {
      await fb.setDoc(docRef, { members }, { merge: true });
      accMsg(on ? L().ownGranted : L().ownRevoked);
      toast(on ? L().ownGranted : L().ownRevoked, mail);
    } catch (err) {
      members = before;
      renderAccess();
      accMsg(`${L().accIsError}: ${err.code || err.message}`);
    }
  }
  // ----- View access: the owner lists Google emails; those people open the calendar by a link -----
  const shareLink = () => `${location.origin}${location.pathname}?u=${user.uid}`;
  const accMsg = text => { $('accMsg').textContent = text; };
  function renderAccess() {
    renderPeople();
    $('accessCount').textContent = viewers.length || '';
    const box = $('access');
    box.hidden = !user || !!GUEST || noOwn;
    if (box.hidden) return;
    $('accLink').value = shareLink();
    $('accList').replaceChildren(...(viewers.length ? viewers.map(mail => {
      const row = el('div', 'acc-row');
      const rm = el('button', 'acc-rm');
      rm.type = 'button';
      rm.title = L().accRemove;
      rm.setAttribute('aria-label', `${L().accRemove}: ${mail}`);
      rm.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>';
      rm.onclick = () => setViewers(viewers.filter(v => v !== mail), L().accGone);
      const inv = el('button', 'acc-rm acc-inv');
      inv.type = 'button';
      inv.title = L().accInvite;
      inv.setAttribute('aria-label', `${L().accInvite}: ${mail}`);
      inv.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4 8 8 5.5L20 8"/></svg>';
      inv.onclick = () => invite(mail);
      row.append(el('span', '', mail), ...(isAdmin() ? [ownButton(mail, 'acc-rm')] : []), inv, rm);
      return row;
    }) : [el('p', 'acc-none', L().accNone)]));
  }
  async function setViewers(list, done) {
    const before = viewers, beforeOwn = members;
    viewers = list;
    members = members.filter(m => list.includes(m)); // no access, no own calendar
    renderAccess();
    try {
      await fb.setDoc(docRef, { viewers: list, owner: user.displayName || user.email, ...(isAdmin() ? { members } : {}) }, { merge: true });
      accMsg(done);
      return true;
    } catch (err) {
      viewers = before;
      members = beforeOwn;
      renderAccess();
      accMsg(`${L().accIsError}: ${err.code || err.message}`);
      return false;
    }
  }
  function addViewer() {
    const mail = $('accMail').value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { accMsg(L().accBadMail); return; }
    if (mail === (user.email || '').toLowerCase()) { accMsg(L().accOwn); return; }
    if (viewers.includes(mail)) { accMsg(L().accHas); return; }
    $('accMail').value = '';
    if (window.INVITE_URL) setViewers([...viewers, mail], L().accSaved).then(saved => { if (saved) invite(mail); }); // access first, then the letter
    else {
      invite(mail); // opened right in the click, so the browser does not block the new tab
      setViewers([...viewers, mail], L().accSaved);
    }
  }
  // The invitation is a ready letter in the owner's Gmail (the account they are signed in with):
  // recipient, subject and text are filled in, one press on Send is left.
  // With the sending script set up (INVITE_URL) the letter goes out by itself.
  async function invite(mail) {
    const url = window.INVITE_URL;
    if (url) {
      accMsg(L().invSending);
      try {
        const res = await fetch(url, { method: 'POST', body: JSON.stringify({ token: await user.getIdToken(), to: mail, lang, own: members.includes(mail) }) });
        const out = await res.json();
        if (!out.ok) throw new Error(out.error);
        accMsg(L().invSent(mail));
      } catch (err) { accMsg(`${L().invFailed}${err && err.message ? ': ' + err.message : ''}`); }
      return;
    }
    const q = new URLSearchParams({ view: 'cm', fs: '1', authuser: user.email, to: mail, su: L().invSubject, body: L().invBody(shareLink(), mail, user.displayName || user.email, members.includes(mail) ? `${location.origin}${location.pathname}` : '') });
    window.open(`https://mail.google.com/mail/?${q}`, '_blank', 'noopener');
  }

  // ----- Viewer side: the screen shown until the shared calendar may be opened -----
  function gate(state) {
    const g = $('gate');
    g.hidden = state === 'ok';
    if (g.hidden) return;
    $('gateTitle').textContent = L().gateTitle;
    $('gateText').textContent = { signin: L().gateSignIn, loading: L().gateLoading, denied: L().gateDenied(user ? user.email : ''), error: L().gateError }[state];
    $('gateIn').textContent = L().accIn;
    $('gateOut').textContent = L().gateOther;
    $('gateIn').hidden = state !== 'signin';
    $('gateOut').hidden = state !== 'denied';
  }
  function onShared(snap) {
    if (!snap.exists()) { gate('denied'); return; }
    try {
      const d = snap.data();
      guestOwner = d.owner || '';
      guestMember = GUEST === window.OWNER_UID && Array.isArray(d.members) && d.members.includes((user.email || '').toLowerCase());
      applyRemote({ ...JSON.parse(d.json), updated: d.updated });
      if ($('planDlg').open) renderPlanner();
      syncError = '';
      setSyncState('ok');
      gate('ok');
      if (!sharedOpen) { sharedOpen = true; beat(); } // the first mark of this visit
    } catch (err) { gate('error'); }
  }

  async function pushNow() {
    if (!user || GUEST) return;
    setSyncState('busy');
    try {
      const stamp = load('cd.updated', 0) || Date.now();
      setLocal('cd.updated', stamp);
      await fb.setDoc(docRef, { updated: stamp, json: JSON.stringify({ v: 1, events, lunch, timer, tasks, planCfg, alerts }) }, { merge: true }); // merge keeps the access list
      if (load('cd.updated', 0) === stamp) setLocal('cd.dirty', false); // nothing changed meanwhile
      syncError = '';
      setSyncState('ok');
    } catch (err) {
      if (err.code === 'permission-denied' && !isAdmin()) { noOwn = true; syncError = ''; setSyncState('off'); return; } // not allowed a calendar of their own
      syncError = err.code || err.message;
      setSyncState('error');
    }
  }

  function applyRemote(remote) {
    syncQuiet = true;
    events = Array.isArray(remote.events) ? remote.events : [];
    events.forEach(toSlots);
    events.forEach(adoptDone);
    lunch = { ...lunch, ...(remote.lunch || {}) };
    toSlots(lunch);
    if (!lunch.v) { lunch.color = 'neutral'; lunch.v = 2; }
    timer = { ...timer, ...(remote.timer || {}), mode: '12', half: null };
    if (Array.isArray(remote.tasks)) tasks = remote.tasks;
    if (remote.planCfg) planCfg = { ...planCfg, ...remote.planCfg };
    if (!planCfg.byDate || typeof planCfg.byDate !== 'object') planCfg.byDate = {};
    planCfg.days = [1, 1, 1, 1, 1, 0, 0]; planCfg.from = 600; planCfg.to = 1080; // the fixed default week
    planResult = null;
    if (remote.alerts) setAlerts(remote.alerts);
    saveEvents(); saveLunch(); saveTimer(); saveTasks(); savePlanCfg(); saveAlerts();
    setLocal('cd.updated', remote.updated || 0);
    setLocal('cd.dirty', false);
    syncQuiet = false;
    render();
    renderTimer();
    updatePlanInfo();
  }

  // Apply a cloud copy once the editor is closed and nothing is being dragged.
  function flushRemote() {
    if (!pendingRemote) return;
    if (!pop.hidden || dragging || $('planDlg').open) { setTimeout(flushRemote, 2000); return; }
    const d = pendingRemote;
    pendingRemote = null;
    try {
      applyRemote({ ...JSON.parse(d.json), updated: d.updated });
      syncError = '';
      setSyncState('ok');
    } catch (err) {
      syncError = err.message;
      setSyncState('error');
    }
  }

  function onRemote(snap) {
    if (snap.exists()) { const d = snap.data(); viewers = Array.isArray(d.viewers) ? d.viewers : []; members = Array.isArray(d.members) ? d.members : []; renderAccess(); }
    if (snap.metadata.hasPendingWrites) return; // our own write, still on its way
    const fresh = justSignedIn;
    justSignedIn = false;
    if (!snap.exists()) { pushNow(); return; } // first device: upload what is here
    const d = snap.data();
    // Right after signing in the cloud copy wins; later, unsent local edits win (last edit wins).
    if (!fresh && load('cd.dirty', false)) { schedulePush(); return; }
    if (d.updated === load('cd.updated', 0)) { syncError = ''; setSyncState('ok'); return; }
    pendingRemote = d;
    flushRemote();
  }

  async function startSync() {
    const dlg = $('syncDlg');
    // Menu under the arrow in the header: notifications, access, sign in / out.
    const menu = $('accMenu'), menuBtn = $('menuBtn');
    const showMenu = on => { menu.hidden = !on; menuBtn.setAttribute('aria-expanded', on); };
    menuBtn.onclick = () => showMenu(menu.hidden);
    document.addEventListener('pointerdown', ev => { if (!menu.hidden && !menu.contains(ev.target) && !menuBtn.contains(ev.target)) showMenu(false); });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') showMenu(false); });
    menu.addEventListener('click', ev => { const b = ev.target.closest('.mi'); if (b && b.id !== 'bell') showMenu(false); });
    $('mAccess').onclick = () => { setSyncState($('cloud').dataset.state || 'off'); dlg.showModal(); $('accMail').focus(); };
    $('mMine').onclick = () => { location.href = location.pathname; };
    $('mLink').onclick = async () => {
      try { await navigator.clipboard.writeText(shareLink()); toast(L().accCopied); } catch { setSyncState($('cloud').dataset.state || 'off'); dlg.showModal(); $('accLink').focus(); }
    };
    $('syncClose').onclick = () => dlg.close();
    $('accIn').onclick = $('gateIn').onclick = $('mIn').onclick = async () => {
      if (!fb) return;
      try {
        justSignedIn = true;
        await fb.signInWithPopup(fb.$auth, new fb.GoogleAuthProvider());
        dlg.close();
      } catch (err) {
        justSignedIn = false;
        syncError = err.code || err.message;
        setSyncState('error');
      }
    };
    $('accOut').onclick = $('gateOut').onclick = $('mOut').onclick = async () => { if (fb) await fb.signOut(fb.$auth); dlg.close(); };
    $('accAdd').onclick = addViewer;
    $('accMail').onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); addViewer(); } };
    $('accMail').oninput = () => accMsg('');
    $('accLink').onfocus = () => $('accLink').select();
    $('accCopy').onclick = async () => {
      try { await navigator.clipboard.writeText(shareLink()); } catch { $('accLink').select(); document.execCommand('copy'); }
      accMsg(L().accCopied);
    };
    setSyncState('off');
    if (GUEST) {
      gate(fbConfig ? 'loading' : 'error');
      setInterval(beat, 60000);
      document.addEventListener('visibilitychange', beat);
    }
    if (!fbConfig) return;
    try {
      const [app, auth, store] = await Promise.all([import(`${FB_URL}app.js`), import(`${FB_URL}auth.js`), import(`${FB_URL}firestore.js`)]);
      const instance = app.initializeApp(fbConfig);
      fb = { ...auth, ...store, $auth: auth.getAuth(instance), $db: store.getFirestore(instance) };
      fb.onAuthStateChanged(fb.$auth, u => {
        user = u;
        if (unsub) { unsub(); unsub = null; }
        syncError = '';
        if (unsubVisits) { unsubVisits(); unsubVisits = null; }
        visits = new Map();
        visitsReady = false;
        sharedOpen = false;
        members = [];
        noOwn = guestMember = false;
        viewers = [];
        accMsg('');
        if (GUEST) { // someone else's calendar: read it, never write
          setSyncState(u ? 'busy' : 'off');
          gate(u ? 'loading' : 'signin');
          if (u) unsub = fb.onSnapshot(fb.doc(fb.$db, 'calendars', GUEST), onShared, err => gate(err.code === 'permission-denied' ? 'denied' : 'error'));
          return;
        }
        if (!u) { setSyncState('off'); return; }
        docRef = fb.doc(fb.$db, 'calendars', u.uid);
        unsubVisits = fb.onSnapshot(fb.collection(fb.$db, 'calendars', u.uid, 'visits'), snap => {
          const fresh = new Map();
          snap.forEach(d => { const v = d.data(); if (v.email) fresh.set(v.email, { id: d.id, seen: v.seen && v.seen.toMillis ? v.seen.toMillis() : 0, log: Array.isArray(v.log) ? v.log : [] }); });
          // Someone who was away is looking at the calendar now (not on the first load).
          if (visitsReady) fresh.forEach((v, mail) => {
            const was = visits.get(mail), t = Date.now();
            if (t - v.seen < ONLINE_MS && !(was && t - was.seen < ONLINE_MS)) alertUser('visit', L().aVisit, mail, `v:${mail}`);
          });
          visits = fresh;
          visitsReady = true;
          renderPeople();
        }, () => { /* visit marks are optional: the calendar works without them */ });
        setSyncState('busy');
        unsub = fb.onSnapshot(docRef, onRemote, err => { syncError = err.code || err.message; setSyncState('error'); });
      });
    } catch (err) {
      syncError = L().accErrLoad;
      setSyncState('error');
      if (GUEST) gate('error');
    }
  }

  // ---------- Analytics (Google Analytics 4, only when GA_ID is set in firebase-config.js) ----------
  // Counts visits and a few actions. Nothing from the calendar itself is sent: no project names,
  // no emails, and the owner id is cut out of the shared link.
  const GA_ID = /^G-[A-Z0-9]{4,}$/.test(window.GA_ID || '') ? window.GA_ID : '';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  const track = (name, params) => { if (GA_ID) gtag('event', name, params || {}); };
  if (GA_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(s);
    gtag('js', new Date());
    gtag('config', GA_ID, {
      page_location: `${location.origin}${location.pathname}${GUEST ? '?shared' : ''}`,
      page_title: GUEST ? 'Designer Desk (shared)' : 'Designer Desk',
      calendar_mode: GUEST ? 'shared' : 'own',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    document.querySelectorAll('#lang button').forEach(b => b.addEventListener('click', () => track('language', { language: b.dataset.lang })));
    document.querySelectorAll('#seg button').forEach(b => b.addEventListener('click', () => track('calendar_view', { view: b.dataset.view })));
    $('planCard').addEventListener('click', () => track(GUEST ? 'statistics_open' : 'planner_open'));
    document.querySelectorAll('#planTabs button').forEach(b => b.addEventListener('click', () => track('planner_tab', { tab: b.dataset.tab })));
    ['accIn', 'gateIn', 'mIn'].forEach(id => $(id).addEventListener('click', () => track('login', { method: 'Google' })));
    $('accAdd').addEventListener('click', () => track('access_add'));
    $('mLink').addEventListener('click', () => track('share_link_copy'));
    $('accCopy').addEventListener('click', () => track('share_link_copy'));
  }

  // ---------- Session recordings (Microsoft Clarity, only when CLARITY_ID is set) ----------
  // Shows where people click and move. All text on the page is masked (data-clarity-mask on
  // <body>), so project names and emails never reach the recordings.
  const CLARITY_ID = /^[a-z0-9]{6,16}$/.test(window.CLARITY_ID || '') ? window.CLARITY_ID : '';
  if (CLARITY_ID) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
    document.head.append(s);
    window.clarity('set', 'calendar_mode', GUEST ? 'shared' : 'own');
  }

  // ---------- Narrow screens: a phone or the browser side panel ----------
  // The calendar takes the whole screen and shows one day at a time (the strip above picks the
  // day, the arrows move by a week); the dial, the clock and the month live on a second tab.
  const narrow = matchMedia('(max-width: 820px)');
  const compact = () => narrow.matches;
  function setTab(tab) {
    document.body.dataset.tab = tab;
    document.querySelectorAll('#tabbar [data-tab]').forEach(b => {
      b.classList.toggle('on', b.dataset.tab === tab);
      b.setAttribute('aria-pressed', b.dataset.tab === tab);
    });
    closeEditor();
    if (tab === 'cal') render(); else renderTimer();
  }
  document.querySelectorAll('#tabbar [data-tab]').forEach(b => { b.onclick = () => setTab(b.dataset.tab); });
  $('tabPlan').onclick = () => $('planCard').click();
  narrow.addEventListener('change', () => { closeEditor(); render(); renderTimer(); });
  { // swipe left / right over the day to go to the next / previous one
    let x0 = 0, y0 = 0, on = false;
    $('body').addEventListener('touchstart', ev => {
      on = compact() && view !== 'month' && ev.touches.length === 1 && !ev.target.closest('.ev');
      if (on) { x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; }
    }, { passive: true });
    $('body').addEventListener('touchend', ev => {
      if (!on) return;
      on = false;
      const dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      dragEndedAt = Date.now(); // the tap that ends the swipe must not open the editor
      select(addDays(sel, dx < 0 ? 1 : -1));
    }, { passive: true });
  }
  // ---------- Wiring ----------
  document.querySelectorAll('#seg button').forEach(b => { b.onclick = () => select(sel, b.dataset.view); });
  $('prev').onclick = () => shift(-1);
  $('next').onclick = () => shift(1);
  $('today').onclick = () => select(new Date());
  $('miniPrev').onclick = () => { miniMonth = new Date(miniMonth.getFullYear(), miniMonth.getMonth() - 1, 1); renderMini(); };
  $('miniNext').onclick = () => { miniMonth = new Date(miniMonth.getFullYear(), miniMonth.getMonth() + 1, 1); renderMini(); };

  applyLang();
  buildEditor();
  buildDial();
  buildPlanner();
  ensureDialSel(key(sel));
  render();
  renderTimer();
  renderClock();
  checkReminders();
  syncQuiet = false;
  startSync();
  setInterval(() => { renderTimer(); renderClock(); }, 1000);
  setInterval(checkReminders, 10000); // alerts on time, not half a minute late
  setInterval(() => {
    checkReminders();
    renderHead();
    renderPeople(); // online marks go stale by themselves
    if (view !== 'month' && pop.hidden && !dragging) renderGrid();
  }, 30000);
  // Keep the whole day fitted to the panel when the window size changes.
  new ResizeObserver(() => {
    if (view !== 'month' && !dragging && Math.abs(fitHour() - H) > 0.5) { closeEditor(); renderGrid(); }
  }).observe($('body'));
  addEventListener('resize', placePop);
})();
