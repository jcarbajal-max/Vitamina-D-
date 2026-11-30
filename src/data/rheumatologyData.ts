import { LIBRARY_RESOURCES } from '../utils/vitaminDCalculations';

export interface VerifiedRheumReference {
  id: string;
  title: string;
  organizationOrAuthors: string;
  yearAndVersion: string;
  identifier: string;
  url: string;
  scope: string;
}

export interface ImmunologyPillar {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  keyElements: string[];
  clinicalRelevance: string;
}

export interface VitaminDImmunityPillar {
  id: string;
  title: string;
  mechanism: string;
  cellularTargets: string[];
  evidenceNote: string;
}

export interface RheumaticDiseaseProfile {
  id: string;
  name: string;
  acronym: string;
  definicion: string;
  epidemiologia: string;
  fisiopatologia: string;
  manifestacionesClinicas: string[];
  criteriosClasificacion: {
    guidelineLabel: string;
    keyCriteria: string[];
    distinctionNote: string;
  };
  diagnosticoClinico: string;
  pruebasLaboratorio: string[];
  tratamientoGuias: {
    guidelineLabel: string;
    principles: string[];
    educationalNotice: string;
  };
  pronostico: string;
  relacionVitaminaD: {
    concentraciones25OHD: string;
    mecanismosFisiopatologicos: string;
    asociacionesObservacionales: string;
    ensayosClinicos: string;
    limitacionesEvidencia: string;
  };
  referenceIds: string[];
}

export interface RheumGlossaryItem {
  term: string;
  category: 'Inmunología' | 'Reumatología' | 'Vitamina D y VDR';
  definition: string;
}

export interface RheumQuestion {
  id: string;
  type: 'multiple_choice' | 'clinical_case';
  caseScenario?: string;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  referenceId: string;
}

const endocrine2024Lib = LIBRARY_RESOURCES.find((r) => r.id === 'endocrine-2024');
const nihOdsLib = LIBRARY_RESOURCES.find((r) => r.id === 'nih-ods');
const vitalLib = LIBRARY_RESOURCES.find((r) => r.id === 'vital-trial');
const pubmedLib = LIBRARY_RESOURCES.find((r) => r.id === 'pubmed-portal');

export const RHEUM_REFERENCES: VerifiedRheumReference[] = [
  {
    id: 'sle-2019-criteria',
    title: '2019 European League Against Rheumatism/American College of Rheumatology Classification Criteria for Systemic Lupus Erythematosus',
    organizationOrAuthors: 'EULAR / ACR (Aringer M et al.)',
    yearAndVersion: '2019 · Criterios de clasificación',
    identifier: 'DOI: 10.1002/art.40930 · PMID: 31385159',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31385159/',
    scope: 'Criterios ponderados para LES con ANA ≥1:80 como criterio obligatorio de entrada.',
  },
  {
    id: 'sle-2023-eular',
    title: 'EULAR recommendations for the management of systemic lupus erythematosus: 2023 update',
    organizationOrAuthors: 'EULAR (Fanouriakis A et al.)',
    yearAndVersion: 'Actualización 2023',
    identifier: 'DOI: 10.1136/ard-2023-224762 · PMID: 37833157',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37833157/',
    scope: 'Recomendaciones terapéuticas actualizadas en LES, fotoprotección y reducción de glucocorticoides.',
  },
  {
    id: 'ra-2010-criteria',
    title: '2010 Rheumatoid Arthritis Classification Criteria: An ACR/EULAR Collaborative Initiative',
    organizationOrAuthors: 'ACR / EULAR (Aletaha D et al.)',
    yearAndVersion: '2010 · Criterios de clasificación',
    identifier: 'DOI: 10.1002/art.27584 · PMID: 20872595',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20872595/',
    scope: 'Clasificación temprana de AR basada en articulaciones, serología (FR/ACPA), reactantes y duración.',
  },
  {
    id: 'ra-2022-eular',
    title: 'EULAR recommendations for the management of rheumatoid arthritis with synthetic and biological DMARDs: 2022 update',
    organizationOrAuthors: 'EULAR (Smolen JS et al.)',
    yearAndVersion: 'Actualización 2022',
    identifier: 'DOI: 10.1136/ard-2022-223356 · PMID: 36357155',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36357155/',
    scope: 'Estrategia treat-to-target con FAME convencionales, biológicos y sintéticos dirigidos en AR.',
  },
  {
    id: 'ssc-2013-criteria',
    title: '2013 classification criteria for systemic sclerosis: an ACR/EULAR collaborative initiative',
    organizationOrAuthors: 'ACR / EULAR (van den Hoogen F et al.)',
    yearAndVersion: '2013 · Criterios de clasificación',
    identifier: 'DOI: 10.1136/annrheumdis-2013-204424 · PMID: 24092682',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24092682/',
    scope: 'Criterios de clasificación de esclerosis sistémica incluyendo capilaroscopía y autoanticuerpos.',
  },
  {
    id: 'ssc-2023-eular',
    title: 'EULAR recommendations for the treatment of systemic sclerosis: 2023 update',
    organizationOrAuthors: 'EULAR (Del Galdo F et al.)',
    yearAndVersion: 'Actualización 2023',
    identifier: 'DOI: 10.1136/ard-2024-226430 · PMID: 39874231',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39874231/',
    scope: 'Manejo por dominios orgánicos en esclerosis sistémica (vascular, cutáneo, pulmonar intersticial, renal).',
  },
  {
    id: 'sjogren-2016-criteria',
    title: '2016 ACR/EULAR Classification Criteria for Primary Sjögren’s Syndrome',
    organizationOrAuthors: 'ACR / EULAR (Shiboski CH et al.)',
    yearAndVersion: '2016 · Criterios de clasificación',
    identifier: 'DOI: 10.1002/art.39859 · PMID: 27785888',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27785888/',
    scope: 'Criterios ponderados basados en biopsia labial, anti-SSA/Ro, tinción ocular, Schirmer y flujo salival.',
  },
  {
    id: 'sjogren-2020-eular',
    title: 'EULAR recommendations for the management of Sjögren’s syndrome with topical and systemic therapies',
    organizationOrAuthors: 'EULAR (Ramos-Casals M et al.)',
    yearAndVersion: 'Publicado 2020',
    identifier: 'DOI: 10.1136/annrheumdis-2019-216114 · PMID: 31672775',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31672775/',
    scope: 'Abordaje tópico de síntomas secos y tratamiento sistémico estratificado por actividad glandular y sistémica.',
  },
  {
    id: 'spa-2009-asas',
    title: 'The development of ASAS classification criteria for axial spondyloarthritis (validation)',
    organizationOrAuthors: 'ASAS (Rudwaleit M et al.)',
    yearAndVersion: '2009 · Criterios ASAS',
    identifier: 'DOI: 10.1136/ard.2009.108233 · PMID: 19297344',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19297344/',
    scope: 'Criterios ASAS con brazo de imagen (sacroileítis por RM/radiografía) y brazo clínico (HLA-B27).',
  },
  {
    id: 'spa-2022-eular',
    title: 'ASAS-EULAR recommendations for the management of axial spondyloarthritis: 2022 update',
    organizationOrAuthors: 'ASAS / EULAR (Ramiro S et al.)',
    yearAndVersion: 'Actualización 2022',
    identifier: 'DOI: 10.1136/ard-2022-223296 · PMID: 36270653',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36270653/',
    scope: 'Recomendaciones de ejercicio, AINE y terapias biológicas/sintéticas dirigidas en espondiloartritis axial.',
  },
  {
    id: 'vasc-2022-criteria',
    title: '2022 ACR/EULAR Classification Criteria for ANCA-Associated Vasculitis (GPA, MPA, EGPA)',
    organizationOrAuthors: 'ACR / EULAR (DCVAS Study)',
    yearAndVersion: '2022 · Criterios de clasificación',
    identifier: 'PMID: 35289074 (GPA) · 35110332 (MPA) · 35014314 (EGPA)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35289074/',
    scope: 'Criterios ponderados para granulomatosis con poliangeítis, poliangeítis microscópica y GEPA.',
  },
  {
    id: 'vasc-2022-eular',
    title: 'EULAR recommendations for the management of ANCA-associated vasculitis: 2022 update',
    organizationOrAuthors: 'EULAR (Hellmich B et al.)',
    yearAndVersion: 'Actualización 2022',
    identifier: 'DOI: 10.1136/ard-2022-223764 · PMID: 36927642',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36927642/',
    scope: 'Inducción y mantenimiento de remisión en AAV, reducción de glucocorticoides y rol de rituximab/avacopán.',
  },
  {
    id: 'myositis-2017-criteria',
    title: '2017 EULAR/ACR classification criteria for adult and juvenile idiopathic inflammatory myopathies',
    organizationOrAuthors: 'EULAR / ACR (Lundberg IE et al.)',
    yearAndVersion: '2017 · Criterios de clasificación',
    identifier: 'DOI: 10.1136/annrheumdis-2017-211468 · PMID: 29079590',
    url: 'https://pubmed.ncbi.nlm.nih.gov/29079590/',
    scope: 'Sistema probabilístico para clasificar miopatías inflamatorias (DM, PM, miositis por cuerpos de inclusión).',
  },
  {
    id: 'vital-autoimmune-2022',
    title: 'Vitamin D and marine omega 3 fatty acid supplementation and incident autoimmune disease: VITAL RCT',
    organizationOrAuthors: 'BMJ · VITAL Research Group (Hahn J, Costenbader KH et al.)',
    yearAndVersion: '2022 · Ensayo clínico aleatorizado',
    identifier: 'DOI: 10.1136/bmj-2021-066452 · PMID: 35082128',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35082128/',
    scope: 'Evaluación de 2,000 UI/día de vitamina D3 durante 5.3 años sobre incidencia global de enfermedades autoinmunes.',
  },
  {
    id: 'vital-autoimmune-2024',
    title: 'Two-Year Post-Trial Observational Extension of the VITAL Autoimmune Disease Prevention Trial',
    organizationOrAuthors: 'Arthritis & Rheumatology (Costenbader KH et al.)',
    yearAndVersion: '2024 · Extensión post-ensayo',
    identifier: 'DOI: 10.1002/art.42811 · PMID: 38381533',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38381533/',
    scope: 'Seguimiento observacional de 2 años tras suspender suplementación en VITAL: atenuación del efecto protector al cesar vitamina D.',
  },
  {
    id: 'lib-endocrine-2024',
    title: endocrine2024Lib?.title ?? 'Vitamin D for the Prevention of Disease: Endocrine Society Guideline',
    organizationOrAuthors: endocrine2024Lib?.institution ?? 'Endocrine Society (Demay MB et al.)',
    yearAndVersion: '2024 · LIBRARY_RESOURCES',
    identifier: endocrine2024Lib?.identifierLabel ?? 'JCEM 2024 · DOI: 10.1210/clinem/dgae290',
    url: endocrine2024Lib?.url ?? 'https://academic.oup.com/jcem/article/109/8/1907/7685305',
    scope: 'Guía basada en ECA: sin tamizaje universal en adultos sanos; atención clínica específica en indicaciones médicas.',
  },
  {
    id: 'lib-nih-ods',
    title: nihOdsLib?.title ?? 'Vitamin D — Fact Sheet for Health Professionals',
    organizationOrAuthors: nihOdsLib?.institution ?? 'NIH Office of Dietary Supplements',
    yearAndVersion: 'Actualización continua · LIBRARY_RESOURCES',
    identifier: nihOdsLib?.identifierLabel ?? 'NIH ODS',
    url: nihOdsLib?.url ?? 'https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/',
    scope: 'Interacciones farmacológicas (glucocorticoides), fisiología mineral ósea e ingesta segura (UL).',
  },
  {
    id: 'lib-vital-primary',
    title: vitalLib?.title ?? 'VITAL Trial (NEJM 2019)',
    organizationOrAuthors: vitalLib?.institution ?? 'NEJM (Manson JE et al.)',
    yearAndVersion: '2019 · LIBRARY_RESOURCES',
    identifier: vitalLib?.identifierLabel ?? 'PMID: 30415629',
    url: vitalLib?.url ?? 'https://pubmed.ncbi.nlm.nih.gov/30415629/',
    scope: 'Cohorte principal del ensayo aleatorizado VITAL (25,871 participantes).',
  },
  {
    id: 'lib-pubmed',
    title: pubmedLib?.title ?? 'NCBI PubMed Portal',
    organizationOrAuthors: pubmedLib?.institution ?? 'National Library of Medicine',
    yearAndVersion: 'Indexación continua · LIBRARY_RESOURCES',
    identifier: pubmedLib?.identifierLabel ?? 'NCBI PubMed',
    url: pubmedLib?.url ?? 'https://pubmed.ncbi.nlm.nih.gov/',
    scope: 'Búsqueda directa de ensayos clínicos aleatorizados y revisiones sistemáticas en reumatología.',
  },
];

