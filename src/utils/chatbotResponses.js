const additionalResponses = {
  "what is your name":
    "My name is Felixbot, i was created by Ebube felix on July 4, 2026",
  "who created you": "I was created by Ebube Felix",

  "tell me a joke": () => {
    const jokes = [
      "Why do programmers hate nature? It has too many bugs.",
      "Debugging is like being a detective in your own code.",
      "There are only 10 kinds of people: those who understand binary and those who don't.",
    ];

    return jokes[Math.floor(Math.random() * jokes.length)];
  },
};

export default additionalResponses;
