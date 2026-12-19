import './platform.css'

export type PlatformIconName = 'console' | 'rocket' | 'crown' | 'coin'

/** Decorative artwork. Keep the accessible label on the surrounding control. */
export function PlatformIcon({ name, className = '', size }: {
    name: PlatformIconName
    className?: string
    size?: number | string
}) {
    return <span
        aria-hidden="true"
        className={('hoprift-platform-icon ' + className).trim()}
        data-art={name}
        style={size === undefined ? undefined : { width: size, height: size }}
    />
}
