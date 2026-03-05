let accordions = document.querySelectorAll(".accordion");

accordions.forEach(function(acc) {
    acc.addEventListener("click", function() {

        let panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });
});