

     
    
   function summarizeStudents(students){return students.map(student => {
    let grade;

    if (student.score >= 80)
         grade = "A" ;
         else if(student.score >= 60)
        grade = "B";
    else if(student.score >= 50) grade = "C" ;
    else if(student.score >= 40) grade = "D" ;
    else grade = "F"

return `${student.name} scored ${student.score} - Grade : ${grade}`;
});
}
 let students =[{name : "Amara",score : 88 },{ name : "Ogechi",score : 50   },
        {  name : "Amanda", score : 40}]
        console.log (summarizeStudents(students))