export function getRheumReferenceById(id: string): VerifiedRheumReference | undefined {
  return RHEUM_REFERENCES.find((r) => r.id === id);
}

export const IMMUNOLOGY_FOUNDATIONS: ImmunologyPillar[] = [
  {
    id: 'imm-innata',
    title: 'Inmunidad innata',
    subtitle: 'Primera línea rápida y reconocimiento de patrones moleculares',
    summary:
      'Barrera física y respuesta celular inmediata mediada por neutrófilos, monocitos, macrófagos, células dendríticas, células NK y sistema del complemento.',
    keyElements: [
      'Receptores PRR/TLR que detectan patrones asociados a patógenos (PAMP) y daño tisular (DAMP).',
      'Fagocitosis, estallido respiratorio y producción de péptidos antimicrobianos (como catelicidina y defensinas).',
      'Presentación antigénica por células dendríticas como puente hacia la inmunidad adaptativa.',
    ],
    clinicalRelevance:
      'En enfermedades autoinmunes sistémicas (como LES), el reconocimiento aberrante de ácidos nucleicos propios activa vías de interferón tipo I desde el compartimento innato.',
  },
  {
    id: 'imm-adaptativa',
    title: 'Inmunidad adaptativa',
    subtitle: 'Especificidad antigénica, expansión clonal y memoria inmunológica',
    summary:
      'Respuesta altamente específica ejecutada por linfocitos T y B tras reconocer antígenos procesados y presentados mediante moléculas del complejo mayor de histocompatibilidad (MHC/HLA).',
    keyElements: [
      'Requiere tres señales coordinadas: reconocimiento TCR–MHC, coestimulación (p. ej., CD80/CD86–CD28) y citocinas polarizadoras.',
      'Generación de células efectoras y linfocitos de memoria de larga vida.',
      'Diversidad clonal generada por recombinación somática V(D)J.',
    ],
    clinicalRelevance:
      'Las variantes del sistema HLA (como el epítopo compartido HLA-DRB1 en AR o HLA-B27 en espondiloartritis) ilustran la importancia del reconocimiento adaptativo en reumatología.',
  },
  {
    id: 'imm-linfocitos',
    title: 'Linfocitos T y B',
    subtitle: 'Subpoblaciones efectoras, reguladoras y producción de autoanticuerpos',
    summary:
      'Los linfocitos T coordinan la respuesta celular (CD4+ cooperadores: Th1, Th2, Th17, Tfh y reguladores Treg; CD8+ citotóxicos), mientras los linfocitos B maduran hacia células plasmáticas secretoras de inmunoglobulinas.',
    keyElements: [
      'Th1 (IFN-γ) y Th17 (IL-17, IL-22): relevantes en inflamación sinovial, entesitis y vasculitis.',
      'Treg (FOXP3+, IL-10, TGF-β): esenciales para suprimir respuestas autorreactivas.',
      'Linfocitos B y células plasmáticas: producen autoanticuerpos diagnósticos (ACPA, anti-dsDNA, ANCA) y presentan antígenos.',
    ],
    clinicalRelevance:
      'Terapias biológicas dirigidas contra linfocitos B (anti-CD20 como rituximab) o vías de coestimulación T demuestran el papel central de estas células.',
  },
  {
    id: 'imm-citocinas',
    title: 'Citocinas',
    subtitle: 'Mensajeros solubles que amplifican o resuelven la respuesta inflamatoria',
    summary:
      'Proteínas señalizadoras producidas por células inmunes y estromales que regulan proliferación, quimiotaxis y diferenciación celular mediante cascadas intracelulares (como JAK–STAT).',
    keyElements: [
      'Citocinas proinflamatorias clave en reumatología: TNF-α, IL-1β, IL-6, IL-17, IL-23 e interferones tipo I.',
      'Citocinas inmunorreguladoras: IL-10 y TGF-β.',
      'Su desequilibrio sostenido impulsa daño articular, vascular o fibroso.',
    ],
    clinicalRelevance:
      'El bloqueo selectivo de citocinas (anti-TNF, anti-IL-6R, anti-IL-17, inhibidores JAK) constituye la base de terapias dirigidas modernas.',
  },
  {
    id: 'imm-inflamacion',
    title: 'Inflamación',
    subtitle: 'Mecanismo protector que puede cronificarse en autoinmunidad',
    summary:
      'Respuesta vascular y celular coordinada ante lesión o infección. Cuando los estímulos persisten o fallan los circuitos de resolución, evoluciona hacia inflamación crónica con remodelación o daño orgánico.',
    keyElements: [
      'Reclutamiento leucocitario mediado por quimiocinas y moléculas de adhesión endotelial.',
      'Activación de reactantes de fase aguda hepáticos (PCR, proteína sérica amiloide, ferritina) bajo estímulo de IL-6.',
      'Resolución activa mediada por macrófagos reparadores y mediadores lipídicos especializados.',
    ],
    clinicalRelevance:
      'La monitorización objetiva de PCR y VSG ayuda a valorar actividad inflamatoria, aunque varía según la enfermedad (p. ej., frecuentemente disociada en LES activo).',
  },
  {
    id: 'imm-tolerancia',
    title: 'Tolerancia inmunológica',
    subtitle: 'Mecanismos centrales y periféricos que evitan el ataque a tejidos propios',
    summary:
      'Conjunto de filtros biológicos que eliminan, editan o suprimen clones linfocitarios autorreactivos durante su maduración (tolerancia central en timo y médula ósea) y en tejidos periféricos.',
    keyElements: [
      'Tolerancia central: selección negativa tímica (AIRE) y edición del receptor B.',
      'Tolerancia periférica: anergia clonal, supresión activa por linfocitos Treg y células dendríticas tolerogénicas.',
      'La ruptura de la tolerancia precede con frecuencia en años a las manifestaciones clínicas de autoinmunidad.',
    ],
    clinicalRelevance:
      'La aparición de autoanticuerpos (ANA, FR, ACPA) años antes de los síntomas clínicos refleja la pérdida progresiva de tolerancia periférica.',
  },
];

