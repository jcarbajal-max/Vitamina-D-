import { LIBRARY_RESOURCES } from '../utils/vitaminDCalculations';
import type { LibraryResource } from '../types/vitaminD';

export type VerifiedSourceId =
  | 'nih-ods'
  | 'endocrine-2024'
  | 'endocrine-2011'
  | 'nasem-2011'
  | 'who-elena'
  | 'vital-trial'
  | 'd2d-trial'
  | 'pubmed-portal';

export type EvidenceClassification =
  | 'Respaldado por evidencia'
  | 'Contenido educativo general';

export interface AcademyContentBlock {
  heading: string;
  body: string;
  classification: EvidenceClassification;
  sourceId?: VerifiedSourceId;
}

export interface AcademyUnit {
  id: string;
  courseId: string;
  order: number;
  title: string;
  durationMinutes: number;
  classification: EvidenceClassification;
  summary: string;
  objectives: string[];
  keyConcepts: string[];
  contentBlocks: AcademyContentBlock[];
  activity: {
    title: string;
    prompt: string;
    expectedTakeaway: string;
    chatPrompt: string;
  };
}

export interface AcademyCourse {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  estimatedMinutes: number;
  summary: string;
  objectives: string[];
  sourceIds: VerifiedSourceId[];
  units: AcademyUnit[];
}

export interface AcademyGlossaryTerm {
  id: string;
  term: string;
  category: 'Bioquímica' | 'Endocrinología' | 'Laboratorio' | 'Inmunología' | 'Metodología';
  definition: string;
  classification: EvidenceClassification;
  sourceId?: VerifiedSourceId;
}

export interface AcademyQuestion {
  id: string;
  courseId: string;
  type: 'multiple_choice' | 'clinical_case';
  caseScenario?: string;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackIncorrect: string;
  classification: EvidenceClassification;
  sourceId?: VerifiedSourceId;
}

export interface AcademySchemaDiagram {
  id: string;
  title: string;
  subtitle: string;
  classification: EvidenceClassification;
  sourceId?: VerifiedSourceId;
  steps: Array<{
    badge: string;
    title: string;
    detail: string;
  }>;
}

