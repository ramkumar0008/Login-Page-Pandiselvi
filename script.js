//selected Element
var inputbox =document.getElementById("inputbox")
var result=document.getElementById("result")
var guesscount=document.getElementById("guesscount")
var noofguess = 3

//generated random number
var randomnumber=Math.floor(Math.random()*10)+1
if(randomnumber>5)
{
    randomnumber=randomnumber-5
}

//function Handler function

function checkthenumber()
{
    if(inputbox.value==randomnumber)
    {
        alert("you got it right,Congrulation")
        result.textContent="You are right !"
    }
    else{
        noofguess=noofguess-1
        if(noofguess==0)
        {
            alert("You lost ,Generated Random Number is:"+randomnumber)
        }

        guesscount.textContent="Available Guesses:"+noofguess
        result.textContent="You are wrong !"
    }
}
