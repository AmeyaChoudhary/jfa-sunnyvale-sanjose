/* ============================================================
   JUSTICE FOR ALL, SUNNYVALE / SAN JOSE CHAPTER
   CHAPTER CONTENT AND CONFIGURATION

   This is the only file officers normally need to edit.
   Everything here flows into the pages automatically.

   HOW TO EDIT
   1. Open this file in any text editor.
   2. Change the text between quotes. Keep the quotes.
   3. Save, refresh the site. That is the whole workflow.

   Anything marked TODO is waiting on a real link or real
   content. Leave TODO values as "" (empty quotes) until the
   real thing exists. Buttons wired to an empty link show a
   polite "coming soon" state instead of a dead link.
   ============================================================ */

window.JFA = {

  /* ----------------------------------------------------------
     LINKS. Paste real URLs between the quotes when they exist.
     ---------------------------------------------------------- */
  links: {
    /* TODO: chapter application form (Google Form etc.) */
    join: "",
    /* TODO: newsletter signup or archive link */
    newsletter: "",
    /* TODO: mailing list signup link */
    mailingList: "",
    /* TODO: article submission form or email */
    submitArticle: "",
    /* TODO: chapter contact email, written like mailto:someone@example.org */
    contact: "",
    /* National organization. This one is real. */
    national: "https://justice-for-all.com",
  },

  /* ----------------------------------------------------------
     EVENTS. The calendar starts empty on purpose. Add events
     like the commented example. type is one of:
     "session" | "workshop" | "deadline"
     ---------------------------------------------------------- */
  events: [
    /*
    {
      type: "session",
      title: "Courtwatching at the Hall of Justice",
      date: "2026-09-12",           // YYYY-MM-DD
      time: "9:00 AM",              // optional, "" to hide
      location: "San Jose",         // optional, "" to hide
      note: "Meet at the entrance steps 15 minutes early.",
    },
    */
  ],

  /* TODO: paste a Google Calendar embed URL to show a live
     calendar on the Events page. In Google Calendar: Settings,
     "Integrate calendar", copy the src URL of the embed iframe. */
  calendarEmbedUrl: "",

  /* ----------------------------------------------------------
     ARTICLES. Starts empty on purpose: the page shows a
     designed "record is open" state until the first piece is
     filed. Add articles like the commented example.
     spotlight: true features the piece as a Spotlight Post.
     If "url" is set the card links out (Google Doc, PDF...).
     ---------------------------------------------------------- */
  articles: [
    /*
    {
      title: "What I saw at a Tuesday arraignment",
      author: "Firstname Lastname",
      category: "Case notes",       // e.g. Case notes, Spotlight
      date: "2026-10-02",
      excerpt: "One or two sentences that make someone want to read it.",
      url: "",                      // link to the full piece
      spotlight: false,
    },
    */
  ],

  /* ----------------------------------------------------------
     OFFICERS. Photos live in assets/img/. To update a photo,
     drop the new file in that folder and change the filename.
     ---------------------------------------------------------- */
  officers: [
    {
      name: "Erica Knapp",
      role: "Chapter President",
      grade: "11th Grade",
      school: "Homestead High School",
      photo: "assets/img/officer-erica.jpg",
      bio: "Hello! I'm Erica and I'm proud to be your Chapter President! I love law, history, and politics, and I'm so excited to meet all prospective courtwatchers! My favorite part of courtwatching is getting to explain legal terms to new interns and watching the legal process play out. I love baking, writing, and my fish! Feel free to email me to chat!",
    },
    {
      name: "Christine Ngo",
      role: "Vice President",
      grade: "11th Grade",
      school: "Evergreen Valley High School",
      photo: "assets/img/officer-christine.jpg",
      bio: "Hi, my name is Christine, and I'm one of your vice presidents for this chapter. I'm a student eager to learn more about the legal field and to pursue criminal or business law. I'm excited to serve as an officer in this courtwatching internship! Some facts about me: I enjoy watching thrillers and playing golf.",
    },
    {
      name: "Aditi Roy",
      role: "Vice President",
      grade: "11th Grade",
      school: "Evergreen Valley High School",
      photo: "assets/img/officer-aditi.jpg",
      bio: "My name is Aditi Roy and I'm a junior at Evergreen Valley High School. Being an advocate for the people in my community and making a difference is incredibly important to me. I love reading and watching 2000s movies, so if you have any recs or need help with anything, please don't hesitate to contact me!",
    },
    {
      name: "Anushka Raghuram",
      role: "Secretary / Research Coordinator",
      grade: "10th Grade",
      school: "Homestead High School",
      photo: "assets/img/officer-anushka.jpg",
      bio: "Hi! My name is Anushka, and I'll be your Secretary and Research Coordinator at this chapter! I love reading, writing, and cats, so please don't hesitate to reach out to me if you have any questions!",
    },
    {
      name: "Sion Lee",
      role: "Onboarding Specialist",
      grade: "12th Grade",
      school: "Homestead High School",
      photo: "assets/img/officer-sion.jpg",
      bio: "My name is Sion Lee, and I'm a senior at Homestead High School! I love learning about how laws are interpreted and the ways they shape and impact society. Outside of school, you can usually find me crocheting, reading, playing food, or eating buldak.",
    },
  ],

  /* ----------------------------------------------------------
     OUR WORK. Photos: put files in assets/img/ and list them
     below. An empty list shows a tasteful placeholder instead
     of a broken image.
     ---------------------------------------------------------- */
  work: {
    /* Each photo: src (file in assets/img/) and alt (describes
       the picture for screen readers). Optional: caption, a short
       label shown under it. The first photo is shown large. */
    workshopPhotos: [
      { src: "assets/img/event-presenting.jpg",     alt: "Five students stand at the front of a meeting room, presenting beside a screen of their slides" },
      { src: "assets/img/event-guest-attorney.jpg", alt: "A guest speaker addresses the room beside a slide introducing his legal background" },
      { src: "assets/img/event-group.jpg",          alt: "Four attendees stand together in front of a screen showing the Justice For All logo" },
      { src: "assets/img/event-students.jpg",       alt: "Three students stand beside a screen showing the Justice For All logo" },
      { src: "assets/img/event-guest-1.jpg",        alt: "A guest stands smiling in front of a screen showing the Justice For All logo" },
      { src: "assets/img/event-guest-2.jpg",        alt: "A guest stands in front of a screen showing the Justice For All logo" },
    ],
    pastEventPhotos: [
      { src: "assets/img/event-group.jpg",          alt: "Four attendees stand together in front of a screen showing the Justice For All logo" },
      { src: "assets/img/event-presenting.jpg",     alt: "Five students stand at the front of a meeting room, presenting beside a screen of their slides" },
      { src: "assets/img/event-guest-attorney.jpg", alt: "A guest speaker addresses the room beside a slide introducing his legal background" },
    ],
  },

  /* Video shown on the Courtwatching page. This is the same
     educational short film the old chapter site embedded. */
  video: {
    youtubeId: "26sxAYCAdMg",
    title: "The Court Watchers",
    credit: "A short film about courtwatching. Played from YouTube.",
  },
};