export function getVerifiedSourceById(id?: VerifiedSourceId): LibraryResource | undefined {
  if (!id) return undefined;
  return LIBRARY_RESOURCES.find((r) => r.id === id);
}

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'curso-fundamentos',
    number: 1,
    title: 'Fundamentos de vitamina D',
    subtitle: 'Química molecular, formas D2/D3, fuentes nutricionales y requerimientos poblacionales',
    level: 'Básico',
    estimatedMinutes: 35,
    summary:
      'Bases estructurales y nutricionales de la vitamina D, diferenciando ergocalciferol (D2) y colecalciferol (D3), junto con las ingestas dietéticas de referencia (IDR) y los límites superiores de seguridad.',
    objectives: [
      'Distinguir las características químicas y nutricionales de la vitamina D2 (ergocalciferol) y la vitamina D3 (colecalciferol).',
      'Identificar las fuentes dietéticas naturales, alimentos fortificados y el papel de la síntesis cutánea.',
      'Aplicar las Ingestas Dietéticas de Referencia (IDR) y el Límite Máximo Tolerable (UL) establecidos por NASEM / NIH ODS.',
    ],
    sourceIds: ['nih-ods', 'nasem-2011', 'who-elena'],
    units: [
      {
        id: 'u-fund-1',
        courseId: 'curso-fundamentos',
        order: 1,
        title: 'Naturaleza secosteroide y formas moleculares (D2 vs. D3)',
        durationMinutes: 12,
        classification: 'Contenido educativo general',
        summary:
          'Aunque se clasifica tradicionalmente como vitamina liposoluble, la vitamina D funciona biológicamente como una prohormona secosteroide derivada del colesterol.',
        objectives: [
          'Comprender por qué la vitamina D se comporta como prohormona secosteroide.',
          'Diferenciar el origen vegetal/fúngico de D2 frente al origen animal y cutáneo de D3.',
        ],
        keyConcepts: [
          'Secosteroide con anillo B abierto tras exposición fotolítica',
          'Ergocalciferol (D2): derivado del ergosterol',
          'Colecalciferol (D3): sintetizado en piel humana a partir de 7-dehidrocolesterol',
        ],
        contentBlocks: [
          {
            heading: 'Estructura bioquímica básica',
            body: 'La vitamina D pertenece al grupo de los secosteroides: moléculas esteroideas en las que uno de los enlaces carbono-carbono del anillo B (entre C9 y C10) se ha escindido por acción fotoquímica. Su naturaleza liposoluble condiciona su absorción intestinal mediante micelas y sales biliares, así como su almacenamiento y distribución en el tejido adiposo.',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'Diferencias entre vitamina D2 y vitamina D3',
            body: 'Según las síntesis técnicas de organismos de referencia, la vitamina D2 (ergocalciferol) proviene principalmente de fuentes fúngicas irradiadas y alimentos fortificados, mientras que la vitamina D3 (colecalciferol) se obtiene de fuentes animales y de la síntesis cutánea humana. Ambas se metabolizan a 25(OH)D en el hígado, aunque la vitamina D3 tiende a mantener incrementos más sostenidos de 25(OH)D sérica en diversas comparaciones farmacocinéticas.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nih-ods',
          },
        ],
        activity: {
          title: 'Actividad de análisis bioquímico',
          prompt:
            'Explica con tus propias palabras por qué una persona con síndrome de malabsorción lipídica tiene riesgo elevado de presentar bajas reservas de vitamina D oral, pero conserva la vía cutánea si recibe radiación UVB adecuada.',
          expectedTakeaway:
            'La absorción oral depende de sales biliares y formación de micelas en el intestino delgado proximal, mientras que la síntesis cutánea de D3 ocurre directamente en la epidermis a partir de 7-dehidrocolesterol sin requerir absorción intestinal.',
          chatPrompt:
            'Explica las diferencias bioquímicas, de biodisponibilidad y potencia entre la vitamina D2 y la vitamina D3 según el NIH Office of Dietary Supplements.',
        },
      },
      {
        id: 'u-fund-2',
        courseId: 'curso-fundamentos',
        order: 2,
        title: 'Fuentes alimentarias, IDR poblacionales y límite superior (UL)',
        durationMinutes: 12,
        classification: 'Respaldado por evidencia',
        summary:
          'Pocas fuentes alimentarias contienen vitamina D naturalmente; las agencias sanitarias establecen ingestas de referencia para cubrir las necesidades poblacionales de salud ósea.',
        objectives: [
          'Reconocer los principales alimentos con vitamina D natural o fortificada.',
          'Recordar las IDR de 600 UI/día (1–70 años) y 800 UI/día (>70 años) y el UL de 4,000 UI/día en adultos.',
        ],
        keyConcepts: [
          'IDR NASEM/NIH ODS: 600 UI/día (15 mcg) de 1 a 70 años; 800 UI/día (20 mcg) en >70 años',
          'Límite máximo tolerable (UL) en adultos: 4,000 UI/día (100 mcg/día)',
          'Escasez de fuentes naturales sin fortificación alimentaria',
        ],
        contentBlocks: [
          {
            heading: 'Fuentes nutricionales principales',
            body: 'Los pescados grasos de agua fría (salmón, caballa, sardinas) y los aceites de hígado de pescado concentran las mayores cantidades naturales de vitamina D3; en menor medida aportan la yema de huevo y ciertos hongos expuestos a luz UV (D2). En numerosos países, la leche, bebidas vegetales y cereales fortificados constituyen la principal fuente dietética cotidiana.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nih-ods',
          },
          {
            heading: 'Valores de referencia NASEM / IOM (2011)',
            body: 'El informe de la NASEM (antes IOM) estableció una Ingesta Dietética Recomendada (RDA/IDR) de 600 UI/día para personas de 1 a 70 años (incluyendo embarazo y lactancia) y de 800 UI/día para mayores de 70 años, asumiendo una exposición solar mínima y tomando la salud ósea como desenlace primario. Asimismo fijó el Límite Máximo Tolerable (UL) en 4,000 UI/día para adultos con el fin de evitar riesgos de hipercalcemia e hipercalciuria.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nasem-2011',
          },
        ],
        activity: {
          title: 'Actividad de cálculo nutricional',
          prompt:
            'Si 1 microgramo (mcg) de vitamina D equivale a 40 UI, convierte 600 UI/día, 800 UI/día y 4,000 UI/día a microgramos.',
          expectedTakeaway:
            '600 UI = 15 mcg/día; 800 UI = 20 mcg/día; 4,000 UI = 100 mcg/día.',
          chatPrompt:
            'Resume las ingestas dietéticas de referencia (IDR) y límites superiores tolerables de vitamina D según NASEM y NIH ODS.',
        },
      },
      {
        id: 'u-fund-3',
        courseId: 'curso-fundamentos',
        order: 3,
        title: 'Salud pública y prevención del raquitismo nutricional',
        durationMinutes: 11,
        classification: 'Respaldado por evidencia',
        summary:
          'Perspectiva global sobre prevención de deficiencia grave en lactantes, infancia temprana y gestación según recomendaciones de la OMS.',
        objectives: [
          'Identificar los grupos prioritarios para prevenir el raquitismo nutricional.',
          'Diferenciar entre prevención poblacional dirigida a grupos de riesgo y suplementación indiscriminada.',
        ],
        keyConcepts: [
          'Prevención del raquitismo nutricional en lactantes y niños pequeños',
          'Vigilancia en gestación en contextos de riesgo nutricional',
          'Enfoque basado en evidencia de WHO eLENA',
        ],
        contentBlocks: [
          {
            heading: 'Prioridades de salud pública (OMS / WHO eLENA)',
            body: 'La biblioteca electrónica de evidencia para acciones nutricionales (WHO eLENA) destaca que la deficiencia grave de vitamina D compromete la mineralización ósea en etapas de crecimiento rápido, provocando raquitismo nutricional en población pediátrica y osteomalacia en adultos. Se enfatiza la protección nutricional en lactantes, niños pequeños y embarazadas en contextos de baja exposición solar o riesgo nutricional.',
            classification: 'Respaldado por evidencia',
            sourceId: 'who-elena',
          },
          {
            heading: 'Equilibrio entre suficiencia y seguridad',
            body: 'Las estrategias de salud pública priorizan asegurar la cobertura básica de las necesidades óseas mediante alimentación fortificada, exposición solar segura y suplementación focalizada cuando está indicada, evitando dosis megaterapéuticas innecesarias sin supervisión clínica.',
            classification: 'Contenido educativo general',
          },
        ],
        activity: {
          title: 'Actividad reflexiva de salud pública',
          prompt:
            '¿Por qué los lactantes alimentados exclusivamente con leche materna y con exposición solar muy limitada representan un grupo de especial vigilancia para prevenir el raquitismo nutricional?',
          expectedTakeaway:
            'La leche materna contiene concentraciones bajas de vitamina D y, en ausencia de exposición UVB directa (desaconsejada sin protección en lactantes pequeños), requieren seguimiento pediátrico y estrategias preventivas específicas.',
          chatPrompt:
            '¿Qué enfoque adopta la OMS (WHO eLENA) respecto a la suplementación de vitamina D en lactantes y embarazo?',
        },
      },
    ],
  },
  {
    id: 'curso-metabolismo',
    number: 2,
    title: 'Metabolismo y regulación endocrina',
    subtitle: 'Síntesis epidérmica UVB, hidroxilación hepática y renal, PTH, FGF23 y catabolismo',
    level: 'Intermedio',
    estimatedMinutes: 40,
    summary:
      'Recorrido bioquímico y endocrino completo desde la fotoconversión del 7-dehidrocolesterol en la piel hasta la regulación hormonal del calcitriol y su inactivación por CYP24A1.',
    objectives: [
      'Describir la fotólisis cutánea por radiación UVB (290–315 nm) y los factores que la modulan.',
      'Explicar la secuencia enzimática CYP2R1 (hígado) → 25(OH)D y CYP27B1 (riñón) → 1,25(OH)2D.',
      'Analizar los bucles de retroalimentación hormonal entre PTH, FGF23, calcio, fósforo y CYP24A1.',
    ],
    sourceIds: ['nih-ods', 'nasem-2011'],
    units: [
      {
        id: 'u-met-1',
        courseId: 'curso-metabolismo',
        order: 1,
        title: 'Fotobiología cutánea (UVB 290–315 nm) y transporte plasmático',
        durationMinutes: 13,
        classification: 'Contenido educativo general',
        summary:
          'Cómo la energía ultravioleta B convierte el 7-dehidrocolesterol en previtamina D3, su isomerización térmica a colecalciferol y su unión a la proteína transportadora DBP.',
        objectives: [
          'Identificar la longitud de onda UVB responsable de la síntesis cutánea.',
          'Explicar el papel de la melanina, latitud, ángulo solar y proteína transportadora (DBP).',
        ],
        keyConcepts: [
          '7-dehidrocolesterol → Previtamina D3 → Vitamina D3 (isomerización térmica)',
          'Radiación UVB (290–315 nm)',
          'Proteína fijadora de vitamina D (DBP) en plasma',
        ],
        contentBlocks: [
          {
            heading: 'Síntesis epidérmica dependiente de UVB',
            body: 'En las capas basales y espinosas de la epidermis, los fotones UVB (290–315 nm) abren el anillo B del 7-dehidrocolesterol formando previtamina D3, que se isomeriza térmicamente hacia vitamina D3 (colecalciferol). La exposición prolongada no provoca toxicidad por vitamina D porque el exceso de previtamina D3 y D3 se fotodegrada hacia isómeros biológicamente inactivos (lumisterol y taquisterol).',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'Factores ambientales y transporte sanguíneo',
            body: 'La latitud elevada (>35° N/S durante los meses invernales), la nubosidad densa, el vidrio convencional (que bloquea UVB), la vestimenta y una mayor concentración de melanina epidérmica reducen la cantidad de fotones UVB disponibles. Una vez en la circulación, la vitamina D y sus metabolitos viajan mayoritariamente unidos a la proteína transportadora de vitamina D (DBP) y en menor proporción a la albúmina.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nih-ods',
          },
        ],
        activity: {
          title: 'Actividad integradora cutánea',
          prompt:
            '¿Por qué la exposición solar intensa nunca causa toxicidad sistémica por exceso de vitamina D, a diferencia de las dosis orales elevadas de suplementos?',
          expectedTakeaway:
            'La epidermis regula de forma automática la fotoisomerización convirtiendo el exceso de previtamina D3 en fotoproductos inactivos (lumisterol y taquisterol), mientras que la vía oral elude este freno fotoquímico.',
          chatPrompt:
            'Explica los mecanismos de autorregulación fotobiológica de la síntesis cutánea de vitamina D y el papel de la DBP.',
        },
      },
      {
        id: 'u-met-2',
        courseId: 'curso-metabolismo',
        order: 2,
        title: 'Activación enzimática hepática (CYP2R1) y renal (CYP27B1)',
        durationMinutes: 14,
        classification: 'Contenido educativo general',
        summary:
          'Conversión secuencial de colecalciferol en 25-hidroxivitamina D [25(OH)D, calcidiol] en el hígado y en 1,25-dihidroxivitamina D [1,25(OH)2D, calcitriol] en el túbulo proximal renal.',
        objectives: [
          'Distinguir las funciones bioquímicas de CYP2R1 y CYP27B1.',
          'Explicar por qué 25(OH)D refleja las reservas y 1,25(OH)2D representa la hormona activa.',
        ],
        keyConcepts: [
          'Hígado (CYP2R1): genera 25(OH)D o calcidiol (vida media ~2–3 semanas)',
          'Riñón (CYP27B1 / 1α-hidroxilasa): genera 1,25(OH)2D o calcitriol (vida media ~4–6 horas)',
          'Activación extrarrenal autocrina/paracrina en ciertos tejidos',
        ],
        contentBlocks: [
          {
            heading: 'Primera hidroxilación: síntesis hepática de calcidiol',
            body: 'En los hepatocitos, la enzima microsomal CYP2R1 (25-hidroxilasa) añade un grupo hidroxilo en el carbono 25 para producir 25(OH)D. Esta reacción está escasamente frenada por retroalimentación negativa, por lo que la concentración circulante de 25(OH)D es proporcional al aporte cutáneo y dietético acumulado durante semanas.',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'Segunda hidroxilación: activación hormonal renal',
            body: 'En las mitocondrias del túbulo contorneado proximal del riñón, la enzima 1α-hidroxilasa (CYP27B1) hidroxila el carbono 1 generando 1,25(OH)2D (calcitriol), la forma hormonal biológicamente activa con alta afinidad por el receptor nuclear VDR. Este paso sí está estrictamente regulado por señales endocrinas sistémicas.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nasem-2011',
          },
        ],
        activity: {
          title: 'Actividad de diferenciación clínica',
          prompt:
            'Si un paciente presenta enfermedad renal crónica avanzada con caída marcada de CYP27B1, ¿por qué medir únicamente 1,25(OH)2D no evalúa adecuadamente sus reservas nutricionales de vitamina D?',
          expectedTakeaway:
            'La reserva corporal se refleja en 25(OH)D (calcidiol, vida media larga), mientras que 1,25(OH)2D tiene vida media corta y depende directamente de la masa/función renal y del estímulo de PTH.',
          chatPrompt:
            'Diferencia bioquímica y clínicamente entre 25(OH)D (calcidiol) y 1,25(OH)2D (calcitriol), incluyendo sus enzimas CYP2R1 y CYP27B1.',
        },
      },
      {
        id: 'u-met-3',
        courseId: 'curso-metabolismo',
        order: 3,
        title: 'Regulación endocrina (PTH, FGF23) y catabolismo por CYP24A1',
        durationMinutes: 13,
        classification: 'Contenido educativo general',
        summary:
          'Mecanismos hormonales que mantienen la homeostasis calcio-fósforo y evitan el exceso de calcitriol mediante 24-hidroxilación hacia ácido calcitroico.',
        objectives: [
          'Describir cómo la PTH estimula y el FGF23 inhibe la actividad de CYP27B1.',
          'Explicar la vía de inactivación metabólica mediada por CYP24A1.',
        ],
        keyConcepts: [
          'Hipocalcemia → aumento de PTH → inducción de CYP27B1 e inhibición de CYP24A1',
          'Hiperfosfatemia / calcitriol elevado → aumento de FGF23 → inhibición de CYP27B1 e inducción de CYP24A1',
          'CYP24A1 (24-hidroxilasa): vía de degradación hacia ácido calcitroico hidrosoluble',
        ],
        contentBlocks: [
          {
            heading: 'Eje PTH – Calcio – Calcitriol',
            body: 'Cuando el calcio ionizado plasmático disminuye, la glándula paratiroides secreta PTH. La PTH estimula la expresión renal de CYP27B1 para aumentar la producción de 1,25(OH)2D, la cual incrementa la absorción intestinal de calcio y fósforo y, junto con la PTH, mantiene la calcemia. Al corregirse el calcio, el propio calcitriol inhibe la transcripción de PTH.',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'FGF23 y catabolismo por CYP24A1',
            body: 'El factor de crecimiento fibroblástico 23 (FGF23), secretado por osteocitos ante aumentos de fósforo o calcitriol, suprime CYP27B1 y activa CYP24A1 (24-hidroxilasa). La enzima CYP24A1 convierte tanto a 25(OH)D como a 1,25(OH)2D en metabolitos 24-hidroxilados que culminan en ácido calcitroico excretado por bilis. Ciertos fármacos inductores de PXR (como anticonvulsivos o rifampicina) aceleran esta vía catabólica.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nih-ods',
          },
        ],
        activity: {
          title: 'Práctica en el módulo interactivo',
          prompt:
            'Explora en el módulo «Metabolismo de vitamina D» las etapas de riñón y catabolismo para identificar los estímulos opuestos de PTH y FGF23 sobre CYP27B1 y CYP24A1.',
          expectedTakeaway:
            'PTH induce CYP27B1 y reprime CYP24A1; FGF23 y el exceso de calcitriol reprimen CYP27B1 e inducen CYP24A1.',
          chatPrompt:
            'Explica el equilibrio regulatorio entre PTH, FGF23, CYP27B1 y CYP24A1 en el metabolismo de la vitamina D.',
        },
      },
    ],
  },
  {
    id: 'curso-evaluacion',
    number: 3,
    title: 'Evaluación del estado de vitamina D',
    subtitle: 'Biomarcador 25(OH)D, conversión de unidades y evolución de guías NASEM y Endocrine Society',
    level: 'Intermedio',
    estimatedMinutes: 35,
    summary:
      'Cómo interpretar analíticamente las concentraciones de 25(OH)D, comprender las diferencias metodológicas entre NASEM 2011, Endocrine Society 2011 y la actualización Endocrine Society 2024.',
    objectives: [
      'Realizar conversiones exactas y aproximadas entre ng/mL y nmol/L para 25(OH)D.',
      'Comparar los puntos de corte poblacionales de NASEM 2011 con las categorías históricas de 2011.',
      'Aplicar el enfoque de la guía Endocrine Society 2024 sobre tamizaje frente a suplementación empírica.',
    ],
    sourceIds: ['nasem-2011', 'endocrine-2011', 'endocrine-2024', 'd2d-trial'],
    units: [
      {
        id: 'u-eval-1',
        courseId: 'curso-evaluacion',
        order: 1,
        title: 'Medición sérica de 25(OH)D y conversión entre ng/mL y nmol/L',
        durationMinutes: 10,
        classification: 'Respaldado por evidencia',
        summary:
          'Fundamento analítico de la concentración sérica de 25(OH)D y equivalencia estequiométrica entre nanogramos por mililitro y nanomoles por litro.',
        objectives: [
          'Justificar la elección de 25(OH)D sérica como marcador de estado nutricional.',
          'Convertir concentraciones utilizando el factor molecular exacto (2.496) y clínico (2.5).',
        ],
        keyConcepts: [
          '1 ng/mL = 2.496 nmol/L (aproximación clínica habitual: × 2.5)',
          '20 ng/mL ≈ 50 nmol/L · 12 ng/mL ≈ 30 nmol/L · 30 ng/mL ≈ 75 nmol/L',
          '25(OH)D refleja la suma de síntesis cutánea y aporte dietético/suplementario',
        ],
        contentBlocks: [
          {
            heading: 'Por qué se mide 25(OH)D y no calcitriol',
            body: 'La 25-hidroxivitamina D [25(OH)D] es el metabolito circulante más abundante y estable (vida media aproximada de 2 a 3 semanas), por lo que constituye el biomarcador estándar para valorar el estado de vitamina D. En contraste, el calcitriol [1,25(OH)2D] puede permanecer normal o incluso elevado por hiperparatiroidismo secundario aun cuando las reservas estén agotadas.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nih-ods',
          },
          {
            heading: 'Conversión de unidades en laboratorio clínico',
            body: 'Considerando la masa molecular de la 25(OH)D3 (400.64 g/mol), 1 ng/mL equivale exactamente a 2.496 nmol/L (habitualmente redondeado a 2.5). Así, 12 ng/mL equivalen a ~30 nmol/L, 20 ng/mL a ~50 nmol/L y 50 ng/mL a ~125 nmol/L.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nasem-2011',
          },
        ],
        activity: {
          title: 'Actividad de conversión de laboratorio',
          prompt:
            'Un informe reporta 25(OH)D en 37.5 nmol/L. Convierte este resultado a ng/mL e identifícalo según los intervalos de NASEM 2011.',
          expectedTakeaway:
            '37.5 nmol/L ÷ 2.496 = 15.02 ng/mL (≈ 15 ng/mL), rango situado entre 12 y <20 ng/mL (riesgo de inadecuación en parte de la población según NASEM).',
          chatPrompt:
            '¿Por qué 25(OH)D es el biomarcador estándar frente a 1,25(OH)2D y cómo se realiza correctamente la conversión entre ng/mL y nmol/L?',
        },
      },
      {
        id: 'u-eval-2',
        courseId: 'curso-evaluacion',
        order: 2,
        title: 'Puntos de corte de NASEM 2011 vs. guía histórica de 2011',
        durationMinutes: 12,
        classification: 'Respaldado por evidencia',
        summary:
          'Análisis comparativo entre el modelo de distribución poblacional de NASEM (IOM) 2011 y las categorías de insuficiencia/suficiencia propuestas en la guía clínica de 2011.',
        objectives: [
          'Interpretar los rangos <12, 12–19.9, 20–50 y >50 ng/mL de NASEM.',
          'Entender el contexto histórico de la categoría 21–29 ng/mL y el umbral de 30 ng/mL.',
        ],
        keyConcepts: [
          'NASEM 2011: 20 ng/mL (50 nmol/L) cubre las necesidades óseas del 97.5% de la población sana',
          'NASEM 2011: <12 ng/mL (<30 nmol/L) asociado a riesgo de deficiencia',
          'Endocrine Society 2011 (Holick et al.): clasificación histórica <20, 21–29 y ≥30 ng/mL',
        ],
        contentBlocks: [
          {
            heading: 'Enfoque poblacional de NASEM / IOM (2011)',
            body: 'La Academia Nacional de Ciencias, Ingeniería y Medicina (NASEM) determinó que prácticamente todas las personas sanas (97.5%) alcanzan requerimientos suficientes para la salud ósea con niveles de 25(OH)D iguales o superiores a 20 ng/mL (50 nmol/L), y advirtió que valores sostenidos mayores a 50 ng/mL (>125 nmol/L) no muestran beneficio poblacional adicional y exigen precaución.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nasem-2011',
          },
          {
            heading: 'Contexto de la guía histórica Endocrine Society 2011',
            body: 'La guía de 2011 (Holick et al.) estuvo orientada a pacientes con riesgo clínico de deficiencia y definió deficiencia (<20 ng/mL), insuficiencia (21–29 ng/mL) y suficiencia (≥30 ng/mL). Este criterio explicó que muchos laboratorios adoptaran 30 ng/mL como valor de corte en sus informes, generando frecuentes clasificaciones de "insuficiencia" en población general sana.',
            classification: 'Respaldado por evidencia',
            sourceId: 'endocrine-2011',
          },
        ],
        activity: {
          title: 'Comparativa crítica de guías',
          prompt:
            'Un adulto sano asintomático presenta 25(OH)D de 24 ng/mL. Explica cómo se clasifica ese valor bajo NASEM 2011 frente al criterio histórico de 2011.',
          expectedTakeaway:
            'Para NASEM 2011 se encuentra dentro del rango de suficiencia poblacional ósea (20–50 ng/mL), mientras que bajo la guía histórica de 2011 aparecía etiquetado como «insuficiencia» (21–29 ng/mL).',
          chatPrompt:
            '¿Por qué muchos laboratorios clínicos siguen marcando 30 ng/mL como umbral de referencia a partir de la guía de 2011, y qué debate científico existe al respecto?',
        },
      },
      {
        id: 'u-eval-3',
        courseId: 'curso-evaluacion',
        order: 3,
        title: 'Paradigma Endocrine Society 2024: tamizaje vs. suplementación empírica',
        durationMinutes: 13,
        classification: 'Respaldado por evidencia',
        summary:
          'Actualización metodológica de 2024 basada en revisiones sistemáticas de ensayos aleatorizados: abandono de umbrales universales y definición de grupos para suplementación empírica.',
        objectives: [
          'Identificar los cuatro grupos donde se sugiere suplementación empírica sin tamizaje universal.',
          'Explicar por qué no se recomienda el tamizaje rutinario en adultos sanos de 19 a 74 años.',
        ],
        keyConcepts: [
          'Sin tamizaje rutinario en adultos sanos de 19–74 años',
          'Suplementación empírica sugerida en: 1–18 años, ≥75 años, embarazo y prediabetes de alto riesgo',
          'Abandono del umbral universal de 30 ng/mL en población general sana',
        ],
        contentBlocks: [
          {
            heading: 'Cambio metodológico de la guía 2024 (Demay et al.)',
            body: 'La guía de práctica clínica Endocrine Society 2024 priorizó revisiones sistemáticas de ensayos clínicos aleatorizados con desenlaces clínicos relevantes en lugar de puntos de corte bioquímicos fijos. Como consecuencia, dejó de respaldar la definición universal de 30 ng/mL como meta para personas sanas y sugirió NO realizar mediciones rutinarias de 25(OH)D en adultos sanos de 19 a 74 años sin indicaciones médicas específicas.',
            classification: 'Respaldado por evidencia',
            sourceId: 'endocrine-2024',
          },
          {
            heading: 'Grupos específicos y evidencia en prediabetes (ensayo D2d)',
            body: 'La guía 2024 sugiere suplementación empírica en población de 1 a 18 años (prevención de raquitismo e infecciones respiratorias potenciales), adultos ≥75 años (posible reducción de mortalidad en ensayos), embarazo (potencial reducción de complicaciones obstétricas/neonatales) y prediabetes de alto riesgo. En el ensayo D2d (2,423 participantes, 4,000 UI/día), el análisis primario no alcanzó significación estadística convencional (HR 0.88; p=0.12), aunque metaanálisis posteriores respaldaron un beneficio modesto en este subgrupo.',
            classification: 'Respaldado por evidencia',
            sourceId: 'd2d-trial',
          },
        ],
        activity: {
          title: 'Caso de decisión metodológica',
          prompt:
            'Indica en cuál de estos dos casos la guía Endocrine Society 2024 sugiere NO realizar tamizaje rutinario de 25(OH)D: (A) mujer sana de 38 años sin antecedentes ni síntomas óseos; (B) paciente con osteomalacia clínica o malabsorción intestinal.',
          expectedTakeaway:
            'En el caso (A) no se sugiere tamizaje rutinario; la guía excluye específicamente a personas con indicaciones clínicas establecidas (osteomalacia, malabsorción, enfermedad renal/hepática, etc.), donde el estudio médico sí corresponde.',
          chatPrompt:
            'Explica qué cambió en la guía de la Endocrine Society de 2024 (Demay et al.) en comparación con la guía histórica de 2011.',
        },
      },
    ],
  },
  {
    id: 'curso-inmunologia',
    number: 4,
    title: 'Vitamina D y sistema inmunitario',
    subtitle: 'Receptor VDR en leucocitos, CYP27B1 extrarrenal y lectura crítica de ensayos clínicos',
    level: 'Avanzado',
    estimatedMinutes: 38,
    summary:
      'Bases celulares de la señalización inmunitaria mediada por vitamina D y contraste riguroso entre hallazgos mecanicistas/observacionales y los resultados de grandes ensayos aleatorizados.',
    objectives: [
      'Explicar la expresión del receptor nuclear VDR y de la enzima CYP27B1 en células inmunes.',
      'Diferenciar los efectos inmunomoduladores descritos en inmunidad innata y adaptativa.',
      'Contrastar las asociaciones observacionales con los resultados de ensayos clínicos como VITAL.',
    ],
    sourceIds: ['vital-trial', 'endocrine-2024', 'pubmed-portal'],
    units: [
      {
        id: 'u-inm-1',
        courseId: 'curso-inmunologia',
        order: 1,
        title: 'Inmunidad innata, CYP27B1 extrarrenal y receptor nuclear VDR',
        durationMinutes: 13,
        classification: 'Contenido educativo general',
        summary:
          'Mecanismo intracelular autocrino y paracrino mediante el cual monocitos, macrófagos y células dendríticas activan 25(OH)D localmente y regulan la transcripción génica.',
        objectives: [
          'Describir cómo las señales microbianas inducen CYP27B1 y VDR en macrófagos.',
          'Distinguir la regulación extrarrenal de la regulación endocrina renal.',
        ],
        keyConcepts: [
          'Receptor de vitamina D (VDR) formando heterodímero con RXR en el núcleo',
          'Expresión local de CYP27B1 en monocitos, macrófagos y células dendríticas',
          'Diferencia entre regulación endocrina sistémica y señalización autocrina inmunitaria',
        ],
        contentBlocks: [
          {
            heading: 'Activación intracelular en células presentadoras de antígeno',
            body: 'Diversas células del sistema inmunitario innato —incluidos monocitos, macrófagos y células dendríticas— expresan el receptor nuclear VDR y la enzima CYP27B1. Ante estímulos de reconocimiento inmunitario, estas células pueden convertir localmente la 25(OH)D circulante en calcitriol, el cual se une al complejo VDR–RXR para modular la transcripción génica relacionada con péptidos antimicrobianos y respuesta innata.',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'Particularidad de la regulación extrarrenal',
            body: 'A diferencia del túbulo renal, la expresión de CYP27B1 en macrófagos no depende de la PTH sino de citocinas y señales inflamatorias locales. En enfermedades granulomatosas (como sarcoidosis), una actividad extrarrenal no frenada de CYP27B1 puede elevar excesivamente el calcitriol circulante y producir hipercalcemia incluso con niveles normales o bajos de 25(OH)D.',
            classification: 'Contenido educativo general',
          },
        ],
        activity: {
          title: 'Análisis fisiopatológico',
          prompt:
            '¿Por qué las personas con enfermedades granulomatosas como la sarcoidosis requieren especial cautela médica ante la suplementación con vitamina D?',
          expectedTakeaway:
            'Los macrófagos activados del granuloma expresan CYP27B1 sin el freno regulatorio de PTH/FGF23, lo que puede generar exceso de 1,25(OH)2D e hipercalcemia.',
          chatPrompt:
            '¿Cómo actúa el receptor VDR y la enzima CYP27B1 extrarrenal en la inmunidad innata frente a su regulación en el riñón?',
        },
      },
      {
        id: 'u-inm-2',
        courseId: 'curso-inmunologia',
        order: 2,
        title: 'Inmunidad adaptativa, linfocitos T y contexto respiratorio',
        durationMinutes: 12,
        classification: 'Contenido educativo general',
        summary:
          'Modulación de la maduración de células dendríticas y equilibrio entre subpoblaciones linfocitarias T junto con el alcance real de la evidencia en infecciones respiratorias.',
        objectives: [
          'Resumir los efectos descritos del calcitriol sobre células dendríticas y linfocitos T en modelos experimentales.',
          'Ubicar la sugerencia empírica de Endocrine Society 2024 en población de 1 a 18 años.',
        ],
        keyConcepts: [
          'VDR en linfocitos T y B activados',
          'Modulación experimental hacia fenotipos tolerogénicos y menor perfil proinflamatorio',
          'Separación entre plausibilidad biológica y eficacia clínica demostrada',
        ],
        contentBlocks: [
          {
            heading: 'Modulación celular en la respuesta adaptativa',
            body: 'En modelos experimentales y celulares, el calcitriol actúa sobre células dendríticas reduciendo la expresión de moléculas coestimuladoras y modulando citocinas que influyen en la diferenciación de linfocitos T (atenuando respuestas Th1/Th17 y favoreciendo perfiles reguladores Treg). Estas observaciones fundamentan la hipótesis biológica del papel inmunorregulador de la vitamina D.',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'Evidencia clínica en infecciones respiratorias',
            body: 'Al trasladar los mecanismos experimentales a ensayos clínicos humanos, los efectos observados han sido selectivos y dependientes del estado basal y edad. La guía Endocrine Society 2024 señaló la posible reducción del riesgo de infecciones respiratorias (junto con prevención de raquitismo) como uno de los fundamentos para sugerir suplementación empírica en niños y adolescentes de 1 a 18 años, manteniendo cautela frente a afirmaciones terapéuticas generales en adultos sanos.',
            classification: 'Respaldado por evidencia',
            sourceId: 'endocrine-2024',
          },
        ],
        activity: {
          title: 'Lectura crítica inmunológica',
          prompt:
            'Distingue entre un mecanismo inmunomodulador demostrado in vitro con calcitriol y una recomendación clínica válida en humanos.',
          expectedTakeaway:
            'La plausibilidad biológica celular no garantiza beneficio clínico en ensayos aleatorizados en población humana repleta; siempre se requiere verificación mediante ECA.',
          chatPrompt:
            '¿Qué evidencia existe sobre la vitamina D en infecciones respiratorias y cómo interpreta este punto la guía Endocrine Society 2024?',
        },
      },
      {
        id: 'u-inm-3',
        courseId: 'curso-inmunologia',
        order: 3,
        title: 'Estudios observacionales frente a ensayos aleatorizados (VITAL y PubMed)',
        durationMinutes: 13,
        classification: 'Respaldado por evidencia',
        summary:
          'Por qué múltiples estudios observacionales encuentran niveles bajos de 25(OH)D en diversas enfermedades mientras los ensayos clínicos aleatorizados muestran resultados más acotados.',
        objectives: [
          'Identificar los sesgos frecuentes en estudios observacionales (confusión y causalidad inversa).',
          'Interpretar los hallazgos principales del ensayo VITAL (Manson et al., 2019).',
        ],
        keyConcepts: [
          'Ensayo VITAL (n=25,871; 2,000 UI/día D3; mediana 5.3 años)',
          'Sesgo de causalidad inversa y variables de confusión (inflamación, actividad física, IMC)',
          'Búsqueda crítica en NCBI PubMed por diseño de estudio',
        ],
        contentBlocks: [
          {
            heading: 'Resultados del ensayo clínico VITAL (NEJM 2019)',
            body: 'El ensayo VITAL evaluó de forma aleatoria y doble ciego 2,000 UI/día de vitamina D3 frente a placebo en 25,871 adultos durante una mediana de 5.3 años. En su análisis primario, la suplementación no redujo significativamente la incidencia total de cáncer invasivo ni los eventos cardiovasculares mayores en una población mayoritariamente repleta al inicio del estudio.',
            classification: 'Respaldado por evidencia',
            sourceId: 'vital-trial',
          },
          {
            heading: 'Cómo evaluar literatura en PubMed sin caer en sesgos',
            body: 'Los estudios observacionales muestran correlaciones, pero no prueban causalidad: la inflamación sistémica crónica, la menor exposición solar por enfermedad o un IMC elevado pueden disminuir la 25(OH)D como consecuencia del proceso patológico (causalidad inversa). Al consultar PubMed es imprescindible verificar si el diseño corresponde a un ECA controlado, revisión sistemática o estudio observacional.',
            classification: 'Respaldado por evidencia',
            sourceId: 'pubmed-portal',
          },
        ],
        activity: {
          title: 'Ejercicio de lectura metodológica',
          prompt:
            'Un estudio transversal observa menor 25(OH)D en pacientes hospitalizados frente a controles sanos. Menciona al menos dos explicaciones no causales antes de concluir que la vitamina D causó la enfermedad.',
          expectedTakeaway:
            '1) Causalidad inversa (la enfermedad reduce la movilidad y exposición solar al aire libre o altera DBP por respuesta inflamatoria); 2) Factores de confusión como edad, comorbilidad, adiposidad o estado nutricional global.',
          chatPrompt:
            '¿Qué demostró el ensayo clínico VITAL (Manson et al., 2019) y por qué sus resultados contrastan con estudios observacionales previos?',
        },
      },
    ],
  },
  {
    id: 'curso-reumatologia',
    number: 5,
    title: 'Vitamina D y enfermedades reumatológicas',
    subtitle: 'Eje VDR-inmunidad, metabolismo óseo bajo glucocorticoides e interpretación científica prudente',
    level: 'Avanzado',
    estimatedMinutes: 35,
    summary:
      'Relación científica documentada entre vitamina D, señalización VDR, salud ósea en patologías reumatológicas inflamatorias y límites actuales de la evidencia clínica.',
    objectives: [
      'Analizar la relación bidireccional entre inflamación reumatológica, exposición solar y niveles de 25(OH)D.',
      'Explicar el impacto de los glucocorticoides crónicos sobre el catabolismo de vitamina D y el metabolismo óseo.',
      'Comunicar con rigor científico la diferencia entre soporte óseo/observación y tratamiento inmunomodulador curativo.',
    ],
    sourceIds: ['nih-ods', 'endocrine-2024', 'vital-trial', 'pubmed-portal'],
    units: [
      {
        id: 'u-reu-1',
        courseId: 'curso-reumatologia',
        order: 1,
        title: 'Señalización VDR en tejidos reumatológicos y causalidad inversa',
        durationMinutes: 12,
        classification: 'Contenido educativo general',
        summary:
          'Presencia de receptores VDR en células inmunes y sinoviales frente a las dificultades metodológicas al interpretar niveles séricos bajos en enfermedades inflamatorias crónicas.',
        objectives: [
          'Comprender el fundamento molecular que motivó investigar vitamina D en reumatología.',
          'Aplicar el concepto de causalidad inversa en pacientes con dolor crónico o fotosensibilidad.',
        ],
        keyConcepts: [
          'Expresión de VDR en células inmunitarias y sinoviocitos',
          'Evitación solar por fotosensibilidad (p. ej., lupus) o limitación funcional',
          'Diferenciación estricta entre asociación observacional y causalidad',
        ],
        contentBlocks: [
          {
            heading: 'Interés biológico en autoinmunidad reumatológica',
            body: 'La presencia del receptor VDR y de la enzima CYP27B1 en macrófagos, células dendríticas y linfocitos presentes en microambientes inflamatorios ha generado un amplio interés investigativo sobre la posible modulación de vías inflamatorias en patologías reumatológicas autoinmunes.',
            classification: 'Contenido educativo general',
          },
          {
            heading: 'Factores que explican niveles bajos en clínica reumatológica',
            body: 'En enfermedades reumatológicas, las concentraciones reducidas de 25(OH)D se ven fuertemente influidas por la fotoprotección estricta recomendada ante fotosensibilidad, la menor actividad al aire libre por dolor o fatiga articular, y la inflamación crónica misma. Por ello, los estudios observacionales aislados no permiten atribuir un rol causal directo sin diseños experimentales adecuados.',
            classification: 'Respaldado por evidencia',
            sourceId: 'pubmed-portal',
          },
        ],
        activity: {
          title: 'Análisis clínico-metodológico',
          prompt:
            '¿Por qué los pacientes con enfermedades reumatológicas que requieren fotoprotección estricta tienen mayor probabilidad de presentar concentraciones bajas de 25(OH)D?',
          expectedTakeaway:
            'La protección solar rigurosa bloquea la radiación UVB cutánea necesaria para la fotoconversión del 7-dehidrocolesterol, haciendo que el organismo dependa casi totalmente del aporte dietético o médico.',
          chatPrompt:
            '¿Cuál es la evidencia científica actual sobre el papel de la vitamina D y el receptor VDR en inmunología y enfermedades reumatológicas, diferenciando asociación observacional de eficacia en ensayos clínicos?',
        },
      },
      {
        id: 'u-reu-2',
        courseId: 'curso-reumatologia',
        order: 2,
        title: 'Salud mineral ósea y uso crónico de glucocorticoides',
        durationMinutes: 12,
        classification: 'Respaldado por evidencia',
        summary:
          'Interacción farmacocinética y fisiopatológica entre glucocorticoides sistémicos, enzimas catabólicas (CYP24A1), absorción intestinal de calcio y riesgo osteoporótico.',
        objectives: [
          'Explicar cómo los glucocorticoides afectan el metabolismo del calcio y la vitamina D.',
          'Identificar la vigilancia médica del metabolismo óseo como foco principal en reumatología.',
        ],
        keyConcepts: [
          'Glucocorticoides sistémicos: reducción de absorción intestinal de calcio y mayor catabolismo de vitamina D',
          'Inducción de vía CYP24A1 mediante receptores nucleares',
          'Prevención médica de pérdida de masa ósea y fracturas por fragilidad',
        ],
        contentBlocks: [
          {
            heading: 'Interacción de fármacos reumatológicos con vitamina D',
            body: 'El NIH Office of Dietary Supplements documenta que el uso crónico de corticosteroides sistémicos (como prednisona) reduce la absorción intestinal de calcio y altera el metabolismo de la vitamina D, favoreciendo su degradación y aumentando el riesgo de pérdida de masa ósea y fracturas osteoporóticas.',
            classification: 'Respaldado por evidencia',
            sourceId: 'nih-ods',
          },
          {
            heading: 'Importancia de la evaluación médica individualizada',
            body: 'Las personas con osteoporosis, osteopenia, fracturas previas o tratamiento prolongado con glucocorticoides forman parte de las poblaciones con indicación clínica específica que requieren evaluación médica integral del metabolismo mineral óseo, más allá de las pautas diseñadas para población general sana.',
            classification: 'Respaldado por evidencia',
            sourceId: 'endocrine-2024',
          },
        ],
        activity: {
          title: 'Evaluación farmacológica',
          prompt:
            'Explica por qué la guía Endocrine Society 2024 aplica sus recomendaciones de "no tamizaje" únicamente a población sana sin indicaciones médicas y NO excluye la valoración en pacientes tratados crónicamente con glucocorticoides.',
          expectedTakeaway:
            'El uso crónico de glucocorticoides altera el metabolismo del calcio y acelera el catabolismo de vitamina D, constituyendo una indicación clínica de riesgo óseo que exige valoración médica individualizada.',
          chatPrompt:
            '¿Cómo interactúan los glucocorticoides crónicos con el metabolismo de la vitamina D y la salud ósea según el NIH ODS?',
        },
      },
      {
        id: 'u-reu-3',
        courseId: 'curso-reumatologia',
        order: 3,
        title: 'Alcance actual de la evidencia y comunicación científica responsable',
        durationMinutes: 11,
        classification: 'Respaldado por evidencia',
        summary:
          'Síntesis prudente sobre qué está demostrado y qué permanece bajo investigación en la intersección entre vitamina D, autoinmunidad y reumatología.',
        objectives: [
          'Evitar afirmaciones infundadas que presenten a la vitamina D como sustituto de tratamientos modificadores de enfermedad.',
          'Valorar el papel complementario del soporte nutricional y óseo dentro de la atención médica especializada.',
        ],
        keyConcepts: [
          'La vitamina D no sustituye terapias inmunomoduladoras o biológicas prescritas',
          'Consistencia demostrada en homeostasis ósea y mineral',
          'Necesidad de ensayos clínicos confirmatorios bien potenciados en desenlaces autoinmunes',
        ],
        contentBlocks: [
          {
            heading: 'Límites frente a terapias reumatológicas establecidas',
            body: 'La evidencia clínica sólida respalda el papel esencial de la vitamina D en el metabolismo del calcio y la salud ósea. Aunque análisis exploratorios de grandes ensayos como VITAL han evaluado la incidencia de enfermedades autoinmunes como desenlace secundario, la vitamina D en ningún caso reemplaza a los fármacos modificadores de enfermedad reumatológica ni constituye un tratamiento curativo por sí sola.',
            classification: 'Respaldado por evidencia',
            sourceId: 'vital-trial',
          },
          {
            heading: 'Criterio educativo para profesionales y estudiantes',
            body: 'Una práctica clínica y académica rigurosa distingue entre hipótesis biológicas prometedoras, datos observacionales exploratorios y guías basadas en ensayos controlados, derivando siempre la decisión terapéutica al especialista en medicina interna o reumatología.',
            classification: 'Contenido educativo general',
          },
        ],
        activity: {
          title: 'Síntesis ética y científica',
          prompt:
            'Redacta una explicación breve y rigurosa para un estudiante que pregunta si tomar suplementos de vitamina D en dosis altas puede reemplazar su tratamiento reumatológico habitual.',
          expectedTakeaway:
            'No debe reemplazarlo nunca: la vitamina D cumple un rol fisiológico en la homeostasis mineral y ósea, pero no sustituye los tratamientos médicos específicos y las dosis excesivas pueden causar toxicidad (hipercalcemia).',
          chatPrompt:
            '¿Qué límites metodológicos debemos considerar al interpretar estudios sobre vitamina D y prevención o evolución de enfermedades autoinmunes?',
        },
      },
    ],
  },
];

