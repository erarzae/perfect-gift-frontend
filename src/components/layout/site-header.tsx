
"use client";

import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  LogIn,
} from "lucide-react";

type PortalRole = "parent" | "staff";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [role, setRole] = useState<PortalRole>("parent");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const closeMenu = () => setMenuOpen(false);

  function handlePortalSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!userId.trim() || !password.trim()) {
      setMessage("Please enter your ID and password.");
      return;
    }

    setMessage(
      "Demo mode: portal authentication is not connected yet."
    );
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DDBFC4] bg-white">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">

          {/* School branding */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2"
            aria-label="Perfect Gift International Schools home"
            onClick={closeMenu}
          >
            <svg
              viewBox="0 0 134 155"
              className="h-12 w-11 shrink-0"
              aria-hidden="true"
            >
              <path
                d="M28 47Q64 33 100 47V100Q98 124 64 150Q30 124 28 100Z"
                fill="#FFFFFF"
              />
              <path
                d="M59.5 41h9.5v104l-5 4-4.5-4ZM30 75h68v10H30Z"
                fill="#F7BFD7"
              />
              <path
                d="M28 47Q64 33 100 47V100Q98 124 64 150Q30 124 28 100Z"
                fill="none"
                stroke="#17121A"
                strokeWidth="5.5"
              />
              <path
                d="M65 3 131 38 107 51V42Q65 24 22 41V48L1 36Z"
                fill="#17121A"
              />
              <g
                fill="#17121A"
                fontFamily="Poppins, sans-serif"
                fontSize="15"
                fontWeight="600"
                textAnchor="middle"
              >
                <text x="47" y="65">P</text>
                <text x="82" y="65">G</text>
                <text x="46" y="110">I</text>
                <text x="80" y="110">S</text>
              </g>
            </svg>

            <span className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold text-[#221826]">
                Perfect Gift
              </span>
              <span className="text-xs text-[#574146]">
                International Schools
              </span>
            </span>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {[
              ["Classes", "#stages"],
              ["Our School", "#about"],
              ["Admissions", "#admissions"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="nav-link text-sm font-semibold text-[#221826] hover:text-[#68002E]"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-2">

            <button
              type="button"
              onClick={() => setPortalOpen(true)}
              className="hidden items-center gap-2 rounded border border-[#68002E] px-3 py-2.5 text-sm font-semibold text-[#68002E] transition hover:bg-[#FFEFFF] sm:inline-flex"
            >
              <LogIn size={17} />
              <span>Parent & Staff Portal</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded bg-[#68002E] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8C1344] sm:px-5"
            >
              <span className="hidden sm:inline">
                Enquire About Admission
              </span>
              <span className="sm:hidden">Enquire</span>
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded border border-[#DDBFC4] text-[#68002E] lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col border-t border-[#DDBFC4] bg-white px-4 py-4 lg:hidden"
          >
            {[
              ["Classes", "#stages"],
              ["Our School", "#about"],
              ["Admissions", "#admissions"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="border-b border-[#DDBFC4]/60 py-3 font-semibold text-[#221826] hover:text-[#68002E]"
              >
                {label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                closeMenu();
                setPortalOpen(true);
              }}
              className="mt-4 flex items-center justify-center gap-2 rounded border border-[#68002E] py-3 font-semibold text-[#68002E]"
            >
              <LogIn size={18} />
              Parent & Staff Portal
            </button>
          </nav>
        )}
      </header>

      {/* Parent and Staff portal modal */}
      {portalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17121A]/70 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setPortalOpen(false);
              setMessage("");
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="portal-title"
            className="w-full max-w-md rounded-xl border border-[#DDBFC4] bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="portal-title"
                className="font-display text-2xl font-semibold text-[#221826]"
              >
                Parent & Staff Portal
              </h2>

              <button
                type="button"
                aria-label="Close portal"
                onClick={() => {
                  setPortalOpen(false);
                  setMessage("");
                }}
                className="rounded p-2 text-[#574146] hover:bg-[#FFEFFF]"
              >
                <X size={21} />
              </button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-1 rounded-lg bg-[#FFF7FB] p-1">
              <button
                type="button"
                onClick={() => {
                  setRole("parent");
                  setMessage("");
                }}
                className={`rounded-md py-2 text-sm font-semibold ${
                  role === "parent"
                    ? "bg-[#68002E] text-white"
                    : "text-[#574146]"
                }`}
              >
                Parent Login
              </button>

              <button
                type="button"
                onClick={() => {
                  setRole("staff");
                  setMessage("");
                }}
                className={`rounded-md py-2 text-sm font-semibold ${
                  role === "staff"
                    ? "bg-[#68002E] text-white"
                    : "text-[#574146]"
                }`}
              >
                Staff Login
              </button>
            </div>

            <form onSubmit={handlePortalSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="portal-user-id"
                  className="mb-1 block text-sm font-semibold text-[#221826]"
                >
                  User ID / Phone Number
                </label>

                <input
                  id="portal-user-id"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Enter your ID or phone"
                  className="w-full rounded-md border border-[#DDBFC4] px-3 py-3 outline-none focus:border-[#68002E] focus:ring-2 focus:ring-[#68002E]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-password"
                  className="mb-1 block text-sm font-semibold text-[#221826]"
                >
                  Password
                </label>

                <input
                  id="portal-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-[#DDBFC4] px-3 py-3 outline-none focus:border-[#68002E] focus:ring-2 focus:ring-[#68002E]/10"
                />
              </div>

              {message && (
                <p
                  role="alert"
                  className="rounded-md bg-[#FFEFFF] p-3 text-sm text-[#68002E]"
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-md bg-[#68002E] px-4 py-3 font-semibold text-white transition hover:bg-[#8C1344]"
              >
                Sign In to {role === "parent" ? "Parent" : "Staff"} Portal
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-[#574146]">
              Portal authentication will be connected when the backend is developed.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
