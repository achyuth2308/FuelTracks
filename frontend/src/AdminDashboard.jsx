import React, { useState } from 'react';
import {
  Home, UserPlus, MessageSquare, ClipboardList, Archive,
  Truck, Users, Network, BarChart3, Edit,
  UserCircle, LogOut, ChevronDown, Search, Calendar,
  Bell, ChevronRight, Globe, Menu
} from 'lucide-react';

export default function AdminDashboard({ username = 'FUELVIEW1', onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [filterType, setFilterType] = useState('Vehicles');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = {
    users: 499,
    groups: 468,
    vehicles: 1499
  };

  const licenses = [
    { name: 'Starter Plus', total: 0, used: 0, available: 0, color: 'from-blue-500 to-indigo-500' },
    { name: 'Starter', total: 488, used: 445, available: 43, color: 'from-cyan-500 to-blue-500' },
    { name: 'Basic', total: 513, used: 493, available: 20, color: 'from-emerald-500 to-teal-500' },
    { name: 'Advance', total: 2240, used: 2214, available: 26, color: 'from-purple-500 to-pink-500' },
    { name: 'Premium', total: 99, used: 99, available: 0, color: 'from-amber-500 to-orange-500' },
    { name: 'Premium Plus', total: 0, used: 0, available: 0, color: 'from-rose-500 to-red-500' },
    { name: 'Total Licences', total: 3340, used: 3251, available: 89, color: 'from-indigo-500 to-purple-600' }
  ];

  // EXACT VARIABLES AND ICONS FROM YOUR SCREENSHOT
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, hasArrow: false },
    { id: 'business', label: 'Business', icon: UserPlus, hasArrow: true },
    { id: 'billing', label: 'Billing', icon: MessageSquare, hasArrow: false },
    { id: 'audit', label: 'Audit', icon: ClipboardList, hasArrow: true },
    { id: 'archived-audit', label: 'Archived Audit', icon: ClipboardList, hasArrow: true },
    { id: 'vehicles', label: 'Vehicles', icon: Truck, hasArrow: true },
    { id: 'groups', label: 'Groups', icon: Network, hasArrow: true },
    { id: 'users', label: 'Users', icon: Users, hasArrow: true },
    { id: 'organizations', label: 'Organizations', icon: BarChart3, hasArrow: true },
    { id: 'login-customisation', label: 'Login Customization', icon: Edit, hasArrow: false },
    { id: 'my-profile', label: 'My Profile', icon: UserCircle, hasArrow: false },
  ];

  const handleSearchSubmit = (e) => e.preventDefault();

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex overflow-hidden font-sans">

      {/* ── Left Sidebar (Updated with your exact variables) ── */}
      <aside
        className={`${sidebarOpen ? 'w-64' : 'w-20'} shrink-0 bg-[#1a1f2e] border-r border-white/5 flex flex-col transition-all duration-300 relative z-20`}
      >
        {/* Sidebar Header */}
        <div className={`flex items-center ${sidebarOpen ? 'justify-between px-4' : 'justify-center'} py-4 border-b border-white/10 bg-blue-600 text-white h-16`}>
          {sidebarOpen && (
            <span className="text-base font-extrabold tracking-widest uppercase truncate">
              {username.toUpperCase()}
            </span>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white hover:bg-blue-700 p-1 rounded transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-2">
          {navItems.map(({ id, label, icon: Icon, hasArrow }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center ${sidebarOpen ? 'justify-between px-4' : 'justify-center'} py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
                title={!sidebarOpen ? label : ''}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`${sidebarOpen ? 'w-4 h-4' : 'w-6 h-6'} shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {sidebarOpen && <span>{label}</span>}
                </div>
                {sidebarOpen && hasArrow && (
                  <ChevronDown className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout at bottom */}
        <div className="border-t border-white/10 p-3">
          <button
            onClick={onLogout}
            className={`w-full flex items-center ${sidebarOpen ? 'gap-3 px-4' : 'justify-center'} py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200 text-sm font-medium`}
            title={!sidebarOpen ? 'Logout' : ''}
          >
            <LogOut className={`${sidebarOpen ? 'w-4 h-4' : 'w-6 h-6'} shrink-0`} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── Main Content (Original Glassmorphism Restored) ── */}
      <div className="flex-1 flex flex-col overflow-y-auto min-w-0">

        {/* Top Header */}
        <header className="h-16 w-full shrink-0 border-b border-white/5 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between gap-4 z-10 sticky top-0">
          <div className="flex items-center gap-4">

            {/* Search */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-900/50 border border-white/10 rounded-xl px-3 py-1.5 focus-within:border-blue-500/50 transition-colors w-72">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-transparent border-none text-slate-300 text-xs font-medium mr-2 focus:outline-none cursor-pointer pr-1"
              >
                <option value="Vehicles" className="bg-slate-900">Vehicles</option>
                <option value="Users" className="bg-slate-900">Users</option>
                <option value="Groups" className="bg-slate-900">Groups</option>
              </select>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-slate-500"
              />
              <button type="submit" className="text-slate-400 hover:text-white">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-2 bg-slate-900/40 border border-white/5 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-300">
              <Calendar className="w-4 h-4 text-blue-400" />
              <span>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <button className="relative p-2 rounded-xl border border-white/5 bg-slate-900/40 text-slate-400 hover:text-white transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-white/10">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center font-bold text-white text-xs uppercase">
                {username.substring(0, 2)}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-semibold text-white capitalize">{username}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 p-6 md:p-8 grid grid-cols-1 xl:grid-cols-4 gap-8">

          {/* Left Main Content (3 cols) */}
          <div className="xl:col-span-3 space-y-8">

            {/* Breadcrumbs + Title */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <span className="hover:text-slate-300 cursor-pointer">Home</span>
                <ChevronRight className="w-3 h-3" />
                <span className="hover:text-slate-300 cursor-pointer">Dashboard</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-blue-400 font-semibold">{username.toUpperCase()}</span>
              </div>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-extrabold tracking-tight text-white">Dashboard</h2>
                <div className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-400 uppercase tracking-wider">Connected</div>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { label: 'Users', value: stats.users, icon: Users, color: 'blue' },
                { label: 'Groups', value: stats.groups, icon: Network, color: 'purple' },
                { label: 'Vehicles', value: stats.vehicles, icon: Truck, color: 'cyan' },
              ].map(({ label, value, icon: Icon, color }) => (
                <div key={label} className={`backdrop-blur-md bg-slate-900/35 border border-white/10 hover:border-${color}-500/20 p-6 rounded-2xl flex items-center justify-between shadow-lg transition-all duration-300 group/card`}>
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
                    <p className="text-3xl font-extrabold text-white">{value.toLocaleString()}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-${color}-500/10 border border-${color}-500/20 text-${color}-400 flex items-center justify-center group-hover/card:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              ))}
            </div>

            {/* License Packages Panel */}
            <div className="backdrop-blur-md bg-slate-900/35 border border-white/5 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-wide uppercase">{username.toUpperCase()}</h3>
                  <a href="https://fueltracks.online" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-400 hover:text-blue-300 hover:underline mt-0.5 inline-block">
                    Website: fueltracks.online
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">License Manager</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {licenses.map((lic, index) => {
                  const usePercentage = lic.total > 0 ? Math.round((lic.used / lic.total) * 100) : 0;
                  const isTotal = lic.name === 'Total Licences';
                  return (
                    <div key={index} className={`relative p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between shadow-md ${isTotal ? 'bg-gradient-to-br from-blue-900/30 via-slate-900/50 to-purple-900/30 border-blue-500/20 hover:border-blue-500/40' : 'bg-slate-950/40 border-white/5 hover:border-slate-700'}`}>
                      <span className={`absolute top-0 left-5 right-5 h-[2px] bg-gradient-to-r ${lic.color} opacity-60 rounded-full`} />
                      <div className="space-y-1">
                        <p className={`text-xs font-bold uppercase tracking-wider ${isTotal ? 'text-blue-300' : 'text-slate-400'}`}>{lic.name}</p>
                        <p className="text-2xl font-extrabold text-white">{lic.total.toLocaleString()}</p>
                      </div>
                      <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-400">Used: <span className="text-white">{lic.used.toLocaleString()}</span></span>
                          <span className="text-slate-400">Available: <span className="text-white">{lic.available.toLocaleString()}</span></span>
                        </div>
                        {lic.total > 0 && (
                          <div className="space-y-1">
                            <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
                              <div className={`h-full rounded-full bg-gradient-to-r ${lic.color}`} style={{ width: `${usePercentage}%` }} />
                            </div>
                            <div className="text-[10px] text-right text-slate-500 font-bold">{usePercentage}% Used</div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Sidebar — Charts */}
          <div className="space-y-6">

            {/* User Growth Chart */}
            <div className="backdrop-blur-md bg-slate-900/35 border border-white/5 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">User Growth</p>
                  <p className="text-2xl font-extrabold text-white">{stats.users.toLocaleString()}</p>
                </div>
                <span className="text-[10px] font-bold bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-md border border-emerald-500/20">Weekly</span>
              </div>
              <div className="h-16 flex items-end gap-1 pt-2">
                {[45, 60, 35, 75, 50, 90, 65, 80, 55, 95, 70, 85].map((val, idx) => (
                  <div key={idx} className="flex-1 bg-slate-800 rounded-t-sm h-full relative group/bar">
                    <div className="absolute bottom-0 left-0 right-0 rounded-t-sm bg-gradient-to-t from-blue-600 to-cyan-400 group-hover/bar:opacity-80 transition-opacity" style={{ height: `${val}%` }} />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[9px] font-semibold text-slate-500 uppercase tracking-widest">
                <span>Jan</span><span>Jun</span><span>Dec</span>
              </div>
            </div>

            {/* Group Activity Chart */}
            <div className="backdrop-blur-md bg-slate-900/35 border border-white/5 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Group Activity</p>
                  <p className="text-2xl font-extrabold text-white">{stats.groups.toLocaleString()}</p>
                </div>
                <span className="text-[10px] font-bold bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded-md border border-cyan-500/20">Weekly</span>
              </div>
              <div className="h-16 flex items-end gap-1 pt-2">
                {[60, 45, 75, 55, 90, 70, 85, 50, 65, 80, 95, 75].map((val, idx) => (
                  <div key={idx} className="flex-1 bg-slate-800 rounded-t-sm h-full relative group/bar">
                    <div className="absolute bottom-0 left-0 right-0 rounded-t-sm bg-gradient-to-t from-purple-600 to-pink-500 group-hover/bar:opacity-80 transition-opacity" style={{ height: `${val}%` }} />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[9px] font-semibold text-slate-500 uppercase tracking-widest">
                <span>Jan</span><span>Jun</span><span>Dec</span>
              </div>
            </div>

            {/* Vehicle Distribution */}
            <div className="backdrop-blur-md bg-slate-900/35 border border-white/5 rounded-3xl p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-white uppercase tracking-wider">Vehicle Distribution</p>
                <Globe className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="h-24 bg-slate-950/60 rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06),transparent_70%)]" />
                <div className="w-4/5 h-4/5 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />
                <span className="absolute text-[10px] font-bold text-slate-500 tracking-wider uppercase">Active Nodes</span>
                <div className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-ping" />
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc] animate-pulse" />
                <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#fbbf24]" />
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Trucks', value: 61, color: 'bg-cyan-500' },
                  { label: 'Vans', value: 24, color: 'bg-purple-500' },
                  { label: 'Cars', value: 15, color: 'bg-amber-500' },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="text-white">{item.value}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950/60 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.color} opacity-80`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>

    </div>
  );
}