export const ACADEMY_SCHEMAS: AcademySchemaDiagram[] = [
  {
    id: 'esquema-eje-endocrino',
    title: 'Esquema 1 · Cascada fotobiológica y activación endocrina',
    subtitle: 'Ruta secuencial desde la epidermis hasta el receptor nuclear VDR y catabolismo',
    classification: 'Contenido educativo general',
    sourceId: 'nih-ods',
    steps: [
      {
        badge: 'Paso 1 · Piel',
        title: '7-dehidrocolesterol + UVB (290–315 nm)',
        detail: 'Fotoconversión a previtamina D3 e isomerización térmica a colecalciferol (D3).',
      },
      {
        badge: 'Paso 2 · Hígado',
        title: '25-hidroxilación vía CYP2R1',
        detail: 'Genera 25(OH)D (calcidiol), biomarcador sérico de reservas (vida media ~2–3 semanas).',
      },
      {
        badge: 'Paso 3 · Riñón',
        title: '1α-hidroxilación vía CYP27B1',
        detail: 'Genera 1,25(OH)2D (calcitriol), estimulada por PTH e inhibida por FGF23.',
      },
      {
        badge: 'Paso 4 · Núcleo y salida',
        title: 'Complejo VDR–RXR y CYP24A1',
        detail: 'Regulación génica en tejidos diana e inactivación hacia ácido calcitroico.',
      },
    ],
  },
  {
    id: 'esquema-umbrales',
    title: 'Esquema 2 · Comparativa de interpretación de 25(OH)D',
    subtitle: 'Contraste riguroso entre NASEM 2011, Endocrine Society 2011 y Endocrine Society 2024',
    classification: 'Respaldado por evidencia',
    sourceId: 'endocrine-2024',
    steps: [
      {
        badge: 'NASEM / IOM 2011',
        title: 'Enfoque poblacional de salud ósea',
        detail: '<12 ng/mL riesgo de deficiencia · 20–50 ng/mL suficiencia para el 97.5% · >50 ng/mL precaución.',
      },
      {
        badge: 'Endocrine Society 2011',
        title: 'Categorías clínicas históricas (Holick et al.)',
        detail: '<20 ng/mL deficiencia · 21–29 ng/mL insuficiencia · ≥30 ng/mL suficiencia en pacientes en riesgo.',
      },
      {
        badge: 'Endocrine Society 2024',
        title: 'Guía basada en ECA (Demay et al.)',
        detail: 'Abandona el umbral universal de 30 ng/mL en sanos; no tamizaje rutinario en 19–74 años.',
      },
      {
        badge: 'Suplementación empírica 2024',
        title: '4 grupos sugeridos sin tamizaje previo',
        detail: 'Edad 1–18 años · Adultos ≥75 años · Embarazo · Prediabetes de alto riesgo.',
      },
    ],
  },
  {
    id: 'esquema-evidencia',
    title: 'Esquema 3 · Jerarquía metodológica al leer estudios sobre vitamina D',
    subtitle: 'Distinción entre correlación observacional y demostración causal clínica',
    classification: 'Respaldado por evidencia',
    sourceId: 'vital-trial',
    steps: [
      {
        badge: 'Nivel celular / animal',
        title: 'Plausibilidad biológica (VDR, CYP27B1)',
        detail: 'Explica mecanismos posibles in vitro; no demuestra eficacia terapéutica en pacientes.',
      },
      {
        badge: 'Estudio observacional',
        title: 'Asociación estadística (cohortes, transversales)',
        detail: 'Sujeto a causalidad inversa (inflamación, menor sol) y factores de confusión (IMC, edad).',
      },
      {
        badge: 'Ensayo clínico (ECA / RCT)',
        title: 'Asignación aleatoria y grupo placebo (VITAL, D2d)',
        detail: 'Controla confusores; evalúa eficacia y seguridad real sobre desenlaces clínicos.',
      },
      {
        badge: 'Guía clínica institucional',
        title: 'Revisión sistemática GRADE (Endocrine Society 2024)',
        detail: 'Integra múltiples ECA para emitir recomendaciones clínicas prudentes y graduadas.',
      },
    ],
  },
];

