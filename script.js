// 1. PAGE FUNCTION
function sendToWhatsApp() {
    const phoneNumber = "254793757451";
    
    // Get values from your repair form
    const name = document.getElementById('name')?.value || "Customer";
    const phoneModel = document.getElementById('phoneModel')?.value || "Not specified";
    const issue = document.getElementById('issue')?.value || "Not specified";

    const message = encodeURIComponent(
        `Hello VES Connections,\n\n` +
        `My Name: ${name}\n` +
        `Phone Model: ${phoneModel}\n` +
        `Issue: ${issue}\n\n` +
        `I would like to book a repair appointment.`
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// 2. PHONE SHOP FUNCTIONS
function orderPhone(model, price) {
    const phoneNumber = "254793757451"; 
    const message = encodeURIComponent(`Hello VES Connections, I'd like to order the ${model} at KSh ${price}.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// 3. ACCESSORIES FUNCTIONS
function orderAcc(item, price) {
    const phoneNumber = "254793757451"; 
    const message = encodeURIComponent(`Hello VES Connections, I want to buy the ${item} for KSh ${price}. Is it in stock?`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// 4. FILTERING LOGIC (Safely checks if elements exist first)
function filterPhones() {
    let input = document.getElementById('phoneSearch')?.value.toLowerCase();
    let cards = document.getElementsByClassName('phone-card');
    if (!input) return;

    for (let i = 0; i < cards.length; i++) {
        let title = cards[i].querySelector('h6').innerText.toLowerCase();
        cards[i].style.display = title.includes(input) ? "" : "none";
    }
}

function filterBrand(brand) {
    let cards = document.getElementsByClassName('phone-card');
    for (let i = 0; i < cards.length; i++) {
        let cardBrand = cards[i].getAttribute('data-brand');
        cards[i].style.display = (brand === 'All' || cardBrand === brand) ? "" : "none";
    }
}

function filterCat(category) {
    let cards = document.getElementsByClassName('acc-card');
    for (let i = 0; i < cards.length; i++) {
        let cardCat = cards[i].getAttribute('data-category');
        cards[i].style.display = (category === 'All' || cardCat === category) ? "" : "none";
    }
}