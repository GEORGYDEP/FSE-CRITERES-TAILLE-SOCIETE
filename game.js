// Base de données des 25 entreprises - Progression pédagogique réfléchie
const companies = [
    // ===== NIVEAU 1 : ENTRAÎNEMENT (5 entreprises) =====
    {
        name: "Boulangerie Delrue",
        workers: 5,
        revenue: 250000,
        balance: 180000,
        stockMarket: false,
        correct: "micro",
        level: 1
    },
    {
        name: "Garage Dupont & Fils",
        workers: 35,
        revenue: 2800000,
        balance: 1500000,
        stockMarket: false,
        correct: "pe",
        level: 1
    },
    {
        name: "Industrie Métallique Wallon",
        workers: 180,
        revenue: 25000000,
        balance: 15000000,
        stockMarket: false,
        correct: "ge",
        level: 1
    },
    {
        name: "FinTech Solutions SA",
        workers: 12,
        revenue: 1200000,
        balance: 800000,
        stockMarket: true,
        correct: "ge",
        level: 1
    },
    {
        name: "Salon de Coiffure Beauté",
        workers: 8,
        revenue: 320000,
        balance: 580000,
        stockMarket: false,
        correct: "micro",
        level: 1
    },
    
    // ===== NIVEAU 2 : PRATIQUE (10 entreprises) =====
    {
        name: "Restaurant Le Gourmet",
        workers: 50,
        revenue: 1800000,
        balance: 950000,
        stockMarket: false,
        correct: "pe",
        level: 2
    },
    {
        name: "Construction Lemaire",
        workers: 95,
        revenue: 18000000,
        balance: 8500000,
        stockMarket: false,
        correct: "ge",
        level: 2
    },
    {
        name: "Épicerie Bio Nature",
        workers: 3,
        revenue: 420000,
        balance: 220000,
        stockMarket: false,
        correct: "micro",
        level: 2
    },
    {
        name: "Cabinet Comptable Fiscalys",
        workers: 28,
        revenue: 3200000,
        balance: 1100000,
        stockMarket: false,
        correct: "pe",
        level: 2
    },
    {
        name: "Usine Textile du Nord",
        workers: 220,
        revenue: 32000000,
        balance: 4200000,
        stockMarket: false,
        correct: "ge",
        level: 2
    },
    {
        name: "Pressing Express",
        workers: 4,
        revenue: 180000,
        balance: 520000,
        stockMarket: false,
        correct: "micro",
        level: 2
    },
    {
        name: "Imprimerie Graphique Plus",
        workers: 62,
        revenue: 4800000,
        balance: 2100000,
        stockMarket: false,
        correct: "pe",
        level: 2
    },
    {
        name: "Agroalimentaire Belge SA",
        workers: 340,
        revenue: 68000000,
        balance: 42000000,
        stockMarket: false,
        correct: "ge",
        level: 2
    },
    {
        name: "Fleuriste Les Roses",
        workers: 2,
        revenue: 95000,
        balance: 65000,
        stockMarket: false,
        correct: "micro",
        level: 2
    },
    {
        name: "Menuiserie Bois Noble",
        workers: 18,
        revenue: 1650000,
        balance: 7200000,
        stockMarket: false,
        correct: "pe",
        level: 2
    },
    
    // ===== NIVEAU 3 : EXPERT (10 entreprises) - CAS PIEGEUX =====
    {
        name: "Consultance IT Solutions",
        workers: 49,
        revenue: 5800000,
        balance: 2300000,
        stockMarket: false,
        correct: "pe",
        level: 3
    },
    {
        name: "Transport Logistique Express",
        workers: 85,
        revenue: 11250000,
        balance: 5100000,
        stockMarket: false,
        correct: "ge",
        level: 3
    },
    {
        name: "Boutique Mode & Style",
        workers: 6,
        revenue: 720000,
        balance: 380000,
        stockMarket: false,
        correct: "micro",
        level: 3
    },
    {
        name: "Électricité Services Pro",
        workers: 51,
        revenue: 3400000,
        balance: 1800000,
        stockMarket: false,
        correct: "pe",
        level: 3
    },
    {
        name: "StartUp Digital Invest",
        workers: 8,
        revenue: 450000,
        balance: 280000,
        stockMarket: true,
        correct: "ge",
        level: 3
    },
    {
        name: "Pharmacie Santé Plus",
        workers: 7,
        revenue: 1250000,
        balance: 450001,
        stockMarket: false,
        correct: "micro",
        level: 3
    },
    {
        name: "Auto-École Conduite Sûre",
        workers: 10,
        revenue: 380000,
        balance: 195000,
        stockMarket: false,
        correct: "micro",
        level: 3
    },
    {
        name: "Pâtisserie Artisanale Deluxe",
        workers: 9,
        revenue: 900000,
        balance: 320000,
        stockMarket: false,
        correct: "micro",
        level: 3
    },
    {
        name: "Immobilier Invest Group",
        workers: 55,
        revenue: 11300000,
        balance: 4850000,
        stockMarket: false,
        correct: "ge",
        level: 3
    },
    {
        name: "Architecture & Design Studio",
        workers: 42,
        revenue: 8900000,
        balance: 3200000,
        stockMarket: false,
        correct: "pe",
        level: 3
    }
];

