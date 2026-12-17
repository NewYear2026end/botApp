const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();


function openPage(page) {

    const pages = [
        "home",
        "monitor",
        "games",
        "settings"
    ];

    pages.forEach(id => {
        document.getElementById(id)
            .classList.add("hidden");
    });

    document.getElementById(page)
        .classList.remove("hidden");
}


function refreshMonitor() {

    document.getElementById("battery").textContent = "87%";
    document.getElementById("cpu").textContent = "23%";
    document.getElementById("ram").textContent = "62%";
    document.getElementById("temperature").textContent = "— °C";

    if (tg.showAlert) {
        tg.showAlert(
            "Пока отображаются демонстрационные данные."
        );
    }
}


function showComingSoon() {

    if (tg.showAlert) {
        tg.showAlert("Эта функция пока разрабатывается!");
    }
}