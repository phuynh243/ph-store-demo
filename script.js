fetch("data/products.json")
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("products");

        data.products.forEach(product => {
            const card = document.createElement("div");
            card.className = "product";

            if (product.image) {
                const img = document.createElement("img");
                img.src = product.image.replace(/^\/+/, "");
                img.alt = product.name;
                card.appendChild(img);
            }

            const name = document.createElement("h2");
            name.textContent = product.name;
            card.appendChild(name);

            const details = [
                `Dung lượng: ${product.storage}`,
                `Màu sắc: ${product.color}`,
                `Pin: ${product.battery}%`
            ];

            details.forEach(detail => {
                const p = document.createElement("p");
                p.textContent = detail;
                card.appendChild(p);
            });

            const price = document.createElement("p");
            price.className = "price";
            price.textContent =
                product.price.toLocaleString("vi-VN") + " đ";
            card.appendChild(price);

            const button = document.createElement("button");
            button.textContent = "Liên hệ mua";
            card.appendChild(button);

            container.appendChild(card);
        });
    })
    .catch(error => {
        console.error("Lỗi tải sản phẩm:", error);
    });