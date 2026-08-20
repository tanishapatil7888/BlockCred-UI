import { Link } from "react-router-dom";

function AdminCredentials() {
  const credentials = [
    {
      id: "BC-AI-2026-8F29",
      student: "Aarav Sharma",
      email: "aarav@example.com",
      type: "B.Tech Certificate",
      issuer: "RCP Institute",
      blockchain: "Verified",
      status: "Verified",
      date: "Aug 12, 2026",
    },
    {
      id: "BC-AI-2026-4D81",
      student: "Priya Patil",
      email: "priya@example.com",
      type: "Java Certification",
      issuer: "Tech Academy",
      blockchain: "Verified",
      status: "Verified",
      date: "Aug 10, 2026",
    },
    {
      id: "BC-AI-2026-7A42",
      student: "Rahul Deshmukh",
      email: "rahul@example.com",
      type: "AWS Certification",
      issuer: "Cloud Institute",
      blockchain: "Pending",
      status: "Pending",
      date: "Aug 09, 2026",
    },
    {
      id: "BC-AI-2026-2C91",
      student: "Sneha Joshi",
      email: "sneha@example.com",
      type: "React Certification",
      issuer: "Web Academy",
      blockchain: "Verified",
      status: "Verified",
      date: "Aug 07, 2026",
    },
    {
      id: "BC-AI-2026-9E17",
      student: "Vivek More",
      email: "vivek@example.com",
      type: "Python Certification",
      issuer: "Code Institute",
      blockchain: "Flagged",
      status: "Flagged",
      date: "Aug 04, 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/95">
        <div className="flex h-16 items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 font-bold">
              B
            </div>

            <div>
              <h1 className="font-bold">
                BlockCred <span className="text-indigo-400">AI</span>
              </h1>

              <p className="text-[9px] tracking-wider text-slate-500">
                ADMIN PORTAL
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">
                System Administrator
              </p>

              <p className="text-xs text-slate-500">
                Full Access
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-300">
              AD
            </div>

            <Link
              to="/"
              className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 transition hover:border-slate-600 hover:text-white"
            >
              Logout
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden min-h-[calc(100vh-64px)] w-64 border-r border-slate-800 bg-slate-950 p-5 md:block">
          <nav className="space-y-2">
            <Link
              to="/admin/dashboard"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white"
            >
              <span>▦</span>
              Dashboard
            </Link>

            <Link
              to="/admin/students"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white"
            >
              <span>👥</span>
              Students
            </Link>

            <Link
              to="/admin/verifiers"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white"
            >
              <span>✓</span>
              Verifiers
            </Link>

            <button className="flex w-full items-center gap-3 rounded-xl bg-indigo-600/10 px-4 py-3 text-sm font-medium text-indigo-400">
              <span>▣</span>
              Credentials
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white">
              <span>◷</span>
              Activity Logs
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white">
              <span>⚙</span>
              Settings
            </button>
          </nav>

          <div className="mt-10 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <p className="text-xs font-semibold text-emerald-400">
                Blockchain Network Online
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              Credential records are being synchronized normally.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-6 py-8 lg:px-10">
          {/* Heading */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm text-slate-500">
                Administration / Credentials
              </p>

              <h1 className="mt-1 text-3xl font-bold">
                Credential Management
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Monitor, review, and manage blockchain-backed academic
                credentials.
              </p>
            </div>

            <button className="w-fit rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-500">
              + Issue Credential
            </button>
          </div>

          {/* Stats */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Total Credentials
              </p>

              <p className="mt-3 text-3xl font-bold">
                12,684
              </p>

              <p className="mt-2 text-xs text-indigo-400">
                All platform records
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Verified
              </p>

              <p className="mt-3 text-3xl font-bold text-emerald-400">
                12,214
              </p>

              <p className="mt-2 text-xs text-emerald-400">
                96.3% of total
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Pending
              </p>

              <p className="mt-3 text-3xl font-bold text-amber-400">
                343
              </p>

              <p className="mt-2 text-xs text-amber-400">
                Awaiting verification
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Flagged
              </p>

              <p className="mt-3 text-3xl font-bold text-red-400">
                127
              </p>

              <p className="mt-2 text-xs text-red-400">
                Requires investigation
              </p>
            </div>
          </div>

          {/* Blockchain status */}
          <div className="mt-6 rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10">
                  ⛓
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Blockchain Credential Registry
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    All verified credentials are securely recorded on the
                    blockchain.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />

                <span className="text-xs text-emerald-400">
                  Network Operational
                </span>
              </div>
            </div>
          </div>

          {/* Search / Filters */}
          <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search credential ID, student or issuer..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
                />
              </div>

              <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-400 outline-none focus:border-indigo-500">
                <option>All Status</option>
                <option>Verified</option>
                <option>Pending</option>
                <option>Flagged</option>
              </select>

              <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-400 outline-none focus:border-indigo-500">
                <option>All Types</option>
                <option>Degree</option>
                <option>Certification</option>
                <option>Diploma</option>
                <option>Course</option>
              </select>

              <button className="rounded-xl border border-slate-700 px-5 py-3 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white">
                Export
              </button>
            </div>
          </section>

          {/* Credentials Table */}
          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
            <div className="flex items-center justify-between border-b border-slate-800 p-6">
              <div>
                <h2 className="font-semibold">
                  Credential Registry
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Showing 5 of 12,684 credentials
                </p>
              </div>

              <button className="text-xs text-indigo-400 hover:text-indigo-300">
                Refresh
              </button>
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800 text-left">
                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Credential
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Student
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Type
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Issuer
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Blockchain
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {credentials.map((credential) => (
                    <tr
                      key={credential.id}
                      className="border-b border-slate-800 last:border-0 hover:bg-slate-800/30"
                    >
                      <td className="px-6 py-5">
                        <span className="font-mono text-xs text-indigo-300">
                          {credential.id}
                        </span>

                        <p className="mt-1 text-[11px] text-slate-600">
                          {credential.date}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-sm font-medium">
                          {credential.student}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {credential.email}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-xs text-slate-400">
                        {credential.type}
                      </td>

                      <td className="px-6 py-5 text-xs text-slate-400">
                        {credential.issuer}
                      </td>

                      <td className="px-6 py-5">
                        {credential.blockchain === "Verified" && (
                          <span className="flex items-center gap-2 text-xs text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            Verified
                          </span>
                        )}

                        {credential.blockchain === "Pending" && (
                          <span className="flex items-center gap-2 text-xs text-amber-400">
                            <span className="h-2 w-2 rounded-full bg-amber-400" />
                            Pending
                          </span>
                        )}

                        {credential.blockchain === "Flagged" && (
                          <span className="flex items-center gap-2 text-xs text-red-400">
                            <span className="h-2 w-2 rounded-full bg-red-400" />
                            Flagged
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-5">
                        {credential.status === "Verified" && (
                          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                            Verified
                          </span>
                        )}

                        {credential.status === "Pending" && (
                          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                            Pending
                          </span>
                        )}

                        {credential.status === "Flagged" && (
                          <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-400">
                            Flagged
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-5 text-right">
                        <button className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 transition hover:border-indigo-500/30 hover:text-white">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-slate-800 md:hidden">
              {credentials.map((credential) => (
                <div key={credential.id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-indigo-300">
                        {credential.id}
                      </p>

                      <p className="mt-2 text-sm font-medium">
                        {credential.student}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {credential.type}
                      </p>
                    </div>

                    {credential.status === "Verified" && (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
                        Verified
                      </span>
                    )}

                    {credential.status === "Pending" && (
                      <span className="rounded-full bg-amber-500/10 px-2 py-1 text-[10px] text-amber-400">
                        Pending
                      </span>
                    )}

                    {credential.status === "Flagged" && (
                      <span className="rounded-full bg-red-500/10 px-2 py-1 text-[10px] text-red-400">
                        Flagged
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-600">
                        Issuer
                      </p>

                      <p className="mt-1 text-slate-300">
                        {credential.issuer}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-600">
                        Blockchain
                      </p>

                      <p className="mt-1 text-emerald-400">
                        {credential.blockchain}
                      </p>
                    </div>
                  </div>

                  <button className="mt-4 w-full rounded-lg border border-slate-700 py-2 text-xs text-slate-400">
                    View Credential
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-4 border-t border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Showing 1–5 of 12,684 credentials
              </p>

              <div className="flex items-center gap-2">
                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-600">
                  Previous
                </button>

                <button className="rounded-lg bg-indigo-600 px-3 py-2 text-xs text-white">
                  1
                </button>

                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400">
                  2
                </button>

                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400">
                  3
                </button>

                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400">
                  Next
                </button>
              </div>
            </div>
          </section>

          {/* Security note */}
          <div className="mt-6 rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-5">
            <p className="text-xs leading-5 text-slate-500">
              🔐 Credential records are protected by blockchain integrity
              checks. Flagged credentials should be reviewed before any
              administrative action is taken.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminCredentials;