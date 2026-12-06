// ALL text and stop data live here. Teammates: edit this file only.
// DRAFT: all story text below is a first draft for the team to rewrite. Stories are fiction;
// each "Did you know?" fact names where it came from, but the facts haven't been rechecked yet.

export const CONTENT = {
  app: {
    name: "Chapter Festival",
    place: "Jalan Besar",
    tagline: "Step into a chapter of the past, on the streets where it happened."
  },

  chapter: {
    number: 3,
    title: "The Workshop Street",
    era: "1950s",
    hook: "Jalan Besar in the 1950s: a street of hardware stores, workshops and factories. Spend one Saturday here as a 16-year-old apprentice."
  },

  otherChapters: [
    { number: 1, title: "The Big Road", state: "past" },
    { number: 2, title: "The Rubber Boom", state: "past" },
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
      nowPhoto: null, thenOverlay: "assets/svg/stop1-then.svg",
      story: "Seven in the morning and the Big Road is already loud: lorries, bicycles, hawkers calling out. A sweet smell drifts over from the Framroz factory, and I slow down just to breathe it in. Master says I'm always late. Not today.",
      fact: {
        text: "Jalan Besar is Malay for \"Big Road\", the name of this festival's first chapter. Allenby House was once home to the Framroz soft-drinks factory, and a former resident still remembers its sweet smell.",
        source: "NHB (2012); URA (2025, p. 61)"
      }
    },
    {
      id: 2, type: "story", title: "The Hardware Row", place: "Chye Seng Huat Hardware, Tyrwhitt Road",
      walk: "~130 m · 2 min", bearing: 70,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!4v1796530325597!6m8!1m7!1sCHGLwmio24-ma2NcK7VApA!2m2!1d1.311648339653788!2d103.8602618545628!3f109.29790908015941!4f-1.7763120313999252!5f0.7820865974627469",
      nowPhoto: null, thenOverlay: "assets/svg/stop2-then.svg",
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
      activity: "Stamp your name into a real metal tag",   // done by hand in the shop
      duration: "about 10 minutes",                        // estimate for the demo
      steps: ["Pick your letter punches", "Line them up on the tag", "Strike each one with the hammer"],
      copyNote: "Keep the real one. This copy goes on your chapter card.",
      story: "Master opens a box of steel letter punches. \"Hold it straight, strike once, strike clean.\" My first H comes out crooked. My second one doesn't.",
      fact: {
        text: "Hardware and machinery shops still trade on Jalan Besar today. Sing Huat Hardware and Machinery has been here since 1971.",
        source: "Mothership (2025)"
      }
    },
    {
      id: 4, type: "story", title: "The Delivery", place: "Petain Road terrace houses",
      walk: "~100 m · 1 min", bearing: 286,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!4v1796530426762!6m8!1m7!1sWeKpERKlTvHjFyNSRzkcWw!2m2!1d1.311866076648401!2d103.8585438630338!3f23.654443008945396!4f3.110358091499549!5f1.8895486953606073",
      nowPhoto: null, thenOverlay: "assets/svg/stop4-then.svg",
      story: "A tin of paint and a bag of hinges for the big house on Petain Road. The walls are covered in tiles: flowers, birds, colours I've never seen on our street. The towkay's wife checks every hinge before she pays. I don't mind. I could look at these tiles all day.",
      fact: {
        text: "The terrace houses at 10–44 Petain Road were built in the late 1920s and are famous for their richly decorated tiled façades.",
        source: "URA (2025, p. 62); URA conservation portal"
      }
    },
    {
      id: 5, type: "story", title: "Saturday Match", place: "Jalan Besar Stadium",
      walk: "~300 m · 4 min", bearing: 137,
      streetViewEmbed: "https://www.google.com/maps/embed?pb=!4v1796530546238!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREV4T0wxVVE.!2m2!1d1.309884866628625!2d103.86035076712!3f189.48882393095425!4f-3.9399423942394947!5f0.7820865974627469",
      nowPhoto: null, thenOverlay: "assets/svg/stop5-then.svg",
      story: "I run the last stretch. The roar reaches me before the gate does. Malaya Cup night, and the whole street seems to be here. I squeeze in beside the uncles from the coffee shop, still smelling of oil and iron. Best Saturday of the year.",
      fact: {
        text: "Jalan Besar Stadium, built in 1932, is called the birthplace of Singapore football. It hosted the Malaya Cup for decades and is known as the birthplace of the \"Kallang Roar\".",
        source: "URA (2025, p. 62); URA conservation portal"
      }
    }
  ],

  recap: {
    headline: "You spent a Saturday in 1950s Jalan Besar as Ah Hock",
    distance: "0.8 km", // confirm the real walking distance on Google Maps
    line: "\"Hold it straight, strike once, strike clean.\"",
    shareToast: "Card saved. Share it with your friends!"
  },

  after: {
    yearRound: {
      title: "Story Stops stay open all year",
      body: "The festival ends, but the five Story Stops don't. Come back any day, and the 1950s is still waiting at every stop, free."
    },
    storyCrew: {
      title: "Write Chapter 4: join the Youth Story Crew",
      body: "Research, write and illustrate the next chapter with the shops and residents of Jalan Besar. No experience needed, just curiosity.",
      cta: "Sign up",
      success: "You're in! We'll be in touch about Chapter 4."
    },
    nextFestival: {
      title: "Next festival",
      body: "Chapter 4: Renewal. How old shophouses found new lives as cafés, studios and shops."
    }
  }
};
