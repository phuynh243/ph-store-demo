fetch("data/products.json")
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("products");

        data.products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product";

            card.innerHTML = `
                <h2>${product.name}</h2>
                <p>Dung lượng: ${product.storage}</p>
                <p>Màu sắc: ${product.color}</p>
                <p>Pin: ${product.battery}%</p>
                <p class="price">
                    ${product.price.toLocaleString("vi-VN")} đ
                </p>
                <button>Liên hệ mua</button>
            `;

            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error("Lỗi tải sản phẩm:", error);
    });