export const VITAMIN_D_IMMUNITY_TOPICS: VitaminDImmunityPillar[] = [
  {
    id: 'vd-vdr',
    title: 'Receptor nuclear VDR',
    mechanism:
      'El receptor de vitamina D (VDR) se expresa en monocitos, macrófagos, células dendríticas y linfocitos T y B activados. Al unirse al calcitriol [1,25(OH)2D], forma un heterodímero con el receptor retinoide X (RXR) que se une a elementos de respuesta a la vitamina D (VDRE) en el ADN, modulando la transcripción de cientos de genes inmunitarios.',
    cellularTargets: ['Monocitos y macrófagos', 'Células dendríticas', 'Linfocitos T CD4+/CD8+ y B activados'],
    evidenceNote:
      'Mecanismo molecular bien caracterizado en biología celular humana (contenido educativo mecanicista).',
  },
  {
    id: 'vd-cyp27b1',
    title: 'CYP27B1 en células inmunitarias',
    mechanism:
      'A diferencia del túbulo proximal renal —donde CYP27B1 responde a PTH y FGF23—, los macrófagos y células dendríticas inducen CYP27B1 tras señales de receptores tipo Toll (TLR) y citocinas inflamatorias (como IFN-γ). Esto desacopla la activación inmunitaria local del eje calcio-fósforo sistémico.',
    cellularTargets: ['Macrófagos activados', 'Células dendríticas mieloides'],
    evidenceNote:
      'En enfermedades granulomatosas (p. ej. sarcoidosis), esta vía extrarrenal sin freno hormonal puede producir hipercalcemia.',
  },
  {
    id: 'vd-calcitriol-local',
    title: 'Producción local de calcitriol (acción autocrina y paracrina)',
    mechanism:
      'Las células presentadoras de antígeno captan 25(OH)D circulante unida a DBP o libre y la convierten localmente en 1,25(OH)2D. Este calcitriol actúa dentro de la propia célula (autocrino) y sobre linfocitos vecinos en el microambiente inflamatorio (paracrino) sin elevar necesariamente el calcitriol sérico.',
    cellularTargets: ['Sinapsis inmunológica (célula dendrítica – linfocito T)'],
    evidenceNote:
      'Explica por qué la disponibilidad local depende del sustrato circulante 25(OH)D, aunque los ensayos clínicos deben confirmar si suplementar modifica desenlaces.',
  },
  {
    id: 'vd-linfocitos-t',
    title: 'Modulación de linfocitos T (Th1, Th17 y Treg)',
    mechanism:
      'En modelos experimentales in vitro y ex vivo, 1,25(OH)2D reduce la proliferación de linfocitos T activados, disminuye citocinas de perfil Th1 (IFN-γ, IL-2) y Th17 (IL-17), y promueve la diferenciación y función de linfocitos T reguladores (Treg, FOXP3+, IL-10), orientando el equilibrio hacia tolerancia.',
    cellularTargets: ['Linfocitos Th1', 'Linfocitos Th17', 'Linfocitos Treg'],
    evidenceNote:
      'Hallazgos predominantemente preclínicos/experimentales; su traducción directa como tratamiento de autoinmunidad activa aún no está demostrada.',
  },
  {
    id: 'vd-innata-adaptativa',
    title: 'Respuesta inmunitaria innata y adaptativa',
    mechanism:
      'En inmunidad innata, la señalización VDR estimula la expresión de péptidos antimicrobianos (catelicidina LL-37) y autofagia en macrófagos. En inmunidad adaptativa, mantiene a las células dendríticas en un fenotipo semimaduro tolerogénico (menor CD80/CD86 y menor IL-12/IL-23) y atenúa la diferenciación de células B en plasmáticas productoras de inmunoglobulinas.',
    cellularTargets: ['Inmunidad innata antimicrobiana', 'Maduración dendrítica', 'Diferenciación de linfocitos B'],
    evidenceNote:
      'Doble perfil: refuerza defensa antimicrobiana innata mientras modera hiperactivación adaptativa en modelos experimentales.',
  },
  {
    id: 'vd-limites-ensayos',
    title: 'Balance entre mecanismos inmunomoduladores y ensayos clínicos (VITAL)',
    mechanism:
      'Aunque la biología molecular respalda múltiples rutas inmunorreguladoras, la medicina basada en evidencia exige validar hipótesis en ensayos clínicos aleatorizados (ECA). El ensayo VITAL (BMJ 2022; n=25,871; 2,000 UI/día de D3 durante 5.3 años) observó una reducción en la incidencia global de enfermedades autoinmunes confirmadas (HR 0.78; IC 95%: 0.61–0.99), pero en la extensión observacional a 2 años tras suspender la suplementación (Arthritis Rheumatol 2024), el efecto protector se atenuó.',
    cellularTargets: ['Prevención primaria exploratoria vs. enfermedad establecida'],
    evidenceNote:
      'VITAL evaluó incidencia en adultos mayores generalmente sanos al inicio; NO demostró que la vitamina D trate ni reemplace inmunosupresores en pacientes ya diagnosticados.',
  },
];

