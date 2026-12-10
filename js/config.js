/* =====================================================================
   PATRICK & SANDRINE — WEDDING WEBSITE CONFIGURATION
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change the website content.
   Everything marked  >>> EDIT <<<  is placeholder text to replace with
   the real details (date, venues, story, contacts, photos).
   ===================================================================== */

const SITE = {
  /* ---------- The couple ---------- */
  groom: { first: "Patrick", full: "Patrick NYIRAZO", instagram: "" },            // e.g. "https://instagram.com/xxxx"
  bride: { first: "Sandrine", full: "Sandrine Joyeuse MUGABEKAZI", instagram: "" },
  hashtag: "#PatrickAndSandrine", 

  /* ---------- Date (Rwanda = CAT, UTC+02:00) ---------- */
  // >>> EDIT <<<  Format: YYYY-MM-DDTHH:MM:SS+02:00
  date: "2026-12-19T09:00:00+02:00",
  endTime: "2026-12-19T22:00:00+02:00",
  city: "Kigali, Rwanda",

  /* ---------- Hero photo (optional) ----------
     Put a photo in /assets (e.g. assets/hero.jpg) and write "assets/hero.jpg".
     Leave empty "" to use the pattern background. */
  heroImage: "assets/patrick.jpeg",

  /* ---------- Schedule & venues ---------- >>> EDIT <<< ---------- */
  events: [
    {
      time: "09:00",
      title: { en: "Dowry Ceremony", rw: "Gusaba no Gukwa" },
      desc: {
        en: "Our families meet to celebrate the Rwandan tradition of Gukwa, with speeches, gifts and blessings.",
        rw: "Imiryango yacu irahura tukishimira umuco wa Gukwa, hamwe n'ibiganiro, impano n'imigisha."
      },
      place: "Romantic Garden",
      address: "KG 14 Ave, Gisozi, Kigali, Rwanda",
      map: "Romantic Garden, KG 14 Ave, Gisozi, Kigali, Rwanda"
    },
    {
      time: "13:00",
      title: { en: "Religious Ceremony", rw: "Isezerano ry'Imbere y'Imana" },
      desc: {
        en: "We exchange vows before God, our families and friends.",
        rw: "Dusezerana imbere y'Imana, imiryango n'inshuti zacu."
      },
      place: "Maranatha Mission of Rwanda Led by Gospel Community Church(GCC)",
      address: "KK 573 St, Gikondo, Kicukiro District, Kigali, Rwanda",
      map: "Maranatha Church, KK 573 St, Gikondo, Kicukiro District, Kigali, Rwanda"
    },
    {
      time: "16:00",
      title: { en: "Wedding Reception", rw: "Ibirori by'Ubukwe" },
      desc: {
        en: "Dinner, music, dancing and joy. Come hungry and ready to celebrate.",
        rw: "Ifunguro, umuziki, kubyina n'ibyishimo. Muze mwiteguye kwishima."
      },
      place: "Romantic Garden",
      address: "KG 14 Ave, Gisozi, Kigali, Rwanda",
      map: "Romantic Garden, KG 14 Ave, Gisozi, Kigali, Rwanda"
    }
  ],

  /* ---------- Our story ---------- >>> EDIT with your real story <<< ---------- */
  story: [
    {
      label: { en: "Chapter One", rw: "Igice cya Mbere" },
      title: { en: "Where it began", rw: "Aho byatangiriye" },
      text: {
        en: "Our paths crossed, and what started as a simple hello quickly became conversations we never wanted to end.",
        rw: "Inzira zacu zarahuye, kandi ukuramutsanya kworoheje kwahise kuba ibiganiro tutashakaga ko birangira."
      }
    },
    {
      label: { en: "Chapter Two", rw: "Igice cya Kabiri" },
      title: { en: "Growing together", rw: "Gukurana" },
      text: {
        en: "Through seasons of joy and challenge, we learned that love is patience, prayer, laughter and choosing each other every day.",
        rw: "Mu bihe by'ibyishimo n'ibigeragezo, twamenye ko urukundo ari ukwihangana, gusenga, guseka no guhitamo undi buri munsi."
      }
    },
    {
      label: { en: "Chapter Three", rw: "Igice cya Gatatu" },
      title: { en: "The question", rw: "Ikibazo" },
      text: {
        en: "One question, one answer: yes. And with it, the beginning of our greatest adventure.",
        rw: "Ikibazo kimwe, igisubizo kimwe: yego. Ni ho ibyiza byacu bitangiriye."
      }
    },
    {
      label: { en: "Chapter Four", rw: "Igice cya Kane" },
      title: { en: "Forever begins", rw: "Iteka riratangiye" },
      text: {
        en: "Now we invite you, the people who shaped us, to witness the day we become one family.",
        rw: "Ubu turabatumiye, mwe mwadushyigikiye, ngo mube abahamya b'umunsi tuba umuryango umwe."
      }
    }
  ],

  /* ---------- Dress code ---------- >>> EDIT <<< ---------- */
  dress: {
    note: {
      en: "Dress with elegance and personality. We would love to see our guests in the colours below, but your presence matters most.",
      rw: "Mwambare neza kandi mugaragaze imiterere yanyu. Twakwishimira kubabona mwambaye amabara ari hasi, ariko kuhaba kwanyu ni cyo cy'ingenzi."
    },
    colors: [
      { name: "Forest Green", hex: "#2F4A3A" },
      { name: "Terracotta",   hex: "#B4502F" },
      { name: "Champagne",    hex: "#E8D5B0" },
      { name: "Ivory",        hex: "#F6EFE4" }
    ]
  },

  /* ---------- Gallery ----------
     Add photos like:  { src: "assets/photo1.jpg", alt: "Patrick and Sandrine" }
     While empty, decorative placeholders are shown. */
  gallery: [{ src: "assets/3.jpeg", alt: "Sandrine" },
           { src: "assets/7.jpeg", alt: "Patrick" },
           { src: "assets/9.jpeg", alt: "Patrick and Sandrine" },
           { src: "assets/4.jpeg", alt: "Patrick and Sandrine" },
           { src: "assets/5.jpeg", alt: "Patrick and Sandrine" },
           { src: "assets/1.jpeg", alt: "Patrick and Sandrine" }],

  /* ---------- Travel & stay ---------- >>> EDIT <<< ---------- */
  travel: [
    {
      title: { en: "Getting there", rw: "Uko mugera aho" },
      text: {
        en: "Kigali International Airport (KGL) is about 20 minutes from the city centre. Taxis and ride-hailing apps are available around the clock.",
        rw: "Ikibuga cy'indege cya Kigali (KGL) kiri ku ntera y'iminota igera kuri 20 uvuye mu mujyi. Taxi na porogaramu zo gutwara abagenzi ziboneka igihe cyose."
      }
    },
    {
      title: { en: "Where to stay", rw: "Aho kurara" },
      text: {
        en: "Kigali offers hotels for every budget. We recommend booking early as the wedding season is busy. Details of recommended hotels will be shared here.",
        rw: "Kigali ifite amahoteli ya buri bushobozi. Turagira inama yo gufata icyumba hakiri kare. Amakuru y'amahoteli yasabwe azashyirwa hano."
      }
    },
    {
      title: { en: "Getting around", rw: "Kugenda mu mujyi" },
      text: {
        en: "Moto-taxis, cabs and ride-hailing apps are the easiest ways around the city. Allow extra time for traffic between venues.",
        rw: "Moto, taxi na porogaramu zo gutwara abagenzi ni zo nzira zoroshye. Mwiteganyirize igihe cyiyongereye bitewe n'umuvundo."
      }
    }
  ],

  /* ---------- Gifts ---------- >>> EDIT <<< ---------- */
  gifts: {
    text: {
      en: "Your presence is the greatest gift. If you wish to bless us further, a contribution towards our new home would be warmly appreciated.",
      rw: "Kuhaba kwanyu ni impano ikomeye cyane. Niba mwifuza kudufasha mu bundi buryo, ubufasha bwo gushinga urugo rwacu twabwakira twishimye."
    },
    methods: [
      { label: "MTN MoMo",  value: "0799 907 975", holder: "Patrick NYIRAZO on the names of Jolie UWASE" },
      { label: "MTN MoMo",  value: "0787 462 434", holder: "Sandrine Joyeuse MUGABEKAZI on the names of Carine NAMBAJIMANA" }
    ]
  },

  /* ---------- FAQ ---------- >>> EDIT <<< ---------- */
  faq: [
    {
      q: { en: "Can I bring a guest?", rw: "Nshobora kuzana umushyitsi?" },
      a: { en: "Yes please you can bring them freely, they are very welcome. Otherwise, kindly contact us.", rw: "Yego rwose, nabo bahawe ikaze iwacu" }
    },
    {
      q: { en: "Are children welcome?", rw: "Abana barakirwa?" },
      a: { en: "We love your little ones. It will be a great pleasure.", rw: "Dukunda abana kuko ari umugisha. Bizatunezeza." }
    },
    {
      q: { en: "What language will the ceremonies be in?", rw: "Ibirori bizakorerwa mu rurimi ruhe?" },
      a: { en: "Primarily Kinyarwanda, with other translations per request.", rw: "Cyane cyane mu Kinyarwanda, no murundi rurimi aho byakenerwa gusemurirwa." }
    },
    {
      q: { en: "Can I take photos during the ceremony?", rw: "Nshobora gufata amafoto mu gihe cy'ibirori?" },
      a: { en: "We have professional photographers, so we invite you to be present and enjoy the moment. Feel free to snap away at the reception and share with our hashtag.", rw: "Dufite abafotora b'umwuga, ni yo mpamvu mutumirwa kwishimira umunsi. Mushobora gufotora mu birori, mukanasangiza mukoresheje hashtag yacu." }
    }
  ],

  /* ---------- RSVP ----------
     Choose how replies reach you (use any one; they are tried in this order):
     1) endpoint  — a Formspree URL or a Google Apps Script web-app URL (see README).
     2) whatsapp  — number with country code, no "+" or spaces, e.g. "250788000000".
     3) email     — a mailto fallback.
  */
  rsvp: {
    deadline: "2026-12-12",            // last day to reply
    endpoint: "",
    whatsapp: "250788916119",
    email: ""
  },

  /* ---------- Footer ---------- */
  year: 2026
};

