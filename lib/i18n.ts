export type Language = "de" | "en" | "pt"

export const translations = {
  de: {
    // Header
    home: "Startseite",
    menu: "Menüs",
    locations: "Standorte",
    contact: "Kontakt",
    courier: "Kurier",
    order: "Bestellung",

    // Homepage
    welcome: "Herzlich Willkommen bei",
    partyService: "PARTYSERVICE",
    heroDescription:
      "Möchten Sie eine Party organisieren? Gerne kommen wir zu Ihnen mit unseren leckeren, handgebackenen Pizzas und verschiedenen Geschmacksrichtungen. Bei uns auch kostenlosen Salat und Dessert.",
    orderSectionTitle: "Bestellen Sie jetzt!",
    orderSectionDescription:
      "Monte seu pedido aqui e envie já pronto pro WhatsApp! Wählen Sie Ihre Lieblingspizzas aus unserem Menü und senden Sie Ihre Bestellung direkt über WhatsApp.",
    orderNow: "Jetzt bestellen",
    clickHere: "Klick hier",

    // Order Page
    products: "Produkte",
    cart: "Warenkorb",
    addToCart: "In den Warenkorb",
    quantity: "Menge",
    price: "Preis",
    total: "Gesamt",
    sendViaWhatsApp: "Per WhatsApp bestellen",
    emptyCart: "Ihr Warenkorb ist leer",
    items: "Artikel",
    viewCart: "Warenkorb ansehen",
    backToMenu: "Zurück zum Menü",
    subtotal: "Zwischensumme",

    // Checkout Dialog
    checkout: "Zur Kasse",
    fillCheckout: "Bitte füllen Sie Ihre Daten aus.",
    minimumOrder: "Mindestbestellwert",
    fullName: "Vollständiger Name",
    yourName: "Ihr Name",
    street: "Straße",
    streetName: "Straßenname",
    number: "Nummer",
    neighborhood: "Stadtteil",
    neighborhoodName: "Stadtteilname",
    city: "Stadt",
    notes: "Anmerkungen",
    orderNotes: "Besondere Wünsche oder Anmerkungen",
    orderTotal: "Bestellsumme",
    cancel: "Abbrechen",
    sendOrder: "Bestellung senden",
    processing: "Wird verarbeitet...",
    error: "Fehler",
    success: "Erfolg",
    fillRequired: "Bitte füllen Sie alle Pflichtfelder aus",
    orderCreated: "Bestellung erstellt",
    orderError: "Fehler beim Erstellen der Bestellung",
    missing: "Fehlend",
    forMinimum: "für Mindestbestellwert",
  },
  en: {
    // Header
    home: "Home",
    menu: "Menu",
    locations: "Locations",
    contact: "Contact",
    courier: "Courier",
    order: "Order",

    // Homepage
    welcome: "Welcome to",
    partyService: "PARTY SERVICE",
    heroDescription:
      "Would you like to organize a party? We'll gladly come to you with our delicious, hand-baked pizzas and various flavors. We also offer free salad and dessert.",
    orderSectionTitle: "Order Now!",
    orderSectionDescription:
      "Build your order here and send it ready to WhatsApp! Choose your favorite pizzas from our menu and send your order directly via WhatsApp.",
    orderNow: "Order Now",
    clickHere: "Click here",

    // Order Page
    products: "Products",
    cart: "Cart",
    addToCart: "Add to Cart",
    quantity: "Quantity",
    price: "Price",
    total: "Total",
    sendViaWhatsApp: "Order via WhatsApp",
    emptyCart: "Your cart is empty",
    items: "Items",
    viewCart: "View Cart",
    backToMenu: "Back to Menu",
    subtotal: "Subtotal",

    // Checkout Dialog
    checkout: "Checkout",
    fillCheckout: "Please fill in your details.",
    minimumOrder: "Minimum order",
    fullName: "Full Name",
    yourName: "Your name",
    street: "Street",
    streetName: "Street name",
    number: "Number",
    neighborhood: "Neighborhood",
    neighborhoodName: "Neighborhood name",
    city: "City",
    notes: "Notes",
    orderNotes: "Special requests or notes",
    orderTotal: "Order Total",
    cancel: "Cancel",
    sendOrder: "Send Order",
    processing: "Processing...",
    error: "Error",
    success: "Success",
    fillRequired: "Please fill in all required fields",
    orderCreated: "Order created",
    orderError: "Error creating order",
    missing: "Missing",
    forMinimum: "for minimum order",
  },
  pt: {
    // Header
    home: "Início",
    menu: "Cardápio",
    locations: "Locais",
    contact: "Contato",
    courier: "Entrega",
    order: "Pedido",

    // Homepage
    welcome: "Bem-vindo ao",
    partyService: "SERVIÇO DE FESTAS",
    heroDescription:
      "Gostaria de organizar uma festa? Vamos até você com nossas deliciosas pizzas artesanais e vários sabores. Também oferecemos salada e sobremesa grátis.",
    orderSectionTitle: "Faça seu Pedido!",
    orderSectionDescription:
      "Monte seu pedido aqui e envie já pronto pro WhatsApp! Escolha suas pizzas favoritas do nosso cardápio e envie seu pedido diretamente pelo WhatsApp.",
    orderNow: "Fazer Pedido",
    clickHere: "Clique aqui",

    // Order Page
    products: "Produtos",
    cart: "Carrinho",
    addToCart: "Adicionar ao Carrinho",
    quantity: "Quantidade",
    price: "Preço",
    total: "Total",
    sendViaWhatsApp: "Fazer Pedido via WhatsApp",
    emptyCart: "Seu carrinho está vazio",
    items: "Itens",
    viewCart: "Ver Carrinho",
    backToMenu: "Voltar ao Cardápio",
    subtotal: "Subtotal",

    // Checkout Dialog
    checkout: "Finalizar Pedido",
    fillCheckout: "Por favor, preencha seus dados.",
    minimumOrder: "Pedido mínimo",
    fullName: "Nome Completo",
    yourName: "Seu nome",
    street: "Rua",
    streetName: "Nome da rua",
    number: "Número",
    neighborhood: "Bairro",
    neighborhoodName: "Nome do bairro",
    city: "Cidade",
    notes: "Observações",
    orderNotes: "Pedidos especiais ou observações",
    orderTotal: "Total do Pedido",
    cancel: "Cancelar",
    sendOrder: "Enviar Pedido",
    processing: "Processando...",
    error: "Erro",
    success: "Sucesso",
    fillRequired: "Por favor, preencha todos os campos obrigatórios",
    orderCreated: "Pedido criado",
    orderError: "Erro ao criar pedido",
    missing: "Faltam",
    forMinimum: "para o pedido mínimo",
  },
}

export const getTranslation = (lang: Language, key: keyof typeof translations.de): string => {
  const language = translations[lang]
  return language[key as keyof typeof language] || key
}
