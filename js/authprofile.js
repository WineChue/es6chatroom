import { Authorize } from "./Authorize.js";
import { MessageUI } from "./messageUI.js";


//ui 
const ulele = document.getElementById("userinfo");
const logoutbtn = document.getElementById("logoutbtn");

const authobj = new Authorize();
const msguiobj = new MessageUI(ulele);

authobj.getUser((data)=>{
    if(data){
        console.log(data);
        msguiobj.userinfo(data);
    }
});



//logout 
logoutbtn.addEventListener("click",()=>{
    authobj.logoutUser();
})

