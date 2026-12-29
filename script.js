console.log("Campus Canteen Application Loaded!");
alert("Welcome to Campus Canteen");

function showVariables() {
    var food = "Veg Fried Rice";
    let quantity = 2;
    const price = 80;

    document.getElementById("variableOutput").innerHTML =
        "Food Item: " + food + "<br>" +
        "Quantity: " + quantity + "<br>" +
        "Price: ₹" + price + "<br>" +
        "Total: ₹" + (quantity * price);
}

let canteenName = "Campus Canteen";

function showScope() {
    var foodItem = "Chicken Biryani";

    if (true) {
        let quantity = 2;
        const price = 150;

        var result = "Quantity: " + quantity +
            "<br>Price: ₹" + price;
    }

    function displayOrder() {
        return "Food: " + foodItem;
    }

    document.getElementById("scopeOutput").innerHTML =
        "Canteen: " + canteenName + "<br>" +
        "Order: " + displayOrder() + "<br>" +
        result;
}

function calculateBill() {
    let foodPrice = 150;
    let quantity = 2;
    let total = foodPrice * quantity;

    document.getElementById("functionOutput").innerHTML =
        "Food: Chicken Biryani<br>" +
        "Price: ₹" + foodPrice + "<br>" +
        "Quantity: " + quantity + "<br>" +
        "Total Bill: ₹" + total;
}

const showFoodDetails = function() {
    let foodName = "Masala Dosa";
    let price = 60;

    document.getElementById("expressionOutput").innerHTML =
        "Food Item: " + foodName + "<br>" +
        "Price: ₹" + price;
};

const calculateDiscount = (amount) => {
    return amount * 0.10;
};

function showDiscount() {
    let orderAmount = 200;
    let discount = calculateDiscount(orderAmount);
    let finalAmount = orderAmount - discount;

    document.getElementById("arrowOutput").innerHTML =
        "Order Amount: ₹" + orderAmount + "<br>" +
        "Discount: ₹" + discount + "<br>" +
        "Final Amount: ₹" + finalAmount;
}

document.getElementById("anonymousBtn").addEventListener("click", function() {
    let food = "Chicken Biryani";
    let price = 150;

    document.getElementById("anonymousOutput").innerHTML =
        "Today's Special: " + food + "<br>" +
        "Price: ₹" + price;
});

(function() {
    let message = "Welcome to Campus Canteen!";
    document.getElementById("iifeOutput").innerHTML = message;
})();

function showCanteen() {
    document.getElementById("functionTypesOutput").innerHTML +=
        "1. Welcome to Campus Canteen!<br>";
}

function showFood(food, price) {
    document.getElementById("functionTypesOutput").innerHTML +=
        "2. Food: " + food + ", Price: ₹" + price + "<br>";
}

function calculateTotal(price, quantity) {
    return price * quantity;
}

function getFoodName() {
    return "Veg Fried Rice";
}

function showFunctionTypes() {
    document.getElementById("functionTypesOutput").innerHTML = "";

    showCanteen();
    showFood("Chicken Biryani", 150);

    let total = calculateTotal(80, 2);

    document.getElementById("functionTypesOutput").innerHTML +=
        "3. Total Bill: ₹" + total + "<br>" +
        "4. Selected Food: " + getFoodName();
}

const mouseTestBtn = document.getElementById("mouseTestBtn");
const mouseOutput = document.getElementById("mouseOutput");

["click", "dblclick", "mouseover", "mouseout", "mousedown", "mouseup", "mousemove"].forEach(function(eventName) {
    mouseTestBtn.addEventListener(eventName, function() {
        mouseOutput.textContent = "Mouse Event: " + eventName;
    });
});

const keyboardTestBtn = document.getElementById("keyboardTestBtn");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardTestBtn.addEventListener("click", function() {
    keyboardOutput.textContent = "Press any key on your keyboard.";
});

document.addEventListener("keydown", function(event) {
    keyboardOutput.textContent = "Key Down: " + event.key;
});

document.addEventListener("keyup", function(event) {
    keyboardOutput.textContent = "Key Up: " + event.key;
});

const formTestBtn = document.getElementById("formTestBtn");
const formOutput = document.getElementById("formOutput");

