import type { ReactNode } from 'react'
import './primitives.css'

export function Badge({
    children,
    tone = 'gray',
}: {
    children: ReactNode
    tone?: 'green' | 'amber' | 'red' | 'blue' | 'gray'
}) {
    return <span className={'hr-badge badge ' + tone}>{children}</span>
}

export function GameTile({ children, colors }: { children: ReactNode; colors: readonly [string, string] }) {
    return (
        <span className="hr-game-tile" style={{ background: `linear-gradient(145deg, ${colors[0]}, ${colors[1]})` }}>
            {children}
        </span>
    )
}

export function Avatar({ name }: { name: string }) {
    const [first = '', second] = name.trim().split(/\s+/)
    const initials = second ? first[0] + second[0] : first.slice(0, 2)
    return (
        <span className="hr-avatar" aria-hidden="true">
            {initials.toUpperCase()}
        </span>
    )
}

export function TextSearch({
    label,
    value,
    placeholder,
    set,
}: {
    label: string
    value: string
    placeholder: string
    set: (value: string) => void
}) {
    return (
        <div className="hr-text-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="7.5" />
                <path d="M16 16l5 5" strokeLinecap="round" />
            </svg>
            <input
                type="search"
                aria-label={label}
                placeholder={placeholder}
                value={value}
                onChange={(event) => set(event.target.value)}
            />
        </div>
    )
}
