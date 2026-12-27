const files={"6.webp": "images/asset-6.webp", "7.webp": "images/asset-5.webp","4.webp": "images/asset-7.webp", "5.webp": "images/asset-8.webp", "3.jpeg": "images/asset-9.jpeg", "mixed.webp": "images/asset-10.webp", "2.webp": "images/asset-11.webp", "doubles.webp": "images/asset-3.webp", "smash.webp": "images/asset-12.webp", "1.webp": "images/asset-13.webp", "badge.webp": "images/asset-1.webp"};
// Public club number only. Use country code and digits, without + or spaces.
window.clubWhatsApp = "972526486800";
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const photos = [
  ['6.webp','מאמן ושחקן צעיר','Coach and young player'],
  ['7.webp','שחקן בחולצה כתומה במהלך משחק','Player in orange during a match'],
  ['smash.webp','שחקן מכבי אשדוד מזנק לחבטה','Ashdod player jumping for an overhead shot'],
  ['3.jpeg','שחקני המועדון עם גביעים על דוכן המנצחים','Club players with trophies on the podium'],
  ['doubles.webp','שני שחקנים בכחול במשחק זוגות','Two players in blue playing doubles'],
  ['1.webp','שחקני הנוער עם מדליות וגביעים','Junior players with medals and trophies'],
  ['mixed.webp','זוג מעורב ליד הרשת','Mixed doubles at the net'],
  ['2.webp','שחקנים עם מדליות בסיום התחרות','Players with medals after a tournament'],
  ['4.webp','מפגש קבוצות באולם הבדמינטון','Teams meeting on the badminton court'],
  ['5.webp','תמונה קבוצתית בטקס הסיום','Group photo at the closing ceremony']
];
const slides = [4,2,6];
let slide = 0, selected = 0;
function save(key, value) {
  try { localStorage.setItem(key,JSON.stringify(value)); } catch {}
}
function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
document.querySelectorAll('.flight-diagram').forEach(el=>el.remove());
const MACCABIAH_IMAGE='images/maccabiah-2026.png';
// Expanded club content, supplied by the club member.
const ruText = {
  "Skip to content":"Перейти к содержанию","Maccabi Ashdod":"Маккаби Ашдод","Badminton Club":"Клуб бадминтона","Contact":"Контакты","Home":"Главная","Our club":"О клубе","Training":"Тренировки","Community":"Сообщество","Gallery":"Галерея","Training fees":"Оплата тренировок","THE GAME.":"ИГРА.","THE PEOPLE.":"ЛЮДИ.","THE FUTURE.":"БУДУЩЕЕ.","GET IN TOUCH":"СВЯЗАТЬСЯ","Our game.":"Наша игра.","Our future.":"Наше будущее.","Join the club":"Вступить в клуб","Discover our club":"О нашем клубе","A legacy of champions":"Наследие чемпионов","Early years":"Первые годы","Championships":"Чемпионаты","Today":"Сегодня","From Ashdod to the world":"Из Ашдода — в мир","The people behind our heritage":"Люди, создавшие клуб","Building the next generation":"Растим новое поколение","Training enquiries":"О тренировках","Beyond the court":"За пределами корта","Friendships between clubs":"Дружба между клубами","Camps, experiences and events":"Сборы и мероприятия","A day of experiences":"День ярких впечатлений","Talk to the club":"Свяжитесь с нами","Membership / Training fees":"Членство / Оплата тренировок","Monthly training fees":"Ежемесячная оплата тренировок","Online payments are not open yet. For the monthly rate and payment arrangements, contact the club with your group and training month. Please never send card details in messages.":"Онлайн-оплата пока недоступна. Чтобы узнать стоимость и порядок оплаты, свяжитесь с клубом, указав группу и месяц занятий. Не отправляйте данные банковской карты в сообщениях.","Ask about fees on WhatsApp":"Узнать об оплате в WhatsApp","← Back to home":"← На главную","Photo gallery":"Фотогалерея","Accessibility":"Доступность","Text size":"Размер текста","Contrast":"Контрастность","Default":"Обычная","Soft":"Мягкая","High":"Высокая","Grayscale":"Оттенки серого","Underline links":"Подчеркнуть ссылки","Reduce motion":"Уменьшить анимацию","Plain font and wider spacing":"Простой шрифт и увеличенные интервалы","Reset settings":"Сбросить настройки"
};
const ruLabels = {"Menu":"Меню","Previous photo":"Предыдущее фото","Next photo":"Следующее фото","Close":"Закрыть","Accessibility options":"Настройки доступности","Photo gallery":"Фотогалерея","Player in orange during a match":"Игрок в оранжевой футболке во время матча","Coach talking with a young player on court":"Тренер беседует с юным игроком на корте","Junior players with medals and trophies":"Юные игроки с медалями и кубками","Club players together at the closing ceremony":"Игроки клуба на церемонии закрытия"};
const ruPhotos = ["Тренер и юный игрок","Игрок в оранжевой футболке во время матча","Игрок Ашдода в прыжке перед ударом","Игроки клуба с кубками на пьедестале","Два игрока в синем в парном матче","Юные игроки с медалями и кубками","Смешанная пара у сетки","Игроки с медалями после турнира","Встреча команд в зале бадминтона","Групповое фото на церемонии закрытия"];
const contentRows = [
["A home for badminton in Ashdod. Training, achievement and a community that grows together.","בית לבדמינטון באשדוד, לכל גיל ולכל רמה. מועדון שמחבר בין ספורט, הישגים, חברות וקהילה שצומחת יחד.","A home for badminton in Ashdod, for every age and skill level. A club that brings sport, achievement, friendship and a growing community together.","Дом бадминтона в Ашдоде для всех возрастов и уровней. Клуб, объединяющий спорт, достижения, дружбу и растущее сообщество."],
["A home for badminton in Ashdod. A tradition of achievement, a love of the game and a new generation of champions.","מקום שבו מתחילים מגלים את המשחק, שחקנים מנוסים מתקדמים, ודורות חדשים גדלים לצד מסורת של הישגים. בדמינטון משלב מהירות, דיוק, חשיבה טקטית ושיתוף פעולה – על המגרש ומחוצה לו.","A place where beginners discover the game, experienced players progress and new generations grow alongside a tradition of achievement. Badminton combines speed, precision, tactical thinking and teamwork, on and off the court.","Место, где новички открывают для себя игру, опытные спортсмены развиваются, а новые поколения продолжают традицию достижений. Бадминтон объединяет скорость, точность, тактическое мышление и командную работу."],
["Maccabi Ashdod has won national championships across decades. Its competitive tradition connects generations and inspires the next.","מכבי אשדוד זכתה באליפויות ישראל לאורך עשרות שנים. מהתחלה של מועדון קטן, שמנה לכל היותר כ־20 משתתפים, צמחה קהילה של יותר מ־200 שחקנים ומתאמנים, מילדים ונוער ועד מבוגרים וגמלאים. המסורת התחרותית היא חלק חשוב מזהות המועדון ומעניקה השראה לדור הבא.","Maccabi Ashdod has won national championships across decades. From a small club with around 20 participants at most, it has grown into a community of more than 200 players and trainees, from children and teenagers to adults and seniors. Its competitive tradition remains a source of inspiration for new generations.","Маккаби Ашдод завоёвывал национальные чемпионские титулы на протяжении десятилетий. Из небольшого клуба, в котором было не более примерно 20 участников, он вырос в сообщество более чем 200 спортсменов: детей, подростков, взрослых и людей старшего возраста. Спортивные традиции вдохновляют новые поколения."],
["Recorded championship years: 1977, 1979, 1980, 1981, 1982, 1984, 1986, 1987, 1993, 1994, 1995, 1996, 2002, 2005.","שנות האליפות המתועדות: 1977, 1979, 1980, 1981, 1982, 1984, 1986, 1987, 1993, 1994, 1995, 1996, 2002, 2005.","Recorded championship years: 1977, 1979, 1980, 1981, 1982, 1984, 1986, 1987, 1993, 1994, 1995, 1996, 2002, 2005.","Зафиксированные годы чемпионских титулов: 1977, 1979, 1980, 1981, 1982, 1984, 1986, 1987, 1993, 1994, 1995, 1996, 2002, 2005."],
["The club’s coaches participate in Israeli national competitions and the team league. Club players also compete abroad. Dean Bronshtein, for example, travelled to Cyprus for a European badminton tournament.","מאמן המועדון אריאל שיינסקי ושחקני המועדון, ובהם בני הדור הצעיר, השתתפו לאורך השנים בתחרויות ארציות ובינלאומיות, בליגה הקבוצתית ובמסגרת נבחרת ישראל. בין הדוגמאות לייצוג בינלאומי: דין ברונשטיין השתתף בתחרות בדמינטון אירופית בקפריסין, ורון ברונשטיין השתתף במשחקי המכביה 2026. הישגים אלו הם חלק מהשאיפה להמשיך לקדם שחקנים לרמות הגבוהות של הענף.","Club coach Ariel Shainsky and club players, including young athletes, have taken part in national and international competitions, the Israeli team league and national squad activities. Examples of international representation include Dean Bronshtein competing in a European badminton tournament in Cyprus and Ron Bronshtein participating in the 2026 Maccabiah Games. These experiences reflect the club’s ambition to develop players at increasingly high levels.","Тренер Ариэль Шайнский и спортсмены клуба, в том числе юные игроки, участвовали в национальных и международных турнирах, командной лиге Израиля и мероприятиях национальной сборной. Среди примеров международного участия — Дин Бронштейн, выступивший на европейском турнире по бадминтону на Кипре, и Рон Бронштейн, принявший участие в Маккабиаде 2026 года. Этот опыт отражает стремление клуба развивать спортсменов высокого уровня."],
["Jeff Gefen and Dvora Gefen were among the club’s earliest players. Their dedication helped bring Maccabi Ashdod to life and lay the foundations for a community built around badminton. Their contribution remains an important part of the club’s heritage.","ג׳ף גפן ודבורה גפן היו מראשוני השחקנים במועדון. ג׳ף עסק גם באימון והעברת הידע לדורות הבאים. מסירותם לענף סייעה לבנות את הקהילה ואת המסורת של מכבי אשדוד. במשך שנים אימן במועדון גם שוני שוורצמן, ובהמשך עבר תפקיד המאמן לאריאל שיינסקי, המאמן הנוכחי. כל דור מוסיף נדבך לסיפור המועדון וממשיך את הדרך של קודמיו.","Jeff Geffen and Dvora Geffen were among the club’s earliest players. Jeff also coached and passed his knowledge to later generations. Their dedication helped build Maccabi Ashdod’s community and sporting tradition. Shoni Shvartzman coached the club for many years before current coach Ariel Shainsky took over. Each generation adds to the story and continues the work of those who came before.","Джефф Гефен и Двора Гефен были одними из первых игроков клуба. Джефф также работал тренером и передавал знания следующим поколениям. Их преданность спорту помогла создать сообщество и традиции Маккаби Ашдод. Много лет клуб тренировал Шони Шварцман, а затем эту роль принял нынешний тренер Ариэль Шайнский. Каждое поколение продолжает историю клуба."],
["Training combines physical exercises, agility and coordination with multi-shuttle drills, technique practice and fun, engaging games. Young players develop their skills, set goals and enjoy the journey together.","כל אימון מתחיל במעגל חימום, ולעיתים ממשיך בריצה, תרגילי כושר ומשחקי תנועה. לאחר חימום עם המחבטים עוברים לתרגילי טכניקה, מולטי־שאטל (רצף חבטות עם כדורים רבים), תרגול עבודת רגליים ומשחקים מעניינים. המטרה היא לפתח זריזות, דיוק, קואורדינציה וחשיבה טקטית לצד אהבה למשחק.","Each session begins with a group warm-up, sometimes followed by running, fitness exercises and movement games. After warming up with rackets, players move to technique, multi-shuttle drills, footwork and engaging games. The goal is to develop agility, accuracy, coordination and tactical thinking alongside enjoyment of the sport.","Каждая тренировка начинается с общей разминки, иногда с бега, физических упражнений и подвижных игр. После разминки с ракетками участники переходят к технике, упражнениям с сериями воланов, работе ног и интересным игровым заданиям. Цель — развивать ловкость, точность, координацию и тактическое мышление вместе с любовью к игре."],
["Beyond the scoreboard, we value teamwork, patience and individual progress. Every session is an opportunity to learn something new.","במועדון מתאמנים ילדים, בני נוער, מבוגרים וגמלאים – מתחילים, שחקני פנאי וספורטאים תחרותיים. הקבוצות מותאמות לפי גיל ורמה ומתאמנות בשעות שונות. אריאל שיינסקי מסביר את התרגילים בצורה ברורה, מלווה את השחקנים על המגרש ומחוצה לו ומסייע לכל אחד להתקדם בקצב המתאים לו.","Children, teenagers, adults and seniors train at the club, including beginners, recreational players and competitive athletes. Groups are organised by age and level and practise at different times. Ariel Shainsky explains drills clearly, supports players on and off court and helps each person progress at an appropriate pace.","В клубе занимаются дети, подростки, взрослые и люди старшего возраста — новички, любители и спортсмены. Группы распределяются по возрасту и уровню и тренируются в разное время. Ариэль Шайнский понятно объясняет упражнения, поддерживает игроков на корте и за его пределами и помогает каждому развиваться в подходящем темпе."],
["Our goal is to host joint practices and friendly matches with other clubs. Pairing players from different cities gives today’s opponents a chance to become tomorrow’s doubles partners.","שיתוף פעולה עם מועדוני בדמינטון ברחבי ישראל הוא חלק מהפעילות שלנו. אנחנו מארחים שחקנים ממועדונים אחרים במחנות אימון ובאימונים משותפים, וגם מתארחים אצלם. המפגשים מאפשרים להכיר שיטות אימון שונות, ללמוד משחקנים נוספים, להתנסות במשחקי ידידות ולפתח קשרים שנמשכים גם מחוץ למגרש.","Cooperation with badminton clubs across Israel is part of our activities. We host players from other clubs at camps and joint practices, and visit their clubs in return. These meetings expose players to different training methods, new partners and friendly matches, while building friendships beyond the court.","Сотрудничество с клубами бадминтона по всему Израилю — часть нашей деятельности. Мы приглашаем игроков других клубов на сборы и совместные тренировки, а также посещаем их клубы. Такие встречи знакомят спортсменов с разными методами подготовки, новыми партнёрами и товарищескими матчами, укрепляя дружбу за пределами корта."],
["At camp we make time for technique drills and team games. Open days are a chance for families to pick up a racket, share a meal and meet the players between matches.","מחנות האימון משלבים עבודה מקצועית על טכניקה וכושר עם משחקי קבוצה, אתגרים משותפים וזמן להכיר חברים. בחגים ובחופשות מתקיימות גם פעילויות גיבוש, מפגשים סביב המדורה וארוחות משותפות, באווירה נעימה ומשפחתית.","Training camps combine technique and physical preparation with team games, shared challenges and time to make friends. During holidays and breaks, the club also holds social activities, campfire gatherings and shared meals in a welcoming atmosphere.","Тренировочные сборы сочетают работу над техникой и физической подготовкой с командными играми, общими заданиями и общением. Во время праздников и каникул клуб также проводит мероприятия для сплочения, встречи у костра и совместные обеды в дружеской атмосфере."],
["Our aim is to create memories beyond competition: shared meals, friendly challenges and opportunities for players and families to connect.","באשדוד, עיר של ים וחוף, גם החול הופך למגרש אימונים. יצאנו יחד לחוף לשחק בדמינטון חופים, ליהנות כקבוצה ולבצע תרגילי כושר על החול. האימון על משטח שונה משלב עבודה על שיווי משקל, יציבות וקואורדינציה עם חוויה חברתית מחוץ לאולם.","In Ashdod, a coastal city, the beach also becomes a training ground. We have gone to the beach together to play beach badminton, enjoy time as a team and do fitness exercises on the sand. Training on a different surface combines balance, stability and coordination work with a social experience outside the sports hall.","В приморском Ашдоде пляж тоже становится тренировочной площадкой. Мы вместе выезжали на берег, играли в пляжный бадминтон, отдыхали и выполняли физические упражнения на песке. Занятия на другой поверхности сочетают развитие равновесия, устойчивости и координации с общением вне спортивного зала."],
["Open days offer a chance to discover badminton, play together and enjoy a welcoming atmosphere. We aim to create a place where every player belongs.","ימים פתוחים הם הזדמנות להכיר את הבדמינטון, להחזיק מחבט, לשחק יחד ולגלות את האווירה במועדון. שחקנים מנוסים מסייעים לצעירים ולמתחילים, מסבירים את חוקי המשחק והתרגילים ומעודדים אותם להתנסות. אנחנו מאמינים שהספורט הוא גם מקום לפיתוח חברות, כבוד הדדי ותחושת שייכות.","Open days are a chance to discover badminton, pick up a racket, play together and experience the club atmosphere. Experienced players support younger athletes and newcomers, explain rules and exercises and encourage them to try the sport. We believe sport is also a place to build friendship, mutual respect and belonging.","Дни открытых дверей позволяют познакомиться с бадминтоном, взять ракетку, сыграть вместе и почувствовать атмосферу клуба. Опытные игроки помогают младшим и новичкам, объясняют правила и упражнения и поддерживают их первые шаги. Мы верим, что спорт помогает строить дружбу, взаимное уважение и чувство принадлежности."],
["Contact Maccabi Ashdod on WhatsApp for training times, locations, groups and open days.","הצעד הראשון מתחיל במחבט אחד. בין שאתם מחפשים תחביב חדש, מסגרת לילדים או אתגר תחרותי – בואו לגלות את עולם הבדמינטון. לפרטים על קבוצות, שעות אימון, אולמות וימים פתוחים, פנו אלינו בוואטסאפ.","The first step starts with one racket. Whether you are looking for a new hobby, activities for your children or a competitive challenge, come discover badminton. Contact us on WhatsApp for groups, training times, locations and open days.","Первый шаг начинается с одной ракетки. Ищете новое увлечение, занятия для детей или спортивный вызов? Откройте для себя бадминтон. Напишите нам в WhatsApp, чтобы узнать о группах, расписании, залах и днях открытых дверей."]
];
for (const [old,he,en,ru] of contentRows) {
  for (const el of all('[data-en]')) if(el.dataset.en===old) {el.textContent=he;el.dataset.en=en;el.dataset.ru=ru;}
}
function addCopy(parent, before, he,en,ru, className='') {
  const p=document.createElement('p');p.textContent=he;p.dataset.en=en;p.dataset.ru=ru;
  if(className)p.className=className;parent.insertBefore(p,before);return p;
}
const trainingCopy=$('#training > div');
addCopy(trainingCopy,trainingCopy.querySelector('a'),"האימונים מתקיימים באולמות ספורט עם ארבעה מגרשי בדמינטון וציוד מקצועי. ענף הבדמינטון כולל משחקי יחידים, זוגות וזוגות מעורבים; הוא מתאים למי שרוצה ליהנות מפעילות ספורטיבית וגם למי ששואף להתקדם לתחרויות בארץ ובעולם.","Training takes place in sports halls with four badminton courts and professional equipment. Badminton includes singles, doubles and mixed doubles, and suits both recreational players and those aiming to compete nationally and internationally.","Занятия проходят в спортивных залах с четырьмя кортами и профессиональным оборудованием. Бадминтон включает одиночные, парные и смешанные матчи и подходит как любителям, так и тем, кто стремится к национальным и международным соревнованиям.");
const clubsArticle = all('#future .news-card')[0];

