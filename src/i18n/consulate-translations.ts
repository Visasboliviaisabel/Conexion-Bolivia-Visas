import type { Locale } from "./config";

/**
 * Copy for the "Bolivian Consulate in Cusco" page.
 *
 * Consulate address, phone and hours come from Bolivia's Ministry of Foreign
 * Affairs (consulados.cancilleria.gob.bo/cusco/contactos/). Everything about
 * Isabel's service (requirements, steps, timing, her office hours) is reused
 * from her existing site copy so the two never disagree.
 */
export type ConsulateContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  subtitle: string;
  intro: string;
  consulateCardTitle: string;
  addressLabel: string;
  phoneLabel: string;
  consulateHours: string;
  hoursTip: string;
  sourceNote: string;
  officeCardTitle: string;
  officeText: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  /** Short label used for the footer link. */
  linkLabel: string;
  /** Call-out shown on the guide page, linking here. */
  guideCallout: string;
};

const es: ConsulateContent = {
  meta: {
    title: "Consulado de Bolivia en Cusco: dirección, horario y visa | Conexión Bolivia",
    description:
      "Consulado de Bolivia en Cusco: dirección (Av. Oswaldo Baca 101), horario de atención y requisitos para tu visa. Nuestra oficina está justo enfrente.",
  },
  eyebrow: "Consulado de Bolivia en Cusco",
  title: "Consulado de Bolivia en Cusco: dirección, horario y qué llevar",
  subtitle:
    "Nuestra oficina está justo enfrente del consulado. Te ayudamos a tramitar tu visa rápido y sin errores.",
  intro:
    "En el Consulado de Bolivia en Cusco tramitan su visa de turismo los viajeros que van al Lago Titicaca, La Paz y el Salar de Uyuni. Aquí tienes su dirección, su horario y los documentos que necesitas, y cómo nuestra oficina, justo al frente, te ayuda a obtener tu visa el mismo día.",
  consulateCardTitle: "Consulado de Bolivia en Cusco",
  addressLabel: "Dirección",
  phoneLabel: "Teléfono",
  consulateHours: "Lunes a viernes: 8:00 AM – 4:00 PM",
  hoursTip: "Te recomendamos llegar en la mañana para terminar tu trámite el mismo día.",
  sourceNote:
    "Dirección y horario según la Cancillería de Bolivia. El horario puede cambiar: escríbenos por WhatsApp para confirmarlo antes de ir.",
  officeCardTitle: "Nuestra oficina: Conexión Bolivia",
  officeText: "Justo enfrente del consulado, en la misma calle.",
  faqTitle: "Preguntas frecuentes sobre el Consulado de Bolivia en Cusco",
  faqs: [
    {
      q: "¿Dónde queda el Consulado de Bolivia en Cusco?",
      a: "En la Av. Oswaldo Baca #101, esquina con Clorinda Matto de Turner, Barrio Magisterio. Nuestra oficina, Conexión Bolivia, está justo enfrente, en Clorinda Matto de Turner 308.",
    },
    {
      q: "¿Cuál es el horario del consulado?",
      a: "De lunes a viernes, de 8:00 AM a 4:00 PM, según la Cancillería de Bolivia. Ven en la mañana para terminar el mismo día. Nuestra oficina atiende de lunes a viernes hasta las 7:00 PM, y los fines de semana solo emergencias con cita previa por WhatsApp.",
    },
    {
      q: "¿Puedo obtener la visa el mismo día?",
      a: "Sí. Si vienes con todos tus documentos, el trámite tarda aproximadamente 30 minutos. Si envías tus documentos antes por WhatsApp o correo, recoger tu visa toma unos 10 minutos.",
    },
    {
      q: "¿Puedo sacar la visa en la frontera de Desaguadero o Copacabana?",
      a: "Bolivia exige que los viajeros de países del Grupo 2 y del Grupo 3 tengan su visa antes de ingresar. La visa a la llegada ya no es una opción confiable, así que tramítala en Cusco antes de viajar y evita demoras, multas o problemas en la frontera. Si tu país es del Grupo 3, la visa también necesita autorización previa de Migración: escríbenos con anticipación.",
    },
    {
      q: "¿Necesito visa para Bolivia?",
      a: "Depende de tu nacionalidad. Usa el verificador de visa en nuestra página de inicio o escríbenos por WhatsApp y te confirmamos en minutos.",
    },
  ],
  linkLabel: "Consulado de Bolivia en Cusco",
  guideCallout: "¿Buscas el Consulado de Bolivia en Cusco? Dirección, horario y qué llevar",
};

