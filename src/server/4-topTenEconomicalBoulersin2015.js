// Top 10 economical bowlers in the year 2015
const fs = require('fs');
let matchPath = './src/data/matches.json';
let delPath = './src/data/deliveries.json'
let data = JSON.parse(fs.readFileSync(matchPath, 'utf8'));
let delData = JSON.parse(fs.readFileSync(delPath, 'utf8'));
const outputPath = './src/public/output/4-Top-10-Eco-Bowlers-in-2015.json';
function top10ecoBowlersin2015(data, delData){
  let matchID = new Set();
  for(let i=0 ; i<data.length ; i++){
    if(data[i].season == 2015){
      matchID.add(data[i]["id"]);
    }
  }
  let answer = {};
  for(let i=0 ; i<delData.length ; i++){
    if(matchID.has(delData[i]["match_id"])){
      let bowlerName = delData[i].bowler;
      if(!answer[bowlerName]){
        answer[bowlerName] = {balls : 0, runs : 0};
      }
      let b = 0;
      if(delData[i]["wide_runs"] == 0 && delData[i]["noball_runs"] == 0){
        b = 1;
      }
      if(delData[i]["bye_runs"] ==0 && delData[i]["legbye_runs"]==0){
        answer[bowlerName].runs += parseInt(delData[i]["total_runs"])
      }
      answer[bowlerName].balls += b;

    }
  }
  //return answer;
  let answer1 = [];
  for(let i in answer){
    let ans={};
    // console.log(i)
    let eco = ((answer[i].runs/answer[i].balls)*6);

    ans[i]=eco;
    answer1.push(ans);
  }
  const sortedPlayers = answer1.sort((a, b) => Object.values(a)[0] - Object.values(b)[0]);
  const finalAnswer = sortedPlayers.slice(0, 10);
  fs.writeFileSync(outputPath, JSON.stringify(finalAnswer, null, 2), 'utf8');
}
top10ecoBowlersin2015(data, delData);