export const ACADEMY_GLOSSARY: AcademyGlossaryTerm[] = [
  {
    id: 'gl-25ohd',
    term: '25(OH)D (Calcidiol)',
    category: 'Laboratorio',
    definition:
      'Metabolito hepático principal de la vitamina D producido por CYP2R1. Posee vida media de 2–3 semanas y es el biomarcador estándar para valorar las reservas corporales.',
    classification: 'Respaldado por evidencia',
    sourceId: 'nih-ods',
  },
  {
    id: 'gl-125oh2d',
    term: '1,25(OH)2D (Calcitriol)',
    category: 'Endocrinología',
    definition:
      'Forma hormonal biológicamente activa sintetizada principalmente en el riñón por CYP27B1. Regula el calcio y fósforo mediante el receptor nuclear VDR.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-cyp2r1',
    term: 'CYP2R1 (25-hidroxilasa)',
    category: 'Bioquímica',
    definition:
      'Enzima hepática encargada de hidroxilar el colecalciferol o ergocalciferol en posición C25 para formar 25(OH)D.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-cyp27b1',
    term: 'CYP27B1 (1α-hidroxilasa)',
    category: 'Bioquímica',
    definition:
      'Enzima mitocondrial renal (y extrarrenal en ciertos tejidos inmunes y placenta) que convierte 25(OH)D en calcitriol activo.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-cyp24a1',
    term: 'CYP24A1 (24-hidroxilasa)',
    category: 'Bioquímica',
    definition:
      'Enzima catabólica que inactiva 25(OH)D y 1,25(OH)2D hacia ácido calcitroico hidrosoluble para evitar toxicidad hormonal.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-vdr',
    term: 'VDR (Vitamin D Receptor)',
    category: 'Inmunología',
    definition:
      'Receptor nuclear intracelular que al unirse al calcitriol forma un heterodímero con RXR y regula la transcripción génica en hueso, intestino, riñón y células inmunitarias.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-dbp',
    term: 'DBP (Proteína fijadora de vitamina D)',
    category: 'Bioquímica',
    definition:
      'Glucoproteína plasmática de síntesis hepática que transporta la mayoría de la 25(OH)D y calcitriol en la circulación.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-fgf23',
    term: 'FGF23 (Factor de crecimiento fibroblástico 23)',
    category: 'Endocrinología',
    definition:
      'Hormona fosfatúrica producida por osteocitos que inhibe la enzima CYP27B1 renal y estimula CYP24A1 como freno fisiológico.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'gl-idr',
    term: 'IDR / RDA y UL (Límite Máximo Tolerable)',
    category: 'Laboratorio',
    definition:
      'Valores de ingesta dietética de referencia establecidos por NASEM: 600 UI/día (1–70 años), 800 UI/día (>70 años) y límite máximo seguro de 4,000 UI/día en adultos.',
    classification: 'Respaldado por evidencia',
    sourceId: 'nasem-2011',
  },
  {
    id: 'gl-causalidad-inversa',
    term: 'Causalidad inversa',
    category: 'Metodología',
    definition:
      'Sesgo epidemiológico que ocurre cuando una enfermedad o inflamación existente provoca el descenso del biomarcador (p. ej., 25(OH)D), aparentando falsamente que el nivel bajo causó la patología.',
    classification: 'Respaldado por evidencia',
    sourceId: 'pubmed-portal',
  },
];

