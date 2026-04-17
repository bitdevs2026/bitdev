import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Calendar as CalendarIcon
} from 'lucide-react'; // Installez lucide-react pour les icônes

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState('');
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(new Date().toLocaleDateString('fr-FR', options));
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      const data = await response.json();
      if (data.token) {
        setIsLoggedIn(true);
        setUser(data.username || 'Étudiant');
        localStorage.setItem('token', data.token);
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Erreur: Vérifie que ton Backend est lancé sur le port 5000");
    }
  };

  // --- COMPOSANT : LOGIN ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-slate-200">
          <div className="text-center mb-10">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-200">
              <span className="text-white text-2xl font-black">BD</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 italic">BitDevs<span className="text-blue-600">.</span></h2>
            <p className="text-slate-400 mt-2">Accédez à votre espace de formation</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="email" 
              placeholder="Email professionnel"
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={e => setCredentials({...credentials, email: e.target.value})} 
            />
            <input 
              type="password" 
              placeholder="Mot de passe"
              className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={e => setCredentials({...credentials, password: e.target.value})} 
            />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all transform active:scale-95">
              Se connecter
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- COMPOSANT : DASHBOARD PRO ---
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      
      {/* 1. SIDEBAR À GAUCHE */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-8">
          <h2 className="text-2xl font-black text-blue-600">BitDevs<span className="text-slate-400">.</span></h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <NavItem icon={<LayoutDashboard size={20}/>} label="Tableau de bord" active />
          <NavItem icon={<BookOpen size={20}/>} label="Cours & Ressources" />
          <NavItem icon={<Users size={20}/>} label="Communauté" />
          <NavItem icon={<Settings size={20}/>} label="Paramètres" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="flex items-center gap-3 w-full px-4 py-3 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all"
          >
            <LogOut size={20} />
            <span className="font-semibold">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* 2. CONTENU DROIT */}
      <div className="flex-1 flex flex-col">
        
        {/* HEADER */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-2xl w-96">
            <Search size={18} className="text-slate-400" />
            <input type="text" placeholder="Rechercher un projet..." className="bg-transparent outline-none text-sm w-full" />
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-slate-800">Bienvenue, {user} 👋</p>
              <p className="text-xs text-slate-400 flex items-center gap-1 justify-end">
                <CalendarIcon size={12} /> {currentDate}
              </p>
            </div>
            <button className="relative p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-all">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 bg-blue-100 rounded-full border-2 border-blue-500 flex items-center justify-center font-bold text-blue-600">
              {user.charAt(0)}
            </div>
          </div>
        </header>

        {/* MAIN BODY */}
        <main className="p-8 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-800">Vue d'ensemble</h1>
            <p className="text-slate-500">Suivez votre progression dans le programme BitDevs.</p>
          </div>

          {/* STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard title="Projets Complétés" value="12" color="bg-blue-600" />
            <StatCard title="Heures de Code" value="148h" color="bg-indigo-600" />
            <StatCard title="Score Technique" value="94%" color="bg-emerald-600" />
          </div>

          {/* WORK AREA */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm min-h-[400px]">
            <h3 className="text-xl font-bold mb-4">Dernières activités</h3>
            <div className="flex flex-col items-center justify-center h-64 text-slate-300">
              <BookOpen size={48} className="mb-4 opacity-20" />
              <p>Aucune activité récente. Commencez par ajouter une ressource !</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// --- SOUS-COMPOSANTS POUR LA CLARTÉ ---

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
      active ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'
    }`}>
      {icon}
      <span className="font-semibold">{label}</span>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
      <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
        <LayoutDashboard size={24} />
      </div>
      <div>
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <p className="text-2xl font-black text-slate-800">{value}</p>
      </div>
    </div>
  );
}

export default App;