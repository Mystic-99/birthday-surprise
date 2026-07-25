const names = [
    "My Sweet Girl ❤️",
    "My Baby ❤️",
    "My Baby Girl ❤️",
    "My Favourite Ball ❤️",
    "My Unragebaitable Darling",
    "My Love ❤️",
    "My Heart ❤️"
];


let index = 0;

const name = document.getElementById("birthdayName");


setInterval(()=>{

    name.classList.add("fade");


    setTimeout(()=>{

        index++;

        if(index >= names.length){
            index = 0;
        }


        name.textContent = names[index];

        name.classList.remove("fade");


    },800);


},3000);




// LONG MESSAGE SYSTEM


const currentMyles = `(Current Myles)

I was browsing through my files looking for Fantasy but then I found this small gift I wanted to give you in your brthday but I couldn't coz of how things played out but if you have the time here what Younger Myles had to say.`;



const youngerMyles = `Hey Baby 💝I know I can't send you a gift coz of how far apart we live😭 but despite the fact that I've never felt your touch 😭I thought I'd make sth special for your birthday uk . It's not going to be fancy I'm gonna be as real as I possibly can. Blessing your so flipping amazing and I'm not saying this coz it sounds good or coz I wanna see you blush👀 but I really really like you and I know our realationship has had it's ups and downs but sometimes just thinking about you brings so much colour to my day no week no no no it brings colours to my whole life and I can't tell you haw much I stupidly fall in love with you everytime I think of you, your dreams, your delusions, your very competitive self that doesn't want to loose to a silly game of who loves who the most. Baby everytime we say goodnight to eachother I sit there and stare at the chats and think to myself like dang ahhhhhhhhh. You made me feel things I only saw  in movies or shows. I love you so freaking much I can't count how many times I've said it or how many more times Ive thought like saying it but didn't wanna sound wierd or obsessed. I know sometimes I can be a pain in the butt or at least as my friends say I try to keep our relationship a secret but everytime I go to school after talking to you I'm smiling from ear to ear and don't get me started on the roblox moments or the latenight calls and I ......... I... I just Love you to summurise it I love you so much Bless and if I lived 100000000000 lives I'd still choose you. Now ofc you don't have to feel exactly the same way as I have but I'm in love and I don't care how much of a dumbash I look writing this because I'm writing it to the coolest Ball out there🫂Happy Birthday  💖My Love💝`;



let section = 0;
let letter = 0;



function openLong(){

    document.getElementById("home").style.display="none";

    document.getElementById("messagePage").style.display="block";


    startTyping(currentMyles,"current");

}



function startTyping(text,type){

    const box=document.getElementById("typedMessage");


    let card=document.createElement("div");

    card.className=type;


    box.appendChild(card);


    let i=0;


    function typing(){

        if(i < text.length){

            card.textContent += text.charAt(i);

            i++;

            setTimeout(typing,35);

        }

        else if(type==="current"){

            setTimeout(()=>{

                startTyping(youngerMyles,"young");

            },1500);

        }

    }


    typing();

}




function goBack(){

    document.getElementById("messagePage").style.display="none";


    document.getElementById("home").style.display="flex";


    document.getElementById("typedMessage").innerHTML="";

}
// SHORT MESSAGE SYSTEM


const shortText = `Happy Birthday My Love 💖

I hope you have an amazing day and I hope you continue chasing your dreams.

I hope you live long enough to become the professional Ball you want to bee⚽💙`;



let shortLetter = 0;



function openShort(){

    document.getElementById("home").style.display="none";

    document.getElementById("shortPage").style.display="block";


    typeShort();

}



function typeShort(){

    let box = document.getElementById("shortMessage");


    if(shortLetter < shortText.length){

        box.textContent += shortText.charAt(shortLetter);

        shortLetter++;


        setTimeout(typeShort,40);

    }

}



function closeShort(){

    document.getElementById("shortPage").style.display="none";


    document.getElementById("home").style.display="flex";


    document.getElementById("shortMessage").textContent="";


    shortLetter=0;

}


// ROBLOX PAGE


function openRoblox(){

    document.getElementById("home").style.display="none";

    document.getElementById("robloxPage").style.display="block";

}



function closeRoblox(){

    document.getElementById("robloxPage").style.display="none";

    document.getElementById("home").style.display="flex";

}