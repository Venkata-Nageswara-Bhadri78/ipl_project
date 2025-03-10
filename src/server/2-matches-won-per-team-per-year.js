// Number of matches won per team per year in IPL.

const fs = require("fs");

const outputPath = './src/public/output/2-matchesPerYear.json';
const sourcePath = './src/data/matches.json';

const data = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
function matchesWonPerTeamPerYear(data){
    let answer = data.reduce((accumulator, currentValue, index, arrayOriginal, initialValue) => {
        let year = currentValue.season;
        let winner = currentValue.winner;
        if(!accumulator[year]){
            accumulator[year] = year;
        }
        if(!accumulator[year][winner]){
            accumulator[year][winner] = winner;
        }
        accumulator[year][winner] += 1;
        return accumulator;
    }, {});
    /*
    let answer = {};

    for(let i=0 ; i<data.length ; i++){
        let year = data[i].date.split("-")[0];
        if(!answer[year]){
            answer[year] = {};
        }

        let win = data[i].winner;
        //console.log(win);
        if(!answer[year][win]){
            answer[year][win] = 0;
        }
        answer[year][win] += 1;
    }
    */
    fs.writeFileSync(outputPath, JSON.stringify(answer, null, 2), 'utf8');
    //console.log(answer);
}

matchesWonPerTeamPerYear(data);