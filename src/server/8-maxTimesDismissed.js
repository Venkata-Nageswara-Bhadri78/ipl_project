// Find the highest number of times one player has been dismissed by another player
const fs = require('fs');

//const matchesPath = './src/data/matches.json';
const delPath = './src/data/deliveries.json';

const data = JSON.parse(fs.readFileSync(delPath, 'utf8'));
function maxTimesDismissedByOther(data){
    let answer = {};
    for(let i=0 ; i<data.length ; i++){
        let bm = data[i].batsman;
        if(data[i].player_dismissed!="" && data[i].player_dismissed != data[i].batsman){
            if(!answer[bm]){
                answer[bm] = 0;
            }
            answer[bm] += 1;
        }
    }

    let maxPlayer = "";
    let maxValue = 0;

    for (let player in answer) {
        if (answer[player] > maxValue) {
            maxValue = answer[player];
            maxPlayer = player;
        }
    }
    return maxPlayer;
}
console.log(maxTimesDismissedByOther(data));
/*

{
    "match_id": "2",
    "inning": "1",
    "batting_team": "Mumbai Indians",
    "bowling_team": "Rising Pune Supergiant",
    "over": "12",
    "ball": "1",
    "batsman": "AT Rayudu",
    "non_striker": "N Rana",
    "bowler": "R Bhatia",
    "is_super_over": "0",
    "wide_runs": "0",
    "bye_runs": "0",
    "legbye_runs": "0",
    "noball_runs": "0",
    "penalty_runs": "0",
    "batsman_runs": "0",
    "extra_runs": "0",
    "total_runs": "0",
    "player_dismissed": "AT Rayudu",
    "dismissal_kind": "caught and bowled",
    "fielder\r": "\r"
  }
    */