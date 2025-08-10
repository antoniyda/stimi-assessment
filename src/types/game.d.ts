type TeamOdds = {
  name: string;
  spread: string;
  money: string;
  total: string;
};

type GameLine = {
  teams: {
    away: TeamOdds;
    home: TeamOdds;
  };
  startTime: string;
};
