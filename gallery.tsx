import { OpsIcon, opsIcons } from '@hoprift/components/icons/ops'
import { PlatformIcon } from '@hoprift/components/icons/platform'
import { GameIcon, SidebarIcon, UsageIcon } from '@hoprift/components/icons/studio'
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@hoprift/components/theme.css'
import { Dropdown, DeleteDialog, PlayerAvatar } from '@hoprift/components/studio'
import { Select } from '@hoprift/components/select'
import { Badge, Avatar, TextSearch, GameTile } from '@hoprift/components/primitives'
import { Sparkline, LineChart, DonutChart, StackedBarChart } from '@hoprift/components/charts'
import './gallery.css'

const values = [12, 21, 17, 26, 22, 38, 35, 44, 37, 45, 50, 42, 51]
const points = values.map((value, i) => ({
    value,
    tick: String(i + 8) + ':00',
    label: String(i + 8) + ':00',
    id: i,
    base: Math.round(value * 0.7),
    total: value,
}))
const games = ['Apex Rush', 'Riptide', 'Castaway'].map((value) => ({ value, label: value }))

function Gallery() {
    const [replay, setReplay] = useState(0)
    const [theme, setTheme] = useState('Studio')
    const [game, setGame] = useState(games[0].value)
    const [search, setSearch] = useState('')
    const [dialog, setDialog] = useState(false)
    return (
        <main data-theme={theme}>
            <header>
                <h1>Hoprift Components</h1>
                <div>
                    {['Studio', 'Ops'].map((name) => (
                        <button key={name} aria-pressed={theme === name} onClick={() => setTheme(name)}>
                            {name}
                        </button>
                    ))}
                </div>
            </header>
            <article>
                <section style={{ gridColumn: '1 / -1' }}>
                    <h2>Studio &amp; Platform</h2>
                    <div className="row">
                        {(['Assets', 'Context', 'History', 'Settings'] as const).map((name) => (
                            <SidebarIcon key={name} name={name} size={44} />
                        ))}
                        <UsageIcon size={44} />
                        <GameIcon size={44} />
                        {(['console', 'rocket', 'crown', 'coin'] as const).map((name) => (
                            <PlatformIcon key={name} name={name} size={48} />
                        ))}
                    </div>
                    <h2>Ops navigation</h2>
                    <div className="row">
                        {opsIcons.map((name) => (
                            <div key={name} style={{ display: 'grid', justifyItems: 'center', gap: 6, fontSize: 12 }}>
                                <OpsIcon name={name} size={40} />
                                {name}
                            </div>
                        ))}
                    </div>
                </section>
                <section>
                    <h2>Controls</h2>
                    <div className="row">
                        <Dropdown label="Game menu" options={games} value={game} onChange={setGame} />
                        <Select aria-label="Game filter" value={game} onChange={(e) => setGame(e.target.value)}>
                            {games.map((g) => (
                                <option key={g.value}>{g.label}</option>
                            ))}
                        </Select>
                        <button onClick={() => setDialog(true)}>Delete dialog</button>
                    </div>
                    <div className="row">
                        <TextSearch value={search} set={setSearch} label="Search" placeholder="Search games" />
                    </div>
                </section>
                <section>
                    <h2>Identity &amp; status</h2>
                    <div className="row">
                        <GameTile colors={['#7055d3', '#372a8d']}>{game[0]}</GameTile>
                        <strong>{game}</strong>
                        <PlayerAvatar code={game} />
                        <Avatar name="Alex Morgan" />
                    </div>
                    <div className="row">
                        <Badge tone="green">Healthy</Badge>
                        <Badge tone="amber">Degraded</Badge>
                        <Badge tone="red">Offline</Badge>
                        <Badge tone="blue">Draft</Badge>
                    </div>
                </section>
                <div className="row" style={{ gridColumn: '1 / -1', justifyContent: 'space-between' }}>
                    <h2>Charts</h2>
                    <button onClick={() => setReplay((n) => n + 1)}>Replay animations</button>
                </div>
                <section key={'line' + replay}>
                    <h2>Player activity</h2>
                    <LineChart entries={points} label="Players" color="var(--brand)" />
                </section>
                <section>
                    <h2>Sessions</h2>
                    <StackedBarChart key={replay} bars={points} label="Sessions" />
                </section>
                <section>
                    <h2>Server health</h2>
                    <DonutChart
                        key={replay}
                        segments={[
                            { color: '#89f4c4', count: 15 },
                            { color: '#ffcf74', count: 1 },
                        ]}
                        label="15 healthy servers"
                    >
                        <strong>15 / 16</strong>
                    </DonutChart>
                </section>
                <section>
                    <h2>Trend</h2>
                    <div style={{ height: 90 }}>
                        <Sparkline key={replay} values={values} color="var(--brand)" />
                    </div>
                </section>
            </article>
            {dialog && (
                <DeleteDialog
                    kind="game"
                    name={game}
                    detail="Preview only. No data will change."
                    onCancel={() => setDialog(false)}
                    onConfirm={() => setDialog(false)}
                />
            )}
        </main>
    )
}
createRoot(document.getElementById('root')!).render(<Gallery />)
