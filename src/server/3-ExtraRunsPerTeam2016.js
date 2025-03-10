// Extra runs conceded per team in the year 2016
const { match } = require("assert");
const fs = require("fs");

const outputPath = './src/public/output/3-ExtraRunsPerTeam2016.json';
const matchesPath = './src/data/matches.json';
const deliveryPath = './src/data/deliveries.json';


let matchesData = JSON.parse(fs.readFileSync(matchesPath, 'utf8'));
let delData = JSON.parse(fs.readFileSync(deliveryPath, 'utf8'));


function ExtraRunsPerTeam2016(matchesData, delData){
  let ids = new Set(matchesData.filter(element => element.season == 2016).map(ele => ele.id));

  let answer = delData.reduce((acc, cv, ind, array) => {
    if(ids.has(cv.match_id)){
      if(!acc[cv["bowling_team"]]){
        acc[cv["bowling_team"]] = 0;
      }
      acc[cv["bowling_team"]] += parseInt(cv.extra_runs);
    }
    return acc;
  }, {});
  //console.log(answer);
  /*
  let matchID = new Set();
  for(let i=0 ; i<matchesData.length ; i++){
      let year = matchesData[i].season;
      //console.log(year);
      if(year == 2016){
          matchID.add(matchesData[i].id);
      }
  }
  let answer = {};
  for(let i=0 ; i<delData.length ; i++){
      if(matchID.has(delData[i]["match_id"])){
        if(!answer[delData[i]["bowling_team"]]){
          answer[delData[i]["bowling_team"]] = 0;
        }
        let extraRuns = parseInt(delData[i]["extra_runs"]);
        presentValue = parseInt(delData[i]["extra_runs"]);
        updationValue = answer[delData[i]["bowling_team"]];
        answer[delData[i]["bowling_team"]] = presentValue + updationValue;

      }
  }
  */
  fs.writeFileSync(outputPath, JSON.stringify(answer, null, 2), 'utf8');
}
ExtraRunsPerTeam2016(matchesData, delData);