/* =====================================================================
   Interface text (English / Kinyarwanda)
   Kinyarwanda has been written in good faith — please have a native
   speaker (family/friend) proofread it before you publish.
   ===================================================================== */
const UI = {
  en: {
    nav_story: "Our Story", nav_schedule: "The Day", nav_venue: "Venues", nav_dress: "Dress Code",
    nav_gallery: "Gallery", nav_travel: "Travel", nav_faq: "FAQ", nav_rsvp: "RSVP",
    hero_kicker: "We're getting married",
    hero_scroll: "Scroll",
    invite_kicker: "Together with their families",
    invite_title: "Invite you to celebrate their wedding",
    invite_text: "With grateful hearts, we invite you to share the beginning of our journey of love, family and faith.",
    cd_days: "Days", cd_hours: "Hours", cd_minutes: "Minutes", cd_seconds: "Seconds",
    cd_title: "Counting down to forever",
    cd_done: "Today is the day. Welcome!",
    add_cal: "Add to calendar",
    story_kicker: "Our Love Story", story_title: "How we got here",
    sched_kicker: "The Day", sched_title: "Order of celebration",
    venue_kicker: "Where", venue_title: "Venues & directions", venue_btn: "Open in Maps",
    dress_kicker: "What to wear", dress_title: "Dress code",
    gal_kicker: "Moments", gal_title: "Gallery", gal_hint: "Share your photos with",
    travel_kicker: "Plan your visit", travel_title: "Travel & stay",
    gifts_kicker: "With gratitude", gifts_title: "Gifts", copy: "Copy", copied: "Copied",
    faq_kicker: "Good to know", faq_title: "Questions",
    rsvp_kicker: "Kindly reply", rsvp_title: "RSVP", rsvp_by: "Please reply by",
    f_name: "Full name", f_email: "Email", f_phone: "Phone (WhatsApp)",
    f_attend: "Will you attend?", f_yes: "Joyfully accepts", f_no: "Regretfully declines",
    f_guests: "Number of adults", f_kids: "Number of children",
    f_diet: "Dietary needs / allergies", f_msg: "A message for the couple",
    f_send: "Send my reply",
    f_thanks_title: "Murakoze! Thank you!",
    f_thanks_yes: "We can't wait to celebrate with you.",
    f_thanks_no: "You will be missed. Thank you for your love.",
    f_error: "Please fill in your name and choose whether you will attend.",
    f_fail: "Something went wrong sending your reply. Please try again or contact us directly.",
    footer_with: "With love,", footer_rights: "Made with love for our families and friends.",
    lang_label: "Kinyarwanda"
  },
  rw: {
    nav_story: "Inkuru Yacu", nav_schedule: "Umunsi", nav_venue: "Aho bizabera", nav_dress: "Imyambaro",
    nav_gallery: "Amafoto", nav_travel: "Urugendo", nav_faq: "Ibibazo", nav_rsvp: "Kwemeza",
    hero_kicker: "Turarushinga",
    hero_scroll: "Manuka",
    invite_kicker: "Hamwe n'imiryango yabo",
    invite_title: "Barabatumiye kwishimana mu bukwe bwabo",
    invite_text: "Dufite imitima ishimira, turabatumiye gusangira natwe intangiriro y'urugendo rw'urukundo, umuryango n'ukwizera.",
    cd_days: "Iminsi", cd_hours: "Amasaha", cd_minutes: "Iminota", cd_seconds: "Amasegonda",
    cd_title: "Dusubiza amaso imbere ku munsi w'ubukwe",
    cd_done: "Uyu munsi ni wo munsi. Murakaza neza!",
    add_cal: "Shyira muri kalendari",
    story_kicker: "Inkuru y'Urukundo rwacu", story_title: "Uko twahuye",
    sched_kicker: "Umunsi", sched_title: "Gahunda y'ibirori",
    venue_kicker: "Aho", venue_title: "Aho bizabera", venue_btn: "Fungura ku ikarita",
    dress_kicker: "Icyo kwambara", dress_title: "Imyambaro",
    gal_kicker: "Ibihe", gal_title: "Amafoto", gal_hint: "Dusangize amafoto yanyu ukoresheje",
    travel_kicker: "Mwitegure urugendo", travel_title: "Urugendo n'icumbi",
    gifts_kicker: "Dushimira", gifts_title: "Impano", copy: "Kopa", copied: "Byakopowe",
    faq_kicker: "Byiza kumenya", faq_title: "Ibibazo",
    rsvp_kicker: "Mudusubize", rsvp_title: "Kwemeza ko muzaza", rsvp_by: "Mudusubize bitarenze",
    f_name: "Amazina yose", f_email: "Imeri", f_phone: "Telefoni (WhatsApp)",
    f_attend: "Muzaza?", f_yes: "Yego, nzaza", f_no: "Ndabasaba imbabazi, sinshobora kuza",
    f_guests: "Umubare w'abakuru", f_kids: "Umubare w'abana",
    f_diet: "Ibyo mudashobora kurya / allergie", f_msg: "Ubutumwa ku bageni",
    f_send: "Ohereza igisubizo",
    f_thanks_title: "Murakoze cyane!",
    f_thanks_yes: "Turategereje kwishimana namwe.",
    f_thanks_no: "Tuzabibuka. Murakoze ku rukundo rwanyu.",
    f_error: "Mwandike amazina yanyu kandi muhitemo niba muzaza.",
    f_fail: "Hari ikitagenze neza mu kohereza igisubizo. Mwongere mugerageze cyangwa mutwandikire.",
    footer_with: "Mu rukundo,", footer_rights: "Byakozwe n'urukundo ku miryango n'inshuti zacu.",
    lang_label: "English"
  }
};
