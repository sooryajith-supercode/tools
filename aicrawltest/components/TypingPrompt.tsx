"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Plus, Globe, Mic, ArrowUp } from "lucide-react"

export type Prompt = { role: string; text: string }

const TYPE_MS = 40 // per character while typing
const DELETE_MS = 18 // per character while deleting
const GAP_MS = 200 // empty box before the next prompt starts
// Pause between one card finishing and the next (random) card starting
const PAUSE_MIN_MS = 400
const PAUSE_MAX_MS = 1000

type Phase = "type" | "idle" | "delete"

/**
 * One chat-style prompt. Types its first prompt on mount, then waits.
 * Each time `turn` increases it deletes the current prompt and types the next one,
 * calling `onTyped` when the typing is finished.
 */
function TypingPrompt({ prompts, turn, onTyped }: { prompts: Prompt[]; turn: number; onTyped: () => void }) {
  const [index, setIndex] = useState(0)
  const [chars, setChars] = useState(0)
  const [phase, setPhase] = useState<Phase>("type")
  const [seenTurn, setSeenTurn] = useState(turn)

  // A new turn from the parent: start deleting (state adjusted during render, React's recommended pattern)
  if (turn !== seenTurn) {
    setSeenTurn(turn)
    setPhase("delete")
  }

  useEffect(() => {
    if (phase === "idle") return
    const full = prompts[index].text
    let id: ReturnType<typeof setTimeout>
    if (phase === "type") {
      id = setTimeout(() => {
        setChars((c) => c + 1)
        if (chars + 1 >= full.length) {
          setPhase("idle")
          onTyped()
        }
      }, TYPE_MS)
    } else if (chars > 0) {
      id = setTimeout(() => setChars((c) => c - 1), DELETE_MS)
    } else {
      id = setTimeout(() => {
        setIndex((i) => (i + 1) % prompts.length)
        setPhase("type")
      }, GAP_MS)
    }
    return () => clearTimeout(id)
  }, [phase, chars, index, prompts, onTyped])

  const current = prompts[index]
  return (
    <>
      <p className="text-3 mb-4" style={{ color: "#3A3F47" }}>{current.role}</p>
      <p className="text-1 min-h-[3.75em] sm:min-h-[3.9em]" style={{ color: "#0A0A0A" }}>
        <span className="sr-only">{current.text}</span>
        <span aria-hidden="true">{current.text.slice(0, chars)}</span>
        <span className="typing-caret" aria-hidden="true" />
      </p>
    </>
  )
}

/** Static first prompt for visitors who prefer reduced motion */
function StaticPrompt({ prompt }: { prompt: Prompt }) {
  return (
    <>
      <p className="text-3 mb-4" style={{ color: "#3A3F47" }}>{prompt.role}</p>
      <p className="text-1 min-h-[3.75em] sm:min-h-[3.9em]" style={{ color: "#0A0A0A" }}>
        {prompt.text}
        <span className="typing-caret" aria-hidden="true" />
      </p>
    </>
  )
}

/**
 * The row of prompt cards. All cards type their first prompt together; after that only one
 * card changes at a time: a random card types its next prompt, and only when it has finished
 * does another card start.
 */
export function PromptCards({ sets, cardClassName }: { sets: Prompt[][]; cardClassName: string }) {
  const [turns, setTurns] = useState(() => sets.map(() => 0))
  const [reduceMotion, setReduceMotion] = useState(false)
  const typedOnLoad = useRef(0)
  const lastCard = useRef(-1)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const id = setTimeout(() => setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches), 0)
    return () => {
      clearTimeout(id)
      clearTimeout(timer.current)
    }
  }, [])

  const scheduleNext = useCallback(() => {
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      // Pick a random card, never the same one twice in a row
      let next = Math.floor(Math.random() * sets.length)
      if (sets.length > 1 && next === lastCard.current) next = (next + 1 + Math.floor(Math.random() * (sets.length - 1))) % sets.length
      lastCard.current = next
      setTurns((t) => t.map((n, i) => (i === next ? n + 1 : n)))
    }, PAUSE_MIN_MS + Math.random() * (PAUSE_MAX_MS - PAUSE_MIN_MS))
  }, [sets.length])

  const handleTyped = useCallback(() => {
    // Wait for every card's first prompt before starting the one-at-a-time rotation
    if (typedOnLoad.current < sets.length) {
      typedOnLoad.current += 1
      if (typedOnLoad.current < sets.length) return
    }
    scheduleNext()
  }, [sets.length, scheduleNext])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
      {sets.map((prompts, i) => (
        <div key={prompts[0].role} className={`${cardClassName} p-5 flex flex-col min-h-[190px]`}>
          {reduceMotion ? (
            <StaticPrompt prompt={prompts[0]} />
          ) : (
            <TypingPrompt prompts={prompts} turn={turns[i]} onTyped={handleTyped} />
          )}
          <div className="mt-auto pt-8 flex items-center justify-between" aria-hidden="true">
            <div className="flex items-center gap-3" style={{ color: "#8A8F98" }}>
              <Plus className="h-3.5 w-3.5" />
              <Globe className="h-3.5 w-3.5" />
            </div>
            <div className="flex items-center gap-3">
              <Mic className="h-3.5 w-3.5" style={{ color: "#8A8F98" }} />
              <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ backgroundColor: "#0A0A0A" }}>
                <ArrowUp className="h-3.5 w-3.5 text-white" />
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
