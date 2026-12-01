// OKOVERSE v72 - CONFIG - SINGLE TRUTH
// Change price here ONLY. Every page reads from here.
// CEO price OVERRULES GM price.

window.OK_CONFIG = {
  version: "v72",
  appName: "OKOVERSE",
  tagline: "Work • Trade • Earn",
  coinSymbol: "🪙",
  coinName: "okopenny",
  // NEVER write "okopennies" in words on buttons. Use 🪙 symbol + number.
  coinToNaira: 200, // 1 🪙 = 200 Naira - LOCKED

  fees: {
    postJob: 5,
    postVacancy: 5,
    postErrand: 5,
    apply: 2,
    acceptErrand: 2,
    sell: 2,
    listProperty: 10,
    idCard: 100,
    sosMultiplier: 2 // SOS = DOUBLE
  },

  coinPacks: [
    { name: "Starter", coins: 50, naira: 10000 },
    { name: "Popular", coins: 130, naira: 26000 },
    { name: "Pro", coins: 450, naira: 90000 },
    { name: "Business", coins: 1150, naira: 230000 }
  ],

  // NATIONWIDE - 36 States + FCT
  states: ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT - Abuja"],

  // FCT Areas - Keep your Abuja areas as LGA under FCT
  fctAreas: ["Wuse 2","Garki","Maitama","Kubwa","Lugbe","Gwarinpa","Nyanya","Wuse","Asokoro","Jabi","Utako","Karu"],

  skills: ["Cleaner","Plumber","Driver","Cook","Electrician","Carpenter","Nanny","Security","Designer","Other"],

  itemCategories: ["Phone","Fashion","Home","Electronics","Car","Other"],
  propertyTypes: ["Flat","House","Land","Shop","Office"],

  // DEPARTMENTS - Mode: AUTO / SEMI / MANUAL + CEO OVERRIDE
  // First 30 mins MANUAL, then AUTO - CEO sets mode per department
  departments: [
    { id: 1, name: "Verification", admin: "Admin 1", mode: "MANUAL", ceoOverride: false },
    { id: 2, name: "Worker Ops", admin: "Admin 2", mode: "AUTO", ceoOverride: false },
    { id: 3, name: "Employer Jobs", admin: "Admin 3", mode: "AUTO", ceoOverride: false },
    { id: 4, name: "Finance", admin: "Ngozi", mode: "AUTO", ceoOverride: false },
    { id: 5, name: "Safety", admin: "Chidi", mode: "MANUAL", ceoOverride: false },
    { id: 6, name: "ADA", admin: "ADA", mode: "AUTO", ceoOverride: false },
    { id: 7, name: "Legal", admin: "Admin 7", mode: "MANUAL", ceoOverride: false },
    { id: 8, name: "Marketing", admin: "Admin 5", mode: "AUTO", ceoOverride: false }
  ],

  // CEO + GM
  ceo: { name: "CEO", pin: "2026", canOverrideGM: true, hasI_AI: true },
  gm: { name: "GM", canSetPrice: true, disputeLimit: 50000 },

  // PAYMENT
  payment: { primary: "Paystack", secondary: "Flutterwave", methods: ["Card","Transfer","USSD"], placeholderKey: true }
};
