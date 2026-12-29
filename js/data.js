/* ============================================================
   WORKS — the projects loaded into the machine, in display order.

   `img`    still shown on the PSP screen. Leave it out and psp.js draws a
            title card from `title` + `stats` instead (used for systems
            with no public screenshots).
   `dark`   the still is already dark, so the screen does not dim it.
   `crop`   [x, y, width] in image pixels: the 16:9 area to show on the PSP
            when the full still is too fine for its low-res screen. The sheet
            always shows the whole image.
   `vid`    optional short muted loop, played over the still.
   `sub`    one line, shown next to the counter.
   `desc`, `points`, `stack`  the detail sheet (✕ / ↗).
   `es`     Spanish text. Any field left out falls back to the English one.
   `link`   optional. Adds a "view code" link to the sheet.
   ============================================================ */
window.SK_WORKS = [
  {
    id: 'gold',
    title: 'Gold Management System',
    sub: 'ContiCR · 2026',
    stats: ['1 to 3 metals', '92 DB objects reviewed', 'REST link to the ERP'],
    desc: 'A production system that covers the full cycle of a precious metals operation: purchasing, inventory, treasury, export and settlement.',
    points: [
      'Extended a live gold-only system to gold, silver and platinum, reviewing 92 database objects to keep payments, exports and settlements apart.',
      'Redesigned cash control around cash registers, with closings, counts and audit logs. The purchase report matched about 15 days of closings with zero difference.',
      'Integrated it with the ERP through a REST API (ORDS and JSON) that creates accounting entries automatically, with retries and reversals.',
      'Updated three due diligence forms (Law 7786) and the SUGEF regulatory report, with XML export.',
      'Automatically matched 96% of the 789 records in an external supplier list.',
      'Wrote the 126-page user manual.'
    ],
    stack: ['Oracle 21c', 'PL/SQL', 'Oracle APEX', 'ORDS', 'JasperReports', 'JavaScript'],
    es: {
      title: 'Sistema de Gestión del Oro',
      stats: ['De 1 a 3 metales', '92 objetos revisados', 'API REST con el ERP'],
      desc: 'Sistema en producción que cubre el ciclo completo de una operación de metales preciosos: compra, inventario, tesorería, exportación y liquidación.',
      points: [
        'Amplié un sistema en producción que solo manejaba oro a oro, plata y platino, y revisé 92 objetos de base de datos para separar sus pagos, exportaciones y liquidaciones.',
        'Rediseñé el control de efectivo por caja, con cierres, arqueos y bitácoras. El reporte de compras cuadró con unos 15 días de cierres, con diferencia cero.',
        'Lo integré con el ERP mediante una API REST (ORDS y JSON) que genera asientos contables automáticos, con reintentos y reversos.',
        'Actualicé tres formularios de debida diligencia (Ley 7786) y el reporte SUGEF, con exportación a XML.',
        'Emparejé automáticamente el 96 % de los 789 registros de una lista externa de proveedores.',
        'Redacté el manual de usuario, de 126 páginas.'
      ]
    }
  },
  {
    id: 'erp',
    title: 'Multi-company ERP',
    sub: 'ContiCR · 2026',
    stats: ['9 modules', '5 payroll bugs fixed', '8 tables, 14 screens'],
    desc: 'New features and client support across nine modules of an ERP in production, including accounting, banking, payables, receivables, inventory, payroll and electronic invoicing.',
    points: [
      'Built the ERP side of the gold integration: bank movements and accounting entries, with accounts configurable per company.',
      'Fixed five calculation errors in employee severance settlements: year-end bonus, severance, vacation, notice and average salary.',
      'Built a swine health module with 8 tables and 14 screens: clinical cases, vaccination, medicine control and auditing. It was left in its testing phase.',
      'Diagnosed client cases in production, from the symptom on screen to the data or code behind it.',
      'Wrote the 26-page bank reconciliation manual.'
    ],
    stack: ['Oracle 21c', 'PL/SQL', 'Oracle APEX', 'ORDS', 'JasperReports'],
    es: {
      title: 'ERP multiempresa',
      stats: ['9 módulos', '5 errores corregidos', '8 tablas, 14 pantallas'],
      desc: 'Funciones nuevas y soporte a clientes en nueve módulos de un ERP en producción, entre ellos contabilidad, bancos, cuentas por pagar y por cobrar, inventario, planillas y facturación electrónica.',
      points: [
        'Desarrollé el lado ERP de la integración del oro: movimientos bancarios y asientos contables, con cuentas configurables por compañía.',
        'Corregí cinco errores de cálculo en liquidaciones laborales: aguinaldo, cesantía, vacaciones, preaviso y salario promedio.',
        'Desarrollé un módulo sanitario porcino de 8 tablas y 14 pantallas: casos clínicos, vacunación, control de medicamentos y auditoría. Quedó en fase de pruebas.',
        'Diagnostiqué casos de clientes en producción, desde el síntoma en pantalla hasta el dato o el código que lo causaba.',
        'Redacté el manual de conciliación bancaria, de 26 páginas.'
      ]
    }
  },
  {
    id: 'finanzas',
    title: 'Finanzas de Foids',
    sub: 'Personal project · 2026',
    img: 'assets/works/finanzas.jpg',
    dark: true,
    desc: 'A personal finance app built around the Costa Rican pay cycle. It records income, expenses and transfers in seconds and shows where the money goes in each two-week pay period.',
    points: [
      'Every balance is derived from the movement history and never stored, so any number can be traced back.',
      'Transfers are two linked movements created atomically. Paying a credit card is a transfer, so a purchase is never counted twice.',
      'Budgets, savings goals, debts with other people, split expenses, net worth and a closing summary for each pay period.',
      'Colones and dollars, bank import from CSV and Excel, and full data export.',
      'Private by design: Row Level Security on every private table and two-factor sign-in.',
      'Covered by unit, database and end-to-end tests.'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Recharts', 'Playwright'],
    es: {
      sub: 'Proyecto personal · 2026',
      desc: 'Aplicación de finanzas personales pensada para el ritmo de pago quincenal de Costa Rica. Registra ingresos, gastos y transferencias en segundos y muestra a dónde se va el dinero en cada quincena.',
      points: [
        'Cada saldo se deriva del historial de movimientos y nunca se guarda, así que cualquier número se puede rastrear.',
        'Las transferencias son dos movimientos enlazados que se crean de forma atómica. Pagar una tarjeta es una transferencia, por lo que una compra nunca se cuenta dos veces.',
        'Presupuestos, metas de ahorro, deudas con personas, gastos divididos, patrimonio neto y cierre de quincena.',
        'Colones y dólares, importación bancaria desde CSV y Excel, y exportación completa de los datos.',
        'Privada desde el diseño: Row Level Security en todas las tablas privadas e ingreso con doble factor.',
        'Cubierta con pruebas unitarias, de base de datos y de punta a punta.'
      ]
    }
  },
  {
    id: 'foidlife',
    title: 'FoidLife',
    sub: 'Personal project · 2026',
    img: 'assets/works/foidlife.jpg',
    dark: true,
    crop: [262, 20, 540],
    desc: 'A personal analytics app that turns habits, training, tasks, projects and goals into clear statistics. It measures to understand, not to pressure: a day without records is never counted as a failure.',
    points: [
      'Habits keep the history of their rules, so changing a frequency does not rewrite past periods.',
      'Analytics with period comparisons, where each indicator can be traced to the records behind it.',
      'Offline mode with saved views and a queue that syncs new records when the connection returns.',
      'Global search and a command palette, configurable push notifications and JSON export.',
      'Accounts are created only by an administrator, and Row Level Security keeps each person\'s data apart.',
      'Version 1.0 is deployed on Vercel, scoring 90 to 94 in mobile performance and 100 in accessibility on Lighthouse.'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Vitest', 'Playwright'],
    es: {
      sub: 'Proyecto personal · 2026',
      desc: 'Aplicación de analítica personal que convierte hábitos, entrenamientos, tareas, proyectos y objetivos en estadísticas claras. Mide para comprender, no para presionar: un día sin registros nunca cuenta como fracaso.',
      points: [
        'Los hábitos conservan el historial de sus reglas, así que cambiar una frecuencia no altera los periodos anteriores.',
        'Analítica con comparación entre periodos, donde cada indicador se puede rastrear hasta los registros que lo componen.',
        'Modo sin conexión con vistas guardadas y una cola que sincroniza los registros nuevos al volver la red.',
        'Buscador global y paleta de comandos, notificaciones push configurables y exportación en JSON.',
        'Solo un administrador crea cuentas, y Row Level Security mantiene separados los datos de cada persona.',
        'La versión 1.0 está publicada en Vercel, con 90 a 94 en rendimiento móvil y 100 en accesibilidad en Lighthouse.'
      ]
    }
  },
  {
    id: 'whatsapp-billing',
    title: 'WhatsApp Billing Assistant',
    sub: 'ContiCR · 2025',
    img: 'assets/works/whatsapp-billing.jpg',
    desc: 'A virtual assistant that creates basic invoices from a WhatsApp conversation.',
    points: [
      'Cut invoice processing time by about 40% and reduced typing errors.',
      'Built the automation in n8n with Twilio and Gemini, posting to Oracle through APEX and ORDS.',
      'Validated the data with PL/SQL and added a knowledge base (RAG).',
      'Deployed the services with Docker.'
    ],
    stack: ['n8n', 'Twilio', 'Gemini', 'Oracle APEX', 'ORDS', 'Supabase', 'Postgres', 'Redis', 'Docker'],
    es: {
      title: 'Asistente de facturación por WhatsApp',
      desc: 'Asistente virtual que genera facturas básicas a partir de una conversación de WhatsApp.',
      points: [
        'Redujo cerca de un 40 % el tiempo de procesamiento de facturas y disminuyó los errores de digitación.',
        'Construí la automatización en n8n con Twilio y Gemini, que registra en Oracle mediante APEX y ORDS.',
        'Validé los datos con PL/SQL e incorporé una base de conocimiento (RAG).',
        'Desplegué los servicios con Docker.'
      ]
    }
  },
  {
    id: 'contiaidocs',
    title: 'ContiAIDocs',
    sub: 'ContiCR · 2025',
    img: 'assets/works/contiaidocs.jpg',
    desc: 'Technical documentation for the n8n workflow behind the billing assistant.',
    points: [
      'Documented the full logic of the automation.',
      'Explained data validation, formatting and posting to the Oracle APEX database.'
    ],
    stack: ['Docusaurus', 'Markdown', 'JavaScript'],
    es: {
      desc: 'Documentación técnica del flujo de n8n que usa el asistente de facturación.',
      points: [
        'Documenté toda la lógica de la automatización.',
        'Expliqué la validación, el formato y el registro de los datos en la base de datos de Oracle APEX.'
      ]
    }
  },
  {
    id: 'catsa',
    title: 'Inventory System',
    sub: 'CATSA · 2024–2025',
    stats: ['Oracle APEX', 'Replaced manual Excel'],
    desc: 'An inventory system in Oracle APEX that replaced manual processes in Excel.',
    points: [
      'Led requirements gathering with key users and managers.',
      'Defined the scope and acceptance criteria.'
    ],
    stack: ['Oracle APEX', 'PL/SQL', 'SQL Developer'],
    es: {
      title: 'Sistema de inventario',
      stats: ['Oracle APEX', 'Reemplazó Excel'],
      desc: 'Sistema de inventario en Oracle APEX que reemplazó procesos manuales en Excel.',
      points: [
        'Lideré la toma de requerimientos con usuarios clave y jefaturas.',
        'Definí los alcances y criterios de aceptación.'
      ]
    }
  },
  {
    id: 'pokelab',
    title: 'Pokelab',
    sub: 'Web app',
    img: 'assets/works/pokelab.jpg',
    desc: 'A single page application that reads the PokeAPI and shows detailed Pokémon information.',
    points: [
      'React + Vite front end, with IndexedDB and a Service Worker for offline use.',
      'Lightweight Node.js and Express backend for the API requests.',
      'Deployment and process management with PM2.'
    ],
    stack: ['React', 'Node.js', 'Express', 'PM2'],
    link: 'https://github.com/Ogiwara-unu/PokeProject',
    es: {
      sub: 'Aplicación web',
      desc: 'Aplicación de una sola página que consulta la PokeAPI y muestra información detallada de cada Pokémon.',
      points: [
        'Interfaz en React + Vite, con IndexedDB y un Service Worker para usarla sin conexión.',
        'Backend ligero en Node.js y Express para las consultas a la API.',
        'Despliegue y administración de procesos con PM2.'
      ]
    }
  },
  {
    id: 'okarys',
    title: 'Okarys API',
    sub: 'GraphQL API',
    img: 'assets/works/okarys.jpg',
    desc: 'A GraphQL music API that manages songs, playlists, artists and albums.',
    points: [
      'Queries and mutations served by an Express backend.',
      'Token-based authentication with JWT.',
      'SQLite for lightweight storage.'
    ],
    stack: ['GraphQL', 'Express', 'SQLite', 'JWT'],
    link: 'https://github.com/Ogiwara-unu/okaryMsc_api',
    es: {
      sub: 'API GraphQL',
      desc: 'API de música en GraphQL que administra canciones, playlists, artistas y álbumes.',
      points: [
        'Consultas y mutaciones sobre un backend en Express.',
        'Autenticación por token con JWT.',
        'SQLite como almacenamiento ligero.'
      ]
    }
  },
  {
    id: 'safesteps',
    title: 'SafeSteps',
    sub: 'Mobile app',
    img: 'assets/works/safesteps.jpg',
    desc: 'A hiking companion app for outdoor safety and route planning.',
    points: [
      'Cross-platform mobile interface in Ionic.',
      'Route storage, real-time data and authentication with Firebase.',
      'GPS and local storage through Capacitor.'
    ],
    stack: ['Ionic', 'Firebase', 'Capacitor'],
    link: 'https://github.com/Ogiwara-unu/SafeSteps',
    es: {
      sub: 'Aplicación móvil',
      desc: 'Aplicación para senderismo, pensada para la seguridad al aire libre y la planificación de rutas.',
      points: [
        'Interfaz móvil multiplataforma en Ionic.',
        'Rutas guardadas, datos en tiempo real y autenticación con Firebase.',
        'GPS y almacenamiento local mediante Capacitor.'
      ]
    }
  },
  {
    id: 'rent-api',
    title: 'Laravel Rent API',
    sub: 'REST API',
    img: 'assets/works/rent-api.jpg',
    desc: 'A REST API for managing a car rental business.',
    points: [
      'Endpoints for vehicles, rentals, clients and billing.',
      'Authentication and role management with Laravel.'
    ],
    stack: ['Laravel', 'PHP', 'MariaDB'],
    link: 'https://github.com/Ogiwara-unu/renta_api',
    es: {
      title: 'API de alquiler en Laravel',
      sub: 'API REST',
      desc: 'API REST para administrar un negocio de alquiler de vehículos.',
      points: [
        'Endpoints de vehículos, alquileres, clientes y facturación.',
        'Autenticación y manejo de roles con Laravel.'
      ]
    }
  }
];
