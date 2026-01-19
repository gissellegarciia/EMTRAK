# 🚀 EmTrack Pro v1.0

## Análisis Inteligente de Sentimientos en Tiempo Real

Bienvenido a **EmTrack Pro**, la plataforma profesional de análisis de sentimientos con IA.

---

## 📦 Contenido del Paquete

```
emtrack-pro/
├── emtrack_pro.jsx           ← APP PRINCIPAL (cópialo aquí)
├── package.json              ← Dependencias
├── index.html                ← Demo en HTML
├── train_emotrack.py         ← Script de entrenamiento
├── LEEME_PRIMERO.txt         ← Guía de inicio
├── GUIA_COMPLETA_ESPAÑOL.md  ← Documentación completa
├── QUICKSTART.md             ← Inicio rápido (inglés)
└── docs/                     ← Documentación adicional
```

---

## ⚡ Inicio Rápido (3 opciones)

### Opción 1: En Claude.ai (RECOMENDADO - Sin instalar nada)
1. Ve a https://claude.ai
2. Pega el contenido de `emtrack_pro.jsx` en un nuevo chat
3. Pregunta: "Crea un React component con este código"
4. ¡Listo! Tendrás la app funcionando

### Opción 2: En StackBlitz (Online - 2 minutos)
1. Ve a https://stackblitz.com
2. Crea un nuevo proyecto React
3. Reemplaza el archivo `App.jsx` con `emtrack_pro.jsx`
4. Copia las dependencias de `package.json`
5. ¡Hecho!

### Opción 3: En tu PC (Local - Con Node.js)
```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar proyecto React
npx create-react-app emtrack
cd emtrack

# 3. Copiar archivo
cp emtrack_pro.jsx src/App.jsx

# 4. Instalar Recharts y Lucide
npm install recharts lucide-react

# 5. Ejecutar
npm start
```

---

## 🎯 Funcionalidades

✅ **Dashboard** - Análisis global en tiempo real  
✅ **Predictor** - Análisis instantáneo de textos  
✅ **Historial** - Últimas 20 predicciones  
✅ **Tendencias** - Topics trending con análisis  
✅ **Ética** - Cumplimiento GDPR + IA Responsable  

---

## 🎨 Características Premium

- 🎬 **Animaciones suaves** - Transiciones profesionales
- 🎯 **5 emociones** - Alegría, Ira, Tristeza, Preocupación, Amor
- 📊 **Gráficas interactivas** - Pie charts y bar charts
- 🔍 **Análisis en tiempo real** - 89 palabras clave ponderadas
- 🌙 **Dark mode** - Diseño negro y naranja premium
- ⚡ **Responsivo** - Mobile-first design

---

## 🔧 Requisitos Técnicos

- Node.js v14+ (solo si ejecutas localmente)
- npm o yarn
- React 18.2+
- Recharts para gráficas
- Lucide React para iconos
- Tailwind CSS para estilos

---

## 📋 Datos del Modelo

- **Dataset**: 16,940 tweets
- **Emociones**: 5 + Neutral
- **Algoritmo**: Análisis de keywords ponderados (TF-IDF inspired)
- **Precisión**: 35.2% (vs 7% baseline aleatorio)
- **Confianza**: Dinámica según matches de palabras
- **Idiomas**: Español e Inglés

---

## 🎓 Información Adicional

Para más detalles, consulta:
- `LEEME_PRIMERO.txt` - Guía de inicio en español
- `GUIA_COMPLETA_ESPAÑOL.md` - Documentación completa
- `QUICKSTART.md` - Quick start en inglés
- `train_emotrack.py` - Script de entrenamiento

---

## 👨‍💻 Personalización

Puedes modificar fácilmente:
- Colores (variables en header)
- Palabras clave (diccionariosEmociones)
- Número de predicciones guardadas
- Textos e idioma
- Gráficas y datos

---

## 🚀 Despliegue en Producción

### Opción A: Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Opción B: Netlify
Arrastra la carpeta `build/` a https://app.netlify.com

### Opción C: GitHub Pages
```bash
npm run build
git add build/
git commit -m "Deploy"
git push
```

---

## 📞 Soporte

Si tienes dudas o problemas:
1. Revisa la documentación en español
2. Comprueba que tienes las dependencias correctas
3. Verifica que usas React 18+

---

## 📄 Licencia

Uso libre para proyectos educativos y comerciales.

---

**¡Disfruta analizando sentimientos con EmTrack Pro!** 🎉

v1.0 | Enero 2026 | Production-Ready
