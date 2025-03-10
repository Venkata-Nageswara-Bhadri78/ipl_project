// Find the strike rate of a batsman for each season

const fs = require("fs");

const matches = JSON.parse(fs.readFileSync("./src/data/matches.json"));
const deliveries = JSON.parse(fs.readFileSync("./src/data/deliveries.json"));

const matchIdToSeason = {};
for (let i = 0; i < matches.length; i++) {
  matchIdToSeason[matches[i].id] = matches[i].season;
}
const batsmanStats = {};

for (let i = 0; i < deliveries.length; i++) {
  const delivery = deliveries[i];
  const matchId = delivery.match_id;
  const season = matchIdToSeason[matchId]; 
  const batsman = delivery.batsman;
  const runs = parseInt(delivery.batsman_runs);
  const isWide = parseInt(delivery.wide_runs) > 0; 
  if (!batsmanStats[batsman]) {
    batsmanStats[batsman] = {};
  }
  if (!batsmanStats[batsman][season]) {
    batsmanStats[batsman][season] = { runs: 0, balls: 0 };
  }

  batsmanStats[batsman][season].runs += runs;
  if (!isWide) {
    batsmanStats[batsman][season].balls += 1;
  }
}

const batsmanStrikeRates = {};
for (const batsman in batsmanStats) {
  batsmanStrikeRates[batsman] = {};
  for (const season in batsmanStats[batsman]) {
    const runs = batsmanStats[batsman][season].runs;
    const balls = batsmanStats[batsman][season].balls;
    const strikeRate = balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";
    batsmanStrikeRates[batsman][season] = strikeRate;
  }
}

fs.writeFileSync("./src/public/output/7-batsman_strike_rates.json", JSON.stringify(batsmanStrikeRates, null, 2));