export const ACADEMY_QUESTIONS: AcademyQuestion[] = [
  {
    id: 'q-fund-1',
    courseId: 'curso-fundamentos',
    type: 'multiple_choice',
    question:
      '¿Cuál es la Ingesta Dietética Recomendada (IDR) establecida por NASEM / NIH ODS para adultos de 19 a 70 años y el Límite Máximo Tolerable (UL) diario en adultos?',
    options: [
      'IDR de 400 UI/día y UL de 2,000 UI/día',
      'IDR de 600 UI/día y UL de 4,000 UI/día',
      'IDR de 2,000 UI/día y UL de 10,000 UI/día',
      'IDR de 800 UI/día y UL de 1,500 UI/día',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. NASEM (2011) y NIH ODS establecen 600 UI/día (15 mcg) de 1 a 70 años, 800 UI/día (20 mcg) en mayores de 70 años y un UL de 4,000 UI/día en adultos.',
    feedbackIncorrect:
      'Revisa los valores NASEM / NIH ODS: la IDR para 1–70 años es 600 UI/día (15 mcg) y el límite máximo tolerable (UL) en adultos es 4,000 UI/día (100 mcg).',
    classification: 'Respaldado por evidencia',
    sourceId: 'nasem-2011',
  },
  {
    id: 'q-fund-2',
    courseId: 'curso-fundamentos',
    type: 'clinical_case',
    caseScenario:
      'Caso educativo: Paciente adulto con antecedente de resección ileal y malabsorción grasa crónica que refiere dudas sobre si la vitamina D2 vegetal y la D3 se comportan exactamente igual por vía oral.',
    question:
      'Según las síntesis técnicas del NIH ODS, ¿qué afirmación describe correctamente la diferencia entre vitamina D2 y vitamina D3?',
    options: [
      'La vitamina D2 no puede hidroxilarse en el hígado humano.',
      'Ambas generan 25(OH)D hepática, aunque la vitamina D3 tiende a producir incrementos más sostenidos de 25(OH)D sérica.',
      'La vitamina D3 es hidrosoluble y no requiere sales biliares para absorberse.',
      'Solo la vitamina D2 está presente en alimentos fortificados.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Exacto. Tanto D2 como D3 se convierten en 25(OH)D, son liposolubles y dependen de micelas/sales biliares por vía oral, pero D3 suele elevar y sostener la 25(OH)D sérica con mayor eficiencia.',
    feedbackIncorrect:
      'Incorrecto. Ambas formas son liposolubles y se hidroxilan a 25(OH)D en el hígado; la diferencia documentada por NIH ODS es que D3 suele mantener incrementos más sostenidos.',
    classification: 'Respaldado por evidencia',
    sourceId: 'nih-ods',
  },
  {
    id: 'q-met-1',
    courseId: 'curso-metabolismo',
    type: 'multiple_choice',
    question:
      '¿Qué enzima ejecuta la segunda hidroxilación (en carbono 1α) para producir calcitriol [1,25(OH)2D] y qué hormona la estimula directamente en el túbulo proximal renal?',
    options: [
      'CYP2R1 estimulada por insulina',
      'CYP24A1 estimulada por FGF23',
      'CYP27B1 estimulada por la hormona paratiroidea (PTH)',
      'CYP3A4 estimulada por calcio ionizado elevado',
    ],
    correctIndex: 2,
    feedbackCorrect:
      'Correcto. La 1α-hidroxilasa renal (CYP27B1) convierte 25(OH)D en 1,25(OH)2D activa y es estimulada por la PTH ante descensos del calcio plasmático.',
    feedbackIncorrect:
      'Incorrecto. CYP2R1 realiza la 25-hidroxilación hepática y CYP24A1 cataliza el catabolismo. La activación renal depende de CYP27B1 estimulada por PTH.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'q-met-2',
    courseId: 'curso-metabolismo',
    type: 'clinical_case',
    caseScenario:
      'Caso educativo: Estudiante analiza el eje mineral de un paciente con fósforo sérico elevado y aumento compensatorio de FGF23 procedente de osteocitos.',
    question:
      '¿Qué efecto fisiológico ejerce el aumento de FGF23 sobre las enzimas renales del metabolismo de la vitamina D?',
    options: [
      'Estimula CYP27B1 e inhibe CYP24A1 para producir más calcitriol',
      'Inhibe CYP27B1 y estimula CYP24A1, reduciendo la producción de calcitriol',
      'Bloquea la síntesis cutánea de previtamina D3 en epidermis',
      'Inhibe la proteína transportadora DBP hepática',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. El FGF23 actúa como freno fisiológico suprimiendo CYP27B1 y activando la vía catabólica CYP24A1.',
    feedbackIncorrect:
      'Revisa la regulación por FGF23: este factor inhibe CYP27B1 y activa CYP24A1 para disminuir el calcitriol circulante.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'q-eval-1',
    courseId: 'curso-evaluacion',
    type: 'multiple_choice',
    question:
      'Un laboratorio reporta una concentración sérica de 25(OH)D de 50 nmol/L. ¿Cuál es su equivalencia aproximada en ng/mL y su clasificación según NASEM / IOM (2011)?',
    options: [
      '~10 ng/mL — Riesgo de deficiencia',
      '~20 ng/mL — Umbral que cubre necesidades óseas del 97.5% de la población sana',
      '~30 ng/mL — Rango mínimo obligatorio según Endocrine Society 2024',
      '~125 ng/mL — Exceso con riesgo de toxicidad',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Exacto. 50 nmol/L ÷ 2.496 = 20.03 ng/mL (~20 ng/mL), punto de corte poblacional de suficiencia ósea definido por NASEM 2011.',
    feedbackIncorrect:
      'Recuerda el factor de conversión: 1 ng/mL ≈ 2.5 nmol/L (exacto 2.496). Por tanto, 50 nmol/L ≈ 20 ng/mL, nivel suficiente para el 97.5% de la población sana según NASEM 2011.',
    classification: 'Respaldado por evidencia',
    sourceId: 'nasem-2011',
  },
  {
    id: 'q-eval-2',
    courseId: 'curso-evaluacion',
    type: 'clinical_case',
    caseScenario:
      'Caso educativo: Mujer de 42 años sana, sin síntomas osteomusculares, fracturas, malabsorción ni medicación crónica, consulta si debe realizarse una prueba anual de 25(OH)D de rutina.',
    question:
      'De acuerdo con la guía de práctica clínica Endocrine Society 2024 (Demay et al.), ¿cuál es la postura recomendada para adultos sanos de 19 a 74 años sin indicaciones clínicas?',
    options: [
      'Realizar tamizaje universal anual y buscar un objetivo ≥30 ng/mL.',
      'Sugerir NO realizar tamizaje rutinario de 25(OH)D ni suplementación empírica por encima de la IDR en ausencia de indicaciones específicas.',
      'Medir 1,25(OH)2D (calcitriol) en lugar de 25(OH)D.',
      'Indicar 10,000 UI/día de forma preventiva sin analítica.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. La actualización Endocrine Society 2024 sugiere NO realizar tamizaje rutinario en adultos sanos de 19 a 74 años y abandonó los umbrales universales de 30 ng/mL.',
    feedbackIncorrect:
      'Atención al cambio de 2024: Endocrine Society 2024 sugiere NO realizar tamizaje rutinario en adultos sanos de 19–74 años sin indicaciones médicas.',
    classification: 'Respaldado por evidencia',
    sourceId: 'endocrine-2024',
  },
  {
    id: 'q-inm-1',
    courseId: 'curso-inmunologia',
    type: 'multiple_choice',
    question:
      '¿Qué demostró el análisis primario del ensayo clínico aleatorizado VITAL (25,871 participantes, 2,000 UI/día de D3 durante 5.3 años)?',
    options: [
      'Redujo en más del 50% todos los eventos cardiovasculares mayores.',
      'No redujo significativamente la incidencia total de cáncer invasivo ni eventos cardiovasculares mayores frente a placebo en población mayoritariamente repleta.',
      'Demostró que la vitamina D3 sustituye al tratamiento oncológico estándar.',
      'Fue un estudio observacional transversal sin grupo placebo.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. El ensayo VITAL (Manson et al., NEJM 2019) no mostró reducción estadísticamente significativa en el desenlace primario de cáncer invasivo total ni eventos cardiovasculares mayores.',
    feedbackIncorrect:
      'Revisa el resumen verificado de VITAL (NEJM 2019): fue un ECA doble ciego controlado con placebo en 25,871 adultos que no redujo cáncer invasivo total ni eventos cardiovasculares mayores.',
    classification: 'Respaldado por evidencia',
    sourceId: 'vital-trial',
  },
  {
    id: 'q-inm-2',
    courseId: 'curso-inmunologia',
    type: 'clinical_case',
    caseScenario:
      'Caso educativo: Un paciente con sarcoidosis pulmonar activa presenta hipercalcemia leve mientras su 25(OH)D sérica está en rango normal-bajo.',
    question:
      '¿Qué mecanismo inmunitario explica que la 1,25(OH)2D pueda elevarse en exceso en enfermedades granulomatosas?',
    options: [
      'Los macrófagos del granuloma expresan CYP27B1 extrarrenal sin estar sujetos al freno regulatorio normal de PTH/FGF23.',
      'Los pulmones sintetizan vitamina D directamente sin radiación UVB.',
      'El tejido adiposo secreta calcitriol activo al torrente sanguíneo.',
      'La sarcoidosis bloquea la enzima CYP2R1 hepática aumentando la absorción de calcio.',
    ],
    correctIndex: 0,
    feedbackCorrect:
      'Correcto. Los macrófagos activados expresan 1α-hidroxilasa (CYP27B1) de forma autónoma frente a estímulos inflamatorios, generando exceso local/sistémico de calcitriol.',
    feedbackIncorrect:
      'Incorrecto. La hipercalcemia en granulomatosis se asocia a expresión extrarrenal desregulada de CYP27B1 en macrófagos activados.',
    classification: 'Contenido educativo general',
  },
  {
    id: 'q-reu-1',
    courseId: 'curso-reumatologia',
    type: 'multiple_choice',
    question:
      'En pacientes con enfermedades reumatológicas que reciben glucocorticoides sistémicos crónicos, ¿por qué se vigila estrechamente el eje vitamina D – metabolismo mineral óseo?',
    options: [
      'Porque los glucocorticoides aumentan la síntesis epidérmica de previtamina D3.',
      'Porque reducen la absorción intestinal de calcio y pueden acelerar el catabolismo de metabolitos de vitamina D, elevando el riesgo de pérdida de masa ósea.',
      'Porque los glucocorticoides convierten directamente la D2 en D3.',
      'Porque anulan la función del túbulo colector para excretar ácido calcitroico.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Exacto. Según la documentación técnica del NIH ODS, los corticosteroides sistémicos crónicos reducen la absorción de calcio, alteran el metabolismo de vitamina D e incrementan el riesgo óseo.',
    feedbackIncorrect:
      'Incorrecto. Los glucocorticoides crónicos perjudican el balance cálcico y la integridad ósea, por lo que requieren vigilancia médica especializada.',
    classification: 'Respaldado por evidencia',
    sourceId: 'nih-ods',
  },
  {
    id: 'q-reu-2',
    courseId: 'curso-reumatologia',
    type: 'clinical_case',
    caseScenario:
      'Caso educativo: Un estudiante lee un estudio observacional que encuentra 25(OH)D baja en pacientes con artritis inflamatoria activa y pregunta si puede afirmarse que la deficiencia causó la enfermedad.',
    question:
      '¿Cuál es la interpretación metodológicamente más rigurosa de ese hallazgo observacional?',
    options: [
      'Sí, toda asociación transversal demuestra causalidad directa.',
      'No puede concluirse causalidad: pueden intervenir causalidad inversa (menor exposición solar por dolor/fotosensibilidad e inflamación crónica) y variables de confusión.',
      'Significa que los suplementos deben reemplazar al tratamiento antirreumático.',
      'Demuestra que el ensayo VITAL confirmó curación de artritis con 2,000 UI/día.',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Correcto. La lectura crítica distingue correlación observacional de causalidad, considerando la causalidad inversa, la fotoprotección y la necesidad de ECA confirmatorios.',
    feedbackIncorrect:
      'Recuerda el rigor metodológico: un hallazgo observacional aislado no prueba causalidad y no autoriza sustituir tratamientos reumatológicos establecidos.',
    classification: 'Respaldado por evidencia',
    sourceId: 'pubmed-portal',
  },
];
