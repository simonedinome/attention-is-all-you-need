# 🤖 AI Ethics Hub

Un sito web immersivo e interattivo dedicato all'esplorazione dei concetti filosofici, etici e sociali legati all'Intelligenza Artificiale.

## 📋 Caratteristiche

### 🎨 Design Immersivo
- **Glassmorphism UI**: Interfaccia moderna con effetti di trasparenza e blur
- **Animazioni Fluide**: Transizioni e animazioni curate per un'esperienza coinvolgente
- **Gradient Dinamici**: Colori vibranti e sfumature animate
- **Dark/Light Mode**: Temi chiaro e scuro con toggle istantaneo
- **Completamente Responsive**: Ottimizzato per desktop, tablet e mobile

### 💡 Funzionalità

#### 6 Macro Concetti Fondamentali
1. **Bias e Fairness** - Discriminazione algoritmica e giustizia
2. **Privacy e Sorveglianza** - Protezione dati e capitalismo della sorveglianza
3. **Trasparenza e Explainability** - Black box AI e interpretabilità
4. **Autonomia e Controllo** - Allineamento dei valori e controllo umano
5. **Impatto sul Lavoro** - Automazione e futuro del lavoro
6. **Responsabilità e Accountability** - Gap di responsabilità e regolamentazione

#### 24 Esperti Internazionali
Include opinioni autentiche di:
- Kate Crawford (USC Annenberg)
- Timnit Gebru (DAIR Institute)
- Joy Buolamwini (Algorithmic Justice League)
- Stuart Russell (UC Berkeley)
- Shoshana Zuboff (Harvard)
- E molti altri leader nel campo dell'AI Ethics

#### Sistema di Votazione Interattivo
- ✅ Vota le opinioni che condividi (👍/👎)
- 📊 Visualizza le opinioni più votate
- 💾 Persistenza locale dei voti con localStorage

#### Sistema di Commenti
- 💬 Aggiungi commenti a ogni opinione
- 🗨️ Partecipa alla discussione
- 📝 Tutti i commenti salvati localmente

#### Filtri e Ordinamento
- 🏷️ Filtra per categoria (Etica, Società, Tecnologia)
- 🔄 Ordina per: Default, Più Votate, Più Commentate
- 🔍 Interfaccia intuitiva

## 🚀 Installazione e Utilizzo

### Apertura Diretta
Semplicemente apri il file `index.html` nel tuo browser preferito:

```bash
# Opzione 1: Doppio click su index.html

# Opzione 2: Da terminale (macOS)
open index.html

# Opzione 3: Da terminale (Linux)
xdg-open index.html

# Opzione 4: Da terminale (Windows)
start index.html
```

### Con Server Locale
Per un'esperienza ottimale, usa un server locale:

```bash
# Python 3
python3 -m http.server 8000

# Node.js (con http-server installato globalmente)
npx http-server

# PHP
php -S localhost:8000
```

Poi apri `http://localhost:8000` nel browser.

## 📁 Struttura del Progetto

```
attention-is-all-you-need/
├── index.html          # Pagina principale
├── css/
│   └── style.css      # Stili completi con animazioni
├── js/
│   └── app.js         # Logica applicativa e gestione stato
├── assets/            # Risorse (vuota, per future immagini)
└── README.md          # Questo file
```

## 🛠️ Tecnologie Utilizzate

- **HTML5**: Struttura semantica
- **CSS3**:
  - Custom Properties (CSS Variables)
  - Flexbox & Grid Layout
  - Animations & Transitions
  - Glassmorphism Effects
  - Dark Mode Support
- **JavaScript (ES6+)**:
  - Class-based Architecture
  - LocalStorage API
  - DOM Manipulation
  - Event Handling
  - State Management

## 🎯 Funzionalità Tecniche

### State Management
- Gestione centralizzata dello stato con classe `StateManager`
- Persistenza automatica su localStorage
- Sincronizzazione tra UI e stato

### UI Manager
- Rendering dinamico dei componenti
- Sistema di routing interno
- Modal system con overlay
- Scroll animations con Intersection Observer

### Responsive Design
- Breakpoint a 768px per mobile
- Layout fluidi con CSS Grid
- Tipografia scalabile con `clamp()`

## 📊 Dati

Il sito include:
- **6 macro concetti** etici fondamentali
- **24 esperti** riconosciuti internazionalmente
- **48 opinioni** complete e autentiche
- Fonti verificabili e citazioni reali

## 🔮 Sviluppi Futuri

Possibili estensioni:
- [ ] Backend con database per persistenza cloud
- [ ] Sistema di autenticazione utenti
- [ ] API per aggiungere nuovi concetti ed esperti
- [ ] Integrazione con social media per condivisione
- [ ] Multilingua (Inglese, Spagnolo, Francese)
- [ ] Analytics per tracciare engagement
- [ ] Sistema di ricerca full-text
- [ ] Export dati in PDF/CSV

## 🤝 Contribuire

Questo è un progetto open source. Contributi benvenuti!

1. Fork del repository
2. Crea un branch per la tua feature (`git checkout -b feature/AmazingFeature`)
3. Commit delle modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📝 Licenza

Questo progetto è distribuito come open source per scopi educativi e di ricerca.

## 👥 Credits

Opinioni ed expertise da:
- Ricercatori in AI Ethics
- Filosofi della tecnologia
- Policy makers e regolatori
- Attivisti per i diritti digitali

---

**Fatto con ❤️ per promuovere il dibattito etico sull'Intelligenza Artificiale**
