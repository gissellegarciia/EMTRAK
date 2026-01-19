# 🚀 QUICKSTART: Ejecuta EmoTrack en 2 Minutos

## Opción A: Demo Online (Sin instalación)

Accede a la app ya desplegada:
→ **https://emotrack.vercel.app** (próximamente)

O copia el código React directamente en un artifact.

---

## Opción B: Ejecutar Localmente

### Requisitos
- Node.js 16+ (para frontend)
- Python 3.8+ (opcional, para backend)

### Paso 1: Clonar Repo

```bash
git clone https://github.com/tu-usuario/emotrack.git
cd emotrack
```

### Paso 2: Instalar Frontend

```bash
npm install
```

**Instala:**
- react
- recharts
- tailwind
- lucide-react

### Paso 3: Ejecutar

```bash
npm run dev
```

**Output:**
```
Vite v5.0.0 ready in 230ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

### Paso 4: Abre en Navegador

```
http://localhost:5173
```

**¡Listo!** 🎉 La app está corriendo.

---

## Opción C: Full Stack (Con Modelo Real)

### Requiere: `tweet_emotions.csv`

#### 1. Entrenar el Modelo

```bash
python train_emotrack.py \
  --data tweet_emotions.csv \
  --output emotrack_model.pkl \
  --app-data emotrack_data.json
```

**Output:**
```
════════════════════════════════════════════════════
█ EMOTRACK: COMPLETE TRAINING PIPELINE
════════════════════════════════════════════════════

📚 LOADING DATA
✅ Data loaded successfully: 16940 tweets

🧹 PREPROCESSING
✅ Train set: 13552 tweets
✅ Test set:  3388 tweets

🔢 VECTORIZATION (TF-IDF)
✅ Train matrix shape: (13552, 5000)

🤖 TRAINING: LOGISTIC REGRESSION
✅ Training completed in 0.82s

📊 EVALUATION
✅ ACCURACY: 35.2%
✅ F1-SCORE: 0.3408

💾 SAVING MODEL
✅ Model saved to emotrack_model.pkl

📤 GENERATING APP DATA
✅ App data saved to emotrack_data.json

════════════════════════════════════════════════════
█ ✅ TRAINING COMPLETE!
════════════════════════════════════════════════════
```

#### 2. Ejecutar Frontend con Datos Reales

```bash
# Copiar datos a public/
cp emotrack_data.json public/

# Iniciar app
npm run dev
```

#### 3. (Opcional) Ejecutar Backend API

```bash
pip install flask flask-cors

python app.py
```

La API estará disponible en `http://localhost:5000`

---

## 📋 Archivos que Necesitas

```
✅ emotrack_app.jsx        (componente React principal)
✅ train_emotrack.py        (script para entrenar)
✅ emotrack_model.pkl       (modelo serializado)
✅ emotrack_data.json       (datos para frontend)
✅ package.json             (dependencias npm)
✅ README.md                (documentación completa)
❌ tweet_emotions.csv       (dataset - No incluido, úsalo tuyo)
```

---

## 🧪 Prueba Estas Funciones

### 1. Dashboard
Haz clic en **Dashboard** → Ves KPIs y gráficas

### 2. Predictor
Haz clic en **Predictor** → Escribe un tweet → Haz clic **Analyze**

**Ejemplos:**
```
"I love this product! Amazing quality!" 
→ Predicción: Joy ✅

"This is terrible service, never again"
→ Predicción: Anger ✅

"I'm not sure if I should buy this..."
→ Predicción: Worry ✅
```

### 3. Keywords
Haz clic en **Keywords** → Ves palabras clave por emoción

### 4. Models
Haz clic en **Models** → Ves comparación Logistic vs Random Forest

### 5. Ethics
Haz clic en **Ethics** → Lee sobre GDPR y Bias

---

## ⚙️ Configuración (package.json)

```json
{
  "name": "emotrack",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "recharts": "^2.10.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.14",
    "postcss": "^8.4.26"
  }
}
```

### Instalar

```bash
npm install
```

---

## 🌐 Deployment

### Deploy a Vercel (Frontend)

```bash
npm run build
vercel deploy
```

### Deploy a Heroku (Backend, opcional)

```bash
# Crear archivo Procfile
echo "web: python app.py" > Procfile

# Deploy
heroku login
git push heroku main
```

---

## 🐛 Errores Comunes

### Error: "Cannot find module 'react'"
**Solución:**
```bash
npm install
```

### Error: "tweet_emotions.csv not found"
**Solución:**
```
El dataset no está incluido. 
Colócalo en la carpeta raíz o:
python train_emotrack.py --data /ruta/a/tweet_emotions.csv
```

### Error: "Port 5173 already in use"
**Solución:**
```bash
npm run dev -- --port 3000
```

### Gráficas vacías en Dashboard
**Solución:**
Usa los datos simulados (defaults en el código).
O genera `emotrack_data.json` con:
```bash
python train_emotrack.py --data tweet_emotions.csv
```

---

## 📊 Estructura de Carpetas Recomendada

```
emotrack/
├── src/
│   ├── components/
│   │   └── EmoTrack.jsx      (emotrack_app.jsx → aquí)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
│   └── emotrack_data.json    (generado por train_emotrack.py)
│
├── backend/
│   ├── train_emotrack.py     (script training)
│   ├── app.py                (Flask API, opcional)
│   └── requirements.txt
│
├── package.json
├── vite.config.js
├── tailwind.config.js
├── README.md
└── .env                      (API keys, si necesario)
```

---

## 🚀 Próximos Pasos

### Después de ejecutar exitosamente:

1. **Familiarízate con la app**
   - Juega con el Predictor
   - Explora cada tab
   - Lee la sección Ethics

2. **Personaliza con tus datos**
   - Reemplaza `tweet_emotions.csv` con tus datos
   - Reentrana: `python train_emotrack.py`
   - Actualiza colores/branding en `emotrack_app.jsx`

3. **Despliega en producción**
   - Frontend a Vercel
   - Backend a Heroku (si lo necesitas)
   - Configura dominio personalizado

4. **Expande funcionalidad**
   - Agregar database (PostgreSQL)
   - Real-time updates (WebSockets)
   - Mobile app (React Native)
   - Más idiomas

---

## 📚 Documentación Completa

- **README.md** - Guía técnica completa
- **EMOTRACK_PRESENTATION.md** - Presentación ejecutiva
- **API_SPEC.md** - Especificación técnica
- **Código comentado** - En emotrack_app.jsx

---

## 💡 Tips Pro

### Para Demostración
```bash
# Ejecuta con modelo simulado
npm run dev

# Abre en navegador
# Haz clic en Predictor
# Escribe un tweet
# Ve la predicción en tiempo real
```

### Para Presentación
```bash
# Screenshot del Dashboard
# Muestra KPIs + gráficas

# Screenshot del Predictor
# Muestra predicción funcionando

# Muestra la tab Ethics
# Demuestra pensamiento responsable
```

### Para Entrevista
```
"Construí EmoTrack en mi laptop usando React + 
scikit-learn. Es un análisis de sentimientos en 
tiempo real para Twitter. 

El modelo es Logistic Regression porque... 
[explica trade-offs].

La ética está integrada: GDPR, bias warnings...

Puedo demostrarlo ahora si quieres."
```

---

## 🎯 Checklist Antes de Entregar

- [ ] ✅ App ejecuta sin errores
- [ ] ✅ Todos los 5 tabs funcionan
- [ ] ✅ Predictor toma input y da output
- [ ] ✅ Gráficas se renderizan
- [ ] ✅ Código está comentado
- [ ] ✅ README completo
- [ ] ✅ No hay console errors
- [ ] ✅ Responsive en móvil
- [ ] ✅ Performance OK (sin lag)

---

## 🆘 ¿Problemas?

1. **Revisa Console (F12)**
   - Chrome Dev Tools
   - Terminal donde ejecutaste `npm run dev`

2. **Lee el README completo**
   - Responde la mayoría de dudas

3. **Revisa el código comentado**
   - Todo explicado inline

4. **Stack Overflow**
   - Busca error específico

---

**¡Listo para correr?** 🏃‍♂️

```bash
npm install && npm run dev
```

Abre: `http://localhost:5173`

¡Disfruta tu app! 🎉

---

**EmoTrack v1.0.0 - Production Ready ✅**