formTestBtn.addEventListener("click", function() {
    formOutput.innerHTML = `
        <form id="customerForm">
            <label>Name:</label>
            <input type="text" id="customerName" required>
            <button type="submit">Submit</button>
            <p id="formEventStatus"></p>
        </form>
    `;

    const customerForm = document.getElementById("customerForm");
    const customerName = document.getElementById("customerName");
    const formEventStatus = document.getElementById("formEventStatus");

    customerName.addEventListener("input", function() {
        formEventStatus.textContent = "Input Event: " + customerName.value;
    });

    customerName.addEventListener("change", function() {
        formEventStatus.textContent = "Change Event: " + customerName.value;
    });

    customerName.addEventListener("focus", function() {
        formEventStatus.textContent = "Input field focused.";
    });

    customerName.addEventListener("blur", function() {
        formEventStatus.textContent = "Input field lost focus.";
    });

    customerForm.addEventListener("submit", function(event) {
        event.preventDefault();
        formEventStatus.textContent =
            "Form Submitted. Welcome " + customerName.value;
    });
});

const windowTestBtn = document.getElementById("windowTestBtn");
const windowOutput = document.getElementById("windowOutput");

windowTestBtn.addEventListener("click", function() {
    windowOutput.textContent =
        "Resize or scroll the browser to test window events.";
});

window.addEventListener("load", function() {
    windowOutput.textContent = "Window Load Event Triggered.";
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded");
});

window.addEventListener("resize", function() {
    windowOutput.textContent =
        "Window Resize Event: " + window.innerWidth + "px wide";
});

window.addEventListener("scroll", function() {
    windowOutput.textContent =
        "Window Scroll Event: " + Math.round(window.scrollY) + "px";
});

const triggerBox = document.querySelector("#triggers .demo-box");

triggerBox.innerHTML = `
    <h3>Event Handling Demonstration</h3>
    <button onclick="showTriggerMessage()">Inline Event</button>
    <button id="propertyBtn">DOM Event Property</button>
    <button id="listenerBtn">Add Event Listener</button>
    <button id="removeListenerBtn">Remove Event Listener</button>
    <button id="programmaticBtn">Programmatic Click</button>
    <button id="customEventBtn">Custom Event</button>
    <p id="triggerOutput"></p>
`;

function showTriggerMessage() {
    document.getElementById("triggerOutput").textContent =
        "Inline Event Handling Executed.";
}

const triggerOutput = document.getElementById("triggerOutput");
const propertyBtn = document.getElementById("propertyBtn");
const listenerBtn = document.getElementById("listenerBtn");
const removeListenerBtn = document.getElementById("removeListenerBtn");
const programmaticBtn = document.getElementById("programmaticBtn");
const customEventBtn = document.getElementById("customEventBtn");

propertyBtn.onclick = function() {
    triggerOutput.textContent = "DOM Event Property Executed.";
};

function listenerMessage() {
    triggerOutput.textContent = "Event Listener Executed.";
}

listenerBtn.addEventListener("click", listenerMessage);

removeListenerBtn.addEventListener("click", function() {
    listenerBtn.removeEventListener("click", listenerMessage);
    triggerOutput.textContent = "Event Listener Removed.";
});

programmaticBtn.addEventListener("click", function() {
    propertyBtn.click();
});

document.addEventListener("canteenOrder", function(event) {
    triggerOutput.textContent =
        "Custom Event Executed: " + event.detail.message;
});

customEventBtn.addEventListener("click", function() {
    const orderEvent = new CustomEvent("canteenOrder", {
        detail: {
            message: "Welcome to Campus Canteen!"
        }
    });

    document.dispatchEvent(orderEvent);
});

document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
    let answer = confirm("Would you like to continue with your order?");

    document.getElementById("popupOutput").textContent =
        answer ? "You selected OK." : "You selected Cancel.";
});

document.getElementById("promptBtn").addEventListener("click", function() {
    let name = prompt("Please enter your name:");

    document.getElementById("popupOutput").textContent =
        name && name.trim() !== ""
            ? "Welcome, " + name + "!"
            : "No name entered.";
});

const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let cart = [];

const foodMenu = document.getElementById("foodMenu");
const cartItems = document.getElementById("cartItems");

