import { useId } from 'react'
import { GameIcon, SidebarIcon } from './studio'
import { PlatformIcon } from './platform'

export const opsIcons = [
    'overview',
    'games',
    'servers',
    'logs',
    'players',
    'reports',
    'tokens',
    'history',
    'traces',
    'insights',
    'audit',
] as const
export type OpsIconName = (typeof opsIcons)[number]

/** Decorative artwork. Keep the accessible name on the adjacent link or button. */
export function OpsIcon({ name, size = 26 }: { name: OpsIconName; size?: number }) {
    const id = useId()
    const face = 'url(#' + id + '-face)'
    const gold = 'url(#' + id + '-gold)'
    const edge = '#097c79'
    const ink = '#123947'
    const light = '#e0fffc'
    const art = () => {
        if (name === 'tokens') return <PlatformIcon name="coin" size={size} />
        if (name === 'games') return <GameIcon size={size} theme="Forest" />
        if (name === 'history') return <SidebarIcon size={size} name="History" tone="mint" />
        if (name === 'logs') return <SidebarIcon size={size} name="Context" tone="mint" />
        return (
            <svg viewBox="0 0 64 64" width={size} height={size} strokeLinejoin="round" strokeLinecap="round">
                <defs>
                    <linearGradient id={id + '-face'} x2=".32" y2="1">
                        <stop stopColor="#ebfffc" />
                        <stop offset=".37" stopColor="#87f6e8" />
                        <stop offset=".74" stopColor="#37d8c6" />
                        <stop offset="1" stopColor="#12aca6" />
                    </linearGradient>
                    <linearGradient id={id + '-gold'} x2=".26" y2="1">
                        <stop stopColor="#fffce1" />
                        <stop offset=".45" stopColor="#ffe979" />
                        <stop offset="1" stopColor="#ffae32" />
                    </linearGradient>
                </defs>
                {name === 'overview' &&
                    [
                        [5, 5, 21],
                        [35, 5, 13],
                        [5, 34, 13],
                        [35, 26, 21],
                    ].map(([x, y, h], i) => (
                        <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                            <rect y="6" width="24" height={h + 5} rx="6" fill={i === 1 ? '#bd6722' : edge} />
                            <rect width="24" height={h + 5} rx="6" fill={i === 1 ? gold : face} />
                            <path d="M4 8Q4 4 8 4H14" fill="none" stroke="white" strokeWidth="2.5" />
                        </g>
                    ))}
                {name === 'servers' &&
                    [4, 32].map((y) => (
                        <g key={y} transform={'translate(4 ' + y + ')'}>
                            <rect y="5" width="56" height="23" rx="7" fill={edge} />
                            <rect width="56" height="23" rx="7" fill={face} />
                            <rect x="4" y="6" width="48" height="14" rx="5" fill={ink} />
                            <circle cx="13" cy="13" r="4.3" fill={gold} />
                            <path d="M30 13H45" stroke="#6befe3" strokeWidth="4" />
                        </g>
                    ))}
                {name === 'players' &&
                    [true, false].map((back) => (
                        <g key={String(back)} transform={back ? 'translate(28 9) scale(.8)' : 'translate(2 5)'}>
                            <rect x="1" y="33" width="40" height="24" rx="12" fill={back ? '#b55b24' : edge} />
                            <rect x="1" y="29" width="40" height="23" rx="11" fill={back ? gold : face} />
                            <circle cx="21" cy="16" r="14" fill={back ? '#b55b24' : edge} />
                            <circle cx="21" cy="13" r="13" fill={back ? gold : face} />
                            <path d="M13 11Q14 6 20 5" fill="none" stroke="white" strokeWidth="3" />
                        </g>
                    ))}
                {name === 'reports' && (
                    <g>
                        <path d="M32 6L58 16Q59 51 32 63Q5 51 6 16Z" fill="#aa3b54" />
                        <path d="M32 1L58 11Q59 46 32 58Q5 46 6 11Z" fill="#ff8f94" />
                        <path d="M32 8L51 16Q50 40 32 50Q14 40 13 16Z" fill="#b92e56" />
                        <path d="M32 8L13 16Q14 40 32 50Z" fill="#d53d5a" />
                        <path d="M32 19V29M32 38V38.1" stroke="#fff9dc" strokeWidth="7" />
                        <path d="M10 19V14L29 6" fill="none" stroke="#ffedef" strokeWidth="3" />
                    </g>
                )}
                {name === 'traces' && (
                    <g>
                        <path d="M15 31H32V13H45M32 30V49H45" fill="none" stroke={edge} strokeWidth="8" />
                        <path d="M15 28H32V10H45M32 28V46H45" fill="none" stroke={light} strokeWidth="5" />
                        {[
                            [2, 18],
                            [40, 1],
                            [40, 37],
                        ].map(([x, y], i) => (
                            <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                                <rect y="5" width="22" height="21" rx="6" fill={i ? edge : '#be6a2b'} />
                                <rect width="22" height="21" rx="6" fill={i ? face : gold} />
                            </g>
                        ))}
                    </g>
                )}
                {name === 'insights' &&
                    [23, 37, 52].map((h, i) => (
                        <g key={i} transform={'translate(' + (5 + 19 * i) + ' ' + (55 - h) + ')'}>
                            <rect y="5" width="15" height={h} rx="4" fill={i === 2 ? '#be6a2b' : edge} />
                            <rect width="15" height={h} rx="4" fill={i === 2 ? gold : face} />
                            <path d="M4 6H11" stroke="white" strokeWidth="3" />
                        </g>
                    ))}
                {name === 'audit' && (
                    <g transform="rotate(7 32 32)">
                        <rect x="9" y="8" width="46" height="52" rx="8" fill={edge} />
                        <rect x="9" y="4" width="46" height="51" rx="8" fill={face} />
                        <rect x="15" y="10" width="34" height="39" rx="4" fill={ink} />
                        <rect x="21" y="2" width="22" height="12" rx="4" fill={gold} />
                        <path d="M22 30L29 37L42 23" stroke={light} strokeWidth="6" fill="none" />
                    </g>
                )}
            </svg>
        )
    }
    return (
        <i
            aria-hidden="true"
            style={{ width: size, height: size, display: 'inline-grid', placeItems: 'center', flexShrink: 0 }}
        >
            {art()}
        </i>
    )
}
