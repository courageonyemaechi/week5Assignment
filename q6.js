const myProfile = {
    name : "Coach Esther",
    age : 25,
    country : "Nigeria",
    hobby : "coding"

}
function displayProfile(person){
return (myProfile.name) + " is " + (myProfile.age) + " years old," 
+ " she " + "lives " + "in " + (myProfile.country) + " and " + "she " + "loves " + (myProfile.hobby) + "."
}
console.log(displayProfile(myProfile))