const home = document.getElementById("home");
const calculatorSection = document.getElementById("calculatorSection");
const productSection = document.getElementById("productSection");

const calcBtn = document.getElementById("calcBtn");
const productBtn = document.getElementById("productBtn");
const backBtns = document.querySelectorAll(".backBtn");

/* Navigation */
calcBtn.addEventListener("click", () => {
    home.style.display = "none";
    calculatorSection.classList.add("active");
});

productBtn.addEventListener("click", () => {
    home.style.display = "none";
    productSection.classList.add("active");
    loadProducts();
});

backBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        calculatorSection.classList.remove("active");
        productSection.classList.remove("active");
        home.style.display = "flex";
    });
});

/* Calculator Logic */
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;

        if (value === "C") {
            display.value = "";
        } else if (value === "Del") {
            display.value = display.value.slice(0, -1);
        } else if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        } else {
            display.value += value;
        }
    });
});

/* Fetch Products */
function loadProducts() {
    const container = document.getElementById("product-container");
    const errorMessage = document.getElementById("error-message");

    container.innerHTML = "";
    errorMessage.textContent = "";

    fetch("https://fakestoreapi.com/products")
        .then(response => response.json())
        .then(data => {
            data.forEach(product => {
                const card = document.createElement("div");
                card.classList.add("product");

                const title = document.createElement("h5");
                title.textContent = product.title;

                const img = document.createElement("img");
                img.src = product.image;

                card.appendChild(img);
                card.appendChild(title);
                container.appendChild(card);
            });
        })
        .catch(() => {
            errorMessage.textContent = "Failed to load products!";
        });
}
