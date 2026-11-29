export type AnatomicalStageId =
  | 'skin'
  | 'blood'
  | 'liver'
  | 'kidney'
  | 'extrarenal'
  | 'target';

export interface ReactionDiagramStep {
  label: string;
  sublabel?: string;
  role: 'substrate' | 'enzyme' | 'product';
}

export interface AnatomicalStageBlock {
  heading: string;
  points: string[];
}

export interface AnatomicalMetabolismStage {
  id: AnatomicalStageId;
  stepNumber: string;
  number: number;
  organLabel: string;
  shortTitle: string;
  pathwayTypeLabel: string;
  chemicalFormTag: string;
  chemicalFormVariant: 'precursor' | 'circulating' | 'hormone' | 'extrarenal';
  metabolicFunction: string;
  anatomicalLocation: string;
  substrate: string;
  enzyme: string;
  product: string;
  biochemicalFormula: string;
  reactionDiagram: ReactionDiagramStep[];
  regulationMechanism: string;
  clinicalImportance: string;
  keyTakeaway: string;
  deepBlocks: AnatomicalStageBlock[];
}

export interface HormoneScenario {
  id: string;
  label: string;
  triggerSummary: string;
  calciumState: 'low' | 'normal' | 'high';
  phosphateState: 'low' | 'normal' | 'high';
  pthState: 'up' | 'down' | 'balanced';
  pthEffect: string;
  fgf23State: 'up' | 'down' | 'balanced';
  fgf23Effect: string;
  cyp27b1Direction: 'up' | 'down' | 'balanced';
  cyp27b1Label: string;
  cyp24a1Direction: 'up' | 'down' | 'balanced';
  cyp24a1Label: string;
  calcitriolDirection: 'up' | 'down' | 'balanced';
  calcitriolNetEffect: string;
  feedbackMechanism: string;
}

export type RegulatorId =
  | 'pth'
  | 'fgf23'
  | 'calcium'
  | 'phosphate'
  | 'calcitriol_reg'
  | 'cyp27b1_reg'
  | 'cyp24a1_reg';

export interface RegulatorFactor {
  id: RegulatorId;
  name: string;
  shortLabel: string;
  roleType: string;
  effectOnCyp27b1: string;
  effectOnCyp24a1: string;
  mechanism: string;
}

export interface MetaboliteComparisonCard {
  id: 'd3' | 'calcidiol' | 'calcitriol';
  name: string;
  chemicalSymbol: string;
  classification: string;
  variant: 'precursor' | 'circulating' | 'hormone';
  origin: string;
  formationSite: string;
  biologicalFunction: string;
  clinicalRelevance: string;
  clarificationNote: string;
}

export interface GlossaryEntry {
  term: string;
  fullName: string;
  category: string;
  definition: string;
}

