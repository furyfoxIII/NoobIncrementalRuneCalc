(function () {
    document.addEventListener("DOMContentLoaded", function () {
        RS.SectionTabs.init();
        RS.Tabs.init();
        RS.RealmSelector.init();
        RS.OpeningRuneSelector.init();
        RS.PlayerInputs.init();
        RS.DropList.render();
        RS.EstimatePanel.init();
        RS.OpeningInfoPanel.showPlaceholder();
        RS.PrismPanel.init();
        RS.LevelingPanel.init();

        RS.AppState.onChange(function () {
            RS.SectionTabs.sync();
            RS.RealmSelector.sync();
            RS.OpeningRuneSelector.rebuild();
            RS.PlayerInputs.sync();
            RS.DropList.render();
            RS.PrismPanel.sync();
            RS.LevelingPanel.sync();
        });
    });
})();
