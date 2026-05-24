const chatBox = document.getElementById("chatBox");

function addMessage(text, type){

    const div = document.createElement("div");

    div.classList.add("message", type);

    div.textContent = text;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage(){

    const input = document.getElementById("userInput");

    const text = input.value.trim();

    if(!text) return;

    addMessage(text,"user");

    input.value = "";

    try{

        const response = await fetch("/api/chat",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                message:text
            })
        });

        const data = await response.json();

        addMessage(data.reply,"ai");

    }catch(error){

        addMessage(
            "حدث خطأ أثناء الاتصال بالسيرفر",
            "ai"
        );

        console.error(error);
    }
}