addCopy(
    clubsArticle,
    clubsArticle.querySelector('svg'),
    "האימונים המשותפים מאפשרים לשחקנים להכיר סגנונות משחק שונים, לשפר את היכולות שלהם וללמוד זה מזה. המפגשים מעודדים שיתוף פעולה, כבוד הדדי ורוח ספורטיבית, ומעניקים הזדמנות ליצור חברויות חדשות. מטרתנו היא להמשיך לחזק את הקשרים בין המועדונים ולבנות קהילת בדמינטון מאוחדת ברחבי ישראל.",
    "Joint training sessions allow players to experience different playing styles, improve their skills and learn from one another. These meetings encourage cooperation, mutual respect and sportsmanship while creating new friendships. Our goal is to strengthen connections between clubs and build a united badminton community across Israel.",
    "Совместные тренировки позволяют игрокам знакомиться с различными стилями игры, совершенствовать свои навыки и учиться друг у друга. Такие встречи укрепляют сотрудничество, взаимное уважение и спортивный дух. Наша цель — развивать дружбу между клубами и создавать единое сообщество бадминтона в Израиле."
);
const futureCard=all('#future .news-card')[2];
addCopy(futureCard,futureCard.querySelector('svg'),"החזון שלנו הוא להרחיב את קהילת הבדמינטון באשדוד, לטפח את הדור הבא, לחזק את הקשרים עם מועדונים נוספים ולשאוף להישגים בתחרויות בארץ ובעולם.","Our vision is to grow the badminton community in Ashdod, develop the next generation, strengthen ties with other clubs and aim for success at national and international competitions.","Наше видение — расширять сообщество бадминтона в Ашдоде, развивать новое поколение, укреплять связи с другими клубами и стремиться к успеху в национальных и международных соревнованиях.");
const contact=$('#contact');
const locations=document.createElement('div');locations.className='club-locations';
addCopy(locations,null,"אולמות האימון באשדוד","Training halls in Ashdod","Тренировочные залы в Ашдоде");
for(const [he,en,ru,addr] of [["מקיף ה׳, הפרחים 18","Mekif Hei – HaPrachim 18","Мекиф Хей — ха-Прахим, 18","הפרחים 18 אשדוד"],["מקיף ב׳, ז׳בוטינסקי 88","Mekif Bet – Jabotinsky 88","Мекиф Бет — Жаботински, 88","ז׳בוטינסקי 88 אשדוד"]]) {
 const a=document.createElement('a');a.textContent=he;a.dataset.en=en;a.dataset.ru=ru;a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addr);a.target='_blank';a.rel='noopener noreferrer';locations.append(a);
}
contact.insertBefore(locations,contact.querySelector('.actions'));
addCopy(contact,locations,"שעות האימון משתנות לפי קבוצה. נשמח לעזור לכם למצוא את המסגרת המתאימה.","Training times vary by group. We will be happy to help you find the right group.","Время занятий зависит от группы. Мы поможем подобрать подходящую группу.");
const gallery=$('#gallery');addCopy(gallery,$('#grid'),"רגעים מהמגרש ומחוצה לו: תחרויות, אימונים, הישגים וחוויות משותפות של שחקני מכבי אשדוד.","Moments on and off court: competitions, training, achievements and shared experiences from Maccabi Ashdod.","Моменты на корте и за его пределами: соревнования, тренировки, достижения и совместные впечатления игроков Маккаби Ашдод.","gallery-intro");
const euro=$('.europe-logo');
if(euro){const logos=document.createElement('div');logos.className='achievement-logos';euro.before(logos);logos.append(euro);const m=document.createElement('img');m.className='maccabiah-logo';m.alt='Maccabiah 2026';m.src=MACCABIAH_IMAGE;logos.append(m);}

