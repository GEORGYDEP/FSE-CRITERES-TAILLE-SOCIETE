# 🎮 L'Inspecteur des Entreprises

## 📋 Description
Jeu pédagogique interactif pour apprendre la classification des entreprises selon leur taille (Microsociété, Petite Entreprise, Grande Entreprise) selon la législation belge.

**Créé pour les élèves de l'Institut Saint-Luc de Frameries par Mr Depret**

---

## 🚀 Installation sur GitHub Pages

### Étape 1 : Créer un repository GitHub
1. Allez sur GitHub.com et créez un nouveau repository
2. Nommez-le par exemple : `inspecteur-entreprises`
3. Cochez "Add a README file"

### Étape 2 : Uploader les fichiers
1. Uploadez les fichiers suivants dans le repository :
   - `index.html`
   - `game.js`

### Étape 3 : Activer GitHub Pages
1. Allez dans Settings > Pages
2. Dans "Source", sélectionnez "main" branch
3. Cliquez sur "Save"
4. Votre jeu sera accessible à : `https://votre-nom.github.io/inspecteur-entreprises/`

---

## 🎯 Caractéristiques du jeu

### ✨ Fonctionnalités
- **25 entreprises soigneusement conçues** avec progression pédagogique
- **3 niveaux de difficulté** : Entraînement, Pratique, Expert
- **Interface visuelle intuitive** avec jauges et indicateurs colorés
- **Validation d'email ISTLM** (format : prenom.nom@istlm.org)
- **Feedback immédiat** avec explications détaillées
- **Récapitulatif imprimable** des résultats
- **Responsive design** adapté aux tablettes et ordinateurs

### 📊 Règles de classification
**Microsociété** : 0 ou 1 critère dépassé parmi :
- Travailleurs > 10
- CA > 900.000€
- Bilan > 450.000€

**Petite Entreprise (PE)** : 0 ou 1 critère dépassé parmi :
- Travailleurs > 50
- CA > 11.250.000€
- Bilan > 6.000.000€

**Grande Entreprise (GE)** : 
- 2 ou 3 critères dépassés (seuils PE)
- OU cotée en bourse (automatique)

---

## 📚 Liste des 25 entreprises

### 🟢 NIVEAU 1 : ENTRAÎNEMENT (5 entreprises)
**Objectif** : Comprendre les bases de la classification

1. **Boulangerie Delrue** (Microsociété)
   - 5 travailleurs, 250.000€ CA, 180.000€ bilan
   - *Pédagogie* : Aucun critère dépassé, cas très clair

2. **Garage Dupont & Fils** (Petite Entreprise)
   - 35 travailleurs, 2.800.000€ CA, 1.500.000€ bilan
   - *Pédagogie* : 0 critère dépassé PE, tous en dessous

3. **Industrie Métallique Wallon** (Grande Entreprise)
   - 180 travailleurs, 25.000.000€ CA, 15.000.000€ bilan
   - *Pédagogie* : 3 critères dépassés, cas évident de GE

4. **FinTech Solutions SA** (Grande Entreprise)
   - 12 travailleurs, 1.200.000€ CA, 800.000€ bilan, **COTÉE**
   - *Pédagogie* : Introduction du concept "cotée en bourse = GE automatique"

5. **Salon de Coiffure Beauté** (Microsociété)
   - 8 travailleurs, 320.000€ CA, 580.000€ bilan
   - *Pédagogie* : 1 seul critère micro dépassé (bilan)

---

### 🟡 NIVEAU 2 : PRATIQUE (10 entreprises)
**Objectif** : Maîtriser le comptage des critères

6. **Restaurant Le Gourmet** (Petite Entreprise)
   - 50 travailleurs, 1.800.000€ CA, 950.000€ bilan
   - *Pédagogie* : Exactement 50 travailleurs (à la limite mais pas dépassée)

7. **Construction Lemaire** (Grande Entreprise)
   - 95 travailleurs, 18.000.000€ CA, 8.500.000€ bilan
   - *Pédagogie* : 2 critères dépassés (travailleurs + CA)

8. **Épicerie Bio Nature** (Microsociété)
   - 3 travailleurs, 420.000€ CA, 220.000€ bilan
   - *Pédagogie* : Tous critères en dessous des seuils micro

9. **Cabinet Comptable Fiscalys** (Petite Entreprise)
   - 28 travailleurs, 3.200.000€ CA, 1.100.000€ bilan
   - *Pédagogie* : Aucun critère PE dépassé

10. **Usine Textile du Nord** (Grande Entreprise)
    - 220 travailleurs, 32.000.000€ CA, 4.200.000€ bilan
    - *Pédagogie* : 2 critères dépassés (travailleurs + CA)

11. **Pressing Express** (Microsociété)
    - 4 travailleurs, 180.000€ CA, 520.000€ bilan
    - *Pédagogie* : 1 critère micro dépassé (bilan)

12. **Imprimerie Graphique Plus** (Petite Entreprise)
    - 62 travailleurs, 4.800.000€ CA, 2.100.000€ bilan
    - *Pédagogie* : 1 critère PE dépassé (travailleurs)

