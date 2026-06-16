import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaShieldAlt, FaUsers, FaUserShield, FaDollarSign,
  FaCalendarAlt, FaChartLine, FaSignOutAlt, FaPlus,
  FaSearch, FaCheck, FaTimes, FaMapMarkerAlt, FaFileInvoice,
  FaCircle, FaFileDownload, FaClock
} from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts'

// Mock Data
const initialBookings = [
  { id: 'BG-1092', name: 'Rajesh Malhotra', service: 'Executive Protection', date: '2026-06-18', time: '10:00', status: 'Pending', guards: 2, amount: 25000, location: 'South Delhi, Delhi' },
  { id: 'BG-1091', name: 'Ravi Teja', service: 'Event Security', date: '2026-06-20', time: '18:00', status: 'Approved', guards: 12, amount: 85000, location: 'Gachibowli, Hyderabad' },
  { id: 'BG-1090', name: 'Priya Sen', service: 'Bodyguards', date: '2026-06-16', time: '14:30', status: 'Active', guards: 1, amount: 15000, location: 'Bandra, Mumbai' },
  { id: 'BG-1089', name: 'TechCorp India', service: 'Corporate Security', date: '2026-06-15', time: '09:00', status: 'Completed', guards: 5, amount: 120000, location: 'Whitefield, Bangalore' },
  { id: 'BG-1088', name: 'JW Marriott', service: 'Security Teams', date: '2026-06-14', time: '00:00', status: 'Completed', guards: 8, amount: 95000, location: 'Aerocity, Delhi' },
  { id: 'BG-1087', name: 'Anita Desai', service: 'Residential Security', date: '2026-06-12', time: '08:00', status: 'Cancelled', guards: 1, amount: 30000, location: 'Alipore, Kolkata' }
]

const initialGuards = [
  { id: 'G-201', name: 'Vikram Singh', service: 'Executive Protection', rating: 4.9, status: 'On Duty', phone: '+91 99887 76655' },
  { id: 'G-202', name: 'Manpreet Singh', service: 'Bodyguards', rating: 4.8, status: 'Active', phone: '+91 99776 65544' },
  { id: 'G-203', name: 'Amit Pathak', service: 'Event Security', rating: 4.7, status: 'Active', phone: '+91 99665 54433' },
  { id: 'G-204', name: 'Sunil Shetty', service: 'Corporate Security', rating: 4.9, status: 'On Duty', phone: '+91 99554 43322' },
  { id: 'G-205', name: 'Karan Thapar', service: 'Residential Security', rating: 4.6, status: 'Offline', phone: '+91 99443 32211' }
]

const initialCustomers = [
  { id: 'C-501', name: 'Rajesh Malhotra', email: 'rajesh@malhotra.com', bookings: 3, status: 'Active' },
  { id: 'C-502', name: 'Ravi Teja', email: 'ravi.teja@yahoo.com', bookings: 5, status: 'Active' },
  { id: 'C-503', name: 'Priya Sen', email: 'priya.sen@gmail.com', bookings: 1, status: 'Active' },
  { id: 'C-504', name: 'TechCorp India', email: 'security@techcorp.in', bookings: 8, status: 'Active' },
  { id: 'C-505', name: 'JW Marriott', email: 'ops.delhi@marriott.com', bookings: 12, status: 'Active' }
]

const revenueData = [
  { name: 'Jan', revenue: 450000 },
  { name: 'Feb', revenue: 580000 },
  { name: 'Mar', revenue: 620000 },
  { name: 'Apr', revenue: 780000 },
  { name: 'May', revenue: 910000 },
  { name: 'Jun', revenue: 1150000 }
]

const serviceTypeDistribution = [
  { name: 'Bodyguards', value: 35 },
  { name: 'Event Security', value: 25 },
  { name: 'Corporate', value: 20 },
  { name: 'Executive Protection', value: 12 },
  { name: 'Others', value: 8 }
]

