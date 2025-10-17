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
    description:
      "Möchten Sie eine Party organisieren? Gerne kommen wir zu Ihnen mit unserem Holzofenpizzawagen und machen leckere, knusprige Pizzas mit verschiedenen Geschmacksrichtungen. Dazu liefern wir Ihnen auch köstlichen Salat und Desserts.",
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

    // Footer
    copyright: "Copyright © 2025 Jesus Pizzafahrer",
    madeWith: "Mit Liebe gemacht",
    followUs: "Folgen Sie uns",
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
    description:
      "Would you like to organize a party? We'll gladly come to you with our wood-fired pizza truck and make delicious, crispy pizzas with various flavors. We also provide you with delicious salad and desserts.",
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

    // Footer
    copyright: "Copyright © 2025 Jesus Pizzafahrer",
    madeWith: "Made with love",
    followUs: "Follow us",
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
    description:
      "Gostaria de organizar uma festa? Vamos até você com nosso caminhão de pizza de forno a lenha e fazemos pizzas deliciosas e crocantes com vários sabores. Também fornecemos salada deliciosa e sobremesas.",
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

    // Footer
    copyright: "Copyright © 2025 Jesus Pizzafahrer",
    madeWith: "Feito com amor",
    followUs: "Nos siga",
  },
}

export const getTranslation = (lang: Language, key: keyof typeof translations.de): string => {
  const language = translations[lang]
  return language[key as keyof typeof language] || key
}
