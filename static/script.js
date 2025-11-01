const tableBody = document.getElementById("products")
const currentPageEl = document.getElementById("currentpage");
const totalPagesEl = document.getElementById("totalpages");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const sortByEl = document.getElementById("sortby")

let currentPage = 1, totalPages;
let sortBy = "name";

async function fetchProducts(page=1) {
    const res = await fetch(`/products?page=${page}&sort=${sortBy}`);
    const data = await res.json();
    const { products, pageSize, total, current } = data;

    let innerHTML = "";
    products.forEach(row => {
        innerHTML += `<tr><td>${row.name}</td><td>${row.price}</td></tr>`
    })

    currentPage = current;
    totalPages = Math.floor(total / pageSize)

    currentPageEl.textContent = currentPage;
    totalPagesEl.textContent = totalPages;
    tableBody.innerHTML = innerHTML;
}

prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
        fetchProducts(currentPage - 1)
    }
})

nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
        fetchProducts(currentPage + 1)
    }
})

sortByEl.addEventListener("change", (e) => {
    sortBy = e.target.value;
    fetchProducts()
})

fetchProducts()