const en: ConsulateContent = {
  meta: {
    title: "Bolivian Consulate in Cusco: Address, Hours & Visa | Conexión Bolivia",
    description:
      "Bolivian Consulate in Cusco: address (Av. Oswaldo Baca 101), opening hours and what to bring for your Bolivia visa. Our office is right across the street.",
  },
  eyebrow: "Bolivian Consulate in Cusco",
  title: "Bolivian Consulate in Cusco: Address, Hours and What to Bring",
  subtitle:
    "Our office is right across the street from the consulate. We help you get your visa quickly and without mistakes.",
  intro:
    "The Bolivian Consulate in Cusco is where travelers heading to Lake Titicaca, La Paz and the Uyuni Salt Flats apply for their Bolivia tourist visa. Here you'll find its address, its opening hours and the documents you need, plus how our office, right across the street, helps you get your visa the same day.",
  consulateCardTitle: "Bolivian Consulate in Cusco",
  addressLabel: "Address",
  phoneLabel: "Phone",
  consulateHours: "Monday–Friday: 8:00 AM – 4:00 PM",
  hoursTip: "We recommend arriving in the morning so you can finish the same day.",
  sourceNote:
    "Address and hours from Bolivia's Ministry of Foreign Affairs. Hours can change, so message us on WhatsApp to confirm before you go.",
  officeCardTitle: "Our office: Conexión Bolivia",
  officeText: "Right across the street from the consulate.",
  faqTitle: "Frequently asked questions about the Bolivian Consulate in Cusco",
  faqs: [
    {
      q: "Where is the Bolivian Consulate in Cusco?",
      a: "At Av. Oswaldo Baca #101, on the corner of Clorinda Matto de Turner, in Barrio Magisterio. Our office, Conexión Bolivia, is right across the street at Clorinda Matto de Turner 308.",
    },
    {
      q: "What are the consulate's opening hours?",
      a: "Monday to Friday, 8:00 AM to 4:00 PM, according to Bolivia's Ministry of Foreign Affairs. Come in the morning so you can finish the same day. Our office is open Monday to Friday until 7:00 PM, and on weekends for emergencies only, by WhatsApp appointment.",
    },
    {
      q: "Can I get my Bolivia visa the same day?",
      a: "Yes. If you come with all your documents, processing takes about 30 minutes. If you send your documents in advance via WhatsApp or email, picking up your visa takes around 10 minutes.",
    },
    {
      q: "Can I get the visa at the Desaguadero or Copacabana border?",
      a: "Bolivia requires travelers from Group 2 and Group 3 countries to have their visa before entering. Visa on arrival is no longer a reliable option, so get your visa in Cusco before you travel and avoid delays, fines or problems at the border. If your country is in Group 3, the visa also needs prior approval from Bolivian immigration, so message us early.",
    },
    {
      q: "Do I need a visa for Bolivia?",
      a: "It depends on your nationality. Use the visa checker on our homepage or message us on WhatsApp and we'll confirm within minutes.",
    },
  ],
  linkLabel: "Bolivian Consulate in Cusco",
  guideCallout: "Looking for the Bolivian Consulate in Cusco? Address, hours and what to bring",
};

const zh: ConsulateContent = {
  meta: {
    title: "库斯科玻利维亚领事馆：地址、办公时间与签证 | Conexión Bolivia",
    description:
      "库斯科玻利维亚领事馆地址（Av. Oswaldo Baca 101）、办公时间及签证所需材料。我们的办公室就在领事馆正对面。",
  },
  eyebrow: "库斯科玻利维亚领事馆",
  title: "库斯科玻利维亚领事馆：地址、办公时间和所需材料",
  subtitle: "我们的办公室就在领事馆正对面，帮助您快速、无误地办好签证。",
  intro:
    "前往的的喀喀湖、拉巴斯和乌尤尼盐沼的旅行者，都在库斯科玻利维亚领事馆申请旅游签证。这里有领事馆的地址、办公时间和所需材料，以及我们位于正对面的办公室如何帮助您当天拿到签证。",
  consulateCardTitle: "库斯科玻利维亚领事馆",
  addressLabel: "地址",
  phoneLabel: "电话",
  consulateHours: "周一至周五：上午8:00 – 下午4:00",
  hoursTip: "建议上午前往，以便当天完成办理。",
  sourceNote: "地址和办公时间来自玻利维亚外交部。时间可能变动，出发前请通过微信联系我们确认。",
  officeCardTitle: "我们的办公室：Conexión Bolivia",
  officeText: "就在领事馆正对面，同一条街上。",
  faqTitle: "库斯科玻利维亚领事馆常见问题",
  faqs: [
    {
      q: "库斯科玻利维亚领事馆在哪里？",
      a: "位于Av. Oswaldo Baca #101，Clorinda Matto de Turner街转角，Magisterio社区。我们的Conexión Bolivia办公室就在正对面：Clorinda Matto de Turner 308。",
    },
    {
      q: "领事馆的办公时间是什么？",
      a: "根据玻利维亚外交部，周一至周五上午8:00至下午4:00。建议上午前往，以便当天办完。我们的办公室周一至周五营业至晚上7:00，周末仅处理紧急情况，需提前预约。",
    },
    {
      q: "可以当天拿到签证吗？",
      a: "可以。如果您携带所有文件前来，大约需要30分钟。如果提前通过微信或邮件发送文件，领取签证约需10分钟。",
    },
    {
      q: "可以在Desaguadero或Copacabana边境办理签证吗？",
      a: "玻利维亚要求第2组和第3组国家的旅行者在入境前持有签证。落地签已不再是可靠的选择，请在出发前在库斯科办好签证，避免在边境延误、罚款或遇到麻烦。第3组国家的签证还需要玻利维亚移民局事先批准，请尽早联系我们。",
    },
    {
      q: "去玻利维亚需要签证吗？",
      a: "取决于您的国籍。请使用首页的签证查询工具，或通过微信联系我们，几分钟内即可确认。",
    },
  ],
  linkLabel: "库斯科玻利维亚领事馆",
  guideCallout: "在找库斯科玻利维亚领事馆？地址、办公时间和所需材料",
};

