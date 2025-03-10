// Find the highest number of times one player has been dismissed by another player
const fs = require('fs');

//const matchesPath = './src/data/matches.json';
const delPath = './src/data/deliveries.json';
const outputPath = './src/public/output/8-PlayerWithMostDismisses.json'

const data = JSON.parse(fs.readFileSync(delPath, 'utf8'));
function maxTimesDismissedByOther(data){
    let answer = data.reduce((acc, cv) => {
        let batsman = cv.batsman;
        if (cv.player_dismissed && cv.player_dismissed !== batsman) {
            acc[batsman] = (acc[batsman] || 0) + 1;
        }
        return acc;
    }, {});

    let maxPlayer = Object.entries(answer)
        .sort((a, b) => b[1] - a[1]) 
        .map(([player]) => player)[0];
    fs.writeFileSync(outputPath, JSON.stringify(maxPlayer, null, 2), 'utf8');
        
    /*
    console.log(maxPlayer);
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
    //return maxPlayer;
    fs.writeFileSync(outputPath, JSON.stringify(maxPlayer, null, 2), 'utf8');
    */
}
maxTimesDismissedByOther(data);