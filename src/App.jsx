import { NavLink, Route, Routes } from 'react-router-dom'
import { useState } from 'react'

const pages = [
  { path: '/', label: 'Home', title: 'Homepage / Main Portal' },
  { path: '/services', label: 'Hub', title: 'Online Services Hub' },
  { path: '/login', label: 'Login', title: 'Member Portal Login' },
  { path: '/register', label: 'Register', title: 'Member Portal Registration' },
  { path: '/contributions', label: 'Contributions', title: 'Contribution Inquiry Dashboard' },
  { path: '/benefits', label: 'Benefits', title: 'Benefits / Case Rates Search' },
]

function App() {
  return (
    <div className="screen-shell">
      <Routes>
        <Route path="/" element={<MainFrame><HomePage /></MainFrame>} />
        <Route path="/services" element={<MainFrame><ServicesPage /></MainFrame>} />
        <Route path="/login" element={<MainFrame><LoginPage /></MainFrame>} />
        <Route path="/register" element={<MainFrame><RegisterPage /></MainFrame>} />
        <Route path="/contributions" element={<MainFrame><ContributionsPage /></MainFrame>} />
        <Route path="/benefits" element={<MainFrame><BenefitsPage /></MainFrame>} />
      </Routes>
    </div>
  )
}

function MainFrame({ children }) {
  return (
    <div>
      <div className="topband" />
      <div className="mx-auto max-w-[1400px] px-5 py-7 lg:px-8">
        <div className="content-card overflow-hidden">
          <div className="border-b border-slate-200 bg-white px-6 py-5 lg:px-9">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-philgreen-700">PhilHealth Website</p>
                <h1 className="mt-1 text-3xl font-bold text-slate-900 lg:text-[2.15rem]">Member Services Prototype</h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                  A working PhilHealth-style prototype focused on common member tasks, service clarity, and cleaner desktop navigation.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {pages.map((page) => (
                  <NavLink
                    key={page.path}
                    to={page.path}
                    className={({ isActive }) => `pill-tab ${isActive ? 'pill-tab-active' : ''}`}
                  >
                    {page.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>

          <div className="min-h-[860px] bg-[#f8fbf9] px-6 py-6 lg:px-9 lg:py-8">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-philgreen-700">PhilHealth</p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">{title}</h2>
      <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-600">{subtitle}</p>
    </div>
  )
}

function HeaderBar() {
  return (
    <div className="rounded-[24px] border border-philgreen-200 bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-philgreen-700 text-lg font-bold text-white">P</div>
          <div>
            <p className="text-lg font-bold text-philgreen-800">PhilHealth</p>
            <p className="text-xs text-slate-500">National Health Insurance Program</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-2 text-sm font-medium text-slate-600">
          {['Membership', 'Benefits', 'Contributions', 'Providers', 'News'].map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-4 py-2">{item}</span>
          ))}
        </nav>
      </div>
    </div>
  )
}

function HomePage() {
  return (
    <div>
      <SectionTitle
        title="PhilHealth Homepage / Main Portal"
        subtitle="Service-first homepage with search-led entry, stronger quick actions, and clearer access to common member tasks."
      />
      <HeaderBar />

      <div className="mt-5 rounded-[28px] bg-gradient-to-r from-philgreen-700 to-philgreen-600 p-8 text-white shadow-soft hero-grid">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white/80">Fast access to online services</p>
          <h3 className="mt-3 text-4xl font-bold leading-tight">Health coverage information, online services, and support in one place</h3>
          <p className="mt-4 text-sm leading-7 text-white/85">
            Members can quickly sign in, check contributions, search benefits, and access guides from the homepage.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-philgreen-800">Go to Member Portal</button>
            <button className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white">Find Nearby Offices</button>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[24px] border border-philgreen-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row">
          <input className="input-ui flex-1" placeholder="Search services or guides" />
          <button className="rounded-xl bg-philgreen-700 px-5 py-3 text-sm font-semibold text-white">Search</button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ['Membership', 'Register, update records, and review profile details.'],
          ['Contribution Inquiry', 'View posted payments, employer entries, and history.'],
          ['Benefits Search', 'Check case rates and covered procedures.'],
          ['Support Center', 'Reach FAQs, contact channels, and service guides.'],
          ['News & Advisories', 'Official announcements and latest updates.'],
          ['Find Nearby Offices', 'Locate branches and accredited service offices.'],
          ['Downloads', 'Forms, circulars, and service documents.'],
          ['Quick Help', 'Emergency help links and common user actions.'],
        ].map(([title, text]) => (
          <div key={title} className="service-card min-h-[150px]">
            <div className="mb-4 h-14 w-14 rounded-2xl bg-philgreen-100" />
            <p className="text-base font-semibold text-slate-900">{title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function ServicesPage() {
  return (
    <div>
      <SectionTitle
        title="Online Services Hub"
        subtitle="Grouped category tiles reduce scanning time and help users start a task with fewer clicks."
      />
      <HeaderBar />
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[
          ['Membership', ['Update member data', 'Print MDR', 'Check eligibility']],
          ['Registration', ['Create account', 'Recover access', 'Verify identity']],
          ['Benefits', ['Search case rates', 'View packages', 'Provider lookup']],
          ['Contributions', ['History and posting', 'Employer records', 'Statements']],
          ['Payments', ['Online payment', 'Payment channels', 'Receipts']],
          ['Claims', ['Claims tracking', 'Status updates', 'Guidelines']],
          ['Downloads', ['Forms and templates', 'Circulars', 'Reference files']],
          ['Help & Support', ['FAQs', 'Branch locator', 'Contact us']],
        ].map(([title, items]) => (
          <div key={title} className="rounded-[24px] border border-philgreen-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-philgreen-100" />
              <div>
                <p className="text-lg font-semibold text-slate-900">{title}</p>
                <p className="text-sm text-slate-500">Service category</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {items.map((item) => (
                <div key={item} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">{item}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-[24px] border border-philgreen-200 bg-philgreen-50 px-5 py-4 text-sm font-medium text-philgreen-800">
        Recommended next actions: renew membership record • review posted contributions • search benefit coverage
      </div>
    </div>
  )
}

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <div>
      <SectionTitle
        title="Member Portal Login"
        subtitle="Security-focused sign-in screen with a simpler form flow and an approachable welcome panel."
      />
      <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[30px] bg-gradient-to-br from-philgreen-700 to-philgreen-900 p-8 text-white shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-white/75">Protected portal</p>
          <h3 className="mt-4 text-4xl font-bold">Welcome back</h3>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/85">
            Access your contribution records, membership details, and benefit tools through the secured member portal.
          </p>
          <div className="mt-8 rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-sm font-semibold">Security reminders</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-white/85">
              <li>Use your registered PhilHealth ID number.</li>
              <li>Keep your password private and updated.</li>
              <li>Use official support channels for account issues.</li>
            </ul>
          </div>
        </div>

        <div className="rounded-[30px] border border-philgreen-200 bg-white p-7 shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-[0.26em] text-philgreen-700">Log in</p>
          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">PhilHealth ID Number</label>
              <input className="input-ui" defaultValue="12-345678901-2" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
              <input className="input-ui" type={showPassword ? 'text' : 'password'} defaultValue="secret123" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <button onClick={() => setShowPassword((v) => !v)} className="font-medium text-philgreen-700">
                {showPassword ? 'Hide password' : 'Show password'}
              </button>
              <a className="font-medium text-philgreen-700" href="#">Forgot password?</a>
            </div>
            <button className="w-full rounded-xl bg-philgreen-700 px-5 py-3 text-sm font-semibold text-white">Sign in</button>
            <button className="w-full rounded-xl border border-philgreen-200 bg-philgreen-50 px-5 py-3 text-sm font-semibold text-philgreen-800">Create account</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function RegisterPage() {
  return (
    <div>
      <SectionTitle
        title="Member Portal Registration"
        subtitle="Grouped identity, contact, and credential fields improve scanability for new users."
      />
      <div className="rounded-[30px] border border-philgreen-200 bg-white p-7 shadow-panel">
        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <p className="text-lg font-semibold text-slate-900">Basic information</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Input label="First Name" defaultValue="Juan" />
              <Input label="Middle Name" defaultValue="Dela" />
              <Input label="Last Name" defaultValue="Cruz" />
              <Input label="Member ID Number" defaultValue="12-345..." />
              <Input label="Birthdate" defaultValue="01/24/90" />
              <Input label="Sex" defaultValue="Female" />
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <p className="text-lg font-semibold text-slate-900">Contact & Security</p>
            <div className="mt-5 grid gap-4">
              <Input label="Mobile Number" defaultValue="0917 000 1234" />
              <Input label="Email Address" defaultValue="juan@example.com" />
              <Input label="Create Password" defaultValue="password123" type="password" />
              <Input label="Confirm Password" defaultValue="password123" type="password" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700">Save for later</button>
          <button className="rounded-xl bg-philgreen-700 px-5 py-3 text-sm font-semibold text-white">Create account</button>
        </div>
      </div>
    </div>
  )
}

function Input({ label, defaultValue, type = 'text' }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">{label}</label>
      <input className="input-ui" defaultValue={defaultValue} type={type} />
    </div>
  )
}

function ContributionsPage() {
  const [year, setYear] = useState('2025')
  const rows = [
    ['Jan 2025', 'EE', '₱ 450', 'ABC Corp', 'Posted', 'Complete'],
    ['Feb 2025', 'EE', '₱ 450', 'ABC Corp', 'Posted', 'Complete'],
    ['Mar 2025', 'EE', '₱ 450', 'ABC Corp', 'Posted', 'Complete'],
    ['Apr 2025', 'EE', '₱ 450', 'ABC Corp', 'Posted', 'Complete'],
    ['May 2025', 'EE', '₱ 450', 'ABC Corp', 'Posted', 'Complete'],
  ]

  return (
    <div>
      <SectionTitle
        title="Contribution Inquiry Dashboard"
        subtitle="Clean summary cards, filter controls, and an export-ready records table for contribution review."
      />
      <HeaderBar />
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ['Total Posted', '₱ 18,240'],
          ['Months Paid', '24'],
          ['Latest Employer', 'ABC Corp'],
          ['Status', 'Up to date'],
        ].map(([title, value]) => (
          <div key={title} className="metric-card">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="mt-3 text-2xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-[24px] border border-philgreen-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 xl:grid-cols-[180px_220px_1fr_auto_auto]">
          <select className="input-ui" value={year} onChange={(e) => setYear(e.target.value)}>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
          </select>
          <input className="input-ui" defaultValue="Employed" />
          <input className="input-ui" defaultValue="ABC Corp" />
          <button className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700">Apply filters</button>
          <button className="rounded-xl bg-philgreen-700 px-5 py-3 text-sm font-semibold text-white">Export CSV</button>
        </div>

        <div className="mt-5 overflow-hidden rounded-[20px] border border-slate-200">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-philgreen-50 text-left text-slate-700">
              <tr>
                {['Period', 'Type', 'Premium', 'Employer', 'Status', 'Remarks'].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="border-t border-slate-200 bg-white even:bg-slate-50/60">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3 text-slate-600">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function BenefitsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', 'Medical', 'Surgical', 'Maternity', 'Dialysis']
  const results = [
    ['Case rate package – Pneumonia Moderate Risk', 'Covered amount: ₱ 15,000'],
    ['Case rate package – Dengue I', 'Covered amount: ₱ 10,000'],
    ['Case rate package – Normal Spontaneous Delivery', 'Covered amount: ₱ 8,000'],
  ]

  return (
    <div>
      <SectionTitle
        title="Benefits / Case Rates Search"
        subtitle="Search with filters, category tabs, and support content so users can find benefit coverage more confidently."
      />
      <HeaderBar />
      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`pill-tab ${selectedCategory === cat ? 'pill-tab-active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-[24px] border border-philgreen-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
            <input className="input-ui" defaultValue="Search case rates, packages, or procedures" />
            <button className="rounded-xl bg-philgreen-700 px-5 py-3 text-sm font-semibold text-white">Search</button>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <Input label="Coverage Type" defaultValue="Inpatient" />
            <Input label="Category" defaultValue={selectedCategory} />
            <Input label="Keyword" defaultValue="Pneumonia" />
          </div>

          <div className="mt-5 flex gap-3">
            <button className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700">Reset</button>
            <button className="rounded-xl bg-philgreen-700 px-5 py-3 text-sm font-semibold text-white">Apply</button>
          </div>

          <div className="mt-6 space-y-4">
            {results.map(([title, amount]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-base font-semibold text-slate-900">{title}</p>
                <p className="mt-2 text-sm text-slate-600">{amount}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-philgreen-200 bg-white p-5 shadow-sm">
          <p className="text-lg font-semibold text-slate-900">Help & Filters</p>
          <div className="mt-5 space-y-3">
            {['Popular searches', 'Case rate glossary', 'Provider eligibility', 'Download guide'].map((item) => (
              <div key={item} className="rounded-xl bg-philgreen-50 px-4 py-3 text-sm font-medium text-philgreen-800">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
