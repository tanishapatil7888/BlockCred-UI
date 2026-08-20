import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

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
                {user?.name || "System Administrator"}
              </p>

              <p className="text-xs text-slate-500">
                {user?.accessLevel || "Full Access"}
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-300">
              AD
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-400 transition hover:border-slate-600 hover:text-white"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden min-h-[calc(100vh-64px)] w-64 border-r border-slate-800 bg-slate-950 p-5 md:block">
          <nav className="space-y-2">
            <Link
              to="/admin/dashboard"
              className="flex w-full items-center gap-3 rounded-xl bg-indigo-600/10 px-4 py-3 text-sm font-medium text-indigo-400"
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

            <Link
              to="/admin/credentials"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white"
            >
              <span>▣</span>
              Credentials
            </Link>

            <Link
              to="/admin/activity-logs"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white"
            >
              <span>◷</span>
              Activity Logs
            </Link>

            <Link
              to="/admin/settings"
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 transition hover:bg-slate-900 hover:text-white"
            >
              <span>⚙</span>
              Settings
            </Link>
          </nav>

          {/* System status */}
          <div className="mt-10 rounded-2xl border border-emerald-500/10 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <p className="text-xs font-semibold text-emerald-400">
                All Systems Operational
              </p>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              BlockCred AI services are currently running normally.
            </p>
          </div>
        </aside>

        {/* Main */}
        <main className="min-w-0 flex-1 px-6 py-8 lg:px-10">
          {/* Heading */}
          <div>
            <p className="text-sm text-slate-500">
              Administration
            </p>

            <h1 className="mt-1 text-3xl font-bold">
              Platform Overview
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Monitor credential activity, users, verifiers, and the
              blockchain verification network.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {/* Students */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Total Students
                  </p>

                  <p className="mt-3 text-3xl font-bold">
                    8,421
                  </p>

                  <p className="mt-2 text-xs text-emerald-400">
                    ↑ 12.4% this month
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                  👥
                </div>
              </div>
            </div>

            {/* Credentials */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Credentials
                  </p>

                  <p className="mt-3 text-3xl font-bold">
                    12,684
                  </p>

                  <p className="mt-2 text-xs text-emerald-400">
                    ↑ 8.7% this month
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                  ▣
                </div>
              </div>
            </div>

            {/* Verifications */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Verifications
                  </p>

                  <p className="mt-3 text-3xl font-bold">
                    24,891
                  </p>

                  <p className="mt-2 text-xs text-emerald-400">
                    ↑ 15.2% this month
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                  ✓
                </div>
              </div>
            </div>

            {/* Flagged */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Flagged Credentials
                  </p>

                  <p className="mt-3 text-3xl font-bold text-red-400">
                    127
                  </p>

                  <p className="mt-2 text-xs text-amber-400">
                    Requires attention
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10">
                  !
                </div>
              </div>
            </div>
          </div>

          {/* System status cards */}
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Blockchain Network
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400" />

                <p className="text-lg font-semibold">
                  Operational
                </p>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Network is responding normally.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">
                    Transactions
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    18,492
                  </p>
                </div>

                <div className="rounded-xl bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">
                    Success Rate
                  </p>

                  <p className="mt-1 text-sm font-semibold text-emerald-400">
                    99.8%
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                AI Verification Engine
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400" />

                <p className="text-lg font-semibold">
                  Active
                </p>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                AI analysis services are operating normally.
              </p>

              <div className="mt-5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">
                    Accuracy
                  </span>

                  <span className="text-emerald-400">
                    98.4%
                  </span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-slate-800">
                  <div className="h-2 w-[98%] rounded-full bg-emerald-500" />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Platform Security
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-400" />

                <p className="text-lg font-semibold">
                  Secure
                </p>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                No critical security alerts detected.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">
                    Alerts
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    0
                  </p>
                </div>

                <div className="rounded-xl bg-slate-950 p-3">
                  <p className="text-xs text-slate-500">
                    Uptime
                  </p>

                  <p className="mt-1 text-sm font-semibold text-emerald-400">
                    99.9%
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Activity + actions */}
          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            {/* Recent Activity */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 xl:col-span-2">
              <div className="flex items-center justify-between border-b border-slate-800 p-6">
                <div>
                  <h2 className="font-semibold">
                    Recent Platform Activity
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Latest events across the platform
                  </p>
                </div>

                <button className="text-xs text-indigo-400 hover:text-indigo-300">
                  View All →
                </button>
              </div>

              <div className="divide-y divide-slate-800">
                <div className="flex gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10">
                    👤
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      New student registered
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      A new student account was created.
                    </p>

                    <p className="mt-2 text-xs text-slate-600">
                      5 minutes ago
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                    ✓
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      Credential verified
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Credential BC-AI-2026-8F29 was successfully verified.
                    </p>

                    <p className="mt-2 text-xs text-slate-600">
                      12 minutes ago
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                    !
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      Credential flagged
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Credential BC-AI-2026-4D81 requires manual review.
                    </p>

                    <p className="mt-2 text-xs text-slate-600">
                      27 minutes ago
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10">
                    ⛓
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium">
                      Blockchain record created
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      A new credential record was added to the network.
                    </p>

                    <p className="mt-2 text-xs text-slate-600">
                      42 minutes ago
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick actions */}
            <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Administration
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Quick Actions
              </h2>

              <div className="mt-6 space-y-3">
                <button className="flex w-full items-center gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-left transition hover:border-indigo-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                    👥
                  </span>

                  <div>
                    <p className="text-sm font-medium">
                      Manage Students
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      View and manage student accounts
                    </p>
                  </div>
                </button>

                <button className="flex w-full items-center gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-left transition hover:border-indigo-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                    ✓
                  </span>

                  <div>
                    <p className="text-sm font-medium">
                      Manage Verifiers
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Approve and manage verifiers
                    </p>
                  </div>
                </button>

                <button className="flex w-full items-center gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-left transition hover:border-indigo-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10">
                    ▣
                  </span>

                  <div>
                    <p className="text-sm font-medium">
                      Credential Management
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Review credential records
                    </p>
                  </div>
                </button>

                <button className="flex w-full items-center gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-left transition hover:border-indigo-500/30">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800">
                    ⚙
                  </span>

                  <div>
                    <p className="text-sm font-medium">
                      System Settings
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Configure platform settings
                    </p>
                  </div>
                </button>
              </div>
            </section>
          </div>

          {/* Security banner */}
          <section className="mt-6 rounded-2xl border border-indigo-500/10 bg-indigo-500/5 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10">
                  🔐
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    Administrative Control Center
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    All administrative actions should be performed by
                    authorized personnel and are recorded in the platform
                    activity logs.
                  </p>
                </div>
              </div>

              <span className="whitespace-nowrap text-xs text-emerald-400">
                ● System Secure
              </span>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;