
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {

    document.documentElement.dataset.theme = theme;

    if (theme === "dark") {
        themeToggle.innerHTML = "☀️ Light Mode";
    } else {
        themeToggle.innerHTML = "🌙 Dark Mode";
    }

    localStorage.setItem("campus-theme", theme);
}

// Start in LIGHT mode for testing
setTheme("light");

themeToggle.addEventListener("click", function () {

    const currentTheme =
        document.documentElement.dataset.theme;

    if (currentTheme === "light") {
        setTheme("dark");
    } else {
        setTheme("light");
    }

});
