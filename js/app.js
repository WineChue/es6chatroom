import { MessageUI } from "./messageUI.js";
import { Chatroom } from "./chatroom.js";

// get dom query 
const chatsidebar = document.querySelector(".chat-sidebars");
const updatemsg = document.querySelector(".update-msg");
const newnameform = document.querySelector(".new-nameform");
const chatlistgroup = document.querySelector(".chat-lists");
const newchatform = document.querySelector(".new-chatform");
const profilename = document.querySelector("#profilename");

const username = localStorage.username ? localStorage.username : "Guest";
newnameform.name.placeholder = `username is ${username}`;
profilename.textContent = username;

// instance Chatroom obj & MessageUI
const chatroomObj = new Chatroom("general",username);
const messageuiObj = new MessageUI(chatlistgroup);

//add new message 
newchatform.addEventListener("submit",e=>{
    e.preventDefault();

    const message = newchatform.message.value.trim();
    // console.log(message);

    chatroomObj.addChat(message)//***
        .then(()=>newchatform.reset())
        .catch(err=>console.error(err));

});



//change chatroom 
chatsidebar.addEventListener('click',e=>{

    if(e.target.tagName === "BUTTON"){
        // console.log("i am btn");
        // console.log(e.target.getAttribute('id'));

        messageuiObj.clearli();
        chatroomObj.updateRoom(e.target.getAttribute('id'));
        chatroomObj.getChats(data=>messageuiObj.renderli(data));
    }

});


//get chat rooms 
chatroomObj.getChats((data)=>{
    // console.log(data); 

    messageuiObj.renderli(data);
});



// update username 
newnameform.addEventListener('submit',e=>{
    e.preventDefault();

    let newname = newnameform.message.value.trim();
    console.log(newname);

    // method 1 
    // chatroomObj.updateName(newname);
    // newnameform.reset();

    // method 2 
    chatroomObj.updateName(newname)
        .then(()=>newnameform.reset())
        .catch(err=>console.log(err));

    updatemsg.innerText = `Your name was update to ${newname}`;
    setTimeout(()=>updatemsg.innerText='',3000);

    newnameform.name.placeholder = `username is ${newname}`;
    profilename.textContent = newname;

});








