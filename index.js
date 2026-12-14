document.addEventListener("DOMContentLoaded",function(){
    const userInput=document.getElementById("userinput");
    const search=document.getElementById("inputSubmit");
    const statsContainer=document.querySelector(".statsContainer");

function validateUsername(username){
    if(username.trim()===""){
        alert("Username cnnot be empty");
        return false;
    }
    const regex=/^[a-zA-Z0-9_-]{1,15}$/;
    const isMatching=regex.test(username);
    if(!isMatching){
        alert("Invalid username!!\n Please enter valid username");
    }
    return isMatching;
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
        const data=await response.json();
        console.log("Logging data:",data);

        displayUserData();
    }
    catch(error){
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