function calculatePrice(productName, productPrice, discountPercentage) {
    let discountAmount = productPrice * (discountPercentage / 100);
    let finalPrice = productPrice - discountAmount;
    
    return "<h3>Product Name: " + productName + "</h3>" +
           "<p>Original Price: <span>" + productPrice + " EGP</span></p>" +
           "<p>Discount Percentage: <span>" + discountPercentage + "%</span></p>" +
           "<p>Final Price: <span class='final'>" + finalPrice + " EGP</span></p>";
}

let resultHTML = calculatePrice("Laptop", 25000, 10);

document.getElementById("Result").innerHTML = resultHTML;