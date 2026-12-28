/** 404 — any URL that doesn't exist. */
import { useNavigate } from 'react-router'
import { Button, Mascot, Screen } from '../components'
import { ROUTES } from '../routes'

export function NotFoundScreen() {
  const navigate = useNavigate()
  return (
    <Screen action={<Button fullWidth size="lg" onClick={() => navigate(ROUTES.home, { replace: true })}>Go home</Button>}>
      <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-3 text-center">
        <Mascot pose="sad" size={140} />
        <p className="font-display text-7xl font-bold text-xp">404</p>
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="text-base text-muted">This page doesn't exist. Let's get you back to learning.</p>
      </div>
    </Screen>
  )
}
