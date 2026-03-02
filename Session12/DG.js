let products = [
{id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
{id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
{id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true }
];

function displayProducts(products) {
    let table = document.createElement("table");
    table.border = "1";
    let headerRow = table.insertRow();
    let headers = ["ID", "Name", "Price", "Category", "In Stock"];
    headers.forEach(header => {
        let th = document.createElement("th");
        th.innerText = header;
        headerRow.appendChild(th);
    });
    products.forEach(product => {
        let row = table.insertRow();
        Object.values(product).forEach(value => {
            let cell = row.insertCell();
            cell.innerText = value;
        });
    });
    document.body.appendChild(table);
}
