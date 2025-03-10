// Find the bowler with the best economy in super overs

const fs = require("fs");

let deliveries = JSON.parse(fs.readFileSync("./src/data/deliveries.json", "utf-8"));
let outputPath = "./src/public/output/9-BestEconomyBowler-in-SO.json";
function bowlerWithBestEconomy(deliveries) {
    let bowlerStats = deliveries
        .filter(delivery => delivery.is_super_over !== "0")
        .reduce((acc, delivery) => {
            let bowler = delivery.bowler;
            
            if (!acc[bowler]) {
                acc[bowler] = { runs: 0, balls: 0, economy: 0 };
            }

            acc[bowler].runs += parseInt(delivery.total_runs);
            
            if (delivery.wide_runs === "0" && delivery.noball_runs === "0") {
                acc[bowler].balls += 1;
            }
            
            return acc;
        }, {});
    
    let bowlerEconomy = Object.entries(bowlerStats)
        .map(([bowler, stats]) => {
            if (stats.balls > 0) {
                stats.economy = Number((stats.runs / (stats.balls / 6)).toFixed(2));
            }
            return { bowler, economy: stats.economy };
        })
        .sort((a, b) => a.economy - b.economy);
    
    let bestBowler = bowlerEconomy[0];
    
    fs.writeFileSync(outputPath, JSON.stringify(bestBowler, null, 2));
}

bowlerWithBestEconomy(deliveries);

/*
const fs = require('fs');

const matchesPath = './src/data/matches.json';
const delPath = './src/data/deliveries.json';
const outputPath = './src/public/output/9-BestEconomyBowler-in-SO.json'
const data = JSON.parse(fs.readFileSync(delPath, 'utf8'));
function bowlerWithBestEconomySO(data){
    let bowersData = {};
    for(let i=0 ; i<data.length ; i++){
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
*/