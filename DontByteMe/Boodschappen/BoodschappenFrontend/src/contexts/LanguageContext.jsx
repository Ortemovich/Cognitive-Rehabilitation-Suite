import React, { createContext, useState, useContext } from 'react';

const translations = {
  nl: {
    // UI & Menu
    game_title: "BOODSCHAPPENGAME",
    placeholder_name: "Naam",
    btn_start: "START",
    diff_easy: "MAKKELIJK",
    diff_medium: "GEMIDDELD",
    diff_hard: "MOEILIJK",
    btn_other_player: "Andere speler",
    error_name_short: "Naam moet minstens 3 tekens lang zijn.",
    blueprint: "Plattegrond",
    cart_title: "Winkelwagen",
    shopping_list_title: "Boodschappenlijst",
    btn_checkout: "Afrekenen",
    alert_success: "Gefeliciteerd! Alles klopt. Je gaat naar de kassa.",
    alert_error_cart: "Je winkelwagen klopt nog niet met je boodschappenlijstje!",
    
    // Checkout & Payment
    checkout_title: "Betaalscherm",
    to_pay: "Te betalen",
    pay_now: "Betaal Nu",
    not_enough_money: "Dat is niet genoeg geld!",
    exact_change: "Heel goed! Je hebt precies gepast betaald.",
    change_return: "Bedankt! Je krijgt wisselgeld:",
    cash_used: "van de {max} gebruikt",

    // Admin Page
    admin_players: "SPELERS",
    admin_subtitle: "Scores van",
    no_games_played: "Deze speler heeft nog geen games gespeeld.",
    btn_back: "LOGOUT",
    score_time: "Tijd",
    score_list: "Lijst Gebruik",
    score_cart_err: "Foute Winkelwagen",
    score_pay_err: "Foute Betalingen",
    confirm_delete: "Weet je zeker dat je deze speler wilt verwijderen?",

    // Producten - Keys op basis van NL database
    toilet_papier: "Toilet papier", 
    zeep: "Zeep", 
    tandpasta: "Tandpasta",
    melk: "Melk", 
    kaas: "Kaas", 
    boter: "Boter",
    water: "Water", 
    cola: "Cola", 
    bier: "Bier",
    appel: "Appel", 
    banaan: "Banaan", 
    sinaasappel: "Sinaasappel",
    steak: "Steak", 
    zalm: "Zalm", 
    kip: "Kip",
    wortel: "Wortel", 
    tomaat: "Tomaat", 
    aardappel: "Aardappel",

    // Blueprint Categorieën
    cat_fruit: "Fruit",
    cat_dairy: "Zuivel",
    cat_drinks: "Drank",
    cat_care: "Verzorging",
    cat_meat: "Vlees",
    cat_veg: "Groente"
  },
  en: {
    game_title: "GROCERY GAME",
    placeholder_name: "Name",
    btn_start: "START",
    diff_easy: "EASY",
    diff_medium: "MEDIUM",
    diff_hard: "HARD",
    btn_other_player: "Other player",
    error_name_short: "Name must be at least 3 characters.",
    blueprint: "Map",
    cart_title: "Shopping Cart",
    shopping_list_title: "Shopping List",
    btn_checkout: "Checkout",
    alert_success: "Congratulations! Everything is correct. Going to checkout.",
    alert_error_cart: "Your cart does not match your shopping list!",

    checkout_title: "Checkout Screen",
    to_pay: "To pay",
    pay_now: "Pay Now",
    not_enough_money: "That is not enough money!",
    exact_change: "Great! You paid the exact amount.",
    change_return: "Thanks! Your change is:",
    cash_used: "of {max} used",

    admin_players: "PLAYERS",
    admin_subtitle: "Scores of",
    no_games_played: "This player hasn't played any games yet.",
    btn_back: "LOGOUT",
    score_time: "Time",
    score_list: "List Usage",
    score_cart_err: "Cart Errors",
    score_pay_err: "Payment Errors",
    confirm_delete: "Are you sure you want to delete this player?",

    toilet_papier: "Toilet paper", 
    zeep: "Soap", 
    tandpasta: "Toothpaste",
    melk: "Milk", 
    kaas: "Cheese", 
    boter: "Butter",
    water: "Water", 
    cola: "Cola", 
    bier: "Beer",
    appel: "Apple", 
    banaan: "Banana", 
    sinaasappel: "Orange",
    steak: "Steak", 
    zalm: "Salmon", 
    kip: "Chicken",
    wortel: "Carrot", 
    tomaat: "Tomato", 
    aardappel: "Potato",

    cat_fruit: "Fruit",
    cat_dairy: "Dairy",
    cat_drinks: "Drinks",
    cat_care: "Care",
    cat_meat: "Meat",
    cat_veg: "Vegetables"
  },
  fr: {
    game_title: "JEU DE COURSES",
    placeholder_name: "Nom",
    btn_start: "COMMENCER",
    diff_easy: "FACILE",
    diff_medium: "MOYEN",
    diff_hard: "DIFFICILE",
    btn_other_player: "Autre joueur",
    error_name_short: "Le nom doit contenir au moins 3 caractères.",
    blueprint: "Plan",
    cart_title: "Panier",
    shopping_list_title: "Liste de courses",
    btn_checkout: "Payer",
    alert_success: "Félicitations ! Tout est correct.",
    alert_error_cart: "Votre panier ne correspond pas à la liste !",
    checkout_title: "Écran de paiement",
    to_pay: "À payer",
    pay_now: "Payer maintenant",
    not_enough_money: "Ce n'est pas assez d'argent !",
    exact_change: "Très bien ! Vous avez payé le montant exact.",
    change_return: "Merci ! Votre monnaie :",
    cash_used: "sur {max} utilisé(s)",

    admin_players: "JOUEURS",
    admin_subtitle: "Scores de",
    no_games_played: "Ce joueur n'a pas encore joué.",
    btn_back: "DÉCONNEXION",
    score_time: "Temps",
    score_list: "Utilisation Liste",
    score_cart_err: "Erreurs Panier",
    score_pay_err: "Erreurs Paiement",
    confirm_delete: "Voulez-vous vraiment supprimer ce joueur ?",

    toilet_papier: "Papier toilette", 
    zeep: "Savon", 
    tandpasta: "Dentifrice",
    melk: "Lait", 
    kaas: "Fromage", 
    boter: "Beurre",
    water: "Eau", 
    cola: "Cola", 
    bier: "Bière",
    appel: "Pomme", 
    banaan: "Banane", 
    sinaasappel: "Orange",
    steak: "Steak", 
    zalm: "Saumon", 
    kip: "Poulet",
    wortel: "Carotte", 
    tomaat: "Tomate", 
    aardappel: "Pomme de terre",

    cat_fruit: "Fruits",
    cat_dairy: "Produits laitiers",
    cat_drinks: "Boissons",
    cat_care: "Soin",
    cat_meat: "Viande",
    cat_veg: "Légumes"
  },
  de: {
    game_title: "LEBENSMITTELSPIEL",
    placeholder_name: "Name",
    btn_start: "START",
    diff_easy: "EINFACH",
    diff_medium: "MITTEL",
    diff_hard: "SCHWER",
    btn_other_player: "Anderer Spieler",
    error_name_short: "Name muss mindestens 3 Zeichen lang sein.",
    blueprint: "Plan",
    cart_title: "Warenkorb",
    shopping_list_title: "Einkaufsliste",
    btn_checkout: "Bezahlen",
    alert_success: "Glückwunsch! Alles ist richtig.",
    alert_error_cart: "Der Warenkorb stimmt nicht mit der Liste überein!",
    checkout_title: "Kassenbildschirm",
    to_pay: "Zu zahlen",
    pay_now: "Jetzt bezahlen",
    not_enough_money: "Das ist nicht genug Geld!",
    exact_change: "Sehr gut! Sie haben passend bezahlt.",
    change_return: "Danke! Ihr Wechselgeld:",
    cash_used: "von {max} verwendet",

    admin_players: "SPIELER",
    admin_subtitle: "Scores von",
    no_games_played: "Dieser Spieler hat noch keine Spiele gespielt.",
    btn_back: "LOGOUT",
    score_time: "Zeit",
    score_list: "Listen Nutzung",
    score_cart_err: "Wagen Fehler",
    score_pay_err: "Zahlungsfehler",
    confirm_delete: "Sind Sie sicher, dass Sie diesen Spieler löschen wollen?",

    toilet_papier: "Toilettenpapier", 
    zeep: "Seife", 
    tandpasta: "Zahnpasta",
    melk: "Milch", 
    kaas: "Käse", 
    boter: "Butter",
    water: "Wasser", 
    cola: "Cola", 
    bier: "Bier",
    appel: "Apfel", 
    banaan: "Banane", 
    sinaasappel: "Orange",
    steak: "Steak", 
    zalm: "Lachs", 
    kip: "Hähnchen",
    wortel: "Karotte", 
    tomaat: "Tomate", 
    aardappel: "Kartoffel",

    cat_fruit: "Obst",
    cat_dairy: "Milchprodukte",
    cat_drinks: "Getränke",
    cat_care: "Pflege",
    cat_meat: "Fleisch",
    cat_veg: "Gemüse"
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => localStorage.getItem('app_lang') || 'nl');

  const setLang = (newLang) => {
    setLangState(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const t = (key) => {
    if (!key) return "";
    
    // Normaliseer keys: kleine letters, geen spaties
    const normalizedKey = key.toLowerCase().trim().replace(/\s+/g, '_');
    
    const currentTranslations = translations[lang] || translations['nl'];
    
    return currentTranslations[normalizedKey] || translations['nl'][normalizedKey] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);