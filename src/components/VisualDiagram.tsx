import type { DiagramKind } from '../types/study';

interface VisualDiagramProps {
  kind: DiagramKind;
  caption?: string;
}

export function VisualDiagram({ kind, caption }: VisualDiagramProps) {
  return (
    <figure className="diagram-frame">
      {kind === 'arg-map-mixed' || kind === 'arg-map-independent' || kind === 'arg-map-linked' ? (
        <svg viewBox="0 0 760 220" className="diagram-svg" role="img" aria-label="Argument Mapping Structures">
          {/* Panel 1: Independent */}
          <rect x="10" y="12" width="232" height="196" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="126" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#182026">
            Independent Premises
          </text>
          <rect x="26" y="52" width="56" height="34" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="54" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">P1</text>
          <rect x="98" y="52" width="56" height="34" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="126" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">P2</text>
          <rect x="170" y="52" width="56" height="34" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="198" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">P3</text>
          <path d="M54 88 L98 142 M126 88 L126 142 M198 88 L154 142" stroke="#182026" strokeWidth="2" fill="none" />
          <rect x="64" y="144" width="124" height="36" rx="6" fill="#182026" />
          <text x="126" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FDFCF8">Conclusion (C)</text>
          <text x="126" y="196" textAnchor="middle" fontSize="10.5" fill="#434E58">3 separate lines of support</text>

          {/* Panel 2: Interdependent / Linked */}
          <rect x="264" y="12" width="232" height="196" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="380" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#182026">
            Interdependent (Linked)
          </text>
          <rect x="282" y="52" width="196" height="38" rx="6" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <text x="380" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#115E59">P1 + P2 + P3</text>
          <line x1="380" y1="90" x2="380" y2="142" stroke="#182026" strokeWidth="2.5" />
          <polygon points="380,144 374,135 386,135" fill="#182026" />
          <rect x="318" y="144" width="124" height="36" rx="6" fill="#182026" />
          <text x="380" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FDFCF8">Conclusion (C)</text>
          <text x="380" y="196" textAnchor="middle" fontSize="10.5" fill="#434E58">Single arrow: all required</text>

          {/* Panel 3: Mixed (Sara's Laptop) */}
          <rect x="518" y="12" width="232" height="196" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="634" y="34" textAnchor="middle" fontSize="13" fontWeight="700" fill="#182026">
            Mixed Map (Sara’s Laptop)
          </text>
          <rect x="530" y="52" width="126" height="36" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="593" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">P1 &amp; P2 &amp; P3</text>
          <rect x="668" y="52" width="68" height="36" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="702" y="74" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">P4</text>
          <path d="M593 88 L618 142 M702 88 L654 142" stroke="#182026" strokeWidth="2" fill="none" />
          <rect x="572" y="144" width="124" height="36" rx="6" fill="#182026" />
          <text x="634" y="166" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FDFCF8">Conclusion (C)</text>
          <text x="634" y="196" textAnchor="middle" fontSize="10.5" fill="#434E58">Linked cluster + independent P4</text>
        </svg>
      ) : null}

      {kind === 'dartboard-validity' ? (
        <svg viewBox="0 0 760 205" className="diagram-svg" role="img" aria-label="Reliability vs Validity Dartboards">
          {[
            {
              x: 95,
              title: 'High Reliability',
              sub: 'Low Validity (72, 72, 72 kg)',
              pts: [
                [66, 56],
                [73, 62],
                [64, 65],
                [71, 53],
              ],
              color: '#D97706',
            },
            {
              x: 285,
              title: 'Low Reliability',
              sub: 'Low Validity (68, 73, 69 kg)',
              pts: [
                [255, 55],
                [318, 66],
                [268, 122],
                [312, 114],
              ],
              color: '#B91C1C',
            },
            {
              x: 475,
              title: 'Low Reliability',
              sub: 'High Validity (rare avg center)',
              pts: [
                [455, 68],
                [495, 68],
                [455, 108],
                [495, 108],
              ],
              color: '#1D4ED8',
            },
            {
              x: 665,
              title: 'High Reliability',
              sub: 'High Validity (70, 70, 70 kg)',
              pts: [
                [662, 85],
                [669, 89],
                [664, 92],
                [667, 84],
              ],
              color: '#0F766E',
            },
          ].map((b, idx) => (
            <g key={idx}>
              <circle cx={b.x} cy={88} r={54} fill="#FAF8F2" stroke="#C9C1B0" strokeWidth="1.5" />
              <circle cx={b.x} cy={88} r={34} fill="none" stroke="#D5CFC2" strokeWidth="1.2" />
              <circle cx={b.x} cy={88} r={14} fill="#FEE2E2" stroke="#C2410C" strokeWidth="1.3" />
              {b.pts.map(([px, py], i) => (
                <circle key={i} cx={px} cy={py} r={4.8} fill={b.color} stroke="#FFFFFF" strokeWidth="1.2" />
              ))}
              <text x={b.x} y={164} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
                {b.title}
              </text>
              <text x={b.x} y={182} textAnchor="middle" fontSize="11" fill="#434E58">
                {b.sub}
              </text>
            </g>
          ))}
        </svg>
      ) : null}

      {kind === 'skewness-curves' ? (
        <svg viewBox="0 0 760 205" className="diagram-svg" role="img" aria-label="Normal vs Skewed Distributions">
          {/* Left / Negative Skew */}
          <g>
            <line x1="24" y1="150" x2="236" y2="150" stroke="#182026" strokeWidth="1.6" />
            <path d="M 30 148 Q 115 144 162 70 Q 186 35 204 95 L 228 148" fill="rgba(29,78,216,0.12)" stroke="#1D4ED8" strokeWidth="2.4" />
            <line x1="138" y1="112" x2="138" y2="150" stroke="#C2410C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="164" y1="74" x2="164" y2="150" stroke="#0F766E" strokeWidth="2" />
            <line x1="184" y1="52" x2="184" y2="150" stroke="#182026" strokeWidth="2" />
            <text x="130" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">Negative (Left) Skew</text>
            <text x="130" y="188" textAnchor="middle" fontSize="11" fill="#434E58">Mean &lt; Median &lt; Mode</text>
          </g>
          {/* Normal / Symmetric */}
          <g>
            <line x1="274" y1="150" x2="486" y2="150" stroke="#182026" strokeWidth="1.6" />
            <path d="M 282 148 C 325 146, 348 44, 380 44 C 412 44, 435 146, 478 148" fill="rgba(15,118,110,0.12)" stroke="#0F766E" strokeWidth="2.4" />
            <line x1="380" y1="44" x2="380" y2="150" stroke="#0F766E" strokeWidth="2.2" />
            <text x="380" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">Symmetric (Normal)</text>
            <text x="380" y="188" textAnchor="middle" fontSize="11" fill="#434E58">Mean = Median = Mode</text>
          </g>
          {/* Right / Positive Skew */}
          <g>
            <line x1="524" y1="150" x2="736" y2="150" stroke="#182026" strokeWidth="1.6" />
            <path d="M 532 148 L 556 92 Q 574 35 598 70 Q 645 144 730 148" fill="rgba(217,119,6,0.16)" stroke="#D97706" strokeWidth="2.4" />
            <line x1="576" y1="52" x2="576" y2="150" stroke="#182026" strokeWidth="2" />
            <line x1="598" y1="74" x2="598" y2="150" stroke="#0F766E" strokeWidth="2" />
            <line x1="628" y1="114" x2="628" y2="150" stroke="#C2410C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="630" y="170" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">Positive (Right) Skew</text>
            <text x="630" y="188" textAnchor="middle" fontSize="11" fill="#434E58">Mode &lt; Median &lt; Mean (Income)</text>
          </g>
        </svg>
      ) : null}

      {kind === 'error-bars-overlap' ? (
        <svg viewBox="0 0 760 210" className="diagram-svg" role="img" aria-label="Error Bars Spread and Overlap">
          {/* Left Chart: Heavy Overlap */}
          <rect x="20" y="14" width="340" height="180" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="190" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
            Large, Overlapping Error Bars (Noisy)
          </text>
          <line x1="60" y1="162" x2="320" y2="162" stroke="#182026" strokeWidth="1.5" />
          <rect x="102" y="84" width="58" height="78" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <line x1="131" y1="52" x2="131" y2="116" stroke="#182026" strokeWidth="2.2" />
          <line x1="119" y1="52" x2="143" y2="52" stroke="#182026" strokeWidth="2.2" />
          <line x1="119" y1="116" x2="143" y2="116" stroke="#182026" strokeWidth="2.2" />

          <rect x="218" y="94" width="58" height="68" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <line x1="247" y1="62" x2="247" y2="126" stroke="#182026" strokeWidth="2.2" />
          <line x1="235" y1="62" x2="259" y2="62" stroke="#182026" strokeWidth="2.2" />
          <line x1="235" y1="126" x2="259" y2="126" stroke="#182026" strokeWidth="2.2" />
          <text x="190" y="182" textAnchor="middle" fontSize="11" fill="#9A3412">
            Heavy overlap → difference likely NOT significant
          </text>

          {/* Right Chart: Tight Non-Overlapping */}
          <rect x="400" y="14" width="340" height="180" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="570" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
            Small, Separated Error Bars (Consistent)
          </text>
          <line x1="440" y1="162" x2="700" y2="162" stroke="#182026" strokeWidth="1.5" />
          <rect x="482" y="68" width="58" height="94" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <line x1="511" y1="59" x2="511" y2="77" stroke="#182026" strokeWidth="2.2" />
          <line x1="499" y1="59" x2="523" y2="59" stroke="#182026" strokeWidth="2.2" />
          <line x1="499" y1="77" x2="523" y2="77" stroke="#182026" strokeWidth="2.2" />

          <rect x="598" y="106" width="58" height="56" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <line x1="627" y1="98" x2="627" y2="114" stroke="#182026" strokeWidth="2.2" />
          <line x1="615" y1="98" x2="639" y2="98" stroke="#182026" strokeWidth="2.2" />
          <line x1="615" y1="114" x2="639" y2="114" stroke="#182026" strokeWidth="2.2" />
          <text x="570" y="182" textAnchor="middle" fontSize="11" fill="#115E59">
            Tight spread, zero overlap → convincing difference
          </text>
        </svg>
      ) : null}

      {kind === 'histogram-vs-bar' ? (
        <svg viewBox="0 0 760 200" className="diagram-svg" role="img" aria-label="Bar Chart versus Histogram">
          {/* Bar Chart */}
          <rect x="20" y="12" width="340" height="176" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="190" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
            Bar Chart (Categorical · Separated Bars)
          </text>
          <line x1="58" y1="152" x2="324" y2="152" stroke="#182026" strokeWidth="1.5" />
          <rect x="78" y="76" width="42" height="76" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="142" y="98" width="42" height="54" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="206" y="60" width="42" height="92" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="270" y="110" width="42" height="42" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="99" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">Bio</text>
          <text x="163" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">Eng</text>
          <text x="227" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">Psych</text>
          <text x="291" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">Econ</text>

          {/* Histogram */}
          <rect x="400" y="12" width="340" height="176" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="570" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
            Histogram (Continuous Intervals · Touching Bars)
          </text>
          <line x1="444" y1="152" x2="704" y2="152" stroke="#182026" strokeWidth="1.5" />
          <rect x="466" y="118" width="54" height="34" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <rect x="520" y="58" width="54" height="94" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <rect x="574" y="75" width="54" height="77" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <rect x="628" y="100" width="54" height="52" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <text x="493" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">1–3</text>
          <text x="547" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">4–6</text>
          <text x="601" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">7–9</text>
          <text x="655" y="170" textAnchor="middle" fontSize="10.5" fill="#434E58">10–12</text>
        </svg>
      ) : null}

      {kind === 'seed-histogram-options' ? (
        <svg viewBox="0 0 760 226" className="diagram-svg" role="img" aria-label="Four Seed Germination Graph Options">
          {/* Option A: Correct */}
          <rect x="10" y="10" width="176" height="204" rx="8" fill="#FAF8F2" stroke="#0F766E" strokeWidth="1.8" />
          <text x="98" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#115E59">Option A (Touching)</text>
          <line x1="34" y1="52" x2="34" y2="164" stroke="#182026" strokeWidth="1.4" />
          <line x1="34" y1="164" x2="170" y2="164" stroke="#182026" strokeWidth="1.4" />
          <rect x="42" y="128" width="30" height="36" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.3" />
          <rect x="72" y="65" width="30" height="99" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.3" />
          <rect x="102" y="83" width="30" height="81" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.3" />
          <rect x="132" y="110" width="30" height="54" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.3" />
          <text x="57" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">1-3</text>
          <text x="87" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">4-6</text>
          <text x="117" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">7-9</text>
          <text x="147" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">10-12</text>
          <text x="98" y="198" textAnchor="middle" fontSize="9.5" fill="#434E58">x: Days · y: Seeds (4,11,9,6)</text>

          {/* Option B: Gaps */}
          <rect x="198" y="10" width="176" height="204" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="286" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#182026">Option B (Gaps)</text>
          <line x1="222" y1="52" x2="222" y2="164" stroke="#182026" strokeWidth="1.4" />
          <line x1="222" y1="164" x2="360" y2="164" stroke="#182026" strokeWidth="1.4" />
          <rect x="228" y="128" width="22" height="36" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
          <rect x="260" y="65" width="22" height="99" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
          <rect x="292" y="83" width="22" height="81" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
          <rect x="324" y="110" width="22" height="54" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.3" />
          <text x="239" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">1-3</text>
          <text x="271" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">4-6</text>
          <text x="303" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">7-9</text>
          <text x="335" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">10-12</text>
          <text x="286" y="198" textAnchor="middle" fontSize="9.5" fill="#434E58">Separated like bar chart</text>

          {/* Option C: Out of Order */}
          <rect x="386" y="10" width="176" height="204" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="474" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#182026">Option C (Unordered)</text>
          <line x1="410" y1="52" x2="410" y2="164" stroke="#182026" strokeWidth="1.4" />
          <line x1="410" y1="164" x2="546" y2="164" stroke="#182026" strokeWidth="1.4" />
          <rect x="418" y="128" width="30" height="36" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
          <rect x="448" y="110" width="30" height="54" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
          <rect x="478" y="83" width="30" height="81" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
          <rect x="508" y="65" width="30" height="99" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.3" />
          <text x="433" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">1-3</text>
          <text x="463" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">10-12</text>
          <text x="493" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">7-9</text>
          <text x="523" y="178" textAnchor="middle" fontSize="9.5" fill="#182026">4-6</text>
          <text x="474" y="198" textAnchor="middle" fontSize="9.5" fill="#434E58">Scrambled x-axis order</text>

          {/* Option D: Swapped Axes */}
          <rect x="574" y="10" width="176" height="204" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="662" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#182026">Option D (Flipped Axes)</text>
          <line x1="612" y1="52" x2="612" y2="164" stroke="#182026" strokeWidth="1.4" />
          <line x1="612" y1="164" x2="736" y2="164" stroke="#182026" strokeWidth="1.4" />
          <rect x="612" y="60" width="52" height="24" fill="#FFEDD5" stroke="#C2410C" strokeWidth="1.3" />
          <rect x="612" y="84" width="78" height="24" fill="#FFEDD5" stroke="#C2410C" strokeWidth="1.3" />
          <rect x="612" y="108" width="102" height="24" fill="#FFEDD5" stroke="#C2410C" strokeWidth="1.3" />
          <rect x="612" y="132" width="36" height="24" fill="#FFEDD5" stroke="#C2410C" strokeWidth="1.3" />
          <text x="662" y="198" textAnchor="middle" fontSize="9.5" fill="#434E58">y: Days · x: Frequency</text>
        </svg>
      ) : null}

      {kind === 'misleading-truncated-axis' ? (
        <svg viewBox="0 0 760 195" className="diagram-svg" role="img" aria-label="Truncated vs Zero Baseline Y-Axis">
          {/* Truncated */}
          <rect x="20" y="12" width="340" height="172" rx="8" fill="#FFF7ED" stroke="#FDBA74" />
          <text x="190" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#9A3412">
            Misleading: Y-Axis Starts at 50%
          </text>
          <line x1="74" y1="50" x2="74" y2="152" stroke="#182026" strokeWidth="1.5" />
          <line x1="74" y1="152" x2="314" y2="152" stroke="#182026" strokeWidth="1.5" />
          <text x="66" y="154" textAnchor="end" fontSize="10" fill="#434E58">50%</text>
          <text x="66" y="64" textAnchor="end" fontSize="10" fill="#434E58">65%</text>
          <rect x="112" y="70" width="58" height="82" fill="#FDBA74" stroke="#C2410C" strokeWidth="1.5" />
          <rect x="218" y="125" width="58" height="27" fill="#FED7AA" stroke="#C2410C" strokeWidth="1.5" />
          <text x="141" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Group A (62%)</text>
          <text x="247" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Group B (54%)</text>

          {/* Honest */}
          <rect x="400" y="12" width="340" height="172" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
          <text x="570" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#115E59">
            Accurate: Y-Axis Starts at 0%
          </text>
          <line x1="454" y1="50" x2="454" y2="152" stroke="#182026" strokeWidth="1.5" />
          <line x1="454" y1="152" x2="694" y2="152" stroke="#182026" strokeWidth="1.5" />
          <text x="446" y="154" textAnchor="end" fontSize="10" fill="#434E58">0%</text>
          <text x="446" y="56" textAnchor="end" fontSize="10" fill="#434E58">100%</text>
          <rect x="492" y="89" width="58" height="63" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <rect x="598" y="97" width="58" height="55" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <text x="521" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Group A (62%)</text>
          <text x="627" y="168" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Group B (54%)</text>
        </svg>
      ) : null}

      {kind === 'population-pyramids' ? (
        <svg viewBox="0 0 760 212" className="diagram-svg" role="img" aria-label="Three Population Pyramid Shapes">
          {/* 1: Expansive */}
          <g>
            <rect x="14" y="10" width="230" height="192" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
            <text x="129" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
              1. Expansive (Cameroon)
            </text>
            {[16, 30, 48, 68, 92, 118].map((w, i) => (
              <g key={i}>
                <rect x={129 - w / 2} y={48 + i * 18} width={w / 2 - 1} height={14} fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
                <rect x={130} y={48 + i * 18} width={w / 2 - 1} height={14} fill="#FCD34D" stroke="#D97706" strokeWidth="1" />
              </g>
            ))}
            <text x="129" y="174" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Wide base · Sharp triangle</text>
            <text x="129" y="190" textAnchor="middle" fontSize="10.5" fill="#434E58">High fertility + High mortality</text>
          </g>

          {/* 2: Constrictive */}
          <g>
            <rect x="265" y="10" width="230" height="192" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
            <text x="380" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
              2. Constrictive (Japan)
            </text>
            {[42, 74, 98, 92, 68, 52].map((w, i) => (
              <g key={i}>
                <rect x={380 - w / 2} y={48 + i * 18} width={w / 2 - 1} height={14} fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
                <rect x={381} y={48 + i * 18} width={w / 2 - 1} height={14} fill="#FCD34D" stroke="#D97706" strokeWidth="1" />
              </g>
            ))}
            <text x="380" y="174" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Narrow base · Wider middle</text>
            <text x="380" y="190" textAnchor="middle" fontSize="10.5" fill="#434E58">Dropping fertility + Low mortality</text>
          </g>

          {/* 3: Stationary */}
          <g>
            <rect x="516" y="10" width="230" height="192" rx="8" fill="#FAF8F2" stroke="#C9C1B0" />
            <text x="631" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#182026">
              3. Stationary (Pillar)
            </text>
            {[44, 72, 78, 80, 80, 82].map((w, i) => (
              <g key={i}>
                <rect x={631 - w / 2} y={48 + i * 18} width={w / 2 - 1} height={14} fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1" />
                <rect x={632} y={48 + i * 18} width={w / 2 - 1} height={14} fill="#FCD34D" stroke="#D97706" strokeWidth="1" />
              </g>
            ))}
            <text x="631" y="174" textAnchor="middle" fontSize="11" fontWeight="600" fill="#182026">Square / Pillar profile</text>
            <text x="631" y="190" textAnchor="middle" fontSize="10.5" fill="#434E58">Low stable fertility &amp; mortality</text>
          </g>
        </svg>
      ) : null}

      {caption ? <figcaption className="diagram-caption">{caption}</figcaption> : null}
    </figure>
  );
}