for(const panel of [$('#payment'),$('#fees')]) {
 addCopy(panel,panel.querySelector('.whatsapp'),"לקבלת פרטים עדכניים על דמי האימון וההצטרפות למועדון, פנו לצוות המועדון.","For current training fees and membership information, contact the club team.","Для уточнения стоимости занятий и условий вступления свяжитесь с представителями клуба.");
}

// Match the more-information button label across the three languages.
const moreInfo = $('.side-contact');
if (moreInfo) {
  moreInfo.textContent = 'לפרטים נוספים';
  moreInfo.dataset.en = 'More information';
  moreInfo.dataset.ru = 'Подробнее';
}
const title = document.title;
const language = $('#language');
const languages=['he','en','ru'];
const languageNames={he:'עברית',en:'English',ru:'Русский'};
const languageCodes={he:'HE',en:'EN',ru:'RU'};
const titles={he:title,en:'Maccabi Ashdod | Badminton Club',ru:'Маккаби Ашдод | Клуб бадминтона'};
for (const item of all('[data-en]')) {item.dataset.he=item.textContent;item.dataset.ru=item.dataset.ru||ruText[item.dataset.en]||item.dataset.en;}
for (const item of all('[data-label]')) item.dataset.original = item.getAttribute('aria-label') || item.alt;
const photoAlt=photo=>root.lang==='ru'?ruPhotos[photos.indexOf(photo)]:photo[root.lang==='en'?2:1];
// Keep the existing compact header button, but offer all three languages in a menu.
const picker=document.createElement('div');picker.className='language-picker';picker.hidden=true;picker.id='language-picker';
for(const lang of languages){const b=document.createElement('button');b.type='button';b.lang=lang;b.textContent=languageNames[lang];b.dataset.lang=lang;b.onclick=()=>{translate(lang);save('ashdodSummerLang',lang);closeLanguage();language.focus();};picker.append(b);}
language.after(picker);language.setAttribute('aria-controls',picker.id);language.setAttribute('aria-expanded','false');
function closeLanguage(){picker.hidden=true;language.setAttribute('aria-expanded','false');}
language.onclick=()=>{picker.hidden=!picker.hidden;language.setAttribute('aria-expanded',String(!picker.hidden));if(!picker.hidden)picker.querySelector('[data-lang="'+root.lang+'"]').focus();};
document.addEventListener('click',e=>{if(!picker.contains(e.target)&&!language.contains(e.target))closeLanguage();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!picker.hidden){closeLanguage();language.focus();}});
function translate(lang) {
  if(!languages.includes(lang))lang='he';
  root.lang=lang;root.dir=lang==='he'?'rtl':'ltr';document.title=titles[lang];
  language.lastElementChild.textContent=languageCodes[lang];
  language.lastElementChild.lang=lang;
  language.setAttribute('aria-label',({he:'בחירת שפה',en:'Choose language',ru:'Выбрать язык'})[lang]);
  for(const b of picker.children)b.setAttribute('aria-pressed',String(b.dataset.lang===lang));
  for(const el of all('[data-en]'))el.textContent=el.dataset[lang];
  for(const el of all('[data-label]'))el.setAttribute(el.tagName==='IMG'?'alt':'aria-label',lang==='ru'?(ruLabels[el.dataset.label]||el.dataset.label):lang==='en'?el.dataset.label:el.dataset.original);
  const number=window.clubWhatsApp;
  $('.number').textContent='+'+number.replace(/^(972)(\d{2})(\d{3})(\d{4})$/,'$1 $2 $3 $4');
const messages={
    he:[
        'שלום! הגעתי דרך אתר האינטרנט של מועדון הבדמינטון מכבי אשדוד, ואשמח לקבל פרטים נוספים על האימונים וההצטרפות למועדון. תודה רבה!',
        'שלום! הגעתי דרך אתר האינטרנט של מכבי אשדוד, ואשמח לקבל פרטים על דמי האימון החודשיים. תודה רבה!'
    ],
    en:[
        'Hello! I found your club through the Maccabi Ashdod Badminton website and would appreciate more information about training and joining the club. Thank you!',
        'Hello! I found your club through the Maccabi Ashdod website and would like more information about the monthly training fees. Thank you!'
    ],
    ru:[
        'Здравствуйте! Я узнал(а) о вашем клубе через сайт бадминтонного клуба «Маккаби Ашдод». Буду рад(а) получить дополнительную информацию о тренировках и вступлении в клуб. Спасибо!',
        'Здравствуйте! Я обращаюсь через сайт клуба «Маккаби Ашдод» и хотел(а) бы узнать подробнее о ежемесячной стоимости тренировок. Спасибо!'
    ]
}[lang];
all('.whatsapp').forEach(link=>link.href='https://wa.me/'+number+'?text='+encodeURIComponent(messages[link.closest('#contact')?0:1]));
showSlide(0);renderGallery();
}
function showSlide(delta) {
  slide = (slide + delta + slides.length) % slides.length;
  const photo = photos[slides[slide]];
  $('#featured').src = files[photo[0]];
  $('#featured').alt = photoAlt(photo);
  $('#count').textContent = String(slide+1).padStart(2,'0');
  all('.dots i').forEach((dot,i) => dot.classList.toggle('active',i===slide));
  $('.stage').dataset.slide=slide;
}
function renderGallery() {
  $('#grid').replaceChildren();
  photos.forEach((photo,i) => {
    const button = document.createElement('button');
    button.className = 'tile';
    const img = new Image();
    img.alt = photoAlt(photo);
    img.src = files[photo[0]];
    img.loading = 'lazy';
    if (photo[0]==='3.jpeg') img.style.objectPosition='50% 63%';
    button.append(img);
    button.onclick = () => { selected=i; showFull(0); $('#viewer').showModal(); };
    $('#grid').append(button);
  });
}
function showFull(delta) {
  selected = (selected+delta+photos.length)%photos.length;
  const photo = photos[selected];
  $('#full').src=files[photo[0]];
  $('#full').alt = photoAlt(photo);
}
for (const b of all('.prev,.forward')) {
  b.onclick = () => (b.closest('dialog') ? showFull : showSlide)(b.matches('.prev') ? -1 : 1);
}
$('#viewer').onkeydown = e => {
  if (e.key==='ArrowRight' || e.key==='ArrowLeft') showFull(e.key==='ArrowRight'?1:-1);
};
for (const b of all('[data-modal]')) b.onclick = () => document.getElementById(b.dataset.modal).showModal();
for (const dialog of all('dialog')) {
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    if (e.target !== dialog || !e.detail) return;
    const r=dialog.getBoundingClientRect();
    if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
  };
}
const menu=$('#hamburger');
function toggleMenu(open) {
  $('#nav').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  if(open) $('#nav a').focus();
}
menu.onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target) && !$('#nav').contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('open')) { toggleMenu(false); menu.focus(); }
});
const prefs=all('#accessibility input,#accessibility select');
function applyPrefs() {
  const state={};
  for (const input of prefs) {
    if(input.type==='checkbox') {
      root.classList.toggle(input.id,input.checked);
      state[input.id]=input.checked;
    } else state[input.id]=input.value;
  }
  root.style.fontSize=state.size;
  root.classList.toggle('large',state.size!=='100%');
  for (const mode of ['high','soft']) root.classList.toggle(mode,state.contrast===mode);
  save('ashdodSummerPrefs',state);
}
function restore(state) {
  for(const input of prefs) {
    if(input.type==='checkbox') input.checked=!!state[input.id];
    else input.value=state[input.id]||input.options[0].value;
    input.onchange=applyPrefs;
  }
  applyPrefs();
}
$('#reset').onclick=()=>restore({});
restore(read('ashdodSummerPrefs')||{});
translate(read('ashdodSummerLang')||'he');


