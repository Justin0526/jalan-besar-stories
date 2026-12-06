// ALL text and stop data live here. Teammates: edit this file only.
// Anything in [square brackets] is a placeholder for the team to write.

export const CONTENT = {
  app: {
    name: "Chapter Festival",
    place: "Jalan Besar",
    tagline: "[Tagline: one line, team to write]"
  },

  chapter: {
    number: 3,
    title: "The Workshop Street",
    era: "1950s",
    hook: "[Chapter hook: 1–2 sentences, team to write]"
  },

  otherChapters: [
    { number: 1, title: "The Big Road", state: "past" },
    { number: 2, title: "TBC", state: "past" },
    { number: 4, title: "Renewal", state: "next" }
  ],

  persona: {
    name: "Ah Hock",
    age: 16,
    role: "Hardware shop apprentice",
    intro: "It's a Saturday in the 1950s. Ah Hock opens his master's hardware shop, learns the trade, makes a delivery, and races to the stadium for the evening match.",
    costume: [
      "Plain white singlet or short-sleeve shirt",
      "Dark shorts or rolled-up trousers",
      "Cloth towel over the shoulder",
      "Canvas shoes"
    ],
    avatar: null // later: "assets/svg/ah-hock.svg"
  },

  // walk = distance from the previous stop. bearing = direction arrow in degrees (0 = north).
  // nowPhoto: leave null to use Street View on the AR view; add a photo path later to replace it.
  stops: [
    {
      id: 1, type: "story", title: "The Big Road", place: "Allenby House, Jalan Besar",
      walk: "Start here", bearing: null,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!3m2!1sen!2ssg!4v1796530255621!5m2!1sen!2ssg!6m8!1m7!1sh6HKjV11pJUZBuQ5r-rP3g!2m2!1d1.311228777357356!2d103.8591596975571!3f136.02902046015137!4f-3.5548160642198496!5f0.7820865974627469",
      nowPhoto: null, thenOverlay: null,
      story: "[Ah Hock's story at this stop: 2–4 sentences. Mention that Chapter 1 was named after this road.]",
      fact: { text: "[Did you know? fact]", source: "NHB (2012); URA (2025, p. 61)" }
    },
    {
      id: 2, type: "story", title: "The Hardware Row", place: "Chye Seng Huat Hardware, Tyrwhitt Road",
      walk: "~130 m · 2 min", bearing: 70,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!4v1796530325597!6m8!1m7!1sCHGLwmio24-ma2NcK7VApA!2m2!1d1.311648339653788!2d103.8602618545628!3f109.29790908015941!4f-1.7763120313999252!5f0.7820865974627469",
      nowPhoto: null, thenOverlay: "assets/svg/stop2-then.svg",
      // DRAFT for the team to review. The story is fiction; the fact is from URA (2025, p. 60).
      story: "Master hands me the key: \"Ah Hock, open up.\" I push the wooden doors back and the smell of oil and iron rolls out. Nails sorted by size, hinges on hooks, paint tins stacked to the beam. Everyone on this road needs something fixed, and today I'm the one who finds it for them.",
      fact: {
        text: "This shophouse was once Chye Seng Huat Hardware. Today it's a café and community space, and metal companies still work along Tyrwhitt Road, some run by their original businesses.",
        source: "URA (2025, p. 60)"
      }
    },
    {
      id: 3, type: "making", title: "Making Station", place: "Sing Huat Hardware & Machinery",
      walk: "~95 m · 1 min", bearing: 268,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!3m2!1sen!2ssg!4v1796530749464!5m2!1sen!2ssg!6m8!1m7!1s7FmQbO7Bu6ZvrvLKp8LNZA!2m2!1d1.311623658084194!2d103.8593949380567!3f306.96158!4f2.1055300000000017!5f0.7820865974627469",
      nowPhoto: null,
      activity: "Stamp your name on a metal tag",
      story: "[Ah Hock's master teaches him to stamp letters into metal: 1–2 sentences.]",
      fact: { text: "[Did you know? fact]", source: "URA (2025, p. 60)" }
    },
    {
      id: 4, type: "story", title: "The Delivery", place: "Petain Road terrace houses",
      walk: "~100 m · 1 min", bearing: 286,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!4v1796530426762!6m8!1m7!1sWeKpERKlTvHjFyNSRzkcWw!2m2!1d1.311866076648401!2d103.8585438630338!3f23.654443008945396!4f3.110358091499549!5f1.8895486953606073",
      nowPhoto: null, thenOverlay: null,
      story: "[Ah Hock's story at this stop: 2–4 sentences.]",
      fact: { text: "[Did you know? fact]", source: "URA (2025, p. 62); URA conservation portal" }
    },
    {
      id: 5, type: "story", title: "Saturday Match", place: "Jalan Besar Stadium",
      walk: "~300 m · 4 min", bearing: 137,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!4v1796530546238!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREV4T0wxVVE.!2m2!1d1.309884866628625!2d103.86035076712!3f189.48882393095425!4f-3.9399423942394947!5f0.7820865974627469",
      nowPhoto: null, thenOverlay: null,
      story: "[Ah Hock's story at this stop: 2–4 sentences. The chapter ends here.]",
      fact: { text: "[Did you know? fact]", source: "URA (2025, p. 62)" }
    }
  ],

  recap: {
    headline: "You spent a Saturday in 1950s Jalan Besar as Ah Hock",
    distance: "0.8 km", // confirm the real walking distance on Google Maps
    line: "[One memorable line from the chapter]",
    shareToast: "Card saved. Share it with your friends!"
  },

  after: {
    yearRound: {
      title: "Story Stops stay open all year",
      body: "[The AR story at all 5 stops stays free after the festival: 1–2 sentences.]"
    },
    storyCrew: {
      title: "Write Chapter 4: join the Youth Story Crew",
      body: "[What the Youth Story Crew does: 1–2 sentences.]",
      cta: "Sign up",
      success: "You're in! We'll be in touch about Chapter 4."
    },
    nextFestival: {
      title: "Next festival",
      body: "[Teaser for Chapter 4 \"Renewal\": 1 sentence.]"
    }
  }
};