export interface MetabolismQuizQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const ANATOMICAL_METABOLISM_STAGES: AnatomicalMetabolismStage[] = [
  {
    id: 'skin',
    stepNumber: '01',
    number: 1,
    organLabel: 'Piel',
    shortTitle: 'Síntesis cutánea',
    pathwayTypeLabel: 'Síntesis cutánea',
    chemicalFormTag: 'Forma precursora · Colecalciferol (Vitamina D₃)',
    chemicalFormVariant: 'precursor',
    metabolicFunction:
      'Conversión fotoquímica no enzimática del precursor lipídico epidérmico en previtamina D₃ e isomerización térmica hacia colecalciferol (vitamina D₃).',
    anatomicalLocation:
      'Epidermis (estratos basal y espinoso de los queratinocitos) y paso posterior a capilares de la dermis.',
    substrate: '7-dehidrocolesterol (provitamina D₃)',
    enzyme: 'Reacción fotoquímica UVB (290–315 nm) + isomerización térmica (sin enzima CYP)',
    product: 'Previtamina D₃ → Colecalciferol (Vitamina D₃)',
    biochemicalFormula:
      '7-dehidrocolesterol + hν (UVB 290–315 nm) → Previtamina D₃ → ΔT (37 °C) → Colecalciferol (D₃)',
    reactionDiagram: [
      {
        label: '7-DEHIDROCOLESTEROL',
        sublabel: 'Provitamina D₃ en membranas epidérmicas',
        role: 'substrate',
      },
      {
        label: 'Radiación UVB (290–315 nm) + Isomerización térmica',
        sublabel: 'Fotólisis del anillo B → Previtamina D₃ → calor corporal',
        role: 'enzyme',
      },
      {
        label: 'COLECALCIFEROL (VITAMINA D₃)',
        sublabel: 'Precursor liposoluble liberado hacia la circulación',
        role: 'product',
      },
    ],
    regulationMechanism:
      'Autorregulación fotobiológica: la exposición UVB prolongada isomeriza el exceso de previtamina D₃ y de D₃ hacia fotoproductos inertes (lumisterol, taquisterol y suprasteroles), evitando intoxicación solar.',
    clinicalImportance:
      'La vitamina D₃ recién sintetizada (igual que la D₂ o D₃ ingerida) carece de actividad hormonal directa relevante; su producción depende de latitud, estación, hora solar, melanina, edad, vestimenta y fotoprotectores.',
    keyTakeaway:
      'La epidermis sintetiza colecalciferol (D₃) mediante fotones UVB sin enzimas CYP y dispone de fotodegradación protectora para impedir toxicidad por exposición solar.',
    deepBlocks: [
      {
        heading: 'Secuencia fotoquímica e isomerización térmica',
        points: [
          'Las membranas de queratinocitos basales y espinosos contienen 7-dehidrocolesterol (provitamina D₃), intermediario de la síntesis de colesterol.',
          'Los fotones UVB (290–315 nm) escinden el enlace C9–C10 del anillo B formando previtamina D₃.',
          'A temperatura corporal, la previtamina D₃ se isomeriza espontáneamente durante varias horas hasta colecalciferol (vitamina D₃), que difunde a la red capilar dérmica.',
        ],
      },
      {
        heading: 'Factores moduladores y fotodegradación protectora',
        points: [
          'Ángulo cenital solar (latitud >35°, invierno, primeras/últimas horas del día): aumenta la absorción atmosférica de UVB por el ozono.',
          'Melanina epidérmica (fototipos V–VI), edad avanzada (menor reserva de 7-dehidrocolesterol), cristales, vestimenta y filtros solares reducen la fotoconversión.',
          'La radiación UVB continua desvía el exceso de previtamina D₃ y D₃ hacia isómeros biológicamente inertes (lumisterol y taquisterol), previniendo hipervitaminosis D solar.',
        ],
      },
    ],
  },
  {
    id: 'blood',
    stepNumber: '02',
    number: 2,
    organLabel: 'Sangre y DBP',
    shortTitle: 'Transporte plasmático',
    pathwayTypeLabel: 'Transporte circulante',
    chemicalFormTag: 'Complejo lipoproteico circulante · D₃ / 25(OH)D + DBP',
    chemicalFormVariant: 'precursor',
    metabolicFunction:
      'Solubilización, estabilización sérica y distribución sistémica de vitamina D₃/D₂ y sus metabolitos hacia hígado, riñón y tejidos periféricos.',
    anatomicalLocation:
      'Torrente sanguíneo sistémico (y vía quilomicrones linfáticos tras absorción intestinal de D₂/D₃ dietética).',
    substrate: 'Colecalciferol (D₃), Ergocalciferol (D₂) y 25(OH)D recién formada',
    enzyme: 'Unión proteica de alta afinidad a DBP (Vitamin D Binding Protein) y albúmina',
    product: 'Complejos circulantes DBP–Vitamina D y DBP–25(OH)D (vs. fracción libre < 1%)',
    biochemicalFormula:
      'Vitamina D₃ / 25(OH)D + DBP (~85–90%) + Albúmina (~10–15%) ⇌ Fracción libre (< 1%)',
    reactionDiagram: [
      {
        label: 'VITAMINA D₃ CUTÁNEA / D₂–D₃ EN QUILOMICRONES',
        sublabel: 'Secosteroide lipofílico insoluble en medio acuoso',
        role: 'substrate',
      },
      {
        label: 'Proteína transportadora DBP + Albúmina plasmática',
        sublabel: 'Acoplamiento de alta afinidad (~85–90% unido a DBP)',
        role: 'enzyme',
      },
      {
        label: 'RESERVORIO PLASMÁTICO ESTABLE DIRIGIDO',
        sublabel: 'Entrega al parénquima hepático y filtración/captación renal',
        role: 'product',
      },
    ],
    regulationMechanism:
      'La DBP amortigua fluctuaciones rápidas de aporte cutáneo o dietético, prolonga la vida media de 25(OH)D a varias semanas y regula el equilibrio entre fracción unida y fracción libre biodisponible.',
    clinicalImportance:
      'Aproximadamente 85–90% de la 25(OH)D circula unida a DBP, 10–15% a albúmina y <1% en forma libre. Variaciones fisiológicas o clínicas en DBP (embarazo, hepatopatía, síndrome nefrótico) alteran la 25(OH)D total sin reflejar cambios idénticos de la fracción libre.',
    keyTakeaway:
      'La proteína transportadora DBP solubiliza los metabolitos secosteroideos en sangre, prolonga su semivida y media su entrega al hígado y al túbulo renal.',
    deepBlocks: [
      {
        heading: 'Transporte plasmático y absorción digestiva',
        points: [
          'La vitamina D₃ de origen epidérmico pasa directamente a capilares dérmicos unida a DBP.',
          'La vitamina D₂ y D₃ dietéticas se incorporan en micelas intestinales dependientes de sales biliares, viajan en quilomicrones por la linfa y alcanzan la circulación venosa y hepática.',
        ],
      },
      {
        heading: 'Fracción unida frente a fracción libre',
        points: [
          'La mayor parte de los metabolitos circulantes viaja unida con alta afinidad a DBP (85–90%) y con menor afinidad a albúmina (10–15%).',
          'Menos del 1% circula como fracción libre no ligada; en tejidos extrarrenales sin endocitosis por megalina, la fracción libre o biodisponible (libre + albúmina) facilita la difusión celular.',
        ],
      },
    ],
  },
  {
    id: 'liver',
    stepNumber: '03',
    number: 3,
    organLabel: 'Hígado',
    shortTitle: '25-Hidroxilación hepática',
    pathwayTypeLabel: 'Hidroxilación hepática',
    chemicalFormTag: 'Metabolito circulante y biomarcador clínico · 25(OH)D',
    chemicalFormVariant: 'circulating',
    metabolicFunction:
      'Primera hidroxilación metabólica en el carbono 25 para convertir el precursor inactivo en el principal metabolito circulante de reserva.',
    anatomicalLocation: 'Hepatocitos (retículo endoplásmico microsomal hepático).',
    substrate: 'Colecalciferol (D₃) o Ergocalciferol (D₂)',
    enzyme: 'CYP2R1 (25-hidroxilasa microsomal principal)',
    product: '25-hidroxivitamina D [25(OH)D · Calcidiol]',
    biochemicalFormula:
      'Colecalciferol (D₃) + O₂ + NADPH —[CYP2R1]→ 25-hidroxivitamina D [25(OH)D · Calcidiol]',
    reactionDiagram: [
      {
        label: 'COLECALCIFEROL (D₃)',
        sublabel: 'Prohormona procedente de piel o dieta',
        role: 'substrate',
      },
      {
        label: 'CYP2R1',
        sublabel: '25-hidroxilasa microsomal hepática',
        role: 'enzyme',
      },
      {
        label: '25-HIDROXIVITAMINA D [25(OH)D] · CALCIDIOL',
        sublabel: 'Principal metabolito circulante y marcador clínico estándar',
        role: 'product',
      },
    ],
    regulationMechanism:
      'Conversión dependiente principalmente de la disponibilidad de sustrato (vitamina D₂/D₃), con retroalimentación negativa mucho menos estricta que la hidroxilación renal; por ello refleja fielmente las reservas acumuladas.',
    clinicalImportance:
      'El calcidiol [25(OH)D] es el biomarcador utilizado habitualmente en laboratorio para evaluar el estado nutricional/reservas de vitamina D (1 ng/mL = 2.496 nmol/L). NO es la hormona activa final.',
    keyTakeaway:
      'La enzima hepática CYP2R1 cataliza la 25-hidroxilación generando calcidiol [25(OH)D], el parámetro bioquímico estándar para valorar las reservas de vitamina D.',
    deepBlocks: [
      {
        heading: 'Catálisis microsomal en posición 25',
        points: [
          'En los hepatocitos, la enzima microsomal CYP2R1 (25-hidroxilasa principal) introduce un grupo –OH en el carbono 25 del colecalciferol (D₃) y ergocalciferol (D₂).',
          'Al tener una regulación negativa débil, el incremento de vitamina D disponible se traduce proporcionalmente en mayor síntesis de 25(OH)D.',
        ],
      },
      {
        heading: 'Por qué 25(OH)D es el biomarcador clínico estándar',
        points: [
          'Combina la exposición solar endógena y la ingesta dietética/suplementaria.',
          'Presenta concentraciones séricas nanomolares (mucho mayores que el calcitriol) y vida media de 2–3 semanas gracias a su alta afinidad por DBP.',
          'Diferenciación clave: medir 25(OH)D evalúa disponibilidad/reservas; medir 1,25(OH)₂D evalúa únicamente regulación endocrina en indicaciones seleccionadas.',
        ],
      },
    ],
  },
  {
    id: 'kidney',
    stepNumber: '04',
    number: 4,
    organLabel: 'Riñones',
    shortTitle: 'Activación renal (1α-hidroxilación)',
    pathwayTypeLabel: 'Activación renal',
    chemicalFormTag: 'Hormona esteroidea activa · 1,25(OH)₂D (Calcitriol)',
    chemicalFormVariant: 'hormone',
    metabolicFunction:
      'Segunda hidroxilación en posición C1α que genera la hormona esteroidea biológicamente activa con función endocrina sistémica.',
    anatomicalLocation:
      'Mitocondrias de las células del túbulo contorneado proximal renal (tras endocitosis del complejo 25(OH)D–DBP mediada por megalina y cubilina).',
    substrate: '25-hidroxivitamina D [25(OH)D · Calcidiol]',
    enzyme: 'CYP27B1 (1α-hidroxilasa mitocondrial)',
    product: '1α,25-dihidroxivitamina D [1,25(OH)₂D · Calcitriol]',
    biochemicalFormula:
      '25(OH)D [Calcidiol] + O₂ + NADPH —[CYP27B1]→ 1,25(OH)₂D [Calcitriol]',
    reactionDiagram: [
      {
        label: '25-HIDROXIVITAMINA D [25(OH)D]',
        sublabel: 'Complejo captado vía megalina/cubilina tubular',
        role: 'substrate',
      },
      {
        label: 'CYP27B1',
        sublabel: '1α-hidroxilasa mitocondrial del túbulo proximal',
        role: 'enzyme',
      },
      {
        label: '1,25-DIHIDROXIVITAMINA D [1,25(OH)₂D] · CALCITRIOL',
        sublabel: 'Hormona esteroidea activa con función endocrina',
        role: 'product',
      },
    ],
    regulationMechanism:
      'Control hormonal estricto: estimulada por PTH y por hipocalcemia/hipofosfatemia; inhibida por FGF23, hipercalcemia, hiperfosfatemia y por retroalimentación negativa directa del propio calcitriol (que reprime CYP27B1 e induce CYP24A1).',
    clinicalImportance:
      'El calcitriol tiene vida media corta (horas) y concentraciones picomolares. En deficiencia de 25(OH)D, la elevación de PTH puede mantener 1,25(OH)₂D normal o alta, por lo que no debe usarse como prueba rutinaria de deficiencia nutricional; en enfermedad renal crónica cae su producción.',
    keyTakeaway:
      'El túbulo proximal renal actúa como órgano endocrino: CYP27B1 transforma 25(OH)D en calcitriol bajo el control preciso de PTH, FGF23, calcio y fósforo.',
    deepBlocks: [
      {
        heading: 'Captación tubular y síntesis de calcitriol',
        points: [
          'El complejo 25(OH)D–DBP filtrado en el glomérulo es recuperado en el túbulo proximal por endocitosis dependiente de megalina y cubilina.',
          'La enzima mitocondrial CYP27B1 (1α-hidroxilasa) añade un segundo grupo hidroxilo en C1α, originando 1,25(OH)₂D (calcitriol).',
        ],
      },
      {
        heading: 'Regulación endocrina y repercusión clínica',
        points: [
          'La PTH (elevada en hipocalcemia) induce CYP27B1 y frena CYP24A1; el FGF23 (elevado ante sobrecarga de fósforo o exceso de calcitriol) inhibe CYP27B1 e induce CYP24A1.',
          'La pérdida de masa tubular funcional en la enfermedad renal crónica reduce la 1α-hidroxilación endocrina, contribuyendo a hipocalcemia e hiperparatiroidismo secundario.',
        ],
      },
    ],
  },
  {
    id: 'extrarenal',
    stepNumber: '05',
    number: 5,
    organLabel: 'Tejidos extrarrenales',
    shortTitle: 'Activación local e inmunidad',
    pathwayTypeLabel: 'Activación extrarrenal',
    chemicalFormTag: 'Señalización autocrina/paracrina · Calcitriol local',
    chemicalFormVariant: 'extrarenal',
    metabolicFunction:
      'Producción intracelular y microambiental de calcitriol para modular funciones inmunitarias y epiteliales sin depender de la regulación mineral sistémica.',
    anatomicalLocation:
      'Monocitos, macrófagos, células dendríticas, linfocitos activados, queratinocitos, placenta y otros epitelios.',
    substrate: '25(OH)D circulante (disponible según concentración sérica)',
    enzyme: 'CYP27B1 extrarrenal inducible por señales inmunológicas',
    product: '1,25(OH)₂D local (acción autocrina y paracrina)',
    biochemicalFormula:
      '25(OH)D + Señales inmunes (TLR / IFN-γ) —[CYP27B1 local]→ 1,25(OH)₂D (VDR intracelular / paracrino)',
    reactionDiagram: [
      {
        label: '25(OH)D CIRCULANTE',
        sublabel: 'Sustrato cuya disponibilidad limita la síntesis local',
        role: 'substrate',
      },
      {
        label: 'CYP27B1 EXTRARRENAL',
        sublabel: 'Inducida por receptores TLR y citoquinas (p. ej. IFN-γ)',
        role: 'enzyme',
      },
      {
        label: 'CALCITRIOL LOCAL (AUTOCRINO / PARACRINO)',
        sublabel: 'Modulación de inmunidad innata y adaptativa vía VDR',
        role: 'product',
      },
    ],
    regulationMechanism:
      'A diferencia del riñón, la CYP27B1 de macrófagos y células dendríticas NO está controlada por PTH ni FGF23; responde a estímulos inmunitarios (patógenos vía TLR, IFN-γ) y depende estrechamente de la concentración disponible de 25(OH)D.',
    clinicalImportance:
      'Explica la relación mecanística con inmunidad innata (péptidos antimicrobianos como catelicidina) y adaptativa (atenuación de Th1/Th17 y soporte a Treg), así como la hipercalcemia en granulomatosis activas (ej. sarcoidosis) por exceso no frenado de CYP27B1 macrofágica.',
    keyTakeaway:
      'Células inmunitarias y epitelios expresan CYP27B1 local para generar calcitriol autocrino/paracrino bajo estímulos inmunológicos y no bajo el eje PTH–calcio.',
    deepBlocks: [
      {
        heading: 'Diferencia frente a la activación renal endocrina',
        points: [
          'En el riñón, CYP27B1 mantiene la homeostasis sistémica de Ca²⁺ y fósforo bajo control de PTH y FGF23.',
          'En monocitos, macrófagos y células dendríticas, CYP27B1 es activada por señales de infección o inflamación (receptores tipo Toll, IFN-γ) y carece de freno por PTH, actuando de modo autocrino (misma célula) o paracrino (células inmunes vecinas).',
        ],
      },
      {
        heading: 'Inmunidad innata, adaptativa y rigor clínico',
        points: [
          'Inmunidad innata: el calcitriol intracelular unido a VDR promueve la transcripción de péptidos antimicrobianos (catelicidina, defensinas) y modula la respuesta macrofágica.',
          'Inmunidad adaptativa: modula la maduración de células dendríticas y favorece perfiles reguladores (Treg) frente a respuestas proinflamatorias Th1/Th17 en estudios experimentales.',
          'Rigor clínico: en enfermedades autoinmunes y reumatológicas debe distinguirse siempre entre plausibilidad biológica/asociaciones observacionales y eficacia demostrada en ensayos clínicos aleatorizados.',
        ],
      },
    ],
  },
  {
    id: 'target',
    stepNumber: '06',
    number: 6,
    organLabel: 'Célula diana',
    shortTitle: 'Receptor VDR, acción génica y catabolismo',
    pathwayTypeLabel: 'Acción celular',
    chemicalFormTag: 'Complejo nuclear VDR–RXR–VDRE · Catabolismo CYP24A1',
    chemicalFormVariant: 'hormone',
    metabolicFunction:
      'Regulación transcripcional de genes diana mediante el heterodímero nuclear VDR–RXR y degradación oxidativa controlada para finalizar la señal hormonal.',
    anatomicalLocation:
      'Núcleo y mitocondrias de enterocitos, osteoblastos/osteocitos, túbulo renal, paratiroides y células inmunitarias.',
    substrate: '1,25(OH)₂D (calcitriol) y receptor nuclear VDR + RXR',
    enzyme: 'Complejo transcripcional VDR–RXR sobre VDRE · Inactivación por CYP24A1 (24-hidroxilasa)',
    product: 'Expresión génica (TRPV6, calbindina, etc.) · Catabolismo hacia ácido calcitroico',
    biochemicalFormula:
      '1,25(OH)₂D + VDR + RXR → VDRE (ADN) → Transcripción génica / [CYP24A1] → Ácido calcitroico',
    reactionDiagram: [
      {
        label: '1,25(OH)₂D + RECEPTOR NUCLEAR VDR',
        sublabel: 'Entrada intracelular y unión de alta afinidad al ligando',
        role: 'substrate',
      },
      {
        label: 'Heterodímero VDR–RXR acoplado a VDRE (ADN)',
        sublabel: 'Reclutamiento de coactivadores y transcripción génica',
        role: 'enzyme',
      },
      {
        label: 'RESPUESTA BIOLÓGICA + INDUCCIÓN DE CYP24A1',
        sublabel: 'Homeostasis Ca²⁺/PO₄³⁻, inmunomodulación y degradación a ácido calcitroico',
        role: 'product',
      },
    ],
    regulationMechanism:
      'El propio complejo 1,25(OH)₂D–VDR–RXR induce potentemente la transcripción del gen CYP24A1, asegurando su autoinactivación hacia 1,24,25(OH)₃D y ácido calcitroico hidrosoluble excretado por vía biliar.',
    clinicalImportance:
      'Media la absorción intestinal activa de calcio (TRPV6, calbindina, PMCA1b) y fósforo, la mineralización ósea y el freno de PTH. Inductores de PXR (anticonvulsivos, rifampicina, glucocorticoides crónicos) aceleran el catabolismo vía CYP24A1/CYP3A4.',
    keyTakeaway:
      'El calcitriol ejerce sus acciones biológicas acoplándose al heterodímero VDR–RXR sobre secuencias VDRE del ADN e induce simultáneamente CYP24A1 para evitar exceso hormonal.',
    deepBlocks: [
      {
        heading: 'Mecanismo genómico VDR–RXR–VDRE',
        points: [
          'El calcitriol ingresa a la célula diana y se une al receptor nuclear de vitamina D (VDR).',
          'El complejo VDR–calcitriol forma un heterodímero con el receptor retinoide X (RXR) que se une a secuencias específicas del ADN llamadas elementos de respuesta a vitamina D (VDRE).',
          'Modula la transcripción de genes clave en absorción intestinal de Ca²⁺ (TRPV6, calbindina, PMCA1b), remodelado óseo, supresión de PTH e inmunomodulación.',
        ],
      },
      {
        heading: 'Catabolismo oxidativo por CYP24A1',
        points: [
          'La 24-hidroxilasa mitocondrial (CYP24A1) hidroxila tanto a 25(OH)D (→ 24,25(OH)₂D) como a 1,25(OH)₂D (→ 1,24,25(OH)₃D).',
          'Las oxidaciones sucesivas generan ácido calcitroico hidrosoluble, que se excreta por la bilis cerrando el ciclo metabólico.',
        ],
      },
    ],
  },
];