function displayFoodMenu() {
    foodMenu.innerHTML = "";

    foodItems.forEach(function(food) {
        const foodCard = document.createElement("div");

        foodCard.className = "food-card";
        foodCard.innerHTML = `
            <h3>${food.name}</h3>
            <p>Price: ₹${food.price}</p>
            <button data-food-id="${food.id}">Add to Cart</button>
        `;

        foodMenu.appendChild(foodCard);
    });

    if (typeof VanillaTilt !== "undefined") {
       VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 15,
    speed: 600,
    glare: true,
    "max-glare": 0.3,
    scale: 1.05,
    gyroscope: false
});
    } else {
        console.log("Vanilla Tilt library not loaded");
    }
}


foodMenu.addEventListener("click", function(event) {
    const foodId = Number(event.target.dataset.foodId);

    if (!foodId) {
        return;
    }

    const selectedFood = foodItems.find(function(food) {
        return food.id === foodId;
    });

    const existingItem = cart.find(function(item) {
        return item.id === foodId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedFood,
            quantity: 1
        });
    }

    updateCart();
});

function updateCart() {
    cartItems.innerHTML = "";

    cart.forEach(function(item) {
        const cartRow = document.createElement("div");

        cartRow.className = "cart-item";
        cartRow.innerHTML = `
            <p>
                ${item.name} - ₹${item.price}
                <button data-action="decrease" data-id="${item.id}">-</button>
                ${item.quantity}
                <button data-action="increase" data-id="${item.id}">+</button>
                <button data-action="remove" data-id="${item.id}">Remove</button>
            </p>
        `;

        cartItems.appendChild(cartRow);
    });

    let subtotal = cart.reduce(function(total, item) {
        return total + item.price * item.quantity;
    }, 0);

    let gst = subtotal * 0.05;
    let discount = calculateDiscount(subtotal);
    let finalBill = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        "Subtotal: ₹" + subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        "GST (5%): ₹" + gst.toFixed(2);

    document.getElementById("discount").textContent =
        "Discount (10%): ₹" + discount.toFixed(2);

    document.getElementById("finalBill").textContent =
        "Final Bill: ₹" + finalBill.toFixed(2);
}

cartItems.addEventListener("click", function(event) {
    const action = event.target.dataset.action;
    const itemId = Number(event.target.dataset.id);

    if (!action || !itemId) {
        return;
    }

    const selectedItem = cart.find(function(item) {
        return item.id === itemId;
    });

    if (!selectedItem) {
        return;
    }

    if (action === "increase") {
        selectedItem.quantity++;
    }

    if (action === "decrease") {
        selectedItem.quantity--;

        if (selectedItem.quantity <= 0) {
            cart = cart.filter(function(item) {
                return item.id !== itemId;
            });
        }
    }

    if (action === "remove") {
        cart = cart.filter(function(item) {
            return item.id !== itemId;
        });
    }

    updateCart();
});

document.getElementById("placeOrderBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items first.");
        return;
    }

    const confirmation = confirm("Are you sure you want to place your order?");

    if (!confirmation) {
        return;
    }

    const customer = prompt("Please enter your name:");

    if (!customer || customer.trim() === "") {
        alert("Please enter your name to complete the order.");
        return;
    }

    alert("Thank you " + customer + "! Your order has been placed successfully.");

    cart = [];
    updateCart();
});

displayFoodMenu();
updateCart();  

const typingText = document.getElementById("typingText");

if (typingText && typeof Typewriter !== "undefined") {
    const writer = new Typewriter(typingText, {
        loop: true,
        delay: 50
    });

    writer
        .typeString("Fresh Food, Happy Campus!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Your Favourite Food, All in One Place!")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Delicious Moments Start Here!")
        .pauseFor(1500)
        .start();
}
AOS.init({
    duration: 1000,
    once: true,
    offset: 150,
    easing: "ease-in-out",
    mirror: false,
    disable: false
});
window.addEventListener("load", function() {
    Particles.init({
        selector: ".background",
        maxParticles: 50,
        sizeVariations: 3,
        speed: 0.4,
        color: ["#95664C", "#C58B65", "#49352C"],
        minDistance: 120,
        connectParticles: true
    });
});