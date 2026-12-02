let form = document.querySelector("form");
let phoneOutput = document.getElementById("phoneOutput");
let statusMessage = document.getElementById("statusMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();
    let phoneNumber = "";
    // LOOP FOR TEN DIGIT
    for (let i = 1; i <= 10; i++) {

        //this will get the value from each digit box on the bloody main scream
        let code = document.getElementById("digit" + i).value;

        if (code.length != 2) {
            phoneOutput.textContent = "ERROR";
            statusMessage.textContent =
                "INVALID INPUT";

            return;
        }
    }
}