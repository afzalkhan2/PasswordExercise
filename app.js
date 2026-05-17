// var userName="smit hyderabad"

// console.log(userName.toUpperCase())
// console.log(userName.toLowerCase())

// var userInput=prompt("Enter your gender: ")

// if(userInput.toLowerCase()=="male"){

//     document.write("Good Morning ! sir ")

// }else if(userInput.toLowerCase()=="female"){

//     document.write("Good Morning ! Ma,am")
// }else{

//     document.write("Enter correct data")
// }

// var userInput=prompt("Enter one letter for check :")
// var asciiValue=userInput.charCodeAt(0)

// if(asciiValue>=65 && asciiValue<=90){

// document.write("You entered Capital letter ")

// }else if(asciiValue>=97 && asciiValue<=122){

//     document.write("You entered Small letter ")

// }else if(asciiValue>=48 && asciiValue<=57){

//     document.write("You entered Number ")

// }else if(asciiValue>=33 && asciiValue<=47){

//     document.write("You entered Special character ")
// }else{

//     document.write("You entered incorrect data ")
// }


var userPassword=prompt("enter your password: ")



    var capitalCheck=false
    var smallcheck=false
    var numbercheck=false
    var specialcheck=false


    if(userPassword.length<=8){

        document.write("Password sholud be greater then 7")
    }else{

for(var i=0;i<userPassword.length;i++){

   

    var checkAscii=userPassword.charCodeAt(i)

    if(checkAscii>=65 && checkAscii<=90){

        capitalCheck=true
        
    }else if(checkAscii>=97 && checkAscii<=122){

        smallcheck=true

    }else if(checkAscii>=48 && checkAscii<=57){

        numbercheck=true

    }else if(checkAscii>=33 && checkAscii<=47){

        specialcheck=true
    }

}
if(capitalCheck==true && smallcheck==true && numbercheck==true && specialcheck==true){

    document.write(`You have entered valid password: ${userPassword}`)
}else{

    if(capitalCheck==false ){

        document.write(" Please add Capital letter in password <br> ")
    }

    if(smallcheck==false){

        document.write(" Please add small letter in password <br> ")
    }

    if(numbercheck==false){

        document.write(" Please add Number in password <br> ")
    }

    if(specialcheck==false){

        document.write(" Please add Special character in password <br> ")
    }
}
    }