// Variables globales du jeu
let currentCompanyIndex = 0;
let score = 0;
let userEmail = "";
let gameAnswers = [];

// Démarrage du jeu
function startGame() {
    const emailInput = document.getElementById('emailInput');
    const email = emailInput.value.trim();
    
    // Validation de l'email
    const emailRegex = /^[a-z]+\.[a-z]+@istlm\.org$/i;
    if (!emailRegex.test(email)) {
        alert("⚠️ Format d'email invalide !\n\nVeuillez utiliser le format : prenom.nom@istlm.org");
        emailInput.focus();
        return;
    }
    
    userEmail = email;
    document.getElementById('displayEmail').textContent = email;
    document.getElementById('finalEmail').textContent = email;
    
    // Masquer l'écran d'accueil et afficher le jeu
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    
    // Charger la première entreprise
    loadCompany();
}

// Charger une entreprise
function loadCompany() {
    if (currentCompanyIndex >= companies.length) {
        showResults();
        return;
    }
    
    const company = companies[currentCompanyIndex];
    
    // Mise à jour des informations
    document.getElementById('currentCompanyNum').textContent = currentCompanyIndex + 1;
    document.getElementById('currentLevel').textContent = company.level;
    document.getElementById('companyName').textContent = company.name;
    document.getElementById('workers').textContent = company.workers;
    document.getElementById('revenue').textContent = formatNumber(company.revenue) + ' €';
    document.getElementById('balance').textContent = formatNumber(company.balance) + ' €';
    document.getElementById('stockMarket').textContent = company.stockMarket ? 'OUI' : 'NON';
    
    // Mise à jour des jauges
    updateGauge('workers', company.workers);
    updateGauge('revenue', company.revenue);
    updateGauge('balance', company.balance);
    
    // Mise à jour de la barre de progression
    const progress = ((currentCompanyIndex) / companies.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Réinitialiser les tiroirs
    const tiroirs = document.querySelectorAll('.tiroir');
    tiroirs.forEach(tiroir => {
        tiroir.classList.remove('active', 'error');
    });
}

// Mise à jour des jauges visuelles
function updateGauge(type, value) {
    let percentage, isExceeded, threshold, microThreshold, label;
    
    if (type === 'workers') {
        threshold = 50;
        microThreshold = 10;
        percentage = Math.min((value / 100) * 100, 100);
        isExceeded = value > threshold;
        label = `Seuil : ${threshold} (PE) / ${microThreshold} (Micro)`;
    } else if (type === 'revenue') {
        threshold = 11250000;
        microThreshold = 900000;
        percentage = Math.min((value / 20000000) * 100, 100);
        isExceeded = value > threshold;
        label = `Seuil : ${formatNumber(threshold)}€ (PE) / ${formatNumber(microThreshold)}€ (Micro)`;
    } else if (type === 'balance') {
        threshold = 6000000;
        microThreshold = 450000;
        percentage = Math.min((value / 10000000) * 100, 100);
        isExceeded = value > threshold;
        label = `Seuil : ${formatNumber(threshold)}€ (PE) / ${formatNumber(microThreshold)}€ (Micro)`;
    }
    
    const gauge = document.getElementById(type + 'Gauge');
    gauge.style.width = percentage + '%';
    gauge.textContent = label;
    
    if (isExceeded) {
        gauge.classList.remove('jauge-ok');
        gauge.classList.add('jauge-depasse');
    } else {
        gauge.classList.remove('jauge-depasse');
        gauge.classList.add('jauge-ok');
    }
}

// Classification de l'entreprise par l'élève
function classifyCompany(classification) {
    const company = companies[currentCompanyIndex];
    const isCorrect = classification === company.correct;
    
    // Enregistrer la réponse
    gameAnswers.push({
        company: company,
        userAnswer: classification,
        isCorrect: isCorrect
    });
    
    if (isCorrect) {
        score++;
        showFeedback(true, classification);
    } else {
        showFeedback(false, classification);
    }
    
    // Mise à jour du score
    document.getElementById('score').textContent = score;
}

// Afficher le feedback
function showFeedback(isCorrect, userAnswer) {
    const company = companies[currentCompanyIndex];
    const modal = document.getElementById('feedbackModal');
    const overlay = document.getElementById('overlay');
    const icon = document.getElementById('feedbackIcon');
    const title = document.getElementById('feedbackTitle');
    const text = document.getElementById('feedbackText');
    
    overlay.classList.add('show');
    modal.classList.add('show');
    
    if (isCorrect) {
        icon.className = 'fas fa-check-circle text-8xl mb-4 text-green-500';
        title.textContent = '✅ Excellent !';
        title.className = 'text-3xl font-bold mb-4 text-green-600';
        
        let explanation = getExplanation(company);
        text.textContent = explanation;
        text.className = 'text-xl text-gray-600 mb-6';
    } else {
        icon.className = 'fas fa-times-circle text-8xl mb-4 text-red-500';
        title.textContent = '❌ Erreur !';
        title.className = 'text-3xl font-bold mb-4 text-red-600';
        
        let explanation = getExplanation(company);
        text.innerHTML = `<strong>Votre réponse : ${getClassificationLabel(userAnswer)}</strong><br><br>` + explanation;
        text.className = 'text-xl text-gray-600 mb-6';
    }
}

// Obtenir l'explication de la classification
function getExplanation(company) {
    let exceededPE = 0;
    let exceededMicro = 0;
    let details = [];
    
    // Vérifier les critères PE
    if (company.workers > 50) {
        exceededPE++;
        details.push(`👥 Travailleurs (${company.workers}) > 50`);
    }
    if (company.revenue > 11250000) {
        exceededPE++;
        details.push(`💰 CA (${formatNumber(company.revenue)}€) > 11.250.000€`);
    }
    if (company.balance > 6000000) {
        exceededPE++;
        details.push(`⚖️ Bilan (${formatNumber(company.balance)}€) > 6.000.000€`);
    }
    
    // Vérifier les critères Micro
    if (company.workers > 10) exceededMicro++;
    if (company.revenue > 900000) exceededMicro++;
    if (company.balance > 450000) exceededMicro++;
    
    let explanation = "";
    
    if (company.stockMarket) {
        explanation = "🏦 Cette entreprise est cotée en bourse → automatiquement Grande Entreprise (même avec de petits chiffres).";
    } else if (company.correct === "micro") {
        explanation = `Cette entreprise est une Microsociété car elle ne dépasse ${exceededMicro} critère(s) micro maximum.\n\n`;
        if (details.length === 0) {
            explanation += "Aucun critère PE n'est dépassé.";
        } else {
            explanation += "Critères PE dépassés : " + details.join(", ");
        }
    } else if (company.correct === "pe") {
        explanation = `Cette entreprise est une Petite Entreprise car elle dépasse ${exceededPE} critère(s) PE (≤ 1 requis).\n\n`;
        if (details.length > 0) {
            explanation += "Critères dépassés : " + details.join(", ");
        }
    } else if (company.correct === "ge") {
        explanation = `Cette entreprise est une Grande Entreprise car elle dépasse ${exceededPE} critères PE (≥ 2 requis).\n\n`;
        explanation += "Critères dépassés : " + details.join(", ");
    }
    
    return explanation;
}

// Label de classification
function getClassificationLabel(classification) {
    const labels = {
        'micro': 'Microsociété',
        'pe': 'Petite Entreprise',
        'ge': 'Grande Entreprise'
    };
    return labels[classification] || classification;
}

// Passer à l'entreprise suivante
function nextCompany() {
    const modal = document.getElementById('feedbackModal');
    const overlay = document.getElementById('overlay');
    
    modal.classList.remove('show');
    overlay.classList.remove('show');
    
    currentCompanyIndex++;
    loadCompany();
}

// Afficher les résultats finaux
function showResults() {
    document.getElementById('gameScreen').classList.add('hidden');
    document.getElementById('resultsScreen').classList.remove('hidden');
    
    const correctCount = gameAnswers.filter(a => a.isCorrect).length;
    const wrongCount = gameAnswers.length - correctCount;
    const percentage = Math.round((correctCount / gameAnswers.length) * 100);
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('wrongCount').textContent = wrongCount;
    document.getElementById('percentageScore').textContent = percentage + '%';
    
    // Remplir le tableau des réponses
    const tbody = document.getElementById('answersTableBody');
    tbody.innerHTML = '';
    
    gameAnswers.forEach((answer, index) => {
        const company = answer.company;
        const row = document.createElement('tr');
        row.className = answer.isCorrect ? 'bg-green-50' : 'bg-red-50';
        
        row.innerHTML = `
            <td class="p-3 font-semibold">${index + 1}. ${company.name}</td>
            <td class="p-3 text-center">${company.workers}</td>
            <td class="p-3 text-center">${formatNumber(company.revenue)}</td>
            <td class="p-3 text-center">${formatNumber(company.balance)}</td>
            <td class="p-3 text-center">${company.stockMarket ? '✓' : '✗'}</td>
            <td class="p-3 text-center font-bold">${getClassificationLabel(answer.userAnswer)}</td>
            <td class="p-3 text-center text-2xl">${answer.isCorrect ? '✅' : '❌'}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Recommencer le jeu
function restartGame() {
    currentCompanyIndex = 0;
    score = 0;
    gameAnswers = [];
    
    document.getElementById('resultsScreen').classList.add('hidden');
    document.getElementById('welcomeScreen').classList.remove('hidden');
    document.getElementById('emailInput').value = userEmail;
}

// Formater les nombres
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Permettre de valider avec Enter dans le champ email
    document.getElementById('emailInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            startGame();
        }
    });
});