    export const cities = [
  {
    id: 1,
    name: "Warszawa",
    current: {
      temp: 18,
      condition: "Słonecznie",
      icon: "☀️",
      precipitation: { prob: 10, type: "brak", amount: 0 },
      wind: { speed: 12, direction: "NW" },
      cloudiness: 20
    },
    forecast: [
      { day: "Pon", temp: 19, icon: "☀️" },
      { day: "Wt", temp: 17, icon: "⛅" },
      { day: "Śr", temp: 15, icon: "☁️" },
      { day: "Czw", temp: 14, icon: "🌧️" },
      { day: "Pt", temp: 16, icon: "🌤️" }
    ]
  },
  {
    id: 2,
    name: "Kraków",
    current: {
      temp: 14,
      condition: "Lekkie opady",
      icon: "🌧️",
      precipitation: { prob: 80, type: "deszcz", amount: 5 },
      wind: { speed: 8, direction: "S" },
      cloudiness: 90
    },
    forecast: [
      { day: "Pon", temp: 13, icon: "🌧️" },
      { day: "Wt", temp: 12, icon: "🌧️" },
      { day: "Śr", temp: 14, icon: "☁️" },
      { day: "Czw", temp: 16, icon: "⛅" },
      { day: "Pt", temp: 18, icon: "☀️" }
    ]
  },
  {
    id: 3,
    name: "Gdańsk",
    current: {
      temp: 12,
      condition: "Bardzo wietrznie",
      icon: "💨",
      precipitation: { prob: 30, type: "mżawka", amount: 1 },
      wind: { speed: 45, direction: "W" },
      cloudiness: 60
    },
    forecast: [
      { day: "Pon", temp: 11, icon: "💨" },
      { day: "Wt", temp: 10, icon: "🌧️" },
      { day: "Śr", temp: 12, icon: "🌤️" },
      { day: "Czw", temp: 13, icon: "☀️" },
      { day: "Pt", temp: 13, icon: "⛅" }
    ]
  },
  {
    id: 4,
    name: "Wrocław",
    current: {
      temp: 22,
      condition: "Gorąco",
      icon: "🔥",
      precipitation: { prob: 0, type: "brak", amount: 0 },
      wind: { speed: 5, direction: "E" },
      cloudiness: 5
    },
    forecast: [
      { day: "Pon", temp: 23, icon: "☀️" },
      { day: "Wt", temp: 24, icon: "☀️" },
      { day: "Śr", temp: 22, icon: "🌤️" },
      { day: "Czw", temp: 20, icon: "⛅" },
      { day: "Pt", temp: 19, icon: "☁️" }
    ]
  },
  {
    id: 5,
    name: "Zakopane",
    current: {
      temp: 4,
      condition: "Pochmurno",
      icon: "☁️",
      precipitation: { prob: 50, type: "śnieg z deszczem", amount: 2 },
      wind: { speed: 20, direction: "SW" },
      cloudiness: 100
    },
    forecast: [
      { day: "Pon", temp: 3, icon: "❄️" },
      { day: "Wt", temp: 2, icon: "❄️" },
      { day: "Śr", temp: 4, icon: "☁️" },
      { day: "Czw", temp: 6, icon: "🌧️" },
      { day: "Pt", temp: 8, icon: "🌤️" }
    ]
  }
];