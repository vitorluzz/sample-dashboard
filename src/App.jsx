import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { TrendingUp, Users, DollarSign, ShoppingCart, Eye, Download } from 'lucide-react';

const SampleDashboard = () => {
  const [timeRange, setTimeRange] = useState('month');

  // Dados de exemplo - Vendas por mês
  const salesData = [
    { month: 'Jan', sales: 4000, revenue: 24000, profit: 2400 },
    { month: 'Feb', sales: 3000, revenue: 18000, profit: 1398 },
    { month: 'Mar', sales: 2000, revenue: 12000, profit: 1800 },
    { month: 'Apr', sales: 2780, revenue: 16668, profit: 1864 },
    { month: 'May', sales: 1890, revenue: 11340, profit: 1571 },
    { month: 'Jun', sales: 2390, revenue: 14340, profit: 2210 },
    { month: 'Jul', sales: 3490, revenue: 20940, profit: 2929 },
  ];

  // Dados de exemplo - Produtos
  const productData = [
    { name: 'Produto A', value: 35, sales: 2800 },
    { name: 'Produto B', value: 25, sales: 2000 },
    { name: 'Produto C', value: 20, sales: 1600 },
    { name: 'Produto D', value: 20, sales: 1600 },
  ];

  // Dados de exemplo - Visitantes por dia
  const visitorsData = [
    { day: 'Mon', visitors: 4000, sessions: 2400 },
    { day: 'Tue', visitors: 3000, sessions: 1398 },
    { day: 'Wed', visitors: 2000, sessions: 9800 },
    { day: 'Thu', visitors: 2780, sessions: 3908 },
    { day: 'Fri', visitors: 1890, sessions: 4800 },
    { day: 'Sat', visitors: 2390, sessions: 3800 },
    { day: 'Sun', visitors: 3490, sessions: 4300 },
  ];

  // KPIs
  const kpis = [
    { label: 'Total Revenue', value: '$142.3K', change: '+12.5%', icon: DollarSign, color: 'bg-blue-500' },
    { label: 'Total Orders', value: '1,249', change: '+8.2%', icon: ShoppingCart, color: 'bg-green-500' },
    { label: 'Total Users', value: '12.4K', change: '+3.1%', icon: Users, color: 'bg-purple-500' },
    { label: 'Page Views', value: '89.2K', change: '+18.3%', icon: Eye, color: 'bg-orange-500' },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Sample Dashboard</h1>
            <p className="text-slate-400">Bem-vindo ao seu painel de análise de dados</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
            <Download size={20} />
            Exportar
          </button>
        </div>

        {/* Time Range Selector */}
        <div className="flex gap-2">
          {['week', 'month', 'year'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg transition ${
                timeRange === range
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-slate-600 transition">
              <div className="flex justify-between items-start mb-4">
                <div className={`${kpi.color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
                <span className="text-green-400 text-sm font-semibold">{kpi.change}</span>
              </div>
              <p className="text-slate-400 text-sm mb-1">{kpi.label}</p>
              <p className="text-2xl font-bold text-white">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Line Chart - Vendas */}
        <div className="lg:col-span-2 bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-blue-400" />
            Vendas e Receita
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Produtos */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-lg font-bold text-white mb-4">Distribuição de Produtos</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={productData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {productData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart - Visitantes */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-lg font-bold text-white mb-4">Visitantes por Dia</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={visitorsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Legend />
              <Bar dataKey="visitors" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              <Bar dataKey="sessions" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Area Chart - Lucro */}
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <h2 className="text-lg font-bold text-white mb-4">Tendência de Lucro</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Area 
                type="monotone" 
                dataKey="profit" 
                stroke="#10b981" 
                fillOpacity={1} 
                fill="url(#colorProfit)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-slate-500 text-sm">
        <p>Sample Dashboard © 2025 - Todos os direitos reservados</p>
      </div>
    </div>
  );
};

export default SampleDashboard;