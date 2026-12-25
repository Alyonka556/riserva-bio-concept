import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    it: {
      translation: {
        seo: {
          home: {
            title: "La Riserva Bio Concept — Olio biologico di Tuscania",
            description:
              "Scopri il concept La Riserva Bio: olio extra vergine di oliva biologico di Tuscania, il territorio della Tuscia e la storia dell’azienda.",
          },
          awards: {
            title: "Riconoscimenti e progetti — La Riserva Bio Concept",
            description:
              "Scopri i riconoscimenti de La Riserva Bio, dal primo premio Orii del Lazio 2025 ai premi storici e al progetto di sviluppo del mercato europeo.",
          },
          notFound: {
            title: "Pagina non trovata — La Riserva Bio Concept",
            description:
              "La pagina richiesta non esiste. Torna alla home del concept La Riserva Bio per scoprire l’olio biologico di Tuscania.",
          },
        },
        hero: {
          title: "La Riserva Bio",
          subtitle: "Olio Biologico italiano, dalla terra alla tavola.",
          button: "Scopri il nostro olio",
        },
        nav: {
          openMenu: "Apri menu",
          closeMenu: "Chiudi menu",
          company: "Azienda",
          oil: "Il nostro olio",
          territory: "Territorio",
          awards: "Riconoscimenti",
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
          oliveOilName: "Olio extravergine di oliva biologico",
          demoNotice:
            "Catalogo dimostrativo. I prezzi sono di esempio e non è possibile effettuare ordini.",
          oliveCreamName: "Crema di olive bio",
          artichokeCreamName: "Crema di carciofi bio",
          artichokesName: "Carciofini sott’olio bio",
          giftBoxName: "Box olio bio ed antipasti",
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
              "Olio extravergine di oliva biologico prodotto a Tuscania. Ideale per condire insalate, verdure, bruschette e piatti della cucina mediterranea.",

            oliveCream:
              "Crema di olive biologiche, ideale da spalmare sul pane, sulle bruschette o per arricchire antipasti e piatti mediterranei.",

            artichokeCream:
              "Crema di carciofi biologici dal gusto delicato. Ottima per accompagnare crostini, pasta e antipasti.",

            artichokes:
              "Carciofini biologici conservati in olio extravergine di oliva, ideali per antipasti e aperitivi.",

            giftBox:
              "Una selezione di olio extravergine di oliva biologico e antipasti, pensata per chi ama i sapori autentici della cucina italiana.",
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
            "Olio Extra Vergine di Oliva Biologico, prodotto nel territorio di Tuscania.",
          text2:
            "Un olio biologico che nasce dagli ulivi del territorio di Tuscania, nel cuore della Tuscia.",
          organic: "100% Biologico",
          tuscania: "Tuscania",
          extraVirgin: "Extra Vergine",
        },
        contact: {
          title: "Contatti",
          text: "Vuoi conoscere meglio La Riserva Bio o ricevere informazioni sui nostri prodotti?",
          location: "Dove siamo",
          email: "Email",
          call: "Chiamaci",
          name: "Nome",
          message: "Messaggio",
          submit: "Invia messaggio",
          success: "Messaggio inviato con successo!",
          error: "Si è verificato un errore. Riprova più tardi.",
        },
        company: {
          title: "La nostra azienda",
          text: "La Riserva Bio nasce a Tuscania, nel cuore della Tuscia, dalla passione per la terra e per la produzione di olio extra vergine di oliva biologico.",
        },
        territory: {
          title: "Il territorio",
          text: "Nel cuore della Tuscia, il territorio di Tuscania offre un ambiente ideale per la coltivazione degli ulivi e la produzione di olio extra vergine di oliva biologico.",
        },

        footer: {
          text: "Olio Extra Vergine di Oliva Biologico - Tuscania",
        },
        awards: {
          eyebrow: "Qualità riconosciuta",
          title: "Riconoscimenti e progetti",
          intro:
            "Un percorso dedicato alla qualità, al territorio e alla valorizzazione dell’olio extra vergine di oliva biologico.",
          firstPrize: "Primo premio",
          historyTitle: "I riconoscimenti nel tempo",
          secondPrize: "Secondo premio",
          internationalCompetition: "Concorso internazionale",
          projectEyebrow: "Progetto europeo",
          projectTitle: "Sviluppo del mercato europeo",
          projectText:
            "Un progetto dedicato alla crescita e alla promozione de La Riserva Bio nei mercati europei.",
          france: "Francia",
          germany: "Germania",
          sweden: "Svezia",
        },
      },
    },

    en: {
      translation: {
        seo: {
          home: {
            title: "La Riserva Bio Concept — Organic olive oil from Tuscania",
            description:
              "Explore the La Riserva Bio concept: organic extra virgin olive oil from Tuscania, the Tuscia region and the story of the company.",
          },
          awards: {
            title: "Awards and projects — La Riserva Bio Concept",
            description:
              "Explore La Riserva Bio’s awards, from first prize at Orii del Lazio 2025 to earlier honours and its European market development project.",
          },
          notFound: {
            title: "Page not found — La Riserva Bio Concept",
            description:
              "The requested page does not exist. Return to the La Riserva Bio concept homepage to discover organic olive oil from Tuscania.",
          },
        },
        hero: {
          title: "La Riserva Bio",
          subtitle: "Italian organic olive oil, from the land to your table.",
          button: "Discover our olive oil",
        },
        nav: {
          openMenu: "Open menu",
          closeMenu: "Close menu",
          company: "Company",
          oil: "Our oil",
          territory: "Territory",
          awards: "Awards",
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
          oliveOilName: "Organic extra virgin olive oil",
          demoNotice:
            "	Demo catalog. Prices are for illustration only, and orders cannot be placed.",
          oliveCreamName: "Organic olive spread",
          artichokeCreamName: "Organic artichoke spread",
          artichokesName: "Organic artichokes in oil",
          giftBoxName: "Organic olive oil and appetizers gift box",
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
              "Organic extra virgin olive oil produced in Tuscania. Ideal for dressing salads, vegetables, bruschetta and Mediterranean dishes.",

            oliveCream:
              "Organic olive spread, perfect for bread, bruschetta and adding flavour to Mediterranean appetisers and dishes.",

            artichokeCream:
              "Organic artichoke spread with a delicate flavour. Ideal with crostini, pasta and appetisers.",

            artichokes:
              "Organic artichokes preserved in extra virgin olive oil, perfect for appetisers and aperitifs.",

            giftBox:
              "A selection of organic extra virgin olive oil and appetisers for those who love authentic Italian flavours.",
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
          text1:
            "Organic Extra Virgin Olive Oil, produced in the territory of Tuscania.",
          text2:
            "An organic olive oil born from the olive groves of Tuscania, in the heart of Tuscia.",
          organic: "100% Organic",
          tuscania: "Tuscania",
          extraVirgin: "Extra Virgin",
        },
        contact: {
          title: "Contacts",
          text: "Would you like to learn more about La Riserva Bio or receive information about our products?",
          location: "Where to find us",
          email: "Email",
          call: "Call us",
          name: "Name",
          message: "Message",
          submit: "Send message",
          success: "Message sent successfully!",
          error: "Something went wrong. Please try again later.",
        },
        company: {
          title: "Our company",
          text: "La Riserva Bio was born in Tuscania, in the heart of Tuscia, from a passion for the land and the production of organic extra virgin olive oil.",
        },
        territory: {
          title: "The territory",
          text: "In the heart of Tuscia, the territory of Tuscania offers an ideal environment for olive cultivation and the production of organic extra virgin olive oil.",
        },
        footer: {
          text: "Organic Extra Virgin Olive Oil - Tuscania",
        },
        awards: {
          eyebrow: "Recognised quality",
          title: "Awards & Projects",
          intro:
            "A journey dedicated to quality, the local territory and the promotion of organic extra virgin olive oil.",
          firstPrize: "First prize",
          historyTitle: "Awards through the years",
          secondPrize: "Second prize",
          internationalCompetition: "International competition",
          projectEyebrow: "European project",
          projectTitle: "European market development",
          projectText:
            "A project dedicated to the growth and promotion of La Riserva Bio in European markets.",
          france: "France",
          germany: "Germany",
          sweden: "Sweden",
        },
      },
    },
    de: {
      translation: {
        seo: {
          home: {
            title: "La Riserva Bio Concept — Bio-Olivenöl aus Tuscania",
            description:
              "Entdecken Sie das Konzept La Riserva Bio: natives Bio-Olivenöl extra aus Tuscania, die Region Tuscia und die Geschichte des Unternehmens.",
          },
          awards: {
            title: "Auszeichnungen und Projekte — La Riserva Bio Concept",
            description:
              "Entdecken Sie die Auszeichnungen von La Riserva Bio, den ersten Preis bei Orii del Lazio 2025 und das Projekt zur Erschließung europäischer Märkte.",
          },
          notFound: {
            title: "Seite nicht gefunden — La Riserva Bio Concept",
            description:
              "Die angeforderte Seite existiert nicht. Kehren Sie zur Startseite von La Riserva Bio Concept zurück und entdecken Sie Bio-Olivenöl aus Tuscania.",
          },
        },
        hero: {
          title: "La Riserva Bio",
          subtitle:
            "Italienisches Bio-Olivenöl, vom Land direkt auf Ihren Tisch.",
          button: "Unser Olivenöl entdecken",
        },

        nav: {
          openMenu: "Menü öffnen",
          closeMenu: "Menü schließen",
          company: "Unternehmen",
          oil: "Unser Olivenöl",
          territory: "Region",
          awards: "Auszeichnungen",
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
          oliveOilName: "Natives Bio-Olivenöl extra",
          productNames: { "olive-oil-500": "Natives Bio-Olivenöl extra" },
          demoNotice:
            "	Demo-Katalog. Die Preise dienen als Beispiele. Bestellungen sind nicht möglich.",
          oliveCreamName: "Bio-Olivencreme",
          artichokeCreamName: "Bio-Artischockencreme",
          artichokesName: "Bio-Artischocken in Öl",
          giftBoxName: "Geschenkbox mit Bio-Olivenöl und Antipasti",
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
              "Natives Bio-Olivenöl extra aus Tuscania. Ideal für Salate, Gemüse, Bruschetta und mediterrane Gerichte.",

            oliveCream:
              "Bio-Olivencreme, ideal als Brotaufstrich, für Bruschetta und zur Verfeinerung mediterraner Vorspeisen und Gerichte.",

            artichokeCream:
              "Bio-Artischockencreme mit mildem Geschmack. Ideal zu Crostini, Pasta und Vorspeisen.",

            artichokes:
              "Bio-Artischocken in nativem Olivenöl extra, ideal für Vorspeisen und Aperitifs.",

            giftBox:
              "Eine Auswahl an nativem Bio-Olivenöl extra und Vorspeisen für Liebhaber authentischer italienischer Küche.",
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
            "Bio-Olivenöl Extra Vergine, hergestellt in der Region Tuscania.",
          text2:
            "Ein biologisches Olivenöl aus den Olivenhainen von Tuscania, im Herzen der Tuscia.",
          organic: "100 % Bio",
          tuscania: "Tuscania",
          extraVirgin: "Extra Vergine",
        },

        contact: {
          title: "Kontakt",
          text: "Möchten Sie mehr über La Riserva Bio erfahren oder Informationen zu unseren Produkten erhalten?",
          location: "Wo Sie uns finden",
          email: "E-Mail",
          call: "Rufen Sie uns an",
          name: "Name",
          message: "Nachricht",
          submit: "Nachricht senden",
          success: "Nachricht erfolgreich gesendet!",
          error:
            "Etwas ist schiefgelaufen. Bitte versuchen Sie es später erneut.",
        },

        company: {
          title: "Unser Unternehmen",
          text: "La Riserva Bio entstand in Tuscania, im Herzen der Tuscia, aus der Leidenschaft für das Land und die Herstellung von biologischem Olivenöl Extra Vergine.",
        },

        territory: {
          title: "Die Region",
          text: "Im Herzen der Tuscia bietet die Region Tuscania ideale Bedingungen für den Olivenanbau und die Herstellung von biologischem Olivenöl Extra Vergine.",
        },

        footer: {
          text: "Bio-Olivenöl Extra Vergine - Tuscania",
        },
        awards: {
          eyebrow: "Anerkannte Qualität",
          title: "Auszeichnungen & Projekte",
          intro:
            "Ein Weg im Zeichen von Qualität, regionaler Verbundenheit und der Wertschätzung von biologischem nativem Olivenöl extra.",
          firstPrize: "Erster Preis",
          historyTitle: "Auszeichnungen im Laufe der Jahre",
          secondPrize: "Zweiter Preis",
          internationalCompetition: "Internationaler Wettbewerb",
          projectEyebrow: "Europäisches Projekt",
          projectTitle: "Entwicklung des europäischen Marktes",
          projectText:
            "Ein Projekt zur Entwicklung und Förderung von La Riserva Bio auf den europäischen Märkten.",
          france: "Frankreich",
          germany: "Deutschland",
          sweden: "Schweden",
        },
      },
    },
    fr: {
      translation: {
        seo: {
          home: {
            title: "La Riserva Bio Concept — Huile d’olive bio de Tuscania",
            description:
              "Découvrez le concept La Riserva Bio : huile d’olive extra vierge biologique de Tuscania, territoire de la Tuscia et histoire de l’entreprise.",
          },
          awards: {
            title: "Distinctions et projets — La Riserva Bio Concept",
            description:
              "Découvrez les distinctions de La Riserva Bio, du premier prix Orii del Lazio 2025 aux récompenses historiques et au projet de développement européen.",
          },
          notFound: {
            title: "Page introuvable — La Riserva Bio Concept",
            description:
              "La page demandée n’existe pas. Retrouvez l’accueil du concept La Riserva Bio pour découvrir l’huile d’olive biologique de Tuscania.",
          },
        },
        hero: {
          title: "La Riserva Bio",
          subtitle:
            "Huile d’olive biologique italienne, de la terre à votre table.",
          button: "Découvrir notre huile d’olive",
        },

        nav: {
          openMenu: "Ouvrir le menu",
          closeMenu: "Fermer le menu",
          company: "Notre entreprise",
          oil: "Notre huile",
          territory: "Territoire",
          awards: "Distinctions",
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
          oliveOilName: "Huile d’olive extra vierge biologique",
          demoNotice:
            "	Catalogue de démonstration. Les prix sont indicatifs et aucune commande ne peut être passée.",
          oliveCreamName: "Crème d’olives bio",
          artichokeCreamName: "Crème d’artichauts bio",
          artichokesName: "Artichauts bio à l’huile",
          giftBoxName: "Coffret d’huile d’olive bio et d’antipasti",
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
              "Huile d’olive vierge extra biologique produite à Tuscania. Idéale pour assaisonner les salades, les légumes, les bruschettas et les plats méditerranéens.",

            oliveCream:
              "Crème d’olives biologiques, idéale à tartiner sur du pain ou des bruschettas et pour accompagner les plats méditerranéens.",

            artichokeCream:
              "Crème d’artichauts biologiques au goût délicat. Idéale pour accompagner les croûtons, les pâtes et les entrées.",

            artichokes:
              "Artichauts biologiques conservés dans de l’huile d’olive vierge extra, parfaits pour les entrées et les apéritifs.",

            giftBox:
              "Une sélection d’huile d’olive vierge extra biologique et de produits pour l’apéritif, destinée aux amateurs de saveurs italiennes authentiques.",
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
            "Huile d’olive extra vierge biologique, produite sur le territoire de Tuscania.",
          text2:
            "Une huile d’olive biologique issue des oliveraies de Tuscania, au cœur de la Tuscia.",
          organic: "100 % Biologique",
          tuscania: "Tuscania",
          extraVirgin: "Extra vierge",
        },

        contact: {
          title: "Contacts",
          text: "Vous souhaitez en savoir plus sur La Riserva Bio ou obtenir des informations sur nos produits ?",
          location: "Où nous trouver",
          email: "E-mail",
          call: "Appelez-nous",
          name: "Nom",
          message: "Message",
          submit: "Envoyer le message",
          success: "Message envoyé avec succès !",
          error: "Une erreur s’est produite. Veuillez réessayer plus tard.",
        },

        company: {
          title: "Notre entreprise",
          text: "La Riserva Bio est née à Tuscania, au cœur de la Tuscia, de la passion pour la terre et la production d’huile d’olive extra vierge biologique.",
        },

        territory: {
          title: "Le territoire",
          text: "Au cœur de la Tuscia, le territoire de Tuscania offre des conditions idéales pour la culture des oliviers et la production d’huile d’olive extra vierge biologique.",
        },

        footer: {
          text: "Huile d’olive extra vierge biologique - Tuscania",
        },
        awards: {
          eyebrow: "Une qualité reconnue",
          title: "Distinctions & Projets",
          intro:
            "Un parcours consacré à la qualité, au territoire et à la valorisation de l’huile d’olive extra vierge biologique.",
          firstPrize: "Premier prix",
          historyTitle: "Les distinctions au fil des années",
          secondPrize: "Deuxième prix",
          internationalCompetition: "Concours international",
          projectEyebrow: "Projet européen",
          projectTitle: "Développement du marché européen",
          projectText:
            "Un projet consacré au développement et à la promotion de La Riserva Bio sur les marchés européens.",
          france: "France",
          germany: "Allemagne",
          sweden: "Suède",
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