export const HORMONE_SCENARIOS: HormoneScenario[] = [
  {
    id: 'hypocalcemia',
    label: 'Hipocalcemia / PTH elevada',
    triggerSummary:
      'Descenso del calcio sérico detectado por el receptor sensor de calcio (CaSR) paratiroideo.',
    calciumState: 'low',
    phosphateState: 'normal',
    pthState: 'up',
    pthEffect: 'PTH ↑ elevada',
    fgf23State: 'down',
    fgf23Effect: 'FGF23 ↓ bajo o basal',
    cyp27b1Direction: 'up',
    cyp27b1Label: 'CYP27B1 inducida (↑ activación renal)',
    cyp24a1Direction: 'down',
    cyp24a1Label: 'CYP24A1 suprimida (↓ degradación)',
    calcitriolDirection: 'up',
    calcitriolNetEffect:
      'Aumento neto de 1,25(OH)₂D (calcitriol) para elevar la absorción intestinal de Ca²⁺ y restaurar la calcemia.',
    feedbackMechanism:
      'Cuando el calcio sérico se normaliza y sube el calcitriol, ambos frenan la secreción de PTH y cierran el bucle de retroalimentación negativa.',
  },
  {
    id: 'hyperphosphatemia',
    label: 'Sobrecarga de fósforo / FGF23 elevado',
    triggerSummary:
      'Aumento del fósforo sérico que estimula la secreción osteocítica de FGF23.',
    calciumState: 'normal',
    phosphateState: 'high',
    pthState: 'balanced',
    pthEffect: 'PTH variable según calcemia',
    fgf23State: 'up',
    fgf23Effect: 'FGF23 ↑ elevado',
    cyp27b1Direction: 'down',
    cyp27b1Label: 'CYP27B1 inhibida (↓ síntesis de calcitriol)',
    cyp24a1Direction: 'up',
    cyp24a1Label: 'CYP24A1 inducida (↑ catabolismo)',
    calcitriolDirection: 'down',
    calcitriolNetEffect:
      'Disminución neta de 1,25(OH)₂D para reducir la absorción intestinal de fósforo y calcio mientras FGF23 promueve la excreción renal de fosfato.',
    feedbackMechanism:
      'El descenso de 1,25(OH)₂D evita agravar la hiperfosfatemia y las calcificaciones extraesqueléticas.',
  },
  {
    id: 'calcitriol_excess',
    label: 'Calcitriol elevado (Retroalimentación negativa)',
    triggerSummary:
      'Concentraciones altas de 1,25(OH)₂D o tendencia a hipercalcemia.',
    calciumState: 'high',
    phosphateState: 'normal',
    pthState: 'down',
    pthEffect: 'PTH ↓ suprimida por calcitriol y Ca²⁺',
    fgf23State: 'up',
    fgf23Effect: 'FGF23 ↑ estimulado por calcitriol',
    cyp27b1Direction: 'down',
    cyp27b1Label: 'CYP27B1 fuertemente reprimida (↓)',
    cyp24a1Direction: 'up',
    cyp24a1Label: 'CYP24A1 altamente inducida (↑)',
    calcitriolDirection: 'down',
    calcitriolNetEffect:
      'Freno rápido de nueva síntesis y aceleración del catabolismo hacia ácido calcitroico inactivo.',
    feedbackMechanism:
      'Doble retroalimentación negativa clásica: el calcitriol inhibe directamente su enzima sintética (CYP27B1), reprime la PTH y activa su propia enzima degradativa (CYP24A1).',
  },
  {
    id: 'equilibrium',
    label: 'Equilibrio mineral basal',
    triggerSummary:
      'Calcio y fósforo séricos en rango fisiológico con reserva suficiente de 25(OH)D.',
    calciumState: 'normal',
    phosphateState: 'normal',
    pthState: 'balanced',
    pthEffect: 'PTH en tono basal normal',
    fgf23State: 'balanced',
    fgf23Effect: 'FGF23 en tono basal normal',
    cyp27b1Direction: 'balanced',
    cyp27b1Label: 'CYP27B1 en actividad basal controlada',
    cyp24a1Direction: 'balanced',
    cyp24a1Label: 'CYP24A1 en recambio basal equilibrado',
    calcitriolDirection: 'balanced',
    calcitriolNetEffect:
      'Producción hormonal estable ajustada exactamente a las demandas de absorción intestinal y remodelado óseo.',
    feedbackMechanism:
      'El eje PTH–FGF23–Calcitriol mantiene la calcemia estrechamente regulada aun con variaciones diarias de ingesta o exposición solar.',
  },
];

