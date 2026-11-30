import type {
  AnatomicalStageId,
  HormoneScenario,
  RegulatorId,
} from '../data/vitaminDMetabolismData';

interface HumanMetabolismAtlasSvgProps {
  selectedStageId: AnatomicalStageId;
  onSelectStage: (id: AnatomicalStageId) => void;
}

const ATLAS_HOTSPOTS: Array<{
  id: AnatomicalStageId;
  step: string;
  label: string;
  sublabel: string;
  processColor: string;
  nodeX: number;
  nodeY: number;
  targetX: number;
  targetY: number;
  align: 'left' | 'right';
}> = [
  {
    id: 'skin',
    step: '01',
    label: 'Piel (Epidermis)',
    sublabel: 'Síntesis cutánea · D₃',
    processColor: '#8a5a00',
    nodeX: 98,
    nodeY: 118,
    targetX: 234,
    targetY: 158,
    align: 'left',
  },
  {
    id: 'blood',
    step: '02',
    label: 'Sangre y DBP',
    sublabel: 'Transporte circulante',
    processColor: '#0e7490',
    nodeX: 98,
    nodeY: 256,
    targetX: 294,
    targetY: 224,
    align: 'left',
  },
  {
    id: 'liver',
    step: '03',
    label: 'Hígado',
    sublabel: 'Hidroxilación · 25(OH)D',
    processColor: '#102a43',
    nodeX: 98,
    nodeY: 392,
    targetX: 288,
    targetY: 266,
    align: 'left',
  },
  {
    id: 'kidney',
    step: '04',
    label: 'Riñones',
    sublabel: 'Activación renal · 1,25(OH)₂D',
    processColor: '#047857',
    nodeX: 542,
    nodeY: 138,
    targetX: 350,
    targetY: 300,
    align: 'right',
  },
  {
    id: 'extrarenal',
    step: '05',
    label: 'Tejidos extrarrenales',
    sublabel: 'Activación local · Inmunidad',
    processColor: '#007a70',
    nodeX: 542,
    nodeY: 276,
    targetX: 392,
    targetY: 206,
    align: 'right',
  },
  {
    id: 'target',
    step: '06',
    label: 'Célula diana (VDR)',
    sublabel: 'Acción celular · CYP24A1',
    processColor: '#1c3d5a',
    nodeX: 542,
    nodeY: 414,
    targetX: 320,
    targetY: 360,
    align: 'right',
  },
];

