const gameLineHeaders = ['SPREAD', 'MONEY', 'TOTAL'];

const gameLines: GameLine[] = [
  {
    teams: {
      away: {
        name: 'LA Chargers',
        spread: '+1.5',
        money: '+1.5',
        total: '-155',
      },
      home: {
        name: 'DET Lions',
        spread: '+1.5',
        money: '+1.5',
        total: '-155',
      },
    },
    startTime: 'Sep 4, 8:21PM ET',
  },
  {
    teams: {
      away: {
        name: 'LA Chargers',
        spread: '+1.5',
        money: '+1.5',
        total: '-155',
      },
      home: {
        name: 'DET Lions',
        spread: '+1.5',
        money: '+1.5',
        total: '-155',
      },
    },
    startTime: 'Sep 4, 8:21PM ET',
  },
];

export const homeScreenData = {
  league: {
    name: 'NFL',
    logo: require('@/assets/NFL.png'),
    gamesAvailable: 23,
  },
  peoplePlaced: 540,
  teams: [{ name: '[team name]' }, { name: '[team name]' }],
  gameDate: 'Dec 25 • 4:30pm ET',
  tabs: [
    { label: 'Popular', color: '#00CFFF', selected: true },
    { label: 'Same Game Parlay', color: '#F9F5F9', selected: false },
  ],
  gameLineHeaders,
  gameLines,
};
