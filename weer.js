const weatherVerdicts = {
  sunny: ['Ik trek de rand wat lager. De zon staat precies in mijn ogen.', 'Mooi zo. De pompon mag ook eens drogen.'],
  rainy: ['Het regent. Zet je bonnet op en schuif onder de luifel.', 'Onder de luifel blijft de pompon mooi droog.'],
  windy: ['Op de fiets zou ik ’m even vasthouden.', 'Daar ging-ie bijna. Iets verder over mijn oren, dus.'],
  snowy: ['Er ligt al een wit randje op de pompon.', 'Mijn oren blijven warm. Mijn neus denkt daar anders over.'],
  cloudy: ['De wolken blijven hangen. Mijn bonnet ook.', 'Grijze lucht boven de berken. Ik hou ’m lekker op.'],
  foggy: ['Ik zie de volgende berk nog net. Verder kijken we straks wel.', 'De mist hangt laag tussen de bomen.'],
  hot: ['Zelfs in de schaduw is het warm. Ik schuif ’m wat naar achteren.', 'Vandaag zet ik ’m losjes op.'],
  stormy: ['Die donder klonk dichtbij. Ik zoek een dak op.', 'Mooi om naar te kijken, van achter het raam.'],
  cold: ['Even over de oren trekken. Zo, beter.', 'Aan het puntje van mijn neus voel ik het al.']
};

// Robert Burns quotes (in Dutch translation/adaptation)
    const burnsQuotes = [
      "De beste plannen van muizen en mannen gaan vaak mis — maar een Bonnet past altijd!",
      "O, had ik de kracht om te zien hoe anderen ons zien — ze zouden onze prachtige Bonnets bewonderen!",
      "Mijn hart is in de Hooglanden, mijn hart is niet hier — maar mijn Bonnet wel!",
      "Vrijheid en whisky horen samen — net als een Cameron en zijn Bonnet!",
      "Een man is een man, ondanks alles — vooral met een Bonnet op!",
      "De gouden uren op engelenvleugels vlogen — maar de Bonnet blijft eeuwig!",
      "Waar ook je Bonnet valt, daar is je thuis!",
      "Sommigen hebben vlees en kunnen niet eten — maar iedereen kan een Bonnet dragen!"
    ];

    // Weather code to condition mapping (Open-Meteo codes)
    function getWeatherCondition(code) {
      if (code === 0) return { type: 'sunny', icon: '☀️', text: 'Helder' };
      if (code === 1) return { type: 'sunny', icon: '🌤️', text: 'Grotendeels helder' };
      if (code === 2) return { type: 'cloudy', icon: '⛅', text: 'Half bewolkt' };
      if (code === 3) return { type: 'cloudy', icon: '☁️', text: 'Bewolkt' };
      if (code >= 45 && code <= 48) return { type: 'foggy', icon: '🌫️', text: 'Mist' };
      if (code >= 51 && code <= 55) return { type: 'rainy', icon: '🌧️', text: 'Motregen' };
      if (code >= 56 && code <= 57) return { type: 'snowy', icon: '🌨️', text: 'IJzel' };
      if (code >= 61 && code <= 65) return { type: 'rainy', icon: '🌧️', text: 'Regen' };
      if (code >= 66 && code <= 67) return { type: 'snowy', icon: '🌨️', text: 'IJsregen' };
      if (code >= 71 && code <= 77) return { type: 'snowy', icon: '❄️', text: 'Sneeuw' };
      if (code >= 80 && code <= 82) return { type: 'rainy', icon: '🌦️', text: 'Buien' };
      if (code >= 85 && code <= 86) return { type: 'snowy', icon: '🌨️', text: 'Sneeuwbuien' };
      if (code >= 95 && code <= 99) return { type: 'stormy', icon: '⛈️', text: 'Onweer' };
      return { type: 'cloudy', icon: '🌥️', text: 'Wisselend' };
    }

    function getTemperatureVerdict(temp, baseType) {
      if (temp >= 30) return 'hot';
      if (temp <= 0) return 'cold';
      if (temp <= 5) return 'cold';
      return baseType;
    }

    function getWindVerdict(windSpeed, baseType) {
      if (windSpeed >= 40) return 'windy';
      if (windSpeed >= 25) return 'windy';
      return baseType;
    }
