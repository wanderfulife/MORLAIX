// 🚉 ENQUÊTE GARE DE MORLAIX
// Questionnaire voyageurs montants

export const templateSurveyQuestions = [
    {
        id: "Q1",
        text: "Quelle est la raison de votre présence en gare ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Je vais prendre le train", next: "Q2" },
            { id: 2, text: "Je viens de descendre du train", next: "end" },
            { id: 3, text: "Autre raison (accompagnement, achat billet, commerces en gare…)", next: "end" }
        ]
    },

    // === MONTANTS (Q1 = 1) ===

    // 📍 Q2 - Origine du déplacement
    {
        id: "Q2",
        text: "Quelle est l'origine de votre déplacement ? D'où êtes-vous parti pour arriver à la gare ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Morlaix", next: "Q2a_Morlaix" },
            { id: 2, text: "Autre commune", next: "Q2_Autre" }
        ]
    },

    // 🏙️ Q2 - Autre commune
    {
        id: "Q2_Autre",
        text: "Préciser le nom de la commune :",
        type: 'commune',
        next: "Q3"
    },

    // 🏘️ Q2a - Nom de rue - Morlaix
    {
        id: "Q2a_Morlaix",
        text: "De quelle rue de Morlaix venez-vous ?",
        type: 'street',
        streetFile: "morlaix.json",
        next: "Q3"
    },

    // 🚗 Q3 - Mode de transport utilisé pour se rendre à la gare
    {
        id: "Q3",
        text: "Quel mode de transport avez-vous utilisé pour vous rendre à la gare ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "À pied", next: "Q4" },
            { id: 2, text: "En voiture - en tant que conducteur", next: "Q3a" },
            { id: 3, text: "En voiture - en tant que passager", next: "Q4" },
            { id: 4, text: "En covoiturage avec un autre usager du train", next: "Q4" },
            { id: 5, text: "En bus/car", next: "Q3b" },
            { id: 6, text: "À vélo", next: "Q3c" },
            { id: 7, text: "En trottinette", next: "Q3c" },
            { id: 8, text: "En Taxi/VTC", next: "Q4" },
            { id: 9, text: "En 2 roues motorisé (Moto, scooter…)", next: "Q3a" },
            { id: 10, text: "En train - je fais une correspondance", next: "Q4" },
            { id: 11, text: "Autre", next: "Q3_Autre" }
        ]
    },

    // 📝 Q3 - Autre mode de transport
    {
        id: "Q3_Autre",
        text: "Préciser :",
        type: 'freeText',
        freeTextPlaceholder: "Préciser le mode de transport...",
        next: "Q4"
    },

    // 🅿️ Q3a - Lieu de stationnement (si Q3 = 2 ou 9)
    {
        id: "Q3a",
        text: "Où avez-vous stationné votre véhicule ?",
        type: 'singleChoice',
        image: "plan.png",
        options: [
            { id: 1, text: "Sur le parking gare longue durée au Nord", next: "Q3a2" },
            { id: 2, text: "Sur le parking abonnés Korrigo au Nord", next: "Q3a2" },
            { id: 3, text: "Sur le parking Léon Blum gratuit au Nord-Est", next: "Q3a2" },
            { id: 4, text: "Sur parking Ville réservé aux habitants du quartier près du pont Bellec", next: "Q3a2" },
            { id: 5, text: "Sur une autre place en voirie ou parking au nord de la gare", next: "Q3a2" },
            { id: 6, text: "Sur une autre place en voirie ou parking au sud de la gare", next: "Q3a2" },
            { id: 7, text: "Sur un stationnement privé (box ou place de parking privée)", next: "Q3a2" }
        ]
    },

    // ⏱️ Q3a' - Durée de stationnement
    {
        id: "Q3a2",
        text: "Combien de temps allez-vous laisser votre voiture stationnée ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Moins de 2 heures", next: "Q4" },
            { id: 2, text: "Une demi-journée (entre 2 et 4 heures)", next: "Q4" },
            { id: 3, text: "Une journée entière (entre 4h et 12h)", next: "Q4" },
            { id: 4, text: "2 à 3 jours", next: "Q4" },
            { id: 5, text: "3 à 6 jours", next: "Q4" },
            { id: 6, text: "1 semaine ou plus", next: "Q4" }
        ]
    },

    // 🚌 Q3b - Ligne de bus/car (si Q3 = 5)
    {
        id: "Q3b",
        text: "Quelle ligne de bus/car avez-vous emprunté ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Ligne 1 Lineotim", next: "Q4" },
            { id: 2, text: "Ligne 3 Lineotim", next: "Q4" },
            { id: 3, text: "Ligne 20 Lineotim", next: "Q4" },
            { id: 4, text: "Ligne 30 Lineotim", next: "Q4" },
            { id: 5, text: "Ligne 40 Lineotim", next: "Q4" },
            { id: 6, text: "Ligne 70 Lineotim", next: "Q4" },
            { id: 7, text: "Ligne 80 Lineotim", next: "Q4" },
            { id: 8, text: "Ligne 929 BreizhGo", next: "Q4" },
            { id: 9, text: "Ligne 960 BreizhGo", next: "Q4" },
            { id: 10, text: "Car scolaire", next: "Q4" },
            { id: 11, text: "Autre", next: "Q3b_Autre" }
        ]
    },

    // 📝 Q3b - Autre ligne de bus
    {
        id: "Q3b_Autre",
        text: "Préciser :",
        type: 'freeText',
        freeTextPlaceholder: "Préciser la ligne de bus/car...",
        next: "Q4"
    },

    // 🚲 Q3c - Lieu de stationnement vélo/trottinette (si Q3 = 6 ou 7)
    {
        id: "Q3c",
        text: "Où avez-vous stationné votre vélo/trottinette ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Dans une consigne sécurisée BreizhGo", next: "Q4" },
            { id: 2, text: "Sur un arceau en libre-service", next: "Q4" },
            { id: 3, text: "Je le transporte avec moi dans le train", next: "Q4" },
            { id: 4, text: "Autre", next: "Q3c_Autre" }
        ]
    },

    // 📝 Q3c - Autre stationnement vélo
    {
        id: "Q3c_Autre",
        text: "Préciser :",
        type: 'freeText',
        freeTextPlaceholder: "Préciser le lieu de stationnement...",
        next: "Q4"
    },

    // 🎫 Q4 - Abonnement TER
    {
        id: "Q4",
        text: "Possédez-vous un abonnement TER ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Oui", next: "Q5" },
            { id: 2, text: "Non", next: "Q5" }
        ]
    },

    // 🚉 Q5 - Gare de destination finale
    {
        id: "Q5",
        text: "Quelle sera votre gare de destination finale ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Rennes", next: "Q6" },
            { id: 2, text: "Paris-Montparnasse", next: "Q6" },
            { id: 3, text: "Saint-Brieuc", next: "Q6" },
            { id: 4, text: "Guingamp", next: "Q6" },
            { id: 5, text: "Landerneau", next: "Q6" },
            { id: 6, text: "Brest", next: "Q6" },
            { id: 7, text: "Quimper", next: "Q6" },
            { id: 8, text: "Autre", next: "Q5_Autre" }
        ]
    },

    // 🚄 Q5 - Autre gare de destination
    {
        id: "Q5_Autre",
        text: "Préciser :",
        type: 'gare',
        next: "Q6"
    },

    // 🎯 Q6 - Motif du déplacement en train
    {
        id: "Q6",
        text: "Quel est le motif de votre déplacement en train ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Je me rends sur mon lieu de travail", next: "Q7" },
            { id: 2, text: "Je me rends sur mon lieu d'études", next: "Q7" },
            { id: 3, text: "Je rentre à mon domicile principal", next: "Q6a" },
            { id: 4, text: "Déplacement professionnel", next: "Q7" },
            { id: 5, text: "Loisirs, tourisme", next: "Q7" },
            { id: 6, text: "Autres", next: "Q6_Autre" }
        ]
    },

    // 📝 Q6 - Autre motif
    {
        id: "Q6_Autre",
        text: "Préciser (Achats, démarches administratives, RDV médical...) :",
        type: 'freeText',
        freeTextPlaceholder: "Décrire le motif de votre déplacement...",
        next: "Q7"
    },

    // 🏠 Q6a - Raison de la venue à Morlaix (si Q6 = 3)
    {
        id: "Q6a",
        text: "Quel était la raison de votre venue à Morlaix ?",
        type: 'singleChoice',
        options: [
            { id: 1, text: "Travail", next: "Q7" },
            { id: 2, text: "Études", next: "Q7" },
            { id: 3, text: "Déplacement professionnel", next: "Q7" },
            { id: 4, text: "Loisirs, tourisme", next: "Q7" },
            { id: 5, text: "Autres (Achats, démarches administratives, RDV médical, visite…)", next: "Q7" }
        ]
    },

    // 💡 Q7 - Suggestions d'amélioration
    {
        id: "Q7",
        text: "Selon vous, que faudrait-il faire en priorité pour améliorer les conditions d'accès à cette gare ?",
        type: 'freeText',
        freeTextPlaceholder: "Noter seulement les mots clés",
        next: "end"
    }
];
