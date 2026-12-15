const button=document.getElementById("btn");
let messages=document.querySelector(".msgct");

async function api(){
    try {
        let res=await fetch("https://dog.ceo/api/breeds/image/random")
        let data=await res.json();
        console.log("Data getting..")
        return data.message;
    } catch (error) {
        console.log("Data is not getting..",error)
        
    }
}

function breedname(url){
    return url.split("/")[4].replace("-"," ").toUpperCase();
}


async function dogimg(params) {
    messages.innerHTML="Loading cute dog... 🐶";
    let image=await api()
    let breed=breedname(image)
    messages.innerHTML=`<img src="${image}" style="max-width:100%; border-radius:15px; box-shadow: 0 4px 10px rgba(0,0,0,0.2);">
    <h3> Breed: ${breed}</h3>
        <p>Look at this adorable ${breed}! So cute, right? 😍</p>`;
    
}

button.addEventListener("click",dogimg);