const zhTw: ConsulateContent = {
  meta: {
    title: "庫斯科玻利維亞領事館：地址、辦公時間與簽證 | Conexión Bolivia",
    description:
      "庫斯科玻利維亞領事館地址（Av. Oswaldo Baca 101）、辦公時間及簽證所需資料。我們的辦公室就在領事館正對面。",
  },
  eyebrow: "庫斯科玻利維亞領事館",
  title: "庫斯科玻利維亞領事館：地址、辦公時間和所需資料",
  subtitle: "我們的辦公室就在領事館正對面，協助您快速、無誤地辦好簽證。",
  intro:
    "前往的的喀喀湖、拉巴斯和烏尤尼鹽沼的旅客，都在庫斯科玻利維亞領事館申請觀光簽證。這裡有領事館的地址、辦公時間和所需資料，以及我們位於正對面的辦公室如何協助您當天拿到簽證。",
  consulateCardTitle: "庫斯科玻利維亞領事館",
  addressLabel: "地址",
  phoneLabel: "電話",
  consulateHours: "週一至週五：上午8:00 – 下午4:00",
  hoursTip: "建議上午前往，以便當天完成辦理。",
  sourceNote: "地址和辦公時間來自玻利維亞外交部。時間可能變動，出發前請透過微信聯絡我們確認。",
  officeCardTitle: "我們的辦公室：Conexión Bolivia",
  officeText: "就在領事館正對面，同一條街上。",
  faqTitle: "庫斯科玻利維亞領事館常見問題",
  faqs: [
    {
      q: "庫斯科玻利維亞領事館在哪裡？",
      a: "位於Av. Oswaldo Baca #101，Clorinda Matto de Turner街轉角，Magisterio社區。我們的Conexión Bolivia辦公室就在正對面：Clorinda Matto de Turner 308。",
    },
    {
      q: "領事館的辦公時間是什麼？",
      a: "根據玻利維亞外交部，週一至週五上午8:00至下午4:00。建議上午前往，以便當天辦完。我們的辦公室週一至週五營業至晚上7:00，週末僅處理緊急情況，需提前預約。",
    },
    {
      q: "可以當天拿到簽證嗎？",
      a: "可以。如果您攜帶所有文件前來，大約需要30分鐘。如果提前透過微信或電子郵件傳送文件，領取簽證約需10分鐘。",
    },
    {
      q: "可以在Desaguadero或Copacabana邊境辦理簽證嗎？",
      a: "玻利維亞要求第2組和第3組國家的旅客在入境前持有簽證。落地簽已不再是可靠的選擇，請在出發前在庫斯科辦好簽證，避免在邊境延誤、罰款或遇到麻煩。第3組國家的簽證還需要玻利維亞移民局事先核准，請盡早聯絡我們。",
    },
    {
      q: "去玻利維亞需要簽證嗎？",
      a: "取決於您的國籍。請使用首頁的簽證查詢工具，或透過微信聯絡我們，幾分鐘內即可確認。",
    },
  ],
  linkLabel: "庫斯科玻利維亞領事館",
  guideCallout: "在找庫斯科玻利維亞領事館？地址、辦公時間和所需資料",
};

const ar: ConsulateContent = {
  meta: {
    title: "قنصلية بوليفيا في كوسكو: العنوان وساعات العمل والتأشيرة | Conexión Bolivia",
    description:
      "قنصلية بوليفيا في كوسكو: العنوان (Av. Oswaldo Baca 101) وساعات العمل والمستندات المطلوبة لتأشيرتك. مكتبنا يقع مباشرة في الجهة المقابلة.",
  },
  eyebrow: "قنصلية بوليفيا في كوسكو",
  title: "قنصلية بوليفيا في كوسكو: العنوان وساعات العمل وما يجب إحضاره",
  subtitle: "مكتبنا يقع مباشرة مقابل القنصلية. نساعدك في الحصول على تأشيرتك بسرعة ودون أخطاء.",
  intro:
    "في قنصلية بوليفيا في كوسكو يتقدم المسافرون المتجهون إلى بحيرة تيتيكاكا ولاباز وسالار دي أويوني بطلب تأشيرة السياحة. ستجد هنا عنوانها وساعات عملها والمستندات التي تحتاجها، وكيف يساعدك مكتبنا المقابل لها في الحصول على تأشيرتك في اليوم نفسه.",
  consulateCardTitle: "قنصلية بوليفيا في كوسكو",
  addressLabel: "العنوان",
  phoneLabel: "الهاتف",
  consulateHours: "الاثنين–الجمعة: 8:00 ص – 4:00 م",
  hoursTip: "ننصحك بالحضور صباحًا لتتمكن من إنهاء المعاملة في اليوم نفسه.",
  sourceNote:
    "العنوان وساعات العمل وفق وزارة الخارجية البوليفية. قد تتغير المواعيد، لذا راسلنا عبر واتساب للتأكد قبل الذهاب.",
  officeCardTitle: "مكتبنا: Conexión Bolivia",
  officeText: "مباشرة مقابل القنصلية، في الشارع نفسه.",
  faqTitle: "أسئلة شائعة حول قنصلية بوليفيا في كوسكو",
  faqs: [
    {
      q: "أين تقع قنصلية بوليفيا في كوسكو؟",
      a: "في Av. Oswaldo Baca #101، عند زاوية شارع Clorinda Matto de Turner، في حي Magisterio. مكتبنا Conexión Bolivia يقع مباشرة في الجهة المقابلة: Clorinda Matto de Turner 308.",
    },
    {
      q: "ما هي ساعات عمل القنصلية؟",
      a: "من الاثنين إلى الجمعة، من 8:00 صباحًا حتى 4:00 مساءً، وفق وزارة الخارجية البوليفية. احضر صباحًا لتنهي المعاملة في اليوم نفسه. مكتبنا يعمل من الاثنين إلى الجمعة حتى 7:00 مساءً، وفي عطلة نهاية الأسبوع للحالات الطارئة فقط بموعد مسبق عبر واتساب.",
    },
    {
      q: "هل يمكنني الحصول على التأشيرة في اليوم نفسه؟",
      a: "نعم. إذا حضرت ومعك جميع مستنداتك، تستغرق المعاملة نحو 30 دقيقة. وإذا أرسلت مستنداتك مسبقًا عبر واتساب أو البريد الإلكتروني، يستغرق استلام التأشيرة نحو 10 دقائق.",
    },
    {
      q: "هل يمكنني الحصول على التأشيرة عند حدود ديساغواديرو أو كوباكابانا؟",
      a: "تشترط بوليفيا أن يحصل المسافرون من دول المجموعة 2 والمجموعة 3 على التأشيرة قبل الدخول. لم تعد التأشيرة عند الوصول خيارًا موثوقًا، لذا احصل عليها في كوسكو قبل السفر لتتجنب التأخير أو الغرامات أو المشكلات على الحدود. وإذا كانت دولتك ضمن المجموعة 3، فتحتاج التأشيرة أيضًا إلى موافقة مسبقة من دائرة الهجرة البوليفية، لذا راسلنا مبكرًا.",
    },
    {
      q: "هل أحتاج إلى تأشيرة لدخول بوليفيا؟",
      a: "يعتمد ذلك على جنسيتك. استخدم أداة التحقق من التأشيرة في صفحتنا الرئيسية أو راسلنا عبر واتساب وسنؤكد لك خلال دقائق.",
    },
  ],
  linkLabel: "قنصلية بوليفيا في كوسكو",
  guideCallout: "تبحث عن قنصلية بوليفيا في كوسكو؟ العنوان وساعات العمل وما يجب إحضاره",
};

