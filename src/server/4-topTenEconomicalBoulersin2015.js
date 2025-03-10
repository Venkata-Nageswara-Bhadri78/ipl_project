// Top 10 economical bowlers in the year 2015
const fs = require('fs');
let matchPath = './src/data/matches.json';
let delPath = './src/data/deliveries.json'
let data = JSON.parse(fs.readFileSync(matchPath, 'utf8'));
let delData = JSON.parse(fs.readFileSync(delPath, 'utf8'));
const outputPath = './src/public/output/4-Top-10-Eco-Bowlers-in-2015.json';
function top10ecoBowlersin2015(data, delData){
  let ids = new Set(data.filter(a => a.season==2015).map(b => b.id));
  
  let k = delData.filter(a => ids.has(a["match_id"]));
  let answer = k.reduce((acc, cv, ind, array) => {
    if(!acc[cv.bowler]){
      acc[cv.bowler] = {balls : 0, runs : 0};
    }
    acc[cv.bowler].runs += parseInt(cv.total_runs);
    if(cv.wide_runs == 0){
      acc[cv.bowler].balls += 1;
    }
    return acc;
  }, {});
//  let finalAnswer = Object.entries(answer).map(a => {eco : a.runs/a.balls * 6});
let finalAnswer = Object.entries(answer).map(([bowler, stats]) => ({
  bowler,
  eco: (stats.balls > 0 ? (stats.runs / stats.balls) * 6 : Infinity) // Avoid division by zero
}));
  finalAnswer.sort((a, b) => a.eco - b.eco).slice(0, 10);
  fs.writeFileSync(outputPath, JSON.stringify(finalAnswer, null, 2), 'utf8')
  /*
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
  */
}
top10ecoBowlersin2015(data, delData);