export const RHEUMATIC_DISEASES: RheumaticDiseaseProfile[] = [
  {
    id: 'les',
    name: 'Lupus eritematoso sistémico',
    acronym: 'LES',
    definicion:
      'Enfermedad autoinmune sistémica multisistémica caracterizada por pérdida de tolerancia frente a antígenos nucleares, producción de autoanticuerpos, formación de inmunocomplejos y activación de la vía del interferón tipo I.',
    epidemiologia:
      'Predominio marcado en mujeres en edad fértil (razón mujer:hombre ~9:1). Mayor incidencia y gravedad clínica (especialmente nefritis lúpica) en poblaciones afrodescendientes, hispanas y asiáticas.',
    fisiopatologia:
      'Defecto en el aclaramiento de cuerpos apoptóticos, activación de receptores TLR7/9 en células dendríticas plasmocitoides con hipersecreción de IFN-α, activación policlonal de linfocitos B y depósito tisular de inmunocomplejos que fijan complemento.',
    manifestacionesClinicas: [
      'Cutáneo-mucosas: eritema malar, lupus discoide, fotosensibilidad, úlceras orales y alopecia no cicatricial.',
      'Musculoesqueléticas: artralgias, artritis inflamatoria no erosiva y mialgias.',
      'Sistémicas y viscerales: serositis (pleuritis, pericarditis), nefritis lúpica (proteinuria/sedimento activo), citopenias autoinmunes y lupus neuropsiquiátrico.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios de Clasificación EULAR/ACR 2019 (Aringer et al.)',
      keyCriteria: [
        'Criterio obligatorio de entrada: Anticuerpos antinucleares (ANA) ≥ 1:80 en células HEp-2 (en al menos una ocasión).',
        'Sistema aditivo ponderado por 7 dominios clínicos y 3 dominios inmunológicos (puntuación ≥ 10 puntos con al menos un criterio clínico).',
        'Incluye manifestaciones como fiebre inexplicable, lupus cutáneo, artritis, serositis, compromiso renal (biopsia clase II–V), anti-dsDNA, anti-Sm, antifosfolípidos y complemento bajo (C3/C4).',
      ],
      distinctionNote:
        'Importante: los criterios EULAR/ACR 2019 están diseñados para estandarizar cohortes de investigación; un paciente puede recibir diagnóstico clínico de LES por un reumatólogo sin cumplir exactamente la puntuación clasificatoria, y viceversa.',
    },
    diagnosticoClinico:
      'El diagnóstico clínico corresponde exclusivamente al médico/reumatólogo integrando historia clínica compatible, exclusión de fármacos o infecciones simuladoras, perfil serológico y daño orgánico documentado.',
    pruebasLaboratorio: [
      'ANA por IFI en HEp-2, anti-dsDNA, anti-Sm, anti-SSA/Ro, anti-SSB/La y panel antifosfolípido.',
      'Complemento sérico (C3, C4), hemograma completo, creatinina sérica, análisis de orina y cociente proteína/creatinina.',
      'Biopsia renal guiada cuando existe sospecha de nefritis lúpica para definir clase histológica.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Recomendaciones EULAR 2023 para el manejo del LES (Fanouriakis et al.)',
      principles: [
        'Hidroxicloroquina recomendada para todos los pacientes con LES salvo contraindicación, con vigilancia oftalmológica periódica.',
        'Minimizar glucocorticoides a la dosis mínima eficaz (objetivo de mantenimiento ≤ 5 mg/día de prednisona o retirada cuando sea posible).',
        'Inmunosupresores (metotrexato, azatioprina, micofenolato, ciclofosfamida) y biológicos (belimumab, anifrolumab) según afectación orgánica y refractariedad.',
        'Fotoprotección estricta de amplio espectro, prevención de infecciones y vigilancia cardiovascular y ósea.',
      ],
      educationalNotice:
        'Información académica basada en guías EULAR 2023. No constituye indicación ni prescripción médica individualizada.',
    },
    pronostico:
      'La supervivencia ha mejorado sustancialmente en las últimas décadas; los principales determinantes pronósticos son la nefritis lúpica, el daño orgánico acumulado, las infecciones y el riesgo cardiovascular acelerado.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'Múltiples estudios reportan alta prevalencia de niveles bajos de 25(OH)D (<20 ng/mL) en pacientes con LES en comparación con controles poblacionales.',
      mecanismosFisiopatologicos:
        'Además de los posibles efectos moduladores de 1,25(OH)2D sobre linfocitos B, células dendríticas plasmocitoides e interferón tipo I en modelos experimentales, el LES presenta dos determinantes no causales mayores: la fotoprotección estricta indicada por fotosensibilidad (que bloquea síntesis cutánea UVB) y el uso de glucocorticoides (que aceleran catabolismo vía CYP24A1).',
      asociacionesObservacionales:
        'Estudios transversales y de cohortes observan asociaciones inversas modestas entre 25(OH)D sérica y puntuaciones de actividad (SLEDAI) o fatiga, con heterogeneidad metodológica relevante.',
      ensayosClinicos:
        'Ensayos aleatorizados pequeños en pacientes con LES han corregido concentraciones de 25(OH)D con resultados inconsistentes o nulos sobre recaídas clínicas mayores o actividad de enfermedad. En VITAL (BMJ 2022), el número de casos incidentes específicos de LES fue reducido para conclusiones definitivas por subgrupo.',
      limitacionesEvidencia:
        'Fuerte sesgo de causalidad inversa (evitación solar por fotosensibilidad y uso de corticoides). No existe evidencia que avale usar vitamina D como terapia modificadora del LES en reemplazo de hidroxicloroquina o inmunosupresores.',
    },
    referenceIds: ['sle-2019-criteria', 'sle-2023-eular', 'vital-autoimmune-2022', 'lib-nih-ods'],
  },
  {
    id: 'ar',
    name: 'Artritis reumatoide',
    acronym: 'AR',
    definicion:
      'Enfermedad inflamatoria crónica autoinmune caracterizada por sinovitis simétrica persistente de articulaciones periféricas con potencial de erosión ósea, destrucción cartilaginosa y manifestaciones extraarticulares.',
    epidemiologia:
      'Afecta aproximadamente al 0.5–1% de la población adulta mundial; relación mujer:hombre de ~2–3:1, con pico de inicio entre los 35 y 60 años.',
    fisiopatologia:
      'Interacción entre susceptibilidad genética (epítopo compartido HLA-DRB1) y factores ambientales (tabaquismo, citrulinación mucosa) que desencadenan respuesta T/B frente a péptidos citrulinados, hiperplasia sinovial (pannus), hiperproducción de TNF-α, IL-6, IL-1 y activación osteoclástica vía RANKL.',
    manifestacionesClinicas: [
      'Poliartritis simétrica aditiva de pequeñas articulaciones (MCF, IFP, muñecas, MTF) con rigidez matutina > 30–60 minutos.',
      'Deformidades crónicas en enfermedad no controlada (desviación cubital, cuello de cisne, ojal).',
      'Manifestaciones extraarticulares: nódulos reumatoides, enfermedad pulmonar intersticial, vasculitis reumatoide y riesgo cardiovascular aumentado.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios de Clasificación ACR/EULAR 2010 (Aletaha et al.)',
      keyCriteria: [
        'Requiere al menos 1 articulación con sinovitis clínica definida no explicada mejor por otra enfermedad.',
        'Puntuación ≥ 6/10 puntos sumando 4 dominios: afectación articular (0–5), serología FR/ACPA (0–3), reactantes de fase aguda PCR/VSG (0–1) y duración ≥ 6 semanas (0–1).',
      ],
      distinctionNote:
        'Los criterios de 2010 fueron desarrollados para clasificar pacientes en estadios tempranos para ensayos clínicos y no deben aplicarse mecánicamente sin excluir artritis virales, gota, artritis psoriásica o LES.',
    },
    diagnosticoClinico:
      'Basado en exploración física de sinovitis, patrón articular, serología (FR y anti-CCP/ACPA), reactantes inflamatorios y estudios de imagen (radiografía convencional, ecografía con Doppler o RM).',
    pruebasLaboratorio: [
      'Anticuerpos antipéptidos cíclicos citrulinados (ACPA/anti-CCP) y Factor Reumatoide (FR).',
      'Proteína C reactiva (PCR) y velocidad de sedimentación globular (VSG).',
      'Hemograma, función hepática y renal basales (previo a FAME) y cribado de infecciones latentes previo a biológicos.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Recomendaciones EULAR 2022 para el manejo de AR (Smolen et al.)',
      principles: [
        'Inicio temprano de FAME sintético convencional (metotrexato como ancla de primera línea salvo contraindicación) bajo estrategia treat-to-target buscando remisión o baja actividad.',
        'Glucocorticoides a corto plazo únicamente como terapia puente durante el inicio o cambio de FAME convencionales, con reducción rápida.',
        'Escalamiento a FAME biológicos (anti-TNF, anti-IL-6R, abatacept, rituximab) o sintéticos dirigidos (inhibidores JAK considerando perfil de riesgo) si no se alcanza meta terapéutica.',
      ],
      educationalNotice:
        'Síntesis académica de las guías EULAR 2022; la selección terapéutica depende estrictamente de la valoración reumatológica presencial.',
    },
    pronostico:
      'El diagnóstico precoz y la estrategia treat-to-target han reducido drásticamente el daño estructural y la discapacidad en comparación con cohortes históricas.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'Diversos estudios observacionales documentan niveles séricos menores de 25(OH)D en pacientes con AR frente a controles, particularmente en enfermedad activa.',
      mecanismosFisiopatologicos:
        'In vitro, 1,25(OH)2D inhibe citocinas proinflamatorias sinoviales (TNF-α, IL-6, IL-17) y modula la maduración osteoclástica vía RANKL/OPG en modelos celulares.',
      asociacionesObservacionales:
        'Varias series transversales describen correlación inversa entre 25(OH)D y DAS28 o dolor articular; sin embargo, la inflamación sistémica y la menor movilidad también deprimen la 25(OH)D circulante.',
      ensayosClinicos:
        'En el análisis secundario preespecificado de VITAL (Hahn et al., BMJ 2022), la suplementación con 2,000 UI/día de vitamina D3 sugirió menor incidencia global de enfermedades autoinmunes (incluidos casos de AR y polimialgia reumática), pero ese efecto se atenuó tras suspenderla en el seguimiento a 2 años (2024). En pacientes con AR ya establecida, los ensayos de suplementación muestran beneficios inconsistentes sobre remisión articular.',
      limitacionesEvidencia:
        'No sustituye a metotrexato ni a FAME biológicos/dirigidos. En AR se evalúa principalmente dentro de la prevención de osteoporosis y pérdida ósea agravada por inflamación y corticoides.',
    },
    referenceIds: ['ra-2010-criteria', 'ra-2022-eular', 'vital-autoimmune-2022', 'vital-autoimmune-2024'],
  },
  {
    id: 'esclerosis-sistemica',
    name: 'Esclerosis sistémica',
    acronym: 'ES',
    definicion:
      'Enfermedad autoinmune del tejido conectivo caracterizada por la tríada de vasculopatía microangiopática, desregulación inmunitaria con autoanticuerpos específicos y fibrosis progresiva de piel y órganos internos.',
    epidemiologia:
      'Enfermedad poco frecuente (prevalencia estimada ~50–300 casos por millón), predominante en mujeres (~4–6:1), con inicio habitual entre los 30 y 50 años.',
    fisiopatologia:
      'Lesión endotelial inicial con desequilibrio entre vasoconstrictores (endotelina-1) y vasodilatadores (óxido nítrico), infiltrado inflamatorio perivascular y activación persistente de miofibroblastos mediada por TGF-β con depósito excesivo de colágeno extracelular.',
    manifestacionesClinicas: [
      'Fenómeno de Raynaud (frecuentemente síntoma inicial) con úlceras digitales isquémicas.',
      'Engrosamiento cutáneo (esclerodactilia, forma cutánea limitada vs. difusa).',
      'Compromiso visceral: enfermedad pulmonar intersticial (EPI), hipertensión arterial pulmonar (HAP), dismotilidad esofágica y crisis renal esclerodérmica.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios de Clasificación ACR/EULAR 2013 (van den Hoogen et al.)',
      keyCriteria: [
        'Criterio suficiente por sí solo: engrosamiento cutáneo proximal a articulaciones metacarpofalángicas bilateralmente.',
        'En ausencia de ese hallazgo, puntuación ≥ 9 sumando esclerodactilia/puffy fingers, lesiones en pulpejos, telangiectasias, patrón capilaroscópico anormal, HAP/EPI, Raynaud y autoanticuerpos específicos (anti-centrómero, anti-Scl-70/topoisomerasa I, anti-ARN polimerasa III).',
      ],
      distinctionNote:
        'La capilaroscopía del lecho ungueal es fundamental para distinguir Raynaud primario de esclerosis sistémica temprana.',
    },
    diagnosticoClinico:
      'Diagnóstico médico mediante exploración cutánea (índice modificado de Rodnan), capilaroscopía periungueal, panel de autoanticuerpos y cribado orgánico (TC torácica de alta resolución, pruebas de función pulmonar, ecocardiograma).',
    pruebasLaboratorio: [
      'ANA (patrón nucleolar o centromérico), anti-Scl-70 (topoisomerasa I), anti-centrómero y anti-ARN polimerasa III.',
      'Función renal, péptido natriurético (NT-proBNP) y evaluación de malabsorción cuando hay compromiso digestivo.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Recomendaciones EULAR 2023 para el tratamiento de ES (Del Galdo et al.)',
      principles: [
        'Tratamiento dirigido por órgano: calcioantagonistas, inhibidores de PDE-5 o iloprost para Raynaud/úlceras digitales; antagonistas de endotelina/prostaciclinas en HAP.',
        'Micofenolato, tocilizumab, rituximab o antifibróticos (nintedanib) en enfermedad pulmonar intersticial progresiva.',
        'Inhibidores de la bomba de protones para reflujo gastroesofágico y IECA inmediatos en crisis renal esclerodérmica (evitando dosis altas de corticoides en subtipos de alto riesgo).',
      ],
      educationalNotice:
        'Resumen formativo basado en la actualización EULAR 2023; requiere manejo multidisciplinario especializado.',
    },
    pronostico:
      'Variable según subtipo (limitado vs. difuso) y presencia de fibrosis pulmonar o hipertensión arterial pulmonar, principales causas actuales de morbimortalidad.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'La hipovitaminosis D es particularmente frecuente en pacientes con esclerosis sistémica, a menudo con niveles marcadamente bajos (<15–20 ng/mL).',
      mecanismosFisiopatologicos:
        'Convergen factores propios de la enfermedad: fibrosis cutánea que puede alterar la síntesis epidérmica de previtamina D3, malabsorción intestinal por afectación del tracto gastrointestinal (sobrecrecimiento bacteriano/fibrosis) y menor exposición al aire libre.',
      asociacionesObservacionales:
        'Estudios observacionales han asociado niveles bajos de 25(OH)D con mayor extensión cutánea, úlceras digitales o disfunción pulmonar en cohortes transversales.',
      ensayosClinicos:
        'No existen ensayos clínicos aleatorizados concluyentes que demuestren que la suplementación con vitamina D revierta la fibrosis cutánea, pulmonar o la vasculopatía en ES.',
      limitacionesEvidencia:
        'La malabsorción intestinal y la afectación cutánea explican gran parte de la deficiencia secundaria; se vigila para preservar salud ósea sin atribuirle efecto antifibrótico clínico probado.',
    },
    referenceIds: ['ssc-2013-criteria', 'ssc-2023-eular', 'lib-nih-ods'],
  },
  {
    id: 'sjogren',
    name: 'Síndrome de Sjögren',
    acronym: 'SSp',
    definicion:
      'Enfermedad autoinmune sistémica crónica caracterizada por infiltración linfoplasmocitaria de glándulas exocrinas (principalmente salivales y lagrimales) que ocasiona sequedad mucosa (síndrome seco) y posibles manifestaciones extraglandulares.',
    epidemiologia:
      'Afecta predominantemente a mujeres (~9:1), con edad media de diagnóstico entre los 40 y 60 años.',
    fisiopatologia:
      'Activación crónica del epitelio ductal glandular ("epitelitis autoinmune"), infiltración focal de linfocitos T y B con formación ocasional de estructuras linfoides ectópicas, hiperactivación de linfocitos B (hipergammaglobulinemia, anti-SSA/Ro, anti-SSB/La) y señalización de interferón.',
    manifestacionesClinicas: [
      'Xeroftalmía (sensación de arenilla ocular) y xerostomía (sequedad bucal, caries cervicales, hipertrofia parotídea).',
      'Fatiga crónica, artralgias y fenómeno de Raynaud.',
      'Compromiso extraglandular: neumonitis intersticial, acidosis tubular renal distal, neuropatía periférica, vasculitis crioglobulinémica y mayor vigilancia ante linfoma de zona marginal.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios de Clasificación ACR/EULAR 2016 (Shiboski et al.)',
      keyCriteria: [
        'Aplicable tras síntomas de sequedad ocular/oral ≥ 3 meses o puntuación ESSDAI sistémica ≥ 1, excluyendo causas secundarias (radiación cabeza/cuello, VHC, sarcoidosis, IgG4, etc.).',
        'Puntuación ≥ 4 puntos ponderando: biopsia de glándula salival menor con sialoadenitis linfocítica focal (focus score ≥ 1, 3 pts), positividad anti-SSA/Ro (3 pts), tinción ocular OSS ≥ 5 (1 pt), test de Schirmer ≤ 5 mm/5 min (1 pt) y flujo salival no estimulado ≤ 0.1 mL/min (1 pt).',
      ],
      distinctionNote:
        'La sarcoidosis o la enfermedad relacionada con IgG4 deben descartarse siempre al diagnosticar un posible Sjögren.',
    },
    diagnosticoClinico:
      'Integración de pruebas objetivas de disfunción lagrimal/salival, serología anti-SSA/Ro e histopatología de glándula salival menor cuando está indicada.',
    pruebasLaboratorio: [
      'ANA, anti-SSA/Ro, anti-SSB/La, Factor Reumatoide e inmunoglobulinas séricas (hipergammaglobulinemia policlonal).',
      'Complemento (C3, C4), crioglobulinas y electroforesis de proteínas en seguimiento de riesgo linfoproliferativo.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Recomendaciones EULAR para manejo de Sjögren (Ramos-Casals et al., publicado 2020)',
      principles: [
        'Manejo tópico de primera línea para sequedad ocular (lágrimas artificiales, ciclosporina tópica en casos seleccionados) y oral (medidas higiénicas, estimulantes salivales o pilocarpina).',
        'Tratamiento sistémico reservado para enfermedad extraglandular activa (ESSDAI), ajustado al órgano afectado (corticoides breves, inmunosupresores convencionales o terapias dirigidas a células B en manifestaciones graves).',
      ],
      educationalNotice:
        'Síntesis académica de recomendaciones EULAR (2020); requiere evaluación oftalmológica, odontológica y reumatológica.',
    },
    pronostico:
      'Generalmente favorable en formas limitadas a mucosas; un subgrupo con púrpura palpable, complemento bajo o crioglobulinas requiere vigilancia estrecha por afectación sistémica y riesgo linfoproliferativo.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'Estudios observacionales reportan prevalencia variable de niveles bajos de 25(OH)D en cohortes de Sjögren primario, sin patrón uniforme frente a controles locales.',
      mecanismosFisiopatologicos:
        'Interés experimental por la presencia de VDR en tejido glandular y en la regulación de linfocitos B hiperactivos e inmunidad mucosa.',
      asociacionesObservacionales:
        'Algunas series han explorado vínculos con neuropatía, fatiga o densidad mineral ósea (especialmente cuando coexiste acidosis tubular renal distal o corticoterapia), con resultados heterogéneos.',
      ensayosClinicos:
        'Faltan ensayos clínicos aleatorizados controlados específicos en síndrome de Sjögren primario que demuestren mejoría de secreción glandular o actividad sistémica con vitamina D.',
      limitacionesEvidencia:
        'Evidencia clínica aún insuficiente para recomendar suplementación más allá de las metas nutricionales generales o manejo de osteopenia asociada.',
    },
    referenceIds: ['sjogren-2016-criteria', 'sjogren-2020-eular', 'lib-pubmed'],
  },
  {
    id: 'espondiloartritis',
    name: 'Espondiloartritis',
    acronym: 'EspA',
    definicion:
      'Grupo de enfermedades inflamatorias inmunomediadas interrelacionadas (espondiloartritis axial radiográfica y no radiográfica, artritis psoriásica, artritis reactiva y asociada a EII) centradas en entesitis, sacroileítis y compromiso axial/periférico.',
    epidemiologia:
      'Prevalencia conjunta estimada de ~0.5–1.5% según población y frecuencia de HLA-B27; inicio típico antes de los 45 años.',
    fisiopatologia:
      'Estrés mecánico entesial, disbiosis mucosa intestinal y presentación/plegamiento asociado a HLA-B27 que activan el eje IL-23 / IL-17, impulsando tanto inflamación erosiva como neoformación ósea patológica (sindesmofitos).',
    manifestacionesClinicas: [
      'Lumbalgia inflamatoria crónica (>3 meses, inicio <45 años, mejoría con ejercicio y rigidez matutina).',
      'Entesitis (tendón de Aquiles, fascia plantar), dactilitis ("dedo en salchicha") y oligoartritis asimétrica de predominio en miembros inferiores.',
      'Manifestaciones extramusculoesqueléticas: uveítis anterior aguda, psoriasis y enfermedad inflamatoria intestinal.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios ASAS de Espondiloartritis Axial (Rudwaleit et al., 2009)',
      keyCriteria: [
        'Entrada: lumbalgia de ≥ 3 meses de duración con inicio antes de los 45 años.',
        'Brazo de imagen: sacroileítis en resonancia magnética o radiografía más ≥ 1 rasgo de EspA.',
        'Brazo clínico: positividad HLA-B27 más ≥ 2 rasgos de EspA (lumbalgia inflamatoria, artritis, entesitis, uveítis, dactilitis, psoriasis, EII, buena respuesta a AINE, antecedente familiar o PCR elevada).',
      ],
      distinctionNote:
        'Los criterios ASAS permiten clasificar formas no radiográficas; el diagnóstico clínico exige excluir causas mecánicas, infecciosas o degenerativas de edema óseo sacroilíaco.',
    },
    diagnosticoClinico:
      'Evaluación clínica del dolor lumbar inflamatorio y entesitis, apoyada en resonancia magnética sacroilíaca (edema óseo en secuencias STIR/T2), radiografía pélvica, PCR y tipaje HLA-B27.',
    pruebasLaboratorio: [
      'Tipaje HLA-B27 (valor orientativo en contexto compatible, nunca diagnóstico aislado).',
      'PCR y VSG (normales en una proporción relevante de casos activos).',
      'Estudio de 25(OH)D o metabolismo óseo cuando existe sospecha de osteoporosis secundaria axial o EII asociada.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Recomendaciones ASAS-EULAR 2022 para EspA axial (Ramiro et al.)',
      principles: [
        'Educación del paciente y ejercicio físico regular como pilar fundamental en todas las etapas.',
        'Antiinflamatorios no esteroideos (AINE) como primera línea farmacológica sintomática en enfermedad activa sin contraindicaciones.',
        'Escalamiento a FAME biológicos (anti-TNF, anti-IL-17) o inhibidores JAK en pacientes con actividad persistente pese a tratamiento convencional (puntuación ASDAS ≥ 2.1).',
      ],
      educationalNotice:
        'Resumen académico de la actualización ASAS-EULAR 2022; la selección terapéutica debe considerar manifestaciones extraarticulares como uveítis o EII.',
    },
    pronostico:
      'El control temprano de la inflamación mejora significativamente la función física y la calidad de vida, aunque la inflamación axial crónica no controlada conlleva riesgo paradójico de anquilosis y fracturas vertebrales osteoporóticas.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'Estudios observacionales describen niveles reducidos de 25(OH)D en espondiloartritis axial y artritis psoriásica, especialmente en enfermedad con EII coexistente (malabsorción) o alta actividad inflamatoria.',
      mecanismosFisiopatologicos:
        'Se investiga la interacción entre vitamina D, eje IL-23/IL-17, integridad de barrera intestinal y remodelado óseo trabecular vertebral (donde paradójicamente coexisten sindesmofitos corticales y osteoporosis trabecular).',
      asociacionesObservacionales:
        'Algunas cohortes reportan correlación inversa con índices de actividad (BASDAI/ASDAS) o densidad mineral ósea de cadera/columna.',
      ensayosClinicos:
        'No hay ensayos clínicos aleatorizados definitivos que prueben que suplementar vitamina D reduzca la progresión radiográfica axial o reemplace AINE/anti-TNF/anti-IL-17.',
      limitacionesEvidencia:
        'La malabsorción en EII asociada y el sedentarismo por dolor lumbar actúan como confusores importantes. Su vigilancia resulta clave dentro de la salud ósea integral.',
    },
    referenceIds: ['spa-2009-asas', 'spa-2022-eular', 'lib-pubmed'],
  },
  {
    id: 'vasculitis',
    name: 'Vasculitis sistémicas',
    acronym: 'Vasc / AAV',
    definicion:
      'Grupo heterogéneo de enfermedades definidas por inflamación de la pared de vasos sanguíneos (pequeño, mediano o gran calibre), con necrosis fibrinoide o granulomatosis, isquemia tisular y riesgo de daño orgánico grave.',
    epidemiologia:
      'Incidencia baja (~10–30 casos/millón/año según subtipo: vasculitis asociadas a ANCA [GPA, MPA, EGPA] y vasculitis de grandes vasos como arteritis de células gigantes).',
    fisiopatologia:
      'En vasculitis asociadas a ANCA (AAV), los anticuerpos frente a proteinasa-3 (PR3) o mieloperoxidasa (MPO) activan neutrófilos cebados por citocinas y activan la vía alternativa del complemento (C5a), generando lesión endotelial microvascular en riñón, pulmón y nervio periférico.',
    manifestacionesClinicas: [
      'Síntomas constitucionales (fiebre, pérdida de peso), púrpura palpable y mononeuritis múltiple.',
      'Compromiso ORL/pulmonar (sinusitis destructiva, nódulos pulmonares, hemorragia alveolar) y glomerulonefritis rápidamente progresiva (hematuria dismórfica, deterioro renal).',
      'En vasculitis de grandes vasos: cefalea temporal nueva, claudicación mandibular y polimialgia reumática.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios de Clasificación ACR/EULAR 2022 para AAV (estudio DCVAS)',
      keyCriteria: [
        'Aplicables únicamente tras confirmar un diagnóstico clínico de vasculitis de pequeño o mediano vaso y excluir imitadores (infecciones, fármacos, neoplasias).',
        'Sistemas ponderados específicos para GPA (c-ANCA/PR3, afectación nasal/pulmonar, granulomas), MPA (p-ANCA/MPO, glomerulonefritis pauciinmune/EPI) y EGPA (asma obstructiva, eosinofilia ≥1×10⁹/L, pólipos nasales).',
      ],
      distinctionNote:
        'Los criterios 2022 ACR/EULAR NO sirven para hacer el diagnóstico inicial de vasculitis; primero debe establecerse clínicamente la presencia de vasculitis y descartar sepsis o endocarditis.',
    },
    diagnosticoClinico:
      'Requiere confirmación clínico-serológica urgente y frecuentemente biopsia de órgano diana (renal, cutánea, nasal o arteria temporal) junto con estudios de imagen vascular.',
    pruebasLaboratorio: [
      'ANCA por inmunofluorescencia y ELISA específico anti-PR3 y anti-MPO.',
      'Creatinina sérica, análisis microscópico de orina (cilindros hemáticos), hemograma (eosinofilia en EGPA), PCR y VSG.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Recomendaciones EULAR 2022 para el manejo de AAV (Hellmich et al.)',
      principles: [
        'Inducción de remisión en enfermedad con amenaza orgánica mediante combinación de glucocorticoides (con pauta de reducción rápida) y rituximab o ciclofosfamida.',
        'Consideración de avacopán (antagonista del receptor C5a) como estrategia ahorradora de glucocorticoides en inducción de GPA/MPA.',
        'Terapia de mantenimiento con rituximab (o azatioprina/metotrexato) y profilaxis infecciosa/ósea.',
      ],
      educationalNotice:
        'Patologías de potencial gravedad orgánica; las pautas EULAR 2022 subrayan evaluación urgente hospitalaria o especializada.',
    },
    pronostico:
      'Sin tratamiento inmunosupresor oportuno conllevan alta mortalidad; con terapias actuales la mayoría alcanza remisión, siendo clave prevenir recaídas y toxicidad acumulada por glucocorticoides.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'Series clínicas en vasculitis asociadas a ANCA y arteritis de células gigantes describen alta frecuencia de niveles bajos de 25(OH)D durante fases activas y bajo corticoterapia prolongada.',
      mecanismosFisiopatologicos:
        'Se han estudiado posibles interacciones experimentales de 1,25(OH)2D sobre activación neutrofílica, células endoteliales y equilibrio Th17/Treg, aunque sin validación clínica causal en humanos.',
      asociacionesObservacionales:
        'La inflamación aguda grave, el deterioro de función renal (que reduce CYP27B1 renal) y las dosis altas de glucocorticoides explican en gran medida las alteraciones observadas en el eje de la vitamina D.',
      ensayosClinicos:
        'No existen ensayos clínicos aleatorizados que demuestren beneficio de la vitamina D para inducir o mantener remisión en vasculitis sistémicas.',
      limitacionesEvidencia:
        'En AAV con afectación renal o exposición elevada a glucocorticoides, la evaluación de calcio, fósforo, PTH y 25(OH)D forma parte del soporte metabólico óseo médico, nunca del tratamiento de la vasculitis.',
    },
    referenceIds: ['vasc-2022-criteria', 'vasc-2022-eular', 'lib-nih-ods'],
  },
  {
    id: 'miopatias-inflamatorias',
    name: 'Miopatías inflamatorias',
    acronym: 'MII',
    definicion:
      'Grupo heterogéneo de enfermedades autoinmunes adquiridas del músculo esquelético (dermatomiositis, polimiositis, miopatía necrosante inmunomediada, síndrome antisintetasa y miositis por cuerpos de inclusión) caracterizadas por debilidad muscular proximal e inflamación inmunomediada.',
    epidemiologia:
      'Incidencia estimada de ~2–10 casos por millón al año; distribución bimodal (infancia en dermatomiositis juvenil y edad adulta 40–60 años).',
    fisiopatologia:
      'Participan lesión microvascular mediada por complemento y firma de interferón tipo I (dermatomiositis), citotoxicidad mediada por linfocitos T CD8+ sobre fibras que expresan MHC clase I, autoanticuerpos específicos de miositis (MSA) y mecanismos degenerativos/inflamatorios en miositis por cuerpos de inclusión.',
    manifestacionesClinicas: [
      'Debilidad muscular proximal simétrica (dificultad para levantarse de una silla, subir escaleras o peinarse) y disfagia en casos con compromiso faríngeo.',
      'Lesiones cutáneas patognomónicas en dermatomiositis: pápulas de Gottron y eritema en heliotropo.',
      'Compromiso extramuscular: enfermedad pulmonar intersticial (muy asociada a anticuerpos antisintetasa y anti-MDA5) y despistaje dirigido de neoplasia oculta según perfil de riesgo en adultos.',
    ],
    criteriosClasificacion: {
      guidelineLabel: 'Criterios de Clasificación EULAR/ACR 2017 para MII (Lundberg et al.)',
      keyCriteria: [
        'Modelo basado en puntuación probabilística usando variables clínicas (edad, patrón de debilidad proximal, disfagia), lesiones cutáneas de dermatomiositis, laboratorio (CK, LDH, AST/ALT, anti-Jo-1) y hallazgos de biopsia muscular.',
        'Permite clasificar pacientes en MII probable/definida incluso cuando no se dispone de biopsia muscular en presentaciones cutáneas clásicas.',
      ],
      distinctionNote:
        'Es imprescindible diferenciar miopatías inflamatorias autoinmunes de miopatías metabólicas, endocrinas (incluyendo osteomalacia grave con debilidad proximal), tóxicas por estatinas no inmunes o distrofias.',
    },
    diagnosticoClinico:
      'Integración de debilidad muscular objetiva, elevación enzimática muscular, panel de autoanticuerpos de miositis, resonancia magnética muscular, electromiografía y biopsia muscular.',
    pruebasLaboratorio: [
      'Creatina quinasa (CK), aldolasa, LDH, AST y ALT.',
      'Panel extendido de autoanticuerpos específicos y asociados a miositis (anti-Jo-1, otros antisintetasa, anti-TIF1γ, anti-MDA5, anti-SRP, anti-HMGCR).',
      'Evaluación metabólica complementaria (TSH, electrolitos, 25(OH)D) como diagnóstico diferencial de debilidad proximal.',
    ],
    tratamientoGuias: {
      guidelineLabel: 'Principios actuales basados en evidencia y consensos reumatológicos',
      principles: [
        'Glucocorticoides sistémicos iniciales combinados tempranamente con agentes ahorradores de corticoides (metotrexato, azatioprina o micofenolato; tacrolimus o rituximab en enfermedad refractaria o EPI antisintetasa).',
        'Inmunoglobulina intravenosa (IGIV) en cuadros graves, disfagia o dermatomiositis refractaria.',
        'Rehabilitación física supervisada una vez controlada la fase inflamatoria aguda.',
      ],
      educationalNotice:
        'Contenido educativo general basado en literatura reumatológica; la miositis por cuerpos de inclusión responde escasamente a inmunosupresión estándar.',
    },
    pronostico:
      'Depende del subtipo serológico/histológico, la presencia de enfermedad pulmonar intersticial (p. ej., anti-MDA5) y la asociación paraneoplásica en subgrupos adultos.',
    relacionVitaminaD: {
      concentraciones25OHD:
        'Se observan niveles frecuentemente bajos de 25(OH)D en cohortes de dermatomiositis y polimiositis, atribuibles a fotoprotección en dermatomiositis fotosensible, limitación motora y corticoterapia.',
      mecanismosFisiopatologicos:
        'El músculo esquelético expresa VDR; tanto la deficiencia grave de vitamina D (osteomalacia) como las miopatías inflamatorias producen debilidad muscular proximal, lo que exige diagnóstico diferencial clínico cuidadoso (CK normal en osteomalacia pura frente a CK elevada en MII activa).',
      asociacionesObservacionales:
        'Algunos estudios exploratorios han descrito menores concentraciones de 25(OH)D en pacientes activos o tratados crónicamente con glucocorticoides.',
      ensayosClinicos:
        'No existen ensayos clínicos aleatorizados que demuestren que la suplementación con vitamina D trate la inflamación muscular autoinmune o reemplace inmunosupresores.',
      limitacionesEvidencia:
        'La fotosensibilidad de la dermatomiositis y el uso prolongado de glucocorticoides condicionan deficiencia secundaria; evaluar 25(OH)D ayuda a prevenir pérdida ósea y descartar debilidad osteomalácica concomitante.',
    },
    referenceIds: ['myositis-2017-criteria', 'lib-nih-ods', 'lib-pubmed'],
  },
];

