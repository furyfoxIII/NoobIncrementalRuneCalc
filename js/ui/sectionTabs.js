(function () {
    window.RS = window.RS || {};

    var SectionTabs = {};

    SectionTabs.init = function () {
        var buttons = document.querySelectorAll(".section-tab-btn");
        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                var target = btn.getAttribute("data-section");
                RS.AppState.set({ activeSection: target });
            });
        });

        SectionTabs.sync();
    };

    SectionTabs.sync = function () {
        var active = RS.AppState.get().activeSection || "rune";

        document.querySelectorAll(".section-tab-btn").forEach(function (b) {
            b.classList.toggle("active", b.getAttribute("data-section") === active);
        });
        document.querySelectorAll(".app-section").forEach(function (s) {
            s.classList.toggle("active", s.id === "section-" + active);
        });

        var subTabs = document.getElementById("tabs");
        if (subTabs) subTabs.style.display = active === "rune" ? "" : "none";
    };

    RS.SectionTabs = SectionTabs;
})();
