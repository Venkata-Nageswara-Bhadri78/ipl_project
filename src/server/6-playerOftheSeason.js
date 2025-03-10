// Find a player who has won the highest number of Player of the Match awards for each season

const fs = require('fs');
const sourcePath = './src/data/matches.json';
const outputPath = './src/public/output/6-playerOfTheSeries.json';

let data = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
function maxPlayerOfTheMatch(data){
    let answer = data.reduce((acc, cv, ind, array) => {
        if(!acc[cv.player_of_match]){
            acc[cv.player_of_match] = 0;
        }
        acc[cv.player_of_match] += 1;
        return acc;
    }, {});
    let topPlayer = Object.entries(answer)
        .sort((a, b) => b[1] - a[1])
        .map(([player, count]) => ({ player, count }))[0];
    fs.writeFileSync(outputPath, JSON.stringify(topPlayer, null, 2), 'utf8');
    /*
    let answer = {};
    for(let i=0 ; i<data.length ; i++){
        let potm = data[i]['player_of_match'];
        if(!answer[potm]){
            answer[potm] = 0;
        }
        answer[potm] += 1;
    }

    let max = -1;
    let playerName = null;
    for(let i in answer){
        if(answer[i] > max){
            max = answer[i];
            playerName = i;
        }
    }
    //  fs.writeFileSync(outputPath, JSON.stringify(answer, null, 2), 'utf8');
    
    fs.writeFileSync(outputPath, JSON.stringify(playerName, null, 2), 'utf8');
    return playerName;
    */
}
maxPlayerOfTheMatch(data);