export const RHEUM_GLOSSARY: RheumGlossaryItem[] = [
  {
    term: 'Criterios de clasificación vs. Criterios diagnósticos',
    category: 'Reumatología',
    definition:
      'Los criterios de clasificación (EULAR/ACR, ASAS) estandarizan cohortes homogéneas para investigación y ensayos clínicos; el diagnóstico médico individual considera el cuadro completo y puede realizarse aun sin cumplir todos los criterios clasificatorios.',
  },
  {
    term: 'VDR (Receptor de Vitamina D)',
    category: 'Vitamina D y VDR',
    definition:
      'Factor de transcripción nuclear activado por 1,25(OH)2D que heterodimeriza con RXR y regula expresión génica en células epiteliales, óseas e inmunitarias.',
  },
  {
    term: 'CYP27B1 extrarrenal',
    category: 'Vitamina D y VDR',
    definition:
      'Enzima 1α-hidroxilasa expresada en macrófagos y células dendríticas bajo estímulos inmunológicos (TLR/IFN-γ), independiente del control endocrino por PTH.',
  },
  {
    term: 'Tolerancia inmunológica',
    category: 'Inmunología',
    definition:
      'Estado de no reactividad funcional del sistema inmunitario frente a antígenos propios, sostenido por deleción clonal central y regulación periférica (Treg).',
  },
  {
    term: 'Linfocitos Treg (FOXP3+)',
    category: 'Inmunología',
    definition:
      'Subpoblación de linfocitos T CD4+ especializados en suprimir respuestas inmunes excesivas o autorreactivas mediante IL-10, TGF-β y contacto celular.',
  },
  {
    term: 'Célula dendrítica tolerogénica',
    category: 'Inmunología',
    definition:
      'Célula presentadora de antígeno con baja expresión de moléculas coestimuladoras (CD80/CD86) que favorece anergia o diferenciación hacia linfocitos Treg.',
  },
  {
    term: 'Eje IL-23 / IL-17',
    category: 'Reumatología',
    definition:
      'Vía inflamatoria clave en entesitis, espondiloartritis y artritis psoriásica que conecta señales innatas mucosas/mecánicas con linfocitos Th17.',
  },
  {
    term: 'Causalidad inversa',
    category: 'Vitamina D y VDR',
    definition:
      'Fenómeno en el que la enfermedad reumatológica (por inflamación crónica, menor exposición solar, fotoprotección o fármacos) reduce 25(OH)D, sin que el nivel bajo sea la causa primaria.',
  },
  {
    term: 'ANA (Anticuerpos antinucleares)',
    category: 'Reumatología',
    definition:
      'Autoanticuerpos dirigidos contra componentes nucleares/citoplasmáticos; criterio de entrada en LES 2019 (≥1:80), aunque también pueden aparecer en otras conectivopatías o personas sanas.',
  },
  {
    term: 'ANCA (Anti-PR3 / Anti-MPO)',
    category: 'Reumatología',
    definition:
      'Anticuerpos anticitoplasma de neutrófilos asociados a vasculitis de pequeños vasos (GPA, MPA y un subgrupo de EGPA).',
  },
  {
    term: 'Estrategia Treat-to-Target (T2T)',
    category: 'Reumatología',
    definition:
      'Principio de manejo recomendado por EULAR en AR y EspA que consiste en fijar una meta objetiva (remisión o baja actividad) y ajustar tratamiento periódicamente hasta alcanzarla.',
  },
  {
    term: 'Catelicidina (LL-37)',
    category: 'Vitamina D y VDR',
    definition:
      'Péptido antimicrobiano de la inmunidad innata cuya transcripción en macrófagos humanos es inducida por el complejo calcitriol–VDR.',
  },
];

