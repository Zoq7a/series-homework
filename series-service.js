export function getEpisodeTitle(show, seasonIndex, episodeIndex) {
  return show.seasons[seasonIndex]?.episodes[episodeIndex]?.title;
}

export function getLastSeasonNumber(show) {
  return show.seasons.at(-1)?.number ?? 0;
}

export function getNextSeasonYear(show) {
  return show.nextSeason?.year ?? "No announcement";
}
