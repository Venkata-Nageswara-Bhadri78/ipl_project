// Find the bowler with the best economy in super overs
const fs = require('fs');

const matchesPath = './src/data/matches.json';
const delPath = './src/data/deliveries.json';
const outputPath = './src/public/output/9-BestEconomyBowler-in-SO.json'
const data = JSON.parse(fs.readFileSync(delPath, 'utf8'));
function bowlerWithBestEconomySO(data){
    let bowersData = {};
    for(let i=0 ; i<data.length ; i++){
        //console.log("Hai");
        if(data[i]["is_super_over"] > 0){
            let b = 0;
            if(data[i]["wide_runs"] == 0 && data[i]["noball_runs"]==0){
                b = 1;
            }
            let bowName = data[i].bowler;
            if(!bowersData[bowName]){
                bowersData[bowName] = {balls : 0, runs : 0};
            }
            bowersData[bowName].balls += b
            bowersData[bowName].runs += parseInt(data[i]["total_runs"]);
        }
    }
    let min = 99999999;
    let bestPlayerName = {bestPlayerName : "", Economy : 0};
    for(let i in bowersData){
        //console.log(bowersData[i].runs + " " + bowersData[i].balls);
        let c = bowersData[i].runs/bowersData[i].balls;
        if(c < min){
            min = c;
            bestPlayerName.bestPlayerName = i;
            bestPlayerName.Economy = c*6;
        }
    }
    fs.writeFileSync(outputPath, JSON.stringify(bestPlayerName, null, 2), 'utf8');
}

bowlerWithBestEconomySO(data);
