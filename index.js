document.addEventListener("DOMContentLoaded",function(){
    const userInput=document.getElementById("userinput");
    const search=document.getElementById("inputSubmit");
    const statsContainer=document.querySelector(".statsContainer");
    const Easy=document.getElementById("EasyStats");
    const Mid=document.getElementById("MidStats");
    const Hard=document.getElementById("HardStats");
    const Easyprogress=document.querySelector(".Easy.progressItem");
    const Midprogress=document.querySelector(".Mid.progressItem");
    const Hardprogress=document.querySelector(".Hard.progressItem");
    const EasySection=document.getElementsByClassName("easySection");
    const MidSection=document.getElementsByClassName("MidSection");
    const HardSection=document.getElementsByClassName("HardSection");
    const Stats=document.getElementsByClassName("otherStats")[0];
    const progressItem=document.querySelector(".progressItem");

function validateUsername(username){
    if(username.trim()===""){
        alert("Username cannot be empty");
        return false;
    }
    const regex=/^[a-zA-Z0-9_-]{1,15}$/;
    const isMatching=regex.test(username);
    if(!isMatching){
        alert("Invalid username!!\n Please enter valid username");
    }
    return isMatching;
}

function updateStats(userStat,totalStat,currStat,progressItem){
    progressItem.style.display="flex";
    const degree=(userStat/totalStat)*100;
    progressItem.style.setProperty("--progress-degree",`${degree}%`);
    currStat.textContent=`${userStat}/${totalStat}`;
}

function displayUserData(ParsedData){
    const easyStat=ParsedData.easySolved;
    const MidStat=ParsedData.mediumSolved;
    const HardStat=ParsedData.hardSolved;
    const totalEasy=ParsedData.totalEasy;
    const totalMed=ParsedData.totalMedium;
    const totalHard=ParsedData.totalHard;

    updateStats(easyStat,totalEasy,Easy,Easyprogress);
    updateStats(MidStat,totalMed,Mid,Midprogress);
    updateStats(HardStat,totalHard,Hard,Hardprogress);
    const cardData=[
        {label:"Acceptance Rate",value:ParsedData.acceptanceRate},
        {label:"Total Active Days",value:ParsedData.data.totalActiveDays},
        {label:"Rank",value:ParsedData.ranking},
        {label:"Contribution Points",value:ParsedData.contributionPoints},
    ];
    console.log(cardData);
    Stats.innerHTML=cardData.map(
        data =>
            `
            <div class="card">
                <h4>${data.label}</h4>
                <p>${data.value}</p>
            </div>    
            `
    ).join("")
}

async function fetchUserDetails(username){
    const url = `https://leetcode-stats.tashif.codes/${username}`;
    try{
        search.textContent="Searching"
        search.disabled=true;
        const response=await fetch(url);
        if(!response.ok){
            throw new Error("Unable to fetch data");
        }
        const ParsedData=await response.json();
        console.log("Logging data:",ParsedData);

        displayUserData(ParsedData);
    }
    catch(error){
        console.log(error);
        statsContainer.innerHTML=`<p>No data found</p>`;
    }
    finally{
        search.textContent="Search";
        search.disabled=false;
    }
}
search.addEventListener("click",function(){
    let username=userInput.value;
    if(validateUsername(username)){
        fetchUserDetails(username);
    }
})

})