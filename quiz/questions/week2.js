// Week 2 : questions des diapos "01b Introduction Arasaratnam.pptx" (réponses de l'enseignant).
// Types : "mc" (choix multiple), "text" (réponse à taper), "self" (carte à retourner).
// Pour "mc", la première option est la bonne : l'app mélange l'ordre à l'affichage.
(function () {
  const stages = {
    denial: "The conviction that one’s own cultural view is the “real” one",
    defense: "A binary view of one’s culture versus others’ cultures",
    minimization: "Seeing others’ cultures with the frameworks that pre-exist in one’s own culture",
    acceptance: "The recognition of one’s own culture as one of many equally valid cultures",
    adaptation: "Modifying one’s behaviour in order to accommodate others’ cultural expectations",
    integration: "Internalising aspects of others’ world views into one’s own sense of identity"
  };

  // Les trois mauvaises réponses d'un stade sont les descriptions d'autres stades.
  const stageQuestion = (key, slide, others) => ({
    id: "w2-" + key, type: "mc", slide: slide,
    q: "What happens in the " + key + " stage?",
    options: [stages[key]].concat(others.map((k) => stages[k]))
  });

  // Variante à taper : la même information, posée dans l'autre sens.
  const stageName = (key, slide, accept) => ({
    id: "w2-name-" + key, type: "text", slide: slide, variant: true,
    q: "Which DMIS stage is this? “" + stages[key] + "”",
    answer: key.charAt(0).toUpperCase() + key.slice(1),
    accept: accept || [key]
  });

  addWeek({
    id: "w2",
    title: "Week 2 · Introduction",
    questions: [
      {
        id: "w2-effective", type: "mc", slide: 22,
        q: "When is intercultural communication effective?",
        options: [
          "When it is achieved with the least potential for misunderstanding",
          "When it is achieved without causing offence",
          "When both speakers share the same first language",
          "When it is completed in the shortest possible time"
        ],
        note: "La p. 9 du chapitre formule autrement : effectiveness = the ability to achieve one’s goals in a particular exchange."
      },
      {
        id: "w2-appropriate", type: "mc", slide: 23,
        q: "When is intercultural communication appropriate?",
        options: [
          "When it is achieved without causing offence",
          "When it is achieved with the least potential for misunderstanding",
          "When you achieve your own goals in the exchange",
          "When both speakers share the same cultural background"
        ],
        note: "La p. 9 du chapitre : appropriateness = faire cela d’une manière acceptable pour l’autre personne."
      },
      {
        id: "w2-ethnocentric", type: "mc", slide: 32,
        q: "What does the term ethnocentric mean in the DMIS?",
        options: [
          "A world view in which we consider our own culture the diamond standard for comparison",
          "A world view in which we understand our own culture as being just one of many cultures",
          "A world view in which we modify our behaviour to meet others’ expectations",
          "A world view in which we reject our own culture and adopt another one"
        ]
      },
      {
        id: "w2-ethnorelative", type: "mc", slide: 32,
        q: "What does the term ethnorelative mean in the DMIS?",
        options: [
          "A world view in which we understand our own culture as being just one of many cultures",
          "A world view in which we consider our own culture the diamond standard for comparison",
          "A world view in which we see only two sides: our culture versus the others",
          "A world view in which we are convinced that our own view is the “real” one"
        ]
      },
      stageQuestion("denial", 33, ["defense", "minimization", "acceptance"]),
      stageQuestion("defense", 33, ["denial", "minimization", "adaptation"]),
      stageQuestion("minimization", 34, ["denial", "acceptance", "integration"]),
      stageQuestion("acceptance", 34, ["minimization", "adaptation", "integration"]),
      stageQuestion("adaptation", 35, ["acceptance", "integration", "minimization"]),
      stageQuestion("integration", 35, ["adaptation", "acceptance", "defense"]),
      stageName("denial", 33),
      stageName("defense", 33, ["defense", "defence", "defense reversal", "reversal"]),
      stageName("minimization", 34, ["minimization", "minimisation"]),
      stageName("acceptance", 34),
      stageName("adaptation", 35),
      stageName("integration", 35),
      {
        id: "w2-safety-red", type: "mc", slide: 14,
        q: "In the safety culture diagram, which two elements are circled in red?",
        options: ["Human Factors and Communication", "Just Culture and Regulations", "Corporate Culture and Just Culture", "Communication and Regulations"]
      },
      {
        id: "w2-aum", type: "self", slide: 36,
        q: "Summarise Gudykunst’s model in no more than two sentences.",
        answer: "The uncertainty of intercultural encounters leads to anxiety. Therefore, success in intercultural encounters is achieved by minimizing uncertainty through knowledge.",
        note: "Le chapitre ajoute la mindfulness comme mediating variable."
      },
      {
        id: "w2-challenges", type: "self", slide: 37,
        q: "Arasaratnam-Smith mentions four challenges for the development of effective models of intercultural competence. What are they?",
        answer: "1. Research remains heavily influenced by the developed world.\n2. “Competence” is seen by many as a westernized concept, closely associated with skills and performance.\n3. Competence cannot be guaranteed: it is a learning process that happens over time.\n4. English-speaking researchers from developed countries do not represent the entirety of the world."
      }
    ]
  });
})();
