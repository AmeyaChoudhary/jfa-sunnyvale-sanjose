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
     "session" | "workshop" | "policy" | "collab" | "deadline"
     ---------------------------------------------------------- */
  events: [
    /*
    {
      type: "session",
      title: "Court watching at the Hall of Justice",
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
      category: "Case notes",       // e.g. Case notes, Policy, Spotlight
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
      role: "Founder / Chapter President",
      grade: "10th Grade",
      school: "Homestead High School",
      photo: "assets/img/officer-erica.jpg",
      bio: "Hey! I'm Erica and I'm excited to be your Chapter President! I love court watching and I'm so so excited to meet everyone! My favorite part of court watching is getting to implement ethics in a system that largely goes unseen, and help people treated unfairly by the court system. Outside of JFA, I love mock trial, writing, reading, history, and my frog Gilbert!",
    },
    {
      name: "Sufee Kathane",
      role: "Chapter Vice President",
      grade: "11th Grade",
      school: "Homestead High School",
      photo: "assets/img/officer-sufee.jpg",
      bio: "Hey everyone, I'm Sufee Kathane! At school, I'm a member of Model UN, Mock Trial, and FBLA. I also love reading, fencing, and board games. If you'd ever like to talk, let's chat!",
    },
    {
      name: "Aditi Roy",
      /* Note: the bio says Research Coordinator, the old site said
         Research Specialist. Edit this line whenever it settles. */
      role: "Secretary / Research Specialist",
      grade: "10th Grade",
      school: "Evergreen Valley High School",
      photo: "assets/img/officer-aditi.jpg",
      bio: "Hi everyone! My name is Aditi, and I'll be your Secretary and Research Coordinator at JFA! If you need any help writing, or have any book recommendations, don't hesitate to reach out to me!",
    },
    {
      name: "Christine Ngo",
      role: "Onboarding Specialist",
      grade: "10th Grade",
      school: "Evergreen Valley High School",
      photo: "assets/img/officer-christine.jpg",
      bio: "Hi, my name is Christine, and I'm the onboarding specialist for this chapter. I'm a student eager to learn more about the legal field, and to pursue criminal or business law. I'm excited to serve as an officer in this court watching internship! A couple of facts about me: I enjoy watching thrillers and playing golf.",
    },
    {
      name: "Jiyun Yun",
      role: "Social Media Manager",
      grade: "10th Grade",
      school: "Leland High School",
      photo: "assets/img/officer-jiyun.jpg",
      bio: "My name is Jiyun, and I'm a sophomore in high school who is interested in law, leadership, and public speaking! I want to build my experiences in the legal field in high school and meet new people who share the same interests as me. I'm excited to be working with the other officers for this chapter!",
    },
  ],

  /* ----------------------------------------------------------
     OUR WORK. Add accomplishments over time. Photos: put files
     in assets/img/ and list the filenames; empty list shows a
     tasteful placeholder instead of a broken image.
     ---------------------------------------------------------- */
  work: {
    workshopPhotos: [
      /* "assets/img/workshop-2026-fall.jpg", */
    ],
    pastEventPhotos: [
      /* "assets/img/event-name.jpg", */
    ],
  },

  /* Video shown on the Court Watching page. This is the same
     educational short film the old chapter site embedded. */
  video: {
    youtubeId: "26sxAYCAdMg",
    title: "The Court Watchers",
    credit: "A short film about court watching. Played from YouTube.",
  },
};
