(() => {
    "use strict";

    const root = document.documentElement;
    const languageButton = document.getElementById("languageToggle");
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const languageStorageKey = "banha-language";
    const supportedLanguages = ["en", "ar", "es", "ru", "de"];
    const languageNames = {
        en: "Select language",
        ar: "اختر اللغة",
        es: "Seleccionar idioma",
        ru: "Выберите язык",
        de: "Sprache auswählen"
    };
    const menuLabels = {
        en: { open: "Open navigation", close: "Close navigation" },
        ar: { open: "فتح القائمة", close: "إغلاق القائمة" },
        es: { open: "Abrir navegación", close: "Cerrar navegación" },
        ru: { open: "Открыть меню", close: "Закрыть меню" },
        de: { open: "Navigation öffnen", close: "Navigation schließen" }
    };
    const pageTitle = {
        en: "Banha Sporting Club | نادي بنها الرياضي",
        ar: "نادي بنها الرياضي",
        es: "Club Deportivo de Banha",
        ru: "Спортивный клуб Бенхи",
        de: "Sportclub Banha"
    };
    const pageDescription = {
        en: "Discover Banha Sporting Club — sports, memberships, facilities, events and community.",
        ar: "اكتشف نادي بنها الرياضي — الرياضة والعضويات والمنشآت والفعاليات والمجتمع.",
        es: "Descubre el Club Deportivo de Banha: deportes, membresías, instalaciones, eventos y comunidad.",
        ru: "Откройте для себя спортивный клуб Бенхи: спорт, членство, сооружения, мероприятия и сообщество.",
        de: "Entdecken Sie den Sportclub Banha: Sport, Mitgliedschaften, Anlagen, Veranstaltungen und Gemeinschaft."
    };
    const translations = {
        es: {
            "200 EGP (members)": "200 EGP (socios)",
            "200 EGP (members) / 300 EGP (non-members)": "200 EGP (socios) / 300 EGP (no socios)",
            "A PLACE TO GROW": "UN LUGAR PARA CRECER",
            "A digital club experience": "Una experiencia digital del club",
            "A sporting club is more than courts and fields. It is a place where people meet, learn, compete and grow together.": "Un club deportivo es mucho más que pistas y campos. Es un lugar para reunirse, aprender, competir y crecer juntos.",
            "ABOUT OUR CLUB": "SOBRE NUESTRO CLUB",
            "ACTIVITIES & TRAINING": "ACTIVIDADES Y ENTRENAMIENTOS",
            "Banha Sporting Club | نادي بنها الرياضي": "Club Deportivo de Banha",
            "BANHA SC": "BANHA SC",
            "COMMUNITY": "COMUNIDAD",
            "EVENTS": "EVENTOS",
            "FACILITIES": "INSTALACIONES",
            "MATCHES": "PARTIDOS",
            "MEMBERSHIP": "MEMBRESÍA",
            "SPORTS": "DEPORTES",
            "Sport. Passion. Community.": "Deporte. Pasión. Comunidad.",
            "TRAINING": "ENTRENAMIENTO",
            "About": "Sobre el club",
            "About Us": "Sobre nosotros",
            "Activities & Training Schedule": "Horario de actividades y entrenamientos",
            "Activity / Sport": "Actividad / deporte",
            "Add confirmed fixtures, match reports and verified results here.": "Añade aquí partidos confirmados, crónicas y resultados verificados.",
            "Additional Notes": "Notas adicionales",
            "Admin Dashboard": "Panel de administración",
            "All": "Todo",
            "BANHA, EGYPT": "BANHA, EGIPTO",
            "BECOME PART OF US": "FORMA PARTE DEL CLUB",
            "Banha Sporting Club Address": "Dirección del Club Deportivo de Banha",
            "Basketball": "Baloncesto",
            "Basketball Court": "Cancha de baloncesto",
            "Be Connected": "Mantente conectado",
            "Become a Member": "Hazte socio",
            "Browse updates about sports, matches, training, membership, facilities and club life.": "Consulta noticias sobre deportes, partidos, entrenamientos, membresía, instalaciones y vida del club.",
            "Build your skills every day": "Desarrolla tus habilidades cada día",
            "Building a Stronger Sporting Community": "Construyendo una comunidad deportiva más fuerte",
            "Chess": "Ajedrez",
            "Choose Facility": "Elegir instalación",
            "Club Community": "Comunidad del club",
            "Club News & Updates": "Noticias y novedades del club",
            "Club library, ages 6+": "Biblioteca del club, a partir de 6 años",
            "Community": "Comunidad",
            "Community news and club announcements will be shared here.": "Aquí se publicarán noticias de la comunidad y anuncios del club.",
            "Confirmed event dates and announcements will be posted here.": "Aquí se publicarán fechas confirmadas de eventos y anuncios.",
            "Contact": "Contacto",
            "Daily match updates are not connected yet. The scores shown above are samples.": "Las actualizaciones diarias de partidos aún no están conectadas. Los resultados mostrados son ejemplos.",
            "Discipline and confidence": "Disciplina y confianza",
            "Discover Banha Sporting Club — sports, memberships, facilities, events and community.": "Descubre el Club Deportivo de Banha: deportes, membresías, instalaciones, eventos y comunidad.",
            "Discover Our Sports →": "Descubre nuestros deportes →",
            "Discover club activities": "Descubre las actividades del club",
            "Discover sports, develop your talent, connect with people and become part of our sporting community.": "Descubre deportes, desarrolla tu talento, conecta con otras personas y forma parte de nuestra comunidad deportiva.",
            "Drawing Workshop": "Taller de dibujo",
            "Email Address": "Correo electrónico",
            "Events": "Eventos",
            "Explore": "Explorar",
            "Explore Our Sports": "Descubre nuestros deportes",
            "Explore Sports": "Explora los deportes",
            "Explore activities, discover opportunities and follow the latest club updates through our digital platform.": "Explora actividades, descubre oportunidades y sigue las últimas novedades del club en nuestra plataforma digital.",
            "Explore activity times, instructor contacts and program details.": "Consulta los horarios, los contactos de los instructores y los detalles de los programas.",
            "Explore different activities": "Descubre distintas actividades",
            "Explore sports programs": "Explora los programas deportivos",
            "Facilities": "Instalaciones",
            "Facilities & Bookings": "Instalaciones y reservas",
            "Facility availability and booking announcements will be shared here.": "Aquí se publicarán la disponibilidad de las instalaciones y los avisos de reservas.",
            "Facility Booking": "Reserva de instalaciones",
            "Family": "Familiar",
            "Find an activity that matches your passion.": "Encuentra una actividad que se adapte a tu pasión.",
            "Filter club news": "Filtrar noticias del club",
            "Fitness": "Acondicionamiento físico",
            "Fitness in every movement": "Forma física en cada movimiento",
            "Fixture details to be announced": "Detalles del partido por anunciar",
            "Focus and determination": "Concentración y determinación",
            "Follow upcoming fixtures and team results.": "Sigue los próximos partidos y los resultados de los equipos.",
            "Football": "Fútbol",
            "Football Academy & Other Sports": "Academia de fútbol y otros deportes",
            "Football Field": "Campo de fútbol",
            "Football academy inquiries:": "Consultas sobre la academia de fútbol:",
            "Full Name": "Nombre completo",
            "GET IN TOUCH": "CONTACTO",
            "Have a question about membership, training or facilities? Send us a message.": "¿Tienes preguntas sobre la membresía, los entrenamientos o las instalaciones? Envíanos un mensaje.",
            "Home": "Inicio",
            "Hours:": "Horario:",
            "Individual": "Individual",
            "Join Us": "Únete",
            "Join our sporting community": "Únete a nuestra comunidad deportiva",
            "Karate": "Kárate",
            "LATEST UPDATES": "ÚLTIMAS NOVEDADES",
            "Let's Connect": "Conectemos",
            "Location:": "Ubicación:",
            "Martial Arts": "Artes marciales",
            "Matches": "Partidos",
            "Matches & Results": "Partidos y resultados",
            "Membership": "Membresía",
            "Membership Interest Form": "Formulario de interés de membresía",
            "Membership News": "Noticias sobre membresía",
            "Membership Type": "Tipo de membresía",
            "More Than a Club. A Community.": "Más que un club. Una comunidad.",
            "News": "Noticias",
            "No verified result published yet": "Aún no se ha publicado ningún resultado verificado",
            "Notes & Contact": "Notas y contacto",
            "ON THE FIELD": "EN EL CAMPO",
            "Official membership notices, fees and registration updates will appear here.": "Aquí se publicarán avisos oficiales sobre membresías, tarifas y registros.",
            "Official sports-program news and announcements will appear here.": "Aquí se publicarán noticias y anuncios oficiales de los programas deportivos.",
            "Online payments (FawryPay, InstaPay, Vodafone Cash and Orange Cash) are not available yet. Secure checkout setup is required.": "Los pagos en línea (FawryPay, InstaPay, Vodafone Cash y Orange Cash) aún no están disponibles. Se necesita configurar un pago seguro.",
            "Opponent": "Rival",
            "Other / Ask the Club": "Otro / Consultar al club",
            "Phone": "Teléfono",
            "Phone Number": "Número de teléfono",
            "Phone:": "Teléfono:",
            "Preferred Date": "Fecha preferida",
            "Preferred Time": "Hora preferida",
            "RESERVE YOUR SPACE": "RESERVA TU ESPACIO",
            "Receive membership information": "Recibe información sobre la membresía",
            "RESULT • SAMPLE": "RESULTADO • EJEMPLO",
            "Schedule": "Horario",
            "Schedule changes and coach announcements will be posted here.": "Aquí se publicarán cambios de horario y anuncios de los entrenadores.",
            "Select facility": "Selecciona una instalación",
            "Select membership type": "Selecciona el tipo de membresía",
            "Send a booking request for your preferred facility.": "Envía una solicitud de reserva para la instalación que prefieras.",
            "Send Booking Request": "Enviar solicitud de reserva",
            "Send Message": "Enviar mensaje",
            "Services": "Servicios",
            "Speed, skill and precision": "Velocidad, habilidad y precisión",
            "SPORT • PASSION • COMMUNITY": "DEPORTE • PASIÓN • COMUNIDAD",
            "SPORTING CLUB": "CLUB DEPORTIVO",
            "Sports": "Deportes",
            "Sports Activities": "Actividades deportivas",
            "Sports Membership": "Membresía deportiva",
            "Sports for Everyone": "Deporte para todos",
            "Strength and healthy living": "Fuerza y vida saludable",
            "Submit Interest": "Enviar solicitud",
            "Submit your interest in joining the club. Our team can follow up with membership information.": "Envía tu solicitud para unirte al club. Nuestro equipo podrá contactarte con información sobre la membresía.",
            "Supervised by": "Supervisado por",
            "Swimming": "Natación",
            "Teamwork and competition": "Trabajo en equipo y competición",
            "Tennis": "Tenis",
            "Tennis Court": "Pista de tenis",
            "These are news categories, not live club reports. Add verified updates from an official club source.": "Estas son categorías de noticias, no noticias en directo del club. Añade actualizaciones verificadas de una fuente oficial.",
            "These hours and contact details are for the newer City Club branch, not Banha Sporting Club.": "Estos horarios y datos de contacto corresponden a la nueva sucursal de City Club, no al Club Deportivo de Banha.",
            "Train & Improve": "Entrena y mejora",
            "Training": "Entrenamiento",
            "Training Updates": "Novedades de entrenamiento",
            "UPCOMING • SAMPLE": "PRÓXIMO • EJEMPLO",
            "Upcoming Events": "Próximos eventos",
            "Varies by age group & activity": "Varía según el grupo de edad y la actividad",
            "WELCOME TO BANHA SPORTING CLUB": "BIENVENIDO AL CLUB DEPORTIVO DE BANHA",
            "WHAT WE OFFER": "LO QUE OFRECEMOS",
            "Working Hours — City Club Branch": "Horario de atención — Sucursal de City Club",
            "Your Sporting Journey Starts Here": "Tu aventura deportiva comienza aquí",
            "Any additional information...": "Cualquier información adicional...",
            "Enter your full name": "Escribe tu nombre completo",
            "Your email": "Tu correo electrónico",
            "Your message": "Tu mensaje",
            "Your name": "Tu nombre",
            "+20": "+20",
            "example@email.com": "ejemplo@email.com",
            "Saturday, Monday, Wednesday: 6:00 PM – 10:30 PM": "Sábado, lunes y miércoles: 18:00–22:30",
            "Saturday, Monday, Wednesday: 7:00 PM – 9:00 PM": "Sábado, lunes y miércoles: 19:00–21:00",
            "Saturday, Monday, Wednesday: 8:00 PM – 10:00 PM": "Sábado, lunes y miércoles: 20:00–22:00",
            "Saturday–Tuesday & Thursday: 9:00 AM–11:30 PM; Wednesday: 9:00 AM–5:00 PM.": "De sábado a martes y jueves: 9:00–23:30; miércoles: 9:00–17:00.",
            "Al Hezb Al Watani, Qism Banha, Banha 2, Al-Qalyubia Governorate 6470030": "Al Hezb Al Watani, Qism Banha, Banha 2, Al-Qalyubia Governorate 6470030",
            "Old Banha Stadium, Dr. Fouad Mohey El Din St.": "Antiguo estadio de Banha, calle Dr. Fouad Mohey El Din"
        },
        ru: {
            "200 EGP (members)": "200 EGP (для членов клуба)",
            "200 EGP (members) / 300 EGP (non-members)": "200 EGP (члены клуба) / 300 EGP (не члены)",
            "A PLACE TO GROW": "МЕСТО ДЛЯ РОСТА",
            "A digital club experience": "Цифровой опыт клуба",
            "A sporting club is more than courts and fields. It is a place where people meet, learn, compete and grow together.": "Спортивный клуб — это не только площадки и поля. Это место, где люди встречаются, учатся, соревнуются и развиваются вместе.",
            "ABOUT OUR CLUB": "О НАШЕМ КЛУБЕ",
            "ACTIVITIES & TRAINING": "ЗАНЯТИЯ И ТРЕНИРОВКИ",
            "Banha Sporting Club | نادي بنها الرياضي": "Спортивный клуб Бенхи",
            "BANHA SC": "BANHA SC",
            "COMMUNITY": "СООБЩЕСТВО",
            "EVENTS": "МЕРОПРИЯТИЯ",
            "FACILITIES": "ОБЪЕКТЫ",
            "MATCHES": "МАТЧИ",
            "MEMBERSHIP": "ЧЛЕНСТВО",
            "SPORTS": "СПОРТ",
            "Sport. Passion. Community.": "Спорт. Страсть. Сообщество.",
            "TRAINING": "ТРЕНИРОВКИ",
            "About": "О клубе",
            "About Us": "О нас",
            "Activities & Training Schedule": "Расписание занятий и тренировок",
            "Activity / Sport": "Занятие / спорт",
            "Add confirmed fixtures, match reports and verified results here.": "Здесь публикуются подтверждённое расписание, отчёты о матчах и проверенные результаты.",
            "Additional Notes": "Дополнительные заметки",
            "Admin Dashboard": "Панель администратора",
            "All": "Все",
            "BANHA, EGYPT": "БЕНХА, ЕГИПЕТ",
            "BECOME PART OF US": "СТАНЬТЕ ЧАСТЬЮ КЛУБА",
            "Banha Sporting Club Address": "Адрес спортивного клуба Бенхи",
            "Basketball": "Баскетбол",
            "Basketball Court": "Баскетбольная площадка",
            "Be Connected": "Будьте на связи",
            "Become a Member": "Вступить в клуб",
            "Browse updates about sports, matches, training, membership, facilities and club life.": "Читайте новости о спорте, матчах, тренировках, членстве, объектах и жизни клуба.",
            "Build your skills every day": "Совершенствуйте навыки каждый день",
            "Building a Stronger Sporting Community": "Создаём сильное спортивное сообщество",
            "Chess": "Шахматы",
            "Choose Facility": "Выберите объект",
            "Club Community": "Сообщество клуба",
            "Club News & Updates": "Новости и обновления клуба",
            "Club library, ages 6+": "Библиотека клуба, для детей от 6 лет",
            "Community": "Сообщество",
            "Community news and club announcements will be shared here.": "Здесь будут публиковаться новости сообщества и объявления клуба.",
            "Confirmed event dates and announcements will be posted here.": "Здесь будут публиковаться подтверждённые даты мероприятий и объявления.",
            "Contact": "Контакты",
            "Daily match updates are not connected yet. The scores shown above are samples.": "Ежедневные обновления матчей пока не подключены. Результаты выше приведены для примера.",
            "Discipline and confidence": "Дисциплина и уверенность",
            "Discover Banha Sporting Club — sports, memberships, facilities, events and community.": "Откройте для себя спортивный клуб Бенхи: спорт, членство, объекты, мероприятия и сообщество.",
            "Discover Our Sports →": "Откройте наши виды спорта →",
            "Discover club activities": "Откройте для себя занятия клуба",
            "Discover sports, develop your talent, connect with people and become part of our sporting community.": "Занимайтесь спортом, развивайте таланты, общайтесь и становитесь частью нашего спортивного сообщества.",
            "Drawing Workshop": "Мастерская рисования",
            "Email Address": "Электронная почта",
            "Events": "Мероприятия",
            "Explore": "Обзор",
            "Explore Our Sports": "Наши виды спорта",
            "Explore Sports": "Виды спорта",
            "Explore activities, discover opportunities and follow the latest club updates through our digital platform.": "Изучайте занятия, открывайте возможности и следите за новостями клуба на нашей цифровой платформе.",
            "Explore activity times, instructor contacts and program details.": "Узнайте расписание занятий, контакты инструкторов и подробности программ.",
            "Explore different activities": "Изучайте разные занятия",
            "Explore sports programs": "Изучайте спортивные программы",
            "Facilities": "Объекты",
            "Facilities & Bookings": "Объекты и бронирование",
            "Facility availability and booking announcements will be shared here.": "Здесь будут публиковаться сведения о доступности объектов и бронировании.",
            "Facility Booking": "Бронирование объектов",
            "Family": "Семейный",
            "Find an activity that matches your passion.": "Выберите занятие по душе.",
            "Filter club news": "Фильтр новостей клуба",
            "Fitness": "Фитнес",
            "Fitness in every movement": "Физическая форма в каждом движении",
            "Fixture details to be announced": "Подробности матча будут объявлены позже",
            "Focus and determination": "Сосредоточенность и решимость",
            "Follow upcoming fixtures and team results.": "Следите за предстоящими матчами и результатами команд.",
            "Football": "Футбол",
            "Football Academy & Other Sports": "Футбольная академия и другие виды спорта",
            "Football Field": "Футбольное поле",
            "Football academy inquiries:": "Вопросы о футбольной академии:",
            "Full Name": "Полное имя",
            "GET IN TOUCH": "СВЯЖИТЕСЬ С НАМИ",
            "Have a question about membership, training or facilities? Send us a message.": "Есть вопросы о членстве, тренировках или объектах? Напишите нам.",
            "Home": "Главная",
            "Hours:": "Часы работы:",
            "Individual": "Индивидуальный",
            "Join Us": "Присоединиться",
            "Join our sporting community": "Станьте частью спортивного сообщества",
            "Karate": "Каратэ",
            "LATEST UPDATES": "ПОСЛЕДНИЕ НОВОСТИ",
            "Let's Connect": "Давайте общаться",
            "Location:": "Адрес:",
            "Martial Arts": "Боевые искусства",
            "Matches": "Матчи",
            "Matches & Results": "Матчи и результаты",
            "Membership": "Членство",
            "Membership Interest Form": "Заявка на членство",
            "Membership News": "Новости о членстве",
            "Membership Type": "Тип членства",
            "More Than a Club. A Community.": "Больше, чем клуб. Сообщество.",
            "News": "Новости",
            "No verified result published yet": "Проверенные результаты пока не опубликованы",
            "Notes & Contact": "Примечания и контакты",
            "ON THE FIELD": "НА ПОЛЕ",
            "Official membership notices, fees and registration updates will appear here.": "Здесь будут публиковаться официальные уведомления о членстве, взносах и регистрации.",
            "Official sports-program news and announcements will appear here.": "Здесь будут публиковаться официальные новости и объявления о спортивных программах.",
            "Online payments (FawryPay, InstaPay, Vodafone Cash and Orange Cash) are not available yet. Secure checkout setup is required.": "Онлайн-оплата (FawryPay, InstaPay, Vodafone Cash и Orange Cash) пока недоступна. Требуется настроить безопасную оплату.",
            "Opponent": "Соперник",
            "Other / Ask the Club": "Другое / уточните в клубе",
            "Phone": "Телефон",
            "Phone Number": "Номер телефона",
            "Phone:": "Телефон:",
            "Preferred Date": "Желаемая дата",
            "Preferred Time": "Желаемое время",
            "RESERVE YOUR SPACE": "ЗАБРОНИРУЙТЕ МЕСТО",
            "Receive membership information": "Получите информацию о членстве",
            "RESULT • SAMPLE": "РЕЗУЛЬТАТ • ПРИМЕР",
            "Schedule": "Расписание",
            "Schedule changes and coach announcements will be posted here.": "Здесь будут публиковаться изменения расписания и объявления тренеров.",
            "Select facility": "Выберите объект",
            "Select membership type": "Выберите тип членства",
            "Send a booking request for your preferred facility.": "Отправьте запрос на бронирование выбранного объекта.",
            "Send Booking Request": "Отправить запрос на бронирование",
            "Send Message": "Отправить сообщение",
            "Services": "Услуги",
            "Speed, skill and precision": "Скорость, мастерство и точность",
            "SPORT • PASSION • COMMUNITY": "СПОРТ • СТРАСТЬ • СООБЩЕСТВО",
            "SPORTING CLUB": "СПОРТИВНЫЙ КЛУБ",
            "Sports": "Спорт",
            "Sports Activities": "Спортивные занятия",
            "Sports Membership": "Спортивное членство",
            "Sports for Everyone": "Спорт для всех",
            "Strength and healthy living": "Сила и здоровый образ жизни",
            "Submit Interest": "Отправить заявку",
            "Submit your interest in joining the club. Our team can follow up with membership information.": "Оставьте заявку на вступление в клуб. Наша команда свяжется с вами и расскажет о членстве.",
            "Supervised by": "Под руководством",
            "Swimming": "Плавание",
            "Teamwork and competition": "Командная работа и соревнование",
            "Tennis": "Теннис",
            "Tennis Court": "Теннисный корт",
            "These are news categories, not live club reports. Add verified updates from an official club source.": "Это категории новостей, а не текущие новости клуба. Добавляйте проверенные сведения из официального источника.",
            "These hours and contact details are for the newer City Club branch, not Banha Sporting Club.": "Это часы работы и контакты нового филиала City Club, а не спортивного клуба Бенхи.",
            "Train & Improve": "Тренируйтесь и совершенствуйтесь",
            "Training": "Тренировки",
            "Training Updates": "Новости тренировок",
            "UPCOMING • SAMPLE": "СКОРО • ПРИМЕР",
            "Upcoming Events": "Предстоящие мероприятия",
            "Varies by age group & activity": "Зависит от возраста и вида занятий",
            "WELCOME TO BANHA SPORTING CLUB": "ДОБРО ПОЖАЛОВАТЬ В СПОРТИВНЫЙ КЛУБ БЕНХИ",
            "WHAT WE OFFER": "ЧТО МЫ ПРЕДЛАГАЕМ",
            "Working Hours — City Club Branch": "Часы работы — филиал City Club",
            "Your Sporting Journey Starts Here": "Ваш спортивный путь начинается здесь",
            "Any additional information...": "Дополнительная информация...",
            "Enter your full name": "Введите полное имя",
            "Your email": "Ваш адрес электронной почты",
            "Your message": "Ваше сообщение",
            "Your name": "Ваше имя",
            "+20": "+20",
            "example@email.com": "example@email.com",
            "Saturday, Monday, Wednesday: 6:00 PM – 10:30 PM": "Суббота, понедельник, среда: 18:00–22:30",
            "Saturday, Monday, Wednesday: 7:00 PM – 9:00 PM": "Суббота, понедельник, среда: 19:00–21:00",
            "Saturday, Monday, Wednesday: 8:00 PM – 10:00 PM": "Суббота, понедельник, среда: 20:00–22:00",
            "Saturday–Tuesday & Thursday: 9:00 AM–11:30 PM; Wednesday: 9:00 AM–5:00 PM.": "Суббота–вторник и четверг: 9:00–23:30; среда: 9:00–17:00.",
            "Al Hezb Al Watani, Qism Banha, Banha 2, Al-Qalyubia Governorate 6470030": "Al Hezb Al Watani, Qism Banha, Banha 2, Al-Qalyubia Governorate 6470030",
            "Old Banha Stadium, Dr. Fouad Mohey El Din St.": "Старый стадион Бенхи, улица доктора Фуада Мохи Эль-Дина"
        },
        de: {
            "200 EGP (members)": "200 EGP (Mitglieder)",
            "200 EGP (members) / 300 EGP (non-members)": "200 EGP (Mitglieder) / 300 EGP (Nichtmitglieder)",
            "A PLACE TO GROW": "EIN ORT ZUM WACHSEN",
            "A digital club experience": "Ein digitales Cluberlebnis",
            "A sporting club is more than courts and fields. It is a place where people meet, learn, compete and grow together.": "Ein Sportverein ist mehr als Plätze und Spielfelder. Hier treffen sich Menschen, lernen, treten an und wachsen gemeinsam.",
            "ABOUT OUR CLUB": "ÜBER UNSEREN VEREIN",
            "ACTIVITIES & TRAINING": "AKTIVITÄTEN & TRAINING",
            "Banha Sporting Club | نادي بنها الرياضي": "Sportclub Banha",
            "BANHA SC": "BANHA SC",
            "COMMUNITY": "GEMEINSCHAFT",
            "EVENTS": "VERANSTALTUNGEN",
            "FACILITIES": "ANLAGEN",
            "MATCHES": "SPIELE",
            "MEMBERSHIP": "MITGLIEDSCHAFT",
            "SPORTS": "SPORT",
            "Sport. Passion. Community.": "Sport. Leidenschaft. Gemeinschaft.",
            "TRAINING": "TRAINING",
            "About": "Über uns",
            "About Us": "Über uns",
            "Activities & Training Schedule": "Aktivitäten- und Trainingsplan",
            "Activity / Sport": "Aktivität / Sport",
            "Add confirmed fixtures, match reports and verified results here.": "Hier bestätigte Spieltermine, Spielberichte und verifizierte Ergebnisse ergänzen.",
            "Additional Notes": "Zusätzliche Hinweise",
            "Admin Dashboard": "Administrationsbereich",
            "All": "Alle",
            "BANHA, EGYPT": "BANHA, ÄGYPTEN",
            "BECOME PART OF US": "WERDE TEIL DES VEREINS",
            "Banha Sporting Club Address": "Adresse des Sportclubs Banha",
            "Basketball": "Basketball",
            "Basketball Court": "Basketballplatz",
            "Be Connected": "In Verbindung bleiben",
            "Become a Member": "Mitglied werden",
            "Browse updates about sports, matches, training, membership, facilities and club life.": "Neuigkeiten zu Sport, Spielen, Training, Mitgliedschaft, Anlagen und Vereinsleben entdecken.",
            "Build your skills every day": "Verbessere deine Fähigkeiten jeden Tag",
            "Building a Stronger Sporting Community": "Eine stärkere Sportgemeinschaft aufbauen",
            "Chess": "Schach",
            "Choose Facility": "Anlage auswählen",
            "Club Community": "Vereinsgemeinschaft",
            "Club News & Updates": "Vereinsnachrichten und Aktuelles",
            "Club library, ages 6+": "Vereinsbibliothek, ab 6 Jahren",
            "Community": "Gemeinschaft",
            "Community news and club announcements will be shared here.": "Hier erscheinen Neuigkeiten aus der Gemeinschaft und Vereinsankündigungen.",
            "Confirmed event dates and announcements will be posted here.": "Hier werden bestätigte Veranstaltungstermine und Ankündigungen veröffentlicht.",
            "Contact": "Kontakt",
            "Daily match updates are not connected yet. The scores shown above are samples.": "Tägliche Spielaktualisierungen sind noch nicht verbunden. Die angezeigten Ergebnisse sind Beispiele.",
            "Discipline and confidence": "Disziplin und Selbstvertrauen",
            "Discover Banha Sporting Club — sports, memberships, facilities, events and community.": "Entdecken Sie den Sportclub Banha: Sport, Mitgliedschaften, Anlagen, Veranstaltungen und Gemeinschaft.",
            "Discover Our Sports →": "Unsere Sportarten entdecken →",
            "Discover club activities": "Vereinsaktivitäten entdecken",
            "Discover sports, develop your talent, connect with people and become part of our sporting community.": "Entdecke Sportangebote, entwickle dein Talent, lerne Menschen kennen und werde Teil unserer Sportgemeinschaft.",
            "Drawing Workshop": "Zeichenworkshop",
            "Email Address": "E-Mail-Adresse",
            "Events": "Veranstaltungen",
            "Explore": "Entdecken",
            "Explore Our Sports": "Unsere Sportarten entdecken",
            "Explore Sports": "Sportarten entdecken",
            "Explore activities, discover opportunities and follow the latest club updates through our digital platform.": "Entdecke Aktivitäten und Möglichkeiten und verfolge die neuesten Vereinsnachrichten auf unserer digitalen Plattform.",
            "Explore activity times, instructor contacts and program details.": "Informiere dich über Trainingszeiten, Kontakte der Trainer und Programmdetails.",
            "Explore different activities": "Verschiedene Aktivitäten entdecken",
            "Explore sports programs": "Sportprogramme entdecken",
            "Facilities": "Anlagen",
            "Facilities & Bookings": "Anlagen und Buchungen",
            "Facility availability and booking announcements will be shared here.": "Hier erscheinen Informationen zur Verfügbarkeit der Anlagen und zu Buchungen.",
            "Facility Booking": "Anlagenbuchung",
            "Family": "Familie",
            "Find an activity that matches your passion.": "Finde eine Aktivität, die zu deiner Leidenschaft passt.",
            "Filter club news": "Vereinsnachrichten filtern",
            "Fitness": "Fitness",
            "Fitness in every movement": "Fitness in jeder Bewegung",
            "Fixture details to be announced": "Spieldetails folgen",
            "Focus and determination": "Konzentration und Entschlossenheit",
            "Follow upcoming fixtures and team results.": "Verfolge kommende Spiele und Ergebnisse der Teams.",
            "Football": "Fußball",
            "Football Academy & Other Sports": "Fußballakademie und andere Sportarten",
            "Football Field": "Fußballfeld",
            "Football academy inquiries:": "Anfragen zur Fußballakademie:",
            "Full Name": "Vollständiger Name",
            "GET IN TOUCH": "KONTAKT",
            "Have a question about membership, training or facilities? Send us a message.": "Fragen zu Mitgliedschaft, Training oder Anlagen? Schreib uns eine Nachricht.",
            "Home": "Startseite",
            "Hours:": "Öffnungszeiten:",
            "Individual": "Einzelmitgliedschaft",
            "Join Us": "Mitglied werden",
            "Join our sporting community": "Werde Teil unserer Sportgemeinschaft",
            "Karate": "Karate",
            "LATEST UPDATES": "AKTUELLES",
            "Let's Connect": "Lass uns in Kontakt treten",
            "Location:": "Standort:",
            "Martial Arts": "Kampfsport",
            "Matches": "Spiele",
            "Matches & Results": "Spiele und Ergebnisse",
            "Membership": "Mitgliedschaft",
            "Membership Interest Form": "Anfrage zur Mitgliedschaft",
            "Membership News": "Neuigkeiten zur Mitgliedschaft",
            "Membership Type": "Mitgliedschaftsart",
            "More Than a Club. A Community.": "Mehr als ein Verein. Eine Gemeinschaft.",
            "News": "Nachrichten",
            "No verified result published yet": "Noch kein bestätigtes Ergebnis veröffentlicht",
            "Notes & Contact": "Hinweise und Kontakt",
            "ON THE FIELD": "AUF DEM SPIELFELD",
            "Official membership notices, fees and registration updates will appear here.": "Hier erscheinen offizielle Mitteilungen zu Mitgliedschaft, Gebühren und Anmeldung.",
            "Official sports-program news and announcements will appear here.": "Hier erscheinen offizielle Nachrichten und Ankündigungen zu Sportprogrammen.",
            "Online payments (FawryPay, InstaPay, Vodafone Cash and Orange Cash) are not available yet. Secure checkout setup is required.": "Online-Zahlungen (FawryPay, InstaPay, Vodafone Cash und Orange Cash) sind noch nicht verfügbar. Eine sichere Zahlungsabwicklung muss eingerichtet werden.",
            "Opponent": "Gegner",
            "Other / Ask the Club": "Sonstiges / beim Verein nachfragen",
            "Phone": "Telefon",
            "Phone Number": "Telefonnummer",
            "Phone:": "Telefon:",
            "Preferred Date": "Wunschdatum",
            "Preferred Time": "Wunschuhrzeit",
            "RESERVE YOUR SPACE": "PLATZ RESERVIEREN",
            "Receive membership information": "Informationen zur Mitgliedschaft erhalten",
            "RESULT • SAMPLE": "ERGEBNIS • BEISPIEL",
            "Schedule": "Zeitplan",
            "Schedule changes and coach announcements will be posted here.": "Hier werden Änderungen des Trainingsplans und Mitteilungen der Trainer veröffentlicht.",
            "Select facility": "Anlage auswählen",
            "Select membership type": "Mitgliedschaftsart auswählen",
            "Send a booking request for your preferred facility.": "Sende eine Buchungsanfrage für deine gewünschte Anlage.",
            "Send Booking Request": "Buchungsanfrage senden",
            "Send Message": "Nachricht senden",
            "Services": "Angebote",
            "Speed, skill and precision": "Schnelligkeit, Können und Präzision",
            "SPORT • PASSION • COMMUNITY": "SPORT • LEIDENSCHAFT • GEMEINSCHAFT",
            "SPORTING CLUB": "SPORTVEREIN",
            "Sports": "Sport",
            "Sports Activities": "Sportaktivitäten",
            "Sports Membership": "Sportmitgliedschaft",
            "Sports for Everyone": "Sport für alle",
            "Strength and healthy living": "Kraft und gesundes Leben",
            "Submit Interest": "Anfrage senden",
            "Submit your interest in joining the club. Our team can follow up with membership information.": "Sende deine Anfrage zur Mitgliedschaft. Unser Team meldet sich mit weiteren Informationen.",
            "Supervised by": "Betreut von",
            "Swimming": "Schwimmen",
            "Teamwork and competition": "Teamarbeit und Wettbewerb",
            "Tennis": "Tennis",
            "Tennis Court": "Tennisplatz",
            "These are news categories, not live club reports. Add verified updates from an official club source.": "Dies sind Nachrichtenkategorien, keine aktuellen Vereinsmeldungen. Ergänze bestätigte Informationen aus einer offiziellen Vereinsquelle.",
            "These hours and contact details are for the newer City Club branch, not Banha Sporting Club.": "Diese Öffnungszeiten und Kontaktdaten gelten für die neuere City-Club-Filiale, nicht für den Sportclub Banha.",
            "Train & Improve": "Trainieren und verbessern",
            "Training": "Training",
            "Training Updates": "Trainingsneuigkeiten",
            "UPCOMING • SAMPLE": "BEVORSTEHEND • BEISPIEL",
            "Upcoming Events": "Kommende Veranstaltungen",
            "Varies by age group & activity": "Je nach Altersgruppe und Aktivität unterschiedlich",
            "WELCOME TO BANHA SPORTING CLUB": "WILLKOMMEN IM SPORTCLUB BANHA",
            "WHAT WE OFFER": "UNSER ANGEBOT",
            "Working Hours — City Club Branch": "Öffnungszeiten — City-Club-Filiale",
            "Your Sporting Journey Starts Here": "Deine sportliche Reise beginnt hier",
            "Any additional information...": "Weitere Informationen...",
            "Enter your full name": "Vollständigen Namen eingeben",
            "Your email": "Deine E-Mail-Adresse",
            "Your message": "Deine Nachricht",
            "Your name": "Dein Name",
            "+20": "+20",
            "example@email.com": "beispiel@email.com",
            "Saturday, Monday, Wednesday: 6:00 PM – 10:30 PM": "Samstag, Montag, Mittwoch: 18:00–22:30 Uhr",
            "Saturday, Monday, Wednesday: 7:00 PM – 9:00 PM": "Samstag, Montag, Mittwoch: 19:00–21:00 Uhr",
            "Saturday, Monday, Wednesday: 8:00 PM – 10:00 PM": "Samstag, Montag, Mittwoch: 20:00–22:00 Uhr",
            "Saturday–Tuesday & Thursday: 9:00 AM–11:30 PM; Wednesday: 9:00 AM–5:00 PM.": "Samstag bis Dienstag und Donnerstag: 9:00–23:30 Uhr; Mittwoch: 9:00–17:00 Uhr.",
            "Al Hezb Al Watani, Qism Banha, Banha 2, Al-Qalyubia Governorate 6470030": "Al Hezb Al Watani, Qism Banha, Banha 2, Al-Qalyubia Governorate 6470030",
            "Old Banha Stadium, Dr. Fouad Mohey El Din St.": "Altes Banha-Stadion, Dr.-Fouad-Mohey-El-Din-Straße"
        }
    };
    const unavailableMessages = {
        membership: {
            en: "Membership requests are not connected yet. Please contact the club at +20 13 3222619.",
            ar: "طلبات العضوية غير متصلة حالياً. يرجى التواصل مع النادي على الرقم +20 13 3222619.",
            es: "Las solicitudes de membresía aún no están conectadas. Contacta con el club en el +20 13 3222619.",
            ru: "Приём заявок на членство пока не подключён. Свяжитесь с клубом по номеру +20 13 3222619.",
            de: "Mitgliedsanfragen sind noch nicht verbunden. Kontaktiere den Verein unter +20 13 3222619."
        },
        booking: {
            en: "Booking requests are not connected yet. Please contact the club at +20 13 3222619.",
            ar: "طلبات الحجز غير متصلة حالياً. يرجى التواصل مع النادي على الرقم +20 13 3222619.",
            es: "Las solicitudes de reserva aún no están conectadas. Contacta con el club en el +20 13 3222619.",
            ru: "Бронирование пока не подключено. Свяжитесь с клубом по номеру +20 13 3222619.",
            de: "Buchungsanfragen sind noch nicht verbunden. Kontaktiere den Verein unter +20 13 3222619."
        },
        contact: {
            en: "Messages are not connected yet. Please contact the club at +20 13 3222619.",
            ar: "الرسائل غير متصلة حالياً. يرجى التواصل مع النادي على الرقم +20 13 3222619.",
            es: "El envío de mensajes aún no está conectado. Contacta con el club en el +20 13 3222619.",
            ru: "Отправка сообщений пока не подключена. Свяжитесь с клубом по номеру +20 13 3222619.",
            de: "Der Nachrichtenversand ist noch nicht verbunden. Kontaktiere den Verein unter +20 13 3222619."
        }
    };

    function getSavedLanguage() {
        try {
            const savedLanguage = window.localStorage.getItem(languageStorageKey);
            return supportedLanguages.includes(savedLanguage)
                ? savedLanguage
                : (root.lang === "ar" ? "ar" : "en");
        } catch (error) {
            console.error("Could not read the saved language preference.", error);
            return root.lang === "ar" ? "ar" : "en";
        }
    }

    function setLanguage(language) {
        root.lang = language;
        root.dir = language === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
            const englishText = element.getAttribute("data-en");
            const translatedText = language === "en"
                ? englishText
                : language === "ar"
                    ? element.getAttribute("data-ar")
                    : translations[language][englishText];
            if (translatedText !== null) {
                element.textContent = translatedText || englishText;
            }
        });

        document.querySelectorAll("[data-en-placeholder][data-ar-placeholder]").forEach((element) => {
            const englishPlaceholder = element.getAttribute("data-en-placeholder");
            element.placeholder = language === "en"
                ? englishPlaceholder
                : language === "ar"
                    ? element.getAttribute("data-ar-placeholder")
                    : translations[language][englishPlaceholder] || englishPlaceholder;
        });

        document.querySelectorAll("[data-en-aria-label][data-ar-aria-label]").forEach((element) => {
            const englishLabel = element.getAttribute("data-en-aria-label");
            const label = language === "en"
                ? englishLabel
                : language === "ar"
                    ? element.getAttribute("data-ar-aria-label")
                    : translations[language][englishLabel] || englishLabel;
            element.setAttribute("aria-label", label);
        });

        document.title = pageTitle[language];
        document.querySelector('meta[name="description"]').content = pageDescription[language];

        if (languageButton) {
            languageButton.value = language;
            languageButton.setAttribute("aria-label", languageNames[language]);
        }

        if (menuButton) {
            const isOpen = menuButton.getAttribute("aria-expanded") === "true";
            menuButton.setAttribute("aria-label", menuLabels[language][isOpen ? "close" : "open"]);
        }
    }

    let currentLanguage = getSavedLanguage();
    setLanguage(currentLanguage);

    if (languageButton) {
        languageButton.addEventListener("change", () => {
            const selectedLanguage = languageButton.value;
            if (!supportedLanguages.includes(selectedLanguage)) {
                return;
            }

            currentLanguage = selectedLanguage;
            setLanguage(currentLanguage);

            try {
                window.localStorage.setItem(languageStorageKey, currentLanguage);
            } catch (error) {
                console.error("Could not save the language preference.", error);
            }
        });
    }

    function closeMobileMenu() {
        if (!menuButton || !navLinks) {
            return;
        }

        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", menuLabels[currentLanguage].open);
    }

    if (menuButton && navLinks) {
        menuButton.setAttribute("aria-controls", "navLinks");
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("is-open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute("aria-label", menuLabels[currentLanguage][isOpen ? "close" : "open"]);
        });

        navLinks.addEventListener("click", (event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
                closeMobileMenu();
            }
        });

        document.addEventListener("click", (event) => {
            if (
                navLinks.classList.contains("is-open") &&
                event.target instanceof Element &&
                !event.target.closest(".navbar")
            ) {
                closeMobileMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
                closeMobileMenu();
                menuButton.focus();
            }
        });

        window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
            if (event.matches) {
                closeMobileMenu();
            }
        });
    }

    const newsFilters = document.getElementById("newsFilters");
    const newsCards = document.querySelectorAll(".news-card[data-news-category]");

    if (newsFilters && newsCards.length > 0) {
        newsFilters.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) {
                return;
            }

            const selectedButton = event.target.closest("[data-news-filter]");
            if (!selectedButton || !newsFilters.contains(selectedButton)) {
                return;
            }

            const selectedCategory = selectedButton.getAttribute("data-news-filter");

            newsFilters.querySelectorAll("[data-news-filter]").forEach((button) => {
                const isSelected = button === selectedButton;
                button.classList.toggle("is-active", isSelected);
                button.setAttribute("aria-pressed", String(isSelected));
            });

            newsCards.forEach((card) => {
                const matchesCategory =
                    selectedCategory === "all" ||
                    card.getAttribute("data-news-category") === selectedCategory;
                card.hidden = !matchesCategory;
            });
        });
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const animatedElements = document.querySelectorAll(
            ".section-heading, .about-image, .about-content, .info-item, .sport-card, .match-card, .news-card, .contact-intro, .form-card, .booking-form"
        );
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        animatedElements.forEach((element, index) => {
            element.classList.add("reveal-on-scroll");
            element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`);
            revealObserver.observe(element);
        });
    }

    const currentYear = document.getElementById("currentYear");
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    [
        { formId: "membershipForm", messageId: "membershipMessage", messageType: "membership" },
        { formId: "bookingForm", messageId: "bookingMessage", messageType: "booking" },
        { formId: "contactForm", messageId: "contactMessage", messageType: "contact" }
    ].forEach(({ formId, messageId, messageType }) => {
        const form = document.getElementById(formId);
        const message = document.getElementById(messageId);

        if (!form || !message) {
            return;
        }

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            message.textContent = unavailableMessages[messageType][currentLanguage];
        });
    });
})();