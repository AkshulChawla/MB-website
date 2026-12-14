/**
 * The hero's signature visual: an abstract "trading system schematic"
 * rendered as a blueprint-style panel. Pure SVG/CSS — no images.
 *
 * MARKET → ANALYSIS / RISK → TRADING BLUEPRINT → SETUP / EXECUTION / REVIEW,
 * with a gold dashed feedback loop from REVIEW back to MARKET.
 */

type TradingBlueprintProps = {
  className?: string
}

const NEUTRAL_LINE = 'rgb(255 255 255 / 20%)'
const CYAN = 'var(--color-accent)'
const GOLD = 'var(--color-gold)'
const NODE_FILL = 'var(--color-surface-raised)'
const NODE_STROKE = 'rgb(255 255 255 / 15%)'
const LABEL_FILL = 'rgb(245 247 250 / 88%)'
const STEP_FILL = 'rgb(167 176 192 / 55%)'

type StageNodeProps = {
  cx: number
  cy: number
  w?: number
  h?: number
  label: string
  step: string
  gold?: boolean
}

function StageNode({ cx, cy, w = 104, h = 32, label, step, gold = false }: StageNodeProps) {
  const x = cx - w / 2
  const y = cy - h / 2
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={NODE_FILL}
        stroke={gold ? 'rgb(212 167 44 / 50%)' : NODE_STROKE}
        strokeWidth={1}
      />
      <text x={x} y={y - 7} fontSize={7} letterSpacing={1} fill={STEP_FILL} className="font-mono">
        {step}
      </text>
      <text
        x={cx}
        y={cy + 3.5}
        textAnchor="middle"
        fontSize={9.5}
        letterSpacing={1.6}
        fontWeight={600}
        fill={gold ? GOLD : LABEL_FILL}
      >
        {label}
      </text>
    </g>
  )
}

function Crosshair({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x - 4} ${y} H${x + 4} M${x} ${y - 4} V${y + 4}`}
      stroke="rgb(255 255 255 / 22%)"
      strokeWidth={1}
    />
  )
}

export default function TradingBlueprint({ className = '' }: TradingBlueprintProps) {
  return (
    <div
      role="img"
      aria-label="Schematic of the Market Blueprints trading process: market, analysis and risk feed a central trading blueprint, which drives setup, execution and review — with review looping back to the market."
      className={`relative overflow-hidden rounded-card border border-line bg-surface/70 shadow-glow backdrop-blur-sm ${className}`}
    >
      {/* Faint internal drafting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgb(255 255 255 / 2.5%) 1px, transparent 1px),
            linear-gradient(90deg, rgb(255 255 255 / 2.5%) 1px, transparent 1px)
          `,
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative p-5 sm:p-7">
        {/* Panel title block, drawn like a drawing header */}
        <div className="mb-5 flex items-center justify-between border-b border-line pb-3.5">
          <span className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            Trading System — Schematic
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70">
            MB-01
          </span>
        </div>

        <svg viewBox="0 0 460 368" fill="none" aria-hidden="true" className="block h-auto w-full">
          <defs>
            <filter id="mb-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>

          {/* Very subtle cyan glow behind the central element */}
          <ellipse cx={230} cy={208} rx={120} ry={55} fill={CYAN} opacity={0.07} filter="url(#mb-glow)" />

          {/* Connecting lines — revealed slightly after the panel fades in */}
          <g className="animate-fade-in" style={{ animationDelay: '500ms' }}>
            {/* Market down to the analysis/risk split */}
            <path d="M230 61 V84 M128 84 H332 M128 84 V106 M332 84 V106" stroke={NEUTRAL_LINE} strokeWidth={1} />
            {/* Analysis + risk converge into the central blueprint */}
            <path d="M128 138 V160 M332 138 V160 M128 160 H332" stroke={NEUTRAL_LINE} strokeWidth={1} />
            <path d="M230 160 V176" stroke="rgb(18 207 232 / 55%)" strokeWidth={1.2} />
            {/* Central blueprint out to setup / execution / review */}
            <path d="M230 240 V264 M120 264 H340 M120 264 V284 M230 264 V284 M340 264 V284" stroke={NEUTRAL_LINE} strokeWidth={1} />
            {/* Gold feedback loop: review back to market */}
            <path d="M390 300 H426 V44 H286" stroke="rgb(212 167 44 / 55%)" strokeWidth={1} strokeDasharray="4 4" />

            {/* Junction markers */}
            <circle cx={230} cy={84} r={2.5} fill={CYAN} />
            <circle cx={230} cy={160} r={2.5} fill={CYAN} />
            <circle cx={230} cy={264} r={2.5} fill={CYAN} />
            <circle cx={426} cy={300} r={2} fill={GOLD} />
            <circle cx={426} cy={44} r={2} fill={GOLD} />

            {/* Loop annotation */}
            <text
              x={434}
              y={140}
              fontSize={7}
              letterSpacing={2}
              fill="rgb(212 167 44 / 60%)"
              transform="rotate(90 434 140)"
              className="font-mono"
            >
              REVIEW LOOP
            </text>
          </g>

          {/* Drafting crosshairs */}
          <Crosshair x={40} y={80} />
          <Crosshair x={404} y={232} />
          <Crosshair x={48} y={340} />

          {/* Stage nodes */}
          <StageNode cx={230} cy={44} w={112} h={34} label="MARKET" step="01" />
          <StageNode cx={128} cy={122} w={108} label="ANALYSIS" step="02" />
          <StageNode cx={332} cy={122} w={108} label="RISK" step="03" />
          <StageNode cx={120} cy={300} w={100} label="SETUP" step="04" />
          <StageNode cx={230} cy={300} w={100} label="EXECUTION" step="05" />
          <StageNode cx={340} cy={300} w={100} label="REVIEW" step="06" gold />

          {/* Central blueprint node */}
          <g>
            <rect
              x={138}
              y={176}
              width={184}
              height={64}
              rx={8}
              fill="var(--color-surface)"
              stroke="rgb(18 207 232 / 60%)"
              strokeWidth={1.2}
            />
            {/* Cyan corner brackets for drafting emphasis */}
            <path
              d="M145 172 H134 V183 M315 172 H326 V183 M145 244 H134 V233 M315 244 H326 V233"
              stroke={CYAN}
              strokeWidth={1.2}
            />
            <text
              x={230}
              y={203}
              textAnchor="middle"
              fontSize={14}
              letterSpacing={3}
              fontWeight={600}
              fill="var(--color-foreground)"
              className="font-display"
            >
              TRADING
            </text>
            <text
              x={230}
              y={222}
              textAnchor="middle"
              fontSize={14}
              letterSpacing={3}
              fontWeight={600}
              fill="var(--color-foreground)"
              className="font-display"
            >
              BLUEPRINT
            </text>
          </g>

          {/* Bottom drawing annotations */}
          <text x={24} y={356} fontSize={7} letterSpacing={1.5} fill={STEP_FILL} className="font-mono">
            PROCESS FLOW · 01–06
          </text>
          <text
            x={390}
            y={356}
            textAnchor="end"
            fontSize={7}
            letterSpacing={1.5}
            fill="rgb(212 167 44 / 55%)"
            className="font-mono"
          >
            CONTINUOUS LOOP
          </text>
        </svg>
      </div>
    </div>
  )
}
