import{auth,provider} from "./firebaseconfig.js";
import {createUserWithEmailAndPassword,
     signInWithEmailAndPassword,
     signOut,
     updateProfile,
     sendPasswordResetEmail ,
     signInWithPopup,
     onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js';

export class Authorize{

    constructor(){
        this.defaultprofileimg = "https://www.gimp.org/images/frontpage/wilber-big.png";

        console.log(window.location.pathname);
        console.log(window.location.pathname.replace(/\/[^/]*$/,"/"));
        console.log(window.location.pathname.replace(/[^/]*$/,""));

        // ^ start with 
        //$ end with 
        //* quantifier 0 or more 
        //*$ quantifier + end 
    }

    //helper to redirect relative to current directory
    redirectTo(page){
        const base = window.location.pathname.replace(/\/[^/]*$/,"/");
        window.location.href = base + page;
    }


    //Register user with email & password
    async registerUser(fullname,email,password){

        try{

            const userCredential = await createUserWithEmailAndPassword(auth,email,password);
            const user = userCredential.user;

            //Update user profile 
            await updateProfile(user,{
                displayName:fullname,
                photoURL:this.defaultprofileimg
            });

            //Save username locally
            this.setLocalName(user);

            //Redirect to index
            // window.location.href = "../index.html";
            this.redirectTo("index.html");

        }catch(err){
            console.log("Error registerin users: ",err);
            window.alert(err.message);
        }
    }

    //Login user with email & password
    async loginUser(email,password){

        try{

            const userCredential = await signInWithEmailAndPassword(auth,email,password);
            const user = userCredential.user;

            //set name to 
            this.setLocalName(user);

             //Redirect to index
            // window.location.href = "../index.html";
            this.redirectTo("index.html");

        }catch(err){
            console.log("Error while login : ",err);
            window.alert(err.message);
        }
    }

    //Logout user 
    async logoutUser(){

        try{
            await signOut(auth);

            //unset name from lovalstorage
            this.unsetLocalName();

             //Redirect to index
            // window.location.href = "../signin.html";
            this.redirectTo("signin.html");

        }catch(err){
            console.log("Error while logout : ",err);
            window.alert(err.message);
        }
    }


    //Reset password
    async resetPassword(email,msgElement){

         try{
            await sendPasswordResetEmail(auth,email);

            msgElement.textContent = "Password Reset Send ! Please check your email box..."
            msgElement.style.color = "green";
            msgElement.style.fontSize = "11px";

        }catch(err){
            console.log("Error while reset password : ",err);
            window.alert(err.message);
            
            msgElement.textContent = `Error :${err.message}`;
            msgElement.style.color = "red";
            msgElement.style.fontSize = "11px";
        }
    }

    //google Login
    async googleLogin(){

        try{
            const result = await signInWithPopup(auth,provider);

            //set name from lovalstorage
            this.setLocalName(result.user);

             //Redirect to index
            // window.location.href = "../index.html";
            this.redirectTo("index.html");

        }catch(err){
            console.log("Error while Google sign-in : ",err);
            window.alert(err.message);
        }
    }

    // Checked if user is logged in
    isLoggedIn(){
        onAuthStateChanged(auth,(user)=>{
            if(!user){
                 //Redirect to index
                // window.location.href = "../signin.html";
                this.redirectTo("signin.html");
            }
        });
    }


    // Get current user
    getUser(callback){
        onAuthStateChanged(auth,(user)=>{
            if (user) callback(user);
        });
    }

    //Local storage helper methods 
    setLocalName(userdata){
        localStorage.setItem("username", userdata.displayName || "Guest");
    }

    unsetLocalName(){
        localStorage.removeItem("username");
    }


}