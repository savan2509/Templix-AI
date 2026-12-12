import type { Dict } from "../locales";

const en = {
  eyebrow: "Our Story",
  title: "About Templix AI",
  subtitle:
    "We make professional document creation effortless — beautiful templates, live editing, and AI, all free.",

  whyHeading: "Why we built Templix AI",
  whyBody:
    "Creating a clean invoice, a standout resume, or a solid contract shouldn't require expensive software or design skills. We built Templix AI so anyone — freelancers, small businesses, students, and consultants — can start from a polished template, customize it in a live editor, and export a print-ready document in minutes.",

  value1Title: "{count}+ Templates",
  value1Text: "Professionally designed layouts across 8 document categories.",
  value2Title: "AI-Assisted",
  value2Text: "Rewrite, adjust tone, and polish your text in one click.",
  value3Title: "Free Exports",
  value3Text: "Download to PDF, DOCX, or print — free exports, no watermark.",
  value4Title: "Privacy-First",
  value4Text: "Your documents are yours. We never sell your data.",

  differentHeading: "What makes us different",
  differentBody:
    "Every template is more than a static file — it's a structured document you can edit block by block, fill with your details, translate, and restyle. Our AI assistant helps you write better copy, and everything exports cleanly to the formats you actually need.",

  getStartedHeading: "Get started",
  getStartedPre: "Browse our free",
  templatesLink: "document templates",
  getStartedMid: "or read practical guides on our",
  blogLink: "blog",
  getStartedFeedback: ". Have feedback? We'd love to hear from you on our",
  contactLink: "contact page",
  getStartedPost: ".",
};

type Shape = typeof en;

const es: Shape = {
  eyebrow: "Nuestra historia",
  title: "Sobre Templix AI",
  subtitle:
    "Hacemos que crear documentos profesionales sea sencillo: plantillas atractivas, edición en vivo e IA, todo gratis.",

  whyHeading: "Por qué creamos Templix AI",
  whyBody:
    "Crear una factura impecable, un currículum destacado o un contrato sólido no debería requerir software costoso ni conocimientos de diseño. Creamos Templix AI para que cualquiera — autónomos, pequeñas empresas, estudiantes y consultores — pueda partir de una plantilla pulida, personalizarla en un editor en vivo y exportar un documento listo para imprimir en minutos.",

  value1Title: "Más de {count} plantillas",
  value1Text: "Diseños profesionales en 8 categorías de documentos.",
  value2Title: "Asistido por IA",
  value2Text: "Reescribe, ajusta el tono y pule tu texto con un clic.",
  value3Title: "Exportaciones gratis",
  value3Text: "Descarga en PDF, DOCX o imprime — exportación gratis, sin marca de agua.",
  value4Title: "Privacidad primero",
  value4Text: "Tus documentos son tuyos. Nunca vendemos tus datos.",

  differentHeading: "Lo que nos diferencia",
  differentBody:
    "Cada plantilla es más que un archivo estático: es un documento estructurado que puedes editar bloque por bloque, completar con tus datos, traducir y reestilizar. Nuestro asistente de IA te ayuda a redactar mejor, y todo se exporta con precisión a los formatos que realmente necesitas.",

  getStartedHeading: "Empezar",
  getStartedPre: "Explora nuestras",
  templatesLink: "plantillas de documentos",
  getStartedMid: "gratuitas o lee guías prácticas en nuestro",
  blogLink: "blog",
  getStartedFeedback: ". ¿Tienes comentarios? Nos encantaría saber de ti en nuestra",
  contactLink: "página de contacto",
  getStartedPost: ".",
};

const de: Shape = {
  eyebrow: "Unsere Geschichte",
  title: "Über Templix AI",
  subtitle:
    "Wir machen die Erstellung professioneller Dokumente mühelos — schöne Vorlagen, Live-Bearbeitung und KI, alles kostenlos.",

  whyHeading: "Warum wir Templix AI entwickelt haben",
  whyBody:
    "Eine saubere Rechnung, ein überzeugender Lebenslauf oder ein solider Vertrag sollten keine teure Software oder Designkenntnisse erfordern. Wir haben Templix AI entwickelt, damit jeder — Freelancer, kleine Unternehmen, Studierende und Berater — mit einer gepflegten Vorlage beginnen, sie in einem Live-Editor anpassen und in Minuten ein druckfertiges Dokument exportieren kann.",

  value1Title: "Über {count} Vorlagen",
  value1Text: "Professionell gestaltete Layouts in 8 Dokumentkategorien.",
  value2Title: "KI-unterstützt",
  value2Text: "Umschreiben, Ton anpassen und Text mit einem Klick verfeinern.",
  value3Title: "Kostenlose Exporte",
  value3Text: "Als PDF, DOCX herunterladen oder drucken — kostenlose Exporte, kein Wasserzeichen.",
  value4Title: "Datenschutz zuerst",
  value4Text: "Deine Dokumente gehören dir. Wir verkaufen deine Daten niemals.",

  differentHeading: "Was uns auszeichnet",
  differentBody:
    "Jede Vorlage ist mehr als eine statische Datei — sie ist ein strukturiertes Dokument, das du Block für Block bearbeiten, mit deinen Angaben füllen, übersetzen und umgestalten kannst. Unser KI-Assistent hilft dir, bessere Texte zu schreiben, und alles wird sauber in die Formate exportiert, die du wirklich brauchst.",

  getStartedHeading: "Loslegen",
  getStartedPre: "Durchsuche unsere kostenlosen",
  templatesLink: "Dokumentvorlagen",
  getStartedMid: "oder lies praktische Anleitungen in unserem",
  blogLink: "Blog",
  getStartedFeedback: ". Hast du Feedback? Wir freuen uns, auf unserer",
  contactLink: "Kontaktseite",
  getStartedPost: "von dir zu hören.",
};

