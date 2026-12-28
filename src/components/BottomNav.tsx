/**
 * BottomNav — 5-tab bar fixed to the bottom: Home, Write, Scan, Progress, Profile.
 * Active tab = primary colour. Respects the phone's safe-area inset. Labels follow the student's language.
 *
 * Normally you don't render this yourself: pass `nav` to <Screen> and it adds the bar
 * (and keeps the page's bottom action above it). Show it only on the 5 tab screens —
 * never inside lessons, placement or onboarding.
 *
 * @example <Screen title="Progress" nav>…</Screen>
 */
import { NavLink } from 'react-router'
import type { ComponentType, SVGProps } from 'react'
import { cn } from '../lib/cn'
import { feedback } from '../lib/feedback'
import { t } from '../lib/i18n'
import type { StringKey } from '../lib/i18n'
import { ROUTES } from '../routes'
import { useAppStore } from '../store/useAppStore'
import { CameraIcon, ChartIcon, HomeIcon, PenIcon, UserIcon } from './icons'

/** Height of the bar without the safe-area inset (px). Screen uses it to keep content clear. */
export const BOTTOM_NAV_HEIGHT = 68

const TABS: { to: string; label: StringKey; Icon: ComponentType<SVGProps<SVGSVGElement>>; end?: boolean }[] = [
  { to: ROUTES.home, label: 'navHome', Icon: HomeIcon, end: true },
  { to: ROUTES.write, label: 'navWrite', Icon: PenIcon },
  { to: ROUTES.scan, label: 'navScan', Icon: CameraIcon },
  { to: ROUTES.progress, label: 'navProgress', Icon: ChartIcon },
  { to: ROUTES.profile, label: 'navProfile', Icon: UserIcon },
]

export function BottomNav({ className }: { className?: string }) {
  const lang = useAppStore((s) => s.language)
  return (
    <nav
      aria-label="Main"
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[480px] border-t-2 border-line bg-surface pb-[env(safe-area-inset-bottom)]',
        className,
      )}
    >
      <ul className="grid grid-cols-5" style={{ height: BOTTOM_NAV_HEIGHT }}>
        {TABS.map(({ to, label, Icon, end }) => (
          <li key={to} className="flex">
            <NavLink
              to={to}
              end={end}
              onPointerDown={() => feedback.tap()}
              className={({ isActive }) =>
                cn(
                  'flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 font-display text-sm font-extrabold transition-colors active:scale-95',
                  isActive ? 'text-primary' : 'text-muted',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'grid h-8 w-14 place-items-center rounded-full transition-colors',
                      isActive ? 'bg-primary-soft' : 'bg-transparent',
                    )}
                  >
                    <Icon className="size-6" />
                  </span>
                  <span className="leading-tight">{t(label, lang)}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
