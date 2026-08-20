import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      {/* Hero */}
      <main className="relative overflow-hidden">
        {/* Background glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />

        <section className="relative mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl items-center px-6 py-20">
          <div className="grid w-full items-center gap-16 lg:grid-cols-2">

            {/* Left */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
                Blockchain-Powered Credential Verification
              </div>

              <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
                Verify Credentials
                <span className="block text-indigo-400">
                  With Confidence.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
                BlockCred AI makes academic credential verification secure,
                transparent and tamper-resistant using blockchain technology
                and intelligent verification.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/student/login"
                  className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
                >
                  Get Started →
                </Link>

                <Link
                  to="/verifier/login"
                  className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                >
                  Verify Credential
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
                <span>✓ Tamper Resistant</span>
                <span>✓ Secure Verification</span>
                <span>✓ Blockchain Based</span>
              </div>
            </div>

            {/* Right - Verification Card */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-indigo-600/10 blur-2xl" />

              <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl backdrop-blur-xl">

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-500">
                      Credential Status
                    </p>
                    <h3 className="mt-1 text-lg font-semibold">
                      Academic Certificate
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Verified
                  </div>
                </div>

                {/* Credential details */}
                <div className="space-y-5 py-6">
                  <div>
                    <p className="text-xs text-slate-500">Student</p>
                    <p className="mt-1 font-medium">Verified Student</p>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <p className="text-xs text-slate-500">Credential ID</p>
                      <p className="mt-1 truncate font-mono text-sm text-slate-300">
                        BC-AI-2026-8F29
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Issued</p>
                      <p className="mt-1 text-sm text-slate-300">
                        Aug 2026
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">
                      Blockchain Hash
                    </p>

                    <div className="mt-2 rounded-lg border border-slate-800 bg-slate-950 p-3">
                      <p className="truncate font-mono text-xs text-indigo-300">
                        0x7f29a83c91e2d8b4c62a91f0e7...
                      </p>
                    </div>
                  </div>
                </div>

                {/* Verification footer */}
                <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/5 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                      ✓
                    </div>

                    <div>
                      <p className="text-sm font-medium text-emerald-300">
                        Credential Authentic
                      </p>
                      <p className="text-xs text-slate-500">
                        Blockchain record successfully verified
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>
                {/* How It Works */}
        <section
          id="how-it-works"
          className="border-t border-slate-800 px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">

            {/* Heading */}
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                Simple Workflow
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                How BlockCred AI works
              </h2>

              <p className="mt-4 text-slate-400">
                From credential submission to verification, every step is
                designed to keep the process simple and trustworthy.
              </p>
            </div>

            {/* Steps */}
            <div className="relative mt-16 grid gap-8 md:grid-cols-4">

              {/* Connecting line */}
              <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-slate-800 md:block" />

              {/* Step 1 */}
              <div className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-xl font-bold text-indigo-400">
                  01
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  Upload Credential
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Students upload their academic credential securely to the
                  platform.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-xl font-bold text-indigo-400">
                  02
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  AI Analysis
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  AI analyzes credential information and checks for suspicious
                  or inconsistent data.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-xl font-bold text-indigo-400">
                  03
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  Blockchain Record
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  A tamper-resistant record is created for the verified
                  credential.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10 text-xl font-bold text-indigo-400">
                  04
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  Instant Verification
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Verifiers can quickly validate the authenticity of a
                  credential.
                </p>
              </div>

            </div>
          </div>
        </section>
                {/* Final CTA */}
        <section className="border-t border-slate-800 px-6 py-24">
          <div className="mx-auto max-w-5xl">
            <div className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-indigo-500/5 px-6 py-16 text-center md:px-12">

              {/* Background glow */}
              <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                  Start With BlockCred AI
                </p>

                <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
                  Ready to verify a credential?
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-slate-400">
                  Secure academic credentials, intelligent validation and
                  blockchain-powered verification — all in one platform.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link
                    to="/student/login"
                    className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
                  >
                    Student Portal →
                  </Link>

                  <Link
                    to="/verifier/login"
                    className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
                  >
                    Verify Credential
                  </Link>

                  <Link
                    to="/admin/login"
                    className="rounded-xl border border-slate-800 px-6 py-3 font-semibold text-slate-400 transition hover:border-slate-700 hover:text-white"
                  >
                    Admin Portal
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
                  <span>✓ Secure</span>
                  <span>✓ Transparent</span>
                  <span>✓ Blockchain Powered</span>
                  <span>✓ AI Assisted</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>        {/* Stats */}
        <section className="border-t border-slate-800 bg-slate-900/30 px-6 py-16">
          <div className="mx-auto grid max-w-7xl gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="mt-2 text-sm text-slate-500">
                Tamper-Resistant Records
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="mt-2 text-sm text-slate-500">
                Credential Verification
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">AI</p>
              <p className="mt-2 text-sm text-slate-500">
                Intelligent Validation
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">1 Click</p>
              <p className="mt-2 text-sm text-slate-500">
                Quick Verification
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="border-t border-slate-800 px-6 py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                About BlockCred AI
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                A smarter way to trust academic credentials.
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                Academic credential verification can be slow, difficult and
                vulnerable to document manipulation. BlockCred AI combines
                artificial intelligence and blockchain technology to create
                a more reliable verification ecosystem.
              </p>

              <p className="mt-4 leading-8 text-slate-400">
                Students can manage their credentials while authorized
                institutions and verifiers can validate credential
                authenticity through a transparent and secure workflow.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="font-semibold">Student First</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Easy credential management
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="font-semibold">Trust Focused</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Transparent verification
                  </p>
                </div>
              </div>
            </div>

            {/* About visual */}
            <div className="relative">
              <div className="absolute -inset-6 rounded-3xl bg-indigo-600/10 blur-3xl" />

              <div className="relative rounded-3xl border border-slate-800 bg-slate-900 p-8">
                <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-500">
                      Verification Network
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">
                      Credential Integrity
                    </h3>
                  </div>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                    Active
                  </span>
                </div>

                <div className="mt-8 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                      S
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-medium">Student</p>
                      <div className="mt-2 h-2 rounded-full bg-slate-800">
                        <div className="h-2 w-full rounded-full bg-indigo-500" />
                      </div>
                    </div>
                  </div>

                  <div className="ml-5 h-8 border-l border-dashed border-slate-700" />

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
                      AI
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-medium">AI Validation</p>
                      <div className="mt-2 h-2 rounded-full bg-slate-800">
                        <div className="h-2 w-4/5 rounded-full bg-indigo-500" />
                      </div>
                    </div>
                  </div>

                  <div className="ml-5 h-8 border-l border-dashed border-slate-700" />

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                      ✓
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        Blockchain Verified
                      </p>

                      <p className="mt-1 text-xs text-emerald-400">
                        Credential integrity confirmed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>
              {/* Features */}
        <section
          id="features"
          className="border-t border-slate-800 bg-slate-900/30 px-6 py-24"
        >
          <div className="mx-auto max-w-7xl">

            {/* Section heading */}
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
                Why BlockCred AI
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Built for trustworthy credentials
              </h2>

              <p className="mt-4 text-slate-400">
                A modern credential platform designed to make academic
                verification faster, safer and more reliable.
              </p>
            </div>

            {/* Feature cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-3">

              {/* Feature 1 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
                  🔐
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  Secure Credentials
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  Store and manage academic credentials with a secure
                  architecture designed to protect important student data.
                </p>

                <div className="mt-6 text-sm font-medium text-indigo-400">
                  Enterprise-grade security →
                </div>
              </div>

              {/* Feature 2 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
                  ⛓️
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  Blockchain Verification
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  Create tamper-resistant credential records that can be
                  independently verified through blockchain technology.
                </p>

                <div className="mt-6 text-sm font-medium text-indigo-400">
                  Tamper-resistant records →
                </div>
              </div>

              {/* Feature 3 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-950 p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-2xl">
                  🤖
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  AI-Powered Validation
                </h3>

                <p className="mt-3 leading-7 text-slate-400">
                  Use intelligent validation to identify suspicious,
                  inconsistent or potentially manipulated credentials.
                </p>

                <div className="mt-6 text-sm font-medium text-indigo-400">
                  Intelligent verification →
                </div>
              </div>

            </div>
          </div>
        </section>

      <Footer />
    </div>
  );
}

export default Home;