export function HumanMetabolismAtlasSvg({
  selectedStageId,
  onSelectStage,
}: HumanMetabolismAtlasSvgProps) {
  return (
    <svg
      viewBox="0 0 640 500"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Atlas anatómico interactivo del recorrido del metabolismo de la vitamina D"
    >
      <defs>
        <marker
          id="atlas-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#00afa0" />
        </marker>
        <marker
          id="atlas-arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#102a43" />
        </marker>
      </defs>

      {/* Subtle clinical grid background */}
      <rect x="0" y="0" width="640" height="500" rx="16" fill="#f1f6f8" />
      <circle cx="320" cy="256" r="196" fill="#ffffff" stroke="#d9e4ea" strokeWidth="1.5" />

      {/* Sun UVB beam top-left toward skin */}
      <g>
        <circle
          cx="206"
          cy="70"
          r="15"
          fill="#fef8ea"
          stroke="#f4b942"
          strokeWidth="1.8"
        />
        <text
          x="206"
          y="74"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#8a5a00"
        >
          UVB
        </text>
        <line
          x1="215"
          y1="88"
          x2="233"
          y2="136"
          stroke="#f4b942"
          strokeWidth="2"
          strokeDasharray="4 3"
          markerEnd="url(#atlas-arrow)"
        />
      </g>

      {/* Stylized Anatomical Human Silhouette */}
      <g>
        {/* Head & Neck */}
        <ellipse
          cx="320"
          cy="78"
          rx="27"
          ry="33"
          fill="#f1f6f8"
          stroke="#829ab1"
          strokeWidth="2"
        />
        <path
          d="M306 109 L306 130 L334 130 L334 109"
          fill="#f1f6f8"
          stroke="#829ab1"
          strokeWidth="2"
        />
        {/* Shoulders, Torso & Arms */}
        <path
          d="M306 128 C275 130 246 144 234 168 L212 246 C209 258 225 264 231 251 L252 192 L258 312 L258 438 C258 448 274 448 274 438 L286 355 L320 355 L354 355 L366 438 C366 448 382 448 382 438 L382 312 L388 192 L409 251 C415 264 431 258 428 246 L406 168 C394 144 365 130 334 128 Z"
          fill="#f1f6f8"
          stroke="#829ab1"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Vascular circulatory loop (Aorta / Vena Cava stylized) */}
        <path
          d="M320 156 L320 342 M320 198 C295 198 282 216 286 240 M320 232 C345 232 365 218 388 206 M320 270 L294 268 M320 298 L296 298 M320 298 L346 298"
          fill="none"
          stroke={selectedStageId === 'blood' ? '#00afa0' : '#bcccdc'}
          strokeWidth={selectedStageId === 'blood' ? '3.5' : '2.2'}
          strokeLinecap="round"
        />

        {/* Heart / Central Circulation marker */}
        <path
          d="M320 176 C313 166 298 168 298 181 C298 192 320 205 320 205 C320 205 342 192 342 181 C342 168 327 166 320 176 Z"
          fill={selectedStageId === 'blood' ? '#ebf9fb' : '#d9e4ea'}
          stroke={selectedStageId === 'blood' ? '#36c5d8' : '#627d98'}
          strokeWidth="1.6"
        />

        {/* 1. Skin Cross-Section Patch on Right Arm/Shoulder */}
        <g
          onClick={() => onSelectStage('skin')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Seleccionar etapa 1: Piel"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage('skin');
            }
          }}
        >
          <circle
            cx="236"
            cy="160"
            r="17"
            fill={selectedStageId === 'skin' ? '#fef8ea' : '#fffdf5'}
            stroke={selectedStageId === 'skin' ? '#8a5a00' : '#f4b942'}
            strokeWidth={selectedStageId === 'skin' ? '3' : '1.8'}
          />
          <path d="M225 156 Q236 151 247 156" stroke="#8a5a00" strokeWidth="2" fill="none" />
          <path d="M225 163 Q236 158 247 163" stroke="#f4b942" strokeWidth="1.6" fill="none" />
        </g>

        {/* 2. Blood / DBP Node */}
        <g
          onClick={() => onSelectStage('blood')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Seleccionar etapa 2: Sangre y DBP"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage('blood');
            }
          }}
        >
          <circle
            cx="294"
            cy="224"
            r="14"
            fill={selectedStageId === 'blood' ? '#ebf9fb' : '#f4fcfe'}
            stroke={selectedStageId === 'blood' ? '#0e7490' : '#36c5d8'}
            strokeWidth={selectedStageId === 'blood' ? '3' : '1.8'}
          />
          <circle cx="290" cy="222" r="3" fill="#0e7490" />
          <circle cx="298" cy="227" r="3" fill="#36c5d8" />
        </g>

        {/* 3. Liver Organ (Anatomical right-upper quadrant -> viewer left) */}
        <g
          onClick={() => onSelectStage('liver')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Seleccionar etapa 3: Hígado"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage('liver');
            }
          }}
        >
          <path
            d="M266 254 C266 244 295 243 314 252 C320 255 316 265 304 268 C292 272 282 284 270 282 C264 281 264 264 266 254 Z"
            fill={selectedStageId === 'liver' ? '#d9e4ea' : '#e7eff3'}
            stroke={selectedStageId === 'liver' ? '#102a43' : '#1c3d5a'}
            strokeWidth={selectedStageId === 'liver' ? '3' : '1.8'}
          />
          <line
            x1="292"
            y1="248"
            x2="288"
            y2="271"
            stroke="#102a43"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </g>

        {/* 4. Bilateral Kidneys */}
        <g
          onClick={() => onSelectStage('kidney')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Seleccionar etapa 4: Riñones"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage('kidney');
            }
          }}
        >
          {/* Left anatomical kidney (viewer right) */}
          <path
            d="M342 287 C352 283 360 291 359 303 C358 313 349 318 341 313 C337 310 339 304 342 301 C339 298 337 290 342 287 Z"
            fill={selectedStageId === 'kidney' ? '#a7f3d0' : '#d1fae5'}
            stroke={selectedStageId === 'kidney' ? '#047857' : '#10b981'}
            strokeWidth={selectedStageId === 'kidney' ? '2.8' : '1.8'}
          />
          {/* Right anatomical kidney (viewer left) */}
          <path
            d="M298 292 C288 288 280 296 281 308 C282 318 291 323 299 318 C303 315 301 309 298 306 C301 303 303 295 298 292 Z"
            fill={selectedStageId === 'kidney' ? '#a7f3d0' : '#d1fae5'}
            stroke={selectedStageId === 'kidney' ? '#047857' : '#10b981'}
            strokeWidth={selectedStageId === 'kidney' ? '2.8' : '1.8'}
          />
        </g>

        {/* 5. Extrarenal / Immune Tissue Node (Chest/Lymphatic/Macrophage hotspot) */}
        <g
          onClick={() => onSelectStage('extrarenal')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Seleccionar etapa 5: Tejidos extrarrenales"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage('extrarenal');
            }
          }}
        >
          <circle
            cx="392"
            cy="206"
            r="16"
            fill={selectedStageId === 'extrarenal' ? '#e6f7f5' : '#f2fbfa'}
            stroke={selectedStageId === 'extrarenal' ? '#007a70' : '#00afa0'}
            strokeWidth={selectedStageId === 'extrarenal' ? '3' : '1.8'}
          />
          <circle cx="392" cy="206" r="6" fill="#00afa0" opacity="0.28" />
          <circle cx="387" cy="202" r="2.2" fill="#007a70" />
          <circle cx="397" cy="210" r="2.2" fill="#007a70" />
        </g>

        {/* 6. Target Cell / Intestine & Bone Effector Station */}
        <g
          onClick={() => onSelectStage('target')}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Seleccionar etapa 6: Célula diana con receptor VDR"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage('target');
            }
          }}
        >
          <rect
            x="292"
            y="340"
            width="56"
            height="34"
            rx="10"
            fill={selectedStageId === 'target' ? '#ebf9fb' : '#f1f6f8'}
            stroke={selectedStageId === 'target' ? '#102a43' : '#36c5d8'}
            strokeWidth={selectedStageId === 'target' ? '2.8' : '1.8'}
          />
          <circle
            cx="320"
            cy="357"
            r="9"
            fill="#ffffff"
            stroke="#102a43"
            strokeWidth="1.5"
          />
          <text
            x="320"
            y="360"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="700"
            fill="#102a43"
          >
            VDR
          </text>
        </g>

        {/* Directional metabolic flow arrows along the body pathway */}
        <path
          d="M249 175 L281 212"
          fill="none"
          stroke="#00afa0"
          strokeWidth="1.8"
          markerEnd="url(#atlas-arrow)"
        />
        <path
          d="M292 238 L288 248"
          fill="none"
          stroke="#102a43"
          strokeWidth="1.8"
          markerEnd="url(#atlas-arrow-active)"
        />
        <path
          d="M312 269 L339 294"
          fill="none"
          stroke="#00afa0"
          strokeWidth="1.8"
          markerEnd="url(#atlas-arrow)"
        />
        <path
          d="M352 284 L385 223"
          fill="none"
          stroke="#007a70"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          markerEnd="url(#atlas-arrow)"
        />
        <path
          d="M342 316 L326 338"
          fill="none"
          stroke="#102a43"
          strokeWidth="1.8"
          markerEnd="url(#atlas-arrow-active)"
        />
      </g>

      {/* Selectable Callout Cards on Left and Right */}
      {ATLAS_HOTSPOTS.map((item) => {
        const isSelected = selectedStageId === item.id;
        const boxX = item.align === 'left' ? 14 : 448;
        const boxW = 178;
        const boxY = item.nodeY - 34;
        const anchorX = item.align === 'left' ? boxX + boxW : boxX;

        return (
          <g
            key={item.id}
            onClick={() => onSelectStage(item.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Etapa ${item.step}: ${item.label}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectStage(item.id);
              }
            }}
          >
            {/* Leader connector line */}
            <line
              x1={anchorX}
              y1={item.nodeY}
              x2={item.targetX}
              y2={item.targetY}
              stroke={isSelected ? item.processColor : '#bcccdc'}
              strokeWidth={isSelected ? '2.2' : '1.4'}
              strokeDasharray={isSelected ? undefined : '4 3'}
            />

            <rect
              x={boxX}
              y={boxY}
              width={boxW}
              height={68}
              rx="10"
              fill={isSelected ? '#e6f7f5' : '#ffffff'}
              stroke={isSelected ? item.processColor : '#d9e4ea'}
              strokeWidth={isSelected ? '2.2' : '1.2'}
            />

            {/* Step pill marker inside callout */}
            <rect
              x={boxX + 10}
              y={boxY + 10}
              width="24"
              height="16"
              rx="4"
              fill={isSelected ? item.processColor : '#e7eff3'}
            />
            <text
              x={boxX + 22}
              y={boxY + 21}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={isSelected ? '#ffffff' : '#102a43'}
            >
              {item.step}
            </text>

            <text
              x={boxX + 41}
              y={boxY + 22}
              fontSize="12"
              fontWeight="700"
              fill="#102a43"
            >
              {item.label}
            </text>

            <text
              x={boxX + 10}
              y={boxY + 42}
              fontSize="10.5"
              fontWeight="600"
              fill={item.processColor}
            >
              {item.sublabel}
            </text>

            <text x={boxX + 10} y={boxY + 57} fontSize="9.5" fill="#486581">
              {isSelected ? 'Etapa seleccionada' : 'Clic para inspeccionar'}
            </text>
          </g>
        );
      })}

      {/* Sequential footer legend */}
      <text
        x="320"
        y="482"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="600"
        fill="#334e68"
      >
        Recorrido metabólico: 01 Piel → 02 Sangre/DBP → 03 Hígado → 04 Riñones → 05 Extrarrenal → 06 Célula diana (VDR)
      </text>
    </svg>
  );
}

