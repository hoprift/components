import { useId, useState, type CSSProperties, type ReactNode } from 'react'
import './charts.css'

/** Downsample an ordered series while retaining its endpoints. */
export function sampleSeries<T>(history: readonly T[], count: number): readonly T[] {
    if (!Number.isInteger(count) || count < 2) throw new RangeError('Expected at least two samples')
    if (history.length <= count) return history
    return Array.from({ length: count }, (_, i) => history[Math.round((i * (history.length - 1)) / (count - 1))])
}

function Line({
    values,
    min,
    max,
    color,
    spark,
}: {
    spark?: boolean
    values: readonly number[]
    min: number
    max: number
    color: string
}) {
    const id = useId()
    if (values.length < 2) return null
    const points = values.map((value, i) => [
        (i * 100) / (values.length - 1),
        100 - (100 * (value - min)) / (max - min || 1),
    ])
    const path = points.reduce((path, [x, y], i) => {
        if (!i) return 'M0 ' + y
        const [prevX, prevY] = points[i - 1]
        const mid = (prevX + x) / 2
        return path + ' C' + mid + ' ' + prevY + ' ' + mid + ' ' + y + ' ' + x + ' ' + y
    }, '')
    return (
        <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={spark ? 'hpf-plot-line hpf-spark' : 'hpf-plot-line'}
        >
            <defs>
                <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity=".39" />
                    <stop offset="62%" stopColor={color} stopOpacity=".12" />
                    <stop offset="100%" stopColor={color} stopOpacity=".015" />
                </linearGradient>
            </defs>
            <path d={path + ' V100 H0 Z'} fill={'url(#' + id + ')'} />
            <path className="hpf-stroke" d={path} fill="none" stroke={color} vectorEffect="non-scaling-stroke" />
        </svg>
    )
}

export function Sparkline({ values, color }: { values: readonly number[]; color: string }) {
    if (values.length < 2) return null
    return <Line spark values={values} min={Math.min(...values)} max={Math.max(...values)} color={color} />
}

export interface LineChartProps {
    entries: readonly { value: number; tick: string; label: string }[]
    label: string
    color: string
    minimumPeak?: number
    formatTick?: (value: number) => string
    formatValue?: (value: number) => string
}

/** Zero-based chart for evenly spaced, nonnegative observations. */
export function LineChart({
    entries,
    label,
    color,
    minimumPeak = 1,
    formatTick = String,
    formatValue = formatTick,
}: LineChartProps) {
    const [cursor, setCursor] = useState<number>()
    if (entries.length < 2) return null
    const values = entries.map((entry) => entry.value)
    const peak = Math.max(...values, minimumPeak) || 1
    const step = 10 ** (Math.floor(Math.log10(peak)) - 1)
    const max = Math.ceil(peak / (4 * step)) * 4 * step
    const index = cursor === undefined ? undefined : Math.round(cursor * (entries.length - 1))
    const labels = sampleSeries(entries, 7)
    return (
        <div
            className="hpf-chart"
            style={{ '--series': color } as CSSProperties}
            tabIndex={0}
            onFocus={() => setCursor(1)}
            onBlur={() => setCursor(undefined)}
            onKeyDown={(event) => {
                const last = entries.length - 1
                const current = index ?? last
                const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[event.key]
                if (event.key === 'Escape') setCursor(undefined)
                if (next === undefined) return
                event.preventDefault()
                setCursor(Math.max(0, Math.min(last, next)) / last)
            }}
            role="img"
            aria-label={label}
            onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect()
                setCursor(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)))
            }}
            onPointerLeave={() => setCursor(undefined)}
        >
            {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="hpf-gridline" style={{ bottom: i * 25 + '%' }}>
                    <span>{formatTick((max * i) / 4)}</span>
                </div>
            ))}
            <Line values={values} min={0} max={max} color={color} />
            {index === undefined && (
                <span
                    aria-hidden="true"
                    className="hpf-latest"
                    style={{ bottom: (values.at(-1)! / max) * 100 + '%' }}
                />
            )}
            <div className="hpf-time-axis">
                {labels.map((entry, i) => (
                    <span key={i}>{entry.tick}</span>
                ))}
            </div>
            {index !== undefined && (
                <div className="hpf-cursor-line" style={{ left: (index / (entries.length - 1)) * 100 + '%' }}>
                    <span style={{ top: (1 - values[index] / max) * 100 + '%' }} />
                    <div style={index > entries.length / 2 ? { right: 8 } : { left: 8 }}>
                        {entries[index].label}
                        <b>{formatValue(values[index])}</b>
                    </div>
                </div>
            )}
        </div>
    )
}

export interface DonutChartProps {
    segments: readonly { count: number; color: string }[]
    children?: ReactNode
    label: string
}

export function DonutChart({ segments, children, label }: DonutChartProps) {
    const total = segments.reduce((sum, segment) => sum + segment.count, 0)
    if (!total) return null
    let end = 0
    const stops = segments.map(({ count, color }) => {
        const start = end
        end += (count / total) * 100
        return color + ' ' + start + '% ' + end + '%'
    })
    return (
        <div
            className="hpf-ring"
            role="img"
            aria-label={label}
            style={{ '--segments': 'conic-gradient(' + stops.join(', ') + ')' } as CSSProperties}
        >
            <div>{children}</div>
        </div>
    )
}

export interface StackedBarChartProps {
    label: string
    bars: readonly { id: string | number; label: string; total: number; base: number; tick: string }[]
    formatValue?: (value: number) => string
}

export function StackedBarChart({ label, bars, formatValue = String }: StackedBarChartProps) {
    const max = Math.max(1, ...bars.map((bar) => bar.total))
    return (
        <div className="hpf-stacked-bars" role="group" aria-label={label}>
            {bars.map(({ id, label, total, base, tick }, index) => (
                <div
                    key={id}
                    style={{ '--delay': Math.min(index * 38, 400) + 'ms' } as CSSProperties}
                    aria-label={label}
                    title={label}
                    role="img"
                >
                    <small>{formatValue(total)}</small>
                    <span style={{ height: (total / max) * 100 + '%' }}>
                        <i style={{ height: (base / (total || 1)) * 100 + '%' }} />
                    </span>
                    <small>{tick}</small>
                </div>
            ))}
        </div>
    )
}
