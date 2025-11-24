// ============================================
// DATA STRUCTURE
// ============================================

const conceptsData = [
    {
        id: 1,
        title: "Bias e Fairness",
        icon: "⚖️",
        category: "ethics",
        description: "Gli algoritmi di AI possono perpetuare o amplificare i bias presenti nei dati di training, portando a discriminazioni sistemiche in decisioni cruciali come assunzioni, prestiti e giustizia penale.",
        opinions: [
            {
                id: 101,
                expertName: "Kate Crawford",
                expertRole: "Research Professor, USC Annenberg",
                avatar: "👩‍🔬",
                text: "L'AI non è né artificiale né intelligente. È fatta di risorse naturali, lavoro umano e infrastrutture, ed è profondamente plasmata da strutture di potere. I bias algoritmici riflettono e amplificano le disuguaglianze esistenti nella società.",
                votes: 0,
                comments: []
            },
            {
                id: 102,
                expertName: "Timnit Gebru",
                expertRole: "Founder, DAIR Institute",
                avatar: "👩‍💻",
                text: "Non possiamo semplicemente 'de-biasare' i dataset. Dobbiamo chiederci: chi viene danneggiato da questi sistemi? Chi ne beneficia? E come possiamo costruire sistemi che riflettano valori di equità e giustizia sociale?",
                votes: 0,
                comments: []
            },
            {
                id: 103,
                expertName: "Joy Buolamwini",
                expertRole: "Founder, Algorithmic Justice League",
                avatar: "👩‍🎓",
                text: "Ho scoperto che i sistemi di riconoscimento facciale avevano tassi di errore fino al 35% per donne dalla pelle scura, mentre erano quasi perfetti per uomini bianchi. Questo è il 'coded gaze' - i pregiudizi codificati nella tecnologia.",
                votes: 0,
                comments: []
            },
            {
                id: 104,
                expertName: "Cathy O'Neil",
                expertRole: "Author, 'Weapons of Math Destruction'",
                avatar: "📊",
                text: "Gli algoritmi sono opinioni incorporate nel codice. Quando usiamo modelli matematici per prendere decisioni su persone, stiamo essenzialmente codificando e scalando i nostri pregiudizi in modo sistematico.",
                votes: 0,
                comments: []
            }
        ]
    },
    {
        id: 2,
        title: "Privacy e Sorveglianza",
        icon: "🔒",
        category: "society",
        description: "L'uso pervasivo dell'AI nella raccolta e analisi di dati personali solleva questioni fondamentali sulla privacy individuale, il consenso informato e il potenziale di sorveglianza di massa.",
        opinions: [
            {
                id: 201,
                expertName: "Shoshana Zuboff",
                expertRole: "Professor Emerita, Harvard Business School",
                avatar: "👩‍🏫",
                text: "Il capitalismo della sorveglianza rappresenta una nuova forma di potere economico che rivendica l'esperienza umana come materia prima gratuita per pratiche commerciali di estrazione, previsione e vendita.",
                votes: 0,
                comments: []
            },
            {
                id: 202,
                expertName: "Bruce Schneier",
                expertRole: "Security Technologist & Author",
                avatar: "🔐",
                text: "I dati sono il nuovo plutonio: potenti, pericolosi e devono essere maneggiati con estrema cura. La sorveglianza di massa cambia fondamentalmente la relazione tra cittadini e stato.",
                votes: 0,
                comments: []
            },
            {
                id: 203,
                expertName: "Woodrow Hartzog",
                expertRole: "Professor of Law, Boston University",
                avatar: "⚖️",
                text: "Il consenso informato è diventato una finzione legale nell'era dell'AI. Nessuno legge le policy sulla privacy lunghe 50 pagine, e anche se lo facessero, non capirebbero come i loro dati verranno realmente utilizzati.",
                votes: 0,
                comments: []
            },
            {
                id: 204,
                expertName: "Zeynep Tufekci",
                expertRole: "Professor, Columbia University",
                avatar: "🎓",
                text: "La vera minaccia non è Big Brother che ci guarda, ma miliardi di Little Brothers - algoritmi che ci osservano, ci profilano e ci manipolano costantemente per scopi commerciali e politici.",
                votes: 0,
                comments: []
            }
        ]
    },
    {
        id: 3,
        title: "Trasparenza e Explainability",
        icon: "🔍",
        category: "technology",
        description: "La natura 'black box' dei modelli di deep learning rende difficile comprendere come vengano prese le decisioni, sollevando problemi di accountability e fiducia nei sistemi AI critici.",
        opinions: [
            {
                id: 301,
                expertName: "Cynthia Rudin",
                expertRole: "Professor, Duke University",
                avatar: "👩‍🔬",
                text: "Per applicazioni ad alto rischio, non dovremmo usare modelli black box quando esistono modelli interpretabili con prestazioni simili. La spiegabilità post-hoc non è sufficiente quando le vite delle persone sono in gioco.",
                votes: 0,
                comments: []
            },
            {
                id: 302,
                expertName: "Finale Doshi-Velez",
                expertRole: "Professor, Harvard University",
                avatar: "🧠",
                text: "L'interpretabilità non è una proprietà binaria. Dobbiamo chiederci: interpretabile per chi? Per quale scopo? Un medico ha bisogno di spiegazioni diverse rispetto a un paziente o un regolatore.",
                votes: 0,
                comments: []
            },
            {
                id: 303,
                expertName: "Zachary Lipton",
                expertRole: "Professor, Carnegie Mellon University",
                avatar: "🎯",
                text: "Molte tecniche di 'explainable AI' sono più marketing che sostanza. Fornire una spiegazione non significa necessariamente che quella spiegazione sia accurata, utile o fedele al funzionamento del modello.",
                votes: 0,
                comments: []
            },
            {
                id: 304,
                expertName: "Been Kim",
                expertRole: "Research Scientist, Google Brain",
                avatar: "🔬",
                text: "Dobbiamo andare oltre le spiegazioni locali (perché questo input ha prodotto questo output) e sviluppare comprensioni globali di come i modelli funzionano. Solo così possiamo davvero fidarci dell'AI.",
                votes: 0,
                comments: []
            }
        ]
    },
    {
        id: 4,
        title: "Autonomia e Controllo",
        icon: "🎮",
        category: "ethics",
        description: "Man mano che l'AI diventa più autonoma, emergono questioni su quanto controllo dovremmo cedere alle macchine e come garantire che rimangano allineate con i valori umani.",
        opinions: [
            {
                id: 401,
                expertName: "Stuart Russell",
                expertRole: "Professor, UC Berkeley",
                avatar: "🤖",
                text: "Il vero problema dell'AI non è la malevolenza, ma la competenza. Un sistema superintelligente perseguirà i suoi obiettivi con estrema efficacia, ma se quegli obiettivi non sono perfettamente allineati con i nostri, siamo nei guai.",
                votes: 0,
                comments: []
            },
            {
                id: 402,
                expertName: "Max Tegmark",
                expertRole: "Professor, MIT",
                avatar: "🌌",
                text: "Dobbiamo assicurarci che l'AI rimanga uno strumento benefico per l'umanità. Questo richiede non solo ricerca tecnica, ma anche coordinamento globale su standard etici e di sicurezza.",
                votes: 0,
                comments: []
            },
            {
                id: 403,
                expertName: "Virginia Dignum",
                expertRole: "Professor, Umeå University",
                avatar: "🎓",
                text: "L'autonomia dell'AI deve essere progettata con 'meaningful human control' in mente. Gli esseri umani devono sempre avere la capacità e la responsabilità di intervenire quando necessario.",
                votes: 0,
                comments: []
            },
            {
                id: 404,
                expertName: "Yoshua Bengio",
                expertRole: "Professor, Université de Montréal",
                avatar: "🧠",
                text: "Come società, dobbiamo decidere quali decisioni vogliamo delegare alle macchine e quali no. Alcune scelte - specialmente quelle che riguardano valori etici fondamentali - dovrebbero sempre richiedere giudizio umano.",
                votes: 0,
                comments: []
            }
        ]
    },
    {
        id: 5,
        title: "Impatto sul Lavoro",
        icon: "💼",
        category: "society",
        description: "L'automazione guidata dall'AI sta trasformando radicalmente il mercato del lavoro, sollevando questioni sulla disoccupazione tecnologica, la riqualificazione e la distribuzione della ricchezza.",
        opinions: [
            {
                id: 501,
                expertName: "Daron Acemoglu",
                expertRole: "Professor, MIT Economics",
                avatar: "📈",
                text: "La tecnologia non è destino. Le scelte politiche e istituzionali determinano se l'automazione sostituisce i lavoratori o li potenzia. Dobbiamo orientare l'innovazione verso tecnologie che aumentano la produttività umana.",
                votes: 0,
                comments: []
            },
            {
                id: 502,
                expertName: "Carl Benedikt Frey",
                expertRole: "Oxford Martin School",
                avatar: "🎓",
                text: "Circa il 47% dei lavori negli USA sono a rischio di automazione nei prossimi decenni. Ma la storia ci insegna che la tecnologia crea anche nuovi lavori - la sfida è gestire la transizione.",
                votes: 0,
                comments: []
            },
            {
                id: 503,
                expertName: "Kate Darling",
                expertRole: "MIT Media Lab",
                avatar: "🤖",
                text: "Invece di chiedere 'quali lavori saranno automatizzati?', dovremmo chiederci 'come possiamo progettare l'automazione per migliorare le condizioni di lavoro e la qualità della vita?'",
                votes: 0,
                comments: []
            },
            {
                id: 504,
                expertName: "Andrew Yang",
                expertRole: "Entrepreneur & Former Presidential Candidate",
                avatar: "💡",
                text: "L'automazione sta accelerando drammaticamente. Abbiamo bisogno di nuove soluzioni come il reddito di base universale per garantire che i benefici dell'AI siano condivisi equamente nella società.",
                votes: 0,
                comments: []
            }
        ]
    },
    {
        id: 6,
        title: "Responsabilità e Accountability",
        icon: "⚡",
        category: "ethics",
        description: "Quando un sistema AI causa danni, chi è responsabile? Il programmatore, l'azienda, l'utente o l'AI stessa? La questione della responsabilità legale ed etica rimane irrisolta.",
        opinions: [
            {
                id: 601,
                expertName: "Luciano Floridi",
                expertRole: "Professor, Oxford Internet Institute",
                avatar: "🎓",
                text: "La 'responsibility gap' si crea quando le azioni autonome dell'AI rendono difficile attribuire responsabilità morale. Dobbiamo ripensare i nostri framework etici per l'era dell'agentività artificiale.",
                votes: 0,
                comments: []
            },
            {
                id: 602,
                expertName: "Ryan Calo",
                expertRole: "Professor of Law, University of Washington",
                avatar: "⚖️",
                text: "Il diritto sta faticando a tenere il passo con l'AI. Abbiamo bisogno di nuovi modelli di responsabilità che riconoscano la natura distribuita e emergente dei sistemi AI moderni.",
                votes: 0,
                comments: []
            },
            {
                id: 603,
                expertName: "Meredith Whittaker",
                expertRole: "President, Signal Foundation",
                avatar: "🔒",
                text: "Non possiamo permettere alle aziende di nascondersi dietro la complessità tecnica per evitare la responsabilità. Serve una regolamentazione forte con conseguenze reali per i danni causati dall'AI.",
                votes: 0,
                comments: []
            },
            {
                id: 604,
                expertName: "Nick Bostrom",
                expertRole: "Director, Future of Humanity Institute",
                avatar: "🌟",
                text: "Con l'avvento di sistemi sempre più autonomi, potremmo dover sviluppare nuove forme di 'guardianship' per l'AI - strutture che garantiscano che i sistemi potenti rimangano allineati con interessi umani.",
                votes: 0,
                comments: []
            }
        ]
    }
];

