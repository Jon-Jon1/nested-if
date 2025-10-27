const prompt = require('prompt-sync')()


//q5
let gpa = parseInt(prompt("Enter your GPA: "))
if (gpa >= 3.0){
    let sat = parseInt(prompt("Enter your SAT score: "))
    if (sat >= 1200){
        let extra = prompt("Did you participate in any Extracurricular activities(yes/no): ")
        if (extra === "yes"||extra === "Yes"||extra === "YES"){
            let leader = prompt("Did you hold a leader ship role(yes/no): ")
            if (leader === "yes"||leader === "Yes"||leader === "YES"){
                console.log("Admitted with Honors")
            }
            else{
                console.log("Admitted")
            }
            
        }
        else{
            console.log("Admitted on probation")    
        }
    }
    else{
        console.log("SAT score to low for admittion")
    }
}
else{
    console.log("GPA to low for admittion")
}

//q6
let premium = 1000
let age = parseInt(prompt("Enter your age: "))
let status = prompt("Have you been in an accident(yes/no): ")
if (age < 25){
    premium+=500
    if (status === "yes"||status === "Yes"||status === "YES"){
                status = "yes"
                premium += 300
            }
}
else{
    let xp = prompt("Do you have 5 or more years of experience driving(yes/no): ")
    if (xp === "yes"||xp === "Yes"||xp === "YES" ){
        if (status != "yes"){
        premium -= 150
        }
    }
    else{
        premium+=200
    }
}
if (premium>1500){
    let vehichle = prompt("Do you have multiple vehichles(yes/on): ")
    if (vehichle === "yes"||vehichle === "Yes"||vehichle === "YES"){
        premium = premium-(premium*0.1)
    }

}
console.log("Your premium is $"+premium)

//q7
let bill = parseInt(prompt("Enter the bill total: "))
let tip = 0
if (bill>50){
    let party = parseInt(prompt("Enter the # of people in your party: "))
    if (party<6){
        let tip2 = parseInt(prompt("Select Gratuity(15%, 18%, or 20% w/out % symbol): "))
        tip+=tip2
    }
    else{
        tip += 18
    }
}
else{
    let tip1 = parseInt(prompt("Enter gratuity (15% recommended w/out % symbol): "))
    tip+=tip1
}
let rewards = prompt("Are you a rewards card holder(yes/no): ")
if (rewards === "yes"||rewards === "Yes"||rewards === "YES" ){
    bill -=(bill*0.1)
}
let finalBill = bill-(bill*(tip/100))
console.log("Your total is: $"+finalBill)

//q8
let degree = prompt("Do you have the required degree(y/n): ")
if (degree === "y"){
    let experience = parseInt(prompt("Enter # of years of experience: "))
    if (experience>=2){
        let cert = prompt("Do you have your certifications(y/n): ")
        if (cert === "y"){

            let willing = prompt("Are you willing to relocate?(yes/no): ")
            if (willing === "yes"){
                console.log("Priority Review")
            }
            console.log("Strong Candidate")  
        }
        else{
            let willing = prompt("Are you willing to relocate?(yes/no): ")
            if (willing === "yes"){
                console.log("Priority Review")
            }  
            console.log("Qualified Candidate")
        }
    }
    else{
        console.log("Entry-Level consideration")
        
    }
}
else{
    console.log("Not Qualified")
     
}

//q9
let basePrice = 50
let package = prompt("Enter package you want(Basic, Premium, VIP): ")
let age2 = prompt("Enter your age: ")
let annual = prompt("Would you like to make annual or monthly payments: ")
let student = prompt("Are you a student: ")


if(age2 >= 25){
    if (package === "premium"){
        basePrice = basePrice + 30
        console.log("and a personal trainer")
        console.log(basePrice + "is your monthly price")
            if(annual==="annual"){
                basePrice = ((basePrice*12) - (basePrice*2))
                console.log("You get 2 months free and a free gym bag")
                console.log("$"+basePrice + " is your annual price")
            }
    } else if(package==="VIP"){
    basePrice +=70
    console.log("$"+basePrice + " is your monthly price")
        if(annual==="annual"){
        basePrice = ((basePrice * 12) - (basePrice * 2))
        console.log("you get 2 months free and a free gym bag")
        console.log(basePrice + "is your annual price")
   }
}
else{
    if(annual==="annual"){
        basePrice = ((basePrice*12) - (basePrice*2))
    console.log("You get 2 months free and a free gym bag")
     console.log("$"+basePrice + " is your annual price")
}
}
if(student === "yes"){
    basePrice = (basePrice-(basePrice * .2))
}
}
else{
    console.log("You are too young for this gym")
}
