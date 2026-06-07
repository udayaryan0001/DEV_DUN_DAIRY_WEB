import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Droplets, Leaf, ShieldCheck, Sparkles } from 'lucide-react'

const highlights = [
  {
    icon: Droplets,
    title: 'Pure Dairy Quality',
    text: 'Premium milk products crafted with freshness and trust.',
  },
  {
    icon: Leaf,
    title: 'Farm To Home',
    text: 'Clean sourcing and careful processing from start to finish.',
  },
  {
    icon: ShieldCheck,
    title: 'Launching Soon',
    text: 'A new product experience is getting ready for your family.',
  },
]

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#fff8e7_0%,_#ffffff_45%,_#eef8ff_100%)] text-[#1A1A1A]">
      <div className="relative isolate">
        <div className="absolute inset-0 -z-10">
          <div className="animate-float absolute left-[-6rem] top-16 h-56 w-56 rounded-full bg-[#2E7D32]/12 blur-3xl" />
          <div className="animate-float-delayed absolute right-[-4rem] top-28 h-64 w-64 rounded-full bg-[#4FC3F7]/15 blur-3xl" />
          <div className="animate-float absolute bottom-10 left-1/3 h-44 w-44 rounded-full bg-amber-100 blur-3xl" />
        </div>

        <section className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid w-full gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2E7D32]/15 bg-white/80 px-4 py-2 text-sm font-semibold text-[#2E7D32] shadow-sm backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Upcoming Product Launch
              </div>

              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                Devdoon Milk Products is
                <span className="gradient-text block">coming soon</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#666666] sm:text-lg">
                We are preparing a premium single-page launch for our upcoming
                dairy product line. Pure freshness, modern quality, and trusted
                farm-to-home care all in one clean experience.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-full bg-[#2E7D32] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2E7D32]/20">
                  Pure Freshness Delivered Every Day
                </div>
                <div className="rounded-full border border-[#2E7D32]/15 bg-white/80 px-5 py-3 text-sm font-medium text-[#1A1A1A] shadow-sm backdrop-blur">
                  Premium Dairy Brand
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="glass mt-10 flex max-w-2xl flex-col gap-3 rounded-[28px] border border-white/60 p-4 shadow-xl shadow-[#2E7D32]/5 sm:flex-row"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl bg-white px-4 py-3">
                  <Bell className="h-5 w-5 shrink-0 text-[#2E7D32]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email for launch update"
                    className="w-full bg-transparent text-sm text-[#1A1A1A] outline-none placeholder:text-[#666666]"
                    aria-label="Email address"
                  />
                </div>
                <button type="submit" className="btn-primary whitespace-nowrap">
                  Notify Me
                </button>
              </form>

              <div className="mt-3 min-h-6 text-sm text-[#2E7D32]">
                {submitted ? 'Thanks. We will notify you at launch.' : 'Be first to know when product goes live.'}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="relative"
            >
              <div className="relative mx-auto max-w-md">
                <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-[#2E7D32]/20 via-white to-[#4FC3F7]/20 blur-2xl" />
                <div className="glass relative overflow-hidden rounded-[36px] border border-white/70 p-6 shadow-2xl shadow-[#2E7D32]/10">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#2E7D32]">
                        Devdoon Milk Products
                      </p>
                      <p className="text-sm text-[#666666]">Premium launch preview</p>
                    </div>
                    <div className="pulse-glow rounded-full bg-[#2E7D32] px-3 py-1 text-xs font-semibold text-white">
                      Soon
                    </div>
                  </div>

                  <div className="relative rounded-[28px] bg-[linear-gradient(160deg,#2E7D32_0%,#57b65b_50%,#4FC3F7_100%)] p-6 text-white">
                    <div className="absolute right-5 top-5 h-20 w-20 rounded-full bg-white/15 blur-2xl" />
                    <div className="absolute bottom-4 left-8 h-16 w-16 rounded-full bg-white/15 blur-xl" />

                    <div className="relative mx-auto mt-2 flex h-72 w-48 items-center justify-center">
                      <div className="absolute bottom-0 h-48 w-36 rounded-[2.5rem] border border-white/30 bg-white/15 shadow-xl backdrop-blur" />
                      <div className="absolute bottom-32 h-16 w-20 rounded-t-[1.5rem] rounded-b-xl border border-white/30 bg-white/20 backdrop-blur" />
                      <div className="absolute bottom-[11.7rem] h-5 w-10 rounded-full bg-[#4FC3F7] shadow-lg shadow-[#4FC3F7]/40" />
                      <div className="absolute bottom-6 h-32 w-30 rounded-[2rem] bg-white/85" />
                      <div className="absolute bottom-10 flex w-28 flex-col items-center rounded-2xl bg-[#2E7D32] px-3 py-4 shadow-lg">
                        <span className="text-lg font-bold tracking-wide">DEVDOON</span>
                        <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-white/80">
                          pure dairy
                        </span>
                      </div>
                    </div>

                    <div className="relative mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                      <div className="rounded-2xl bg-white/10 px-3 py-3 backdrop-blur">
                        100% Pure
                      </div>
                      <div className="rounded-2xl bg-white/10 px-3 py-3 backdrop-blur">
                        Fresh Daily
                      </div>
                      <div className="rounded-2xl bg-white/10 px-3 py-3 backdrop-blur">
                        Trusted
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {highlights.map((item, index) => {
                      const Icon = item.icon
                      return (
                        <motion.div
                          key={item.title}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.3 + index * 0.12 }}
                          className="rounded-2xl bg-white/80 p-4 shadow-sm"
                        >
                          <Icon className="mb-3 h-5 w-5 text-[#2E7D32]" />
                          <h2 className="text-sm font-semibold text-[#1A1A1A]">{item.title}</h2>
                          <p className="mt-1 text-xs leading-5 text-[#666666]">{item.text}</p>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
