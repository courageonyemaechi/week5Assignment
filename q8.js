function gradescore(score){
    if (score >= 70 && score <= 100){
        return 'A'
    }else if (score >= 60 && score <=69){ 
        return 'B'
    } else if(score >= 50 && score <= 59){
        return 'C'
    } else if(score >= 40 && score <=49){
        return 'D'
    }else{
        return 'F'
    }
}
console.log (gradescore(85))
console.log (gradescore(62))
console.log (gradescore(45))
console.log (gradescore(30))