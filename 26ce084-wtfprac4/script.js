
// ShopEase Online Store
// DOM Manipulation and Event Handling

// Variables
var cartCount = 0;
let cartItems = [];

// 1. Accessing elements using DOM methods

let heading = document.getElementById("searchMessage");

let products = document.getElementsByClassName("product");

let allButtons = document.getElementsByTagName("button");

let firstProduct = document.querySelector(".product");

let allProducts = document.querySelectorAll(".product");

// Display number of products in console
console.log("Total Products:", products.length);
console.log("Total Buttons:", allButtons.length);
console.log("First Product:", firstProduct);
console.log("All Products:", allProducts);


// 2. Adding products to cart using click event

function addToCart(name)
{
    cartCount++;

    cartItems.push(name);

    document.getElementById("cartMessage").innerHTML =
    cartItems.join(", ");

    document.getElementById("cartCount").innerHTML =
    "Total Items: " + cartCount;
}


// 3. Changing heading content

function changeHeading()
{
    document.querySelector("h2").innerHTML =
    "Welcome to ShopEase Shopping!";
}


// 4. Creating a new element

function addMessage()
{
    let newElement = document.createElement("p");

    newElement.innerHTML = "Thank you for visiting ShopEase!";

    newElement.id = "newMessage";

    document.getElementById("messageArea").appendChild(newElement);
}


// 5. Replacing an element

function replaceMessage()
{
    let oldElement = document.getElementById("messageArea");

    let newElement = document.createElement("div");

    newElement.className = "result";

    newElement.innerHTML = "Your message has been replaced.";

    oldElement.parentNode.replaceChild(newElement, oldElement);
}


// 6. Removing an element

function removeMessage()
{
    let element = document.getElementById("messageArea");

    if(element != null)
    {
        element.remove();
    }
}


// 7. Changing webpage theme

function changeTheme()
{
    document.body.classList.toggle("dark");
}


// 8. Search products using key events

let searchBox = document.getElementById("searchBox");

searchBox.addEventListener("keydown", function()
{
    document.getElementById("searchMessage").innerHTML =
    "You are typing...";
});

searchBox.addEventListener("keyup", function()
{
    let value = searchBox.value.toLowerCase();

    let found = false;

    for(let i = 0; i < products.length; i++)
    {
        let name = products[i].getElementsByTagName("h3")[0].innerHTML;

        if(name.toLowerCase().includes(value))
        {
            products[i].style.display = "block";
            found = true;
        }
        else
        {
            products[i].style.display = "none";
        }
    }

    if(found)
    {
        document.getElementById("searchMessage").innerHTML =
        "Product found.";
    }
    else
    {
        document.getElementById("searchMessage").innerHTML =
        "Product not found.";
    }
});


// 9. Image preview using change event

document.getElementById("imageSelect").addEventListener("change", function()
{
    let choice = this.value;
    let image = document.getElementById("previewImage");

    if(choice == "shoes")
    {
        image.src = "https://placehold.co/180x130?text=Shoes";
    }
    else if(choice == "watch")
    {
        image.src = "https://placehold.co/180x130?text=Watch";
    }
    else
    {
        image.src = "https://placehold.co/180x130?text=Bag";
    }
});


// 10. Form submission event

document.getElementById("productForm").addEventListener("submit", function(event)
{
    event.preventDefault();

    let name = document.getElementById("productName").value;
    let price = document.getElementById("productPrice").value;

    let newProduct = document.createElement("div");

    newProduct.className = "product";

    newProduct.innerHTML =
    "<h3>" + name + "</h3>" +
    "<p>Price: ₹" + price + "</p>";

    document.getElementById("newProducts").appendChild(newProduct);

    document.getElementById("productForm").reset();

    alert("Product added successfully!");
});


// 11. Mouseover and mouseout events

let eventArea = document.getElementById("eventMessage");

eventArea.addEventListener("mouseover", function()
{
    eventArea.style.color = "blue";

    eventArea.innerHTML = "Mouse is over this message!";
});

eventArea.addEventListener("mouseout", function()
{
    eventArea.style.color = "black";

    eventArea.innerHTML = "Mouse moved away!";
});


// 12. Double-click event

eventArea.addEventListener("dblclick", function()
{
    eventArea.innerHTML = "You double-clicked the message!";
});


// 13. Dynamic navigation messages

function showHome()
{
    alert("Welcome to ShopEase Home Page!");
}

function showProducts()
{
    document.querySelector(".products").scrollIntoView();

    alert("Our available products are displayed above.");
}