export const REGULATOR_FACTORS: RegulatorFactor[] = [
  {
    id: 'pth',
    name: 'PTH (Hormona paratiroidea)',
    shortLabel: 'PTH',
    roleType: 'Estimulador endocrino principal',
    effectOnCyp27b1: 'Induce transcripcionalmente CYP27B1 (↑)',
    effectOnCyp24a1: 'Suprime la estabilidad/expresión de CYP24A1 (↓)',
    mechanism:
      'Secretada por las glándulas paratiroides ante hipocalcemia; eleva rápidamente la producción renal de calcitriol.',
  },
  {
    id: 'fgf23',
    name: 'FGF23 (Factor de crecimiento fibroblástico 23)',
    shortLabel: 'FGF23',
    roleType: 'Inhibidor fosfatúrico óseo',
    effectOnCyp27b1: 'Inhibe CYP27B1 renal (↓)',
    effectOnCyp24a1: 'Induce CYP24A1 renal (↑)',
    mechanism:
      'Producido por osteocitos y osteoblastos ante exceso de fósforo o calcitriol; reduce la síntesis de calcitriol y limita su acumulación.',
  },
  {
    id: 'calcium',
    name: 'Calcio sérico (Ca²⁺)',
    shortLabel: 'Ca²⁺',
    roleType: 'Señal mineral reguladora',
    effectOnCyp27b1: 'Hipocalcemia ↑ CYP27B1 (vía PTH); hipercalcemia ↓ CYP27B1',
    effectOnCyp24a1: 'Hipercalcemia favorece CYP24A1 (↑)',
    mechanism:
      'Actúa principalmente mediante el receptor CaSR paratiroideo modulando la PTH y también de forma directa en el túbulo renal.',
  },
  {
    id: 'phosphate',
    name: 'Fósforo sérico (PO₄³⁻)',
    shortLabel: 'PO₄³⁻',
    roleType: 'Señal mineral reguladora',
    effectOnCyp27b1: 'Hipofosfatemia ↑ CYP27B1; hiperfosfatemia ↓ CYP27B1 (vía FGF23)',
    effectOnCyp24a1: 'Hiperfosfatemia ↑ CYP24A1 vía FGF23',
    mechanism:
      'La restricción de fósforo reduce FGF23 y desinhibe la 1α-hidroxilasa renal para facilitar la absorción intestinal de fosfato.',
  },
  {
    id: 'calcitriol_reg',
    name: 'Calcitriol [1,25(OH)₂D]',
    shortLabel: '1,25(OH)₂D',
    roleType: 'Retroalimentación negativa directa',
    effectOnCyp27b1: 'Reprime CYP27B1 renal (↓) y frena PTH (↓)',
    effectOnCyp24a1: 'Potente inductor directo de CYP24A1 (↑)',
    mechanism:
      'A través del complejo VDR–RXR limita su propia síntesis, estimula FGF23 y acelera su degradación catabólica.',
  },
  {
    id: 'cyp27b1_reg',
    name: 'CYP27B1 (1α-hidroxilasa)',
    shortLabel: 'CYP27B1',
    roleType: 'Enzima limitante de activación',
    effectOnCyp27b1: 'Cataliza 25(OH)D → 1,25(OH)₂D',
    effectOnCyp24a1: 'Contraparte anabólica frente a CYP24A1',
    mechanism:
      'En el riñón responde a regulación endocrina estricta; en macrófagos responde a citoquinas/patógenos sin freno por PTH.',
  },
  {
    id: 'cyp24a1_reg',
    name: 'CYP24A1 (24-hidroxilasa)',
    shortLabel: 'CYP24A1',
    roleType: 'Enzima de catabolismo e inactivación',
    effectOnCyp27b1: 'Compite por el sustrato 25(OH)D',
    effectOnCyp24a1: 'Degrada 25(OH)D y 1,25(OH)₂D a ácido calcitroico',
    mechanism:
      'Previene la hipercalcemia por exceso de calcitriol; su mutación inactivadora produce hipercalcemia infantil idiopática.',
  },
];

