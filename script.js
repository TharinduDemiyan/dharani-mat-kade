
// Dharani Mat Kade Website

// Smooth page navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Page navigation:', this.textContent);
    });
});

// WhatsApp order function
function orderProduct(productName) {

    const phoneNumber = "94771526583";

    const message = "ආයුබෝවන්! මට " +
        productName +
        " පිළිබඳ වැඩි විස්තර ලබාගැනීමට අවශ්‍යයි.";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}

console.log("Dharani Mat Kade Website Loaded!");