// ============================================
// STATE MANAGEMENT
// ============================================

class StateManager {
    constructor() {
        this.loadState();
    }

    loadState() {
        const savedState = localStorage.getItem('aiEthicsHubState');
        if (savedState) {
            const state = JSON.parse(savedState);
            this.mergeVotesAndComments(state);
        }
    }

    mergeVotesAndComments(savedState) {
        conceptsData.forEach(concept => {
            concept.opinions.forEach(opinion => {
                const savedOpinion = savedState.opinions?.[opinion.id];
                if (savedOpinion) {
                    opinion.votes = savedOpinion.votes || 0;
                    opinion.comments = savedOpinion.comments || [];
                    opinion.userVote = savedOpinion.userVote;
                }
            });
        });
    }

    saveState() {
        const state = {
            opinions: {},
            theme: document.documentElement.getAttribute('data-theme')
        };

        conceptsData.forEach(concept => {
            concept.opinions.forEach(opinion => {
                state.opinions[opinion.id] = {
                    votes: opinion.votes,
                    comments: opinion.comments,
                    userVote: opinion.userVote
                };
            });
        });

        localStorage.setItem('aiEthicsHubState', JSON.stringify(state));
    }

    vote(opinionId, voteType) {
        const opinion = this.findOpinion(opinionId);
        if (!opinion) return;

        // Remove previous vote if exists
        if (opinion.userVote === voteType) {
            opinion.votes += voteType === 'up' ? -1 : 1;
            opinion.userVote = null;
        } else {
            // Remove old vote and add new vote
            if (opinion.userVote) {
                opinion.votes += opinion.userVote === 'up' ? -1 : 1;
            }
            opinion.votes += voteType === 'up' ? 1 : -1;
            opinion.userVote = voteType;
        }

        this.saveState();
        return opinion.votes;
    }

