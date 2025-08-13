const tshirt = document.getElementById('tshirt');
const colorSelect = document.getElementById('color');
const orderBtn = document.getElementById('orderBtn');

// Change T-shirt color (simple background simulation)
colorSelect.addEventListener('change', () => {
    tshirt.classList.add('stretch');
    setTimeout(() => tshirt.classList.remove('stretch'), 500);

    if (colorSelect.value === "black") {
        tshirt.style.filter = "brightness(0.2)";
    } else if (colorSelect.value === "red") {
        tshirt.style.filter = "hue-rotate(330deg) saturate(2)";
    } else if (colorSelect.value === "blue") {
        tshirt.style.filter = "hue-rotate(200deg) saturate(2)";
    } else {
        tshirt.style.filter = "none";
    }
});

// Order button action
orderBtn.addEventListener('click', () => {
    const size = document.getElementById('size').value;
    const design = document.getElementById('design').value;
    const color = colorSelect.value;

    alert(`Order Placed!\n\nT-shirt Details:\nColor: ${color}\nSize: ${size}\nDesign: ${design}`);
});
