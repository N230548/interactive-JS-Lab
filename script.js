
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

