// I am genuinely so fkn tired, when I started making this only god and I knew how it worked, after this is done, only god will, holy shit
// REMEMBER this was pulled from my travel laptop and was coded between 11/28-11/30, it may need some work and may have poor references
// it also seems to crash the web browser alot due to something with the for loop, so I am not fully sure of what its tracking is but it also might just be my goofy ahh browser

let form = document.querySelector("form");
let phoneOutput = document.getElementById("phoneOutput");
let statusMessage = document.getElementById("statusMessage");

form.addEventListener("submit", function(e) {

    e.preventDefault();
    let phoneNumber = "";
    // LOOP FOR TEN DIGIT
    for (let i = 1; i <= 10; i++) {

        //bloody main
        let code = document.getElementById("digit" + i).value;
        if (code.length != 2) {
            phoneOutput.textContent = "ERROR";
            statusMessage.textContent =
                "INVALID INPUT";

            return;
        }

        let asciiCode = Number(code);
        if (asciiCode < 48 || asciiCode > 57) {

            phoneOutput.textContent = "ERROR";
            statusMessage.textContent =
                "INVALID INPUT";

            return;
        }

        let digit = String.fromCharCode(asciiCode);
        phoneNumber = phoneNumber + digit;




    }

// disp
    phoneOutput.textContent = phoneNumber;
    statusMessage.textContent = "INPUT RECIEVED";
});
//endfirst


form.addEventListener("reset", function() {

    phoneOutput.textContent = "AWAITING INPUT";
    statusMessage.textContent = "NOT RECEIVED";

});
//endsecond

function openTable() {
    document.getElementById("asciiTable").showModal();
}

function closeTable() {
    document.getElementById("asciiTable").close();
}
//endthird

// appears to be fully working