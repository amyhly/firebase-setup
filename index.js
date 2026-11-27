  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
    import {  
        getDatabase,
        ref,
        child,
        get,
        push,
        set,
        onValue, 
        serverTimestamp
    } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyARe_Y0OgEJ7MYNCDoTKJypw9yZi-LvyT8",
    authDomain: "web3-humberdemo.firebaseapp.com",
    databaseURL: "https://web3-humberdemo-default-rtdb.firebaseio.com",
    projectId: "web3-humberdemo",
    storageBucket: "web3-humberdemo.firebasestorage.app",
    messagingSenderId: "129249237048",
    appId: "1:129249237048:web:a05003b9d3f0c78164aecd"
  };

  // Initialize Firebase
    const app = initializeApp(firebaseConfig);

    const database = getDatabase();

    const comments = ref(database, '/comments');

    console.log(comments);

    onValue(
        comments,
        (snapshot) => {

            let chat = document.getElementById("chat");

            chat.replaceChildren();
            
            snapshot.forEach((childSnapshot) => {

              const childKey = childSnapshot.key;
              const childData = childSnapshot.val();

              console.log(childData.name);

              chat.innerHTML += `<li>
                ${childData.name} - ${childData.comment}
                </li>`;

        });
    }
);

add.addEventListener("click", function(){

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    console.log(name.value);

    const newComment = push(comments);

    set(newComment, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()
    })
});