const fr: Shape = {
  eyebrow: "Notre histoire",
  title: "À propos de Templix AI",
  subtitle:
    "Nous rendons la création de documents professionnels sans effort — de beaux modèles, l'édition en direct et l'IA, le tout gratuitement.",

  whyHeading: "Pourquoi nous avons créé Templix AI",
  whyBody:
    "Créer une facture soignée, un CV remarquable ou un contrat solide ne devrait pas exiger de logiciels coûteux ni de compétences en design. Nous avons créé Templix AI pour que chacun — indépendants, petites entreprises, étudiants et consultants — puisse partir d'un modèle abouti, le personnaliser dans un éditeur en direct et exporter un document prêt à imprimer en quelques minutes.",

  value1Title: "Plus de {count} modèles",
  value1Text: "Mises en page professionnelles réparties sur 8 catégories de documents.",
  value2Title: "Assisté par IA",
  value2Text: "Réécrivez, ajustez le ton et peaufinez votre texte en un clic.",
  value3Title: "Exports gratuits",
  value3Text: "Téléchargez en PDF, DOCX ou imprimez — exports gratuits, sans filigrane.",
  value4Title: "Confidentialité d'abord",
  value4Text: "Vos documents vous appartiennent. Nous ne vendons jamais vos données.",

  differentHeading: "Ce qui nous distingue",
  differentBody:
    "Chaque modèle est bien plus qu'un fichier statique : c'est un document structuré que vous pouvez éditer bloc par bloc, compléter avec vos informations, traduire et restyler. Notre assistant IA vous aide à mieux rédiger, et tout s'exporte proprement dans les formats dont vous avez réellement besoin.",

  getStartedHeading: "Commencer",
  getStartedPre: "Parcourez nos",
  templatesLink: "modèles de documents",
  getStartedMid: "gratuits ou lisez des guides pratiques sur notre",
  blogLink: "blog",
  getStartedFeedback: ". Vous avez des retours ? Nous serions ravis de vous lire sur notre",
  contactLink: "page de contact",
  getStartedPost: ".",
};

const ar: Shape = {
  eyebrow: "قصتنا",
  title: "من نحن — Templix AI",
  subtitle:
    "نجعل إنشاء المستندات الاحترافية سهلاً بلا عناء — قوالب أنيقة وتحرير مباشر وذكاء اصطناعي، كل ذلك مجانًا.",

  whyHeading: "لماذا أنشأنا Templix AI",
  whyBody:
    "إنشاء فاتورة أنيقة أو سيرة ذاتية مميزة أو عقد متين لا ينبغي أن يتطلب برامج باهظة الثمن أو مهارات تصميم. أنشأنا Templix AI ليتمكن أي شخص — المستقلون والشركات الصغيرة والطلاب والمستشارون — من البدء بقالب متقن وتخصيصه في محرر مباشر وتصدير مستند جاهز للطباعة في دقائق.",

  value1Title: "أكثر من {count} قالبًا",
  value1Text: "تصاميم احترافية موزعة على 8 فئات من المستندات.",
  value2Title: "مدعوم بالذكاء الاصطناعي",
  value2Text: "أعد الصياغة واضبط النبرة وصقل نصك بنقرة واحدة.",
  value3Title: "تصدير مجاني",
  value3Text: "نزّل بصيغة PDF أو DOCX أو اطبع — تصدير مجاني، بدون علامة مائية.",
  value4Title: "الخصوصية أولاً",
  value4Text: "مستنداتك ملك لك. لا نبيع بياناتك أبدًا.",

  differentHeading: "ما الذي يميزنا",
  differentBody:
    "كل قالب هو أكثر من مجرد ملف ثابت — إنه مستند منظم يمكنك تحريره كتلة تلو الأخرى وتعبئته بتفاصيلك وترجمته وإعادة تصميمه. يساعدك مساعد الذكاء الاصطناعي لدينا على كتابة نصوص أفضل، ويُصدَّر كل شيء بدقة إلى الصيغ التي تحتاجها فعلاً.",

  getStartedHeading: "ابدأ الآن",
  getStartedPre: "تصفّح",
  templatesLink: "قوالب المستندات",
  getStartedMid: "المجانية أو اقرأ أدلة عملية في",
  blogLink: "مدونتنا",
  getStartedFeedback: ". هل لديك ملاحظات؟ يسعدنا أن نسمع منك عبر",
  contactLink: "صفحة التواصل",
  getStartedPost: ".",
};

export const about: Dict<Shape> = { en, es, de, fr, ar };
