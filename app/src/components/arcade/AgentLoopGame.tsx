import { useCallback, useEffect, useState } from 'react'

const HS_KEY = 'akaman-arcade-agents-hs'
const TOOLS = ['search', 'code', 'verify'] as const
type Tool = (typeof TOOLS)[number]

type Mission = {
  prompt: string
  order: Tool[]
}

const MISSIONS: Mission[] = [
  { prompt: 'Fix a flaky agent tool call', order: ['search', 'code', 'verify'] },
  { prompt: 'Prove the patch before merge', order: ['code', 'verify', 'search'] },
  { prompt: 'Ground the answer in docs first', order: ['search', 'verify', 'code'] },
  { prompt: 'Implement then validate then cite', order: ['code', 'verify', 'search'] },
  { prompt: 'Investigate, change, confirm', order: ['search', 'code', 'verify'] },
]

type Props = { active: boolean }

export function AgentLoopGame({ active }: Props) {
  const [mission, setMission] = useState<Mission>(MISSIONS[0])
  const [picked, setPicked] = useState<Tool[]>([])
  const [budget, setBudget] = useState(12)
  const [score, setScore] = useState(0)
  const [high, setHigh] = useState(() => Number(localStorage.getItem(HS_KEY) || 0))
  const [msg, setMsg] = useState('Pick tools in order')
  const [over, setOver] = useState(false)

  const nextMission = useCallback(() => {
    setMission(MISSIONS[Math.floor(Math.random() * MISSIONS.length)])
    setPicked([])
    setMsg('Pick tools in order')
  }, [])

  const restart = useCallback(() => {
    setBudget(12)
    setScore(0)
    setOver(false)
    nextMission()
  }, [nextMission])

  useEffect(() => {
    if (active) restart()
  }, [active, restart])

  useEffect(() => {
    if (!active || over) return
    const id = window.setInterval(() => {
      setBudget((b) => {
        if (b <= 1) {
          setOver(true)
          setMsg('budget exhausted')
          setHigh((h) => {
            const next = Math.max(h, score)
            localStorage.setItem(HS_KEY, String(next))
            return next
          })
          return 0
        }
        return b - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [active, over, score])

  const choose = (tool: Tool) => {
    if (over) return
    if (picked.includes(tool)) return
    const next = [...picked, tool]
    setPicked(next)
    const expected = mission.order[next.length - 1]
    if (tool !== expected) {
      setBudget((b) => Math.max(0, b - 2))
      setMsg('wrong step · budget -2')
      setPicked([])
      return
    }
    if (next.length === mission.order.length) {
      setScore((s) => s + 1)
      setBudget((b) => Math.min(18, b + 2))
      setMsg('loop closed · +budget')
      nextMission()
      return
    }
    setMsg(`ok · ${next.length}/${mission.order.length}`)
  }

  return (
    <div className="agent-loop">
      <div className="tiles-hud mono">
        <span>loops {score}</span>
        <span>budget {budget}s</span>
        <span>best {high}</span>
        {over ? (
          <button type="button" className="desk-tool-btn mono" onClick={restart}>
            Retry
          </button>
        ) : null}
      </div>
      <p className="agent-loop-prompt">{mission.prompt}</p>
      <p className="agent-loop-order mono">need: {mission.order.join(' → ')}</p>
      <div className="agent-loop-tools">
        {TOOLS.map((tool) => (
          <button
            key={tool}
            type="button"
            className={`agent-loop-tool mono${picked.includes(tool) ? ' is-used' : ''}`}
            disabled={over || picked.includes(tool)}
            onClick={() => choose(tool)}
          >
            {tool}
          </button>
        ))}
      </div>
      <p className="agent-loop-msg mono">{over ? 'budget exhausted · retry' : msg}</p>
    </div>
  )
}