const he: ConsulateContent = {
  meta: {
    title: "הקונסוליה של בוליביה בקוסקו: כתובת, שעות וויזה | Conexión Bolivia",
    description:
      "הקונסוליה של בוליביה בקוסקו: כתובת (Av. Oswaldo Baca 101), שעות פעילות ומה להביא לוויזה. המשרד שלנו נמצא ממש מעבר לרחוב.",
  },
  eyebrow: "הקונסוליה של בוליביה בקוסקו",
  title: "הקונסוליה של בוליביה בקוסקו: כתובת, שעות ומה להביא",
  subtitle: "המשרד שלנו נמצא ממש מול הקונסוליה. נעזור לך להשיג ויזה מהר ובלי טעויות.",
  intro:
    "בקונסוליה של בוליביה בקוסקו מגישים בקשה לוויזת תייר מטיילים בדרכם לאגם טיטיקקה, לה פאס ו-Salar de Uyuni. כאן תמצאו את הכתובת, שעות הפעילות והמסמכים הדרושים, וכיצד המשרד שלנו, ממש מעבר לרחוב, עוזר לכם לקבל את הוויזה באותו יום.",
  consulateCardTitle: "הקונסוליה של בוליביה בקוסקו",
  addressLabel: "כתובת",
  phoneLabel: "טלפון",
  consulateHours: "שני–שישי: 08:00 – 16:00",
  hoursTip: "מומלץ להגיע בבוקר כדי לסיים את התהליך באותו יום.",
  sourceNote:
    "הכתובת והשעות לפי משרד החוץ של בוליביה. השעות עשויות להשתנות, לכן כתבו לנו בוואטסאפ כדי לוודא לפני שאתם מגיעים.",
  officeCardTitle: "המשרד שלנו: Conexión Bolivia",
  officeText: "ממש מול הקונסוליה, באותו רחוב.",
  faqTitle: "שאלות נפוצות על הקונסוליה של בוליביה בקוסקו",
  faqs: [
    {
      q: "איפה נמצאת הקונסוליה של בוליביה בקוסקו?",
      a: "ב-Av. Oswaldo Baca #101, בפינת רחוב Clorinda Matto de Turner, בשכונת Magisterio. המשרד שלנו, Conexión Bolivia, נמצא ממש מעבר לרחוב: Clorinda Matto de Turner 308.",
    },
    {
      q: "מהן שעות הפעילות של הקונסוליה?",
      a: "שני עד שישי, 08:00 עד 16:00, לפי משרד החוץ של בוליביה. הגיעו בבוקר כדי לסיים באותו יום. המשרד שלנו פתוח בימים שני עד שישי עד 19:00, ובסופי שבוע למקרים דחופים בלבד, בתיאום מראש בוואטסאפ.",
    },
    {
      q: "אפשר לקבל את הוויזה באותו יום?",
      a: "כן. אם תגיעו עם כל המסמכים, התהליך לוקח כ-30 דקות. אם תשלחו את המסמכים מראש בוואטסאפ או במייל, איסוף הוויזה לוקח כ-10 דקות.",
    },
    {
      q: "אפשר לקבל ויזה במעבר הגבול בדסאגוואדרו או בקופקבנה?",
      a: "בוליביה דורשת ממטיילים ממדינות קבוצה 2 וקבוצה 3 להחזיק ויזה לפני הכניסה. ויזה בהגעה כבר אינה אפשרות אמינה, לכן הוציאו את הוויזה בקוסקו לפני הנסיעה ותימנעו מעיכובים, קנסות או בעיות בגבול. אם המדינה שלכם בקבוצה 3, הוויזה דורשת גם אישור מוקדם מרשות ההגירה של בוליביה, לכן פנו אלינו מוקדם.",
    },
    {
      q: "האם אני צריך ויזה לבוליביה?",
      a: "זה תלוי באזרחות שלכם. השתמשו בבודק הוויזה בעמוד הבית או כתבו לנו בוואטסאפ ונאשר תוך דקות.",
    },
  ],
  linkLabel: "הקונסוליה של בוליביה בקוסקו",
  guideCallout: "מחפשים את הקונסוליה של בוליביה בקוסקו? כתובת, שעות ומה להביא",
};

