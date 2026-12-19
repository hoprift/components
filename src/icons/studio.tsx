import usage from './usage.svg'
import './studio.css'

export { GameIcon } from './GameIcon'
export { SidebarIcon } from './SidebarIcon'
export { PlayerAvatar } from '../studio/PlayerAvatar'

export function UsageIcon({size=40,className=''}:{size?:number,className?:string}) {
    return <img className={('game-icon '+className).trim()} src={usage} width={size} height={size} alt=""/>
}
