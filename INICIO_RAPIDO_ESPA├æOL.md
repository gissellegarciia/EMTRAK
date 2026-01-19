# ⚡ INICIO RÁPIDO - EmoTrack v2 (Español)

**Ejecuta la app en menos de 5 minutos**

---

## 🚀 Opción 1: Ver Sin Instalar (1 minuto)

### Paso 1: Abre el archivo
Copia el contenido de `emotrack_v2_mejorada.jsx`

### Paso 2: En Claude.ai
Pega el código en un **Artifact** de Claude

### Paso 3: Listo
La app aparece completamente funcional con datos simulados

**✅ Ya funciona. No necesitas hacer nada más.**

---

## 💻 Opción 2: En Tu Computadora (5 minutos)

### Requisitos Previos
- Node.js 16+ instalado
- Terminal/Cmd abierta
- 100MB de espacio libre

### Instalación

```bash
# 1️⃣ Crea carpeta del proyecto
mkdir emotrack
cd emotrack

# 2️⃣ Crea package.json
echo '{
  "name": "emotrack",
  "type": "module",
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.3",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.0"
  }
}' > package.json

# 3️⃣ Instala dependencias
npm install

# 4️⃣ Copia el archivo de la app
# (Descarga emotrack_v2_mejorada.jsx y ponlo en src/App.jsx)

# 5️⃣ Ejecuta el servidor
npm run dev

# 6️⃣ Abre en navegador
# → http://localhost:5173
```

**✅ Listo. La app aparece en tu navegador.**

---

## 📊 Opción 3: Con Modelo Real (30 minutos)

### Requiere: `tweet_emotions.csv`

#### Paso 1: Entrena el Modelo

```bash
# Instala herramientas Python
pip install pandas scikit-learn numpy matplotlib seaborn

# Entrena
python train_emotrack.py --data tweet_emotions.csv --output emotrack_model.pkl

# Output esperado:
# ════════════════════════════
# ✅ ACCURACY: 35.2%
# ✅ Modelo guardado en emotrack_model.pkl
# ════════════════════════════
```

#### Paso 2: Genera datos para la app

```bash
python train_emotrack.py --app-data emotrack_data.json

# Esto crea archivo con datos reales de tu dataset
```

#### Paso 3: Usa los datos en la app

```bash
# Copia archivo de datos
cp emotrack_data.json public/

# Ejecuta app
npm install && npm run dev

# Ahora la app muestra datos REALES de tu modelo
```

---

## 🎮 Cómo Usar la App

### Dashboard
1. Haz clic en **Dashboard**
2. Ves las métricas y gráficas
3. Si hay crisis, lo dice en rojo 🔴

### Predictor
1. Haz clic en **Predictor**
2. Escribe o pega un texto (ej: "¡Amé este servicio!")
3. Haz clic en **Analizar Emoción**
4. Espera 1 segundo
5. Ve la predicción con emoji y confianza

### Otros Tabs
```
🔍 Palabras Clave  → Qué palabras significan qué
📈 Análisis Avanzado → Gráficas radar avanzadas
🤖 Modelos → Por qué usamos Logistic Regression
🛡️ Ética → GDPR, sesgos, casos de uso permitidos
```

---

## ⚙️ Comandos Útiles

```bash
# Ver la app
npm run dev

# Compilar para producción
npm run build

# Ver versión compilada
npm run preview

# Limpiar todo y reinstalar
rm -rf node_modules package-lock.json
npm install
```

---

## 🐛 Si Algo Falla

### Error: "Cannot find module 'react'"
```bash
npm install
npm run dev
```

### Error: "Port 5173 already in use"
```bash
npm run dev -- --port 3000
# Abre http://localhost:3000
```

### Error: "npm: command not found"
Necesitas instalar Node.js desde nodejs.org

### La app se ve lenta
```bash
# Cierra otras apps
# Reinicia el servidor
Ctrl+C
npm run dev
```

---

## 📱 Así Se Ve

```
┌─────────────────────────────────────┐
│  🎯 EmoTrack                        │
│     Análisis Emociones Tiempo Real  │
└─────────────────────────────────────┘

[Dashboard] [Predictor] [Palabras] [Análisis] [Modelos] [Ética]
─────────────────────────────────────────────────────────────

🟡 ATENCIÓN REQUERIDA
   28% de menciones con sentimiento negativo

📊 KPIs:  12.4K | 58% | 3 eventos | 35.2%

[Gráficas interactivas aquí]

[Insights automáticos]
```

---

## ✅ Checklist

- [ ] Copié `emotrack_v2_mejorada.jsx`
- [ ] Ejecuté `npm install`
- [ ] Ejecuté `npm run dev`
- [ ] Abrí http://localhost:5173
- [ ] Probé los 6 tabs
- [ ] Escribí un texto en Predictor
- [ ] Ví la emoción detectada
- [ ] Exploré Palabras Clave
- [ ] Revisé panel de Ética

---

## 🎯 Próximos Pasos

### Para Aprender Más
Lee: `GUIA_COMPLETA_ESPAÑOL.md`

### Para Presentar
1. Abre la app
2. Muestra Dashboard
3. Prueba Predictor con 3 ejemplos
4. Explica Modelos tab
5. Menciona Ética

### Para Desplegar
1. `npm run build`
2. Sube a Vercel / Netlify / GitHub Pages
3. Comparte el URL

---

## 📞 Soporte

- Está todo en español ✅
- Es intuitivo, solo cliquea ✅
- Los ejemplos funcionan ✅
- Puedes probar tus propios textos ✅

Si hay problema:
1. Cierra todo y reinicia
2. Borra `node_modules`
3. Ejecuta `npm install` de nuevo

---

**¡Listo para el despegue! 🚀**

EmoTrack v2 está completamente funcional.

Tienes 2 opciones:
- **Opción 1:** Ver ahora mismo (1 min)
- **Opción 2:** En tu laptop (5 min)

Escoge una y ¡disfruta! 🎉