const pt: ConsulateContent = {
  meta: {
    title: "Consulado da Bolívia em Cusco: endereço, horário e visto | Conexión Bolivia",
    description:
      "Consulado da Bolívia em Cusco: endereço (Av. Oswaldo Baca 101), horário de atendimento e documentos para o seu visto. Nosso escritório fica bem em frente.",
  },
  eyebrow: "Consulado da Bolívia em Cusco",
  title: "Consulado da Bolívia em Cusco: endereço, horário e o que levar",
  subtitle:
    "Nosso escritório fica bem em frente ao consulado. Ajudamos você a tirar o visto rápido e sem erros.",
  intro:
    "É no Consulado da Bolívia em Cusco que os viajantes a caminho do Lago Titicaca, de La Paz e do Salar de Uyuni pedem o visto de turismo. Aqui você encontra o endereço, o horário e os documentos necessários, e como nosso escritório, bem em frente, ajuda você a obter o visto no mesmo dia.",
  consulateCardTitle: "Consulado da Bolívia em Cusco",
  addressLabel: "Endereço",
  phoneLabel: "Telefone",
  consulateHours: "Segunda a sexta: 8:00 – 16:00",
  hoursTip: "Recomendamos chegar de manhã para concluir o processo no mesmo dia.",
  sourceNote:
    "Endereço e horário segundo o Ministério das Relações Exteriores da Bolívia. O horário pode mudar: fale conosco pelo WhatsApp para confirmar antes de ir.",
  officeCardTitle: "Nosso escritório: Conexión Bolivia",
  officeText: "Bem em frente ao consulado, na mesma rua.",
  faqTitle: "Perguntas frequentes sobre o Consulado da Bolívia em Cusco",
  faqs: [
    {
      q: "Onde fica o Consulado da Bolívia em Cusco?",
      a: "Na Av. Oswaldo Baca #101, esquina com a Clorinda Matto de Turner, no Barrio Magisterio. Nosso escritório, Conexión Bolivia, fica bem em frente, na Clorinda Matto de Turner 308.",
    },
    {
      q: "Qual é o horário do consulado?",
      a: "De segunda a sexta, das 8:00 às 16:00, segundo o Ministério das Relações Exteriores da Bolívia. Venha de manhã para terminar no mesmo dia. Nosso escritório atende de segunda a sexta até as 19:00 e, nos fins de semana, apenas emergências com agendamento pelo WhatsApp.",
    },
    {
      q: "Posso tirar o visto no mesmo dia?",
      a: "Sim. Se você vier com todos os documentos, o processo leva cerca de 30 minutos. Se enviar os documentos antes pelo WhatsApp ou e-mail, retirar o visto leva cerca de 10 minutos.",
    },
    {
      q: "Posso tirar o visto na fronteira de Desaguadero ou Copacabana?",
      a: "A Bolívia exige que viajantes de países do Grupo 2 e do Grupo 3 tenham o visto antes de entrar. O visto na chegada já não é uma opção confiável, então tire o seu em Cusco antes de viajar e evite atrasos, multas ou problemas na fronteira. Se o seu país é do Grupo 3, o visto também precisa de autorização prévia da imigração boliviana: fale conosco com antecedência.",
    },
    {
      q: "Preciso de visto para a Bolívia?",
      a: "Depende da sua nacionalidade. Use o verificador de visto na nossa página inicial ou fale conosco pelo WhatsApp e confirmamos em minutos.",
    },
  ],
  linkLabel: "Consulado da Bolívia em Cusco",
  guideCallout: "Procurando o Consulado da Bolívia em Cusco? Endereço, horário e o que levar",
};

const ru: ConsulateContent = {
  meta: {
    title: "Консульство Боливии в Куско: адрес, часы работы и виза | Conexión Bolivia",
    description:
      "Консульство Боливии в Куско: адрес (Av. Oswaldo Baca 101), часы работы и документы для визы. Наш офис находится прямо напротив.",
  },
  eyebrow: "Консульство Боливии в Куско",
  title: "Консульство Боливии в Куско: адрес, часы работы и что взять с собой",
  subtitle: "Наш офис находится прямо напротив консульства. Поможем оформить визу быстро и без ошибок.",
  intro:
    "В консульстве Боливии в Куско туристическую визу оформляют путешественники, которые едут к озеру Титикака, в Ла-Пас и на солончак Уюни. Здесь вы найдёте адрес, часы работы и список документов, а также узнаете, как наш офис напротив поможет получить визу в тот же день.",
  consulateCardTitle: "Консульство Боливии в Куско",
  addressLabel: "Адрес",
  phoneLabel: "Телефон",
  consulateHours: "Пн–Пт: 8:00 – 16:00",
  hoursTip: "Советуем приходить утром, чтобы завершить оформление в тот же день.",
  sourceNote:
    "Адрес и часы работы указаны по данным МИД Боливии. Время может меняться, поэтому напишите нам в WhatsApp, чтобы уточнить перед визитом.",
  officeCardTitle: "Наш офис: Conexión Bolivia",
  officeText: "Прямо напротив консульства, на той же улице.",
  faqTitle: "Частые вопросы о консульстве Боливии в Куско",
  faqs: [
    {
      q: "Где находится консульство Боливии в Куско?",
      a: "По адресу Av. Oswaldo Baca #101, на углу с улицей Clorinda Matto de Turner, район Magisterio. Наш офис Conexión Bolivia находится прямо напротив: Clorinda Matto de Turner 308.",
    },
    {
      q: "Какие часы работы у консульства?",
      a: "С понедельника по пятницу, с 8:00 до 16:00, по данным МИД Боливии. Приходите утром, чтобы закончить в тот же день. Наш офис работает с понедельника по пятницу до 19:00, а в выходные — только в экстренных случаях по предварительной записи в WhatsApp.",
    },
    {
      q: "Можно ли получить визу в тот же день?",
      a: "Да. Если вы придёте со всеми документами, оформление займёт около 30 минут. Если отправите документы заранее через WhatsApp или по почте, получение визы займёт около 10 минут.",
    },
    {
      q: "Можно ли получить визу на границе в Десагуадеро или Копакабане?",
      a: "Боливия требует, чтобы путешественники из стран группы 2 и группы 3 получали визу до въезда. Виза по прибытии больше не является надёжным вариантом, поэтому оформите её в Куско до поездки и избегайте задержек, штрафов или проблем на границе. Если ваша страна в группе 3, визе также нужно предварительное одобрение миграционной службы Боливии, поэтому напишите нам заранее.",
    },
    {
      q: "Нужна ли мне виза в Боливию?",
      a: "Это зависит от вашего гражданства. Воспользуйтесь проверкой визы на главной странице или напишите нам в WhatsApp — ответим за несколько минут.",
    },
  ],
  linkLabel: "Консульство Боливии в Куско",
  guideCallout: "Ищете консульство Боливии в Куско? Адрес, часы работы и что взять с собой",
};

