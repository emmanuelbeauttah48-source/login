document.querySelectorAll(".toggle-password").forEach(icon => {
    icon.addEventListener("click", () => {
        const input = icon.previousElementSibling.previousElementSibling;
        input.type = input.type === "password" ? "text" : "password";
    });
});

document.querySelectorAll(".loading-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
        e.preventDefault();
        btn.classList.add("loading");

        setTimeout(() => {
            btn.classList.remove("loading");
            alert("Action completed!");
        }, 2000);
    });
});

document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        let valid = true;

        form.querySelectorAll("input").forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
                input.style.border = "2px solid red";
            } else {
                input.style.border = "none";
            }
        });

        if (valid) {
            alert("Form submitted successfully!");
        }
    });
});