13. **Agroalimentaire Belge SA** (Grande Entreprise)
    - 340 travailleurs, 68.000.000€ CA, 42.000.000€ bilan
    - *Pédagogie* : 3 critères dépassés, GE évidente

14. **Fleuriste Les Roses** (Microsociété)
    - 2 travailleurs, 95.000€ CA, 65.000€ bilan
    - *Pédagogie* : Très petite entreprise, 0 critère dépassé

15. **Menuiserie Bois Noble** (Petite Entreprise)
    - 18 travailleurs, 1.650.000€ CA, 7.200.000€ bilan
    - *Pédagogie* : 1 critère PE dépassé (bilan seulement)

---

### 🔴 NIVEAU 3 : EXPERT (10 entreprises)
**Objectif** : Analyser les cas limites et piégeux

16. **Consultance IT Solutions** (Petite Entreprise)
    - 49 travailleurs, 5.800.000€ CA, 2.300.000€ bilan
    - *Pédagogie* : PIÈGE ! 49 travailleurs (juste en dessous de 50) = 0 critère dépassé

17. **Transport Logistique Express** (Grande Entreprise)
    - 85 travailleurs, 11.250.000€ CA, 5.100.000€ bilan
    - *Pédagogie* : CA exactement à 11.250.000€ (dépassé), 2 critères dépassés

18. **Boutique Mode & Style** (Microsociété)
    - 6 travailleurs, 720.000€ CA, 380.000€ bilan
    - *Pédagogie* : 0 critère micro dépassé, cas simple

19. **Électricité Services Pro** (Petite Entreprise)
    - 51 travailleurs, 3.400.000€ CA, 1.800.000€ bilan
    - *Pédagogie* : 1 seul critère dépassé (51 travailleurs)

20. **StartUp Digital Invest** (Grande Entreprise)
    - 8 travailleurs, 450.000€ CA, 280.000€ bilan, **COTÉE**
    - *Pédagogie* : PIÈGE ! Très petits chiffres MAIS cotée = GE automatique

21. **Pharmacie Santé Plus** (Microsociété)
    - 7 travailleurs, 1.250.000€ CA, 450.001€ bilan
    - *Pédagogie* : Bilan juste au-dessus du seuil micro (450.000€) mais 1 seul critère = micro

22. **Auto-École Conduite Sûre** (Microsociété)
    - 10 travailleurs, 380.000€ CA, 195.000€ bilan
    - *Pédagogie* : Exactement 10 travailleurs (à la limite mais pas dépassée)

23. **Pâtisserie Artisanale Deluxe** (Microsociété)
    - 9 travailleurs, 900.000€ CA, 320.000€ bilan
    - *Pédagogie* : CA exactement à 900.000€ (pas dépassé)

24. **Immobilier Invest Group** (Grande Entreprise)
    - 55 travailleurs, 11.300.000€ CA, 4.850.000€ bilan
    - *Pédagogie* : 2 critères dépassés (travailleurs + CA)

25. **Architecture & Design Studio** (Petite Entreprise)
    - 42 travailleurs, 8.900.000€ CA, 3.200.000€ bilan
    - *Pédagogie* : 0 critère dépassé, cas complexe mais PE

---

## 🎓 Objectifs pédagogiques

### Compétences développées
✅ **Analyse de données** : Interpréter 3 critères simultanément
✅ **Classification** : Appliquer des règles de catégorisation
✅ **Pensée critique** : Identifier les cas limites et exceptions
✅ **Attention aux détails** : Repérer les seuils exacts (50 vs 51)
✅ **Compréhension des règles** : Assimiler le système "0-1 / 2-3 critères"

### Cas spéciaux traités
- ✓ Entreprises cotées en bourse (automatiquement GE)
- ✓ Valeurs exactement sur les seuils (50, 11.250.000€, etc.)
- ✓ Distinction entre seuils micro et PE
- ✓ Comptage précis des critères dépassés

---

## 💡 Conseils d'utilisation en classe

### 📱 En autonomie
- Les élèves peuvent jouer individuellement
- Chacun utilise son email ISTLM
- Résultats imprimables pour le portfolio

### 👥 En groupe
- Projet sur écran avec discussion collective
- Débat sur les cas limites
- Comparaison des stratégies d'analyse

### 📊 Évaluation formative
- Utiliser les résultats imprimés pour le suivi
- Identifier les concepts mal compris
- Révision ciblée sur les cas difficiles

---

## 🛠️ Technologies utilisées
- HTML5
- CSS3 (Tailwind CSS)
- JavaScript vanilla
- Font Awesome icons
- Google Fonts (Poppins)

---

## 📧 Contact
**Créé par Mr Depret**  
Institut Saint-Luc de Frameries

---

## 📜 Licence
Matériel pédagogique créé pour l'ISTLM. Utilisation libre en contexte éducatif.

---

**Bonne chance aux élèves ! 🎓📊**