const id: ConsulateContent = {
  meta: {
    title: "Konsulat Bolivia di Cusco: Alamat, Jam Buka & Visa | Conexión Bolivia",
    description:
      "Konsulat Bolivia di Cusco: alamat (Av. Oswaldo Baca 101), jam buka, dan dokumen untuk visa Anda. Kantor kami tepat di seberang jalan.",
  },
  eyebrow: "Konsulat Bolivia di Cusco",
  title: "Konsulat Bolivia di Cusco: Alamat, Jam Buka, dan Dokumen yang Perlu Dibawa",
  subtitle:
    "Kantor kami tepat di seberang konsulat. Kami membantu Anda mengurus visa dengan cepat dan tanpa kesalahan.",
  intro:
    "Di Konsulat Bolivia di Cusco, para pelancong yang menuju Danau Titicaca, La Paz, dan Salar de Uyuni mengajukan visa turis mereka. Di sini Anda menemukan alamat, jam buka, dan dokumen yang diperlukan, serta bagaimana kantor kami di seberang jalan membantu Anda mendapatkan visa di hari yang sama.",
  consulateCardTitle: "Konsulat Bolivia di Cusco",
  addressLabel: "Alamat",
  phoneLabel: "Telepon",
  consulateHours: "Senin–Jumat: 08.00 – 16.00",
  hoursTip: "Kami sarankan datang pagi hari agar proses selesai di hari yang sama.",
  sourceNote:
    "Alamat dan jam buka menurut Kementerian Luar Negeri Bolivia. Jam bisa berubah, jadi hubungi kami lewat WhatsApp untuk memastikan sebelum datang.",
  officeCardTitle: "Kantor kami: Conexión Bolivia",
  officeText: "Tepat di seberang konsulat, di jalan yang sama.",
  faqTitle: "Pertanyaan umum tentang Konsulat Bolivia di Cusco",
  faqs: [
    {
      q: "Di mana Konsulat Bolivia di Cusco?",
      a: "Di Av. Oswaldo Baca #101, di sudut Jalan Clorinda Matto de Turner, Barrio Magisterio. Kantor kami, Conexión Bolivia, tepat di seberang jalan: Clorinda Matto de Turner 308.",
    },
    {
      q: "Jam berapa konsulat buka?",
      a: "Senin sampai Jumat, pukul 08.00 sampai 16.00, menurut Kementerian Luar Negeri Bolivia. Datanglah pagi agar selesai di hari yang sama. Kantor kami buka Senin sampai Jumat hingga pukul 19.00, dan pada akhir pekan hanya untuk keadaan darurat dengan janji lewat WhatsApp.",
    },
    {
      q: "Bisakah saya mendapatkan visa di hari yang sama?",
      a: "Ya. Jika Anda datang dengan semua dokumen, prosesnya sekitar 30 menit. Jika Anda mengirim dokumen lebih dulu lewat WhatsApp atau email, pengambilan visa sekitar 10 menit.",
    },
    {
      q: "Bisakah saya mengurus visa di perbatasan Desaguadero atau Copacabana?",
      a: "Bolivia mewajibkan pelancong dari negara Grup 2 dan Grup 3 memiliki visa sebelum masuk. Visa on arrival bukan lagi pilihan yang bisa diandalkan, jadi urus visa Anda di Cusco sebelum berangkat dan hindari penundaan, denda, atau masalah di perbatasan. Jika negara Anda termasuk Grup 3 (seperti Indonesia), visa juga memerlukan persetujuan awal dari imigrasi Bolivia, jadi hubungi kami lebih awal.",
    },
    {
      q: "Apakah saya perlu visa ke Bolivia?",
      a: "Tergantung kewarganegaraan Anda. Gunakan pemeriksa visa di halaman utama kami atau hubungi kami lewat WhatsApp dan kami akan konfirmasi dalam hitungan menit.",
    },
  ],
  linkLabel: "Konsulat Bolivia di Cusco",
  guideCallout: "Mencari Konsulat Bolivia di Cusco? Alamat, jam buka, dan dokumen yang perlu dibawa",
};