function route(){let key=location.hash.slice(1); if(!['club','training','future','contact','gallery','payment'].includes(key))key='landing'; $('#main').hidden=key==='gallery'; $('#gallery').hidden=key!=='gallery'; for(const el of $('#main').children){el.hidden=el.id!==key;if(el.hidden)el.style.setProperty('display','none','important');else el.style.removeProperty('display');} all('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+(key==='landing'?'home':key))); window.scrollTo(0,0);} window.addEventListener('hashchange',route);route();
all('nav a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false)));
(() => {
 const ns="http://www.w3.org/2000/svg";
 const make=(tag,attrs)=>{const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);return node};
 const album=document.querySelector(".gallery-album");
 const book=document.querySelector('svg[aria-label="Open history book and quill"]');
 function turning(svg,cl,shape,content,quill){
  if(!svg)return;const group=svg.querySelector("g");
  const sheet=make("path",{class:"turning-page "+cl,d:shape});
  const inner=make("g",{class:cl+"-content"});
  content.forEach(c=>inner.append(c));
  if(quill){group.insertBefore(sheet,group.lastElementChild);sheet.after(inner)}else group.append(sheet,inner);
 }
 const albumPhoto=album?.querySelector('g[transform^="translate(192 56)"]');
 turning(album,"album-page","M170 42 Q242 12 313 35 L322 151 Q241 150 166 178 Z",albumPhoto?[albumPhoto.cloneNode(true)]:[],false);
 const lines=[...book.querySelectorAll("path")].filter(p=>p.getAttribute("d").includes("M239")).map(p=>{const c=p.cloneNode(false);c.setAttribute("d",p.getAttribute("d").split(" M239")[1]?"M239"+p.getAttribute("d").split(" M239")[1]:p.getAttribute("d"));return c;});
 turning(book,"history-page","M220 85 Q290 38 382 68 L400 222 Q298 194 220 246 Z",lines,true);
 // Mobile Safari: animate the SVG path attribute itself rather than CSS d:path().
 const happy=document.querySelector('svg[aria-label^="Happy player"]');
 const face=happy?.querySelector('g > path');
 if (happy) {
    happy.insertAdjacentHTML("afterbegin", `
        <ellipse cx="192" cy="277" rx="94" ry="13"
            style="fill:#061728;opacity:.45"/>

        <ellipse cx="192" cy="272" rx="91" ry="15"
            style="fill:#123b55;stroke:#69b8d5;stroke-width:1.2"/>

        <ellipse cx="192" cy="265" rx="91" ry="15"
            style="fill:#204c65;stroke:#89d9f5;stroke-width:1.2"/>
    `);
}
 if(face){
  const original=face.getAttribute("d");
  const arms="M149 200 Q124 226 108 209 M235 200 Q264 220 285 173";
  // Use separate move commands for the two legs, matching all keyframes.
  const stand="M169 214 L163 237 L157 259 L133 259 M214 214 L220 237 L226 259 L250 259";
  const bend="M169 214 L148 232 L157 249 L133 249 M214 214 L235 232 L226 249 L250 249";
  const land="M169 214 L148 232 L157 251 L133 251 M214 214 L235 232 L226 251 L250 251";
  const small="M177 170 Q192 180 207 170 M169 136 Q173 129 177 136 M207 136 Q211 129 215 136 ";
  const big="M155 163 Q192 213 229 163 M169 136 Q173 125 177 136 M207 136 Q211 125 215 136 ";
  const paths=[small+arms+" "+stand,small+arms+" "+bend,big+arms+" "+stand,big+arms+" "+land,small+arms+" "+stand];
  const morph=make("animate",{attributeName:"d",begin:"indefinite",dur:"2.5s",repeatCount:"indefinite",values:paths.join(";"),keyTimes:"0;0.18;0.42;0.68;1",calcMode:"linear"});
  face.append(morph);
  const phone=matchMedia("(max-width: 680px)"), reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let running=false;
  function syncFace(){
   const on=phone.matches&&!reduced.matches&&!root.classList.contains("still")&&!document.hidden&&location.hash==="#future";
   if(phone.matches)face.setAttribute("d",paths[0]);else face.setAttribute("d",original);
   if(on&&!running){morph.beginElement?.();running=true}
   else if(!on&&running){morph.endElement?.();running=false}
  }
  for(const media of [phone,reduced]){if(media.addEventListener)media.addEventListener("change",syncFace);else media.addListener(syncFace)}
  window.addEventListener("hashchange",syncFace);
  document.addEventListener("visibilitychange",syncFace);
  new MutationObserver(syncFace).observe(root,{attributes:true,attributeFilter:["class"]});
  syncFace();
 }
 const racket=document.querySelector('svg[aria-label="Racket sketch"]');
 racket.setAttribute("viewBox","0 -45 440 345");
 const fire=document.querySelector('svg[aria-label="Campfire sketch"]');
 fire.setAttribute("viewBox","0 -45 440 345");
 const fg=fire.querySelector("g");fg.lastElementChild.remove();
 const smoke=make("g",{class:"smoke-group"});
 ["M170 85 C149 73 184 61 169 45 S183 20 176 7","M225 27 C207 16 238 9 225 -3 S233 -19 225 -25","M310 80 C327 69 296 54 312 38 S299 21 311 10"].forEach((d,i)=>{const p=make("path",{d,class:"smoke-trail"});p.style.animationDelay=i*1.3+"s";smoke.append(p)});
 fg.append(smoke);
})();
function startCoastFallback() {
  const canvas = document.querySelector("#coast-world");
  if(!canvas)return;
  let ctx=canvas.getContext("2d",{alpha:true});
  const W=1440,H=245,N=5000,TAU=Math.PI*2;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const still=()=>reduced.matches||document.documentElement.classList.contains("still")||document.documentElement.classList.contains("noanim");
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
  let seed=225713;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const sand=document.createElement("canvas");
  const cacheScale=1.25;
  sand.width=Math.round(W*cacheScale);sand.height=Math.round(H*cacheScale);
  const sc=sand.getContext("2d");
  const looseCanvas=document.createElement("canvas");
  looseCanvas.width=sand.width;looseCanvas.height=sand.height;
  const lc=looseCanvas.getContext("2d");
  const colors=["#b77c42","#cf9856","#dfa967","#ecc083","#f4cd90","#ffe4ad","#fff1c9","#d8a165"];
  function groundTop(x){
    const ridge=smooth((x-575)/270);
    return H-ridge*(84+37*Math.exp(-(((x-1080)/260)**2))+8*Math.sin((x-770)/119));
  }
  // Pre-rendered transparent sand texture: 4,960 fixed grains, 40 live grains.
  const loose=[{"x":1352.1415613252911,"y":155.8314731191524,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.3335627914329815,"color":4,"m":0.8925735146704006,"loose":1.0,"rank":0.3815177643585567,"spring":0.026888541510065363},{"x":661.9208181606232,"y":225.15723965426764,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.8194120697069036,"color":4,"m":0.7049048195615899,"loose":1.0,"rank":0.43413586934755366,"spring":0.03404714981935662},{"x":819.2289674079633,"y":146.4436744881531,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.19134519577089,"color":3,"m":1.0335996820980682,"loose":1.0,"rank":0.6701835490158682,"spring":0.02321982138315216},{"x":611.6285102043431,"y":240.5834820859987,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.3044974674258834,"color":4,"m":0.892063181866921,"loose":1.0,"rank":1.3412794719176737,"spring":0.02690392394602869},{"x":636.6806513012759,"y":231.89253960852147,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.3783269183376463,"color":5,"m":1.0912926837994217,"loose":1.0,"rank":1.3443694456221393,"spring":0.02199226692920006},{"x":1206.0417315050006,"y":135.2533952328625,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.920860191234788,"color":1,"m":1.2934326470798965,"loose":1.0,"rank":1.6928176217213353,"spring":0.018555276190208535},{"x":1171.4903345337334,"y":130.78044212417697,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.437143598118398,"color":6,"m":1.3927236930200473,"loose":0.9915282631763219,"rank":1.7859783137910532,"spring":0.017232420271358545},{"x":1006.5803534297856,"y":118.86964734451364,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.007953929881544,"color":3,"m":1.171296394160621,"loose":1.0,"rank":1.8112933383375842,"spring":0.02049011686508177},{"x":1384.1690165819975,"y":159.4449509063013,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.9833073082069435,"color":4,"m":1.0376931193227381,"loose":0.9912335992902837,"rank":2.279349351629897,"spring":0.023128225053341268},{"x":587.0476074423862,"y":244,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.8864992608951865,"color":2,"m":1.291077457061539,"loose":1.0,"rank":2.4089626196813594,"spring":0.018589124818756745},{"x":1007.0879477319461,"y":121.35002683245112,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.610527271852143,"color":1,"m":1.1430528774126678,"loose":0.9754057402771434,"rank":2.7552041472660624,"spring":0.020996403993422137},{"x":1243.033991540428,"y":143.16158254833962,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.7494686737654117,"color":5,"m":0.9663333193242238,"loose":0.9838125181805809,"rank":2.7984475894602556,"spring":0.024836150756742694},{"x":795.559491776748,"y":158.58981897802545,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.8677302427672453,"color":4,"m":1.0355744404883935,"loose":0.9745344099518523,"rank":3.0405647751071605,"spring":0.02317554302390972},{"x":1201.152079666292,"y":137.5025663860154,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.5341115204543394,"color":0,"m":0.9619837564472034,"loose":0.9660354071856754,"rank":3.0666269701813023,"spring":0.024948446207279797},{"x":787.558826840183,"y":159.3066982381542,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.1833757555733317,"color":6,"m":0.7829168885633894,"loose":1.0,"rank":3.35090544417077,"spring":0.030654594824284245},{"x":1048.4133539679272,"y":121.70012085391214,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.3172340577781356,"color":4,"m":1.494925143707043,"loose":0.9617906941923418,"rank":3.596686781186502,"spring":0.01605431556290903},{"x":1176.6814005895906,"y":133.83452976850535,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.8652455099929335,"color":3,"m":1.171062322366546,"loose":0.9621842408132468,"rank":3.8448589320141524,"spring":0.020494212427140092},{"x":627.9339308809645,"y":241.3707098902065,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.2292289694674445,"color":2,"m":1.4373975756286632,"loose":0.9452258644811856,"rank":4.456444045013247,"spring":0.0166968418528905},{"x":1036.56259133106,"y":117.32391405400071,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.2369786855238387,"color":6,"m":0.7287683061923683,"loose":1.0,"rank":4.4650472348858825,"spring":0.032932277372755114},{"x":729.3124479988173,"y":194.91175316330583,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.0888997926092236,"color":5,"m":1.1469948171623958,"loose":0.9622137052755064,"rank":4.538358888112336,"spring":0.020924244504761342},{"x":1284.8285713746843,"y":146.48182110040528,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.077230598976477,"color":5,"m":0.7933169653375246,"loose":1.0,"rank":4.656368157200687,"spring":0.030252725012364964},{"x":1430.0830468456945,"y":158.1898569381748,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.0816489448452593,"color":6,"m":0.9401624080912034,"loose":1.0,"rank":5.155975685061875,"spring":0.02552750439014767},{"x":1038.4847271652102,"y":117.00069821509565,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.32060689091245,"color":4,"m":1.3176754871465617,"loose":1.0,"rank":5.2810343975578595,"spring":0.01821389274833686},{"x":956.1377457015138,"y":121.3973959810554,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.585504941845082,"color":3,"m":0.831215967834562,"loose":1.0,"rank":5.471030114903595,"spring":0.028873362554046548},{"x":927.9750677286977,"y":129.61592717874603,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.2594395417764033,"color":5,"m":1.011881227075067,"loose":0.9648795254671518,"rank":5.590513685435562,"spring":0.023718198695487358},{"x":595.9519526737051,"y":244,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.9656589414531638,"color":5,"m":1.2552364352183585,"loose":0.9956470333766028,"rank":5.641109419759334,"spring":0.019119903889521027},{"x":686.4190554581199,"y":217.2826822889421,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.248640453488864,"color":5,"m":1.0117243461598289,"loose":0.962380146666699,"rank":5.789271674205056,"spring":0.02372187650825649},{"x":936.803216524282,"y":130.39575968752416,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.4651646988071336,"color":5,"m":1.0814192825143314,"loose":0.940591021299033,"rank":6.093044590377077,"spring":0.022193057205526518},{"x":914.283859205027,"y":133.72318167030957,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.3939593228250553,"color":5,"m":1.2237919417320713,"loose":0.9373775959623073,"rank":6.1144837513357295,"spring":0.01961117668909639},{"x":1271.655416387232,"y":145.72888709308057,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.782307924065882,"color":6,"m":0.9262585393275407,"loose":1.0,"rank":6.324692200089196,"spring":0.02591069229701665},{"x":897.9548996950505,"y":134.92102151583924,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.911298767086723,"color":5,"m":1.180747775049297,"loose":0.952777400044552,"rank":6.5440613712553315,"spring":0.02032610224397669},{"x":1247.8955734363062,"y":142.77629909383887,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.18135880540654,"color":4,"m":1.4068840650407988,"loose":0.9996855247916934,"rank":6.68846147538253,"spring":0.01705897493359129},{"x":1425.8504669247493,"y":159.30226448332058,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.3769561991686725,"color":5,"m":0.7866090091348668,"loose":1.0,"rank":6.919992224741724,"spring":0.030510710812218934},{"x":1256.6979446145024,"y":151.02185730245978,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.7416368658149786,"color":6,"m":1.1764554596629253,"loose":0.91371456053377,"rank":7.0158970230980175,"spring":0.02040026233281829},{"x":965.612244021314,"y":126.53501413992373,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.1585445865097195,"color":0,"m":0.875023765687376,"loose":0.9479976771345238,"rank":7.057418681352934,"spring":0.02742782646725803},{"x":696.0261320268851,"y":215.9225877112347,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.0349322112206982,"color":3,"m":1.4115485922254383,"loose":0.9209804037737362,"rank":7.105599789483614,"spring":0.01700260276705158},{"x":1218.6558308487106,"y":141.7296297796674,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.4341572503485516,"color":1,"m":1.0008470779288778,"loose":0.9496932574794283,"rank":7.109061727289502,"spring":0.023979687336116186},{"x":1103.1704739366978,"y":125.68300355974723,"dx":0,"dy":0,"vx":0,"vy":0,"r":3.2014202692319733,"color":6,"m":0.9382634896730369,"loose":0.9471313382623752,"rank":7.163668327270852,"spring":0.025579168606852054},{"x":708.2222879040385,"y":203.74591581404474,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.342344943057906,"color":5,"m":1.2334928520645447,"loose":0.9957067179677473,"rank":7.33915433036674,"spring":0.01945694290796276},{"x":607.641843841966,"y":241.66908863078277,"dx":0,"dy":0,"vx":0,"vy":0,"r":2.1424979972618154,"color":6,"m":1.0478426549573627,"loose":1.0,"rank":7.4631580204997015,"spring":0.022904202159031762}];
  canvas.dataset.grains="5000";canvas.dataset.activeGrains="40";
  // Rasterize the tiny loose grains once as sprites. Moving them now
  // consists of image blits rather than rebuilding hundreds of arc paths.
  const sprites=new Map();
  for(const p of loose){
    const radius=Math.round(p.r*4)/4;
    const key=p.color+":"+radius;
    if(!sprites.has(key)){
      const sprite=document.createElement("canvas");
      const extent=Math.ceil((radius*2+2)*cacheScale);
      sprite.width=extent;sprite.height=extent;
      const g=sprite.getContext("2d");
      g.beginPath();g.arc(extent/2,extent/2,radius*cacheScale,0,TAU);
      g.fillStyle=colors[p.color];g.fill();
      sprites.set(key,sprite);
    }
    p.sprite=sprites.get(key);
  }
  let sandDirty=true,sandActive=false,impulse=0;
  function paintSand(){
    lc.setTransform(1,0,0,1,0,0);
    lc.clearRect(0,0,looseCanvas.width,looseCanvas.height);
    for(const p of loose){
      const sprite=p.sprite;
      lc.drawImage(sprite,(p.x+p.dx)*cacheScale-sprite.width/2,
                          (p.y+p.dy)*cacheScale-sprite.height/2);
    }
    sandDirty=false;
  }
  function stir(amount){
    if(still())return;
    const force=clamp(amount,-120,120);
    if(Math.abs(force)<1)return;
    impulse=clamp(impulse+force*.035,-5,5);
    for(const p of loose){
      const amount=p.loose;
      p.vx=clamp(p.vx+(rand()-.48)*Math.abs(force)*.045*amount/p.m,-7,7);
      p.vy=clamp(p.vy-force*.026*amount/p.m,-8,8);
    }
    sandActive=true;sandDirty=true;
  }
  function integrate(dt){
    if(!sandActive)return;
    let moving=false;
    const drag=Math.pow(.86,dt);
    for(const p of loose){
      const stiffness=p.spring;
      p.vx=(p.vx-p.dx*stiffness*dt)*drag;
      p.vy=(p.vy-p.dy*stiffness*dt)*drag;
      p.dx+=p.vx*dt;p.dy+=p.vy*dt;
      if(p.y+p.dy>H-1){p.dy=H-1-p.y;p.vy=-Math.abs(p.vy)*.2}
      if(p.x+p.dx>W+3){p.dx=W+3-p.x;p.vx=-Math.abs(p.vx)*.3}
      if(Math.abs(p.dx)+Math.abs(p.dy)+Math.abs(p.vx)+Math.abs(p.vy)>.11)moving=true;
      else p.dx=p.dy=p.vx=p.vy=0;
    }
    sandActive=moving;sandDirty=true;
  }

  let previousScroll=window.scrollY;
  window.addEventListener("scroll",()=>{const y=window.scrollY;stir(y-previousScroll);previousScroll=y},{passive:true});
  window.addEventListener("wheel",e=>{if(!e.ctrlKey&&document.documentElement.scrollHeight<=innerHeight+2)stir(e.deltaY)},{passive:true});
  window.addEventListener("hashchange",()=>stir(-55));
  function touchSand(e){
    if(still())return;
    const r=canvas.getBoundingClientRect();
    const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    if(x<580||y<groundTop(x)-18)return;
    for(const p of loose){
      const dx=p.x+p.dx-x,dy=p.y+p.dy-y,dist=Math.hypot(dx,dy);
      if(dist<74&&dist>.01){
        const f=(1-dist/74)*1.65/p.m;
        p.vx=clamp(p.vx+dx/dist*f,-6,6);p.vy=clamp(p.vy+dy/dist*f,-7,7);
      }
    }
    sandActive=true;sandDirty=true;
  }
  canvas.addEventListener("pointermove",touchSand,{passive:true});
  canvas.addEventListener("pointerdown",e=>{touchSand(e);stir(-38)},{passive:true});

  const pathCache=new Map();
  function shape(d,fill,stroke,width=1.5){
    let p=pathCache.get(d);
    if(!p){
      p=new Path2D(d);
      // Cache authored paths, but not the constantly changing procedural legs.
      if(!/\.\d{4,}/.test(d)&&pathCache.size<512)pathCache.set(d,p);
    }
    if(fill){ctx.fillStyle=fill;ctx.fill(p)}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
  }
  function ellipse(x,y,rx,ry,color,stroke,width=1){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=color;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  // Traveling wave superposition with a rolling, tapered shoreline.
  const layers=[
    {base:140,end:765,amp:13,phase:0.4,dark:"#084194",light:"#1bb6eb"},
    {base:156,end:735,amp:11,phase:1.6,dark:"#0756be",light:"#23d8ed"},
    {base:178,end:704,amp:8,phase:2.8,dark:"#0d76cf",light:"#62e7ef"}
  ];
  function waveEnd(l,t){return l.end+17*Math.sin(t*.9+l.phase)+impulse*2}
  function waveY(x,l,t){
    const end=waveEnd(l,t);
    const taper=smooth((x-(end-135))/135);
    const u=x*.027-t*2.15+l.phase;
    const swell=l.amp*(Math.sin(u)+.38*Math.sin(x*.055-t*2.9+l.phase)+.17*Math.sin(x*.091-t*3.7));
    return (l.base+swell)*(1-taper)+(H-1)*taper;
  }
  function water(l,t,index){
    const end=waveEnd(l,t),g=ctx.createLinearGradient(0,l.base-18,0,H);
    g.addColorStop(0,l.light);g.addColorStop(.28,index===2?"#19c6e1":"#1499db");g.addColorStop(1,l.dark);
    ctx.beginPath();ctx.moveTo(0,waveY(0,l,t));
    for(let x=0;x<end;x+=6)ctx.lineTo(x,waveY(x,l,t));
    ctx.lineTo(end,H);ctx.lineTo(0,H);ctx.closePath();ctx.fillStyle=g;ctx.fill();
    // Broken foam crests riding the highest parts of the water.
    for(let j=0;j<8;j++){
      const start=(j*103+t*42+l.phase*45)%(end+80)-60;
      const len=48+14*Math.sin(j*2.1+t*.7);
      ctx.beginPath();let began=false;
      for(let x=Math.max(0,start);x<Math.min(end-9,start+len);x+=5){
        const y=waveY(x,l,t)+1.1;
        if(!began){ctx.moveTo(x,y);began=true}else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=index===2?"rgba(235,255,254,.85)":"rgba(183,250,255,.52)";
      ctx.lineWidth=index===2?2.1:1.2;ctx.lineCap="round";ctx.stroke();
    }
    // A few white-blue streaks slide across the exposed surface.
    for(let j=0;j<9;j++){
      const x=(j*89+t*23+l.phase*110)%(end-45);
      const y=waveY(x,l,t)+6+(j%3)*4.5;
      if(y>H-7)continue;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+15,y-2,x+35+(j%3)*8,y);
      ctx.strokeStyle="rgba(193,244,255,.24)";ctx.lineWidth=1.25;ctx.stroke();
    }
  }
  // Dolphin silhouette, tail and fins. Position follows a ballistic arc.
  function dolphin(x,y,angle,t){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(1.05,1.05);
    // Swept dorsal fin: its tip curves toward the tail.
    shape("M-19 -23 Q-23 -40 -40 -47 Q-13 -49 2 -26Z","#547eab","#244b70",1.1);
    // Tapered tail stalk and two broad dolphin flukes, seen in three-quarter view.
    ctx.save();ctx.translate(-59,7);ctx.rotate(Math.sin(t*15)*.13);
    const fluke=ctx.createLinearGradient(-31,-16,-5,14);
    fluke.addColorStop(0,"#507caa");fluke.addColorStop(.55,"#76a9c6");fluke.addColorStop(1,"#b3d4e0");
    shape("M5 -2 C-10 -5 -15 -19 -38 -16 Q-30 -5 -15 1 Q-27 5 -36 19 Q-15 17 -3 8 L5 6Z",fluke,"#2c557a",1.2);
    ctx.restore();
    // Rounded melon, long beak and a flowing, streamlined body.
    const skin=ctx.createLinearGradient(0,-31,0,20);
    skin.addColorStop(0,"#315c88");skin.addColorStop(.3,"#6794ba");skin.addColorStop(.65,"#a5cfe0");skin.addColorStop(1,"#d8edf2");
    shape("M-63 4 C-43 -1 -27 -22 -5 -29 C17 -37 35 -28 45 -16 Q48 -12 58 -12 L70 -9 Q75 -7 72 -3 Q65 1 56 -1 L47 -1 C35 9 22 16 2 17 C-19 18 -37 12 -48 12 Q-57 12 -63 10Z",skin,"#284e73",1.3);
    shape("M-54 9 Q-25 9 -7 12 C14 15 35 7 47 -1 L56 -1 Q40 17 4 17 Q-21 18 -40 13Z","#d5eaf1");
    // The pale curved highlight follows the melon and upper flank.
    shape("M-27 -15 C-13 -24 9 -30 25 -24 Q35 -22 40 -15",null,"#bde2ec88",1.65);
    // Long, curved pectoral flipper with a narrow tip.
    const fin=ctx.createLinearGradient(4,3,-17,38);
    fin.addColorStop(0,"#7daac4");fin.addColorStop(1,"#436f99");
    shape("M10 5 Q-2 12 -12 26 Q-18 35 -15 38 Q1 33 19 12Z",fin,"#365e83",1.05);
    shape("M46 -3 Q57 1 69 -4",null,"#385d7d",1);
    ellipse(39,-10,2.05,1.85,"#0a2e48");ellipse(39.5,-10.6,.65,.65,"#fff");
    ctx.restore();
  }
  function splash(x,y,age){
    if(age<0||age>.75)return;
    const a=age/.75;
    for(let j=0;j<13;j++){
      const side=j%2?1:-1,v=26+(j%5)*8;
      const px=x+side*v*age,py=y-(65+(j%4)*10)*age+105*age*age;
      ctx.globalAlpha=(1-a)*.85;
      ellipse(px,py,1.3+(j%3)*.5,1.5,"#e6fffc");
    }
    ctx.globalAlpha=1;
    ctx.strokeStyle="rgba(210,255,255,"+((1-a)*.7)+")";ctx.lineWidth=1.7;
    ctx.beginPath();ctx.ellipse(x,y,8+48*age,2+5*age,0,0,TAU);ctx.stroke();
  }
  function jump(t){
    if(still())return;
    const cycle=t%5.2,duration=1.75,st=cycle-.45;
    if(st<0||st>duration)return;
    const u=st/duration,x=130+365*u;
    const surface=layers[0].base+4;
    const y=surface+22-98*4*u*(1-u);
    const dy=(98*4*(2*u-1));
    dolphin(x,y,Math.atan2(dy,365)*.71,t);
  }
  function shoreSplash(t){
    if(still())return;
    const cyc=t%5.2;
    splash(130,153,cyc-.45);splash(495,157,cyc-2.2);
  }

  // Handcrafted beach accessories sit on top of the grains.
  function umbrella(x,y){
    ctx.save();ctx.translate(x,y);
    ellipse(5,12,87,9,"#80542b24");
    shape("M-69 -6L-49 22 36 7 18 -18Z","#fff0bb","#ba884b",1.1);
    for(let i=0;i<4;i++)shape("M"+(-58+i*16)+" -9l"+18+" 26",null,"#087dc9",5);
    shape("M5 -91L-7 6",null,"#8d6539",3.6);
    shape("M-83 -69 Q-57 -115 5 -112 Q64 -109 91 -69 Q68 -60 47 -69 Q27 -57 5 -69 Q-18 -57 -39 -69 Q-61 -58 -83 -69Z","#ffdf55","#114f87",1.8);
    shape("M-83 -69 Q-57 -115 5 -112 Q-32 -93 -39 -69 Q-61 -58 -83 -69Z","#1574cb");
    shape("M5 -112 Q15 -90 5 -69 Q27 -57 47 -69 Q26 -98 5 -112Z","#167ed9");
    shape("M5 -112 Q64 -109 91 -69 Q68 -60 47 -69 Q33 -95 5 -112Z","#18b9e5");
    shape("M-39 -69 Q-27 -100 5 -112 Q15 -90 5 -69 Q-18 -57 -39 -69Z","#fff2a5");
    ellipse(5,-112,3,3,"#fff5c7","#145a8f",1);
    ctx.restore();
  }
  function racket(x,y,angle,scale,accent){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
    shape("M-3 -12L-3 44H3V-12Z","#d7f5ff","#164a75",1.3);
    shape("M-6 34H6V66Q0 69 -6 66Z","#155c91","#102f55",1.2);
    for(let i=39;i<63;i+=4)shape("M-5 "+i+"L5 "+(i-2),null,"#83c8e8",.65);
    ellipse(0,-35,25,34,"#eafcff","#133b68",2.5);
    ellipse(0,-35,22,31,"#fef9e8",accent,2.0);
    ctx.save();ctx.beginPath();ctx.ellipse(0,-35,20,29,0,0,TAU);ctx.clip();
    for(let i=-20;i<=20;i+=6){shape("M"+i+" -65V-5",null,"#37739a",.7)}
    for(let i=-64;i<=-5;i+=6){shape("M-23 "+i+"H23",null,"#37739a",.7)}
    ctx.restore();
    ctx.restore();
  }
  function shuttle(x,y){
    ctx.save();ctx.translate(x,y);ctx.rotate(-.48);
    shape("M-7 0 Q-12 13 0 15 Q12 13 7 0Z","#f5ce85","#8d714e",1);
    shape("M-7 0L-21 -33Q0 -42 21 -33L7 0Z","#fffdf5","#426e91",1);
    shape("M-14 -35L-4 0M-5 -37L-1 0M5 -37L1 0M14 -35L4 0M-17 -22Q0 -28 17 -22",null,"#7398b2",.8);
    ctx.restore();
  }
  function shell(x,y,s,rot,tone){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
    const tint=ctx.createLinearGradient(0,-17,0,12);
    tint.addColorStop(0,tone[0]);tint.addColorStop(.6,tone[1]);tint.addColorStop(1,tone[2]);
    shape("M-15 4 Q-21 -3 -14 -9 Q-10 -18 -3 -14 Q3 -21 8 -14 Q18 -15 19 -5 Q25 3 14 8 Q0 15 -15 4Z",tint,tone[2],1.2);
    shape("M0 10L-12 -8M0 10L-4 -13M0 10L5 -14M0 10L13 -10M0 10L18 -3",null,tone[2],.9);
    ctx.restore();
  }
  function crab(x,y,t){
    const step=still()?0:Math.sin(t*.9)*10;
    ctx.save();ctx.translate(x+step,y);
    ellipse(0,22,35,6,"#95603728");
    ctx.lineCap="round";
    for(let side of [-1,1]){
      for(let j=0;j<3;j++){
        const phase=still()?0:Math.sin(t*7+j*2)*3;
        shape("M"+(side*18)+" "+(6+j*4)+"Q"+(side*(27+j*3))+" "+(14+j*3)+" "+(side*(32+j*2))+" "+(22+phase),null,"#a04437",2);
      }
      shape("M"+(side*19)+" 0Q"+(side*29)+" -7 "+(side*31)+" -19",null,"#a04437",2.2);
      ctx.save();ctx.translate(side*31,-19);ctx.scale(side,1);ctx.rotate(still()?0:Math.sin(t*3+side)*.15);
      shape("M0 0Q-12 -9 -7 -18L0 -9 7 -19Q19 -8 0 0Z","#fa885d","#a04437",1.4);
      ctx.restore();
    }
    ellipse(0,6,23,15,"#ec855e","#a04437",1.7);
    shape("M-8 -6V-14M8 -6V-14",null,"#a04437",2);
    ellipse(-8,-15,3.4,3.4,"#fff5d5","#a04437",1);ellipse(8,-15,3.4,3.4,"#fff5d5","#a04437",1);
    ellipse(-8,-15,1.3,1.3,"#3f3030");ellipse(8,-15,1.3,1.3,"#3f3030");
    shape("M-6 8Q0 13 6 8",null,"#7e3e31",1.1);
    ctx.restore();
  }
  // Small colorful fish swim beneath the moving water's front surface.
  const school=[
    {phase:28,speed:13,y:204,size:.79,color:"#ffd35b",fin:"#eb8c43",stripe:"#fff3b0",dir:1},
    {phase:106,speed:16,y:228,size:.93,color:"#f48790",fin:"#df5d83",stripe:"#ffd5d9",dir:1},
    {phase:166,speed:11,y:211,size:.73,color:"#8de8d1",fin:"#08b79f",stripe:"#d0fff1",dir:-1},
    {phase:245,speed:18,y:230,size:.8,color:"#bf9cf9",fin:"#8a72d9",stripe:"#ecddff",dir:1},
    {phase:323,speed:14,y:200,size:1.03,color:"#ffad6a",fin:"#e98456",stripe:"#ffe6ae",dir:-1},
    {phase:414,speed:10,y:222,size:.7,color:"#fbe06d",fin:"#f39c46",stripe:"#fff1bc",dir:1},
    {phase:485,speed:12,y:204,size:.86,color:"#7bdbff",fin:"#3d99da",stripe:"#d2faff",dir:-1}
  ];
  function fishBody(f,x,y,t,index){
    ctx.save();ctx.translate(x,y);ctx.scale(f.dir*f.size,f.size);ctx.globalAlpha*=.85;
    const wag=still()?0:Math.sin(t*9+index*1.7)*.25;
    ctx.save();ctx.translate(-12,0);ctx.rotate(wag);
    shape("M1 0 Q-11 -12 -17 -11 Q-15 -4 -12 0 Q-15 5 -17 11 Q-9 10 1 0Z",f.fin,"#124e76",.65);ctx.restore();
    shape("M-5 -5 Q-1 -14 8 -12 L11 -6Z",f.fin,"#1a6085",.55);
    const g=ctx.createLinearGradient(0,-9,0,9);g.addColorStop(0,f.stripe);g.addColorStop(.33,f.color);g.addColorStop(1,f.fin);
    shape("M-14 0 Q-5 -12 8 -8 Q17 -6 20 0 Q15 8 7 9 Q-6 11 -14 0Z",g,"#175981",.8);
    shape("M-5 -8 Q-9 0 -4 9 M5 -8 Q1 0 6 9",null,f.stripe,2.1);
    shape("M1 2 Q-4 7 -2 9 Q5 6 7 3Z",f.fin,null);
    ellipse(13,-2,1.45,1.45,"#133753");ellipse(13.4,-2.4,.47,.47,"#fff");
    ctx.restore();
  }
  function drawFish(t){
    const front=layers[2];
    for(let i=0;i<school.length;i++){
      const f=school[i],travel=(f.phase+t*f.speed)%510;
      const x=f.dir===1?23+travel:533-travel;
      const surface=waveY(x,front,t);
      const y=clamp(Math.max(f.y+Math.sin(t*1.25+i)*4,surface+20),surface+17,H-10);
      if(y<surface+16||x>550)continue;
      const fade=clamp(travel/35,0,1)*clamp((510-travel)/35,0,1);
      ctx.save();
      // A translucent underwater layer keeps the fish visually submerged.
      ctx.globalAlpha=fade;
      fishBody(f,x,y,t,i);
      ctx.globalAlpha=fade*.36;ctx.strokeStyle="#d4f7ff";ctx.lineWidth=.7;
      const rise=(t*8+i*13)%21;
      ctx.beginPath();ctx.arc(x+f.dir*(16+rise*.4),y-5-rise,1.2+rise*.022,0,TAU);ctx.stroke();
      ctx.restore();
    }
  }

  function staticProps(){
    // Two crossed rackets and a shuttle near the waterline.
    const rY=groundTop(894)+36;
    ellipse(895,rY+23,75,13,"#93653724");
    racket(873,rY-3,-1.02,.92,"#0e80dc");
    racket(923,rY+3,.99,.91,"#e5ad2d");
    shuttle(967,rY+30);
    umbrella(1255,groundTop(1255)+26);

    shell(783,groundTop(783)+38,.75,.44,["#fff4ed","#ffb4b4","#ba6d72"]);
    shell(1035,groundTop(1035)+65,.83,-.25,["#f1e9ff","#c6a6e7","#8971ab"]);
    shell(1361,groundTop(1361)+41,.85,.3,["#eafff7","#9cdbd2","#4d9b99"]);
    shell(1403,groundTop(1403)+56,.58,-.5,["#fff0c8","#ffc577","#c38a49"]);
    shell(1191,groundTop(1191)+70,.57,.2,["#fffdf6","#f2ddd0","#b6907d"]);
  }
  const accessories=document.createElement("canvas");
  accessories.width=sand.width;accessories.height=sand.height;
  const mainContext=ctx;
  ctx=accessories.getContext("2d");
  ctx.setTransform(cacheScale,0,0,cacheScale,0,0);
  ctx.lineJoin="round";ctx.lineCap="round";
  staticProps();
  ctx=mainContext;
  // Phone-sized scene, not a distorted version of the 1440px desktop canvas.
  // Original drawing helpers are reused at a uniform scale; sand and props
  // are rendered once into two small caches.
  const MW=420,MH=145;
  let mobileSand=null,mobileProps=null;
  function makeMobileCache(){
    const c=document.createElement("canvas");
    c.width=MW*2;c.height=MH*2;return c;
  }
  function mobileGround(x){
    const s=smooth((x-172)/110);
    return MH-s*(63+8*Math.sin((x-240)/55)+9*Math.exp(-(((x-330)/78)**2)));
  }
  function mobileScaled(x,y,s,fn){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore();
  }
  function buildMobileCaches(){
    if(mobileSand)return;
    const original=ctx;
    mobileSand=makeMobileCache();ctx=mobileSand.getContext("2d");
    ctx.setTransform(2,0,0,2,0,0);
    const grad=ctx.createLinearGradient(0,65,0,MH);
    grad.addColorStop(0,"#ffe7b2");grad.addColorStop(1,"#ce9254");
    ctx.beginPath();ctx.moveTo(170,MH);
    for(let x=170;x<=MW;x+=3)ctx.lineTo(x,mobileGround(x));
    ctx.lineTo(MW,MH);ctx.closePath();ctx.fillStyle=grad;ctx.fill();ctx.clip();
    let rs=86137;
    const mr=()=>((rs=rs*16807%2147483647)/2147483647);
    for(let i=0;i<3300;i++){
      const x=174+mr()*(MW-174),top=mobileGround(x);
      const y=top+mr()*(MH-top);
      ctx.fillStyle=colors[Math.floor(mr()*colors.length)];
      const r=.35+mr()*1.25;
      ctx.beginPath();ctx.ellipse(x,y,r,r*.78,0,0,TAU);ctx.fill();
    }
    mobileProps=makeMobileCache();ctx=mobileProps.getContext("2d");
    ctx.setTransform(2,0,0,2,0,0);ctx.lineJoin="round";ctx.lineCap="round";
    mobileScaled(259,112,.49,()=>racket(0,0,-.96,1,"#0e80dc"));
    mobileScaled(283,112,.49,()=>racket(0,0,.92,1,"#e5ad2d"));
    mobileScaled(304,129,.42,()=>shuttle(0,0));
    mobileScaled(365,101,.53,()=>umbrella(0,0));
    shell(225,133,.48,.4,["#fff4ed","#ffb4b4","#ba6d72"]);
    shell(319,137,.46,-.25,["#f1e9ff","#c6a6e7","#8971ab"]);
    shell(399,124,.48,.3,["#eafff7","#9cdbd2","#4d9b99"]);
    shell(384,138,.35,-.5,["#fff0c8","#ffc577","#c38a49"]);
    ctx=original;
  }
  const mobileLayers=[
    {base:74,end:238,amp:7,phase:.4,light:"#1bb6eb",dark:"#084194"},
    {base:88,end:225,amp:5.5,phase:1.6,light:"#23d8ed",dark:"#0756be"},
    {base:104,end:213,amp:4.5,phase:2.8,light:"#62e7ef",dark:"#0d76cf"}
  ];
  function mEnd(l,t){return l.end+7*Math.sin(t*.9+l.phase)+impulse*.5}
  function mWaveY(x,l,t){
    const end=mEnd(l,t),fade=smooth((x-end+58)/58);
    const v=l.amp*(Math.sin(x*.058-t*2.1+l.phase)+.32*Math.sin(x*.12-t*3));
    return (l.base+v)*(1-fade)+(MH-1)*fade;
  }
  function mWave(l,t,i){
    const end=mEnd(l,t),g=ctx.createLinearGradient(0,l.base-10,0,MH);
    g.addColorStop(0,l.light);g.addColorStop(.32,"#169edc");g.addColorStop(1,l.dark);
    ctx.beginPath();ctx.moveTo(0,mWaveY(0,l,t));
    for(let x=0;x<end;x+=4)ctx.lineTo(x,mWaveY(x,l,t));
    ctx.lineTo(end,MH);ctx.lineTo(0,MH);ctx.closePath();ctx.fillStyle=g;ctx.fill();
    for(let j=0;j<5;j++){
      const start=(j*49+t*19+l.phase*21)%(end+32)-25;
      ctx.beginPath();let first=true;
      for(let x=Math.max(0,start);x<Math.min(end-6,start+28);x+=3){
        const y=mWaveY(x,l,t)+.8;
        if(first){ctx.moveTo(x,y);first=false}else ctx.lineTo(x,y);
      }
      ctx.lineWidth=i===2?1.4:.9;
      ctx.strokeStyle=i===2?"#e4fffece":"#b7faff85";ctx.stroke();
    }
  }
  function drawPhoneCoast(t){
    buildMobileCaches();
    const px=canvas.width,py=canvas.height;
    // Same scale on both axes: no tall, stretched beach objects.
    const scale=Math.min(px/MW,py/MH);
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,px,py);
    ctx.setTransform(scale,0,0,scale,(px-MW*scale)/2,py-MH*scale);
    ctx.lineJoin="round";ctx.lineCap="round";
    mWave(mobileLayers[0],t,0);
    if(!still()){
      const st=t%5.2-.45;
      if(st>=0&&st<=1.75){
        const u=st/1.75;
        mobileScaled(52+112*u,92-53*4*u*(1-u),.43,()=>dolphin(0,0,Math.atan2(212*(2*u-1),112)*.55,t));
      }
      mobileScaled(52,81,.55,()=>splash(0,0,t%5.2-.45));
      mobileScaled(164,85,.55,()=>splash(0,0,t%5.2-2.2));
    }
    mWave(mobileLayers[1],t,1);
    ctx.drawImage(mobileSand,0,0,MW,MH);
    // Tiny animated loose grains on top of the cached sand.
    if(!still()&&Math.abs(impulse)>.03){
      for(let i=0;i<14;i++){
        const x=205+i*14,y=mobileGround(x)+10+(i%4)*6;
        ellipse(x+Math.sin(t*7+i)*impulse*.55,y+Math.cos(t*5+i)*impulse*.35,.9,.7,colors[i%colors.length]);
      }
    }
    mWave(mobileLayers[2],t,2);
    // Bright fish are larger relative to the phone-sized water surface.
    for(let i=0;i<4;i++){
      const f=school[i],travel=(f.phase*.7+t*f.speed*.64)%171;
      const x=f.dir===1?9+travel:180-travel;
      const y=Math.max(mWaveY(x,mobileLayers[2],t)+10,119+(i%2)*11+Math.sin(t+i)*2);
      if(y>MH-6||x>190)continue;
      ctx.save();ctx.globalAlpha=clamp(travel/18,0,1)*clamp((171-travel)/18,0,1);
      fishBody({...f,size:f.size*.58},x,y,t,i);ctx.restore();
    }
    ctx.drawImage(mobileProps,0,0,MW,MH);
    mobileScaled(333,117,.46,()=>crab(0,0,t));
  }

  let width=1,height=1,dpr=1,visible=true,staticDrawn=false;
  function resize(){
    const r=canvas.getBoundingClientRect();
    width=Math.max(1,r.width);height=Math.max(1,r.height);
    dpr=Math.min(devicePixelRatio||1,width<=680?1.5:1);
    const pixelW=Math.round(width*dpr),pixelH=Math.round(height*dpr);
    if(canvas.width!==pixelW||canvas.height!==pixelH){
      canvas.width=pixelW;canvas.height=pixelH;staticDrawn=false;
    }
  }
  resize();if(typeof ResizeObserver!=="undefined")new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize",resize);
  let last=0,elapsed=0;
  if(typeof IntersectionObserver!=="undefined")new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;staticDrawn=false},{rootMargin:"0px"}).observe(canvas);
  function render(now){
    if(width<=680&&last&&now-last<24){requestAnimationFrame(render);return}
    const dt=last?clamp((now-last)/16.667,.1,3):1;last=now;
    if(!visible){requestAnimationFrame(render);return}
    if(!still()){elapsed+=dt/60;impulse*=Math.pow(.87,dt);integrate(dt)}
    else if(sandActive){for(const p of loose)p.dx=p.dy=p.vx=p.vy=0;sandActive=false;sandDirty=true}
    const t=elapsed;
    if(still()&&staticDrawn&&!sandDirty){requestAnimationFrame(render);return}
    staticDrawn=still();
    if(width<=680){drawPhoneCoast(t);requestAnimationFrame(render);return;}
    ctx.setTransform(dpr*width/W,0,0,dpr*height/H,0,0);
    ctx.clearRect(0,0,W,H);ctx.lineJoin="round";ctx.lineCap="round";
    water(layers[0],t,0);jump(t);water(layers[1],t,1);shoreSplash(t);
    if(sandDirty)paintSand();
    ctx.drawImage(sand,0,0,W,H);
    ctx.drawImage(looseCanvas,0,0,W,H);
    // The moving front wave laps over the edge of the granular pile.
    water(layers[2],t,2);
    drawFish(t);
    ctx.drawImage(accessories,0,0,W,H);
    crab(1113,groundTop(1113)+32,t);
    requestAnimationFrame(render);
  }
    const texture=new Image();texture.onload=()=>{sc.drawImage(texture,0,0,sand.width,sand.height);staticDrawn=false};texture.src=new URL("js/sand-texture.png",document.baseURI).href;
  requestAnimationFrame(render);
}

