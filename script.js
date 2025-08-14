// ==UserScript==
// @name         VieON Ad Skipper
// @namespace    https://github.com/Ensif-Dev/
// @version      1.0.0
// @description  Hide and skip ads on VieON player
// @author       You
// @match        *://vieon.vn/*
// @grant        none
// ==/UserScript==

(function() {
    "use strict";

    const adSelectors = [
        "#ADS_CONTAINER",
        ".Ads_adsSlot__HHDHe",
        'video[title="Advertisement"]',
        'iframe[title="Advertisement"]'
    ];

    function removeAds() {
        adSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                console.log("[VieON Ad Skipper] Removing:", selector);
                el.remove();
            });
        });
    }

    function skipAds() {
        const player = document.querySelector("#VIE_PLAYER");
        if (player && player.paused) {
            console.log("[VieON Ad Skipper] Trying to resume main content...");
            player.play().catch(err => console.warn("[VieON Ad Skipper] Play failed:", err));
        }

        // Fake ad complete event if player API exists
        if (window.VieON && window.VieON.player && typeof window.VieON.player.onAdComplete === "function") {
            console.log("[VieON Ad Skipper] Triggering ad complete...");
            try {
                window.VieON.player.onAdComplete();
            } catch (e) {
                console.warn("[VieON Ad Skipper] Failed to call onAdComplete:", e);
            }
        }
    }

    // Initial run
    removeAds();
    skipAds();

    // Keep checking every 2s
    setInterval(() => {
        removeAds();
        skipAds();
    }, 2000);
})();
