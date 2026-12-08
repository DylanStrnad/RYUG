const discount_tiles = document.querySelectorAll(".discount-tile");
const discount_result = document.querySelector("#discount-result");

discount_tiles.forEach((tile) => {
    tile.addEventListener("click", () => {
        //generate random discount on click
        let discount = Math.floor(Math.random() * 96) + 5;
        tile.classList.add("selected")
        tile.textContent = discount + `% off`;
        discount_result.innerHTML = `You get <span id="reward"> ${discount}%</span> off on your next purchase!`;

        //disable tiles
        discount_tiles.forEach((tile) => {
            tile.disabled = true;
        });
    });
});
