chrome.runtime.onInstalled.addListener(() => {
    const adDomains = [
        "doubleclick.net",
        "googlesyndication.com",
        "googleadservices.com",
        "adservice.google.com",
        "pagead2.googlesyndication.com",
        "ads.youtube.com",
        "adnxs.com",
        "adsrvr.org",
        "amazon-adsystem.com",
        "facebook.com/tr",
        "ad.doubleclick.net",
        "moatads.com",
        "outbrain.com",
        "taboola.com",
        "zedo.com",
        "pubmatic.com",
        "openx.net",
        "rubiconproject.com",
        "criteo.com",
        "scorecardresearch.com",
        "ads.youtube.com"
    ];

    const rules = adDomains.map((domain, index) => ({
        id: index + 1,
        priority: 1,
        action: { type: "block" },
        condition: {
            urlFilter: `||${domain}`,
            resourceTypes: ["script", "image", "sub_frame", "xmlhttprequest"]
        }
    }));

    chrome.declarativeNetRequest.updateDynamicRules({
        addRules: rules,
        removeRuleIds: rules.map(r => r.id)
    });
});