export const METABOLITE_COMPARISON: MetaboliteComparisonCard[] = [
  {
    id: 'd3',
    name: 'Colecalciferol',
    chemicalSymbol: 'Vitamina D₃',
    classification: 'Precursor secosteroideo (prohormona inicial)',
    variant: 'precursor',
    origin:
      'Síntesis cutánea endógena a partir de 7-dehidrocolesterol por radiación UVB (290–315 nm) o aporte dietético/suplementación (pescados grasos, yema, fortificados).',
    formationSite: 'Epidermis (o absorción intestinal vía quilomicrones)',
    biologicalFunction:
      'Sustrato inicial sin actividad hormonal directa relevante; debe ser transportado al hígado unido a DBP para su 25-hidroxilación.',
    clinicalRelevance:
      'Forma habitualmente utilizada en suplementación nutricional junto con ergocalciferol (D₂). No refleja por sí sola el estatus estable en laboratorio rutinario.',
    clarificationNote: 'Requiere dos hidroxilaciones posteriores para ejercer efecto hormonal.',
  },
  {
    id: 'calcidiol',
    name: 'Calcidiol',
    chemicalSymbol: '25(OH)D · 25-hidroxivitamina D',
    classification: 'Principal metabolito circulante y reserva sistémica',
    variant: 'circulating',
    origin: '25-hidroxilación de vitamina D₂ o D₃ catalizada por la enzima CYP2R1.',
    formationSite: 'Hígado (hepatocitos)',
    biologicalFunction:
      'Reserva circulante estable con alta afinidad por DBP y vida media de semanas; sirve como sustrato directo para la 1α-hidroxilación renal y extrarrenal.',
    clinicalRelevance:
      'Biomarcador estándar de laboratorio para evaluar el estado de vitamina D (ej. criterios NASEM/IOM 2011: <12, 12–20, 20–50 ng/mL; conversión 1 ng/mL = 2.496 nmol/L).',
    clarificationNote: 'No es la hormona activa final, sino la medida de disponibilidad sistémica.',
  },
  {
    id: 'calcitriol',
    name: 'Calcitriol',
    chemicalSymbol: '1,25(OH)₂D · 1α,25-dihidroxivitamina D',
    classification: 'Hormona esteroidea biológicamente activa',
    variant: 'hormone',
    origin: '1α-hidroxilación de 25(OH)D catalizada por la enzima CYP27B1.',
    formationSite: 'Riñón (función endocrina) y tejidos extrarrenales/inmunitarios (función local)',
    biologicalFunction:
      'Ligando de alta afinidad del receptor nuclear VDR; forma el complejo VDR–RXR sobre elementos VDRE para regular homeostasis de Ca²⁺/fósforo y respuesta inmune.',
    clinicalRelevance:
      'Vida media corta (horas) y regulación estrecha por PTH/FGF23. NO debe usarse como prueba de rutina para evaluar deficiencia nutricional de vitamina D, pues puede permanecer normal o elevada por hiperparatiroidismo secundario.',
    clarificationNote:
      'Útil únicamente en indicaciones médicas específicas (ej. ERC, trastornos del metabolismo mineral o granulomatosis).',
  },
];

