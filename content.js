const adSelectors = [
    '[id^="ad-"]',
    '[id^="ad_"]',
    '[class^="ad-"]',
    '[class^="ad_"]',
    '[id*="google_ads"]',
    '[id*="doubleclick"]',
    '[class*="sponsored"]',
    '[class*="adsbygoogle"]',
    'iframe[src*="ads"]',
    'ins.adsbygoogle',
    '.video-ads',
    '.ytp-ad-module',
    '.ytp-ad-overlay-container',
    '.ytp-ad-text-overlay',
    '#player-ads',
    '#masthead-ad',
    'ytd-ad-slot-renderer',
    'ytd-banner-promo-renderer',
    'ytd-promoted-sparkles-web-renderer',
    'ytd-display-ad-renderer',
    '.ytd-mealbar-promo-renderer'
];

function removeAds() {
    document.querySelectorAll(adSelectors.join(', ')).forEach(el => el.remove());

    // Skip YouTube video ads
    const skipBtn = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern');
    if (skipBtn) skipBtn.click();

    const video = document.querySelector('video');
    if (video && document.querySelector('.ad-showing')) {
        video.currentTime = video.duration || 0;
    }
}

removeAds();
const observer = new MutationObserver(removeAds);
observer.observe(document.body, { childList: true, subtree: true });
