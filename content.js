// Uzupełnij adresy profili i dodawaj projekty w tym pliku.
const SITE = {
  bookTakeaways: { repository: "IgorPieper/Book_Takeaways" },
  contactEmail: 'mailbiznesowypike@gmail.com',
  supportUrl: '',
  socials: [
    { name: 'GitHub', url: 'https://github.com/IgorPieper' },
    { name: 'YouTube', url: '' },
    { name: 'Facebook', url: '' },
    { name: 'LinkedIn', url: '' }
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
    home: { title: 'Aktualny projekt', titleEn: 'Current project', description: 'Tutaj pojawi się opis projektu, nad którym obecnie pracuję.', descriptionEn: 'A description of my current project will appear here.' },
    doswiadczenie: { title: 'Nazwa stanowiska lub doświadczenia', titleEn: 'Role or experience', description: 'Miejsce na opis doświadczenia, organizacji i okresu pracy.', descriptionEn: 'Space for experience, organization and dates.' },
    opracowania: { title: 'Tytuł książki', titleEn: 'Book title', description: 'Autor książki', descriptionEn: 'Book author' },
    gry: { title: 'Tytuł gry', titleEn: 'Game title', description: 'Miejsce na opis stworzonej gry.', descriptionEn: 'Space for a description of a game I created.' },
    programy: { title: 'Nazwa programu', titleEn: 'Software title', description: 'Miejsce na opis stworzonego programu.', descriptionEn: 'Space for a description of software I created.' },
    ksiazki: { title: 'Tytuł napisanej książki', titleEn: 'Title of my book', description: 'Miejsce na opis napisanej książki.', descriptionEn: 'Space for a description of a book I wrote.' },
    inne: { title: 'Nazwa projektu', titleEn: 'Project title', description: 'Miejsce na opis pozostałego projektu.', descriptionEn: 'Space for a description of another project.' }
  },
  currentWork: [],
  projects: [
    { category: 'programy', title: 'Dawne Nazwy Miejscowości', description: 'Projekt poświęcony historycznym nazwom miejscowości.', url: 'https://github.com/IgorPieper/Dawne_Nazwy_Miejscowosci' }
  ]
};
