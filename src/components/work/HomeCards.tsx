import type { ReactNode } from 'react'
import type { Project } from '../../work/projects'
import Bend, { bendStyle } from './Bend'
import MediaBox from './MediaBox'

// What follows the cover in a home row: cards made only for it, with case-study screenshots between them.
// A card is one piece of each product, drawn as an SVG so it scales with the row, with every
// colour from the .hc variables in styles.css so it follows the light and dark theme. The data is made up.

type Tone = 't' | 'm' | 'a' | 'w' | 'ok' | 'warn' | 'bad' | 'blue' | 'violet' | 'on' // classes in styles.css

const T = (x: number, y: number, text: string | number, s = 12, c: Tone = 't', w = 500, anchor?: 'middle' | 'end') => (
  <text key={`t${x}-${y}-${text}`} x={x} y={y} fontSize={s} fontWeight={w} className={c} textAnchor={anchor}>{text}</text>
)
const Box = (x: number, y: number, w: number, h: number, r = 10, c = 'soft') => <rect key={`b${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={r} className={c} />
const Dot = (x: number, y: number, r: number, c: string) => <circle key={`d${x}-${y}-${r}`} cx={x} cy={y} r={r} className={c} />
const Line = (x1: number, y1: number, x2: number, y2: number, c = 'rule') => <line key={`l${x1}-${y1}-${x2}`} x1={x1} y1={y1} x2={x2} y2={y2} className={c} />
const Pill = (x: number, y: number, w: number, text: string, c: Tone) => (
  <g key={`p${x}-${y}`}>
    <rect x={x} y={y} width={w} height={20} rx={10} className={`${c} tint`} />
    {T(x + w / 2, y + 14, text, 10.5, c, 600, 'middle')}
  </g>
)
const Btn = (x: number, y: number, w: number, text: string, c = 'a') => (
  <g key={`k${x}-${y}`}>
    <rect x={x} y={y} width={w} height={28} rx={8} className={c} />
    {T(x + w / 2, y + 18.5, text, 11.5, 'on', 600, 'middle')}
  </g>
)
const Avatar = (x: number, y: number, r: number, text: string, c: Tone) => (
  <g key={`v${x}-${y}`}>
    <circle cx={x} cy={y} r={r} className={`${c} tint`} />
    {T(x, y + r * 0.32, text, r * 0.85, c, 700, 'middle')}
  </g>
)
// a smooth line through evenly spaced heights, and the area under it
const curve = (ys: number[], x0: number, dx: number) =>
  ys.map((y, i) => (i ? `C${x0 + dx * (i - 0.5)} ${ys[i - 1]} ${x0 + dx * (i - 0.5)} ${y} ${x0 + dx * i} ${y}` : `M${x0} ${y}`)).join('')
const Curve = (ys: number[], x0: number, dx: number, c: string, base?: number) => (
  <g key={`c${c}${ys[0]}`}>
    {base && <path d={`${curve(ys, x0, dx)}V${base}H${x0}Z`} className={`${c} tint`} />}
    <path d={curve(ys, x0, dx)} className={`${c} stroke`} />
  </g>
)
const Check = (x: number, y: number, c: string) => (
  <g key={`ch${x}-${y}`}>
    <circle cx={x} cy={y} r={9} className={c} />
    <path d={`M${x - 3.8} ${y + 0.3}l2.7 2.7l5-5.4`} className="on stroke" style={{ strokeWidth: 1.8 }} />
  </g>
)
const Panel = (title: string, right?: ReactNode) => (
  <g key="panel">
    {Box(20, 20, 440, 260, 16, 'panel')}
    {T(40, 50, title, 14, 't', 600)}
    {right}
  </g>
)
const Kpis = (items: [string, string][], y: number) => items.map(([n, l], i) => (
  <g key={l}>
    {i > 0 && Line(40 + i * 104 - 14, y - 16, 40 + i * 104 - 14, y + 18)}
    {T(40 + i * 104, y, n, 19, 't', 650)}
    {T(40 + i * 104, y + 17, l, 10.5, 'm')}
  </g>
))

const HEAT = '01302103210120330213102231203321023130213203102312033210231032130321203122310231203321032130231203310212'
const WAVE = [6, 10, 9, 12, 10, 14, 40, 62, 74, 58, 70, 52, 60, 46, 54, 40, 46, 34, 40, 30, 32, 24, 27, 20, 22, 16, 18, 13, 14, 10, 11, 8, 8, 6, 5, 4]
const HEART = ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000']

// in order; a string is the name of a screenshot from the project's case study
const CARDS: Record<string, (string | [string, ReactNode])[]> = {
  labs: [
    ['A toast stack beside the sliders that shape it', <>
      {Box(20, 20, 262, 260, 16, 'panel')}
      {Box(294, 20, 166, 260, 16, 'panel')}
      {([['Invite sent', 'Jonas will get an email.', 'ok'], ['Upload failed', 'meadow.png is over 10 MB.', 'bad'], ['Storage almost full', '92% of 5 GB used.', 'warn'], ['New comment', 'Mira replied to your post.', 'blue']] as const).map(([a, b, c], i) => (
        <g key={a}>{Box(38, 38 + i * 58, 226, 50, 10, 'card')}{Dot(58, 63 + i * 58, 6, c)}{T(76, 60 + i * 58, a, 12, 't', 600)}{T(76, 75 + i * 58, b, 10.5, 'm')}</g>
      ))}
      {([['Toasts', '4', 0.6], ['Peek', '10px', 0.5], ['Gap', '8px', 0.38], ['Width', '300px', 0.68], ['Corner', '10px', 0.3]] as const).map(([a, b, v], i) => (
        <g key={a}>{T(312, 52 + i * 48, a, 11, 'm')}{T(442, 52 + i * 48, b, 11, 't', 600, 'end')}{Line(312, 66 + i * 48, 442, 66 + i * 48)}<line x1={312} y1={66 + i * 48} x2={312 + 130 * v} y2={66 + i * 48} className="t stroke" />{Dot(312 + 130 * v, 66 + i * 48, 5, 't')}</g>
      ))}
    </>],
    'gradient',
    ['An activity heatmap', <>
      {Panel('Activity', T(440, 50, '1,284 this year', 11.5, 'm', 500, 'end'))}
      {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => T(40 + i * 68, 80, m, 10.5, 'm'))}
      {[...HEAT].map((n, i) => <rect key={i} x={40 + Math.floor(i / 7) * 27} y={92 + (i % 7) * 23} width={22} height={18} rx={5} className={n === '0' ? 'soft' : 'ok'} opacity={n === '0' ? 1 : Number(n) * 0.32} />)}
      {T(40, 270, 'Less', 10, 'm')}{T(440, 270, 'More', 10, 'm', 500, 'end')}
    </>],
    'block',
    ['A sound with its waveform', <>
      {Panel('join', T(440, 50, '0.65s', 11.5, 'm', 500, 'end'))}
      {T(40, 67, 'Warm two-note rising chime', 11.5, 'm')}
      {WAVE.map((h, i) => <rect key={i} x={40 + i * 11.2} y={138 - h / 2} width={5} height={h} rx={2.5} className={i < 15 ? 'a' : 'track'} />)}
      <circle cx={58} cy={220} r={18} className="t" /><path d="M53 212l13 8l-13 8z" className="surface" />
      {['tick', 'pop', 'swipe', 'whoosh', 'coins'].map((n, i) => <g key={n}>{Box(92 + i * 70, 206, 62, 28, 14)}{T(123 + i * 70, 224, n, 11, 'm', 500, 'middle')}</g>)}
      {T(40, 264, 'play("join", { volume: 0.6 })', 11, 'm')}
    </>],
    'type',
    ['Colour scales with contrast checks', <>
      {Panel('Colour palette', T(440, 50, 'OKLCH', 11.5, 'm', 500, 'end'))}
      {([['blue', 259], ['violet', 295], ['green', 155], ['orange', 60]] as const).map(([n, h], r) => (
        <g key={n}>
          {T(40, 95 + r * 42, n, 11.5, 'm')}
          {[0.96, 0.9, 0.82, 0.73, 0.64, 0.56, 0.47, 0.38, 0.28].map((l, i) => <rect key={l} x={92 + i * 39} y={74 + r * 42} width={36} height={34} rx={7} fill={`oklch(${l} ${0.19 * Math.sin(Math.PI * l)} ${h})`} />)}
        </g>
      ))}
      {Dot(48, 258, 7, 'blue')}{T(64, 262, 'blue-500', 12, 't', 600)}{T(130, 262, 'oklch(0.64 0.17 259)', 11, 'm')}{Pill(396, 248, 44, 'AA', 'ok')}
    </>],
    'dither',
  ],
  'hexa-shifts': [
    ['Shift trends for the week', <>
      {Panel('Shift trends', <>{Dot(318, 46, 4, 'a')}{T(328, 50, 'Shifts', 11, 'm')}{Dot(374, 46, 4, 'ok')}{T(384, 50, 'Attendance', 11, 'm')}</>)}
      {Kpis([['300', 'Employees'], ['101', 'Active shifts'], ['241', 'Completed'], ['204', 'Approvals']], 86)}
      {[128, 164, 200, 236].map((y) => Line(40, y, 440, y))}
      {Curve([176, 170, 196, 158, 182, 166, 126], 40, 66.6, 'a', 246)}
      {Curve([190, 184, 206, 176, 196, 184, 150], 40, 66.6, 'ok')}
      {['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => T(40 + i * 66.6, 264, d, 10, 'm', 500, i === 0 ? undefined : i === 6 ? 'end' : 'middle'))}
    </>],
    'live-ops',
    ['An inbox with only what needs attention', <>
      {Panel('Needs you', Pill(384, 34, 56, '4 new', 'a'))}
      {([['Kitchen is 4 short for tonight', 'Three people nearby are free', 'bad', 'Fill'], ['A shift offer from Morgan', 'Fri 9:00 am to 5:00 pm', 'a', 'Review'], ['Timesheet needs attention', 'Clock-out outside the venue', 'warn', 'Check'], ['Two leave requests overlap', 'Same bar, same weekend', 'violet', 'Decide']] as const).map(([a, b, c, d], i) => (
        <g key={a}>{Line(40, 66 + i * 52, 440, 66 + i * 52)}<rect x={40} y={76 + i * 52} width={32} height={32} rx={9} className={`${c} tint`} />{Dot(56, 92 + i * 52, 5, c)}{T(84, 89 + i * 52, a, 12.5, 't', 600)}{T(84, 105 + i * 52, b, 11, 'm')}{Box(378, 78 + i * 52, 62, 28, 8)}{T(409, 96.5 + i * 52, d, 11, 't', 600, 'middle')}</g>
      ))}
    </>],
    'table',
    ['The day’s roster', <>
      {Panel('Friday 4 December', Btn(366, 32, 74, 'Publish'))}
      {['6 am', '9', '12 pm', '3', '6', '9'].map((h, i) => <g key={i}>{T(132 + i * 54, 82, h, 10, 'm')}{Line(132 + i * 54, 90, 132 + i * 54, 280)}</g>)}
      {([['Emma B.', 'EB', 0, 150, 'a', 'Bar 1'], ['Diego C.', 'DC', 54, 130, 'ok', 'Gate A'], ['Sophia T.', 'ST', 108, 162, 'violet', 'Kitchen'], ['Lucas S.', 'LS', 20, 112, 'warn', 'Security'], ['Megan H.', 'MH', 150, 140, 'a', 'Bar 2']] as const).map(([n, k, x, w, c, z], i) => (
        <g key={n}>{Avatar(50, 107 + i * 36, 10, k, c)}{T(66, 111 + i * 36, n, 11)}<rect x={132 + x} y={94 + i * 36} width={w} height={26} rx={8} className={`${c} tint`} /><rect x={132 + x} y={94 + i * 36} width={4} height={26} rx={2} className={c} />{T(146 + x, 111 + i * 36, z, 11, c, 600)}</g>
      ))}
    </>],
    'fixtures',
    ['Attendance across four weeks', <>
      {Panel('Attendance', <>{Dot(336, 46, 4, 'a')}{T(346, 50, 'Present', 11, 'm')}{Dot(398, 46, 4, 'warn')}{T(408, 50, 'Late', 11, 'm')}</>)}
      {T(40, 96, '94%', 32, 't', 700)}{Pill(112, 78, 76, '+6% week', 'ok')}
      {[120, 160, 200, 240].map((y) => Line(40, y, 440, y))}
      {[92, 104, 98, 112, 106, 118, 110, 122, 116, 126, 120, 128].map((h, i) => <g key={i}><rect x={44 + i * 33.5} y={244 - h} width={22} height={h} rx={6} className="a" opacity={0.45 + i * 0.05} /><rect x={44 + i * 33.5} y={238 - h - (i % 4) * 4 - 6} width={22} height={(i % 4) * 4 + 6} rx={4} className="warn" /></g>)}
      {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((w, i) => T(89 + i * 100.5, 264, w, 10, 'm', 500, 'middle'))}
    </>],
    'schedule',
  ],
  kili: [
    ['An ad shown while an AI agent thinks', <>
      {Box(20, 20, 440, 260, 16, 'panel')}{Dot(40, 40, 5, 'bad')}{Dot(56, 40, 5, 'warn')}{Dot(72, 40, 5, 'ok')}{T(100, 44, 'page.tsx', 11, 'm')}
      {Line(20, 58, 460, 58)}{Line(248, 58, 248, 280)}
      {[[0, 120], [0, 88], [0, 0], [0, 142], [14, 96], [28, 150], [28, 112], [28, 134], [14, 60], [0, 30]].map(([x, w], i) => w > 0 && <g key={i}>{T(36, 82 + i * 20, i + 1, 9, 'm')}<rect x={54 + x} y={75 + i * 20} width={w * 0.34} height={7} rx={3.5} className="violet" opacity={0.7} /><rect x={58 + x + w * 0.34} y={75 + i * 20} width={w * 0.6} height={7} rx={3.5} className={i % 3 ? 'track' : 'ok'} /></g>)}
      {T(264, 82, 'Agent', 12, 't', 600)}{Box(264, 94, 180, 30, 8)}{T(276, 113, 'Add search to the docs page', 11)}
      {[0, 1, 2].map((i) => <circle key={i} cx={270 + i * 11} cy={146} r={3.5} className="ok hc-think" style={{ animationDelay: `${i * 0.2}s` }} />)}{T(304, 150, 'Thinking, 8s', 11, 'm')}
      <rect x={264} y={164} width={180} height={76} rx={10} className="a tint" />{T(276, 183, 'Sponsored', 9.5, 'a', 700)}{T(276, 202, 'Fernway Search', 13, 't', 650)}{T(276, 218, 'Add search in one line', 11, 'm')}{T(276, 232, 'fernway.example', 10, 'a', 600)}
      {T(264, 264, 'You earn 50% of this view', 10.5, 'm')}
    </>],
    'adv-campaigns',
    ['Campaign spend over time', <>
      {Panel('Spend over time', <>{Box(366, 34, 74, 24, 7)}{T(403, 50, 'Monthly', 11, 'm', 500, 'middle')}</>)}
      {Kpis([['$4.2K', 'Spend'], ['182.4K', 'Impressions'], ['3.1K', 'Clicks'], ['1.7%', 'CTR']], 88)}
      {[130, 166, 202, 238].map((y) => Line(40, y, 440, y))}
      {Curve([196, 180, 200, 164, 172, 134], 40, 80, 'a', 248)}
      <line x1={360} y1={124} x2={360} y2={248} className="t rule" />{Dot(360, 172, 5, 'a')}{Box(318, 134, 84, 26, 8, 't')}<text x={360} y={151} fontSize={11} fontWeight={600} textAnchor="middle" className="surface">Nov $738</text>
      {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => T(40 + i * 80, 266, m, 10, 'm', 500, i === 0 ? undefined : i === 5 ? 'end' : 'middle'))}
    </>],
    'phone-earnings',
    ['Live status of the ad service', <>
      {Panel('API status', Pill(390, 34, 50, 'Live', 'ok'))}
      <path d="M20 156H128l12-26l16 58l14-32h22M288 156h22l14-32l16 58l12-26H460" className="a stroke" />
      {HEART.flatMap((r, y) => [...r].map((v, x) => v === '1' && <rect key={`${x}-${y}`} x={195 + x * 13} y={112 + y * 13} width={10} height={10} rx={2.5} className="a" />))}
      {([['99.9%', 'Uptime'], ['42 ms', 'Response'], ['0', 'Errors today']] as const).map(([n, l], i) => <g key={l}>{T(110 + i * 130, 236, n, 17, 't', 650, 'middle')}{T(110 + i * 130, 254, l, 10.5, 'm', 500, 'middle')}</g>)}
    </>],
    'components-board',
    ['What happened across campaigns today', <>
      {Panel('Activity', T(440, 50, 'Today', 11.5, 'm', 500, 'end'))}
      {([['18 new clicks on Q4 launch', '12m', 'ok'], ['42 page visits from Trial users', '1h', 'blue'], ['Q4 launch runs out of budget in 2 days', '2h', 'warn'], ['1 ad sent back for changes', '3h', 'bad'], ['Winter sale saved as a draft', '5h', 'violet']] as const).map(([a, b, c], i) => <g key={a}>{Line(40, 66 + i * 42, 440, 66 + i * 42)}{Dot(52, 87 + i * 42, 12, `${c} tint`)}{Dot(52, 87 + i * 42, 4.5, c)}{T(76, 91 + i * 42, a, 12.5)}{T(440, 91 + i * 42, b, 11, 'm', 500, 'end')}</g>)}
    </>],
    'adv-overview',
  ],
  scribble: [
    ['A brand cited in an AI answer', <>
      {Box(20, 20, 440, 260, 16, 'panel')}{Box(150, 36, 290, 34, 17)}{T(168, 57, 'Which planner is best for a small team?', 12.5)}
      {Avatar(48, 104, 12, 'AI', 'violet')}
      {T(72, 101, 'For small teams, a shared planner matters most.', 12.5)}
      <rect x={68} y={112} width={336} height={24} rx={5} className="a tint" />{T(74, 128, 'Acme is often picked for its simple approvals', 12.5, 't', 650)}<circle cx={394} cy={124} r={8} className="violet" />{T(394, 127.5, '1', 10, 'on', 700, 'middle')}
      {T(72, 156, 'and it works on the phones people already have.', 12.5)}
      {T(72, 190, 'Sources', 11, 'm')}
      {([['1', 'How our team plans a week', 'Creator story'], ['2', 'Five planners, compared', 'Review']] as const).map(([n, a, b], i) => <g key={n}>{Box(72 + i * 188, 200, 180, 62, 10)}{T(86 + i * 188, 222, a, 11.5, 't', 600)}{T(86 + i * 188, 240, b, 10.5, 'm')}{Dot(236 + i * 188, 244, 7, i ? 'track' : 'violet')}</g>)}
    </>],
    'overview',
    ['Bounties creators can pick up', <>
      {([['L', 'How I plan a day of energy', 'Lumen', '24 June', 'violet', '12 entries'], ['N', 'A garden plan, reviewed', 'Nettle', '2 days left', 'warn', '22 entries']] as const).map(([k, a, b, d, c, e], i) => {
        const x = 20 + i * 224
        return <g key={k}>{Box(x, 20, 216, 260, 16, 'panel')}<path d={`M${x} 60V36a16 16 0 0 1 16-16h184a16 16 0 0 1 16 16v24z`} className={c} /><text x={x + 16} y={45} fontSize={12} fontWeight={700} className="ink">{d}</text>{Avatar(x + 36, 92, 18, k, 'ok')}{T(x + 64, 90, b, 13, 't', 650)}{T(x + 64, 106, e, 10.5, 'm')}{T(x + 16, 140, a, 13, 't', 650)}{T(x + 16, 160, 'Write or film it your way,', 11, 'm')}{T(x + 16, 175, 'then share the link.', 11, 'm')}{['Post', 'Video', 'Clip'].map((t, j) => <g key={t}>{Box(x + 16 + j * 62, 192, 56, 24, 12)}{T(x + 44 + j * 62, 208, t, 10.5, 'm', 600, 'middle')}</g>)}<rect x={x + 16} y={232} width={184} height={32} rx={9} className="lime" /><text x={x + 108} y={252} fontSize={12} fontWeight={700} textAnchor="middle" className="ink">Submit entry</text></g>
      })}
    </>],
    'phone-home',
    ['Citation share over three months', <>
      {Panel('Citation share', T(440, 50, '24 queries, 3 months', 11.5, 'm', 500, 'end'))}
      {T(40, 102, '1%', 26, 'm', 650)}{T(84, 100, 'to', 13, 'm')}{T(108, 102, '25%', 38, 't', 750)}
      {[130, 166, 202, 238].map((y) => Line(40, y, 440, y))}
      <path d="M48 246C180 240 300 214 428 104V250H48Z" className="violet tint" /><path d="M48 246C180 240 300 214 428 104" className="violet stroke" style={{ strokeWidth: 3.5 }} />
      {Dot(48, 246, 6, 'violet')}<circle cx={428} cy={104} r={13} className="lime" />{Dot(428, 104, 5, 'violet')}
      {T(40, 270, 'Start', 10.5, 'm')}{T(440, 270, 'Month 3', 10.5, 'm', 500, 'end')}
    </>],
    'competitors',
    ['Conversations worth joining', <>
      {Panel('Conversation Radar', Pill(376, 34, 64, '22 new', 'violet'))}
      {([['Any tool that replaces spreadsheets?', 'Forum', '3m', 'Question', 'blue'], ['Moving 20 people off email approvals', 'Community', '18m', 'Problem', 'bad'], ['Two planners, side by side', 'Blog', '1h', 'Comparison', 'warn'], ['What does your Monday look like?', 'Social', '2h', 'Discussion', 'ok'], ['Best way to track shared tasks?', 'Forum', '4h', 'Question', 'blue']] as const).map(([a, b, t, k, c], i) => <g key={a}>{Line(40, 66 + i * 42, 440, 66 + i * 42)}{Dot(46, 87 + i * 42, 4, 'violet')}{T(62, 85 + i * 42, a, 12, 't', 600)}{T(62, 100 + i * 42, `${b}, ${t} ago`, 10.5, 'm')}{Pill(362, 77 + i * 42, 78, k, c)}</g>)}
    </>],
    'content-hub',
  ],
  buidlerstribe: [
    ['A founder’s feed', <>
      {T(24, 42, 'Feed', 16, 't', 700)}
      {['All', 'Programs', 'Credits', 'Mentors'].map((t, i) => <g key={t}>{Box(150 + i * 78, 24, 72, 26, 13, i ? 'panel' : 't')}<text x={186 + i * 78} y={41} fontSize={11} fontWeight={600} textAnchor="middle" className={i ? 'm' : 'surface'}>{t}</text></g>)}
      {([['Builder Village', 'A four-week residency for teams with a prototype.', 'Program', 'violet', 'Apply'], ['Cloud hosting credits', 'For startups that post an update every week.', 'Credits', 'blue', 'Claim'], ['DMs are here', 'Message any of your supporters or members.', 'Update', 'a', 'Open']] as const).map(([a, b, k, c, d], i) => <g key={a}>{Box(20, 62 + i * 74, 440, 66, 14, 'panel')}<rect x={30} y={72 + i * 74} width={64} height={46} rx={9} className={c} /><path d={`M42 ${106 + i * 74}l20-11l20 11M42 ${98 + i * 74}l20-11l20 11`} className="on stroke" opacity={0.6} />{T(108, 87 + i * 74, a, 13, 't', 650)}{Pill(116 + a.length * 7.1, 73 + i * 74, 58, k, c)}{T(108, 108 + i * 74, b, 10.5, 'm')}{Box(384, 81 + i * 74, 62, 28, 8)}{T(415, 99.5 + i * 74, d, 11.5, 't', 600, 'middle')}</g>)}
    </>],
    'ecosystem',
    ['A startup’s weekly progress', <>
      {Panel('Tidepool', Btn(348, 32, 92, 'Add update'))}
      {T(40, 67, 'Progress this month', 11, 'm')}
      {[96, 126, 156, 186].map((y) => Line(40, y, 440, y))}
      {Curve([180, 170, 174, 150, 138, 112, 90], 40, 66.6, 'a', 192)}
      {Curve([186, 180, 164, 168, 156, 150, 128], 40, 66.6, 'blue')}
      {([['Updates', '+24%', 'a'], ['X followers', '+18%', 'blue'], ['GitHub', '+31%', 'ok']] as const).map(([n, v, c], i) => <g key={n}>{Box(40 + i * 136, 208, 128, 56, 11)}{Dot(56 + i * 136, 227, 4, c)}{T(66 + i * 136, 231, n, 11, 'm')}{T(52 + i * 136, 253, v, 16, 't', 700)}</g>)}
    </>],
    'manager',
    ['Mentors a founder can ask for help', <>
      {Panel('Tribe', <>{Box(300, 32, 140, 28, 14)}{T(316, 50, 'Search by skill', 11, 'm')}</>)}
      {([['Ines Duarte', 'Product design', 'ID', 'a', true], ['Tomas Vale', 'Smart contracts', 'TV', 'blue', false], ['Noor Haddad', 'Go to market', 'NH', 'violet', false], ['Kenji Mori', 'Fundraising', 'KM', 'warn', true]] as const).map(([n, s, k, c, on], i) => {
        const x = 40 + (i % 2) * 204
        const y = 74 + Math.floor(i / 2) * 98
        return <g key={n}>{Box(x, y, 196, 90, 12)}{Avatar(x + 28, y + 28, 16, k, c)}{T(x + 54, y + 25, n, 12.5, 't', 650)}{T(x + 54, y + 41, s, 10.5, 'm')}{on ? <g>{Check(x + 23, y + 68, 'ok')}{T(x + 40, y + 72, 'Connected', 11.5, 'ok', 600)}</g> : Btn(x + 12, y + 54, 172, 'Request to connect')}</g>
      })}
    </>],
    'feed-phone',
    ['An ask that was fulfilled', <>
      {Panel('Ask details', Pill(388, 34, 52, 'Closed', 'ok'))}
      {Avatar(56, 92, 16, 'GL', 'violet')}{T(82, 89, 'Glasswing', 13, 't', 650)}{T(82, 105, 'Mentorship, 11 October', 10.5, 'm')}
      {T(40, 136, 'Could a designer look at our onboarding?', 13.5, 't', 600)}{T(40, 156, 'Half of new teams stop at the second step and we', 12, 'm')}{T(40, 173, 'are not sure why. An hour would help a lot.', 12, 'm')}
      {Box(40, 192, 400, 72, 12)}{Avatar(66, 228, 15, 'ID', 'a')}{T(92, 224, 'Ines Duarte joined', 12.5, 't', 650)}{T(92, 241, 'Shared a new first-run flow', 11, 'm')}
      <rect x={290} y={211} width={136} height={34} rx={17} className="a" />{T(367, 232, 'Ask fulfilled', 12, 'on', 700, 'middle')}<path d="M306 228l4 4l8-8.500" className="on stroke" />
    </>],
    'investor',
  ],
}

export default function HomeCards({ project: p }: { project: Project }) {
  const boxes = p.sections.flatMap((s) => s.media.flat())
  return CARDS[p.slug]?.map((card, i) => {
    const box = typeof card === 'string' && boxes.find((b) => b.src === `/work/${p.slug}/${card}.webp`)
    if (typeof card === 'string' && !box) return null
    return (
      <div key={i} className="bend" style={bendStyle(box ? box.ratio : '8 / 5')}>
        <Bend>
          {box ? (
            <MediaBox n={i} {...box} caption={undefined} />
          ) : (
            <svg viewBox="0 0 480 300" role="img" aria-label={card[0]} className="hc" data-p={p.slug}>
              {card[1]}
            </svg>
          )}
        </Bend>
      </div>
    )
  })
}