    addComment(opinionId, commentText) {
        const opinion = this.findOpinion(opinionId);
        if (!opinion) return;

        const comment = {
            id: Date.now(),
            author: 'Utente Anonimo',
            text: commentText,
            timestamp: new Date().toISOString()
        };

        opinion.comments.push(comment);
        this.saveState();
        return comment;
    }

    findOpinion(opinionId) {
        for (const concept of conceptsData) {
            const opinion = concept.opinions.find(o => o.id === opinionId);
            if (opinion) return opinion;
        }
        return null;
    }
}

const stateManager = new StateManager();

// ============================================
// UI MANAGER
// ============================================

class UIManager {
    constructor() {
        this.currentFilter = 'all';
        this.currentSort = 'default';
        this.initializeEventListeners();
        this.renderConcepts();
        this.initializeTheme();
        this.updateStats();
    }

    initializeEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = e.target.getAttribute('href');
                document.querySelector(target).scrollIntoView({ behavior: 'smooth' });

                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        // Filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.getAttribute('data-filter');
                this.renderConcepts();
            });
        });

        // Sort
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderConcepts();
        });

        // Theme Toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Modal
        document.querySelector('.modal-overlay').addEventListener('click', () => {
            this.closeModal();
        });

        document.querySelector('.modal-close').addEventListener('click', () => {
            this.closeModal();
        });
    }

    initializeTheme() {
        const savedTheme = JSON.parse(localStorage.getItem('aiEthicsHubState') || '{}').theme;
        const theme = savedTheme || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        this.updateThemeIcon(newTheme);
        stateManager.saveState();
    }

    updateThemeIcon(theme) {
        const icon = document.querySelector('.theme-icon');
        icon.textContent = theme === 'light' ? '🌙' : '☀️';
    }

    renderConcepts() {
        const grid = document.getElementById('conceptsGrid');
        let concepts = [...conceptsData];

        // Apply filter
        if (this.currentFilter !== 'all') {
            concepts = concepts.filter(c => c.category === this.currentFilter);
        }

        // Apply sort
        switch (this.currentSort) {
            case 'votes':
                concepts.sort((a, b) => {
                    const aVotes = a.opinions.reduce((sum, o) => sum + o.votes, 0);
                    const bVotes = b.opinions.reduce((sum, o) => sum + o.votes, 0);
                    return bVotes - aVotes;
                });
                break;
            case 'comments':
                concepts.sort((a, b) => {
                    const aComments = a.opinions.reduce((sum, o) => sum + o.comments.length, 0);
                    const bComments = b.opinions.reduce((sum, o) => sum + o.comments.length, 0);
                    return bComments - aComments;
                });
                break;
        }

        grid.innerHTML = concepts.map(concept => this.createConceptCard(concept)).join('');

        // Add click listeners
        document.querySelectorAll('.concept-card').forEach(card => {
            card.addEventListener('click', () => {
                const conceptId = parseInt(card.getAttribute('data-id'));
                this.openConceptModal(conceptId);
            });
        });
    }

    createConceptCard(concept) {
        const totalVotes = concept.opinions.reduce((sum, o) => sum + o.votes, 0);
        const totalComments = concept.opinions.reduce((sum, o) => sum + o.comments.length, 0);

        return `
            <div class="concept-card fade-in" data-id="${concept.id}">
                <div class="concept-header">
                    <div class="concept-icon">${concept.icon}</div>
                    <div class="concept-info">
                        <h3 class="concept-title">${concept.title}</h3>
                        <span class="concept-category category-${concept.category}">${this.getCategoryLabel(concept.category)}</span>
                    </div>
                </div>
                <p class="concept-description">${concept.description}</p>
                <div class="concept-meta">
                    <div class="meta-item">
                        <span>👥</span>
                        <span>${concept.opinions.length} esperti</span>
                    </div>
                    <div class="meta-item">
                        <span>👍</span>
                        <span>${totalVotes} voti</span>
                    </div>
                    <div class="meta-item">
                        <span>💬</span>
                        <span>${totalComments} commenti</span>
                    </div>
                </div>
            </div>
        `;
    }

    getCategoryLabel(category) {
        const labels = {
            ethics: 'Etica',
            society: 'Società',
            technology: 'Tecnologia'
        };
        return labels[category] || category;
    }

    openConceptModal(conceptId) {
        const concept = conceptsData.find(c => c.id === conceptId);
        if (!concept) return;

        const modal = document.getElementById('conceptModal');
        const modalBody = document.getElementById('modalBody');

        modalBody.innerHTML = `
            <div class="modal-header">
                <h2 class="modal-title">${concept.icon} ${concept.title}</h2>
                <span class="concept-category category-${concept.category}">${this.getCategoryLabel(concept.category)}</span>
                <p class="modal-description">${concept.description}</p>
            </div>
            <div class="opinions-list">
                <h3 style="margin-bottom: 1.5rem; font-family: var(--font-display); font-size: 1.5rem;">Opinioni degli Esperti</h3>
                ${concept.opinions.map(opinion => this.createOpinionCard(opinion)).join('')}
            </div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Add event listeners for opinions
        this.attachOpinionListeners();
    }

    createOpinionCard(opinion) {
        const userVote = opinion.userVote;

        return `
            <div class="opinion-card" data-opinion-id="${opinion.id}">
                <div class="opinion-header">
                    <div class="expert-avatar">${opinion.avatar}</div>
                    <div class="expert-info">
                        <div class="expert-name">${opinion.expertName}</div>
                        <div class="expert-role">${opinion.expertRole}</div>
                    </div>
                </div>
                <p class="opinion-text">"${opinion.text}"</p>
                <div class="opinion-actions">
                    <div class="vote-buttons">
                        <button class="vote-btn upvote ${userVote === 'up' ? 'active' : ''}" data-vote="up">👍</button>
                        <span class="vote-count">${opinion.votes}</span>
                        <button class="vote-btn downvote ${userVote === 'down' ? 'active' : ''}" data-vote="down">👎</button>
                    </div>
                    <button class="comment-btn">💬 Commenta (${opinion.comments.length})</button>
                </div>
                <div class="comments-section" style="display: none;">
                    <div class="comment-form">
                        <input type="text" class="comment-input" placeholder="Aggiungi un commento...">
                        <button class="comment-submit">Invia</button>
                    </div>
                    <div class="comments-list">
                        ${opinion.comments.map(c => this.createComment(c)).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    createComment(comment) {
        return `
            <div class="comment">
                <div class="comment-author">${comment.author}</div>
                <div class="comment-text">${comment.text}</div>
            </div>
        `;
    }

    attachOpinionListeners() {
        // Vote buttons
        document.querySelectorAll('.vote-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const opinionCard = e.target.closest('.opinion-card');
                const opinionId = parseInt(opinionCard.getAttribute('data-opinion-id'));
                const voteType = e.target.getAttribute('data-vote');

                const newVotes = stateManager.vote(opinionId, voteType);

                // Update UI
                const voteCount = opinionCard.querySelector('.vote-count');
                voteCount.textContent = newVotes;

                const opinion = stateManager.findOpinion(opinionId);
                opinionCard.querySelectorAll('.vote-btn').forEach(b => b.classList.remove('active'));
                if (opinion.userVote) {
                    opinionCard.querySelector(`.vote-btn.${opinion.userVote === 'up' ? 'upvote' : 'downvote'}`).classList.add('active');
                }

                this.renderConcepts();
            });
        });

        // Comment buttons
        document.querySelectorAll('.comment-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const commentsSection = e.target.closest('.opinion-card').querySelector('.comments-section');
                commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
            });
        });

        // Comment submit
        document.querySelectorAll('.comment-submit').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const opinionCard = e.target.closest('.opinion-card');
                const opinionId = parseInt(opinionCard.getAttribute('data-opinion-id'));
                const input = opinionCard.querySelector('.comment-input');
                const commentText = input.value.trim();

                if (commentText) {
                    const comment = stateManager.addComment(opinionId, commentText);
                    const commentsList = opinionCard.querySelector('.comments-list');
                    commentsList.insertAdjacentHTML('beforeend', this.createComment(comment));
                    input.value = '';

                    // Update comment count
                    const commentBtn = opinionCard.querySelector('.comment-btn');
                    const opinion = stateManager.findOpinion(opinionId);
                    commentBtn.textContent = `💬 Commenta (${opinion.comments.length})`;

                    this.renderConcepts();
                }
            });
        });

        // Comment input enter key
        document.querySelectorAll('.comment-input').forEach(input => {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.target.closest('.comment-form').querySelector('.comment-submit').click();
                }
            });
        });
    }

    closeModal() {
        const modal = document.getElementById('conceptModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    updateStats() {
        document.getElementById('conceptCount').textContent = conceptsData.length;

        const totalExperts = new Set();
        let totalOpinions = 0;

        conceptsData.forEach(concept => {
            totalOpinions += concept.opinions.length;
            concept.opinions.forEach(opinion => {
                totalExperts.add(opinion.expertName);
            });
        });

        document.getElementById('expertCount').textContent = totalExperts.size;
        document.getElementById('opinionCount').textContent = totalOpinions;
    }
}

// ============================================
// INITIALIZE APP
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    new UIManager();

    // Add scroll effect to navbar
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = 'var(--shadow-lg)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all concept cards
    setTimeout(() => {
        document.querySelectorAll('.concept-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }, 100);
});
