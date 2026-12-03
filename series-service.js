export function getEpisodeTitle(show, seasonIndex, episodeIndex) {
  return show.seasons[seasonIndex]?.episodes[episodeIndex]?.title;
}

export function getLastSeasonNumber(show) {
  return show.seasons.at(-1)?.number ?? 0;
}

export function getNextSeasonYear(show) {
  return show.nextSeason?.year ?? "No announcement";
}

export function getById(series, id) {
  return series.find(show => show.id === id);
}

export function getSeasonsCount(series) {
  return series.map(show => ({
    title: show.title,
    seasons: show.seasons.length,
  }));
}

export function hasTopEpisode(show, minRating) {
  return show.seasons.some(season =>
    season.episodes.some(episode => episode.rating >= minRating)
  );
}

export function getCreatorsFrom(series, country) {
  return series
    .filter(show => show.creator.country === country)
    .map(show => show.creator.name);
}

export function sortByStartYear(series) {
  return [...series].sort((first, second) => first.startYear - second.startYear);
}
