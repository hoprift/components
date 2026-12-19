import type { ComponentProps } from 'react'
import './select.css'

/** Native form control for filters, long lists and required fields. */
export function Select({ className, ...props }: ComponentProps<'select'>) {
    return <select {...props} className={className ? 'hoprift-select ' + className : 'hoprift-select'} />
}
