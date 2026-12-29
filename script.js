// ==================================
// PRADESH TRAVELS
// WEBSITE FUNCTIONALITY
// ==================================


// ENTER YOUR WHATSAPP BUSINESS NUMBER HERE
// Use country code without + or spaces.
// Example: 919876543210

const WHATSAPP_NUMBER = "917019024635";


// CUSTOMER CONTACT DETAILS
// Replace these in index.html.


let selectedDestination = "";
let selectedVehicle = "";


// PAGE TRANSITION FUNCTION

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    nextPage.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// PAGE 1: AUTOMATIC INTRODUCTION

window.addEventListener("load", function() {

    setTimeout(function() {

        showPage("destinations");

    }, 2000);

});


// PAGE 2: DESTINATION SELECTION

const destinationCards = document.querySelectorAll(".destination-card");

const destinationNext = document.getElementById("destinationNext");


destinationCards.forEach(card => {

    card.addEventListener("click", function() {

        destinationCards.forEach(item => {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

        selectedDestination = this.dataset.destination;

        destinationNext.disabled = false;

    });

});


// MOVE TO TRANSPORT PAGE

destinationNext.addEventListener("click", function() {

    if (!selectedDestination) return;

    showPage("transport");

});


// PAGE 3: TRANSPORT SELECTION

const transportCards = document.querySelectorAll(".transport-card");

const transportNext = document.getElementById("transportNext");


transportCards.forEach(card => {

    card.addEventListener("click", function() {

        transportCards.forEach(item => {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

        selectedVehicle = this.dataset.vehicle;

        transportNext.disabled = false;

    });

});


// MOVE TO ENQUIRY PAGE

transportNext.addEventListener("click", function() {

    if (!selectedVehicle) return;


    document.getElementById("customerDestination").value =
        selectedDestination;

    document.getElementById("customerVehicle").value =
        selectedVehicle;


    const otherBox = document.getElementById("otherDestinationBox");

    const otherInput = document.getElementById("otherDestination");


    if (selectedDestination === "Others") {

        otherBox.classList.remove("hidden");

        otherInput.required = true;

    } else {

        otherBox.classList.add("hidden");

        otherInput.required = false;

        otherInput.value = "";

    }


    showPage("enquiry");

});


// PAGE 4: SEND WHATSAPP ENQUIRY

const enquiryForm = document.getElementById("enquiryForm");


enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name = document.getElementById("customerName").value.trim();

    let destination = selectedDestination;


    if (selectedDestination === "Others") {

        destination = document
            .getElementById("otherDestination")
            .value.trim();

    }


    if (!name || !destination || !selectedVehicle) {

        alert("Please complete all required details.");

        return;

    }


    const message =
        "Hello PRADESH TRAVELS!\n\n" +

        "I would like to enquire about a trip.\n\n" +

        "Name: " + name + "\n" +

        "Destination: " + destination + "\n" +

        "Vehicle: " + selectedVehicle + "\n\n" +

        "Please share the travel details.\n\n" +

        "Thank you!";


    const whatsappLink =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);


    // Open WhatsApp

    window.open(whatsappLink, "_blank");


    // Show final thank-you page

    showPage("thankyou");

});