export function OrganDetailIllustrationSvg({
  stageId,
}: {
  stageId: AnatomicalStageId;
}) {
  switch (stageId) {
    case 'skin':
      return (
        <svg
          viewBox="0 0 420 210"
          className="w-full h-auto"
          role="img"
          aria-label="Corte transversal anatómico de la piel y síntesis cutánea de vitamina D3"
        >
          <rect x="0" y="0" width="420" height="210" rx="12" fill="#f1f6f8" />
          {/* UVB Rays */}
          <circle cx="48" cy="34" r="14" fill="#fef8ea" stroke="#f4b942" strokeWidth="1.8" />
          <text x="48" y="37" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#8a5a00">
            UVB
          </text>
          <text x="80" y="28" fontSize="10" fontWeight="700" fill="#102a43">
            Radiación UVB (290–315 nm)
          </text>
          <line x1="65" y1="45" x2="108" y2="76" stroke="#f4b942" strokeWidth="2.2" />
          <line x1="88" y1="45" x2="132" y2="76" stroke="#f4b942" strokeWidth="2.2" />

          {/* Epidermis */}
          <rect x="20" y="76" width="380" height="52" rx="6" fill="#fef8ea" stroke="#f4b942" strokeWidth="1.6" />
          <text x="30" y="93" fontSize="10" fontWeight="700" fill="#8a5a00">
            EPIDERMIS (Estratos basal y espinoso)
          </text>
          <rect x="30" y="101" width="112" height="20" rx="4" fill="#ffffff" stroke="#f4b942" />
          <text x="86" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#102a43">
            7-dehidrocolesterol
          </text>
          <path d="M145 111 L167 111" stroke="#8a5a00" strokeWidth="1.8" />
          <rect x="170" y="101" width="96" height="20" rx="4" fill="#ffffff" stroke="#f4b942" />
          <text x="218" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#102a43">
            Previtamina D₃
          </text>
          <path d="M269 111 L291 111" stroke="#8a5a00" strokeWidth="1.8" />
          <rect x="294" y="101" width="96" height="20" rx="4" fill="#fffdf5" stroke="#8a5a00" strokeWidth="1.4" />
          <text x="342" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8a5a00">
            Colecalciferol D₃
          </text>

          {/* Dermis & Capillary network */}
          <rect x="20" y="132" width="380" height="60" rx="6" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1.2" />
          <text x="30" y="149" fontSize="10" fontWeight="700" fill="#7f1d1d">
            DERMIS Y RED CAPILAR
          </text>
          <path
            d="M30 168 C90 156 150 182 220 166 C290 152 340 178 390 164"
            fill="none"
            stroke="#dc2626"
            strokeWidth="4"
            opacity="0.7"
          />
          <path d="M342 123 L342 158" stroke="#00afa0" strokeWidth="2.2" strokeDasharray="3 2" />
          <text x="210" y="184" textAnchor="middle" fontSize="9" fontWeight="600" fill="#7f1d1d">
            Paso de vitamina D₃ a circulación · Exceso UVB → Lumisterol / Taquisterol (inertes)
          </text>
        </svg>
      );

    case 'blood':
      return (
        <svg
          viewBox="0 0 420 210"
          className="w-full h-auto"
          role="img"
          aria-label="Transporte plasmático de la vitamina D unido a DBP y albúmina"
        >
          <rect x="0" y="0" width="420" height="210" rx="12" fill="#f1f6f8" />
          <text x="24" y="26" fontSize="10.5" fontWeight="700" fill="#102a43">
            TORRENTE SANGUÍNEO SISTÉMICO (TRANSPORTE PLASMÁTICO)
          </text>
          {/* Vessel walls */}
          <rect x="20" y="42" width="380" height="106" rx="14" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
          <rect x="20" y="54" width="380" height="82" fill="#fff1f2" />

          {/* Erythrocytes */}
          <ellipse cx="70" cy="78" rx="14" ry="8" fill="#ef4444" opacity="0.75" />
          <ellipse cx="355" cy="112" rx="14" ry="8" fill="#ef4444" opacity="0.75" />

          {/* DBP complex (~85-90%) */}
          <rect x="108" y="64" width="136" height="44" rx="8" fill="#ebf9fb" stroke="#36c5d8" strokeWidth="1.8" />
          <text x="176" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0e7490">
            Complejo DBP (~85–90%)
          </text>
          <text x="176" y="98" textAnchor="middle" fontSize="9" fill="#102a43">
            D₃ / 25(OH)D unido a DBP
          </text>

          {/* Albumin complex */}
          <rect x="256" y="64" width="118" height="36" rx="8" fill="#f1f6f8" stroke="#102a43" strokeWidth="1.4" />
          <text x="315" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#102a43">
            Albúmina (~10–15%)
          </text>
          <text x="315" y="93" textAnchor="middle" fontSize="8.5" fill="#334e68">
            Unión de menor afinidad
          </text>

          {/* Free fraction */}
          <rect x="256" y="106" width="118" height="22" rx="6" fill="#e6f7f5" stroke="#00afa0" strokeWidth="1.4" />
          <text x="315" y="121" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#007a70">
            Fracción libre (&lt; 1%)
          </text>

          <text x="210" y="172" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#102a43">
            Quilomicrones (vía dieta) + D₃ cutánea → Transporte estable hacia Hígado y Riñón
          </text>
          <text x="210" y="190" textAnchor="middle" fontSize="9" fill="#486581">
            La alta afinidad de DBP prolonga la vida media sérica de 25(OH)D durante semanas
          </text>
        </svg>
      );

    case 'liver':
      return (
        <svg
          viewBox="0 0 420 210"
          className="w-full h-auto"
          role="img"
          aria-label="Ilustración anatómica del hígado y hepatocito con enzima CYP2R1"
        >
          <rect x="0" y="0" width="420" height="210" rx="12" fill="#f1f6f8" />
          <text x="22" y="26" fontSize="10.5" fontWeight="700" fill="#102a43">
            ANATOMÍA HEPÁTICA Y 25-HIDROXILACIÓN EN HEPATOCITO
          </text>

          {/* Bilobed Liver Illustration */}
          <path
            d="M36 96 C36 60 112 52 164 68 C178 73 174 96 146 108 C114 122 86 154 52 152 C34 150 34 118 36 96 Z"
            fill="#fecaca"
            stroke="#b91c1c"
            strokeWidth="2"
          />
          {/* Falciform ligament */}
          <line x1="112" y1="59" x2="104" y2="118" stroke="#991b1b" strokeWidth="1.5" />
          <text x="76" y="105" fontSize="9" fontWeight="700" fill="#7f1d1d">
            Lóbulo der.
          </text>
          <text x="122" y="88" fontSize="8.5" fontWeight="700" fill="#7f1d1d">
            Lób. izq.
          </text>
          {/* Portal vein */}
          <path d="M98 166 L98 124" stroke="#0e7490" strokeWidth="5" strokeLinecap="round" />
          <text x="98" y="182" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#102a43">
            Vena porta (D₂/D₃)
          </text>

          {/* Zoom connector to hepatocyte */}
          <line x1="164" y1="84" x2="205" y2="84" stroke="#627d98" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Hepatocyte RE inset */}
          <rect x="206" y="44" width="194" height="146" rx="10" fill="#ffffff" stroke="#36c5d8" strokeWidth="1.8" />
          <text x="303" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#102a43">
            HEPATOCITO (Retículo endoplásmico)
          </text>

          <rect x="224" y="74" width="158" height="24" rx="5" fill="#fef8ea" stroke="#f4b942" />
          <text x="303" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8a5a00">
            Colecalciferol (D₃)
          </text>

          <text x="303" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#007a70">
            ↓ CYP2R1 (25-hidroxilasa)
          </text>

          <rect x="224" y="124" width="158" height="30" rx="5" fill="#ebf9fb" stroke="#36c5d8" strokeWidth="1.6" />
          <text x="303" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0e7490">
            25(OH)D · CALCIDIOL
          </text>
          <text x="303" y="149" textAnchor="middle" fontSize="8" fill="#102a43">
            Biomarcador sérico de reservas
          </text>

          <text x="303" y="176" textAnchor="middle" fontSize="8.5" fill="#486581">
            1 ng/mL = 2.496 nmol/L
          </text>
        </svg>
      );

    case 'kidney':
      return (
        <svg
          viewBox="0 0 420 210"
          className="w-full h-auto"
          role="img"
          aria-label="Ilustración anatómica de ambos riñones y túbulo proximal con CYP27B1"
        >
          <rect x="0" y="0" width="420" height="210" rx="12" fill="#f1f6f8" />
          <text x="22" y="26" fontSize="10.5" fontWeight="700" fill="#102a43">
            RIÑONES Y TÚBULO CONTORNEADO PROXIMAL (CYP27B1)
          </text>

          {/* Left & Right Kidneys */}
          <path
            d="M54 64 C32 64 26 88 28 112 C30 134 46 144 62 134 C69 128 66 116 60 110 C66 104 69 92 62 82 C60 71 58 64 54 64 Z"
            fill="#fecdd3"
            stroke="#be123c"
            strokeWidth="1.8"
          />
          <path
            d="M128 60 C150 60 156 84 154 108 C152 130 136 140 120 130 C113 124 116 112 122 106 C116 100 113 88 120 78 C122 67 124 60 128 60 Z"
            fill="#fecdd3"
            stroke="#be123c"
            strokeWidth="1.8"
          />
          {/* Aorta/Vessels & Ureters */}
          <line x1="91" y1="54" x2="91" y2="150" stroke="#dc2626" strokeWidth="4" />
          <line x1="62" y1="100" x2="91" y2="100" stroke="#dc2626" strokeWidth="2.5" />
          <line x1="91" y1="96" x2="120" y2="96" stroke="#dc2626" strokeWidth="2.5" />
          <path d="M58 134 L66 176" stroke="#f4b942" strokeWidth="2.2" />
          <path d="M124 130 L116 176" stroke="#f4b942" strokeWidth="2.2" />
          <text x="91" y="190" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#486581">
            Ambos riñones + vasos renales
          </text>

          {/* Zoom connector */}
          <line x1="154" y1="94" x2="196" y2="94" stroke="#007a70" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Proximal Tubule Cell Inset */}
          <rect x="198" y="42" width="204" height="150" rx="10" fill="#ffffff" stroke="#00afa0" strokeWidth="1.8" />
          <text x="300" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#102a43">
            CÉLULA DEL TÚBULO PROXIMAL
          </text>

          <rect x="214" y="69" width="172" height="24" rx="5" fill="#ebf9fb" stroke="#36c5d8" />
          <text x="300" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0e7490">
            25(OH)D–DBP (Megalina/Cubilina)
          </text>

          <text x="300" y="109" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">
            ↓ CYP27B1 (Mitocondria)
          </text>

          <rect x="214" y="117" width="172" height="28" rx="5" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
          <text x="300" y="131" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065f46">
            1,25(OH)₂D · CALCITRIOL
          </text>
          <text x="300" y="141" textAnchor="middle" fontSize="8" fill="#047857">
            Hormona activa endocrina
          </text>

          <text x="300" y="164" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#007a70">
            (+) PTH / ↓Ca²⁺  ·  (−) FGF23 / ↑PO₄³⁻ / Calcitriol
          </text>
          <text x="300" y="180" textAnchor="middle" fontSize="8" fill="#486581">
            Equilibrio con CYP24A1 catabólica
          </text>
        </svg>
      );

    case 'extrarenal':
      return (
        <svg
          viewBox="0 0 420 210"
          className="w-full h-auto"
          role="img"
          aria-label="Activación local extrarrenal de CYP27B1 en células inmunitarias"
        >
          <rect x="0" y="0" width="420" height="210" rx="12" fill="#f1f6f8" />
          <text x="22" y="26" fontSize="10.5" fontWeight="700" fill="#102a43">
            TEJIDOS EXTRARRENALES Y CÉLULAS INMUNITARIAS
          </text>

          {/* Macrophage / Dendritic Cell */}
          <path
            d="M46 105 C32 82 52 54 88 56 C122 58 158 48 186 72 C212 94 208 134 180 156 C150 178 96 176 62 152 C42 138 56 122 46 105 Z"
            fill="#e6f7f5"
            stroke="#00afa0"
            strokeWidth="2"
          />
          <text x="122" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#102a43">
            Macrófago / C. dendrítica
          </text>

          <rect x="66" y="84" width="114" height="20" rx="4" fill="#ffffff" stroke="#36c5d8" />
          <text x="123" y="98" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#0e7490">
            25(OH)D + TLR / IFN-γ
          </text>

          <text x="123" y="121" textAnchor="middle" fontSize="9" fontWeight="700" fill="#007a70">
            ↓ CYP27B1 local (sin PTH)
          </text>

          <rect x="66" y="128" width="114" height="24" rx="4" fill="#d3f2ee" stroke="#007a70" />
          <text x="123" y="144" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#102a43">
            1,25(OH)₂D local
          </text>

          {/* Autocrine / Paracrine Arrows */}
          <path d="M185 138 L244 96" stroke="#00afa0" strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M185 142 L244 148" stroke="#00afa0" strokeWidth="1.8" />

          {/* Autocrine box */}
          <rect x="246" y="56" width="154" height="58" rx="8" fill="#ffffff" stroke="#00afa0" strokeWidth="1.5" />
          <text x="323" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#007a70">
            Acción autocrina (VDR)
          </text>
          <text x="323" y="90" textAnchor="middle" fontSize="8.5" fill="#334e68">
            Inmunidad innata: catelicidina
          </text>
          <text x="323" y="103" textAnchor="middle" fontSize="8.5" fill="#334e68">
            y péptidos antimicrobianos
          </text>

          {/* Paracrine T cell box */}
          <rect x="246" y="124" width="154" height="60" rx="8" fill="#ffffff" stroke="#36c5d8" strokeWidth="1.5" />
          <text x="323" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0e7490">
            Acción paracrina (Linfocitos T)
          </text>
          <text x="323" y="158" textAnchor="middle" fontSize="8.5" fill="#334e68">
            Inmunidad adaptativa: ↓ Th1/Th17
          </text>
          <text x="323" y="171" textAnchor="middle" fontSize="8.5" fill="#334e68">
            y modulación hacia Treg
          </text>
        </svg>
      );

    case 'target':
      return (
        <svg
          viewBox="0 0 420 210"
          className="w-full h-auto"
          role="img"
          aria-label="Célula diana con entrada de calcitriol, complejo VDR-RXR sobre VDRE en el ADN y catabolismo por CYP24A1"
        >
          <rect x="0" y="0" width="420" height="210" rx="12" fill="#f1f6f8" />
          <text x="22" y="24" fontSize="10.5" fontWeight="700" fill="#102a43">
            CÉLULA DIANA · SEÑALIZACIÓN NUCLEAR VDR–RXR Y CATABOLISMO
          </text>

          {/* Cell Membrane */}
          <rect x="20" y="38" width="380" height="156" rx="18" fill="#ffffff" stroke="#102a43" strokeWidth="2" />
          <text x="34" y="54" fontSize="8.5" fontWeight="600" fill="#486581">
            Membrana y citoplasma celular
          </text>

          {/* Entry of Calcitriol */}
          <rect x="30" y="68" width="90" height="26" rx="6" fill="#ecfdf5" stroke="#059669" />
          <text x="75" y="85" textAnchor="middle" fontSize="9" fontWeight="700" fill="#065f46">
            1,25(OH)₂D
          </text>
          <line x1="120" y1="81" x2="148" y2="81" stroke="#059669" strokeWidth="1.8" />

          {/* Nucleus */}
          <rect x="148" y="48" width="238" height="106" rx="14" fill="#ebf9fb" stroke="#36c5d8" strokeWidth="1.8" />
          <text x="267" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fill="#102a43">
            NÚCLEO CELULAR
          </text>

          {/* VDR + RXR Heterodimer */}
          <rect x="164" y="72" width="98" height="26" rx="6" fill="#ffffff" stroke="#007a70" strokeWidth="1.5" />
          <text x="213" y="89" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#102a43">
            VDR + RXR
          </text>

          <line x1="262" y1="85" x2="282" y2="85" stroke="#007a70" strokeWidth="1.8" />

          {/* DNA VDRE */}
          <rect x="282" y="70" width="92" height="30" rx="6" fill="#e6f7f5" stroke="#00afa0" strokeWidth="1.5" />
          <text x="328" y="83" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#102a43">
            VDRE (ADN)
          </text>
          <text x="328" y="94" textAnchor="middle" fontSize="7.5" fill="#007a70">
            Transcripción génica
          </text>

          {/* Downstream transcription products */}
          <rect x="164" y="110" width="210" height="32" rx="6" fill="#ffffff" stroke="#36c5d8" />
          <text x="269" y="124" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#102a43">
            TRPV6, calbindina (absorción Ca²⁺/PO₄³⁻), remodelado óseo
          </text>
          <text x="269" y="136" textAnchor="middle" fontSize="8" fill="#0e7490">
            Inmunomodulación + inducción transcripcional de CYP24A1
          </text>

          {/* CYP24A1 Catabolism */}
          <rect x="30" y="160" width="356" height="24" rx="6" fill="#fff1f2" stroke="#f43f5e" />
          <text x="208" y="176" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#9f1239">
            Catabolismo mitocondrial: 25(OH)D y 1,25(OH)₂D —[CYP24A1]→ Ácido calcitroico (excreción biliar)
          </text>
        </svg>
      );
  }
}

