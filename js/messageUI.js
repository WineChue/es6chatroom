export class MessageUI{

    constructor(ul){
        this.ul = ul 
    }

    // clear li 
    clearli(){
        this.ul.innerHTML = "";
    }

    // render li 
    renderli(dataobj){

        // console.log(dataobj); 

        const when = dateFns.formatDistance(dataobj.createdAt.toDate(),new Date(),{addSuffix:true}); 

        const html = `
                     <li class="list-group-item">
                        <span class="username">${dataobj.username}</span>
                        <span class="message">${dataobj.message}</span>
                        <div class="time">${when}</div>
                    </li>
        `;

        this.ul.innerHTML += html;

    }

    userinfo(data){

        console.log(data);

        const uid = data.uid;
        const email = data.email;
        const fullname = data.displayName; // 
        const photourl = data.photoURL;
        const createdtime = data.metadata.creationTime;

        // cdn 
        const formatteddate = dateFns.format(new Date(createdtime),"dd MMM yyyy");

        const html = `
        <li class="list-group-item"><img src="${photourl}" width = "50" alt = "Profile Picture" /></li>
        <li class="list-group-item">UID : ${uid}</li>
        <li class="list-group-item">Fullname : ${fullname}</li>
        <li class="list-group-item">Email : ${email}</li>
        <li class="list-group-item">createdAt : ${createdtime}</li>
        `;

        this.ul.innerHTML = html;


    }

}

//3CR 
// 17MU