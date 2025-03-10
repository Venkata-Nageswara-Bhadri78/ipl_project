// Find the number of times each team won the toss and also won the match

const fs = require('fs');

const sourcePath = './src/data/matches.json';
const outputPath = './src/public/output/5-WonBothTossAndMatch.json';

let data = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
function findTeamsWonBothTossAndMatch(data){
    let answer = data.filter(ele => ele.toss_winner == ele.winner);
    let finalAnswer = answer.reduce((acc, cv, ind, array) => {
        if(!acc[cv.winner]){
            acc[cv.winner] = 0;
        }
        acc[cv.winner] +=1;
        return acc;
    }, {});
    fs.writeFileSync(outputPath, JSON.stringify(finalAnswer, null, 2), 'utf8');
/*
    let answer = {};
    for(let i=0 ; i<data.length ; i++){
        if(data[i]['toss_winner'] == data[i]["winner"]){
            //console.log(data[i]['toss_winner']);
            let a = data[i]['toss_winner'];
            if(!answer[a]){
                answer[a] = 0;
            }
            answer[a] += 1;
        }
    }
  fs.writeFileSync(outputPath, JSON.stringify(answer, null, 2), 'utf8');
*/
}
findTeamsWonBothTossAndMatch(data);