
const englishButton = document.getElementById("englishButton");
const welshButton = document.getElementById("welshButton");

const translations = {
  en: {
    "nav a": [
      "Before You Park", "Got a Ticket?", "Help Centre", "North Wales"
    ],
    ".brand small": ["Motorist Help Centre"],
    ".hero .eyebrow": ["THE MOTORIST HELP CENTRE"],
    ".hero h1": ["Park with confidence.", "Know your rights."],
    ".hero-text": [
      "Clear, practical information to help you understand parking rules, avoid problems and deal with parking tickets."
    ],
    ".hero-buttons a": ["Before You Park", "I've Got a Ticket"],
    ".strapline": ["Know the rules. Know your rights. Stay alert."],
    ".intro .eyebrow": ["WELCOME TO PARKING WARDEN ALERT"],
    ".intro h2": ["Parking can be complicated. Getting help shouldn't be."],
    ".intro p": [
      "Different rules apply to council car parks, public roads and private parking areas. We explain the differences in straightforward language so you can make informed decisions.",
      "Our aim is simple: help motorists park responsibly, understand the rules and know what options may be available when something goes wrong."
    ],
    "#before-parking .eyebrow": ["AVOID PROBLEMS BEFORE THEY START"],
    "#before-parking h2": ["Before You Park"],
    "#before-parking > .container > p:not(.eyebrow)": [
      "Take a moment to check the important details before leaving your vehicle."
    ],
    "#before-parking .info-card h3": [
      "Check the signs", "Check the road markings",
      "Check the payment rules", "Keep your evidence"
    ],
    "#before-parking .info-card p": [
      "Look for restrictions, permitted hours, payment conditions and special rules.",
      "Understand yellow lines, parking bays and loading restrictions.",
      "Make sure you understand the tariff, time limits and payment methods.",
      "Photograph signs and keep parking receipts or payment confirmations where useful."
    ],
    "#tickets .eyebrow": ["DON'T PANIC – UNDERSTAND WHAT YOU HAVE"],
    "#tickets h2": ["Got a Parking Ticket?"],
    "#tickets > .container > p:not(.eyebrow)": [
      "The first step is identifying who issued it. The process and available options can be very different."
    ],
    "#tickets .help-card h3": [
      "Council Parking Penalty", "Private Parking Charge", "Not sure what it is?"
    ],
    "#tickets .help-card p": [
      "A Penalty Charge Notice (PCN) issued by a council or other authorised authority.",
      "A parking charge issued by a private parking company, for example in a supermarket or privately managed car park.",
      "Don't ignore it. Read the notice carefully and check the issuer, dates, location and instructions."
    ],
    "#tickets .help-card a": [
      "Explore council ticket guidance →",
      "Explore private parking guidance →",
      "Visit the Help Centre →"
    ],
    "#guides .eyebrow": ["INFORMATION THAT MAKES A DIFFERENCE"],
    "#guides h2": ["The Help Centre"],
    "#guides > .container > p:not(.eyebrow)": [
      "Our guides will explain parking rules, notices, appeals and the practical steps motorists can take."
    ],
    "#guides .guide-list a": [
      "Understanding parking signs and restrictions",
      "Council Penalty Charge Notices",
      "Private parking charges",
      "Understanding the appeal process",
      "What to do if you receive court papers"
    ],
    ".coming-label": ["COMING SOON"],
    ".coming-soon h3": ["Challenge Checker"],
    ".coming-soon p": [
      "A guided tool to help motorists organise the details of a parking notice and identify questions worth investigating."
    ],
    "#north-wales .eyebrow": ["STARTING CLOSE TO HOME"],
    "#north-wales h2": ["Parking Help in North Wales"],
    "#north-wales > .container > p:not(.eyebrow):not(.small-note)": [
      "We're starting in North Wales, with information for motorists visiting towns, villages and coastal destinations across the region."
    ],
    ".location-card p": [
      "Local parking information", "Coastal parking information",
      "Local parking information", "Local parking information"
    ],
    "#north-wales .small-note": [
      "Local information and directories will be developed and checked before publication."
    ],
    ".app-banner .eyebrow": ["THE PARKING WARDEN ALERT APP"],
    ".app-banner h2": ["Help when you need it."],
    ".app-banner .container > p:not(.eyebrow):not(.small-note)": [
      "Our app is being tested separately. The website provides more detailed guidance when you need to understand a parking situation or notice."
    ],
    ".app-banner .button": ["Visit the App"],
    ".app-banner .small-note": [
      "The app remains invite-only during testing."
    ],
    ".site-footer .container > p:first-of-type": [
      "Know the rules. Know your rights. Stay alert."
    ],
    ".disclaimer": [
      "Parking Warden Alert provides general information and practical guidance to help you understand your options. It is not a law firm and does not provide legal advice. The information on this website is not a substitute for advice from a qualified legal professional. Every parking case is different, and no particular outcome can be guaranteed."
    ],
    ".site-footer .small-note": [
      "Please always park legally, safely and considerately."
    ]
  },

  cy: {
    "nav a": [
      "Cyn Parcio", "Wedi Derbyn Tocyn?", "Canolfan Gymorth", "Gogledd Cymru"
    ],
    ".brand small": ["Canolfan Gymorth Modurwyr"],
    ".hero .eyebrow": ["CANOLFAN GYMORTH MODURWYR"],
    ".hero h1": ["Parciwch yn hyderus.", "Gwybod eich hawliau."],
    ".hero-text": [
      "Gwybodaeth glir ac ymarferol i'ch helpu i ddeall rheolau parcio, osgoi problemau a delio â thocynnau parcio."
    ],
    ".hero-buttons a": ["Cyn Parcio", "Mae gen i Docyn"],
    ".strapline": ["Gwybod y rheolau. Gwybod eich hawliau. Byddwch yn wyliadwrus."],
    ".intro .eyebrow": ["CROESO I PARKING WARDEN ALERT"],
    ".intro h2": ["Gall parcio fod yn gymhleth. Ni ddylai cael cymorth fod."],
    ".intro p": [
      "Mae rheolau gwahanol yn berthnasol i feysydd parcio cynghorau, ffyrdd cyhoeddus a mannau parcio preifat. Rydym yn egluro'r gwahaniaethau mewn iaith syml er mwyn eich helpu i wneud penderfyniadau gwybodus.",
      "Ein nod yw helpu modurwyr i barcio'n gyfrifol, deall y rheolau a gwybod pa opsiynau a all fod ar gael pan fydd rhywbeth yn mynd o'i le."
    ],
    "#before-parking .eyebrow": ["OSGOI PROBLEMAU CYN IDDYNT DDECHRAU"],
    "#before-parking h2": ["Cyn Parcio"],
    "#before-parking > .container > p:not(.eyebrow)": [
      "Cymerwch eiliad i wirio'r manylion pwysig cyn gadael eich cerbyd."
    ],
    "#before-parking .info-card h3": [
      "Gwiriwch yr arwyddion", "Gwiriwch y marciau ffordd",
      "Gwiriwch y rheolau talu", "Cadwch eich tystiolaeth"
    ],
    "#before-parking .info-card p": [
      "Chwiliwch am gyfyngiadau, oriau caniataol, amodau talu a rheolau arbennig.",
      "Deallwch y llinellau melyn, y mannau parcio a'r cyfyngiadau llwytho.",
      "Sicrhewch eich bod yn deall y tariff, y terfynau amser a'r dulliau talu.",
      "Tynnwch luniau o arwyddion a chadwch dderbynebau parcio neu gadarnhad taliadau lle bo hynny'n ddefnyddiol."
    ],
    "#tickets .eyebrow": ["PEIDIWCH Â CHYNHYRFU – DEALLWCH BETH SYDD GENNYCH"],
    "#tickets h2": ["Wedi Derbyn Tocyn Parcio?"],
    "#tickets > .container > p:not(.eyebrow)": [
      "Y cam cyntaf yw nodi pwy a'i cyhoeddodd. Gall y broses a'r opsiynau sydd ar gael fod yn wahanol iawn."
    ],
    "#tickets .help-card h3": [
      "Cosb Parcio'r Cyngor", "Tâl Parcio Preifat", "Ddim yn siŵr beth ydyw?"
    ],
    "#tickets .help-card p": [
      "Hysbysiad Tâl Cosb (PCN) a gyhoeddwyd gan gyngor neu awdurdod awdurdodedig arall.",
      "Tâl parcio a gyhoeddwyd gan gwmni parcio preifat, er enghraifft mewn archfarchnad neu faes parcio preifat.",
      "Peidiwch â'i anwybyddu. Darllenwch yr hysbysiad yn ofalus a gwiriwch y cyhoeddwr, y dyddiadau, y lleoliad a'r cyfarwyddiadau."
    ],
    "#tickets .help-card a": [
      "Canllawiau am docynnau'r cyngor →",
      "Canllawiau am barcio preifat →",
      "Ewch i'r Ganolfan Gymorth →"
    ],
    "#guides .eyebrow": ["GWYBODAETH SY'N GWNEUD GWAHANIAETH"],
    "#guides h2": ["Y Ganolfan Gymorth"],
    "#guides > .container > p:not(.eyebrow)": [
      "Bydd ein canllawiau'n egluro rheolau parcio, hysbysiadau, apeliadau a'r camau ymarferol y gall modurwyr eu cymryd."
    ],
    "#guides .guide-list a": [
      "Deall arwyddion parcio a chyfyngiadau",
      "Hysbysiadau Tâl Cosb y Cyngor",
      "Taliadau parcio preifat",
      "Deall y broses apelio",
      "Beth i'w wneud os cewch bapurau llys"
    ],
    ".coming-label": ["YN DOD YN FUAN"],
    ".coming-soon h3": ["Gwiriwr Herio"],
    ".coming-soon p": [
      "Offeryn tywys i helpu modurwyr i drefnu manylion hysbysiad parcio a nodi cwestiynau sy'n werth ymchwilio iddynt."
    ],
    "#north-wales .eyebrow": ["YN DECHRAU'N AGOS AT ADREF"],
    "#north-wales h2": ["Cymorth Parcio yng Ngogledd Cymru"],
    "#north-wales > .container > p:not(.eyebrow):not(.small-note)": [
      "Rydym yn dechrau yng Ngogledd Cymru, gyda gwybodaeth i fodurwyr sy'n ymweld â threfi, pentrefi a chyrchfannau arfordirol ledled y rhanbarth."
    ],
    ".location-card p": [
      "Gwybodaeth parcio leol", "Gwybodaeth parcio arfordirol",
      "Gwybodaeth parcio leol", "Gwybodaeth parcio leol"
    ],
    "#north-wales .small-note": [
      "Bydd gwybodaeth a chyfeiriaduron lleol yn cael eu datblygu a'u gwirio cyn eu cyhoeddi."
    ],
    ".app-banner .eyebrow": ["AP PARKING WARDEN ALERT"],
    ".app-banner h2": ["Cymorth pan fydd ei angen arnoch."],
    ".app-banner .container > p:not(.eyebrow):not(.small-note)": [
      "Mae ein ap yn cael ei brofi ar wahân. Mae'r wefan yn cynnig canllawiau manylach pan fydd angen i chi ddeall sefyllfa neu hysbysiad parcio."
    ],
    ".app-banner .button": ["Ymweld â'r Ap"],
    ".app-banner .small-note": [
      "Mae'r ap ar gael drwy wahoddiad yn unig yn ystod y profion."
    ],
    ".site-footer .container > p:first-of-type": [
      "Gwybod y rheolau. Gwybod eich hawliau. Byddwch yn wyliadwrus."
    ],
    ".disclaimer": [
      "Mae Parking Warden Alert yn darparu gwybodaeth gyffredinol ac arweiniad ymarferol i'ch helpu i ddeall eich opsiynau. Nid yw'n gwmni cyfreithiol ac nid yw'n darparu cyngor cyfreithiol. Nid yw'r wybodaeth ar y wefan hon yn cymryd lle cyngor gan weithiwr cyfreithiol proffesiynol cymwys. Mae pob achos parcio yn wahanol, ac ni ellir gwarantu unrhyw ganlyniad penodol."
    ],
    ".site-footer .small-note": [
      "Parciwch yn gyfreithlon, yn ddiogel ac yn ystyriol bob amser."
    ]
  }
};

function setLanguage(language) {
  const content = translations[language];

  Object.entries(content).forEach(([selector, values]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (values[index] !== undefined) {
        element.textContent = values[index];
      }
    });
  });

  document.documentElement.lang = language;

  englishButton.classList.toggle("active", language === "en");
  welshButton.classList.toggle("active", language === "cy");
}

englishButton.addEventListener("click", () => setLanguage("en"));
welshButton.addEventListener("click", () => setLanguage("cy"));

setLanguage("en");