const COLORS = ['#D4AF37', '#F5D060', '#B8960C', '#8A6D07', '#5C4803']

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [bookings, setBookings] = useState(initialBookings)
  const [guards, setGuards] = useState(initialGuards)
  const [customers, setCustomers] = useState(initialCustomers)
  const [bookingFilter, setBookingFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBookingForInvoice, setSelectedBookingForInvoice] = useState(null)
  
  // Guard adding modal state
  const [showAddGuardModal, setShowAddGuardModal] = useState(false)
  const [newGuard, setNewGuard] = useState({ name: '', service: 'Bodyguards', phone: '', rating: 5.0, status: 'Active' })

  const navigate = useNavigate()

  // Booking Actions
  const handleBookingStatus = (id, nextStatus) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: nextStatus } : b))
  }

  // Guard Actions
  const handleAddGuard = (e) => {
    e.preventDefault()
    if (!newGuard.name || !newGuard.phone) return
    const id = `G-${200 + guards.length + 1}`
    setGuards(prev => [...prev, { id, ...newGuard }])
    setShowAddGuardModal(false)
    setNewGuard({ name: '', service: 'Bodyguards', phone: '', rating: 5.0, status: 'Active' })
  }

  // Filter & Search Logics
  const filteredBookings = bookings.filter(b => {
    const matchesFilter = bookingFilter === 'All' || b.status === bookingFilter
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.service.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleLogout = () => {
    navigate('/login')
  }

  // Quick stats calculation
  const totalRevenue = bookings.reduce((sum, b) => b.status === 'Completed' || b.status === 'Active' || b.status === 'Approved' ? sum + b.amount : sum, 0)
  const activeGuardsCount = guards.filter(g => g.status === 'On Duty' || g.status === 'Active').length
  const totalBookingsCount = bookings.length

  return (
    <div className="min-h-screen bg-bg-primary text-white flex">
      {/* Sidebar */}
      <aside className="dashboard-sidebar hidden md:flex flex-col p-6 gap-8">
        <Link to="/" className="flex items-center gap-2.5">
          <FaShieldAlt className="text-gold text-3xl" />
          <div className="flex flex-col">
            <span className="text-gradient-gold font-heading font-extrabold text-xl tracking-wider leading-none">
              GUARDX
            </span>
            <span className="text-text-muted text-[0.55rem] tracking-[0.25em] uppercase font-medium">
              ADMIN PANEL
            </span>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className="flex flex-col gap-2 flex-1">
          {[
            { id: 'overview', label: 'Overview & Analytics', icon: <FaChartLine /> },
            { id: 'bookings', label: 'Manage Bookings', icon: <FaCalendarAlt /> },
            { id: 'guards', label: 'Guard Management', icon: <FaUserShield /> },
            { id: 'customers', label: 'Customer Management', icon: <FaUsers /> },
            { id: 'reports', label: 'Reports', icon: <FaFileInvoice /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setSelectedBookingForInvoice(null)
              }}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 font-heading text-sm font-semibold cursor-pointer ${
                activeTab === item.id
                  ? 'bg-gradient-gold text-bg-primary shadow-lg shadow-gold/20'
                  : 'text-text-secondary hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer / Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 rounded-xl text-danger hover:bg-danger/10 transition-colors font-heading text-sm font-semibold mt-auto cursor-pointer"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-content flex flex-col gap-8 flex-1 overflow-x-hidden">
        {/* Top Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/10">
          <div>
            <h1 className="font-heading font-bold text-3xl text-gradient-gold">
              {activeTab === 'overview' && 'Executive Overview'}
              {activeTab === 'bookings' && 'Bookings Management'}
              {activeTab === 'guards' && 'Guard Command'}
              {activeTab === 'customers' && 'Customer Command'}
              {activeTab === 'reports' && 'Corporate Reports'}
            </h1>
            <p className="text-text-secondary text-sm mt-1">
              GUARDX Operational Management Center
            </p>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            {/* Search (only for tables) */}
            {['bookings', 'guards', 'customers'].includes(activeTab) && (
              <div className="relative flex-1 sm:w-64">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-gold pl-10 py-2 text-sm w-full"
                />
              </div>
            )}
            
            {/* Quick Action */}
            <button
              onClick={() => {
                if (activeTab === 'guards') {
                  setShowAddGuardModal(true)
                } else {
                  setActiveTab('bookings')
                }
              }}
              className="btn-gold text-xs px-4 py-2.5 flex items-center gap-2"
            >
              <FaPlus />
              {activeTab === 'guards' ? 'Add Guard' : 'Dispatch Squad'}
            </button>
          </div>
        </header>

        {/* Tab Panel Renderings */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-8">
            {/* Stats Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Earnings', val: `₹${totalRevenue.toLocaleString()}`, icon: <FaDollarSign />, color: 'from-gold/20' },
                { label: 'Total Security Bookings', val: totalBookingsCount, icon: <FaCalendarAlt />, color: 'from-blue-500/10' },
                { label: 'Squad Guards Deployment', val: activeGuardsCount, icon: <FaUserShield />, color: 'from-green-500/10' },
                { label: 'Corporate & VIP Clients', val: customers.length, icon: <FaUsers />, color: 'from-purple-500/10' }
              ].map((stat, i) => (
                <div key={i} className="stat-card flex items-center justify-between">
                  <div>
                    <span className="text-text-secondary text-xs uppercase tracking-wider">{stat.label}</span>
                    <h3 className="font-heading font-black text-2xl text-white mt-1">{stat.val}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/15 to-transparent border border-gold/20 flex items-center justify-center text-gold text-xl">
                    {stat.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Revenue Line Chart */}
              <div className="lg:col-span-2 glass rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="font-heading font-bold text-lg text-white">Revenue Growth Trend</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                      <XAxis dataKey="name" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip contentStyle={{ backgroundColor: '#161616', borderColor: '#D4AF37', borderRadius: '10px' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Service Type Donut Chart */}
              <div className="glass rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="font-heading font-bold text-lg text-white">Security Type Share</h3>
                <div className="h-80 w-full flex items-center justify-center relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={serviceTypeDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {serviceTypeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#161616', borderColor: '#D4AF37', borderRadius: '10px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Legend inside grid */}
                  <div className="absolute flex flex-col gap-1 text-[11px] left-4 bottom-4">
                    {serviceTypeDistribution.map((entry, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                        <span className="text-text-secondary">{entry.name} ({entry.value}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Bookings Panel */}
            <div className="glass rounded-2xl p-6 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 className="font-heading font-bold text-lg text-white">Latest High-Priority Dispatches</h3>
                <button onClick={() => setActiveTab('bookings')} className="text-gold hover:text-gold-light text-sm font-semibold transition-colors">
                  View All
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#111] text-text-secondary uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4 rounded-l-lg">ID</th>
                      <th className="py-3 px-4">Client Name</th>
                      <th className="py-3 px-4">Service Required</th>
                      <th className="py-3 px-4">Deployment Date</th>
                      <th className="py-3 px-4">Total Amount</th>
                      <th className="py-3 px-4 rounded-r-lg">Operational Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.slice(0, 4).map((b) => (
                      <tr key={b.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="py-4 px-4 font-mono text-gold font-bold">{b.id}</td>
                        <td className="py-4 px-4 font-semibold">{b.name}</td>
                        <td className="py-4 px-4 text-text-secondary">{b.service}</td>
                        <td className="py-4 px-4 font-mono text-text-secondary">{b.date}</td>
                        <td className="py-4 px-4 font-semibold text-gradient-gold">₹{b.amount.toLocaleString()}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            b.status === 'Completed' ? 'bg-success/20 text-success' :
                            b.status === 'Active' ? 'bg-blue-500/20 text-blue-400' :
                            b.status === 'Approved' ? 'bg-yellow-500/20 text-yellow-400' :
                            b.status === 'Cancelled' ? 'bg-danger/20 text-danger' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Manager */}
        {activeTab === 'bookings' && (
          <div className="flex flex-col gap-6">
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['All', 'Pending', 'Approved', 'Active', 'Completed', 'Cancelled'].map(f => (
                <button
                  key={f}
                  onClick={() => setBookingFilter(f)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider transition-all duration-300 font-heading cursor-pointer ${
                    bookingFilter === f
                      ? 'bg-gold text-bg-primary shadow-md shadow-gold/20'
                      : 'bg-bg-card hover:bg-white/5 text-text-secondary hover:text-white border border-white/5'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Bookings Table */}
            <div className="glass rounded-2xl p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#111] text-text-secondary uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4 rounded-l-lg">ID</th>
                      <th className="py-3 px-4">Client Name</th>
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4">Deploy Date/Time</th>
                      <th className="py-3 px-4">Guards</th>
                      <th className="py-3 px-4">Fee Amount</th>
                      <th className="py-3 px-4">Deployment Area</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 rounded-r-lg text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map((b) => (
                      <tr key={b.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="py-4 px-4 font-mono text-gold font-bold">{b.id}</td>
                        <td className="py-4 px-4 font-semibold">{b.name}</td>
                        <td className="py-4 px-4 text-text-secondary">{b.service}</td>
                        <td className="py-4 px-4 text-xs">
                          <div className="font-mono text-white">{b.date}</div>
                          <div className="text-text-muted flex items-center gap-1 mt-0.5"><FaClock className="text-[10px]" /> {b.time}</div>
                        </td>
                        <td className="py-4 px-4 text-center font-mono">{b.guards}</td>
                        <td className="py-4 px-4 font-semibold text-gradient-gold">₹{b.amount.toLocaleString()}</td>
                        <td className="py-4 px-4 text-text-secondary text-xs truncate max-w-[120px]"><FaMapMarkerAlt className="inline text-gold/60 mr-1" />{b.location}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            b.status === 'Completed' ? 'bg-success/20 text-success' :
                            b.status === 'Active' ? 'bg-blue-500/20 text-blue-400' :
                            b.status === 'Approved' ? 'bg-yellow-500/20 text-yellow-400' :
                            b.status === 'Cancelled' ? 'bg-danger/20 text-danger' :
                            'bg-gray-500/20 text-gray-400'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex justify-end gap-1.5">
                            {b.status === 'Pending' && (
                              <>
                                <button
                                  onClick={() => handleBookingStatus(b.id, 'Approved')}
                                  title="Approve Booking"
                                  className="w-8 h-8 rounded-lg bg-success/20 hover:bg-success/40 text-success flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <FaCheck className="text-xs" />
                                </button>
                                <button
                                  onClick={() => handleBookingStatus(b.id, 'Cancelled')}
                                  title="Cancel Booking"
                                  className="w-8 h-8 rounded-lg bg-danger/20 hover:bg-danger/40 text-danger flex items-center justify-center transition-colors cursor-pointer"
                                >
                                  <FaTimes className="text-xs" />
                                </button>
                              </>
                            )}
                            {b.status === 'Approved' && (
                              <button
                                onClick={() => handleBookingStatus(b.id, 'Active')}
                                className="px-2.5 py-1 text-xs rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
                              >
                                Deploy
                              </button>
                            )}
                            {b.status === 'Active' && (
                              <button
                                onClick={() => handleBookingStatus(b.id, 'Completed')}
                                className="px-2.5 py-1 text-xs rounded-lg bg-success text-white font-semibold hover:bg-success-dark transition-colors cursor-pointer"
                              >
                                Complete
                              </button>
                            )}
                            <button
                              onClick={() => setSelectedBookingForInvoice(b)}
                              title="Generate Invoice"
                              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-gold/20 text-gold hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <FaFileInvoice className="text-xs" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Invoice Modal Preview */}
            <AnimatePresence>
              {selectedBookingForInvoice && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
                  onClick={() => setSelectedBookingForInvoice(null)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-bg-card border border-gold/40 rounded-3xl p-8 max-w-xl w-full flex flex-col gap-6 relative shadow-2xl"
                  >
                    <button
                      onClick={() => setSelectedBookingForInvoice(null)}
                      className="absolute top-4 right-4 text-text-muted hover:text-white text-lg cursor-pointer"
                    >
                      <FaTimes />
                    </button>

                    {/* Invoice Header */}
                    <div className="flex justify-between items-start border-b border-white/10 pb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <FaShieldAlt className="text-gold text-2xl" />
                          <span className="text-gradient-gold font-heading font-extrabold text-lg tracking-wider">GUARDX</span>
                        </div>
                        <p className="text-text-muted text-xs">Security You Can Trust</p>
                      </div>
                      <div className="text-right">
                        <h4 className="font-heading font-bold text-white text-lg">INVOICE</h4>
                        <p className="font-mono text-gold text-sm font-semibold">{selectedBookingForInvoice.id}</p>
                        <p className="text-text-secondary text-xs mt-1">Date: {selectedBookingForInvoice.date}</p>
                      </div>
                    </div>

                    {/* Invoice Info */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-text-muted text-xs uppercase block">Billed To</span>
                        <span className="font-semibold text-white mt-1 block">{selectedBookingForInvoice.name}</span>
                        <span className="text-text-secondary text-xs block">{selectedBookingForInvoice.location}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-text-muted text-xs uppercase block">Service Package</span>
                        <span className="font-semibold text-white mt-1 block">{selectedBookingForInvoice.service}</span>
                        <span className="text-text-secondary text-xs block">{selectedBookingForInvoice.guards} Guard(s) Deploy</span>
                      </div>
                    </div>

                    {/* Items table */}
                    <div className="border-t border-b border-white/10 py-4 my-2 text-sm flex flex-col gap-3">
                      <div className="flex justify-between text-text-secondary">
                        <span>Elite Protection Personnel Base Charge</span>
                        <span className="font-mono text-white">₹{(selectedBookingForInvoice.amount * 0.85).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-text-secondary">
                        <span>Operations & Comm Dispatch Fee</span>
                        <span className="font-mono text-white">₹{(selectedBookingForInvoice.amount * 0.10).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-text-secondary">
                        <span>GST / Luxury Service Levy (5%)</span>
                        <span className="font-mono text-white">₹{(selectedBookingForInvoice.amount * 0.05).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-heading font-bold text-white">Total Amount</span>
                      <span className="font-heading font-black text-gradient-gold text-2xl">₹{selectedBookingForInvoice.amount.toLocaleString()}</span>
                    </div>

                    {/* Invoice Footer Actions */}
                    <div className="flex gap-4 mt-4">
                      <button
                        onClick={() => alert('Invoice Download Triggered')}
                        className="btn-gold flex-1 text-sm py-3 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <FaFileDownload />
                        Download PDF
                      </button>
                      <button
                        onClick={() => setSelectedBookingForInvoice(null)}
                        className="px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors text-sm font-semibold flex-1 cursor-pointer"
                      >
                        Close Preview
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Guard Management */}
        {activeTab === 'guards' && (
          <div className="flex flex-col gap-6">
            <div className="glass rounded-2xl p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#111] text-text-secondary uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4 rounded-l-lg">Guard ID</th>
                      <th className="py-3 px-4">Guard Name</th>
                      <th className="py-3 px-4">Specialization</th>
                      <th className="py-3 px-4">Contact Phone</th>
                      <th className="py-3 px-4 text-center">Score Rating</th>
                      <th className="py-3 px-4">Duty Status</th>
                      <th className="py-3 px-4 rounded-r-lg text-right">Action Operations</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guards.map((g) => (
                      <tr key={g.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="py-4 px-4 font-mono text-gold font-bold">{g.id}</td>
                        <td className="py-4 px-4 font-semibold">{g.name}</td>
                        <td className="py-4 px-4 text-text-secondary">{g.service}</td>
                        <td className="py-4 px-4 font-mono text-text-secondary">{g.phone}</td>
                        <td className="py-4 px-4 text-center font-semibold text-gradient-gold">⭐ {g.rating}</td>
                        <td className="py-4 px-4">
                          <span className={`flex items-center gap-2 text-xs font-semibold ${
                            g.status === 'On Duty' ? 'text-success' :
                            g.status === 'Active' ? 'text-blue-400' :
                            'text-text-muted'
                          }`}>
                            <FaCircle className="text-[8px] animate-pulse" />
                            {g.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button
                            onClick={() => {
                              const nextStatus = g.status === 'Offline' ? 'Active' : g.status === 'Active' ? 'On Duty' : 'Offline'
                              setGuards(prev => prev.map(item => item.id === g.id ? { ...item, status: nextStatus } : item))
                            }}
                            className="px-2.5 py-1 text-xs rounded-lg border border-gold/30 hover:border-gold hover:bg-gold/10 text-gold transition-colors cursor-pointer"
                          >
                            Toggle Status
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Add Guard Modal */}
            <AnimatePresence>
              {showAddGuardModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
                  onClick={() => setShowAddGuardModal(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-bg-card border border-gold/40 rounded-3xl p-8 max-w-md w-full flex flex-col gap-6 relative"
                  >
                    <button
                      onClick={() => setShowAddGuardModal(false)}
                      className="absolute top-4 right-4 text-text-muted hover:text-white text-lg cursor-pointer"
                    >
                      <FaTimes />
                    </button>

                    <h3 className="font-heading font-bold text-xl text-white">Register Elite Guard</h3>

                    <form onSubmit={handleAddGuard} className="flex flex-col gap-4">
                      <div>
                        <label className="block text-xs text-text-secondary uppercase mb-2 font-semibold">Guard Full Name</label>
                        <input
                          type="text"
                          required
                          value={newGuard.name}
                          onChange={(e) => setNewGuard({ ...newGuard, name: e.target.value })}
                          className="input-gold"
                          placeholder="Commander Singh"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-text-secondary uppercase mb-2 font-semibold">Specialization Service</label>
                        <select
                          value={newGuard.service}
                          onChange={(e) => setNewGuard({ ...newGuard, service: e.target.value })}
                          className="input-gold appearance-none bg-bg-card cursor-pointer"
                        >
                          <option value="Bodyguards" className="bg-bg-card">Bodyguards</option>
                          <option value="Event Security" className="bg-bg-card">Event Security</option>
                          <option value="Corporate Security" className="bg-bg-card">Corporate Security</option>
                          <option value="Executive Protection" className="bg-bg-card">Executive Protection</option>
                          <option value="Residential Security" className="bg-bg-card">Residential Security</option>
                          <option value="Security Teams" className="bg-bg-card">Security Teams</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-text-secondary uppercase mb-2 font-semibold">Contact Phone</label>
                        <input
                          type="tel"
                          required
                          value={newGuard.phone}
                          onChange={(e) => setNewGuard({ ...newGuard, phone: e.target.value })}
                          className="input-gold"
                          placeholder="+91 99001 12233"
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-gold w-full mt-4 py-3 cursor-pointer"
                      >
                        Enroll Officer
                      </button>
                    </form>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Customer Management */}
        {activeTab === 'customers' && (
          <div className="glass rounded-2xl p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111] text-text-secondary uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-lg">Customer ID</th>
                    <th className="py-3 px-4">Client Name</th>
                    <th className="py-3 px-4">Contact Email</th>
                    <th className="py-3 px-4 text-center">Total Deployments</th>
                    <th className="py-3 px-4">Customer Status</th>
                    <th className="py-3 px-4 rounded-r-lg text-right">Actions Operations</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((c) => (
                    <tr key={c.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="py-4 px-4 font-mono text-gold font-bold">{c.id}</td>
                      <td className="py-4 px-4 font-semibold">{c.name}</td>
                      <td className="py-4 px-4 text-text-secondary">{c.email}</td>
                      <td className="py-4 px-4 text-center font-mono">{c.bookings}</td>
                      <td className="py-4 px-4">
                        <span className="text-success flex items-center gap-1.5 text-xs font-semibold">
                          <FaCircle className="text-[8px]" />
                          {c.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => alert(`Operational contact sent to ${c.email}`)}
                          className="px-2.5 py-1 text-xs rounded-lg border border-white/10 hover:border-gold hover:text-gold transition-colors cursor-pointer"
                        >
                          Secure Message
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reports Panel */}
        {activeTab === 'reports' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass rounded-2xl p-6 flex flex-col gap-4">
                <h3 className="font-heading font-bold text-lg text-white">Monthly Revenue Breakdown</h3>
                <p className="text-xs text-text-secondary">Detailed analytics of corporate vs VIP clients billing</p>
                <div className="flex flex-col gap-3 mt-2">
                  {[
                    { month: 'June 2026', revenue: '₹1,150,000', bookings: '18 deployments', growth: '+26.4%' },
                    { month: 'May 2026', revenue: '₹910,000', bookings: '14 deployments', growth: '+16.7%' },
                    { month: 'April 2026', revenue: '₹780,000', bookings: '12 deployments', growth: '+25.8%' },
                    { month: 'March 2026', revenue: '₹620,000', bookings: '10 deployments', growth: '+6.9%' }
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2.5 border-b border-white/5 text-sm">
                      <div>
                        <span className="font-semibold text-white block">{row.month}</span>
                        <span className="text-text-muted text-xs font-mono">{row.bookings}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-gradient-gold block">{row.revenue}</span>
                        <span className="text-success text-xs font-semibold">{row.growth}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex flex-col gap-6">
                <h3 className="font-heading font-bold text-lg text-white">Strategic Security Reports</h3>
                <div className="flex flex-col gap-4">
                  {[
                    { title: 'Q2 Security Deployment Audit', date: '2026-06-15', size: '4.2 MB' },
                    { title: 'Guard Performance & Background Recertification', date: '2026-06-10', size: '8.9 MB' },
                    { title: 'Revenue & Payment Reconciliation Sheet', date: '2026-06-01', size: '1.5 MB' },
                    { title: 'Corporate Client Satisfaction Survey Results', date: '2026-05-28', size: '3.1 MB' }
                  ].map((report, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-white/2 hover:bg-white/5 border border-white/5 rounded-xl transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                          <FaFileInvoice />
                        </div>
                        <div>
                          <span className="font-semibold text-sm text-white block">{report.title}</span>
                          <span className="text-text-muted text-xs">Date: {report.date} | Size: {report.size}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => alert(`Downloading ${report.title}`)}
                        className="w-8 h-8 rounded-lg bg-gold/10 hover:bg-gold text-gold hover:text-bg-primary flex items-center justify-center transition-all cursor-pointer"
                      >
                        <FaFileDownload className="text-xs" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
