import { Link } from "react-router-dom";

function AdminStudents() {
  const students = [
    {
      id: "STU-2026-001",
      name: "Aarav Sharma",
      email: "aarav@example.com",
      credentials: 4,
      status: "Active",
      joined: "Aug 10, 2026",
    },
    {
      id: "STU-2026-002",
      name: "Priya Patil",
      email: "priya@example.com",
      credentials: 3,
      status: "Active",
      joined: "Aug 08, 2026",
    },
    {
      id: "STU-2026-003",
      name: "Rahul Deshmukh",
      email: "rahul@example.com",
      credentials: 2,
      status: "Pending",
      joined: "Aug 05, 2026",
    },
    {
      id: "STU-2026-004",
      name: "Sneha Joshi",
      email: "sneha@example.com",
      credentials: 5,
      status: "Active",
      joined: "Aug 02, 2026",
    },
    {
      id: "STU-2026-005",
      name: "Vivek More",
      email: "vivek@example.com",
      credentials: 1,
      status: "Suspended",
      joined: "Jul 29, 2026",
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

            <button className="flex w-full items-center gap-3 rounded-xl bg-indigo-600/10 px-4 py-3 text-sm font-medium text-indigo-400">
              <span>👥</span>
              Students
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white">
              <span>✓</span>
              Verifiers
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white">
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
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-6 py-8 lg:px-10">
          {/* Page heading */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm text-slate-500">
                Administration / Students
              </p>

              <h1 className="mt-1 text-3xl font-bold">
                Student Management
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Manage registered students and monitor their credentials.
              </p>
            </div>

            <button className="w-fit rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold transition hover:bg-indigo-500">
              + Add Student
            </button>
          </div>

          {/* Stats */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Total Students
              </p>

              <p className="mt-3 text-3xl font-bold">
                8,421
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Active
              </p>

              <p className="mt-3 text-3xl font-bold text-emerald-400">
                8,104
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Pending
              </p>

              <p className="mt-3 text-3xl font-bold text-amber-400">
                214
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-500">
                Suspended
              </p>

              <p className="mt-3 text-3xl font-bold text-red-400">
                103
              </p>
            </div>
          </div>

          {/* Search + filters */}
          <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search by name, email or student ID..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-indigo-500"
                />
              </div>

              <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-400 outline-none focus:border-indigo-500">
                <option>All Status</option>
                <option>Active</option>
                <option>Pending</option>
                <option>Suspended</option>
              </select>

              <button className="rounded-xl border border-slate-700 px-5 py-3 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white">
                Export
              </button>
            </div>
          </section>

          {/* Students table */}
          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
            <div className="flex items-center justify-between border-b border-slate-800 p-6">
              <div>
                <h2 className="font-semibold">
                  Registered Students
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Showing 5 of 8,421 students
                </p>
              </div>

              <button className="text-xs text-indigo-400 hover:text-indigo-300">
                Refresh
              </button>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-800 text-left">
                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Student
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Student ID
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Credentials
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Status
                    </th>

                    <th className="px-6 py-4 text-xs font-medium text-slate-500">
                      Joined
                    </th>

                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-500">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr
                      key={student.id}
                      className="border-b border-slate-800 last:border-0 hover:bg-slate-800/30"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-sm font-semibold text-indigo-300">
                            {student.name
                              .split(" ")
                              .map((word) => word[0])
                              .join("")}
                          </div>

                          <div>
                            <p className="text-sm font-medium">
                              {student.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {student.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span className="font-mono text-xs text-indigo-300">
                          {student.id}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-300">
                        {student.credentials}
                      </td>

                      <td className="px-6 py-5">
                        {student.status === "Active" && (
                          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                            Active
                          </span>
                        )}

                        {student.status === "Pending" && (
                          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
                            Pending
                          </span>
                        )}

                        {student.status === "Suspended" && (
                          <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-400">
                            Suspended
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-5 text-xs text-slate-500">
                        {student.joined}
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

            {/* Mobile cards */}
            <div className="divide-y divide-slate-800 md:hidden">
              {students.map((student) => (
                <div key={student.id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-sm font-semibold text-indigo-300">
                        {student.name
                          .split(" ")
                          .map((word) => word[0])
                          .join("")}
                      </div>

                      <div>
                        <p className="text-sm font-medium">
                          {student.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {student.email}
                        </p>
                      </div>
                    </div>

                    {student.status === "Active" && (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400">
                        Active
                      </span>
                    )}

                    {student.status === "Pending" && (
                      <span className="rounded-full bg-amber-500/10 px-2 py-1 text-[10px] text-amber-400">
                        Pending
                      </span>
                    )}

                    {student.status === "Suspended" && (
                      <span className="rounded-full bg-red-500/10 px-2 py-1 text-[10px] text-red-400">
                        Suspended
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-600">
                        Student ID
                      </p>

                      <p className="mt-1 font-mono text-indigo-300">
                        {student.id}
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-600">
                        Credentials
                      </p>

                      <p className="mt-1 text-slate-300">
                        {student.credentials}
                      </p>
                    </div>
                  </div>

                  <button className="mt-4 w-full rounded-lg border border-slate-700 py-2 text-xs text-slate-400">
                    View Student
                  </button>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col gap-4 border-t border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Showing 1–5 of 8,421 students
              </p>

              <div className="flex items-center gap-2">
                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-600">
                  Previous
                </button>

                <button className="rounded-lg bg-indigo-600 px-3 py-2 text-xs text-white">
                  1
                </button>

                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:text-white">
                  2
                </button>

                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:text-white">
                  3
                </button>

                <button className="rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:text-white">
                  Next
                </button>
              </div>
            </div>
          </section>

          {/* Security note */}
          <div className="mt-6 rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-5">
            <p className="text-xs leading-5 text-slate-500">
              🔐 Student management actions are restricted to authorized
              administrators. All account changes will be recorded in the
              activity log.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminStudents;