// Uzupełnij adresy profili i dodawaj projekty w tym pliku.
const SITE = {
  bookTakeaways: { repository: "IgorPieper/Book_Takeaways" },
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
    doswiadczenie: { title: 'Nazwa stanowiska lub doświadczenia', titleEn: 'Role or experience', description: 'Miejsce na opis doświadczenia, organizacji i okresu pracy.', descriptionEn: 'Space for experience, organization and dates.' },
    inne: { title: 'Nazwa projektu', titleEn: 'Project title', description: 'Miejsce na opis pozostałego projektu.', descriptionEn: 'Space for a description of another project.' }
  },
  currentWork: [
    {"title":"IKE Travel Tracker","description":"Aplikacja do oznaczania odwiedzonych i planowanych miejsc na mapie świata, prowadzenia dziennika podróży oraz zdobywania osiągnięć i realizowania wyzwań tematycznych.","descriptionEn":"An application for marking visited and planned places on a world map, keeping a travel journal, unlocking achievements and completing themed challenges.","url":"https://github.com/IgorPieper/IKE-Travel-Tracker"}
  ],
  // Newsy: dodawaj nowe wpisy na początku. Data w formacie RRRR-MM-DD.
  // W widoku strony pozostaje maksymalnie 10 najnowszych wpisów.
  news: [
    {"date":"2026-12-07","title":"Dwa nowe opracowania książek","titleEn":"Two new book takeaways","description":"Dodałem opracowania dwóch kolejnych książek: „A New Earth” Eckharta Tolle'a oraz „Beyond Belief” Nira Eyala i Julie Li. Dotyczą samoświadomości, kontroli emocji i przełamywania ograniczających przekonań. Kolekcja liczy już 32 opracowania.","descriptionEn":"I added takeaways from two more books: A New Earth by Eckhart Tolle and Beyond Belief by Nir Eyal and Julie Li. They cover self-awareness, emotional control, and overcoming limiting beliefs. The collection now contains 32 book takeaways.","links":[{"label":"031. Samoświadomość i kontrola emocji","labelEn":"031. Self-Awareness and Emotional Control","url":"https://github.com/IgorPieper/Book_Takeaways/blob/main/PL/031_A_New_Earth_By_Eckhart_Tolle.md","urlEn":"https://github.com/IgorPieper/Book_Takeaways/blob/main/EN/031_A_New_Earth_By_Eckhart_Tolle.md"},{"label":"032. Przełamywanie ograniczających przekonań","labelEn":"032. Overcoming Limiting Beliefs","url":"https://github.com/IgorPieper/Book_Takeaways/blob/main/PL/032_Beyond_Belief_By_Nir_Eyal.md","urlEn":"https://github.com/IgorPieper/Book_Takeaways/blob/main/EN/032_Beyond_Belief_By_Nir_Eyal.md"}]},
    {"date":"2026-12-06","title":"IKE Travel Tracker 1.4.2","titleEn":"IKE Travel Tracker 1.4.2","description":"Wydałem wersję 1.4.2 IKE Travel Tracker, udostępniłem aplikację na itch.io oraz opublikowałem nagranie prezentujące jej działanie.","descriptionEn":"I released version 1.4.2 of IKE Travel Tracker, made the application available on itch.io, and published a video demonstrating how it works.","links":[{"label":"Pobierz na itch.io","labelEn":"Download on itch.io","url":"https://igor-pieper.itch.io/ike-travel-tracker"},{"label":"Zobacz prezentację","labelEn":"Watch the demonstration","url":"https://youtu.be/lDN0jwNvvI8"}]},
    {"date":"2026-12-06","title":"Premiera The_Gra 2.0","titleEn":"The_Gra 2.0 released","description":"Wydałem na itch.io remake mojej tekstowej gry przygodowej z 2021/2022. Wersja 2.0 oferuje dziewięć zakończeń, obsługę myszy i klawiatury, polską i angielską wersję językową oraz prostsze uruchamianie na Windows.","descriptionEn":"I released a remake of my 2021/2022 text-style adventure game on itch.io. Version 2.0 features nine endings, mouse and keyboard controls, Polish and English language support, and a simpler setup on Windows.","url":"https://igor-pieper.itch.io/the-gra"},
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
    {"category":"ksiazki","title":"Poetry to Overanalyze: Pandemic-Era Cascade of Colors","description":"Mój eksperymentalny zbiór poezji, który określam jako Punk Poetry. Zawarłem w nim 16 utworów napisanych w latach okołopandemicznych oraz 4 dodatkowe, w tym 3 napisane w 2026 roku specjalnie na potrzeby tej publikacji. Cały zbiór dostępny jest po polsku i angielsku. Interpretację utworów pozostawiam czytelnikom.","descriptionEn":"My experimental poetry collection, which I call Punk Poetry. It contains 16 pieces I wrote in the years surrounding the pandemic and 4 additional works, including 3 I wrote in 2026 especially for this publication. The complete collection is available in English and Polish. I leave the interpretation of each piece to the reader.","type":"E-book Kindle (PL / EN)","typeEn":"Kindle e-book (EN / PL)","image":"assets/poetry-to-overanalyze-cover.svg?v=bde99eecf260b","imageKind":"cover","url":"https://www.amazon.com/dp/B0HTKFXFYT","statusKind":"published"},
    {"category":"gry","title":"The_Gra","description":"Krótka tekstowa gra przygodowa w C++ z dziewięcioma zakończeniami, obsługą myszy i klawiatury oraz polską i angielską wersją językową. Pierwotnie powstała jako projekt na pierwszym semestrze studiów informatycznych w roku akademickim 2021/2022. Wersja 2.0 to remake na Windows.","descriptionEn":"A short text-style adventure game written in C++, featuring nine endings, mouse and keyboard controls, and Polish and English language support. Originally created as a first-semester computer science project in the 2021/2022 academic year, version 2.0 is a Windows remake.","url":"https://igor-pieper.itch.io/the-gra","statusKind":"published"},
    {"category":"gry","title":"Alchemy Game","description":"Gra stworzona w Pythonie, polegająca na łączeniu dwóch elementów w celu odkrywania nowych. Gracz zaczyna od czterech podstawowych żywiołów i stara się stworzyć jak najwięcej przedmiotów. Projekt realizuje pomysł z dzieciństwa, wzbogacony o autorskie rozwiązania.","descriptionEn":"A Python game based on combining two elements to discover new ones. Starting with four basic elements, the player aims to create as many items as possible. The project brings a childhood idea to life with original additions.","url":"https://github.com/IgorPieper/Alchemy_Game","statusKind":"pending"},
    {"category":"programy","title":"IKE Travel Tracker","description":"Aplikacja do oznaczania odwiedzonych i planowanych miejsc na mapie świata, prowadzenia dziennika podróży oraz zdobywania osiągnięć i realizowania wyzwań tematycznych.","descriptionEn":"An application for marking visited and planned places on a world map, keeping a travel journal, unlocking achievements and completing themed challenges.","url":"https://igor-pieper.itch.io/ike-travel-tracker","statusKind":"published"},
    {"category":"gry","title":"World of Myths","description":"Modyfikacja Minecrafta wzbogacająca świat gry o elementy mitologii, głównie greckiej i japońskiej. Stworzona wspólnie ze znajomymi w ramach zaliczenia na studiach. Modyfikacja osiągnęła ponad 3 tysiące pobrań.","descriptionEn":"A Minecraft mod enriching the game world with elements of mythology, mainly Greek and Japanese. Developed with friends as a university course project. The mod has surpassed 3,000 downloads.","type":"Modyfikacja Minecrafta","typeEn":"Minecraft mod","statusKind":"published","image":"https://media.forgecdn.net/avatars/thumbnails/976/148/64/64/638480039455171416.png","imageKind":"logo","url":"https://www.curseforge.com/minecraft/mc-mods/minecraft-mythological-mod-mmm"},
    {"category":"programy","title":"Dawne Nazwy Miejscowości","description":"Aplikacja dla genealogów umożliwiająca wyszukiwanie współczesnych nazw i lokalizacji miejscowości na podstawie ich dawnych lub obcojęzycznych nazw występujących w aktach metrykalnych i dokumentach archiwalnych. Baza obejmuje 30 701 miejscowości i 78 395 nazw alternatywnych.","url":"https://igorpieper.github.io/Dawne_Nazwy_Miejscowosci/","descriptionEn":"An application for genealogists to find modern place names and locations using historical or foreign-language names found in vital records and archival documents. The database covers 30,701 localities and 78,395 alternative names.","statusKind":"published","titleEn":"Historical Place Names"}
  ]
};