const uk: ConsulateContent = {
  meta: {
    title: "Консульство Болівії в Куско: адреса, години роботи та віза | Conexión Bolivia",
    description:
      "Консульство Болівії в Куско: адреса (Av. Oswaldo Baca 101), години роботи та документи для візи. Наш офіс розташований прямо навпроти.",
  },
  eyebrow: "Консульство Болівії в Куско",
  title: "Консульство Болівії в Куско: адреса, години роботи та що взяти з собою",
  subtitle: "Наш офіс розташований прямо навпроти консульства. Допоможемо оформити візу швидко та без помилок.",
  intro:
    "У консульстві Болівії в Куско туристичну візу оформлюють мандрівники, які їдуть до озера Тітікака, Ла-Пасу та солончака Уюні. Тут ви знайдете адресу, години роботи та перелік документів, а також дізнаєтеся, як наш офіс навпроти допоможе отримати візу того ж дня.",
  consulateCardTitle: "Консульство Болівії в Куско",
  addressLabel: "Адреса",
  phoneLabel: "Телефон",
  consulateHours: "Пн–Пт: 8:00 – 16:00",
  hoursTip: "Радимо приходити зранку, щоб завершити оформлення того ж дня.",
  sourceNote:
    "Адреса та години роботи за даними МЗС Болівії. Час може змінюватися, тому напишіть нам у WhatsApp, щоб уточнити перед візитом.",
  officeCardTitle: "Наш офіс: Conexión Bolivia",
  officeText: "Прямо навпроти консульства, на тій самій вулиці.",
  faqTitle: "Поширені запитання про консульство Болівії в Куско",
  faqs: [
    {
      q: "Де розташоване консульство Болівії в Куско?",
      a: "За адресою Av. Oswaldo Baca #101, на розі з вулицею Clorinda Matto de Turner, район Magisterio. Наш офіс Conexión Bolivia розташований прямо навпроти: Clorinda Matto de Turner 308.",
    },
    {
      q: "Які години роботи консульства?",
      a: "З понеділка по п’ятницю, з 8:00 до 16:00, за даними МЗС Болівії. Приходьте зранку, щоб завершити того ж дня. Наш офіс працює з понеділка по п’ятницю до 19:00, а у вихідні — лише в екстрених випадках за попереднім записом у WhatsApp.",
    },
    {
      q: "Чи можна отримати візу того ж дня?",
      a: "Так. Якщо ви прийдете з усіма документами, оформлення триває близько 30 хвилин. Якщо надішлете документи заздалегідь через WhatsApp або електронною поштою, отримання візи займе близько 10 хвилин.",
    },
    {
      q: "Чи можна отримати візу на кордоні в Десагуадеро або Копакабані?",
      a: "Болівія вимагає, щоб мандрівники з країн групи 2 і групи 3 мали візу до в’їзду. Віза після прибуття більше не є надійним варіантом, тож оформіть її в Куско до поїздки й уникайте затримок, штрафів чи проблем на кордоні. Якщо ваша країна в групі 3, візі також потрібне попереднє схвалення міграційної служби Болівії, тому напишіть нам заздалегідь.",
    },
    {
      q: "Чи потрібна мені віза до Болівії?",
      a: "Це залежить від вашого громадянства. Скористайтеся перевіркою візи на головній сторінці або напишіть нам у WhatsApp — відповімо за кілька хвилин.",
    },
  ],
  linkLabel: "Консульство Болівії в Куско",
  guideCallout: "Шукаєте консульство Болівії в Куско? Адреса, години роботи та що взяти з собою",
};

const sr: ConsulateContent = {
  meta: {
    title: "Konzulat Bolivije u Kusku: adresa, radno vreme i viza | Conexión Bolivia",
    description:
      "Konzulat Bolivije u Kusku: adresa (Av. Oswaldo Baca 101), radno vreme i dokumenta za vizu. Naša kancelarija je odmah preko puta.",
  },
  eyebrow: "Konzulat Bolivije u Kusku",
  title: "Konzulat Bolivije u Kusku: adresa, radno vreme i šta poneti",
  subtitle: "Naša kancelarija je odmah preko puta konzulata. Pomažemo vam da dobijete vizu brzo i bez grešaka.",
  intro:
    "U Konzulatu Bolivije u Kusku turističku vizu podnose putnici koji idu ka jezeru Titikaka, La Pazu i slanoj pustinji Salar de Uyuni. Ovde ćete naći adresu, radno vreme i potrebna dokumenta, kao i kako vam naša kancelarija preko puta pomaže da dobijete vizu istog dana.",
  consulateCardTitle: "Konzulat Bolivije u Kusku",
  addressLabel: "Adresa",
  phoneLabel: "Telefon",
  consulateHours: "Ponedeljak–petak: 8:00 – 16:00",
  hoursTip: "Preporučujemo da dođete ujutru kako biste završili istog dana.",
  sourceNote:
    "Adresa i radno vreme prema Ministarstvu spoljnih poslova Bolivije. Radno vreme može da se promeni, zato nam pišite na WhatsApp da proverite pre polaska.",
  officeCardTitle: "Naša kancelarija: Conexión Bolivia",
  officeText: "Odmah preko puta konzulata, u istoj ulici.",
  faqTitle: "Česta pitanja o Konzulatu Bolivije u Kusku",
  faqs: [
    {
      q: "Gde se nalazi Konzulat Bolivije u Kusku?",
      a: "Na adresi Av. Oswaldo Baca #101, na uglu sa ulicom Clorinda Matto de Turner, u naselju Magisterio. Naša kancelarija, Conexión Bolivia, nalazi se odmah preko puta: Clorinda Matto de Turner 308.",
    },
    {
      q: "Kakvo je radno vreme konzulata?",
      a: "Od ponedeljka do petka, od 8:00 do 16:00, prema Ministarstvu spoljnih poslova Bolivije. Dođite ujutru da biste završili istog dana. Naša kancelarija radi od ponedeljka do petka do 19:00, a vikendom samo za hitne slučajeve uz zakazivanje preko WhatsApp-a.",
    },
    {
      q: "Mogu li da dobijem vizu istog dana?",
      a: "Da. Ako dođete sa svim dokumentima, postupak traje oko 30 minuta. Ako dokumenta pošaljete unapred preko WhatsApp-a ili mejla, preuzimanje vize traje oko 10 minuta.",
    },
    {
      q: "Mogu li da dobijem vizu na granici u Desaguaderu ili Kopakabani?",
      a: "Bolivija zahteva da putnici iz zemalja Grupe 2 i Grupe 3 imaju vizu pre ulaska. Viza po dolasku više nije pouzdana opcija, zato izvadite vizu u Kusku pre putovanja i izbegnite kašnjenja, kazne ili probleme na granici. Ako je vaša zemlja u Grupi 3, viza zahteva i prethodno odobrenje migracione službe Bolivije, pa nam se javite na vreme.",
    },
    {
      q: "Da li mi treba viza za Boliviju?",
      a: "Zavisi od vašeg državljanstva. Koristite proveru vize na našoj početnoj stranici ili nam pišite na WhatsApp i potvrdićemo za nekoliko minuta.",
    },
  ],
  linkLabel: "Konzulat Bolivije u Kusku",
  guideCallout: "Tražite Konzulat Bolivije u Kusku? Adresa, radno vreme i šta poneti",
};