// Keep scrolling and navigation responsive: render the whole shoreline in
// a dedicated worker when the browser supports a transferable canvas.
(() => {
  let canvas=document.querySelector("#coast-world");
  if(!canvas)return;
  if(typeof Worker==="undefined"||typeof canvas.transferControlToOffscreen!=="function"){
    startCoastFallback();return;
  }
  let worker,transferred=false,failed=false;
  const controller=new AbortController(),signal=controller.signal;
  let intersection,resizeObserver,mutation,frame=0,readyTimeout=0;
  function fallback(){
    if(failed)return;
    failed=true;
    clearTimeout(readyTimeout);
    controller.abort();
    intersection?.disconnect();resizeObserver?.disconnect();mutation?.disconnect();
    if(frame)cancelAnimationFrame(frame);
    worker?.terminate();
    if(transferred){
      const clone=canvas.cloneNode(false);
      canvas.replaceWith(clone);canvas=clone;
    }
    canvas.dataset.renderer="fallback";
    startCoastFallback();
  }
  try{
    const scriptUrl=document.currentScript?.src||new URL("js/main.js",document.baseURI).href;
    worker=new Worker(new URL("coast-worker.js",scriptUrl));
    const offscreen=canvas.transferControlToOffscreen();
    transferred=true;
    const query=matchMedia("(prefers-reduced-motion: reduce)");
    const motionReduced=()=>query.matches||
      document.documentElement.classList.contains("still")||
      document.documentElement.classList.contains("noanim");
    const rect=canvas.getBoundingClientRect();
    let inView=rect.top<innerHeight&&rect.bottom>0;
    let visible=inView&&!document.hidden;
    let previousY=window.scrollY,scrollDelta=0,pointer=null;
    const sendState=()=>{
      visible=inView&&!document.hidden;
      worker.postMessage({type:"state",visible,reduced:motionReduced()});
    };
    worker.addEventListener("error",e=>{e.preventDefault();fallback()});
    worker.addEventListener("message",({data})=>{
      if(data.type==="ready"){
        clearTimeout(readyTimeout);
        canvas.dataset.renderer="worker";
        canvas.dataset.grains=String(data.grains);
        canvas.dataset.activeGrains=String(data.activeGrains);
      }
    });
    worker.postMessage({
      type:"init",canvas:offscreen,width:rect.width,height:rect.height,
      dpr:devicePixelRatio||1,visible,reduced:motionReduced()
    },[offscreen]);
    readyTimeout=setTimeout(fallback,10000);
    function flush(){
      frame=0;
      if(failed||!visible||motionReduced()){scrollDelta=0;pointer=null;return}
      let worldPointer=null;
      if(pointer){
        const r=canvas.getBoundingClientRect();
        if(r.width&&r.height)worldPointer={
          x:(pointer.x-r.left)*1440/r.width,
          y:(pointer.y-r.top)*245/r.height
        };
      }
      if(scrollDelta||worldPointer)worker.postMessage({
        type:"input",scroll:Math.max(-120,Math.min(120,scrollDelta)),pointer:worldPointer
      });
      pointer=null;scrollDelta=0;
    }
    function queue(){if(!frame&&visible&&!motionReduced())frame=requestAnimationFrame(flush)}
    window.addEventListener("scroll",()=>{
      const y=window.scrollY,delta=y-previousY;previousY=y;
      if(visible&&!motionReduced()){scrollDelta+=delta;queue()}
    },{passive:true,signal});
    window.addEventListener("wheel",e=>{
      if(visible&&!e.ctrlKey&&document.documentElement.scrollHeight<=innerHeight+2){
        scrollDelta+=e.deltaY;queue();
      }
    },{passive:true,signal});
    window.addEventListener("hashchange",()=>{if(visible){scrollDelta-=55;queue()}},{signal});
    canvas.addEventListener("pointermove",e=>{
      if(!visible)return;pointer={x:e.clientX,y:e.clientY};queue();
    },{passive:true,signal});
    canvas.addEventListener("pointerdown",e=>{
      pointer={x:e.clientX,y:e.clientY};scrollDelta-=38;queue();
    },{passive:true,signal});
    const sendSize=()=>{
      const r=canvas.getBoundingClientRect();
      worker.postMessage({type:"resize",width:r.width,height:r.height,dpr:devicePixelRatio||1});
    };
    if(typeof ResizeObserver!=="undefined"){
      resizeObserver=new ResizeObserver(sendSize);resizeObserver.observe(canvas);
    }else window.addEventListener("resize",sendSize,{passive:true,signal});
    if(typeof IntersectionObserver!=="undefined"){
      intersection=new IntersectionObserver(entries=>{
        inView=entries[0].isIntersecting;sendState();
      },{rootMargin:"0px"});
      intersection.observe(canvas);
    }
    document.addEventListener("visibilitychange",sendState,{signal});
    query.addEventListener("change",sendState,{signal});
    mutation=new MutationObserver(sendState);
    mutation.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
  }catch(e){
    fallback();
  }
})();
