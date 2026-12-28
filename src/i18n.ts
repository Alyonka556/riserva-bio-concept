import { BRAND_NAME } from "./config/brand";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    it: {
      translation: {
        assistant: {
          title: "Assistente Frondaliva Bio",
          welcome: "Ciao! Come posso aiutarti a scegliere i nostri prodotti?",
          placeholder: "Scrivi un messaggio...",
          message: "Messaggio",
          open: "Apri assistente",
          close: "Chiudi assistente",
          send: "Invia messaggio",
          clear: "Cancella conversazione",
          loading: "Sto preparando una risposta...",
          error: "Si è verificato un errore. Riprova.",
          unavailable: "Il servizio AI non è ancora collegato.",
          rateLimit: "Troppe richieste. Attendi un minuto e riprova.",
        },
        seo: {
          home: {
            title: `${BRAND_NAME} — Olio e sapori mediterranei`,
            description: `Scopri ${BRAND_NAME}, un progetto e-commerce dimostrativo dedicato all’olio extravergine di oliva e ai sapori mediterranei.`,
          },
          awards: {
            title: `Qualità e progetto — ${BRAND_NAME}`,
            description: `Scopri i valori e il concept del progetto dimostrativo ${BRAND_NAME}.`,
          },
          notFound: {
            title: `Pagina non trovata — ${BRAND_NAME}`,
            description:
              "La pagina richiesta non esiste. Torna alla home per continuare la navigazione.",
          },
        },
        hero: {
          title: BRAND_NAME,
          subtitle: "I sapori autentici del Mediterraneo.",
          button: "Scopri il nostro olio",
        },
        nav: {
          openMenu: "Apri menu",
          closeMenu: "Chiudi menu",
          company: "Azienda",
          oil: "Il nostro olio",
          territory: "Territorio",
          awards: "Qualità",
          contacts: "Contatti",
          products: "Prodotti",
        },
        shop: {
          productsTitle: "I nostri prodotti",
          cartTitle: "Carrello",
          addToCart: "Aggiungi al carrello",
          remove: "Rimuovi",
          emptyCart: "Il carrello è vuoto.",
          total: "Totale",
          inCart: "Nel carrello",
          increaseQuantity: "	Aggiungi un’unità: {{product}}",
          decreaseQuantity: "Togli un’unità: {{product}}",
          oliveOilName: "Olio extravergine di oliva",
          demoNotice:
            "Catalogo dimostrativo. I prezzi sono di esempio e non è possibile effettuare ordini.",
          oliveCreamName: "Crema di olive",
          artichokeCreamName: "Crema di carciofi",
          artichokesName: "Carciofini sott’olio",
          giftBoxName: "Box olio e antipasti",
          packaging: {
            bottle: "Bottiglia",
            can: "Lattina",
            "bag-in-box": "Bag in box",
            jar: "Vasetto",
            box: "Confezione",
          },
          categories: {
            all: "Tutti",
            oil: "Olio",
            appetizers: "Antipasti",
            "gift-sets": "Confezioni regalo",
          },
          clearCart: "Svuota il carrello",
          confirmClearCart: "Sei sicuro di voler svuotare il carrello?",
          backToProducts: "Torna ai prodotti",
          inStock: "Disponibile",
          outOfStock: "Esaurito",
          descriptions: {
            oliveOil:
              "Olio extravergine di oliva da abbinare a verdure, insalate e pane fresco.",
            oliveCream: "Crema di olive per crostini e aperitivi.",
            artichokeCream: "Crema di carciofi per bruschette e primi piatti.",
            artichokes: "Carciofini sott’olio da servire come antipasto.",
            giftBox:
              "Una selezione di specialità ispirate alla cucina mediterranea.",
          },
          descriptionTitle: "Descrizione del prodotto",
          characteristics: {
            title: "Caratteristiche del prodotto",
            category: "Categoria",
            packaging: "Confezione",
            volume: "Volume",
            weight: "Peso",
            availability: "Disponibilità",
          },
          relatedProducts: "Ti potrebbe interessare anche",
          quantityToAdd: "Quantità da aggiungere",
        },
        oil: {
          title: "Il nostro olio",
          text1:
            "Olio extravergine di oliva, ispirato alla tradizione mediterranea.",
          text2:
            "Una selezione dimostrativa dedicata ai sapori autentici della cucina mediterranea.",
          demo: "Catalogo demo",
          mediterranean: "Mediterraneo",
          extraVirgin: "Extra Vergine",
        },
        contact: {
          title: "Contatti",
          text: "Esplora la funzionalità del nostro modulo di contatto dimostrativo.",
          location: "Dove siamo",
          email: "Email",
          call: "Chiamaci",
          name: "Nome",
          message: "Messaggio",
          submit: "Invia messaggio",
          success: "Messaggio inviato con successo!",
          error: "Si è verificato un errore. Riprova più tardi.",
          demoNotice:
            "Questa è una simulazione del modulo di contatto. Nessun dato verrà inviato.",
          demoSuccess:
            "Simulazione completata con successo. Nessun messaggio è stato inviato.",
        },
        company: {
          title: "La nostra filosofia",
          text: "Frondaliva Bio è un concept ispirato alla cultura mediterranea, alla natura e alla passione per l'olio extravergine di oliva.",
          imageAlt: "Raccolta delle olive",
        },
        territory: {
          title: "Il Mediterraneo",
          text: "Paesaggi mediterranei, uliveti e tradizioni secolari ispirano l'identità di Frondaliva Bio.",
          imageAlt: "Paesaggio mediterraneo con uliveti",
        },

        footer: {
          text: "Concept e-commerce dimostrativo — Progetto portfolio",
        },
        awards: {
          eyebrow: "La nostra filosofia",
          title: "Qualità e progetto",
          intro: "Un concept ispirato ai valori della cultura mediterranea.",
          principles: "I nostri valori",
          nature: "Rispetto per la natura",
          transparency: "Trasparenza",
          tradition: "Tradizione mediterranea",
          simplicity: "Semplicità",
        },
      },
    },

    en: {
      translation: {
        assistant: {
          title: "Frondaliva Bio Assistant",
          welcome: "Hello! How can I help you choose our products?",
          placeholder: "Write a message...",
          message: "Message",
          open: "Open assistant",
          close: "Close assistant",
          send: "Send message",
          clear: "Clear conversation",
          loading: "Preparing a response...",
          error: "Something went wrong. Please try again.",
          unavailable: "The AI service is not connected yet.",
          rateLimit: "Too many requests. Wait a minute and try again.",
        },
        seo: {
          home: {
            title: `${BRAND_NAME} — Olive Oil and Mediterranean Flavours`,
            description: `Discover ${BRAND_NAME}, a demo e-commerce project dedicated to extra virgin olive oil and Mediterranean flavours.`,
          },
          awards: {
            title: `Quality and Concept — ${BRAND_NAME}`,
            description: `Discover the values and concept behind the ${BRAND_NAME} demo project.`,
          },
          notFound: {
            title: `Page Not Found — ${BRAND_NAME}`,
            description:
              "The requested page does not exist. Return to the homepage to continue browsing.",
          },
        },
        hero: {
          title: BRAND_NAME,
          subtitle: "The authentic flavours of the Mediterranean.",
          button: "Discover our olive oil",
        },
        nav: {
          openMenu: "Open menu",
          closeMenu: "Close menu",
          company: "Company",
          oil: "Our oil",
          territory: "Territory",
          awards: "Quality",
          contacts: "Contacts",
          products: "Products",
        },
        shop: {
          productsTitle: "Our products",
          cartTitle: "Shopping cart",
          addToCart: "Add to cart",
          remove: "Remove",
          emptyCart: "Your cart is empty.",
          total: "Total",
          inCart: "In cart",
          increaseQuantity: "Add one: {{product}}",
          decreaseQuantity: "	Remove one: {{product}}",
          oliveOilName: "Extra virgin olive oil",
          demoNotice:
            "	Demo catalog. Prices are for illustration only, and orders cannot be placed.",
          oliveCreamName: "Olive spread",
          artichokeCreamName: "Artichoke spread",
          artichokesName: "Artichokes in oil",
          giftBoxName: "Olive oil and appetisers gift box",
          packaging: {
            bottle: "Bottle",
            can: "Tin",
            "bag-in-box": "Bag-in-box",
            jar: "Jar",
            box: "Gift box",
          },
          categories: {
            all: "All",
            oil: "Olive oil",
            appetizers: "Appetizers",
            "gift-sets": "Gift sets",
          },
          clearCart: "Clear cart",
          confirmClearCart: "Are you sure you want to clear your cart?",
          backToProducts: "Back to products",
          inStock: "In stock",
          outOfStock: "Out of stock",
          descriptions: {
            oliveOil:
              "Extra virgin olive oil to enjoy with vegetables, salads and fresh bread.",
            oliveCream: "Olive spread for toast and appetisers.",
            artichokeCream: "Artichoke spread for bruschetta and pasta dishes.",
            artichokes: "Artichokes preserved in oil, served as an appetiser.",
            giftBox:
              "A selection of specialities inspired by Mediterranean cuisine.",
          },
          descriptionTitle: "Product description",
          characteristics: {
            title: "Product specifications",
            category: "Category",
            packaging: "Packaging",
            volume: "Volume",
            weight: "Weight",
            availability: "Availability",
          },
          relatedProducts: "You may also like",
          quantityToAdd: "Quantity to add",
        },
        oil: {
          title: "Our olive oil",
          text1: "Extra virgin olive oil inspired by Mediterranean tradition.",
          text2:
            "A demonstration selection dedicated to authentic Mediterranean flavours.",
          demo: "Demo catalog",
          mediterranean: "Mediterranean",
          extraVirgin: "Extra Virgin",
        },
        contact: {
          title: "Contacts",
          text: "Explore the functionality of our demonstration contact form.",
          location: "Where to find us",
          email: "Email",
          call: "Call us",
          name: "Name",
          message: "Message",
          submit: "Send message",
          success: "Message sent successfully!",
          error: "Something went wrong. Please try again later.",
          demoNotice:
            "This is a demo contact form. No data will be transmitted.",
          demoSuccess:
            "Simulation completed successfully. No message was sent.",
        },
        company: {
          title: "Our philosophy",
          text: "Frondaliva Bio is a concept inspired by Mediterranean culture, nature and a passion for extra virgin olive oil.",
          imageAlt: "Olive harvesting",
        },
        territory: {
          title: "The Mediterranean",
          text: "Mediterranean landscapes, olive groves and centuries-old traditions inspire the identity of Frondaliva Bio.",
          imageAlt: "Mediterranean landscape with olive groves",
        },
        footer: {
          text: "Demo e-commerce concept — Portfolio project",
        },
        awards: {
          eyebrow: "Our philosophy",
          title: "Quality and concept",
          intro: "A concept inspired by the values of Mediterranean culture.",
          principles: "Our values",
          nature: "Respect for nature",
          transparency: "Transparency",
          tradition: "Mediterranean tradition",
          simplicity: "Simplicity",
        },
      },
    },
    de: {
      translation: {
        assistant: {
          title: "Frondaliva Bio Assistent",
          welcome: "Hallo! Wie kann ich dir bei der Produktauswahl helfen?",
          placeholder: "Nachricht schreiben...",
          message: "Nachricht",
          open: "Assistent öffnen",
          close: "Assistent schließen",
          send: "Nachricht senden",
          clear: "Unterhaltung löschen",
          loading: "Ich bereite eine Antwort vor...",
          error: "Ein Fehler ist aufgetreten. Bitte versuche es erneut.",
          unavailable: "Der KI-Dienst ist noch nicht verbunden.",
          rateLimit:
            "Zu viele Anfragen. Warte eine Minute und versuche es erneut.",
        },
        seo: {
          home: {
            title: `${BRAND_NAME} — Olivenöl und mediterrane Aromen`,
            description: `Entdecken Sie ${BRAND_NAME}, ein E-Commerce-Demoprojekt rund um natives Olivenöl extra und mediterrane Aromen.`,
          },
          awards: {
            title: `Qualität und Konzept — ${BRAND_NAME}`,
            description: `Entdecken Sie die Werte und das Konzept des Demoprojekts ${BRAND_NAME}.`,
          },
          notFound: {
            title: `Seite nicht gefunden — ${BRAND_NAME}`,
            description:
              "Die angeforderte Seite existiert nicht. Kehren Sie zur Startseite zurück, um weiterzusurfen.",
          },
        },
        hero: {
          title: BRAND_NAME,
          subtitle: "Der authentische Geschmack des Mittelmeers.",
          button: "Unser Olivenöl entdecken",
        },

        nav: {
          openMenu: "Menü öffnen",
          closeMenu: "Menü schließen",
          company: "Unternehmen",
          oil: "Unser Olivenöl",
          territory: "Region",
          awards: "Qualität",
          contacts: "Kontakt",
          products: "Produkte",
        },
        shop: {
          productsTitle: "Unsere Produkte",
          cartTitle: "Warenkorb",
          addToCart: "In den Warenkorb",
          remove: "Entfernen",
          emptyCart: "	Der Warenkorb ist leer.",
          total: "Gesamtsumme",
          inCart: "Im Warenkorb",
          increaseQuantity: "	Eine Einheit hinzufügen: {{product}}",
          decreaseQuantity: "Eine Einheit entfernen: {{product}}",
          oliveOilName: "Natives Olivenöl extra",
          productNames: { "olive-oil-500": "Natives Olivenöl extra" },
          demoNotice:
            "	Demo-Katalog. Die Preise dienen als Beispiele. Bestellungen sind nicht möglich.",
          oliveCreamName: "Olivencreme",
          artichokeCreamName: "Artischockencreme",
          artichokesName: "Artischocken in Öl",
          giftBoxName: "Geschenkbox mit Olivenöl und Antipasti",
          packaging: {
            bottle: "Flasche",
            can: "Kanister",
            "bag-in-box": "Bag-in-Box",
            jar: "Glas",
            box: "Geschenkbox",
          },
          categories: {
            all: "Alle",
            oil: "Olivenöl",
            appetizers: "Antipasti",
            "gift-sets": "Geschenksets",
          },
          clearCart: "Warenkorb leeren",
          confirmClearCart: "Möchten Sie den Warenkorb wirklich leeren?",
          backToProducts: "Zurück zu den Produkten",
          inStock: "Auf Lager",
          outOfStock: "Nicht verfügbar",
          descriptions: {
            oliveOil:
              "Natives Olivenöl extra für Gemüse, Salate und frisches Brot.",
            oliveCream: "Olivencreme für geröstetes Brot und Vorspeisen.",
            artichokeCream:
              "Artischockencreme für Bruschetta und Nudelgerichte.",
            artichokes: "In Öl eingelegte Artischocken als Vorspeise.",
            giftBox: "Eine Auswahl mediterran inspirierter Spezialitäten.",
          },
          descriptionTitle: "Produktbeschreibung",
          characteristics: {
            title: "Produkteigenschaften",
            category: "Kategorie",
            packaging: "Verpackung",
            volume: "Volumen",
            weight: "Gewicht",
            availability: "Verfügbarkeit",
          },
          relatedProducts: "Das könnte Ihnen auch gefallen",
          quantityToAdd: "Menge zum Hinzufügen",
        },
        oil: {
          title: "Unser Olivenöl",
          text1:
            "Natives Olivenöl extra, inspiriert von mediterraner Tradition.",
          text2: "Eine Beispielauswahl authentischer mediterraner Aromen.",
          demo: "Demo-Katalog",
          mediterranean: "Mittelmeerraum",
          extraVirgin: "Nativ extra",
        },

        contact: {
          title: "Kontakt",
          text: "Entdecken Sie die Funktionen unseres Demo-Kontaktformulars.",
          location: "Wo Sie uns finden",
          email: "E-Mail",
          call: "Rufen Sie uns an",
          name: "Name",
          message: "Nachricht",
          submit: "Nachricht senden",
          success: "Nachricht erfolgreich gesendet!",
          error:
            "Etwas ist schiefgelaufen. Bitte versuchen Sie es später erneut.",
          demoNotice:
            "Dies ist ein Demo-Kontaktformular. Es werden keine Daten übermittelt.",
          demoSuccess:
            "Simulation erfolgreich abgeschlossen. Es wurde keine Nachricht gesendet.",
        },

        company: {
          title: "Unsere Philosophie",
          text: "Frondaliva Bio ist ein Konzept, inspiriert von der mediterranen Kultur, der Natur und der Leidenschaft für natives Olivenöl extra.",
          imageAlt: "Olivenernte",
        },

        territory: {
          title: "Der Mittelmeerraum",
          text: "Mediterrane Landschaften, Olivenhaine und jahrhundertealte Traditionen inspirieren die Identität von Frondaliva Bio.",
          imageAlt: "Mediterrane Landschaft mit Olivenhainen",
        },

        footer: {
          text: "E-Commerce-Demokonzept — Portfolio-Projekt",
        },
        awards: {
          eyebrow: "Unsere Philosophie",
          title: "Qualität und Konzept",
          intro:
            "Ein Konzept, inspiriert von den Werten der mediterranen Kultur.",
          principles: "Unsere Werte",
          nature: "Respekt vor der Natur",
          transparency: "Transparenz",
          tradition: "Mediterrane Tradition",
          simplicity: "Einfachheit",
        },
      },
    },
    fr: {
      translation: {
        assistant: {
          title: "Assistant Frondaliva Bio",
          welcome:
            "Bonjour ! Comment puis-je vous aider à choisir nos produits ?",
          placeholder: "Écrivez un message...",
          message: "Message",
          open: "Ouvrir l’assistant",
          close: "Fermer l’assistant",
          send: "Envoyer le message",
          clear: "Effacer la conversation",
          loading: "Je prépare une réponse...",
          error: "Une erreur est survenue. Veuillez réessayer.",
          unavailable: "Le service IA n’est pas encore connecté.",
          rateLimit: "Trop de requêtes. Attendez une minute et réessayez.",
        },
        seo: {
          home: {
            title: `${BRAND_NAME} — Huile d’olive et saveurs méditerranéennes`,
            description: `Découvrez ${BRAND_NAME}, un projet e-commerce de démonstration consacré à l’huile d’olive vierge extra et aux saveurs méditerranéennes.`,
          },
          awards: {
            title: `Qualité et concept — ${BRAND_NAME}`,
            description: `Découvrez les valeurs et le concept du projet de démonstration ${BRAND_NAME}.`,
          },
          notFound: {
            title: `Page introuvable — ${BRAND_NAME}`,
            description:
              "La page demandée n’existe pas. Retournez à l’accueil pour poursuivre votre navigation.",
          },
        },
        hero: {
          title: BRAND_NAME,
          subtitle: "Les saveurs authentiques de la Méditerranée.",
          button: "Découvrir notre huile d’olive",
        },

        nav: {
          openMenu: "Ouvrir le menu",
          closeMenu: "Fermer le menu",
          company: "Notre entreprise",
          oil: "Notre huile",
          territory: "Territoire",
          awards: "Qualité",
          contacts: "Contacts",
          products: "Produits",
        },
        shop: {
          productsTitle: "Nos produits",
          cartTitle: "Panier",
          addToCart: "Ajouter au panier",
          remove: "Retirer",
          emptyCart: "Le panier est vide.",
          total: "Total",
          inCart: "	Dans le panier",
          increaseQuantity: "	Ajouter une unité : {{product}}",
          decreaseQuantity: "Retirer une unité : {{product}}",
          oliveOilName: "Huile d’olive vierge extra",
          demoNotice:
            "	Catalogue de démonstration. Les prix sont indicatifs et aucune commande ne peut être passée.",
          oliveCreamName: "Crème d’olives",
          artichokeCreamName: "Crème d’artichauts",
          artichokesName: "Artichauts à l’huile",
          giftBoxName: "Coffret d’huile d’olive et d’antipasti",
          packaging: {
            bottle: "Bouteille",
            can: "Bidon",
            "bag-in-box": "Bag-in-box",
            jar: "Bocal",
            box: "Coffret",
          },
          categories: {
            all: "Tous",
            oil: "Huile d’olive",
            appetizers: "Apéritifs",
            "gift-sets": "Coffrets cadeaux",
          },
          clearCart: "Vider le panier",
          confirmClearCart: "Voulez-vous vraiment vider votre panier ?",
          backToProducts: "Retour aux produits",
          inStock: "En stock",
          outOfStock: "Rupture de stock",
          descriptions: {
            oliveOil:
              "Huile d’olive vierge extra pour accompagner les légumes, les salades et le pain frais.",
            oliveCream: "Crème d’olives pour les toasts et les apéritifs.",
            artichokeCream:
              "Crème d’artichauts pour les bruschettas et les pâtes.",
            artichokes:
              "Artichauts conservés dans l’huile, à servir en entrée.",
            giftBox:
              "Une sélection de spécialités inspirées de la cuisine méditerranéenne.",
          },
          descriptionTitle: "Description du produit",
          characteristics: {
            title: "Caractéristiques du produit",
            category: "Catégorie",
            packaging: "Conditionnement",
            volume: "Volume",
            weight: "Poids",
            availability: "Disponibilité",
          },
          relatedProducts: "Vous aimerez peut-être aussi",
          quantityToAdd: "Quantité à ajouter",
        },

        oil: {
          title: "Notre huile d’olive",
          text1:
            "Huile d’olive extra vierge inspirée de la tradition méditerranéenne.",
          text2:
            "Une sélection de démonstration dédiée aux saveurs authentiques de la Méditerranée.",
          demo: "Catalogue démo",
          mediterranean: "Méditerranée",
          extraVirgin: "Extra vierge",
        },
        contact: {
          title: "Contacts",
          text: "Découvrez le fonctionnement de notre formulaire de contact de démonstration.",
          location: "Où nous trouver",
          email: "E-mail",
          call: "Appelez-nous",
          name: "Nom",
          message: "Message",
          submit: "Envoyer le message",
          success: "Message envoyé avec succès !",
          error: "Une erreur s’est produite. Veuillez réessayer plus tard.",
          demoNotice:
            "Ceci est un formulaire de contact de démonstration. Aucune donnée ne sera transmise.",
          demoSuccess:
            "Simulation terminée avec succès. Aucun message n’a été envoyé.",
        },

        company: {
          title: "Notre philosophie",
          text: "Frondaliva Bio est un concept inspiré de la culture méditerranéenne, de la nature et de la passion pour l'huile d'olive extra vierge.",
          imageAlt: "Récolte des olives",
        },

        territory: {
          title: "La Méditerranée",
          text: "Les paysages méditerranéens, les oliveraies et les traditions séculaires inspirent l'identité de Frondaliva Bio.",
          imageAlt: "Paysage méditerranéen avec des oliveraies",
        },
        footer: {
          text: "Concept e-commerce de démonstration — Projet portfolio",
        },
        awards: {
          eyebrow: "Notre philosophie",
          title: "Qualité et concept",
          intro:
            "Un concept inspiré des valeurs de la culture méditerranéenne.",
          principles: "Nos valeurs",
          nature: "Respect de la nature",
          transparency: "Transparence",
          tradition: "Tradition méditerranéenne",
          simplicity: "Simplicité",
        },
      },
    },
  },

  lng: localStorage.getItem("language") || "it",
  fallbackLng: "it",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