interface EndocrineNetworkSvgProps {
  scenario: HormoneScenario;
  selectedRegulatorId: RegulatorId;
  onSelectRegulator: (id: RegulatorId) => void;
}

export function EndocrineNetworkSvg({
  scenario,
  selectedRegulatorId,
  onSelectRegulator,
}: EndocrineNetworkSvgProps) {
  const getStateLabel = (state: 'up' | 'down' | 'balanced' | 'low' | 'normal' | 'high') => {
    if (state === 'up' || state === 'high') return '↑ Elevado';
    if (state === 'down' || state === 'low') return '↓ Disminuido';
    return '↔ Basal';
  };

  const getStateColor = (state: 'up' | 'down' | 'balanced' | 'low' | 'normal' | 'high') => {
    if (state === 'up' || state === 'high') return '#047857';
    if (state === 'down' || state === 'low') return '#be123c';
    return '#0e7490';
  };

  const nodes: Array<{
    id: RegulatorId;
    title: string;
    subtitle: string;
    stateText: string;
    stateColor: string;
    x: number;
    y: number;
    w: number;
    h: number;
  }> = [
    {
      id: 'calcium',
      title: 'Calcio sérico (Ca²⁺)',
      subtitle: 'Sensor CaSR paratiroideo',
      stateText: getStateLabel(scenario.calciumState),
      stateColor: getStateColor(scenario.calciumState),
      x: 24,
      y: 26,
      w: 156,
      h: 62,
    },
    {
      id: 'phosphate',
      title: 'Fósforo sérico (PO₄³⁻)',
      subtitle: 'Señal mineral ósea',
      stateText: getStateLabel(scenario.phosphateState),
      stateColor: getStateColor(scenario.phosphateState),
      x: 24,
      y: 212,
      w: 156,
      h: 62,
    },
    {
      id: 'pth',
      title: 'PTH',
      subtitle: 'Glándulas paratiroides',
      stateText: getStateLabel(scenario.pthState),
      stateColor: getStateColor(scenario.pthState),
      x: 230,
      y: 26,
      w: 132,
      h: 62,
    },
    {
      id: 'fgf23',
      title: 'FGF23',
      subtitle: 'Osteocitos / hueso',
      stateText: getStateLabel(scenario.fgf23State),
      stateColor: getStateColor(scenario.fgf23State),
      x: 230,
      y: 212,
      w: 132,
      h: 62,
    },
    {
      id: 'cyp27b1_reg',
      title: 'CYP27B1',
      subtitle: '1α-hidroxilasa renal',
      stateText: getStateLabel(scenario.cyp27b1Direction),
      stateColor: getStateColor(scenario.cyp27b1Direction),
      x: 416,
      y: 54,
      w: 136,
      h: 62,
    },
    {
      id: 'cyp24a1_reg',
      title: 'CYP24A1',
      subtitle: '24-hidroxilasa catabólica',
      stateText: getStateLabel(scenario.cyp24a1Direction),
      stateColor: getStateColor(scenario.cyp24a1Direction),
      x: 416,
      y: 184,
      w: 136,
      h: 62,
    },
    {
      id: 'calcitriol_reg',
      title: 'Calcitriol',
      subtitle: '1,25(OH)₂D activo',
      stateText: getStateLabel(scenario.calcitriolDirection),
      stateColor: getStateColor(scenario.calcitriolDirection),
      x: 584,
      y: 118,
      w: 122,
      h: 68,
    },
  ];

  return (
    <svg
      viewBox="0 0 726 320"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Diagrama interactivo de regulación endocrina de PTH, FGF23, calcio, fósforo, CYP27B1, CYP24A1 y calcitriol"
    >
      <defs>
        <marker
          id="stim-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 9 5 L 0 9 z" fill="#059669" />
        </marker>
        <marker
          id="inhib-bar"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <line x1="8" y1="1" x2="8" y2="9" stroke="#e11d48" strokeWidth="2.4" />
        </marker>
      </defs>

      <rect x="0" y="0" width="726" height="320" rx="14" fill="#f1f6f8" />

      {/* Inhibitory / Stimulatory Connectors */}
      {/* Ca2+ --(-)-> PTH (Low Ca stimulates PTH; high Ca inhibits PTH) */}
      <line
        x1="180"
        y1="57"
        x2="226"
        y2="57"
        stroke="#e11d48"
        strokeWidth="2"
        strokeDasharray="4 3"
        markerEnd="url(#inhib-bar)"
      />
      <text x="203" y="48" textAnchor="middle" fontSize="9" fontWeight="700" fill="#be123c">
        − Ca²⁺
      </text>

      {/* PO43- --(+)-> FGF23 */}
      <line
        x1="180"
        y1="243"
        x2="226"
        y2="243"
        stroke="#059669"
        strokeWidth="2"
        markerEnd="url(#stim-arrow)"
      />
      <text x="203" y="234" textAnchor="middle" fontSize="9" fontWeight="700" fill="#047857">
        +
      </text>

      {/* PTH --(+)-> CYP27B1 */}
      <line
        x1="362"
        y1="62"
        x2="412"
        y2="78"
        stroke="#059669"
        strokeWidth="2.2"
        markerEnd="url(#stim-arrow)"
      />
      <text x="386" y="61" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">
        +
      </text>

      {/* PTH --(-)-> CYP24A1 */}
      <line
        x1="362"
        y1="78"
        x2="414"
        y2="194"
        stroke="#e11d48"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        markerEnd="url(#inhib-bar)"
      />

      {/* FGF23 --(-)-> CYP27B1 */}
      <line
        x1="362"
        y1="224"
        x2="414"
        y2="104"
        stroke="#e11d48"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        markerEnd="url(#inhib-bar)"
      />

      {/* FGF23 --(+)-> CYP24A1 */}
      <line
        x1="362"
        y1="240"
        x2="412"
        y2="222"
        stroke="#059669"
        strokeWidth="2.2"
        markerEnd="url(#stim-arrow)"
      />
      <text x="387" y="242" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#047857">
        +
      </text>

      {/* CYP27B1 --(+)-> Calcitriol */}
      <line
        x1="552"
        y1="88"
        x2="582"
        y2="132"
        stroke="#059669"
        strokeWidth="2.2"
        markerEnd="url(#stim-arrow)"
      />
      <text x="572" y="102" fontSize="9.5" fontWeight="700" fill="#047857">
        Síntesis
      </text>

      {/* CYP24A1 --(-)-> Calcitriol */}
      <line
        x1="552"
        y1="214"
        x2="582"
        y2="170"
        stroke="#e11d48"
        strokeWidth="2"
        strokeDasharray="4 3"
        markerEnd="url(#inhib-bar)"
      />
      <text x="572" y="206" fontSize="9" fontWeight="700" fill="#be123c">
        Degrada
      </text>

      {/* Calcitriol Negative Feedback Loop to PTH & CYP27B1 */}
      <path
        d="M645 118 L645 14 L296 14 L296 24"
        fill="none"
        stroke="#e11d48"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        markerEnd="url(#inhib-bar)"
      />
      <text x="480" y="11" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#be123c">
        Retroalimentación negativa de 1,25(OH)₂D (frena PTH y CYP27B1)
      </text>

      {/* Calcitriol Positive Feedback to FGF23 & CYP24A1 */}
      <path
        d="M645 186 L645 288 L296 288 L296 276"
        fill="none"
        stroke="#059669"
        strokeWidth="1.8"
        markerEnd="url(#stim-arrow)"
      />
      <text x="470" y="283" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#047857">
        1,25(OH)₂D estimula FGF23 e induce CYP24A1 para autolimitarse
      </text>

      {/* Regulator Nodes */}
      {nodes.map((node) => {
        const isSelected = selectedRegulatorId === node.id;
        return (
          <g
            key={node.id}
            onClick={() => onSelectRegulator(node.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Seleccionar regulador ${node.title}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectRegulator(node.id);
              }
            }}
          >
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx="10"
              fill={isSelected ? '#e6f7f5' : '#ffffff'}
              stroke={isSelected ? '#00afa0' : '#d9e4ea'}
              strokeWidth={isSelected ? '2.2' : '1.3'}
            />
            <text
              x={node.x + 10}
              y={node.y + 20}
              fontSize="11"
              fontWeight="700"
              fill="#102a43"
            >
              {node.title}
            </text>
            <text x={node.x + 10} y={node.y + 35} fontSize="9" fill="#486581">
              {node.subtitle}
            </text>
            <text
              x={node.x + 10}
              y={node.y + 51}
              fontSize="9.5"
              fontWeight="700"
              fill={node.stateColor}
            >
              {node.stateText}
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(24, 298)">
        <line x1="0" y1="6" x2="22" y2="6" stroke="#059669" strokeWidth="2.2" />
        <text x="28" y="10" fontSize="9.5" fontWeight="600" fill="#065f46">
          Estimulación (+)
        </text>
        <line
          x1="126"
          y1="6"
          x2="148"
          y2="6"
          stroke="#e11d48"
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
        <text x="154" y="10" fontSize="9.5" fontWeight="600" fill="#9f1239">
          Inhibición (−)
        </text>
        <text x="256" y="10" fontSize="9.5" fill="#486581">
          Haz clic en cualquier nodo para inspeccionar su mecanismo
        </text>
      </g>
    </svg>
  );
}

export function StaticMetabolismOverviewSvg() {
  return (
    <svg
      viewBox="0 0 420 220"
      className="w-full h-auto"
      role="img"
      aria-label="Ilustración introductoria estática de la ruta general de la vitamina D"
    >
      <rect x="0" y="0" width="420" height="220" rx="12" fill="#f1f6f8" />
      <text x="210" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#102a43">
        ESQUEMA GENERAL DEL METABOLISMO DE LA VITAMINA D
      </text>

      {/* Step 1: Skin */}
      <rect x="20" y="44" width="174" height="64" rx="10" fill="#ffffff" stroke="#d9e4ea" />
      <text x="32" y="64" fontSize="10" fontWeight="700" fill="#8a5a00">
        1. Piel (UVB 290–315 nm)
      </text>
      <text x="32" y="81" fontSize="9.5" fill="#334e68">
        7-dehidrocolesterol → D₃
      </text>
      <text x="32" y="96" fontSize="8.5" fill="#486581">
        Transporte plasmático en DBP
      </text>

      {/* Arrow 1 -> 2 */}
      <path d="M196 76 L224 76" stroke="#00afa0" strokeWidth="2" />
      <polygon points="222,71 230,76 222,81" fill="#00afa0" />

      {/* Step 2: Liver */}
      <rect x="230" y="44" width="170" height="64" rx="10" fill="#ffffff" stroke="#d9e4ea" />
      <text x="242" y="64" fontSize="10" fontWeight="700" fill="#0e7490">
        2. Hígado (CYP2R1)
      </text>
      <text x="242" y="81" fontSize="9.5" fill="#334e68">
        25(OH)D · Calcidiol
      </text>
      <text x="242" y="96" fontSize="8.5" fill="#486581">
        Biomarcador clínico estándar
      </text>

      {/* Arrow 2 -> 3 */}
      <path d="M315 110 L315 130" stroke="#00afa0" strokeWidth="2" />
      <polygon points="310,128 315,136 320,128" fill="#00afa0" />

      {/* Step 3: Kidney */}
      <rect x="230" y="136" width="170" height="64" rx="10" fill="#ffffff" stroke="#d9e4ea" />
      <text x="242" y="156" fontSize="10" fontWeight="700" fill="#047857">
        3. Riñón (CYP27B1)
      </text>
      <text x="242" y="173" fontSize="9.5" fill="#334e68">
        1,25(OH)₂D · Calcitriol
      </text>
      <text x="242" y="188" fontSize="8.5" fill="#486581">
        Control por PTH y FGF23
      </text>

      {/* Arrow 3 -> 4 */}
      <path d="M228 168 L198 168" stroke="#00afa0" strokeWidth="2" />
      <polygon points="200,163 192,168 200,173" fill="#00afa0" />

      {/* Step 4: Target VDR */}
      <rect x="20" y="136" width="174" height="64" rx="10" fill="#ffffff" stroke="#d9e4ea" />
      <text x="32" y="156" fontSize="10" fontWeight="700" fill="#102a43">
        4. Célula diana (VDR–RXR)
      </text>
      <text x="32" y="173" fontSize="9.5" fill="#334e68">
        Homeostasis Ca²⁺/P e inmunidad
      </text>
      <text x="32" y="188" fontSize="8.5" fill="#486581">
        Catabolismo vía CYP24A1
      </text>
    </svg>
  );
}
