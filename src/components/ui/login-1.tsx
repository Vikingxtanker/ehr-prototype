'use client'

import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import {
  DEMO_CREDENTIALS,
  login,
} from '@/lib/auth/demo-auth'
import GlassRefractionBackground from '@/components/ui/glass-refraction-background'

interface InputProps {
  label?: string
  placeholder?: string
  icon?: React.ReactNode
  type?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  name?: string
  autoComplete?: string
}

const AppInput = (props: InputProps) => {
  const { label, placeholder, icon, ...rest } = props
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div className="relative w-full min-w-[200px]">
      {label && (
        <label className="mb-2 block text-sm text-[var(--color-text-primary)]">{label}</label>
      )}
      <div className="relative w-full">
        <input
          className="peer relative z-10 h-13 w-full rounded-md border-2 border-[var(--color-border)] bg-[var(--color-surface)] px-4 font-thin text-[var(--color-text-primary)] outline-none drop-shadow-sm transition-all duration-200 ease-in-out placeholder:text-[var(--color-text-secondary)] focus:bg-[var(--color-bg)]"
          placeholder={placeholder}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          {...rest}
        />
        {isHovering && (
          <>
            <div
              className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-[2px] overflow-hidden rounded-t-md"
              style={{
                background: `radial-gradient(30px circle at ${mousePosition.x}px 0px, var(--color-brand-soft) 0%, transparent 70%)`,
              }}
            />
            <div
              className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[2px] overflow-hidden rounded-b-md"
              style={{
                background: `radial-gradient(30px circle at ${mousePosition.x}px 2px, var(--color-brand-soft) 0%, transparent 70%)`,
              }}
            />
          </>
        )}
        {icon && (
          <div className="absolute right-3 top-1/2 z-20 -translate-y-1/2">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

const LoginOne = () => {
  const router = useRouter()
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    const leftSection = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - leftSection.left,
      y: e.clientY - leftSection.top,
    })
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)

    const session = login(username, password)

    if (!session) {
      setError('Invalid username or password.')
      return
    }

    setIsSubmitting(true)
    router.replace('/dashboard')
  }

  return (
    <div className="login-theme relative flex h-screen w-full items-center justify-center overflow-hidden bg-black p-4">
      <GlassRefractionBackground />
      <div className="card relative z-10 flex h-[600px] w-[80%] justify-between overflow-hidden bg-[var(--color-bg)] shadow-2xl lg:w-[70%] md:w-[55%]">
        <div
          className="left relative h-full w-full overflow-hidden px-4 lg:w-1/2 lg:px-16"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div
            className={`pointer-events-none absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-[#6a2f33]/30 via-[#87565b]/25 to-[#c79da1]/20 blur-3xl transition-opacity duration-200 ${
              isHovering ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: `translate(${mousePosition.x - 250}px, ${mousePosition.y - 250}px)`,
              transition: 'transform 0.1s ease-out',
            }}
          />
          <div className="sign-in-container form-container relative z-10 h-full">
            <form
              className="grid gap-2 py-10 text-center md:py-20"
              onSubmit={handleSubmit}
            >
              <div className="mb-2">
                <h1 className="text-3xl font-extrabold md:text-4xl text-[var(--color-text-primary)]">Sign in</h1>
              </div>

              <div className="grid gap-4">
                <AppInput
                  placeholder="Username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  name="username"
                  autoComplete="username"
                />
                <AppInput
                  placeholder="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  name="password"
                  autoComplete="current-password"
                />
              </div>

              {error && (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <a href="#" className="text-sm font-light text-[var(--color-text-secondary)] md:text-md">
                Forgot your password?
              </a>

              <div className="flex items-center justify-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group/button relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-md bg-[var(--color-brand-core)] px-4 py-1.5 text-xs font-normal text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[var(--color-brand-hover)] hover:shadow-lg hover:shadow-[var(--color-brand-soft)]/30 disabled:opacity-60"
                >
                  <span className="px-2 py-1 text-sm">
                    {isSubmitting ? 'Signing in...' : 'Sign In'}
                  </span>
                  <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-13deg)_translateX(-100%)] group-hover/button:duration-1000 group-hover/button:[transform:skew(-13deg)_translateX(100%)]">
                    <div className="relative h-full w-8 bg-white/20" />
                  </div>
                </button>
              </div>
            </form>

            <div className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
              <p className="text-xs text-[var(--color-text-secondary)]">
                Demo credentials — username{' '}
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {DEMO_CREDENTIALS.username}
                </span>{' '}
                and password{' '}
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {DEMO_CREDENTIALS.password}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="right hidden h-full w-1/2 overflow-hidden lg:block">
          <Image
            src="https://images.pexels.com/photos/7102037/pexels-photo-7102037.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            width={1000}
            height={1000}
            priority
            alt="Healthcare"
            className="h-full w-full object-cover opacity-30 transition-transform duration-300"
          />
        </div>
      </div>
    </div>
  )
}

export default LoginOne
