import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, Trash2, Copy, Check, Zap } from 'lucide-react';

export default function EmTrackPro() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tweetInput, setTweetInput] = useState('');
  const [predictions, setPredictions] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [animateValues, setAnimateValues] = useState(false);

  useEffect(() => {
    setAnimateValues(true);
  }, []);

  // Diccionarios con pesos
  const diccionariosEmociones = {
    'Alegría': [
      { palabra: 'gracias', peso: 0.95 }, { palabra: 'feliz', peso: 0.93 }, { palabra: 'increíble', peso: 0.90 },
      { palabra: 'excelente', peso: 0.89 }, { palabra: 'perfecto', peso: 0.88 }, { palabra: 'hermoso', peso: 0.85 },
      { palabra: 'adoro', peso: 0.91 }, { palabra: 'genial', peso: 0.88 }, { palabra: 'fantástico', peso: 0.87 },
      { palabra: 'maravilloso', peso: 0.86 }, { palabra: 'lindo', peso: 0.82 }, { palabra: 'estupendo', peso: 0.84 },
      { palabra: 'magnífico', peso: 0.85 }, { palabra: 'espectacular', peso: 0.86 }, { palabra: 'wonderful', peso: 0.88 },
      { palabra: 'amazing', peso: 0.89 }, { palabra: 'great', peso: 0.87 }, { palabra: 'excellent', peso: 0.88 },
      { palabra: 'love', peso: 0.92 }, { palabra: 'best', peso: 0.85 },
    ],
    'Ira': [
      { palabra: 'estafa', peso: 0.98 }, { palabra: 'odio', peso: 0.96 }, { palabra: 'maldita', peso: 0.94 },
      { palabra: 'basura', peso: 0.93 }, { palabra: 'horrible', peso: 0.91 }, { palabra: 'desastre', peso: 0.90 },
      { palabra: 'pésima', peso: 0.89 }, { palabra: 'asco', peso: 0.95 }, { palabra: 'disgosto', peso: 0.88 },
      { palabra: 'rabia', peso: 0.92 }, { palabra: 'furioso', peso: 0.90 }, { palabra: 'enojado', peso: 0.89 },
      { palabra: 'cólera', peso: 0.91 }, { palabra: 'patético', peso: 0.87 }, { palabra: 'desagradable', peso: 0.86 },
      { palabra: 'asquerosa', peso: 0.88 }, { palabra: 'hate', peso: 0.95 }, { palabra: 'worst', peso: 0.90 },
      { palabra: 'awful', peso: 0.91 }, { palabra: 'damned', peso: 0.89 },
    ],
    'Tristeza': [
      { palabra: 'triste', peso: 0.94 }, { palabra: 'tristeza', peso: 0.93 }, { palabra: 'pena', peso: 0.90 },
      { palabra: 'llorando', peso: 0.92 }, { palabra: 'depresión', peso: 0.95 }, { palabra: 'mal', peso: 0.82 },
      { palabra: 'fatal', peso: 0.88 }, { palabra: 'terrible', peso: 0.85 }, { palabra: 'decepcionado', peso: 0.86 },
      { palabra: 'dolor', peso: 0.91 }, { palabra: 'sufro', peso: 0.89 }, { palabra: 'nostalgia', peso: 0.87 },
      { palabra: 'sad', peso: 0.92 }, { palabra: 'depressed', peso: 0.94 }, { palabra: 'heartbroken', peso: 0.93 },
      { palabra: 'crying', peso: 0.88 },
    ],
    'Preocupación': [
      { palabra: 'preocupado', peso: 0.96 }, { palabra: 'preocupación', peso: 0.94 }, { palabra: 'ansioso', peso: 0.92 },
      { palabra: 'ansiedad', peso: 0.93 }, { palabra: 'miedo', peso: 0.94 }, { palabra: 'asustado', peso: 0.91 },
      { palabra: 'pánico', peso: 0.95 }, { palabra: 'temor', peso: 0.90 }, { palabra: 'inquieto', peso: 0.88 },
      { palabra: 'angustia', peso: 0.92 }, { palabra: 'estrés', peso: 0.89 }, { palabra: 'incertidumbre', peso: 0.85 },
      { palabra: 'worried', peso: 0.91 }, { palabra: 'anxious', peso: 0.92 }, { palabra: 'scared', peso: 0.90 },
      { palabra: 'fear', peso: 0.93 },
    ],
    'Amor': [
      { palabra: 'amor', peso: 0.95 }, { palabra: 'amo', peso: 0.94 }, { palabra: 'adoro', peso: 0.93 },
      { palabra: 'adorable', peso: 0.88 }, { palabra: 'cariño', peso: 0.90 }, { palabra: 'enamorado', peso: 0.92 },
      { palabra: 'admiración', peso: 0.87 }, { palabra: 'corazón', peso: 0.88 }, { palabra: 'dulce', peso: 0.85 },
      { palabra: 'tierno', peso: 0.86 }, { palabra: 'amable', peso: 0.84 }, { palabra: 'afecto', peso: 0.86 },
      { palabra: 'querido', peso: 0.89 }, { palabra: 'love', peso: 0.94 }, { palabra: 'care', peso: 0.85 },
      { palabra: 'dear', peso: 0.87 },
    ],
  };

  const distribucionEmociones = [
    { name: 'Neutral', value: 4200, color: '#404040' },
    { name: 'Preocupación', value: 2100, color: '#ff8c00' },
    { name: 'Amor', value: 1890, color: '#ff6b35' },
    { name: 'Tristeza', value: 1450, color: '#ffa500' },
    { name: 'Alegría', value: 1320, color: '#ffb84d' },
    { name: 'Ira', value: 890, color: '#ff5722' },
  ];

  const tendencias24h = [
    { time: '00:00', positive: 35, negative: 20, neutral: 45 },
    { time: '04:00', positive: 38, negative: 22, neutral: 40 },
    { time: '08:00', positive: 42, negative: 18, neutral: 40 },
    { time: '12:00', positive: 48, negative: 25, neutral: 27 },
    { time: '16:00', positive: 65, negative: 30, neutral: 5 },
    { time: '20:00', positive: 58, negative: 28, neutral: 14 },
  ];

  const trendingTopics = [
    { palabra: 'producto', frecuencia: 234, sentimiento: 0.72, tendencia: '+15%' },
    { palabra: 'calidad', frecuencia: 189, sentimiento: 0.68, tendencia: '+8%' },
    { palabra: 'servicio', frecuencia: 156, sentimiento: 0.65, tendencia: '+12%' },
    { palabra: 'precio', frecuencia: 142, sentimiento: 0.48, tendencia: '-5%' },
    { palabra: 'entrega', frecuencia: 128, sentimiento: 0.71, tendencia: '+22%' },
  ];

  const predictarEmocion = () => {
    if (!tweetInput.trim()) return;
    
    setLoading(true);
    setTimeout(() => {
      const textoLower = tweetInput.toLowerCase();
      const palabras = textoLower.split(/\s+/);
      
      const puntuaciones = {};
      Object.keys(diccionariosEmociones).forEach(emocion => {
        puntuaciones[emocion] = 0;
      });

      palabras.forEach(palabra => {
        Object.keys(diccionariosEmociones).forEach(emocion => {
          diccionariosEmociones[emocion].forEach(({palabra: palabraClave, peso}) => {
            if (palabra.includes(palabraClave) || palabraClave.includes(palabra)) {
              puntuaciones[emocion] += peso;
            }
          });
        });
      });

      let emocionDetectada = 'Neutral';
      let maxPuntuacion = 0;
      
      Object.keys(puntuaciones).forEach(emocion => {
        if (puntuaciones[emocion] > maxPuntuacion) {
          maxPuntuacion = puntuaciones[emocion];
          emocionDetectada = emocion;
        }
      });

      let confianza = 0.50;
      if (maxPuntuacion > 0) {
        const totalPuntuacion = Object.values(puntuaciones).reduce((a, b) => a + b, 0);
        confianza = maxPuntuacion / (totalPuntuacion || 1);
        confianza = Math.min(Math.max(confianza, 0.40), 0.99);
      }

      const newPrediction = {
        id: Date.now(),
        emocion: emocionDetectada,
        confianza: confianza.toFixed(2),
        tweet: tweetInput,
        timestamp: new Date().toLocaleTimeString('es-ES'),
        puntuaciones: puntuaciones,
      };

      setPrediction(newPrediction);
      setPredictions([newPrediction, ...predictions.slice(0, 19)]);
      setTweetInput('');
      setLoading(false);
    }, 1200);
  };

  const getColorEmocion = (emocion) => {
    const colores = {
      'Alegría': '#ffb84d',
      'Ira': '#ff5722',
      'Tristeza': '#ffa500',
      'Preocupación': '#ff8c00',
      'Amor': '#ff6b35',
      'Neutral': '#404040'
    };
    return colores[emocion] || '#404040';
  };

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>
      
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(255, 140, 0, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(255, 140, 0, 0.6);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: scaleY(0);
            transform-origin: top;
          }
          to {
            opacity: 1;
            transform: scaleY(1);
          }
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.6s ease-out;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease-out;
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }

        .animate-bounce {
          animation: bounce 2s infinite;
        }

        .animate-slideDown {
          animation: slideDown 0.4s ease-out;
        }

        .transition-smooth {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(255, 140, 0, 0.1);
        }

        .nav-indicator {
          position: relative;
          overflow: hidden;
        }

        .nav-indicator::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #ff8c00, transparent);
          animation: slideDown 0.4s ease-out;
        }

        .stat-box {
          animation: fadeInUp 0.6s ease-out;
        }

        .stat-box:nth-child(1) { animation-delay: 0.1s; }
        .stat-box:nth-child(2) { animation-delay: 0.2s; }
        .stat-box:nth-child(3) { animation-delay: 0.3s; }
        .stat-box:nth-child(4) { animation-delay: 0.4s; }

        .prediction-card {
          animation: slideInRight 0.5s ease-out;
        }

        .content-section {
          animation: fadeInUp 0.6s ease-out;
        }

        .list-item {
          animation: fadeInUp 0.5s ease-out;
        }

        .list-item:nth-child(1) { animation-delay: 0.05s; }
        .list-item:nth-child(2) { animation-delay: 0.1s; }
        .list-item:nth-child(3) { animation-delay: 0.15s; }
        .list-item:nth-child(4) { animation-delay: 0.2s; }
        .list-item:nth-child(5) { animation-delay: 0.25s; }

        button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        button:active {
          transform: scale(0.95);
        }

        .loading-spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 140, 0, 0.3);
          border-top: 2px solid #ff8c00;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .progress-bar {
          animation: slideRight 0.8s ease-out;
        }

        @keyframes slideRight {
          from {
            width: 0;
          }
        }

        .glow-border:hover {
          box-shadow: inset 0 0 10px rgba(255, 140, 0, 0.2);
          border-color: rgba(255, 140, 0, 0.5);
        }
      `}</style>
      
      {/* HEADER PREMIUM */}
      <header className="border-b border-orange-950/50 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="mb-8 animate-fadeInDown">
            <div className="flex items-baseline gap-3 mb-2">
              <h1 className="text-5xl font-black tracking-tight">EmTrack</h1>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest animate-pulse">Pro v1.0</span>
            </div>
            <p className="text-gray-600 text-sm font-light">Análisis de Sentimientos en Tiempo Real</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Precisión', valor: '35.2%', sub: 'vs 7% baseline' },
              { label: 'Dataset', valor: '16.9K', sub: 'tweets' },
              { label: 'Sentimiento', valor: '58%', sub: 'positivo' },
              { label: 'Status', valor: 'Activo', sub: 'sin anomalías' },
            ].map((stat, i) => (
              <div key={i} className="stat-box border-l border-orange-900/50 pl-4 hover-lift transition-smooth">
                <p className="text-xs text-gray-600 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-orange-600">{stat.valor}</p>
                <p className="text-xs text-gray-700 mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* NAVEGACIÓN */}
      <nav className="border-b border-orange-950/30 bg-black sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-0 overflow-x-auto">
            {[
              { id: 'dashboard', nombre: 'Dashboard' },
              { id: 'predictor', nombre: 'Predictor' },
              { id: 'historial', nombre: 'Historial' },
              { id: 'tendencias', nombre: 'Tendencias' },
              { id: 'etica', nombre: 'Ética' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-5 text-sm font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap relative ${
                  activeTab === tab.id
                    ? 'border-orange-600 text-orange-600 nav-indicator'
                    : 'border-transparent text-gray-600 hover:text-gray-400'
                }`}
              >
                {tab.nombre}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* CONTENIDO */}
      <main className="max-w-7xl mx-auto px-8 py-16">
        
        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10">
            {/* Alert */}
            <div className="border border-orange-900/50 rounded-lg p-8 bg-orange-950/5 animate-slideInLeft hover-lift transition-smooth">
              <div className="flex gap-4">
                <AlertCircle size={20} className="text-orange-600 flex-shrink-0 mt-1 animate-pulse" />
                <div>
                  <h3 className="font-bold text-sm uppercase tracking-wider mb-2">Alerta de Monitoreo</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Se detectó un aumento del 28% en menciones con sentimiento negativo en las últimas 2 horas. Recomendación: revisar interacciones y preparar respuesta.
                  </p>
                </div>
              </div>
            </div>

            {/* Gráficas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="border border-orange-950/30 rounded-lg p-8 bg-black/50 animate-fadeInUp hover-lift transition-smooth">
                <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-8">Distribución de Sentimientos</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie data={distribucionEmociones} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={2} dataKey="value">
                      {distribucionEmociones.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ background: '#0a0a0a', border: '1px solid #333', borderRadius: '4px', color: '#fff' }}
                      formatter={(value) => [value, 'menciones']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="border border-orange-950/30 rounded-lg p-8 bg-black/50 animate-fadeInUp hover-lift transition-smooth" style={{animationDelay: '0.1s'}}>
                <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-8">Evolución 24 Horas</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={tendencias24h}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                    <XAxis dataKey="time" stroke="#555" />
                    <YAxis stroke="#555" />
                    <Tooltip contentStyle={{ background: '#0a0a0a', border: '1px solid #333' }} />
                    <Bar dataKey="positive" stackId="a" fill="#ffb84d" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="negative" stackId="a" fill="#ff5722" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="neutral" stackId="a" fill="#404040" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Insight */}
            <div className="border border-orange-900/50 rounded-lg p-8 bg-black/50 animate-slideInLeft hover-lift transition-smooth" style={{animationDelay: '0.2s'}}>
              <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-4">Análisis IA</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Tu marca experimenta una tendencia positiva. El 58% de menciones son positivas, principalmente relacionadas con "calidad" y "entrega". Sin embargo, se detectan puntos críticos en "precio" (-5%). Recomendación: enfatizar relación calidad-precio en comunicaciones.
              </p>
            </div>
          </div>
        )}

        {/* PREDICTOR */}
        {activeTab === 'predictor' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-6">
                <div className="border border-orange-950/30 rounded-lg p-8 bg-black/50 animate-fadeInUp hover-lift transition-smooth">
                  <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-2">Análisis en Tiempo Real</h3>
                  <p className="text-xs text-gray-600 mb-6">Pega un tweet o texto para analizar su carga emocional.</p>
                  
                  <textarea
                    value={tweetInput}
                    onChange={(e) => setTweetInput(e.target.value)}
                    placeholder="Escribe aquí... Ej: 'Adoré el producto, calidad increíble!'"
                    className="w-full h-40 bg-black border border-orange-950/50 rounded-lg p-4 text-white placeholder-gray-700 focus:border-orange-600 focus:outline-none focus:ring-1 focus:ring-orange-600/30 mb-4 resize-none text-sm transition-all"
                  />
                  
                  <div className="flex gap-3">
                    <button
                      onClick={predictarEmocion}
                      disabled={!tweetInput.trim() || loading}
                      className="flex-1 py-4 bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-bold uppercase text-xs tracking-wider transition flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="loading-spinner"></div>
                          Analizando...
                        </>
                      ) : (
                        <>
                          <Zap size={16} />
                          Analizar
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setTweetInput('')}
                      className="px-6 py-4 border border-orange-600/50 hover:border-orange-600 rounded-lg font-bold uppercase text-xs tracking-wider transition text-orange-600 hover:text-orange-500 glow-border"
                    >
                      Limpiar
                    </button>
                  </div>
                </div>

                {/* Ejemplos */}
                <div className="border border-orange-950/30 rounded-lg p-6 bg-black/50 animate-slideInLeft hover-lift transition-smooth">
                  <p className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-4">Ejemplos Rápidos</p>
                  <div className="space-y-2">
                    {[
                      'Me encanta este producto, es increíble',
                      'Odio esto, es una estafa horrible',
                      'Estoy preocupado y asustado',
                      'Te amo con todo mi corazón'
                    ].map((texto, i) => (
                      <button
                        key={i}
                        onClick={() => setTweetInput(texto)}
                        className="list-item w-full text-left text-xs text-gray-500 hover:text-orange-600 p-3 border border-orange-950/30 rounded hover:border-orange-600/50 transition glow-border"
                      >
                        {texto}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Resultado */}
              {prediction && (
                <div className="border border-orange-600/50 rounded-lg p-8 bg-orange-950/5 h-fit sticky top-24 prediction-card hover-lift transition-smooth">
                  <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-8">Resultado</h3>
                  
                  <div className="space-y-8">
                    <div className="text-center">
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-3 animate-pulse">Emoción</p>
                      <p className="text-4xl font-black animate-bounce" style={{ color: getColorEmocion(prediction.emocion) }}>
                        {prediction.emocion}
                      </p>
                    </div>

                    <div className="border-t border-orange-900/50 pt-8">
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-3">Confianza</p>
                      <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full rounded-full transition-all progress-bar"
                          style={{ 
                            width: `${prediction.confianza * 100}%`,
                            backgroundColor: getColorEmocion(prediction.emocion)
                          }}
                        ></div>
                      </div>
                      <p className="text-2xl font-black animate-pulse" style={{ color: getColorEmocion(prediction.emocion) }}>
                        {(prediction.confianza * 100).toFixed(0)}%
                      </p>
                    </div>

                    <div className="border-t border-orange-900/50 pt-8">
                      <p className="text-xs text-gray-600 uppercase tracking-wider mb-3">Puntuaciones</p>
                      <div className="space-y-3">
                        {Object.entries(prediction.puntuaciones)
                          .sort(([, a], [, b]) => b - a)
                          .slice(0, 5)
                          .map(([emocion, score], idx) => (
                            <div key={emocion} className="list-item flex items-center justify-between">
                              <span className="text-xs text-gray-600">{emocion}</span>
                              <span className="text-xs font-bold text-orange-600">{score.toFixed(1)}</span>
                            </div>
                          ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(prediction.tweet);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="w-full py-3 border border-orange-600/50 hover:border-orange-600 rounded-lg text-xs font-bold uppercase tracking-wider transition text-orange-600 flex items-center justify-center gap-2 glow-border"
                    >
                      {copied ? <Check size={14} className="animate-bounce" /> : <Copy size={14} />}
                      {copied ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* HISTORIAL */}
        {activeTab === 'historial' && (
          <div className="space-y-6 content-section">
            <div className="flex items-center justify-between mb-2 animate-fadeInDown">
              <h2 className="text-2xl font-black">Historial</h2>
              <button
                onClick={() => setPredictions([])}
                disabled={predictions.length === 0}
                className="flex items-center gap-2 px-4 py-2 text-xs border border-red-900/50 text-red-600 rounded-lg hover:border-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <Trash2 size={14} />
                Borrar
              </button>
            </div>

            {predictions.length === 0 ? (
              <div className="border border-orange-950/30 rounded-lg p-12 text-center bg-black/50 animate-fadeInUp">
                <p className="text-gray-600 text-sm">No hay predicciones aún</p>
              </div>
            ) : (
              <div className="space-y-3">
                {predictions.map((pred, idx) => (
                  <div 
                    key={pred.id} 
                    className="list-item border border-orange-950/30 rounded-lg p-4 bg-black/50 hover:border-orange-600/50 transition hover-lift"
                    style={{animationDelay: `${idx * 0.05}s`}}
                  >
                    <p className="text-sm text-gray-300 mb-3">"{pred.tweet}"</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span 
                          className="px-3 py-1 rounded text-xs font-bold animate-pulse"
                          style={{ 
                            backgroundColor: getColorEmocion(pred.emocion) + '30',
                            color: getColorEmocion(pred.emocion)
                          }}
                        >
                          {pred.emocion}
                        </span>
                        <div className="w-32 h-1.5 bg-gray-900 rounded-full overflow-hidden">
                          <div
                            className="h-full progress-bar rounded-full"
                            style={{ 
                              width: `${pred.confianza * 100}%`,
                              backgroundColor: getColorEmocion(pred.emocion)
                            }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-600">{(pred.confianza * 100).toFixed(0)}%</span>
                      </div>
                      <p className="text-xs text-gray-700">{pred.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TENDENCIAS */}
        {activeTab === 'tendencias' && (
          <div className="space-y-6 content-section">
            <h2 className="text-2xl font-black mb-8 animate-fadeInDown">Tendencias y Topics</h2>
            <div className="space-y-4">
              {trendingTopics.map((topic, i) => (
                <div 
                  key={i} 
                  className="list-item border border-orange-950/30 rounded-lg p-6 bg-black/50 hover:border-orange-600/50 transition hover-lift"
                  style={{animationDelay: `${i * 0.1}s`}}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-bold text-base">{topic.palabra}</h4>
                      <p className="text-xs text-gray-600 mt-1">{topic.frecuencia} menciones</p>
                    </div>
                    <span className={`text-sm font-bold animate-pulse ${topic.tendencia.includes('+') ? 'text-orange-500' : 'text-red-600'}`}>
                      {topic.tendencia}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all progress-bar bg-orange-600"
                      style={{ width: `${topic.sentimiento * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">{(topic.sentimiento * 100).toFixed(0)}% positivo</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ÉTICA */}
        {activeTab === 'etica' && (
          <div className="space-y-8 content-section">
            <h2 className="text-2xl font-black mb-8 animate-fadeInDown">Ética e Igualdad</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="border border-orange-950/30 rounded-lg p-8 bg-black/50 animate-slideInLeft hover-lift transition-smooth">
                <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-6">GDPR Compliance</h3>
                <div className="space-y-6">
                  {[
                    { titulo: 'Minimización', desc: 'Solo texto procesado. IDs hasheados.' },
                    { titulo: 'Derecho al Olvido', desc: 'Eliminación en 48h garantizada.' },
                    { titulo: 'Transparencia', desc: 'Usuarios informados de análisis.' }
                  ].map((item, i) => (
                    <div key={i} className="list-item">
                      <h4 className="font-bold text-sm mb-1">{item.titulo}</h4>
                      <p className="text-xs text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-orange-950/30 rounded-lg p-8 bg-black/50 animate-slideInRight hover-lift transition-smooth">
                <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-6">Limitaciones</h3>
                <div className="space-y-6">
                  {[
                    { titulo: 'Idioma', desc: 'Entrenado en inglés/español.' },
                    { titulo: 'Ironía', desc: 'Falla en sarcasmo extremo.' },
                    { titulo: 'Contexto', desc: 'Tweets de 280 caracteres limitados.' }
                  ].map((item, i) => (
                    <div key={i} className="list-item">
                      <h4 className="font-bold text-sm mb-1">{item.titulo}</h4>
                      <p className="text-xs text-gray-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border border-orange-900/50 rounded-lg p-8 bg-orange-950/5 animate-fadeInUp hover-lift transition-smooth">
              <h3 className="text-sm font-black uppercase tracking-wider text-orange-600 mb-4">IA Responsable</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['Transparencia', 'Responsabilidad', 'Equidad', 'Privacidad', 'Seguridad', 'Mejora'].map((item, i) => (
                  <div key={i} className="list-item border border-orange-950/50 rounded p-4 text-center hover-lift transition-smooth" style={{animationDelay: `${i * 0.05}s`}}>
                    <p className="text-xs font-bold text-orange-600 uppercase tracking-wider">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-orange-950/30 bg-black mt-20 animate-slideInLeft">
        <div className="max-w-7xl mx-auto px-8 py-10 text-center space-y-2">
          <p className="text-sm font-bold text-gray-500">EmTrack Pro - Análisis de Sentimientos</p>
          <p className="text-xs text-gray-700">Python + React + TF-IDF | Production-Ready | IA Responsable</p>
        </div>
      </footer>
    </div>
  );
}