export const SCIENTIFIC_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'CYP2R1',
    fullName: 'Vitamina D 25-hidroxilasa microsomal',
    category: 'Enzima hepática',
    definition:
      'Principal enzima hepática responsable de hidroxilar el colecalciferol (D₃) y ergocalciferol (D₂) en el carbono 25 para producir 25(OH)D (calcidiol).',
  },
  {
    term: 'CYP27B1',
    fullName: '25-hidroxivitamina D 1α-hidroxilasa mitocondrial',
    category: 'Enzima activadora',
    definition:
      'Enzima que convierte el calcidiol [25(OH)D] en la hormona activa calcitriol [1,25(OH)₂D]. En el riñón está regulada por PTH y FGF23; en macrófagos responde a señales inmunológicas.',
  },
  {
    term: 'CYP24A1',
    fullName: '1,25-dihidroxivitamina D 24-hidroxilasa mitocondrial',
    category: 'Enzima catabólica',
    definition:
      'Enzima inducible por calcitriol y FGF23 encargada de iniciar la degradación oxidativa de 25(OH)D y 1,25(OH)₂D hacia ácido calcitroico inactivo.',
  },
  {
    term: 'DBP',
    fullName: 'Vitamin D Binding Protein (Proteína fijadora de vitamina D)',
    category: 'Proteína transportadora',
    definition:
      'Glicoproteína plasmática de síntesis hepática (familia de la albúmina) que transporta aproximadamente el 85–90% de los metabolitos circulantes de vitamina D.',
  },
  {
    term: 'VDR',
    fullName: 'Receptor nuclear de vitamina D',
    category: 'Receptor nuclear',
    definition:
      'Factor de transcripción dependiente de ligando presente en múltiples tejidos (intestino, hueso, riñón, células inmunitarias) activado con máxima afinidad por 1,25(OH)₂D.',
  },
  {
    term: 'RXR',
    fullName: 'Receptor retinoide X',
    category: 'Cofactor nuclear',
    definition:
      'Receptor nuclear que forma un heterodímero obligatorio con el complejo calcitriol–VDR para permitir su acoplamiento estable al ADN.',
  },
  {
    term: 'PTH',
    fullName: 'Hormona paratiroidea',
    category: 'Regulador endocrino',
    definition:
      'Hormona secretada por las paratiroides en respuesta a la hipocalcemia; estimula CYP27B1 e inhibe CYP24A1 en el riñón para incrementar la síntesis de calcitriol.',
  },
  {
    term: 'FGF23',
    fullName: 'Factor de crecimiento fibroblástico 23',
    category: 'Regulador endocrino',
    definition:
      'Hormona fosfatúrica producida por osteocitos/osteoblastos frente al aumento de fósforo o calcitriol; inhibe CYP27B1 e induce CYP24A1 en el riñón.',
  },
  {
    term: 'VDRE',
    fullName: 'Vitamin D Response Element (Elemento de respuesta a vitamina D)',
    category: 'Secuencia genómica',
    definition:
      'Secuencia específica de ADN ubicada en regiones promotoras/reguladoras de genes diana donde se une el heterodímero VDR–RXR para modular la transcripción.',
  },
  {
    term: 'Calcidiol',
    fullName: '25-hidroxivitamina D [25(OH)D]',
    category: 'Metabolito circulante',
    definition:
      'Metabolito producido en el hígado con vida media prolongada; es el parámetro bioquímico utilizado habitualmente en laboratorio para valorar el estado de vitamina D.',
  },
  {
    term: 'Calcitriol',
    fullName: '1α,25-dihidroxivitamina D [1,25(OH)₂D]',
    category: 'Hormona activa',
    definition:
      'Metabolito dihidroxilado hormonalmente activo sintetizado principalmente por CYP27B1 renal y localmente en tejidos inmunes; regula el metabolismo mineral y la expresión génica vía VDR.',
  },
];

