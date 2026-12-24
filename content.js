// Uzupełnij adresy profili i dodawaj projekty w tym pliku.
const SITE = {
  bookTakeaways: { repository: "IgorPieper/Book_Takeaways" },
  // Tytuły awaryjne dla dotychczasowych opracowań; metadane z Markdown mają pierwszeństwo.
  bookTitleFallback: {
    "1": [
      "Ikigai: Japoński sekret długiego i szczęśliwego życia",
      "Ikigai: The Japanese secret to a long and happy life"
    ],
    "2": [
      "Włam się do mózgu",
      "Włam się do mózgu"
    ],
    "3": [
      "Elon Musk",
      "Elon Musk"
    ],
    "4": [
      "Niewolnicy dopaminy. Jak odnaleźć równowagę w epoce obfitości",
      "Dopamine Nation"
    ],
    "5": [
      "Potęga teraźniejszości",
      "The Power of Now"
    ],
    "6": [
      "Atomowe nawyki. Drobne zmiany, niezwykłe efekty",
      "Atomic Habits"
    ],
    "7": [
      "Cyfrowy minimalizm. Jak zachować skupienie w hałaśliwym świecie",
      "Digital Minimalism"
    ],
    "8": [
      "Magia sprzątania. Japońska sztuka porządkowania i organizacji",
      "The Life-Changing Magic of Tidying Up: The Japanese Art of Decluttering and Organizing"
    ],
    "9": [
      "Odporny na odrzucenie",
      "Rejection Proof"
    ],
    "10": [
      "Biznes Ci Ucieka",
      "Biznes Ci Ucieka"
    ],
    "11": [
      "Jak zacząć",
      "Jak zacząć"
    ],
    "12": [
      "Moc w gębie",
      "Moc w gębie"
    ],
    "13": [
      "Dlaczego śpimy",
      "Why We Sleep"
    ],
    "14": [
      "Esencjalista. Mniej, ale lepiej",
      "Essentialism"
    ],
    "15": [
      "Reguła 80/20. Zasada, która odmienia świat",
      "The 80/20 Principle"
    ],
    "16": [
      "Metoda Wima Hofa",
      "Metoda Wima Hofa"
    ],
    "17": [
      "Czarny łabędź",
      "The Black Swan"
    ],
    "18": [
      "Jak zdobyć przyjaciół i zjednać sobie ludzi",
      "How to Win Friends and Influence People"
    ],
    "19": [
      "Technika Pomodoro",
      "The Pomodoro Technique"
    ],
    "20": [
      "Dawid i Goliat",
      "David and Goliath"
    ],
    "21": [
      "Jak rozmawiać z nieznajomymi",
      "Talking to Strangers"
    ],
    "22": [
      "Poza schematem. Sekrety ludzi sukcesu",
      "Outliers: The Story of Success"
    ],
    "23": [
      "Śpij mądrzej",
      "Sleep Smarter"
    ],
    "24": [
      "Empatia. Poradnik dla wrażliwych",
      "The Empath's Survival Guide"
    ],
    "25": [
      "Szybkie bogactwo. Jak zarobić milion w swojej własnej firmie w trzy lata lub mniej",
      "SpeedWealth: How to Make a Million in Your Own Business in 3 Years or Less"
    ],
    "26": [
      "Paradoks produktywności. Jak czerpać przyjemność z pracy, aby się chciało chcieć",
      "Feel-Good Productivity"
    ],
    "27": [
      "Jak przestać się martwić i zacząć żyć",
      "How to Stop Worrying and Start Living"
    ],
    "28": [
      "Jak przestać się bać. Dla introwertyków, nieśmiałych i tych, którzy odczuwają lęki społeczne",
      "How to Be Yourself: Quiet Your Inner Critic and Rise Above Social Anxiety"
    ],
    "29": [
      "Praca głęboka",
      "Deep Work"
    ],
    "30": [
      "4-godzinny tydzień pracy",
      "The 4-Hour Workweek"
    ],
    "31": [
      "Nowa Ziemia. Przebudzenie świadomości sensu życia",
      "A New Earth: Awakening to Your Life's Purpose"
    ],
    "32": [
      "Poza własnymi ograniczeniami. Naukowy sposób na osiągnięcie więcej niż myślisz",
      "Beyond Belief: The Science-Backed Way to Stop Limiting Yourself and Achieve Breakthrough Results"
    ],
    "33": [
      "Nawyki milionerów. Droga do bogactwa i sukcesu",
      "Millionaire Success Habits: The Gateway to Wealth & Prosperity"
    ],
    "34": [
      "Impuls. Jak podejmować właściwe decyzje dotyczące zdrowia, dobrobytu i szczęścia",
      "Nudge: Improving Decisions About Health, Wealth, and Happiness"
    ],
    "35": [
      "Twoje pierwsze 100 milionów",
      "Your First 100 Million"
    ]
  },
  // Własne polskie tłumaczenia tytułów, które w źródle zachowują angielską nazwę główną.
  bookTitleOverrides: {
    25: 'Szybkie bogactwo. Jak zarobić milion w swojej własnej firmie w trzy lata lub mniej'
  },
  contactEmail: 'mailbiznesowypike@gmail.com',
  // Dane do dobrowolnych przelewów. Puste pola nie są aktywne.
  donations: {
    transferTitle: 'Dotacja',
    transferTitleEn: 'Donation',
    recipient: 'Igor Pieper',
    bic: 'REVOLT21',
    // Wspólny IBAN do przelewów międzynarodowych w poniższych walutach.
    iban: 'LT263250041678380802',
    // Polski numer rachunku do przelewów krajowych w PLN.
    domesticPln: '82291000062469800209273678',
    accounts: [
      { currency: 'USD', name: 'Dolar amerykański', nameEn: 'US dollar', iban: '' },
      { currency: 'EUR', name: 'Euro', nameEn: 'Euro', iban: '' },
      { currency: 'PLN', name: 'Polski złoty', nameEn: 'Polish zloty', iban: '' },
      { currency: 'GBP', name: 'Funt brytyjski', nameEn: 'British pound', iban: '' }
    ],
    githubSponsors: 'https://github.com/sponsors/IgorPieper'
  },
  socials: [
    { name: 'GitHub', url: 'https://github.com/IgorPieper' },
    { name: 'YouTube', url: "https://www.youtube.com/@igorpieper6835" },
    { name: 'Facebook', url: "https://www.facebook.com/igor.pieper" },
    { name: 'LinkedIn', url: "https://www.linkedin.com/in/igor-pieper-22176b231/" }
  ],
  categories: [
    { id: 'doswiadczenie', name: 'Doświadczenie' },
    { id: 'opracowania', name: 'Opracowania książek' },
    { id: 'gry', name: 'Stworzone Gry' },
    { id: 'programy', name: 'Stworzone Programy' },
    { id: 'ksiazki', name: 'Napisane Książki' },
    { id: 'inne', name: 'Pozostałe' }
  ],
  placeholders: {
  },
  // Doświadczenie zawodowe i organizacyjne (PL / EN).
  experience: {
    "headline": [
      "Mówca publiczny • Programista • Genealog • Pisarz",
      "Public speaker • Software developer • Genealogist • Writer"
    ],
    "intro": [
      [
        "Tworzę oprogramowanie, gry i treści, które łączą moje zainteresowania technologią, genealogią, podróżami i rozwojem osobistym. Specjalizuję się w Pythonie, ale pracuję również z innymi technologiami. Stworzyłem IKE Travel Tracker oraz wyszukiwarkę dawnych nazw miejscowości obejmującą ponad 30 tys. lokalizacji. Wydałem grę The Gra, a współtworzona przeze mnie modyfikacja Minecrafta World of Myths przekroczyła 3 tys. pobrań.",
        "I create software, games and content that bring together my interests in technology, genealogy, travel and personal development. I specialize in Python and also work with other technologies. I created IKE Travel Tracker and Historical Place Names, a search tool covering over 30,000 localities. I released The Gra, and World of Myths, a Minecraft mod I co-developed, has surpassed 3,000 downloads."
      ],
      [
        "Od 2021 roku rozwijam się jako mówca publiczny w Toastmasters. Obecnie pełnię funkcję dyrektora obszaru. Mam doświadczenie w mentoringu i szkoleniu mówców. Byłem również przewodniczącym samorządu studenckiego oraz półfinalistą Mistrzostw Polski w mowach improwizowanych. Łączę kompetencje techniczne z doświadczeniem w komunikacji i przywództwie.",
        "Since 2021, I have been developing my public speaking skills through Toastmasters. I currently serve as an Area Director. I have experience in mentoring and training public speakers. I have also served as Student Council Chair and reached the semifinals of the Polish Impromptu Speech Championship. I combine technical skills with experience in communication and leadership."
      ],
      [
        "Publikuję opracowania przeczytanych książek, skupiając się na wiedzy, którą można wykorzystać w praktyce. Wydałem także dwujęzyczny zbiór eksperymentalnej poezji Poetry to Overanalyze: Pandemic-Era Cascade of Colors. Na tej stronie gromadzę swoje projekty, publikacje oraz doświadczenie.",
        "I publish takeaways from books I read, focusing on knowledge that can be put into practice. I have also published a bilingual collection of experimental poetry, Poetry to Overanalyze: Pandemic-Era Cascade of Colors. This website brings together my projects, publications and experience."
      ]
    ],
    "strengths": [
      [
        "Python",
        "Python"
      ],
      [
        "C++",
        "C++"
      ],
      [
        "Tworzenie oprogramowania",
        "Software development"
      ],
      [
        "Wystąpienia publiczne",
        "Public speaking"
      ],
      [
        "Mentoring",
        "Mentoring"
      ],
      [
        "Przywództwo",
        "Leadership"
      ],
      [
        "Genealogia",
        "Genealogy"
      ],
      [
        "Pisanie",
        "Writing"
      ]
    ],
    "groups": [
      {
        "name": [
          "Działalność indywidualna",
          "Independent activity"
        ],
        "roles": [
          {
            "title": [
              "Niezależny twórca",
              "Independent creator"
            ],
            "start": "2026-11",
            "end": null,
            "details": [
              [
                "Tworzenie i publikowanie własnego oprogramowania, gier i treści.",
                "Creating and publishing my own software, games and content."
              ]
            ]
          }
        ]
      },
      {
        "name": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "roles": [
          {
            "title": [
              "Dyrektor obszaru",
              "Area Director"
            ],
            "start": "2026-07",
            "end": null,
            "location": [
              "Dystrykt 231, Region E4 (Pomorze)",
              "District 231, Region E4 (Pomerania)"
            ]
          },
          {
            "title": [
              "Mówca publiczny",
              "Public Speaker"
            ],
            "start": "2021-12",
            "end": null
          }
        ]
      },
      {
        "name": [
          "Toastmasters Sopot Leaders",
          "Toastmasters Sopot Leaders"
        ],
        "roles": [
          {
            "title": [
              "Mentor sztuki przemawiania",
              "Public Speaking Mentor"
            ],
            "start": "2024-11",
            "end": "2026-12",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Toastmaster",
              "Toastmaster"
            ],
            "start": "2024-06",
            "end": "2026-12",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Wiceprezes ds. edukacji",
              "Vice President Education"
            ],
            "start": "2025-01",
            "end": "2025-06",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ],
            "details": [
              [
                "Zarządzanie kalendarzem klubu, monitorowanie postępów w Pathways, aktualizowanie informacji i przestrzeganie standardów organizacji.",
                "Managed the club calendar, tracked Pathways progress, kept information up to date and ensured compliance with organizational standards."
              ],
              [
                "Organizacja mentoringu, motywowanie członków, wspieranie ich celów i ocena postępów.",
                "Organized mentoring, motivated members, supported their goals and assessed their progress."
              ],
              [
                "Planowanie strategiczne, rozwiązywanie problemów, współpraca z liderami i odpowiedzialność za działania zespołu.",
                "Strategic planning, problem solving, collaboration with leaders and responsibility for team activities."
              ],
              [
                "Konstruktywna ocena przemówień, analiza wyników i wprowadzanie usprawnień.",
                "Provided constructive speech evaluations, reviewed results and introduced improvements."
              ]
            ]
          }
        ]
      },
      {
        "name": [
          "Tricity Toastmasters",
          "Tricity Toastmasters"
        ],
        "roles": [
          {
            "title": [
              "Toastmaster",
              "Toastmaster"
            ],
            "start": "2024-06",
            "end": null,
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Coach klubu",
              "Club Coach"
            ],
            "start": "2025-07",
            "end": "2026-07"
          }
        ]
      },
      {
        "name": [
          "Fundacja Rozwoju Przedsiębiorczości „Twój StartUp”",
          "Fundacja Rozwoju Przedsiębiorczości „Twój StartUp”"
        ],
        "roles": [
          {
            "title": [
              "Działalność w ramach inkubatora przedsiębiorczości",
              "Business activity within a business incubator"
            ],
            "start": "2026-03",
            "end": "2026-12"
          }
        ]
      },
      {
        "name": [
          "Toastmasters Gdańsk",
          "Toastmasters Gdańsk"
        ],
        "roles": [
          {
            "title": [
              "Sekretarz",
              "Secretary"
            ],
            "start": "2025-07",
            "end": "2025-12",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Opiekun programu mentoringowego",
              "Mentoring Program Coordinator"
            ],
            "start": "2025-07",
            "end": "2025-12",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Toastmaster",
              "Toastmaster"
            ],
            "start": "2021-12",
            "end": "2025-12",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Wiceprezes ds. PR",
              "Vice President Public Relations"
            ],
            "start": "2023-01",
            "end": "2023-12",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ],
            "details": [
              [
                "Zarządzanie Facebookiem klubu: tworzenie postów i wydarzeń oraz komunikacja z członkami i sympatykami.",
                "Managed the club's Facebook presence: created posts and events, and communicated with members and supporters."
              ],
              [
                "Zarządzanie YouTube: montaż i edycja filmów, moderowanie komentarzy oraz projektowanie miniaturek.",
                "Managed YouTube: edited videos, moderated comments and designed thumbnails."
              ],
              [
                "Tworzenie newsletterów, zarządzanie bazą mailingową i współpraca z zarządem klubu.",
                "Produced newsletters, maintained the mailing list and collaborated with the club's board."
              ]
            ]
          }
        ]
      },
      {
        "name": [
          "Odyssey Project: mentoring and networking",
          "Odyssey Project: mentoring and networking"
        ],
        "roles": [
          {
            "title": [
              "Uczestnik",
              "Participant"
            ],
            "start": "2024-08",
            "end": "2024-12"
          }
        ]
      },
      {
        "name": [
          "Polsko-Japońska Akademia Technik Komputerowych w Gdańsku",
          "Polish-Japanese Academy of Information Technology in Gdańsk"
        ],
        "roles": [
          {
            "title": [
              "Przewodniczący Samorządu Studenckiego",
              "Student Council Chair"
            ],
            "start": "2022-10",
            "end": "2024-06",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ],
            "details": [
              [
                "Zarządzanie samorządem i reprezentowanie interesów studentów przed władzami uczelni.",
                "Managed the student council and represented students' interests to university authorities."
              ],
              [
                "Koordynowanie wspólnych projektów z samorządem i administracją uczelni w celu poprawy jakości życia studenckiego.",
                "Coordinated joint projects with the council and university administration to improve student life."
              ],
              [
                "Tworzenie inicjatyw wspierających rozwój osobisty i akademicki, integrację studentów oraz poprawę warunków studiowania.",
                "Developed initiatives supporting personal and academic growth, student integration and better study conditions."
              ],
              [
                "Organizacja wydarzeń, warsztatów i spotkań oraz wdrażanie usprawnień w działalności samorządu.",
                "Organized events, workshops and meetings, and introduced improvements to council operations."
              ],
              [
                "Mediacja między studentami a administracją i wsparcie w rozwiązywaniu problemów związanych z życiem studenckim.",
                "Mediated between students and the administration and helped resolve student-life issues."
              ]
            ]
          },
          {
            "title": [
              "Wiceprzewodniczący Samorządu Studenckiego",
              "Student Council Vice Chair"
            ],
            "start": "2022-02",
            "end": "2022-09",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          },
          {
            "title": [
              "Członek samorządu studenckiego",
              "Student Council Member"
            ],
            "start": "2021-10",
            "end": "2024-07",
            "location": [
              "Gdańsk, Polska",
              "Gdańsk, Poland"
            ]
          }
        ]
      },
      {
        "name": [
          "EXON Computer Systems",
          "EXON Computer Systems"
        ],
        "roles": [
          {
            "title": [
              "Stażysta ds. cyberbezpieczeństwa i technologii informatycznych",
              "Cybersecurity and Information Technology Intern"
            ],
            "start": "2023-07",
            "end": "2023-07",
            "location": [
              "Toruń, Polska",
              "Toruń, Poland"
            ]
          }
        ]
      },
      {
        "name": [
          "P.P.U. ROBEX Sp. z o.o.",
          "P.P.U. ROBEX Sp. z o.o."
        ],
        "roles": [
          {
            "title": [
              "Informatyk",
              "IT Specialist"
            ],
            "start": "2019-05",
            "end": "2019-06",
            "location": [
              "Lębork, Polska",
              "Lębork, Poland"
            ]
          }
        ]
      },
      {
        "name": [
          "Starostwo Powiatowe",
          "County Office"
        ],
        "roles": [
          {
            "title": [
              "Informatyk",
              "IT Specialist"
            ],
            "start": "2018-05",
            "end": "2018-06",
            "location": [
              "Lębork, Polska",
              "Lębork, Poland"
            ]
          }
        ]
      }
    ],
    "education": [
      {
        "name": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "subject": [
          "Kursant, coach, mentor, PR, wiceprezes ds. edukacji, sekretarz, zarządzanie wizerunkiem",
          "Course participant, coach, mentor, PR, Vice President Education, Secretary, public relations"
        ],
        "start": "2021-12",
        "end": null
      },
      {
        "name": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "subject": [
          "Kursant, technologie informatyczne",
          "Course participant, Information Technology"
        ],
        "start": "2025-11",
        "end": "2026-02"
      },
      {
        "name": [
          "Polsko-Japońska Akademia Technik Komputerowych w Gdańsku",
          "Polish-Japanese Academy of Information Technology in Gdańsk"
        ],
        "subject": [
          "Informatyka, cyberbezpieczeństwo",
          "Computer Science, Cybersecurity"
        ],
        "start": "2021-09",
        "end": "2024"
      },
      {
        "name": [
          "Zespół Szkół Mechaniczno-Informatycznych w Lęborku",
          "Zespół Szkół Mechaniczno-Informatycznych w Lęborku"
        ],
        "subject": [
          "Technik informatyk, informatyka",
          "IT Technician, Information Technology"
        ],
        "start": "2017",
        "end": "2021"
      }
    ],
    "certifications": [
      {
        "title": [
          "Dyplom potwierdzający kwalifikacje zawodowe: technik informatyk",
          "Vocational qualification diploma: IT Technician"
        ],
        "issuer": [
          "Okręgowa Komisja Egzaminacyjna w Gdańsku",
          "Regional Examination Board in Gdańsk"
        ],
        "date": "2021-05-28",
        "group": "qualification"
      },
      {
        "title": [
          "100 Days of Code: The Complete Python Pro Bootcamp",
          "100 Days of Code: The Complete Python Pro Bootcamp"
        ],
        "issuer": [
          "Udemy",
          "Udemy"
        ],
        "date": "2025-12-03",
        "group": "software"
      },
      {
        "title": [
          "Complete A.I. & Machine Learning, Data Science Bootcamp",
          "Complete A.I. & Machine Learning, Data Science Bootcamp"
        ],
        "issuer": [
          "Udemy",
          "Udemy"
        ],
        "date": "2025-12-04",
        "group": "software"
      },
      {
        "title": [
          "The Complete Spring Boot Development Bootcamp",
          "The Complete Spring Boot Development Bootcamp"
        ],
        "issuer": [
          "Udemy",
          "Udemy"
        ],
        "date": "2023-01-06",
        "group": "software"
      },
      {
        "title": [
          "Complete SQL + Databases Bootcamp: Zero to Mastery",
          "Complete SQL + Databases Bootcamp: Zero to Mastery"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2026-01-04",
        "group": "software"
      },
      {
        "title": [
          "The Vibe Coding Bootcamp: Become an AI-Augmented Developer",
          "The Vibe Coding Bootcamp: Become an AI-Augmented Developer"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2025-12-16",
        "group": "software"
      },
      {
        "title": [
          "AWS Certified Cloud Practitioner: Zero to Mastery (ukończenie kursu)",
          "AWS Certified Cloud Practitioner: Zero to Mastery (course completion)"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2025-12-23",
        "group": "software"
      },
      {
        "title": [
          "Introduction to FastAPI",
          "Introduction to FastAPI"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2026-01-28",
        "group": "software"
      },
      {
        "title": [
          "Build an End-to-End Web App from Scratch in AWS",
          "Build an End-to-End Web App from Scratch in AWS"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2026-01-28",
        "group": "software"
      },
      {
        "title": [
          "Conduct a Choice-Based Conjoint Analysis for Netflix with Python",
          "Conduct a Choice-Based Conjoint Analysis for Netflix with Python"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2026-01-27",
        "group": "software"
      },
      {
        "title": [
          "Master the Coding Interview: System Design + Architecture",
          "Master the Coding Interview: System Design + Architecture"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2026-01-09",
        "group": "software"
      },
      {
        "title": [
          "Future of A.I. & How To Use ChatGPT",
          "Future of A.I. & How To Use ChatGPT"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2025-12-14",
        "group": "software"
      },
      {
        "title": [
          "Stwórz swoją pierwszą grę 2D w Unity",
          "Create Your First 2D Game in Unity"
        ],
        "issuer": [
          "Videopoint / Udemy",
          "Videopoint / Udemy"
        ],
        "date": "2020-10-07",
        "group": "software"
      },
      {
        "title": [
          "CCNAv7: Introduction to Networks (ukończenie kursu)",
          "CCNAv7: Introduction to Networks (course completion)"
        ],
        "issuer": [
          "Cisco Networking Academy",
          "Cisco Networking Academy"
        ],
        "date": "2023-07-03",
        "group": "security"
      },
      {
        "title": [
          "Cyberodporność na start",
          "Cyber Resilience for Beginners"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2025-08-10",
        "group": "security"
      },
      {
        "title": [
          "Bezpieczeństwo Systemów Informatycznych (BSI Gdańsk, 30 h)",
          "Information Systems Security (BSI Gdańsk, 30 h)"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2025-01-17",
        "group": "security"
      },
      {
        "title": [
          "Kryminalistyka cyfrowa",
          "Digital Forensics"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2024-06-12",
        "group": "security"
      },
      {
        "title": [
          "Zaawansowane ataki na aplikacje WWW",
          "Advanced Web Application Attacks"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2024-06-12",
        "group": "security"
      },
      {
        "title": [
          "Zaawansowane ataki na aplikacje WWW (dodatkowa praktyka)",
          "Advanced Web Application Attacks (additional practice)"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2024-06-12",
        "group": "security"
      },
      {
        "title": [
          "Podstawy bezpieczeństwa aplikacji WWW",
          "Web Application Security Fundamentals"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2024-06-12",
        "group": "security"
      },
      {
        "title": [
          "Podstawy bezpieczeństwa aplikacji WWW (dodatkowa praktyka)",
          "Web Application Security Fundamentals (additional practice)"
        ],
        "issuer": [
          "CyberSkiller",
          "CyberSkiller"
        ],
        "date": "2024-06-12",
        "group": "security"
      },
      {
        "title": [
          "Dynamiczne przywództwo: ukończenie ścieżki",
          "Dynamic Leadership: Path Completion"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2025-04-16",
        "group": "leadership"
      },
      {
        "title": [
          "Strategie motywacyjne: poziom 5",
          "Motivational Strategies: Level 5"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2024-10-08",
        "group": "leadership"
      },
      {
        "title": [
          "Persuasive Influence: poziom 2",
          "Persuasive Influence: Level 2"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2026-03-31",
        "group": "leadership"
      },
      {
        "title": [
          "Certyfikat coacha klubu Tricity Toastmasters",
          "Tricity Toastmasters Club Coach Certificate"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2026-06-30",
        "group": "leadership"
      },
      {
        "title": [
          "Prowadzenie szkolenia Club Officer Training, Dywizja E",
          "Club Officer Training Trainer, Division E"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2026-08-23",
        "group": "leadership"
      },
      {
        "title": [
          "Prowadzenie szkolenia Club Officer Training, obszary C4 i D3",
          "Club Officer Training Trainer, Areas C4 and D3"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2025-07-05",
        "group": "leadership"
      },
      {
        "title": [
          "Uczestnictwo w Club Officer Training, obszary C4 i D3",
          "Club Officer Training Participation, Areas C4 and D3"
        ],
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ],
        "date": "2025-07-05",
        "group": "leadership"
      },
      {
        "title": [
          "Głos i dykcja dla lektora",
          "Voice and Diction for Voice-over Artists"
        ],
        "issuer": [
          "Akademia Lektorska Krzysztofa Buratyńskiego",
          "Krzysztof Buratyński's Voice-over Academy"
        ],
        "date": "2024-08-08",
        "group": "leadership"
      },
      {
        "title": [
          "Warsztaty Lego4Scrum",
          "Lego4Scrum Workshop"
        ],
        "issuer": [
          "Silky Coders",
          "Silky Coders"
        ],
        "date": "2023-03-28",
        "group": "leadership"
      },
      {
        "title": [
          "Learning to Learn [Efficient Learning]: Zero to Mastery Blueprint",
          "Learning to Learn [Efficient Learning]: Zero to Mastery Blueprint"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2025-12-21",
        "group": "development"
      },
      {
        "title": [
          "Career Guide to Your Dream Job: Resumes, Interviews & Promotions",
          "Career Guide to Your Dream Job: Resumes, Interviews & Promotions"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2025-12-16",
        "group": "development"
      },
      {
        "title": [
          "Learning to Meditate [Productivity & Focus]",
          "Learning to Meditate [Productivity & Focus]"
        ],
        "issuer": [
          "Zero To Mastery Academy",
          "Zero To Mastery Academy"
        ],
        "date": "2026-01-08",
        "group": "development"
      },
      {
        "title": [
          "Podstawy medytacji. Warsztat techniczny",
          "Meditation Fundamentals: Technical Workshop"
        ],
        "issuer": [
          "Udemy",
          "Udemy"
        ],
        "date": "2021-09-02",
        "group": "development"
      },
      {
        "title": [
          "Warsztat medytacyjny: praca z myślami i emocjami",
          "Meditation Workshop: Working with Thoughts and Emotions"
        ],
        "issuer": [
          "Udemy",
          "Udemy"
        ],
        "date": "2021-09-01",
        "group": "development"
      },
      {
        "title": [
          "Mindfulness: techniki i narzędzia poprawy jakości życia",
          "Mindfulness: Techniques and Tools to Improve Quality of Life"
        ],
        "issuer": [
          "Udemy",
          "Udemy"
        ],
        "date": "2020-08-24",
        "group": "development"
      }
    ],
    "awards": [
      {
        "level": [
          "Półfinalista",
          "Semifinalist"
        ],
        "title": [
          "Mistrzostwa Polski w mowach improwizowanych",
          "Polish Impromptu Speech Championship"
        ],
        "date": "2024-12-07"
      },
      {
        "level": [
          "Ćwierćfinalista",
          "Quarterfinalist"
        ],
        "title": [
          "Mistrzostwa Polski w mowach improwizowanych po angielsku",
          "Polish Impromptu Speech Championship in English"
        ]
      },
      {
        "level": [
          "Ćwierćfinalista, 3. miejsce w etapie obszaru",
          "Quarterfinalist, 3rd place at Area level"
        ],
        "title": [
          "Mistrzostwa Polski w mowach humorystycznych",
          "Polish Humorous Speech Championship"
        ],
        "date": "2025-10-18"
      },
      {
        "level": [
          "Ćwierćfinalista, 3. miejsce w etapie obszaru",
          "Quarterfinalist, 3rd place at Area level"
        ],
        "title": [
          "Mistrzostwa Polski w mowach humorystycznych po angielsku",
          "Polish Humorous Speech Championship in English"
        ],
        "date": "2025-10-18"
      },
      {
        "level": [
          "Weteran 2023",
          "Veteran 2023"
        ],
        "title": [
          "Runmageddon",
          "Runmageddon"
        ],
        "date": "2023"
      },
      {
        "level": [
          "1. miejsce",
          "1st place"
        ],
        "title": [
          "Konkurs mów improwizowanych po angielsku, etap klubowy",
          "English Table Topics Contest, Club level"
        ],
        "date": "2024-09-24",
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ]
      },
      {
        "level": [
          "2. miejsce",
          "2nd place"
        ],
        "title": [
          "Konkurs mów improwizowanych po polsku, obszar E2",
          "Polish Table Topics Contest, Area E2"
        ],
        "date": "2024-10-13",
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ]
      },
      {
        "level": [
          "Wyróżnienie",
          "Recognition"
        ],
        "title": [
          "Przywództwo, współpraca i zaangażowanie obszaru E4",
          "Leadership, teamwork and commitment in Area E4"
        ],
        "date": "2026-08-15",
        "issuer": [
          "Toastmasters International",
          "Toastmasters International"
        ]
      },
      {
        "level": [
          "Dyplom rektora",
          "Rector's diploma"
        ],
        "title": [
          "Wysokie wyniki w nauce i nieprzeciętne zaangażowanie",
          "High academic achievement and exceptional commitment"
        ],
        "issuer": [
          "PJATK",
          "PJATK"
        ]
      },
      {
        "level": [
          "100 projektów",
          "100 projects"
        ],
        "title": [
          "Osiągnięcie w Canva",
          "Canva design milestone"
        ],
        "issuer": [
          "Canva",
          "Canva"
        ]
      }
    ],
    "languages": [
      {
        "name": [
          "Polski",
          "Polish"
        ],
        "level": [
          "Ojczysty",
          "Native"
        ]
      },
      {
        "name": [
          "Angielski",
          "English"
        ],
        "level": [
          "Biegłość zawodowa",
          "Professional working proficiency"
        ]
      }
    ]
  },
  currentWork: [
    {"title":"Nowa książka","titleEn":"New book","description":"Piszę książkę o małych zmianach, które możesz wprowadzić, aby żyło Ci się lepiej. Jej struktura opiera się na codziennych wyzwaniach.","descriptionEn":"I am writing a book about small changes you can make to improve your life, structured around daily challenges."},
    {"title":"IKE Genealogy","description":"Tworzę aplikację do genealogii dostosowaną do polskich realiów.","descriptionEn":"I am developing a genealogy app tailored to Polish genealogy."},
    {"title":"IKE Ultimate Card Game","description":"Tworzę grę karcianą osadzoną w uniwersum IKE.","descriptionEn":"I am developing a card game set in the IKE universe."},
    {"title":"IKE Travel Tracker 1.6","description":"Testuję aktualizację 1.6 i przygotowuję ją do premiery.","descriptionEn":"I am testing update 1.6 and preparing it for release."}
  ],
  // Newsy: dodawaj nowe wpisy na początku. Data w formacie RRRR-MM-DD.
  // W widoku strony pozostaje maksymalnie 10 najnowszych wpisów.
  news: [
    {"date":"2026-12-24","title":"Premiera IKE Travel Tracker 1.6","titleEn":"IKE Travel Tracker 1.6 released","description":"IKE Travel Tracker doczekał się aktualizacji 1.6! Nowa wersja skupia się na usprawnieniu istniejących mechanik, zmianach poprawiających komfort użytkowania (Quality of Life) oraz drobnych zmianach w interfejsie. Celem aktualizacji jest uczynienie codziennego korzystania z aplikacji wygodniejszym i przyjemniejszym.","descriptionEn":"IKE Travel Tracker 1.6 is here! The new version focuses on refining existing mechanics, quality-of-life improvements and minor interface changes. The update aims to make everyday use of the app more convenient and enjoyable."},
    {"date":"2026-12-22","title":"Dawne Nazwy Miejscowości 3.0","titleEn":"Historical Place Names 3.0","description":"Aplikacja Dawne Nazwy Miejscowości otrzymała aktualizację 3.0! Liczba obsługiwanych miejsc wzrosła z około 30 tysięcy do ponad 47 tysięcy. Dodaliśmy obsługę historycznych lokalizacji, ułatwiającą identyfikację miejsc, oraz flagi pomagające rozpoznać pochodzenie poszczególnych nazw.\n\nGłównym celem aktualizacji jest przygotowanie aplikacji do integracji z moją nadchodzącą aplikacją genealogiczną IKE Genealogy. W najbliższym czasie mogą pojawić się jeszcze mniejsze aktualizacje, jeśli zajdzie taka potrzeba. Po integracji Dawne Nazwy Miejscowości pozostaną dostępne jako samodzielna aplikacja, z której nadal będzie można korzystać.","descriptionEn":"Historical Place Names has received its 3.0 update! The number of supported places has increased from around 30,000 to over 47,000. We have added support for historical locations to make places easier to identify, as well as flags that help identify the origin of individual names.\n\nThe main goal of this update is to prepare the app for integration with my upcoming genealogy application, IKE Genealogy. Smaller updates may follow in the near future if needed. After integration, Historical Place Names will remain available as a standalone application that users can continue to use.","url":"https://igorpieper.github.io/Dawne_Nazwy_Miejscowosci/"},
    {"date":"2026-12-19","title":"IKE Ultimate Alchemy | Podsumowanie projektu","titleEn":"IKE Ultimate Alchemy | Project retrospective","description":"Kończę rozwój IKE Ultimate Alchemy na wersji 3.1. Opowiadam o początkach projektu, powrocie do niego, problemach z Godotem i grafikami AI oraz niezrealizowanych planach.","descriptionEn":"I am concluding development of IKE Ultimate Alchemy with version 3.1. I look back at the project's origins, my return to it, challenges with Godot and AI-generated graphics, and plans that never materialized.","details":[{"title":"Jak to się zaczęło?","titleEn":"How it all started","description":"Projekt rozpoczął się podczas przerwy międzysemestralnej na studiach, kiedy chciałem przetestować różne technologie. Plan zakładał stworzenie tej samej gry na cztery różne sposoby: w Scratchu, za pomocą czystego programowania, w Godocie i w Unity.\n\nPadło na grę typu Alchemia, ponieważ uznałem ten gatunek za stosunkowo prosty do stworzenia. Przy okazji jako dziecko uwielbiałem takie gry i zawsze chciałem stworzyć własną edycję, ponieważ w każdej z dostępnych dostrzegałem jakieś problemy.\n\nWersję na Scratcha zrobiłem bardzo szybko, ale była ona mocno wybrakowana. Schowałem ją do folderu i rozpocząłem pracę nad wersją w Pythonie.\n\nGłównym problemem okazała się obsługa biblioteki odpowiedzialnej za tworzenie okna gry. Do dziś nie jestem fanem tego typu rozwiązań. Po ukończeniu podstaw zabrałem się za Godota, jednak przeskok poziomu trudności na tyle mnie przyhamował, że wróciłem do edycji Pythonowej.\n\nPrzerwa międzysemestralna dobiegła końca, a wraz z nią moja przygoda z tym wyzwaniem.","descriptionEn":"The project began during a break between university semesters, when I wanted to experiment with different technologies. My plan was to make the same game in four different ways: Scratch, pure programming, Godot and Unity.\n\nI chose an alchemy-style game because I considered the genre relatively simple to develop. I also loved these games as a child and had always wanted to create my own version, since I saw problems in every existing edition.\n\nI made the Scratch version very quickly, but it was missing a lot. I put it away in a folder and started working on a Python version.\n\nThe main challenge was dealing with the library responsible for creating the game window. I am still not a fan of such solutions. After finishing the basics, I moved on to Godot, but the jump in difficulty slowed me down enough that I returned to the Python edition.\n\nThe semester break ended, and so did my adventure with this challenge."},{"title":"Powrót do starych projektów","titleEn":"Returning to old projects","description":"Przenosimy się do czasów współczesnych, ery AI i vibe codingu.\n\nWszystko zaczęło się od tego, że nie podoba mi się kierunek, w którym zmierza świat aplikacji. Reklamy są wszechobecne, a wiele dobrych aplikacji z czasem schodzi na psy, byle tylko wyciągnąć od użytkownika więcej pieniędzy.\n\nDlatego zacząłem tworzyć własne wersje różnych aplikacji, które spełniałyby moje standardy. To historia na osobny post, ale przy okazji wpadłem na pomysł odnowienia kilku starych projektów i nauczenia się czegoś nowego.\n\nNa pierwszy ogień poszła The Gra 2.0, czyli remake mojej wcześniejszej gry. Celem było poznanie platformy itch.io.\n\nAlchemia była następna. Wydawała mi się oczywistym kandydatem do nauki portowania gier i publikowania ich na urządzeniach mobilnych.","descriptionEn":"Fast forward to the present, the era of AI and vibe coding.\n\nIt all started because I disliked the direction the world of apps was taking. Ads are everywhere, and many good apps deteriorate over time just to squeeze more money out of users.\n\nSo I began making my own versions of various apps that would meet my standards. That is a story for another post, but along the way I decided to revive some old projects and learn something new.\n\nFirst came The Gra 2.0, a remake of my earlier game. My goal was to learn how itch.io works.\n\nAlchemy was next. It seemed like an obvious candidate for learning how to port games and release them on mobile devices."},{"title":"Problemy trzeciej generacji","titleEn":"Third-generation challenges","description":"Rozpocząłem pracę nad wersją 3.0, której rozwój miał zostać podzielony na kilka aktualizacji i zakończyć się wydaniem pełnoprawnej gry mobilnej. Przy okazji opublikowałem wcześniejsze edycje: Scratch jako 1.0 i Python jako 2.0.\n\nNiestety, podczas tworzenia trzeciej generacji napotkałem dwa główne problemy.\n\nPierwszym był Godot. W mojej ocenie jest to zdecydowanie zbyt rozbudowany silnik na tak małą grę, a ja sam nie opanowałem go wystarczająco dobrze. Wprowadzanie nawet prostych zmian zajmowało dużo czasu, a gra momentami działała topornie.\n\nDrugim była grafika generowana przez AI. Uznałem, że stare grafiki wyglądały słabo, a ponieważ nie chciało mi się ręcznie rysować nowych, postanowiłem odświeżyć je przy pomocy AI.\n\nEfekt? AI nie potrafiło konsekwentnie zachowywać mojego stylu, a ja spędzałem godziny na generowaniu grafik, z których ostatecznie i tak nie byłem zadowolony. Zamiast oszczędzać czas, zwyczajnie go traciłem.","descriptionEn":"I started working on version 3.0, which was supposed to be developed across several updates and eventually become a full-fledged mobile game. Along the way, I released the earlier editions: Scratch as 1.0 and Python as 2.0.\n\nUnfortunately, I encountered two major problems while developing the third generation.\n\nThe first was Godot. In my view, it is far too elaborate an engine for such a small game, and I had not mastered it well enough. Even simple changes took a long time, and the game sometimes felt sluggish.\n\nThe second was AI-generated artwork. I thought the old graphics looked poor, and since I did not feel like drawing new ones by hand, I decided to refresh them using AI.\n\nThe result? AI could not consistently preserve my style, and I spent hours generating artwork I was ultimately unhappy with. Instead of saving time, I was simply wasting it."},{"title":"Niezrealizowane plany","titleEn":"Unrealized plans","description":"Pierwotnie planowałem znacznie więcej aktualizacji tematycznych: naturę, zwierzęta, narzędzia, ludzi, fantasy oraz DLC związane z uniwersum IKE.\n\nFinałem gry miała być seria wyzwań polegających na dopasowywaniu przedmiotów do poszczególnych krajów w celu ich odblokowania.\n\nJednak patrząc na problemy, z którymi mierzył się projekt, nie widzę sensu dalszego rozwijania go w obecnej formie. Godot nie sprawdził się w moim przypadku, a grafiki AI nie spełniły moich oczekiwań.","descriptionEn":"I originally planned many more themed updates: nature, animals, tools, people, fantasy and DLC related to the IKE universe.\n\nThe game's finale was supposed to be a series of challenges in which players would match items to countries to unlock them.\n\nHowever, given the problems the project faced, I see no point in continuing its development in its current form. Godot did not work out for me, and AI-generated artwork failed to meet my expectations."},{"title":"Koniec trzeciej generacji","titleEn":"The end of the third generation","description":"Oficjalnie kończę rozwój IKE Ultimate Alchemy na wersji 3.1 (Space Update).\n\nPodstawowe założenia projektu zostały zrealizowane. Stworzyłem własną grę typu Alchemia, przetestowałem trzy różne technologie i zdobyłem doświadczenie, które wykorzystam przy kolejnych projektach.\n\nByć może kiedyś wrócę do tej gry z kolejną iteracją, oznaczoną numerem 4.0. Wszystko zależy od tego, czy będę miał na nią pomysł, chęci i przede wszystkim powód.\n\nDo tego czasu skupiam się na dalszych projektach.\n\nWszystkie wydane wersje gry pozostają dostępne do pobrania na GitHubie.","descriptionEn":"I am officially concluding development of IKE Ultimate Alchemy with version 3.1 (Space Update).\n\nThe project's fundamental goals have been achieved. I created my own alchemy-style game, experimented with three different technologies and gained experience that I will apply to future projects.\n\nPerhaps one day I will return to the game with another iteration, version 4.0. It all depends on whether I have an idea, the motivation and, above all, a reason to do so.\n\nUntil then, I am focusing on my other projects.\n\nAll released versions of the game remain available to download on GitHub."}]},
    {"date":"2026-12-19","title":"Status prac","titleEn":"Development status","description":"IKE Travel Tracker 1.6 jest gotowy i przechodzi testy. IKE Genealogy oraz IKE Ultimate Card Game są w dalszym rozwoju, moja druga książka jest gotowa w około 50%, a rozwój IKE Ultimate Alchemy kończę na wersji 3.1.","descriptionEn":"IKE Travel Tracker 1.6 is ready and undergoing testing. IKE Genealogy and IKE Ultimate Card Game remain in development, my second book is around 50% complete, and I am concluding development of IKE Ultimate Alchemy with version 3.1.","details":[{"title":"IKE Travel Tracker 1.6","titleEn":"IKE Travel Tracker 1.6","description":"Aktualizacja jest już gotowa. Wprowadza usprawnienia interfejsu, zmiany poprawiające komfort użytkowania (Quality of Life) oraz poprawki błędów. Wciąż ją testuję i jeśli znajdę kolejne możliwości usprawnień, wprowadzę je przed premierą. Planuję wydanie w ciągu najbliższego tygodnia na wszystkich trzech platformach: Microsoft Store, GitHub i itch.io.","descriptionEn":"The update is ready, bringing UI improvements, quality-of-life changes and bug fixes. I am still testing it and will make further improvements before release if I find any. I plan to release it within the next week on all three platforms: Microsoft Store, GitHub and itch.io."},{"title":"IKE Genealogy","titleEn":"IKE Genealogy","description":"Większość mechanik jest już zaimplementowana, drzewo genealogiczne jest w pełni sprawne i jestem zadowolony z rezultatów. Pracuję teraz nad kilkoma funkcjami, które mają wyróżnić naszą aplikację na tle konkurencji. Możliwe, że przy okazji powstanie kilka osobnych aplikacji służących do testowania mechanik, które później trafią do głównej aplikacji. Rozważam również aktualizację 2.1 aplikacji Dawne Nazwy Miejscowości, aby rozbudować jej system z myślą o dalszej integracji z drzewem genealogicznym.","descriptionEn":"Most of the mechanics have been implemented, the family tree is fully functional, and I am pleased with the results. I am now working on several features intended to set our app apart from the competition. A few standalone apps may also emerge to test mechanics that will later be integrated into the main app. I am also considering a 2.1 update to Historical Place Names to expand its system for further integration with the family tree."},{"title":"IKE Ultimate Card Game","titleEn":"IKE Ultimate Card Game","description":"Ostatnio przebudowałem interfejs gry. Dodaję nowe zdolności kart i implementuję kolejne karty. Obecnie w grze są 52 karty, czyli około połowy liczby planowanej na premierę.","descriptionEn":"I recently redesigned the game's interface. I am adding new card abilities and implementing more cards. The game currently contains 52 cards, approximately half the number planned for release."},{"title":"Moja druga książka","titleEn":"My second book","description":"Moja druga książka jest gotowa w około 50%. Jeśli prace będą przebiegały zgodnie z planem, premiera może nastąpić za tydzień lub dwa.","descriptionEn":"My second book is around 50% complete. If all goes well, it could be released in a week or two."},{"title":"IKE Ultimate Alchemy","titleEn":"IKE Ultimate Alchemy","description":"Niedawno wydałem aktualizację 3.1 i na ten moment uznaję projekt za ukończony. Zrealizowałem podstawowe założenia gry, dlatego dalszy rozwój obecnej wersji uważam za zbędny. W przyszłości projekt może powrócić w kolejnej iteracji jako wersja 4.0, ale niczego nie obiecuję. Zobaczymy, jak potoczą się jego losy. Projekt ma pewne problemy techniczne, których rozwiązanie wymagałoby zmiany procesu pracy i całkowitej przebudowy gry. Z tego względu nie planuję aktualizacji 3.2.","descriptionEn":"I recently released update 3.1 and consider the project complete for now. I have fulfilled the game's original objectives, so I see no need to continue developing the current version. The project may return in the future as a new iteration, version 4.0, but I make no promises. We will see what the future brings. The project has some underlying technical issues that would require changing my workflow and completely rebuilding the game. For this reason, I am not planning a 3.2 update."}]},
    {"date":"2026-12-17","title":"Premiera IKE Ultimate Alchemy 3.1: Space Update","titleEn":"IKE Ultimate Alchemy 3.1: Space Update released","description":"IKE Ultimate Alchemy 3.1 jest już dostępna do pobrania na Windows! Aktualizacja wprowadza nowe elementy i receptury związane z kosmosem, jaskiniami i metalami, trzy wyzwania zmieniające rozgrywkę, nowe osiągnięcia oraz usprawnienia interfejsu i wydajności.","descriptionEn":"IKE Ultimate Alchemy 3.1 is now available to download for Windows! The update introduces new elements and recipes related to space, caves and metals, three gameplay-changing challenges, new achievements, and interface and performance improvements.","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v3.1"},
    {"date":"2026-12-15","title":"Rozpocząłem prace nad IKE Travel Tracker 1.6","titleEn":"Development of IKE Travel Tracker 1.6 begins","description":"Rozpocząłem prace nad aktualizacją IKE Travel Tracker 1.6. Jej celem jest uprzyjemnienie codziennego korzystania z aplikacji poprzez szereg drobnych zmian i usprawnień, które poprawią komfort użytkowania.","descriptionEn":"I have started working on IKE Travel Tracker 1.6. The update aims to make the app more enjoyable to use through a series of small changes and quality-of-life improvements."},
    {"date":"2026-12-13","title":"Status prac","titleEn":"Development status","description":"Aktualizacja 3.1 (Space Update) gry IKE Ultimate Alchemy jest na ukończeniu. Trwają prace nad IKE Ultimate Card Game, a moim głównym priorytetem są premiery e-booków. Przedstawiam również plany dotyczące opracowań książek i nowego projektu IKE Genealogy.","descriptionEn":"The 3.1 update (Space Update) for IKE Ultimate Alchemy is nearing completion. Development of IKE Ultimate Card Game continues, and e-book releases are my main priority. I also outline my plans for book takeaways and the new IKE Genealogy project.","details":[{"title":"IKE Ultimate Alchemy 3.1","titleEn":"IKE Ultimate Alchemy 3.1","description":"Aktualizacja Space Update jest już na ukończeniu. Wprowadzi wiele kosmicznych elementów, wyzwania zmieniające rozgrywkę oraz liczne drobniejsze zmiany. Po jej wydaniu zrobię sobie przerwę od rozwoju tej gry przed kolejną aktualizacją.","descriptionEn":"The Space Update is nearing completion. It introduces many space-themed elements, gameplay-changing challenges and numerous smaller improvements. After its release, I plan to take a break from developing this game before the next update."},{"title":"IKE Ultimate Card Game","titleEn":"IKE Ultimate Card Game","description":"Prace idą pełną parą. Większość mechanik jest już gotowa na premierę. Teraz dopracowuję interfejs, dodaję karty i naprawiam błędy. W przeciwieństwie do IKE Ultimate Alchemy, której docelowy kształt mam już wyraźnie zarysowany, tę grę traktuję jako projekt długoterminowy. Będę ją stopniowo rozwijał i aktualizował, kiedy tylko znajdę na to czas i chęci.","descriptionEn":"Development is in full swing. Most of the mechanics planned for release are already in place. I am now refining the interface, adding cards and fixing bugs. Unlike IKE Ultimate Alchemy, for which I have a clear vision of the finished game, I see this game as a long-term project. I will gradually develop and update it whenever I have the time and motivation."},{"title":"Opracowania książek","titleEn":"Book takeaways","description":"Opracowania książek czeka restrukturyzacja. Nie jestem zadowolony z ich obecnej formy i chcę zmienić sposób, w jaki się prezentują. Nie jest to jednak priorytet, więc wrócę do tego, gdy nadarzy się odpowiednia okazja.","descriptionEn":"My book takeaways are due for restructuring. I am not satisfied with their current format and want to change how they are presented. However, this is not a priority, so I will return to it when the right opportunity arises."},{"title":"Premiery e-booków","titleEn":"E-book releases","description":"Mam w planach około dziesięciu publikacji. Część e-booków jest już napisana, a inne są częściowo gotowe. Muszę w końcu do nich usiąść, uporządkować materiały i doprowadzić je do publikacji. To mój główny priorytet na nadchodzący tydzień.","descriptionEn":"I have around ten publications planned. Some e-books are already written, while others are partially complete. I need to sit down, bring the material together and get them ready for publication. This is my main priority for the coming week."},{"title":"IKE Genealogy","titleEn":"IKE Genealogy","description":"Pracuję nad własną stroną do genealogii. To niewielki projekt i mam nadzieję, że taki pozostanie. Rozbudowuję podstawową aplikację genealogiczną o funkcje dostosowane do polskich realiów oraz narzędzia rodem z filmu detektywistycznego, które mają pomóc mi rozwiązać kilka moich genealogicznych problemów.","descriptionEn":"I am working on my own genealogy website. It is a small project, and I hope it stays that way. I am extending a basic genealogy app with features tailored to Polish genealogy and detective-style tools designed to help me solve several of my own genealogical problems."}]},
    {"date":"2026-12-11","title":"Pierwsze testy IKE Ultimate Card Game","titleEn":"First IKE Ultimate Card Game tests","description":"Ruszają pierwsze testy IKE Ultimate Card Game! Gra jest już grywalna i zawiera pierwszą serię kart. Obecnie pracuję nad balansem rozgrywki, wprowadzam nowe mechaniki i rozszerzam pulę dostępnych kart.","descriptionEn":"The first tests of IKE Ultimate Card Game are underway! The game is now playable and includes its first set of cards. I am currently balancing gameplay, introducing new mechanics and expanding the card pool."},
    {"date":"2026-12-09","title":"Rozpocząłem prace nad IKE Ultimate Card Game","titleEn":"Development of IKE Ultimate Card Game begins","description":"Rozpocząłem prace nad komputerową grą karcianą IKE Ultimate Card Game. Od dziecka rysuję i projektuję własne gry karciane. Będzie to już około dziesiąta edycja moich pomysłów. Przyszedł czas, aby wreszcie zamienić je w grywalną grę komputerową.","descriptionEn":"I have started developing IKE Ultimate Card Game, a digital card game. I have been drawing and designing my own card games since childhood. This will be roughly the tenth iteration of those ideas. It is finally time to turn them into a playable computer game."},
    {"date":"2026-12-09","title":"Premiera IKE Ultimate Alchemia 3.0","titleEn":"IKE Ultimate Alchemy 3.0 released","description":"Wydałem IKE Ultimate Alchemia 3.0, nową generację gry stworzoną na silniku Godot. Zawiera wszystkie elementy z oryginału oraz przywróconą zawartość wyciętą z wersji 2.0. To pierwsze wydanie na Windows, które w najbliższym czasie będzie otrzymywać kolejne aktualizacje.","descriptionEn":"I released IKE Ultimate Alchemy 3.0, a new generation of the game built in Godot. It includes all elements from the original game and restores content cut from version 2.0. This first Windows release will receive further updates in the near future.","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v3.0"},
    {"date":"2026-12-09","title":"Remastery Alchemy 1.0 i 2.0","titleEn":"Alchemy 1.0 and 2.0 remasters","description":"Udostępniłem na GitHubie odświeżone wersje Alchemy 1.0 (Scratch) i 2.0 (Python). Obie zawierają poprawki błędów i można je pobrać osobno. Tymczasem prace nad wersją 3.0 na silniku Godot idą pełną parą.","descriptionEn":"I released remastered versions of Alchemy 1.0 (Scratch) and 2.0 (Python) on GitHub. Both include bug fixes and are available as separate downloads. Meanwhile, development of version 3.0 in Godot is in full swing.","links":[{"label":"Alchemy 1.0 (Scratch)","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v1.0"},{"label":"Alchemy 2.0 (Python)","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v2.0"}]},
    {"date":"2026-12-08","title":"IKE Travel Tracker w Microsoft Store","titleEn":"IKE Travel Tracker on the Microsoft Store","description":"Moja aplikacja IKE Travel Tracker jest już oficjalnie dostępna w Microsoft Store. Można ją również pobrać z GitHuba oraz itch.io.","descriptionEn":"My IKE Travel Tracker app is now officially available on the Microsoft Store. It is also available to download from GitHub and itch.io.","links":[{"label":"Microsoft Store","url":"https://apps.microsoft.com/detail/9nwm76nnmgp3"},{"label":"GitHub (v1.5)","url":"https://github.com/IgorPieper/IKE-Travel-Tracker/releases/tag/v1.5"},{"label":"itch.io","url":"https://igor-pieper.itch.io/ike-travel-tracker"}]},
    {"date":"2026-12-07","title":"IKE Travel Tracker 1.5","titleEn":"IKE Travel Tracker 1.5","description":"Wydałem wersję 1.5, skupioną na dostępności i obsłudze mapy. Dodałem tryb wysokiego kontrastu, cztery palety dla osób z zaburzeniami widzenia barw, ulepszoną obsługę dotyku i klawiatury, konfigurowalne profile granic, poziome przewijanie mapy z zawijaniem świata oraz zwijane ustawienia paneli. Poprawiłem również uruchamianie mapy, tryb ciemny i oznaczanie miejsc.","descriptionEn":"I released version 1.5, focused on accessibility and map interaction. It introduces high-contrast mode, four colour-vision palettes, improved touch and keyboard controls, configurable border profiles, horizontal map wrapping, and collapsible panel settings. It also improves map startup, dark theme and map markings.","url":"https://igor-pieper.itch.io/ike-travel-tracker"},
    {"date":"2026-12-07","title":"Dwa nowe opracowania książek","titleEn":"Two new book takeaways","description":"Dodałem opracowania książek „Nawyki milionerów” Deana Graziosiego oraz „Impuls” Richarda H. Thalera i Cassa R. Sunsteina. Poruszają temat nawyków prowadzących do sukcesu, architektury wyboru i podejmowania decyzji. Kolekcja liczy już 34 opracowania.","descriptionEn":"I added takeaways from Millionaire Success Habits by Dean Graziosi and Nudge by Richard H. Thaler and Cass R. Sunstein. They cover habits for success, choice architecture and decision-making. The collection now contains 34 book takeaways.","links":[{"label":"033. Nawyki prowadzące do sukcesu","labelEn":"033. Habits for Success","url":"https://github.com/IgorPieper/Book_Takeaways/blob/main/PL/033_Millionaire_Success_Habits_By_Dean_Graziosi.md","urlEn":"https://github.com/IgorPieper/Book_Takeaways/blob/main/EN/033_Millionaire_Success_Habits_By_Dean_Graziosi.md"},{"label":"034. Architektura wyboru i podejmowanie decyzji","labelEn":"034. Choice Architecture and Decision-Making","url":"https://github.com/IgorPieper/Book_Takeaways/blob/main/PL/034_Nudge_By_Richard_H_Thaler_and_Cass_R_Sunstein.md","urlEn":"https://github.com/IgorPieper/Book_Takeaways/blob/main/EN/034_Nudge_By_Richard_H_Thaler_and_Cass_R_Sunstein.md"}]},
    {"date":"2026-12-07","title":"Dwa nowe opracowania książek","titleEn":"Two new book takeaways","description":"Dodałem opracowania dwóch kolejnych książek: „A New Earth” Eckharta Tolle'a oraz „Beyond Belief” Nira Eyala i Julie Li. Dotyczą samoświadomości, kontroli emocji i przełamywania ograniczających przekonań. Kolekcja liczy już 32 opracowania.","descriptionEn":"I added takeaways from two more books: A New Earth by Eckhart Tolle and Beyond Belief by Nir Eyal and Julie Li. They cover self-awareness, emotional control, and overcoming limiting beliefs. The collection now contains 32 book takeaways.","links":[{"label":"031. Samoświadomość i kontrola emocji","labelEn":"031. Self-Awareness and Emotional Control","url":"https://github.com/IgorPieper/Book_Takeaways/blob/main/PL/031_A_New_Earth_By_Eckhart_Tolle.md","urlEn":"https://github.com/IgorPieper/Book_Takeaways/blob/main/EN/031_A_New_Earth_By_Eckhart_Tolle.md"},{"label":"032. Przełamywanie ograniczających przekonań","labelEn":"032. Overcoming Limiting Beliefs","url":"https://github.com/IgorPieper/Book_Takeaways/blob/main/PL/032_Beyond_Belief_By_Nir_Eyal.md","urlEn":"https://github.com/IgorPieper/Book_Takeaways/blob/main/EN/032_Beyond_Belief_By_Nir_Eyal.md"}]},
    {"date":"2026-12-06","title":"IKE Travel Tracker 1.4.2","titleEn":"IKE Travel Tracker 1.4.2","description":"Wydałem wersję 1.4.2 IKE Travel Tracker, udostępniłem aplikację na itch.io oraz opublikowałem nagranie prezentujące jej działanie.","descriptionEn":"I released version 1.4.2 of IKE Travel Tracker, made the application available on itch.io, and published a video demonstrating how it works.","links":[{"label":"Pobierz na itch.io","labelEn":"Download on itch.io","url":"https://igor-pieper.itch.io/ike-travel-tracker"},{"label":"Zobacz prezentację","labelEn":"Watch the demonstration","url":"https://youtu.be/lDN0jwNvvI8"}]},
    {"date":"2026-12-06","title":"Premiera The Gra 2.0","titleEn":"The Gra 2.0 released","description":"Wydałem na itch.io remake mojej tekstowej gry przygodowej z 2021/2022. Wersja 2.0 oferuje dziewięć zakończeń, obsługę myszy i klawiatury, polską i angielską wersję językową oraz prostsze uruchamianie na Windows.","descriptionEn":"I released a remake of my 2021/2022 text-style adventure game on itch.io. Version 2.0 features nine endings, mouse and keyboard controls, Polish and English language support, and a simpler setup on Windows.","url":"https://igor-pieper.itch.io/the-gra"},
    {"date":"2026-12-06","title":"Dawne Nazwy Miejscowości 2.0","titleEn":"Historical Place Names 2.0","description":"Opublikowałem wersję 2.0, kończąc rozwój projektu. Baza zawiera 30 701 miejscowości i 78 395 nazw alternatywnych. Wydanie rozszerza i porządkuje dane, dodaje angielski interfejs, okno źródeł oraz obsługę lokalnego otwarcia wyszukiwarki.","descriptionEn":"I released version 2.0, completing the project's development. The database contains 30,701 localities and 78,395 alternative names. This release expands and cleans up the data, adds an English interface and a sources dialog, and supports opening the search tool locally.","url":"https://igorpieper.github.io/Dawne_Nazwy_Miejscowosci/"},
    {"date":"2026-12-05","title":"IKE Travel Tracker 1.4","titleEn":"IKE Travel Tracker 1.4","description":"Nowa wersja wprowadza 6 wyzwań, katalog 399 zamków i twierdz, 1177 krasnali, 66 ikon architektury, tryb ciemny, personalizację map, skróty klawiszowe i podgląd dziennika PDF.","descriptionEn":"The new release introduces 6 challenges, 399 castles and fortresses, 1,177 dwarfs, 66 architectural icons, dark mode, map customization, keyboard shortcuts and journal PDF preview.","url":"https://github.com/IgorPieper/IKE-Travel-Tracker/releases/tag/v1.4"},
    {"date":"2026-12-05","title":"Uruchomiłem stronę osobistą","titleEn":"I launched my personal website","description":"Opublikowałem portfolio z aktualnymi projektami i opracowaniami książek.","descriptionEn":"I published my portfolio with current projects and book takeaways.","url":"https://igorpieper.github.io/"}
  ],
  // Dozwolone wyłącznie trzy statusy projektów (statusKind):
  // published = Projekt opublikowany (zielony), pending = W trakcie rozwoju (żółty),
  // unavailable = Projekt niedostępny (czerwony).
  // Opublikowane projekty mogą nadal być rozwijane.
  projectStatuses: {
    published: { pl: 'Projekt opublikowany', en: 'Project published', rank: 0 },
    pending: { pl: 'W trakcie rozwoju', en: 'Work in progress', rank: 1 },
    unavailable: { pl: 'Projekt niedostępny', en: 'Project unavailable', rank: 2 }
  },
  projects: [
    {"category":"inne","title":"Drzewo Genealogiczne","titleEn":"Family Tree","description":"Razem z członkiem rodziny pracujemy nad własnym drzewem genealogicznym. Nie mogę go niestety opublikować, ale jeżeli jesteśmy spokrewnieni, znajdziesz moją pracę w FamilySearch. Obecnie nasze drzewo liczy ponad 4500 osób!","descriptionEn":"Together with a family member, I am working on our family tree. Unfortunately, I cannot publish it, but if we are related, you can find my work on FamilySearch. Our family tree currently contains more than 4,500 people!","statusKind":"pending"},
    {"category":"inne","title":"Mistrz Mowy Ciała: Zadania Praktyczne dla Mówcy Scenicznego","titleEn":"Body Language Mastery: Practical Exercises for Public Speakers","description":"Mój kurs na Udemy poświęcony praktycznym ćwiczeniom z mowy ciała dla mówców scenicznych. Do kursu dołączyło ponad 180 uczestników. Dostępny wyłącznie w języku polskim.","descriptionEn":"My Udemy course focused on practical body language exercises for public speakers. More than 180 students have enrolled. Available exclusively in Polish.","type":"Kurs Udemy (PL)","typeEn":"Udemy course (Polish only)","url":"https://www.udemy.com/course/mistrz-mowy-ciaa-zadania-praktyczne-dla-mowcy-scenicznego/?referralCode=1AEA36C76C694215E9AE","statusKind":"published"},
    {"category":"ksiazki","title":"Poetry to Overanalyze: Pandemic-Era Cascade of Colors","description":"Mój eksperymentalny zbiór poezji, który określam jako Punk Poetry. Zawarłem w nim 16 utworów napisanych w latach okołopandemicznych oraz 4 dodatkowe, w tym 3 napisane w 2026 roku specjalnie na potrzeby tej publikacji. Cały zbiór dostępny jest po polsku i angielsku. Interpretację utworów pozostawiam czytelnikom.","descriptionEn":"My experimental poetry collection, which I call Punk Poetry. It contains 16 pieces I wrote in the years surrounding the pandemic and 4 additional works, including 3 I wrote in 2026 especially for this publication. The complete collection is available in English and Polish. I leave the interpretation of each piece to the reader.","type":"E-book Kindle (PL / EN)","typeEn":"Kindle e-book (EN / PL)","image":"assets/poetry-to-overanalyze-cover.svg?v=bde99eecf260b","imageKind":"cover","url":"https://www.amazon.com/dp/B0HTKFXFYT","statusKind":"published"},
    {"category":"gry","title":"IKE Ultimate Card Game","description":"Przez lata tworzyłem papierowe gry karciane. Dziś, po ponad dziesięciu różnych edycjach, postanowiłem przenieść do wersji cyfrowej wszystko, czego się nauczyłem, aby stworzyć najlepszą jak dotąd edycję mojej gry karcianej.","descriptionEn":"For years, I created paper card games. Now, after more than ten different editions, I have decided to bring everything I have learned into a digital version to create the best edition of my card game yet.","statusKind":"pending","statusLabel":"Gra rozwijana","statusLabelEn":"Game in development"},
    {"category":"gry","title":"IKE Ultimate Alchemy Game","description":"Gra polegająca na łączeniu dwóch elementów w celu odkrywania nowych. Gracz zaczyna od czterech podstawowych żywiołów i stara się stworzyć jak najwięcej elementów. Wersja 3.0 powstała na silniku Godot i zawiera wszystkie elementy z oryginału oraz przywróconą zawartość wyciętą z wersji 2.0. Projekt realizuje pomysł z dzieciństwa, wzbogacony o autorskie rozwiązania.","descriptionEn":"A game based on combining two elements to discover new ones. Starting with four basic elements, the player aims to discover as many elements as possible. Version 3.0 is built in Godot and includes all elements from the original game, along with restored content cut from version 2.0. The project brings a childhood idea to life with original additions.","statusKind":"published","projectLinks":[{"label":"3.1 (Godot)","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v3.1"},{"label":"3.0 (Godot)","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v3.0"},{"label":"2.0 (Python)","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v2.0"},{"label":"1.0 (Scratch)","url":"https://github.com/IgorPieper/Alchemy_Game/releases/tag/v1.0"}],"statusNote":"Rozwój zakończony","statusNoteEn":"Development completed"},
    {"category":"gry","title":"The Gra","description":"Krótka tekstowa gra przygodowa w C++ z dziewięcioma zakończeniami, obsługą myszy i klawiatury oraz polską i angielską wersją językową. Pierwotnie powstała jako projekt na pierwszym semestrze studiów informatycznych w roku akademickim 2021/2022. Wersja 2.0 to remake na Windows.","descriptionEn":"A short text-style adventure game written in C++, featuring nine endings, mouse and keyboard controls, and Polish and English language support. Originally created as a first-semester computer science project in the 2021/2022 academic year, version 2.0 is a Windows remake.","url":"https://igor-pieper.itch.io/the-gra","statusKind":"published","statusNote":"Rozwój zakończony","statusNoteEn":"Development completed"},
    {"category":"programy","title":"IKE Travel Tracker","description":"Aplikacja do oznaczania odwiedzonych i planowanych miejsc na mapie świata, prowadzenia dziennika podróży oraz zdobywania osiągnięć i realizowania wyzwań tematycznych.","descriptionEn":"An application for marking visited and planned places on a world map, keeping a travel journal, unlocking achievements and completing themed challenges.","statusKind":"published","projectLinks":[{"label":"Microsoft Store","url":"https://apps.microsoft.com/detail/9nwm76nnmgp3"},{"label":"GitHub (v1.5)","url":"https://github.com/IgorPieper/IKE-Travel-Tracker/releases/tag/v1.5"},{"label":"itch.io","url":"https://igor-pieper.itch.io/ike-travel-tracker"}]},
    {"category":"gry","title":"World of Myths","description":"Modyfikacja Minecrafta wzbogacająca świat gry o elementy mitologii, głównie greckiej i japońskiej. Stworzona wspólnie ze znajomymi w ramach zaliczenia na studiach. Modyfikacja osiągnęła ponad 3 tysiące pobrań.","descriptionEn":"A Minecraft mod enriching the game world with elements of mythology, mainly Greek and Japanese. Developed with friends as a university course project. The mod has surpassed 3,000 downloads.","type":"Modyfikacja Minecrafta","typeEn":"Minecraft mod","statusKind":"published","image":"https://media.forgecdn.net/avatars/thumbnails/976/148/64/64/638480039455171416.png","imageKind":"logo","url":"https://www.curseforge.com/minecraft/mc-mods/minecraft-mythological-mod-mmm","statusNote":"Rozwój zakończony","statusNoteEn":"Development completed"},
    {"category":"programy","title":"Dawne Nazwy Miejscowości","description":"Aplikacja dla genealogów umożliwiająca wyszukiwanie współczesnych nazw i lokalizacji miejscowości na podstawie ich dawnych lub obcojęzycznych nazw występujących w aktach metrykalnych i dokumentach archiwalnych. Baza obejmuje 30 701 miejscowości i 78 395 nazw alternatywnych.","url":"https://igorpieper.github.io/Dawne_Nazwy_Miejscowosci/","descriptionEn":"An application for genealogists to find modern place names and locations using historical or foreign-language names found in vital records and archival documents. The database covers 30,701 localities and 78,395 alternative names.","statusKind":"published","titleEn":"Historical Place Names"}
  ]
};