export const RHEUM_QUESTIONS: RheumQuestion[] = [
  {
    id: 'rq-1',
    type: 'multiple_choice',
    question:
      '¿Qué diferencia fundamental existe entre los criterios de clasificación EULAR/ACR y el diagnóstico clínico en reumatología?',
    options: [
      'Los criterios de clasificación reemplazan por completo el juicio médico y prohíben tratar si falta 1 punto.',
      'Los criterios de clasificación están diseñados para estandarizar cohortes de investigación con alta especificidad, mientras que el diagnóstico clínico evalúa integralmente al paciente individual.',
      'Solo los criterios de clasificación utilizan pruebas de laboratorio.',
      'Los criterios diagnósticos solo se aplican en ensayos clínicos aleatorizados.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. Los criterios EULAR/ACR/ASAS sirven para definir poblaciones homogéneas en investigación; un médico puede diagnosticar y tratar una enfermedad temprana antes de que cumpla todos los ítems clasificatorios.',
    feedbackIncorrect:
      'Revisa esta distinción clave: los criterios de clasificación son herramientas estandarizadas de investigación, no listas rígidas excluyentes del diagnóstico médico.',
    referenceId: 'sle-2019-criteria',
  },
  {
    id: 'rq-2',
    type: 'clinical_case',
    caseScenario:
      'Caso clínico educativo: Mujer de 29 años con eritema malar fotosensible, artritis en manos, proteinuria leve y ANA 1:320 con anti-dsDNA positivo. Presenta 25(OH)D sérica de 14 ng/mL tras 2 años de fotoprotección estricta y prednisona.',
    question:
      '¿Cuál es la interpretación más rigurosa sobre su nivel bajo de 25(OH)D y el manejo según EULAR 2023?',
    options: [
      'Su nivel bajo de 25(OH)D sustituye a la hidroxicloroquina como tratamiento base del LES.',
      'La fotoprotección estricta y los glucocorticoides favorecen concentraciones bajas de 25(OH)D; la vitamina D no reemplaza la hidroxicloroquina ni la inmunosupresión recomendada por EULAR 2023.',
      'Debe suspender el protector solar para normalizar su vitamina D.',
      'Un nivel de 14 ng/mL confirma por sí solo diagnóstico de nefritis lúpica.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Exacto. En LES convergen evitación solar por fotosensibilidad y catabolismo inducido por glucocorticoides; la guía EULAR 2023 recomienda hidroxicloroquina, fotoprotección y minimización de corticoides.',
    feedbackIncorrect:
      'Incorrecto. Nunca debe suspenderse la fotoprotección en LES ni reemplazar terapias modificadoras (hidroxicloroquina) por suplementos de vitamina D.',
    referenceId: 'sle-2023-eular',
  },
  {
    id: 'rq-3',
    type: 'multiple_choice',
    question:
      '¿Qué característica distingue a la enzima CYP27B1 de macrófagos y células dendríticas frente a la CYP27B1 del túbulo proximal renal?',
    options: [
      'En células inmunitarias responde a señales inflamatorias y TLR (como IFN-γ) en lugar de ser regulada por PTH.',
      'En macrófagos convierte calcitriol en colecalciferol inactivo.',
      'Solo existe en linfocitos B de memoria.',
      'Requiere radiación UVB directa dentro de la mitocondria renal.',
    ],
    correctIndex: 0,
    feedbackCorrect:
      'Correcto. La expresión extrarrenal de CYP27B1 en inmunidad se induce por estímulos microbianos y citocinas, sin el freno hormonal clásico de PTH/FGF23.',
    feedbackIncorrect:
      'Recuerda: la CYP27B1 extrarrenal en macrófagos es activada por señales inmunitarias/TLR (independiente de PTH), lo que explica la producción local de calcitriol.',
    referenceId: 'lib-nih-ods',
  },
  {
    id: 'rq-4',
    type: 'clinical_case',
    caseScenario:
      'Caso clínico educativo: Paciente de 44 años con dolor proximal en muslos y hombros al subir escaleras, pápulas violáceas en nudillos, CK sérica en 2,400 U/L y 25(OH)D en 22 ng/mL.',
    question:
      'Al diferenciar una miopatía inflamatoria idiopática (MII) de una miopatía osteomalácica por deficiencia grave de vitamina D, ¿qué dato apoya primordialmente MII?',
    options: [
      'Concentración de 25(OH)D de 22 ng/mL (rango poblacional suficiente NASEM).',
      'Presencia de pápulas cutáneas características (Gottron) y marcada elevación de creatina quinasa (CK) de 2,400 U/L.',
      'Ausencia de inflamación en todo el organismo.',
      'Respuesta exclusiva a suplementación oral de vitamina D sin valoración reumatológica.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. Aunque ambas entidades cursan con debilidad proximal, las lesiones de dermatomiositis y la marcada elevación de CK apuntan a miopatía inflamatoria inmunomediada, no a osteomalacia aislada.',
    feedbackIncorrect:
      'Incorrecto. La osteomalacia suele cursar con 25(OH)D muy baja (<12 ng/mL) y CK normal o mínimamente alterada, mientras que pápulas de Gottron + CK muy alta orientan a dermatomiositis.',
    referenceId: 'myositis-2017-criteria',
  },
  {
    id: 'rq-5',
    type: 'multiple_choice',
    question:
      '¿Qué mostraron conjuntamente el ensayo aleatorizado VITAL (BMJ 2022) y su extensión observacional de seguimiento a 2 años (Arthritis & Rheumatology 2024) sobre incidencia de enfermedad autoinmune?',
    options: [
      'La vitamina D curó el 100% de los casos de artritis reumatoide activa.',
      'Durante 5.3 años de ensayo, 2,000 UI/día de vitamina D3 redujeron la incidencia global de enfermedad autoinmune confirmada, pero ese efecto se atenuó en los 2 años posteriores tras suspender la suplementación.',
      'La vitamina D incrementó significativamente la incidencia de vasculitis ANCA.',
      'Solo se incluyeron pacientes con esclerosis sistémica avanzada.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. Hahn et al. (2022) reportaron HR 0.78 en 5.3 años, y Costenbader et al. (2024) documentaron atenuación del beneficio tras cesar la suplementación diaria, sin demostrar efecto terapéutico en enfermedad ya establecida.',
    feedbackIncorrect:
      'Revisa los resultados reales de VITAL (2022 y 2024): evaluó prevención primaria en adultos mayores, mostrando reducción modesta durante la toma activa que se atenuó tras suspenderla.',
    referenceId: 'vital-autoimmune-2024',
  },
  {
    id: 'rq-6',
    type: 'clinical_case',
    caseScenario:
      'Caso clínico educativo: Varón de 31 años con lumbalgia inflamatoria crónica de 18 meses de evolución, rigidez matutina >1 hora, antecedente de uveítis anterior aguda y HLA-B27 positivo.',
    question:
      'Según las recomendaciones ASAS-EULAR 2022 para espondiloartritis axial, ¿cuál es el abordaje inicial correcto frente a la evidencia sobre vitamina D?',
    options: [
      'Indicar vitamina D en dosis altas como único tratamiento antiinflamatorio.',
      'Base de educación, ejercicio físico regular y AINE (con escalamiento a anti-TNF/anti-IL-17/JAKi si persiste actividad), entendiendo que la vitamina D no sustituye estas terapias.',
      'Confirmar espondiloartritis únicamente mediante medición de 1,25(OH)2D.',
      'Evitar cualquier actividad física y reposo absoluto.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. ASAS-EULAR 2022 establece ejercicio + AINE como base inicial (y biológicos/JAKi si actividad persistente); la vitamina D no trata la sacroileítis ni frena sindesmofitos.',
    feedbackIncorrect:
      'Incorrecto. Las guías ASAS-EULAR 2022 priorizan educación, ejercicio regular y AINE (y terapia dirigida si refractariedad), sin papel curativo demostrado de vitamina D.',
    referenceId: 'spa-2022-eular',
  },
  {
    id: 'rq-7',
    type: 'multiple_choice',
    question:
      'Según la actualización EULAR 2022 para artritis reumatoide (Smolen et al.), ¿qué fármaco continúa siendo el ancla de primera línea dentro de la estrategia treat-to-target salvo contraindicación?',
    options: [
      'Colecalciferol 4,000 UI/día en monoterapia',
      'Metotrexato (FAME sintético convencional)',
      'Glucocorticoides en dosis altas de por vida',
      'Avacopán en monoterapia',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Exacto. EULAR 2022 ratifica al metotrexato como FAME de primera línea (con corticoides únicamente como puente breve), ajustando hacia biológicos o JAKi si no se logra la meta.',
    feedbackIncorrect:
      'Revisa las guías EULAR 2022 de AR: el metotrexato es el FAME convencional de primera línea bajo estrategia treat-to-target.',
    referenceId: 'ra-2022-eular',
  },
  {
    id: 'rq-8',
    type: 'clinical_case',
    caseScenario:
      'Caso clínico educativo: Paciente con granulomatosis con poliangeítis (GPA, PR3-ANCA positivo) y afectación renal en tratamiento de inducción con rituximab y pauta descendente de glucocorticoides.',
    question:
      '¿Qué afirmación refleja adecuadamente el papel del metabolismo de la vitamina D en este contexto clínico?',
    options: [
      'No es necesario evaluar el metabolismo mineral óseo mientras reciba glucocorticoides.',
      'La función renal alterada y los glucocorticoides justifican seguimiento médico de salud mineral ósea (calcio, fósforo, 25(OH)D), mientras la remisión depende de la inmunosupresión específica (EULAR 2022).',
      'Los anticuerpos PR3-ANCA se negativizan con suplementación oral de vitamina D2.',
      'Los criterios ACR/EULAR 2022 de vasculitis sirven para diagnosticar sin excluir infecciones.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. El compromiso renal (reducción de CYP27B1) y los corticoides incrementan el riesgo metabólico óseo, pero el control de la vasculitis exige inmunosupresión según EULAR 2022.',
    feedbackIncorrect:
      'Incorrecto. La remisión de AAV requiere inmunoterapia específica (EULAR 2022), mientras el control de vitamina D y calcio protege el metabolismo óseo ante corticoides y nefropatía.',
    referenceId: 'vasc-2022-eular',
  },
];