export const METABOLISM_QUIZ_QUESTIONS: MetabolismQuizQuestion[] = [
  {
    id: 1,
    question:
      '¿Qué precursor epidérmico se convierte en previtamina D₃ tras absorber radiación UVB (290–315 nm)?',
    options: [
      'Ergosterol hepático',
      '7-dehidrocolesterol',
      '25-hidroxicolesterol',
      'Ácido calcitroico',
    ],
    correctIndex: 1,
    explanation:
      'En la epidermis, los fotones UVB (290–315 nm) fotolisan el 7-dehidrocolesterol formando previtamina D₃, que luego se isomeriza térmicamente a colecalciferol (D₃).',
  },
  {
    id: 2,
    question:
      '¿Por qué la exposición solar prolongada no provoca toxicidad sistémica por exceso de vitamina D?',
    options: [
      'Porque el hígado destruye instantáneamente toda la vitamina D₃ con CYP2R1',
      'Porque la piel inhibe el receptor VDR durante la exposición al sol',
      'Porque la radiación UVB convierte el exceso de previtamina D₃ y D₃ en fotoproductos inactivos (lumisterol y taquisterol)',
      'Porque la proteína DBP bloquea completamente el paso hacia el plasma',
    ],
    correctIndex: 2,
    explanation:
      'Existe un mecanismo fotoquímico autorregulador en la piel: los fotones UVB desvían el exceso de previtamina D₃ y colecalciferol hacia isómeros biológicamente inertes como lumisterol y taquisterol.',
  },
  {
    id: 3,
    question:
      '¿Cuál es la principal enzima hepática encargada de la 25-hidroxilación que origina el calcidiol [25(OH)D]?',
    options: ['CYP27B1', 'CYP24A1', 'CYP2R1', 'Megalina'],
    correctIndex: 2,
    explanation:
      'La enzima microsomal CYP2R1 es la 25-hidroxilasa hepática principal que transforma el colecalciferol (D₃) y ergocalciferol (D₂) en 25-hidroxivitamina D [25(OH)D].',
  },
  {
    id: 4,
    question:
      '¿Qué metabolito se mide habitualmente en laboratorio clínico para evaluar las reservas y el estado nutricional de vitamina D?',
    options: [
      '1,25(OH)₂D (calcitriol), por su vida media de varias semanas',
      '25(OH)D (calcidiol), por ser la principal forma circulante estable',
      'Previtamina D₃ libre en plasma',
      'Ácido calcitroico sérico',
    ],
    correctIndex: 1,
    explanation:
      'El calcidiol [25(OH)D] es la forma circulante más abundante y estable (vida media de semanas) y refleja el aporte solar y dietético; el calcitriol tiene vida media corta y puede permanecer normal pese a deficiencia de reservas.',
  },
  {
    id: 5,
    question:
      '¿Qué proteína plasmática transporta la mayor proporción de vitamina D y 25(OH)D en la circulación sanguínea?',
    options: [
      'Transferrina sérica',
      'DBP (Vitamin D Binding Protein)',
      'Ferritina plasmática',
      'Inmunoglobulina G',
    ],
    correctIndex: 1,
    explanation:
      'La DBP (Vitamin D Binding Protein) transporta la gran mayoría (aproximadamente 85–90%) de los metabolitos circulantes de vitamina D, facilitando también su captación tubular renal vía megalina/cubilina.',
  },
  {
    id: 6,
    question:
      'En el túbulo proximal renal, ¿qué enzima cataliza la conversión de 25(OH)D en la hormona activa 1,25(OH)₂D (calcitriol)?',
    options: [
      'CYP27B1 (1α-hidroxilasa)',
      'CYP2R1 (25-hidroxilasa)',
      'CYP24A1 (24-hidroxilasa)',
      'Calbindina D9k',
    ],
    correctIndex: 0,
    explanation:
      'La 1α-hidroxilasa mitocondrial renal (CYP27B1) añade el grupo hidroxilo en posición 1α para formar calcitriol [1,25(OH)₂D], ejerciendo la función endocrina renal.',
  },
  {
    id: 7,
    question:
      'Ante un descenso del calcio sérico (hipocalcemia), ¿cómo actúa la PTH sobre las enzimas renales del metabolismo de la vitamina D?',
    options: [
      'Inhibe CYP27B1 e induce CYP24A1 para bajar el calcitriol',
      'Estimula CYP27B1 y suprime CYP24A1 para aumentar la síntesis de calcitriol',
      'Estimula CYP2R1 en el hueso sin modificar CYP27B1',
      'Inhibe ambas enzimas simultáneamente',
    ],
    correctIndex: 1,
    explanation:
      'La PTH se eleva ante hipocalcemia, induce la expresión de CYP27B1 y frena CYP24A1 en el riñón, elevando el calcitriol para aumentar la absorción intestinal de calcio.',
  },
  {
    id: 8,
    question:
      '¿Cuál es el efecto endocrino del FGF23 sobre el metabolismo renal de la vitamina D?',
    options: [
      'Induce CYP27B1 para elevar la absorción intestinal de fósforo',
      'Bloquea la formación hepática de 25(OH)D por CYP2R1',
      'Inhibe CYP27B1 e induce CYP24A1, reduciendo la concentración de calcitriol',
      'Se une directamente a los elementos VDRE sin requerir VDR',
    ],
    correctIndex: 2,
    explanation:
      'El FGF23, secretado por osteocitos ante sobrecarga de fósforo o exceso de calcitriol, suprime CYP27B1 y activa CYP24A1 en el riñón, actuando como freno hormonal frente a la hipercalcemia e hiperfosfatemia.',
  },
  {
    id: 9,
    question:
      '¿Qué diferencia clave existe entre la activación de CYP27B1 en el riñón y su expresión extrarrenal en macrófagos?',
    options: [
      'En macrófagos produce calcitriol para regulación local (autocrina/paracrina) modulada por señales inmunológicas y disponibilidad de 25(OH)D, sin control estricto por PTH',
      'En macrófagos la enzima produce colecalciferol D₃ en lugar de calcitriol',
      'El calcitriol producido en macrófagos siempre provoca hipercalcemia fisiológica sistémica',
      'Los tejidos extrarrenales no expresan el receptor VDR',
    ],
    correctIndex: 0,
    explanation:
      'La 1α-hidroxilación renal cumple una función endocrina sistémica controlada por PTH y FGF23, mientras que en células inmunitarias CYP27B1 responde a citoquinas y señales microbianas para señalización local autocrina/paracrina vía VDR.',
  },
  {
    id: 10,
    question:
      '¿Cómo regula el calcitriol la transcripción genética y qué enzima inicia su catabolismo por retroalimentación negativa?',
    options: [
      'Se une a albúmina nuclear y es degradado por CYP2R1',
      'Forma el complejo VDR–RXR unido a elementos VDRE en el ADN, e induce CYP24A1 para degradarse hacia ácido calcitroico',
      'Actúa exclusivamente en receptores de membrana sin entrar al núcleo y se degrada en la piel',
      'Forma dímeros PTH–FGF23 y se elimina sin cambios por vía pulmonar',
    ],
    correctIndex: 1,
    explanation:
      'El calcitriol se une al VDR, heterodimeriza con RXR y se acopla a secuencias VDRE en el ADN para regular genes diana; simultáneamente induce CYP24A1 (24-hidroxilasa) para iniciar su propia inactivación hacia ácido calcitroico.',
  },
];
