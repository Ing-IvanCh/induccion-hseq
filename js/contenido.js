/* ============================================================
   CONTENIDO DE LA INDUCCIÓN — según "Guion Inducción HSEQ 2026"
   Cada objeto es una pantalla. Campos:
     bloque  : nombre del bloque (aparece en la etiqueta superior)
     titulo  : título de la pantalla
     icono   : uno de los iconos definidos en comun.js
     intro   : texto de entrada (opcional)
     cita    : frase destacada al inicio (opcional)
     citaFinal: frase destacada al final (opcional)
     items   : tarjetas { t: título, d: descripción } (opcional)
     pasos   : true para mostrar los items como pasos numerados
     cols    : columnas { t, texto?, lista? } (opcional)
     chips   : lista corta de etiquetas (opcional)
     titItems: subtítulo antes de las tarjetas (opcional)
     titChips: subtítulo antes de las etiquetas (opcional)
     comp    : componente gráfico o lista de ellos
               (clientes, acreditaciones, mapa, phva, residuos)
     nota    : aviso al final de la pantalla (opcional)
   Para agregar o quitar temas, edite este arreglo.
   ============================================================ */
window.PS_CONTENIDO = [
  /* ---------- 1. BIENVENIDA ---------- */
  { bloque: "Bienvenida", titulo: "Inducción y reinducción HSEQ 2026", icono: "casco",
    intro: "¡Bienvenidos! En Process Solutions trabajamos bajo los más altos estándares de seguridad, calidad y sostenibilidad. Tu participación activa es clave para el éxito de nuestra operación." },
  { bloque: "Bienvenida", titulo: "¿Quiénes somos y qué hacemos?", icono: "empresa", titItems: "¿Qué hacemos?",
    intro: "Somos una empresa colombiana fundada en 2008, especializada en soluciones tecnológicas de automatización, control y optimización para industrias de procesos. Lideramos la implementación de tecnologías avanzadas en comunicaciones industriales, bombeo y simulación de fluidos, software de distribución de gas, comunicación inalámbrica, sistemas de control distribuido y detección de fugas, generando valor en cada operación de nuestros clientes.",
    items: [
      { t: "", d: "Automatización y control de procesos industriales (ICS)." },
      { t: "", d: "Desarrollo de interfaces HMI, gestión de alarmas y análisis de riesgos." },
      { t: "", d: "Integración de sistemas de automatización, control, seguridad y optimización industrial." },
      { t: "", d: "Mantenimiento y migración de sistemas de control (DCS, PLC, RTU, SCADA, SIS)." },
      { t: "", d: "Simulación de sistemas de transporte, distribución y procesamiento de hidrocarburos (gemelos digitales)." }
    ] },
  { bloque: "Bienvenida", titulo: "Nuestros clientes y acreditaciones", icono: "estrella",
    comp: ["clientes", "acreditaciones"] },

  /* ---------- 2. DIRECCIONAMIENTO ---------- */
  { bloque: "Direccionamiento", titulo: "Nuestra misión y visión", icono: "bandera",
    cols: [
      { t: "Misión", texto: "Contribuir al desarrollo de una industria más eficiente, segura y confiable a través de sistemas de automatización, control y optimización de los procesos industriales de nuestros clientes, mediante la combinación única de tecnología, experiencia, conocimiento e innovación de nuestros proveedores, consultores y colaboradores, en un ámbito de mejoramiento continuo de la calidad, la seguridad y el desempeño ambiental, asegurando una operación sostenible y rentable." },
      { t: "Visión", texto: "Liderar la optimización industrial mediante la integración de tecnologías de control de procesos, ciberseguridad e inteligencia artificial, garantizando la sostenibilidad ambiental y la eficiencia operacional de nuestros clientes, impulsados por la experiencia y el desarrollo continuo de nuestro equipo humano." }
    ] },
  { bloque: "Direccionamiento", titulo: "Mapa de procesos", icono: "mapa",
    comp: "mapa" },

  /* ---------- 3. SISTEMA INTEGRADO DE GESTIÓN ---------- */
  { bloque: "Sistema integrado", titulo: "Sistema Integrado de Gestión (SIG) y ciclo PHVA", icono: "capas",
    intro: "Es el conjunto de normas, procesos y buenas prácticas que guían nuestro trabajo diario para garantizar que operamos con excelencia, cuidamos el entorno y protegemos la vida de nuestro equipo. Nuestro sistema integra tres estándares internacionales clave:",
    items: [
      { t: "ISO 9001 – Calidad", d: "Asegura que nuestros productos y servicios cumplan con los requisitos y expectativas de nuestros clientes. Su enfoque es hacer las cosas bien desde la primera vez y buscar la mejora continua en cada proceso." },
      { t: "ISO 14001 – Gestión ambiental", d: "Define las reglas para reducir nuestro impacto en el medio ambiente. Nos ayuda a usar los recursos de forma responsable (agua, energía, insumos), gestionar adecuadamente los residuos y prevenir la contaminación." },
      { t: "ISO 45001 – Seguridad y Salud en el Trabajo (SST)", d: "Está diseñada para proteger la integridad física y mental de todos los colaboradores. Se enfoca en identificar peligros, evaluar riesgos y prevenir accidentes o enfermedades laborales. (Nota: aunque popularmente se le llama \"ISO 45000\", el estándar oficial certificable es la ISO 45001)." }
    ],
    comp: "phva" },
  { bloque: "Sistema integrado", titulo: "Política integral HSEQ", icono: "escudo",
    titItems: "Compromisos:",
    intro: "Process Solutions S.A.S., dedicada a la tecnología, ingeniería y consultoría para la automatización de procesos industriales, está comprometida con la mejora continua de su Sistema Integrado de Gestión bajo los siguientes compromisos:",
    items: [
      { t: "", d: "Garantizar el cumplimiento de los requisitos legales que suscriba la organización en el desarrollo de sus actividades, así como los compromisos acordados con nuestros clientes." },
      { t: "", d: "Satisfacer las expectativas, necesidades de nuestros clientes y de las partes interesadas pertinentes mediante el cumplimiento de los objetivos organizacionales en calidad, ambiente, salud y seguridad en el trabajo." },
      { t: "", d: "Asegurar la disponibilidad de los recursos económicos, humanos y tecnológicos, suficientes y necesarios para el cumplimiento y mantenimiento del Sistema Integrado de Gestión." },
      { t: "", d: "Actuar bajo los principios del código de conducta empresarial, enmarcados en la integralidad, responsabilidad y respeto." },
      { t: "", d: "Garantizar la mejora continua del sistema de gestión mediante un enfoque sistemático y proactivo hacia la optimización de los procesos." },
      { t: "", d: "Identificar los peligros, evaluar y valorar riesgos, estableciendo controles efectivos para eliminación de los peligros y reducir los riesgos, protegiendo la seguridad y salud integral de los trabajadores, contratistas y demás partes interesadas aplicables, garantizando un entorno laboral seguro y saludable." },
      { t: "", d: "Asegurar las condiciones de trabajo seguras y saludables que garanticen la prevención de lesiones y deterioro de la salud, acorde con las actividades de operación y con la naturaleza específica de los riesgos SST y oportunidades SST de la organización." },
      { t: "", d: "Fomentar un entorno laboral saludable y respetuoso mediante acciones de prevención del acoso laboral y sexual, la promoción de la calidad de vida, prevención del consumo de tabaco, alcohol y drogas, la eficacia en la atención y respuesta a emergencias en las operaciones de la empresa y el equilibrio entre el descanso y el trabajo propiciando la desconexión laboral, el desarrollo personal y profesional de nuestros colaboradores, asegurando su bienestar integral y la sostenibilidad de la organización." },
      { t: "", d: "Fomentar y promover los canales de consulta y participación de los trabajadores, por medio del COPASST y CCL, fortaleciendo la comunicación activa entre las partes y desarrollando planes de trabajo conjuntos para el mejoramiento continuo del Sistema de Gestión." },
      { t: "", d: "Proteger el medio ambiente implementando prácticas sostenibles que promueven la prevención de la contaminación, la mejora continua del desempeño ambiental, la adaptación al cambio climático y sostenibilidad, y la creación de una cultura de responsabilidad socio-ambiental entre todos los colaboradores y demás partes interesadas" }
    ] },

  /* ---------- 4. CONCEPTOS SST ---------- */
  { bloque: "Conceptos SST", titulo: "Conceptos básicos de SST", icono: "alerta",
    items: [
      { t: "Peligro", d: "Fuente, situación o acto con potencial de causar lesión, enfermedad o daño. Ejemplos: electricidad, trabajo en alturas, sustancias químicas, piso mojado." },
      { t: "Riesgo", d: "Combinación de la probabilidad de que ocurra un evento peligroso y la severidad del daño que puede causar. Ejemplo: probabilidad de resbalar, caer y fracturarse al caminar sobre un piso mojado." },
      { t: "Acto inseguro", d: "Acción o comportamiento incorrecto de una persona que puede provocar un accidente. Ejemplos: no usar EPP, manipular equipos sin autorización, desactivar dispositivos de seguridad." },
      { t: "Condición insegura", d: "Estado o situación peligrosa del entorno, instalaciones o equipos. Ejemplos: cables eléctricos expuestos, herramientas defectuosas, falta de iluminación o señalización." }
    ] },
  { bloque: "Conceptos SST", titulo: "Incidente vs. accidente de trabajo", icono: "cruz",
    cols: [
      { t: "Incidente de trabajo (Res. 1401 de 2007)", texto: "Suceso acaecido en el curso del trabajo o en relación con este, que tuvo el potencial de ser un accidente, en el que hubo personas involucradas sin que sufrieran lesiones o se presentaran daños a la propiedad y/o pérdida en los procesos. Ejemplos:",
        lista: ["Tropezar con un cable sin caer ni lesionarse.", "Cortocircuito sin lesiones ni daños materiales."] },
      { t: "Accidente de trabajo (Ley 1562 de 2012)", texto: "Todo suceso repentino que sobrevenga por causa o con ocasión del trabajo, y que produzca en el trabajador una lesión orgánica, una perturbación funcional o psiquiátrica, una invalidez o la muerte. Aplica cuando ocurre:",
        lista: ["Dentro del lugar de trabajo o en instalaciones de clientes.", "Durante la jornada laboral.", "Cumpliendo órdenes del empleador o bajo su autoridad."] }
    ] },
  { bloque: "Conceptos SST", titulo: "¿Cómo reportar un incidente o accidente?", icono: "telefono", pasos: true,
    items: [
      { t: "Trabajador", d: "Informa de manera inmediata al jefe directo y al área HSEQ." },
      { t: "Jefe inmediato", d: "Notifica al área HSEQ por llamada telefónica o correo electrónico." },
      { t: "Área HSEQ", d: "Incidente: Brinda atención y diligencia el formato C-HSEQ-PR06-F02 (Reporte e investigación de incidentes HSEQ). · Accidente leve: Presta primeros auxilios, reporta a la ARL y remite al centro médico. · Accidente grave: Solicita ambulancia de inmediato y realiza el reporte urgente ante la ARL." },
      { t: "Equipo Investigador (COPASST, Jefe inmediato, Trabajador, HSEQ y ARL en casos graves)", d: "Investiga el evento dentro de los 15 días siguientes (Res. 1401 de 2007). · Implementa el plan de acción dentro de los 15 días posteriores a la investigación." }
    ] },
  { bloque: "Conceptos SST", titulo: "Participación y autorreporte HSEQ", icono: "mensaje",
    intro: "Escanea nuestro código QR que se encuentra publicado en nuestras oficinas para realizar el autorreporte de:",
    chips: ["Condiciones inseguras", "Actos inseguros"] },

  /* ---------- 5. MARCO INTERNO ---------- */
  { bloque: "Marco interno", titulo: "Marco interno y gestión de contratistas", icono: "documento",
    cols: [
      { t: "Reglamento Interno de Higiene y Seguridad Industrial", texto: "Documento mediante el cual la empresa garantiza el cumplimiento legal para prevenir accidentes de trabajo y enfermedades laborales, regulando:",
        lista: ["Peligros a los que están expuestos los trabajadores.", "Derechos y deberes de los colaboradores.", "Gestión de la salud y control de los riesgos.", "Funcionamiento del COPASST."] },
      { t: "Contratistas y proveedores (Decreto 1072 de 2015, art. 2.2.4.6.28)", texto: "El empleador debe garantizar que proveedores, contratistas y subcontratistas cumplan las normas de seguridad y salud en el trabajo durante el contrato.",
        lista: ["Mantener canales de comunicación permanentes en SST con contratistas y subcontratistas.", "Verificar antes de iniciar labores y periódicamente la afiliación vigente al Sistema General de Riesgos Laborales (ARL) y seguridad social."] }
    ] },
  { bloque: "Marco interno", titulo: "Elementos de protección personal (EPP)", icono: "casco",
    intro: "(Decreto 1072 de 2015, Art. 2.2.4.6.24): conjunto de elementos y dispositivos, diseñados específicamente para proteger al trabajador contra accidentes y enfermedades que pudieran ser causados por agentes o factores generados de sus actividades de trabajo.",
    cita: "La empresa suministra los EPP adecuados según el riesgo de la labor. Deben ser usados en todos los establecimientos de trabajo en donde los trabajadores estén expuestos a riesgos físicos, mecánicos, químicos, biológicos, etc." },

  /* ---------- 6. PELIGROS ---------- */
  { bloque: "Peligros y riesgos", titulo: "Metodología de identificación de peligros (GTC 45)", icono: "lupa", pasos: true,
    intro: "Pasos del proceso:",
    items: [
      { t: "Definir el instrumento y recolectar información.", d: "" },
      { t: "Clasificar los procesos, actividades y tareas.", d: "" },
      { t: "Identificar los peligros existentes.", d: "" },
      { t: "Evaluar y valorar los riesgos asociados.", d: "" },
      { t: "Definir los criterios de aceptabilidad del riesgo.", d: "" },
      { t: "Elaborar el plan de acción para el control de riesgos.", d: "" },
      { t: "Mantener, actualizar y documentar la matriz de peligros.", d: "" }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo biomecánico", icono: "postura",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de sufrir lesiones en músculos, huesos, articulaciones, tendones o ligamentos debido a esfuerzos físicos o posturas inadecuadas en el trabajo." },
      { t: "¿Cómo identificarlo?", texto: "Se reconoce por el levantamiento o transporte manual de cargas pesadas, movimientos repetitivos, posturas forzadas o trabajo prolongado sentado o de pie." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo locativo", icono: "edificio",
    cols: [
      { t: "¿Qué es?", texto: "Es el peligro asociado a las condiciones físicas de la infraestructura y del entorno de trabajo que pueden provocar caídas, golpes o atrapamientos." },
      { t: "¿Cómo identificarlo?", texto: "Se detecta al observar pisos mojados o irregulares, desorden en áreas de paso, escaleras sin pasamanos, falta de señalización, iluminación deficiente o estructuras en mal estado." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo físico", icono: "sol",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de sufrir daños a la salud por agentes ambientales que actúan directamente sobre el cuerpo, incluso sin contacto físico directo." },
      { t: "¿Cómo identificarlo?", texto: "Se identifica por la presencia de ruido excesivo, temperaturas extremas (frío o calor), vibraciones de herramientas o equipos, radiaciones o iluminación inadecuada." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo eléctrico", icono: "rayo",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de sufrir lesiones (choques eléctricos, quemaduras) o daños materiales por el contacto directo o indirecto con la energía eléctrica." },
      { t: "¿Cómo identificarlo?", texto: "Se reconoce por cables pelados o expuestos, tomas sobrecargadas, instalaciones defectuosas, falta de puesta a tierra o manipulación de equipos energizados." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo mecánico", icono: "engranaje",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de sufrir cortes, golpes, aplastamientos o atrapamientos al interactuar con máquinas, herramientas o piezas en movimiento." },
      { t: "¿Cómo identificarlo?", texto: "Se detecta por partes móviles sin resguardos (engranajes, correas, cuchillas), herramientas defectuosas o mal utilizadas y objetos que pueden caer o desplazarse." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo químico", icono: "quimico",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de sufrir daños agudos o crónicos en la salud por la exposición a sustancias químicas en estado sólido, líquido o gaseoso." },
      { t: "¿Cómo identificarlo?", texto: "Se identifica por la presencia de polvos, humos, vapores, gases tóxicos o inflamables, líquidos corrosivos o irritantes, y envases sin rotular." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo psicosocial", icono: "mente",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de desarrollar afectaciones físicas, mentales o emocionales derivadas de la organización del trabajo o del ambiente laboral." },
      { t: "¿Cómo identificarlo?", texto: "Se reconoce por sobrecarga laboral, jornadas extensas, falta de claridad en las funciones, conflictos interpersonales o dificultades en el clima laboral." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo público", icono: "calle",
    cols: [
      { t: "¿Qué es?", texto: "Es la posibilidad de sufrir daños físicos, psicológicos o materiales debido a hechos externos causados por terceros fuera del control directo de la empresa." },
      { t: "¿Cómo identificarlo?", texto: "Se identifica durante desplazamientos en vías públicas, actividades fuera de la oficina, exposición a delincuencia, violencia o alteraciones del orden público." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Riesgo biológico", icono: "virus",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de contraer enfermedades o infecciones por contacto con microorganismos (virus, bacterias, hongos, parásitos) o fluidos biológicos." },
      { t: "¿Cómo identificarlo?", texto: "Se detecta por exposición a ambientes con agentes infecciosos, manipulación de residuos biológicos, contacto con fluidos o presencia de animales y vectores." }
    ] },
  { bloque: "Peligros y riesgos", titulo: "Fenómenos naturales", icono: "nube",
    cols: [
      { t: "¿Qué es?", texto: "Es la probabilidad de que los trabajadores o las instalaciones sufran daños por eventos de la naturaleza fuera del control humano." },
      { t: "¿Cómo identificarlo?", texto: "Se reconoce por la exposición geográfica o climática a sismos, terremotos, inundaciones, deslizamientos, tormentas eléctricas o vendavales." }
    ] },

  /* ---------- 7. COMITÉS Y EMERGENCIAS ---------- */
  { bloque: "Comités y emergencias", titulo: "Comités de participación", icono: "grupo",
    cols: [
      { t: "COPASST · Vigencia 2026-2028", texto: "Comité Paritario de Seguridad y Salud en el Trabajo. Promociona, divulga y vigila el cumplimiento del SG-SST con representantes del empleador y trabajadores.",
        lista: ["Representantes del empleador: Diana Palmar y Judith Romero.", "Representantes de los trabajadores: Ivan Chipiaje y Fredy Duque."] },
      { t: "Comité de Convivencia Laboral (CCL) · Vigencia 2025-2027", texto: "Previene el acoso laboral y protege frente a riesgos psicosociales. Correo de contacto para dar trámite a las quejas presentadas y pruebas que lo soportan: ccl_buzon@prosolutions-int.com",
        lista: ["Representantes del empleador: Tatiana Moreno y Judith Romero.", "Representantes de los trabajadores: Natalia Amaya y Brayan Junca."] }
    ] },
  { bloque: "Comités y emergencias", titulo: "Plan de emergencias", icono: "sirena",
    intro: "Contamos con un Plan de Prevención, Preparación y Respuesta ante Emergencias diseñado para actuar de manera rápida y segura ante cualquier imprevisto. Desde tu primer día, recuerda ubicar:",
    items: [
      { t: "Salida de evacuación", d: "La ruta principal de salida es por la puerta de ingreso. Mantén la calma, camina rápido sin correr y no te devuelvas por objetos personales." },
      { t: "Ante una alarma de evacuación", d: "Suspende tus actividades, conserva la calma, sigue la ruta señalizada sin devolverte por objetos personales y repórtate en el punto de encuentro." },
      { t: "Punto de encuentro", d: "Una vez afuera, dirígete directamente hacia el parque y permanece allí con tu grupo hasta que se realice el conteo de personal y se autorice el reingreso." },
      { t: "Brigada de emergencia integral", d: "Ellos son las personas capacitadas para guiarte y apoyarte durante una evacuación. Puedes identificarlos porque llevan brazalete y están conformados por: Brayan Junca, Nicolas Espitia, Lina Angel, Natalia Amaya y Tatiana Moreno." }
    ],
    citaFinal: "Recuerda: en una emergencia, sigue siempre las instrucciones de nuestros brigadistas; ellos tienen la autoridad para coordinar la evacuación de forma segura." },

  /* ---------- 8. AMBIENTAL ---------- */
  { bloque: "Gestión ambiental", titulo: "Sistema de gestión ambiental: separación de residuos", icono: "reciclar",
    intro: "Código de colores nacional (Resolución 2184 de 2019):",
    comp: "residuos",
    nota: "Nota importante: baterías, luminarias, tóneres y residuos electrónicos (RAEE) deben depositarse únicamente en los puntos autorizados." },
  { bloque: "Gestión ambiental", titulo: "Cambio climático", icono: "planeta",
    intro: "El cambio climático es la modificación sostenida del clima de la Tierra causada por la actividad humana o procesos naturales, que altera patrones de temperatura, precipitaciones y fenómenos extremos. El aumento de emisiones de gases de efecto invernadero (CO₂, CH₄, N₂O) provoca calentamiento global, fenómenos climáticos extremos, escasez de agua y pérdida de biodiversidad.",
    titItems: "¿Cómo contribuimos desde nuestro rol?",
    items: [
      { t: "Eficiencia energética", d: "Apagar luces, monitores, aires acondicionados y equipos que no estén en uso. Aprovechar al máximo la luz natural." },
      { t: "Uso responsable del agua", d: "Reportar de inmediato fugas o goteos en baños y áreas comunes, y evitar el desperdicio durante las labores de limpieza o producción." },
      { t: "Gestión de residuos (3R)", d: "Separar correctamente los residuos en los puntos ecológicos (aprovechables, orgánicos y no aprovechables) y reducir el uso de papel priorizando documentos digitales." }
    ] },

  /* ---------- 9. CALIDAD ---------- */
  { bloque: "Gestión de calidad", titulo: "Sistema de gestión de calidad: gestión documental", icono: "carpeta",
    intro: "Es el conjunto de normas, herramientas y prácticas que utilizamos para crear, organizar, almacenar, consultar y conservar todos los documentos y registros de nuestra empresa de manera segura y ordenada.",
    cita: "Ubicación oficial: Plataforma Microsoft Teams > Carpeta SIG (organizada por procesos).",
    titChips: "Carpetas por proceso:",
    chips: ["Planeación Estratégica (PE)", "Gestión de Proyectos (GP)", "Compras (CO)", "Ventas (VE)", "Administración y Finanzas (AF)", "HSEQ", "Infraestructura (IF)", "Talento Humano (TH)", "Tecnología (IT)", "Comunicaciones"],
    titItems: "Reglas de uso",
    items: [
      { t: "Documentos principales (políticas, manuales, procedimientos)", d: "En formato PDF controlado." },
      { t: "Documentos asociados (formatos y anexos)", d: "En archivo nativo editable para generar registros de la operación." },
      { t: "Usa siempre documentos vigentes", d: "Antes de llenar un formato o seguir un instructivo, asegúrate de descargarlo desde nuestro SIG. Nunca uses copias impresas antiguas o archivos guardados de hace meses, ya que pueden estar desactualizados." },
      { t: "Diligencia los registros correctamente", d: "Los formatos son la prueba de nuestro trabajo. Llénalos de forma completa, clara, sin tachones y en los tiempos establecidos." },
      { t: "Cuida la confidencialidad", d: "La información de la empresa, clientes y colaboradores es valiosa. No compartas documentos internos con personas externas sin autorización y protege tus claves de acceso." },
      { t: "Cero papel innecesario", d: "Prioriza el archivo y la consulta digital. Imprime únicamente cuando sea estrictamente necesario para apoyar nuestro compromiso ambiental." }
    ] },
  { bloque: "Gestión de calidad", titulo: "Almacenamiento de registros por proceso", icono: "nube",
    items: [
      { t: "SAP ERP", d: "Administración y Finanzas, Compras, Ventas, Gestión de Proyectos" },
      { t: "Salesforce", d: "Ventas" },
      { t: "SharePoint", d: "Gestión de Proyectos (\"Casos de soporte\")" },
      { t: "OneDrive", d: "Planeación Estratégica, Administración y Finanzas, HSEQ, Talento Humano, Infraestructura, Gestión de Proyectos, Compras, Ventas" },
      { t: "Server 2021", d: "Gestión de Proyectos" }
    ] },

  /* ---------- 10. CIERRE ---------- */
  { bloque: "Cierre", titulo: "Nuestro compromiso diario en HSEQ", icono: "check",
    items: [
      { t: "", d: "Conocer y aplicar la Política Integral y los procedimientos de tu proceso." },
      { t: "", d: "Usar y cuidar correctamente los elementos de protección personal asignados." },
      { t: "", d: "Reportar de inmediato actos inseguros, condiciones inseguras, incidentes o accidentes." },
      { t: "", d: "Cumplir los protocolos HSEQ tanto en Process Solutions como en las sedes de nuestros clientes." },
      { t: "", d: "Contribuir al ahorro de recursos y a la correcta separación de residuos." }
    ] },
  { bloque: "Cierre", titulo: "¡Gracias por tu participación!", icono: "estrella", final: true,
    cita: "En cada decisión que tomamos por la seguridad, la calidad y el medio ambiente, construimos un futuro más seguro y sostenible para todos." }
];

/* ============================================================
   DATOS DE LOS COMPONENTES GRÁFICOS
   Logos de clientes: guarde cada logo como PNG en img/clientes/
   con el nombre indicado en "logo" (ej. img/clientes/ecopetrol.png).
   Si el archivo no existe, se muestra el nombre del cliente.
   ============================================================ */
window.PS_DATOS = {
  clientes: [
    { n: "Cenit", s: "Transporte de hidrocarburos", logo: "cenit" },
    { n: "Esenttia", s: "Petroquímica", logo: "esenttia" },
    { n: "Frontera Energy", s: "Exploración y producción", logo: "frontera" },
    { n: "Hocol", s: "Exploración y producción", logo: "hocol" },
    { n: "Yara", s: "Fertilizantes", logo: "yara" },
    { n: "GeoPark", s: "Exploración y producción", logo: "geopark" },
    { n: "Ecopetrol", s: "Energía e hidrocarburos", logo: "ecopetrol" },
    { n: "Canacol Energy", s: "Gas natural", logo: "canacol" },
    { n: "ODL", s: "Oleoducto de los Llanos", logo: "odl" },
    { n: "EPM", s: "Servicios públicos", logo: "epm" }
  ],
  acreditaciones: [
    { t: "ISO 9001:2015", s: "Sistema de Gestión de la Calidad", d: "" },
    { t: "ISO 14001:2015", s: "Sistema de Gestión Ambiental", d: "" },
    { t: "ISO 45001:2018", s: "Sistema de Gestión de Seguridad y Salud en el Trabajo", d: "" },
    { t: "Honeywell Platinum Channel Partner", s: "Alianza", d: "Distribuidor autorizado de productos de automatización industrial en Colombia" }
  ],
  mapa: {
    estrategico: ["Planeación Estratégica"],
    misionales: ["Ventas", "Compras", "Gestión de Proyectos"],
    soporte: ["Comunicaciones y Mercadeo (CM)", "HSEQ", "Infraestructura", "Administración y Financiero", "Talento Humano"]
  },
  phva: [
    { l: "P", t: "Planear", d: "Definir metas, métodos y controles de riesgos; motivar y capacitar." },
    { l: "H", t: "Hacer", d: "Ejecutar todo lo planteado según los procedimientos." },
    { l: "V", t: "Verificar", d: "Medir indicadores, analizar resultados e identificar oportunidades de mejora." },
    { l: "A", t: "Actuar", d: "Eliminar no conformidades mediante acciones correctivas y planes de mejora." }
  ],
  residuos: [
    { color: "blanca", t: "Caneca blanca", s: "Residuos aprovechables", d: "Plástico, cartón, vidrio, papel y metales (limpios y secos)." },
    { color: "verde", t: "Caneca verde", s: "Residuos orgánicos aprovechables", d: "Restos de comida y desechos agrícolas." },
    { color: "negra", t: "Caneca negra", s: "Residuos no aprovechables", d: "Papel higiénico, servilletas, tapabocas, papeles y cartones contaminados con comida, empaques metalizados." }
  ]
};
