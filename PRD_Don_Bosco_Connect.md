# PRD : Plateforme Éducative "Don Bosco Connect"

## 1. Vision du Projet
Transformer l'expérience éducative de l'école et du collège **Don Bosco à Tunis** via un écosystème numérique unifié. La plateforme combine une gestion administrative rigoureuse, une collaboration fluide et un apprentissage personnalisé par l'Intelligence Artificielle (Adaptive Learning).

---

## 2. Architecture Multi-Plateforme
Le système repose sur une base de code partagée pour garantir une cohérence totale :
* **Web :** Application React.js pour les navigateurs.
* **Mobile :** Application React Native (iOS & Android) pour les élèves et parents.
* **Desktop :** Application Electron (Windows/macOS) pour l'administration et les enseignants.

---

## 3. Profils Utilisateurs & Interfaces (UX Proportionnelle)

### 🛡️ Volet A : Administration (Contrôle & Pilotage)
* **Gestion des Effectifs :** Inscription, affectation des classes (7ème, 8ème, etc.) et des matières.
* **Dashboard Décisionnel :** Analyse des performances globales de l'établissement.
* **Alerte IA :** Identification automatique des élèves nécessitant une intervention pédagogique immédiate.

### 👨‍🏫 Volet B : Enseignants (Support & Création)
* **Espace de Classe Virtuel :** Dépôt de supports (PDF, Vidéos, Exercices).
* **Assistant IA :** Génération automatique de quiz différenciés basés sur le contenu du cours.
* **Feedback Temps Réel :** Analyse anonymisée du niveau de compréhension de la classe.

### 🎓 Volet C : Élèves (Apprentissage & Gamification)
* **Parcours Adaptatif :** L'IA ajuste la difficulté des exercices en fonction des réussites/échecs de l'élève.
* **Mentor IA 24/7 :** Chatbot capable d'expliquer les leçons en utilisant uniquement les sources du professeur.
* **Système de Progression :** Points d'expérience (XP), badges de réussite et classements pour stimuler l'engagement.

### 👪 Volet D : Parents (Suivi & Lien)
* **Tableau de Bord Enfant :** Suivi des notes, absences et comportement en temps réel.
* **Communication :** Messagerie directe avec les enseignants et l'administration.
* **Rapports de Progrès :** Synthèse hebdomadaire sur les points forts et les axes d'amélioration de l'élève.

---

## 4. Spécifications Techniques (Stack Open Source)

| Composant | Technologie |
| :--- | :--- |
| **Backend** | Python (Django / FastAPI) |
| **Base de Données** | PostgreSQL + pgvector (pour la mémoire de l'IA) |
| **IA Locale** | Ollama (Modèle Qwen ou Llama 3) |
| **Frontend** | React / Tailwind CSS / React Native |
| **Infrastructure** | Docker & Docker Compose |

---

## 5. Logique d'Intelligence Artificielle
L'IA ne remplace pas le professeur mais agit comme un support proportionnel :
1.  **Vectorisation :** Chaque document déposé est indexé sémantiquement.
2.  **Adaptive Testing :** Si l'élève échoue à une question, l'IA propose une explication alternative simplifiée avant de passer à la suite.
3.  **Scaffolding :** Aide progressive (indices) pour amener l'élève vers un niveau supérieur de formation.

---

## 6. Sécurité & Confidentialité
* Hébergement local (Tunisie) privilégié pour la souveraineté des données.
* Conformité avec les directives de l'INPDP.
* Isolation stricte des données entre les différentes classes et utilisateurs.
