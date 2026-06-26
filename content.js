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
    'ins.adsbygoogle'
];

document.querySelectorAll(adSelectors.join(', ')).forEach(el => el.remove());
