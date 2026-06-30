'use client'

import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon, Monitor } from 'lucide-react'

type Option = { value: string; icon: React.ElementType; label: string }

const options: Option[] = [
  { value: 'light', icon: Sun, label: 'Light' },
  { value: 'system', icon: Monitor, label: 'System' },
  { value: 'dark', icon: Moon, label: 'Dark' },
]

const cycle: Record<string, string> = { light: 'dark', dark: 'system', system: 'light' }
const iconMap: Record<string, React.ElementType> = { light: Sun, dark: Moon, system: Monitor }
const labelMap: Record<string, string> = { light: 'Light', dark: 'Dark', system: 'System' }

export function ThemeToggleIcon() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-8 w-8 rounded-md bg-muted" aria-hidden />
  }

  const current = theme ?? resolvedTheme ?? 'light'
  const Icon = iconMap[current] ?? Sun

  return (
    <button
      onClick={() => setTheme(cycle[current] ?? 'light')}
      aria-label={`Theme: ${labelMap[current]}. Click to switch.`}
      title={`Theme: ${labelMap[current]}`}
      className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Icon size={16} />
    </button>
  )
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-8 w-full rounded-lg bg-muted" aria-hidden />
  }

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex w-full rounded-lg border bg-muted p-0.5"
    >
      {options.map(({ value, icon: Icon, label }) => {
        const active = theme === value
        return (
          <button
            key={value}
            onClick={() => setTheme(value)}
            aria-pressed={active}
            title={label}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-medium transition-colors ${
              active
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon size={13} />
            <span>{label}</span>
          </button>
        )
      })}
    </div>
  )
}
