export const series = {
  raimi: 'Tobey / Raimi',
  amazing: 'Andrew / The Amazing Spider-Man',
  mcu: 'Tom / MCU',
  'spider-verse': 'Miles / Spider-Verse',
};

// These identifiers scope requests and join editorial relationships. Display data comes from TMDB.
export const filmCatalog = [
  { id: 557, series: 'raimi', label: 'Spider-Man' },
  { id: 558, series: 'raimi', label: 'Spider-Man 2' },
  { id: 559, series: 'raimi', label: 'Spider-Man 3' },
  { id: 1930, series: 'amazing', label: 'The Amazing Spider-Man' },
  { id: 102382, series: 'amazing', label: 'The Amazing Spider-Man 2' },
  { id: 315635, series: 'mcu', label: 'Spider-Man: Homecoming' },
  { id: 429617, series: 'mcu', label: 'Spider-Man: Far From Home' },
  { id: 634649, series: 'mcu', label: 'Spider-Man: No Way Home' },
  { id: 969681, series: 'mcu', label: 'Spider-Man: Brand New Day' },
  { id: 324857, series: 'spider-verse', label: 'Spider-Man: Into the Spider-Verse' },
  { id: 569094, series: 'spider-verse', label: 'Spider-Man: Across the Spider-Verse' },
  { id: 911916, series: 'spider-verse', label: 'Spider-Man: Beyond the Spider-Verse' },
];

export const filmsById = Object.fromEntries(filmCatalog.map((film) => [film.id, film]));
export const beyond = {
  id: 911916,
  title: 'Spider-Man: Beyond the Spider-Verse',
  url: 'https://www.sonypicturesanimation.com/projects/films/spider-man-beyond-spider-verse',
};