const hi: ConsulateContent = {
  meta: {
    title: "कुस्को में बोलीविया वाणिज्य दूतावास: पता, समय और वीज़ा | Conexión Bolivia",
    description:
      "कुस्को में बोलीविया वाणिज्य दूतावास: पता (Av. Oswaldo Baca 101), खुलने का समय और वीज़ा के लिए ज़रूरी दस्तावेज़। हमारा ऑफ़िस ठीक सामने है।",
  },
  eyebrow: "कुस्को में बोलीविया वाणिज्य दूतावास",
  title: "कुस्को में बोलीविया वाणिज्य दूतावास: पता, समय और क्या साथ लाएं",
  subtitle: "हमारा ऑफ़िस वाणिज्य दूतावास के ठीक सामने है। हम आपका वीज़ा जल्दी और बिना गलतियों के दिलाने में मदद करते हैं।",
  intro:
    "टिटिकाका झील, ला पाज़ और Salar de Uyuni जाने वाले यात्री कुस्को के बोलीविया वाणिज्य दूतावास में अपने टूरिस्ट वीज़ा के लिए आवेदन करते हैं। यहां आपको इसका पता, खुलने का समय और ज़रूरी दस्तावेज़ मिलेंगे, और यह भी कि ठीक सामने स्थित हमारा ऑफ़िस आपको उसी दिन वीज़ा दिलाने में कैसे मदद करता है।",
  consulateCardTitle: "कुस्को में बोलीविया वाणिज्य दूतावास",
  addressLabel: "पता",
  phoneLabel: "फ़ोन",
  consulateHours: "सोमवार–शुक्रवार: सुबह 8:00 – शाम 4:00",
  hoursTip: "हम सुबह आने की सलाह देते हैं ताकि आपका काम उसी दिन पूरा हो सके।",
  sourceNote:
    "पता और समय बोलीविया के विदेश मंत्रालय के अनुसार। समय बदल सकता है, इसलिए जाने से पहले पुष्टि के लिए हमें WhatsApp पर संदेश भेजें।",
  officeCardTitle: "हमारा ऑफ़िस: Conexión Bolivia",
  officeText: "वाणिज्य दूतावास के ठीक सामने, उसी सड़क पर।",
  faqTitle: "कुस्को में बोलीविया वाणिज्य दूतावास के बारे में सामान्य प्रश्न",
  faqs: [
    {
      q: "कुस्को में बोलीविया वाणिज्य दूतावास कहां है?",
      a: "Av. Oswaldo Baca #101 पर, Clorinda Matto de Turner सड़क के कोने पर, Barrio Magisterio में। हमारा ऑफ़िस Conexión Bolivia ठीक सामने है: Clorinda Matto de Turner 308।",
    },
    {
      q: "वाणिज्य दूतावास का समय क्या है?",
      a: "बोलीविया के विदेश मंत्रालय के अनुसार सोमवार से शुक्रवार, सुबह 8:00 से शाम 4:00 तक। सुबह आएं ताकि काम उसी दिन पूरा हो जाए। हमारा ऑफ़िस सोमवार से शुक्रवार शाम 7:00 बजे तक खुला रहता है, और सप्ताहांत में केवल आपात स्थिति में WhatsApp पर अपॉइंटमेंट लेकर।",
    },
    {
      q: "क्या मुझे उसी दिन वीज़ा मिल सकता है?",
      a: "हां। अगर आप सभी दस्तावेज़ों के साथ आते हैं, तो प्रक्रिया में लगभग 30 मिनट लगते हैं। अगर आप पहले से WhatsApp या ईमेल से दस्तावेज़ भेज देते हैं, तो वीज़ा लेने में लगभग 10 मिनट लगते हैं।",
    },
    {
      q: "क्या मैं Desaguadero या Copacabana बॉर्डर पर वीज़ा ले सकता हूं?",
      a: "बोलीविया ग्रुप 2 और ग्रुप 3 देशों के यात्रियों से प्रवेश से पहले वीज़ा लेने की अपेक्षा करता है। वीज़ा ऑन अराइवल अब भरोसेमंद विकल्प नहीं है, इसलिए यात्रा से पहले कुस्को में वीज़ा लें और बॉर्डर पर देरी, जुर्माने या परेशानी से बचें। अगर आपका देश ग्रुप 3 में है, तो वीज़ा के लिए बोलीविया के इमिग्रेशन विभाग की पूर्व स्वीकृति भी चाहिए, इसलिए हमसे पहले ही संपर्क करें।",
    },
    {
      q: "क्या मुझे बोलीविया के लिए वीज़ा चाहिए?",
      a: "यह आपकी नागरिकता पर निर्भर करता है। हमारे होमपेज पर वीज़ा चेकर का उपयोग करें या हमें WhatsApp पर संदेश भेजें, हम कुछ ही मिनटों में पुष्टि कर देंगे।",
    },
  ],
  linkLabel: "कुस्को में बोलीविया वाणिज्य दूतावास",
  guideCallout: "कुस्को में बोलीविया वाणिज्य दूतावास ढूंढ रहे हैं? पता, समय और क्या साथ लाएं",
};

export const consulateContent: Record<Locale, ConsulateContent> = {
  es,
  en,
  zh,
  "zh-tw": zhTw,
  ar,
  he,
  pt,
  ru,
  id,
  uk,
  sr,
  hi,
};
