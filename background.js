/**
 * Extension: RTL Smart Aligner (Zhoobeen)
 * Developer: surezarsi@gmail.com
 * Description: Background script for custom context menu and selection styling.
 */

chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "rtl-align-ctx",
        title: "Fix it, Zhubin.",
        contexts: ["all"]
    });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
    if (info.menuItemId === "rtl-align-ctx") {
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            function: formatSelectedText
        });
    }
});

function formatSelectedText() {
    const rtlFonts = "'Cairo', 'Vazirmatn', 'Vazir', 'Tajawal', 'Tahoma', 'Segoe UI', sans-serif";
    const alignmentStyles = {
        direction: "rtl",
        textAlign: "right",
        fontFamily: rtlFonts
    };

    const currentSelection = window.getSelection();
    let targetElements = [];

    if (currentSelection.rangeCount > 0 && currentSelection.toString().trim().length > 0) {
        const range = currentSelection.getRangeAt(0);
        let ancestorNode = range.commonAncestorContainer;

        if (ancestorNode.nodeType === 3) {
            ancestorNode = ancestorNode.parentElement;
        }

        targetElements.push(ancestorNode);
    } else {
        targetElements.push(document.activeElement);
    }

    targetElements.forEach(element => {
        if (!element) return;

        element.style.direction = alignmentStyles.direction;
        element.style.textAlign = alignmentStyles.textAlign;
        element.style.fontFamily = alignmentStyles.fontFamily;

        element.style.setProperty("direction", "rtl", "important");
        element.style.setProperty("text-align", "right", "important");
        element.style.setProperty("font-family", rtlFonts, "important");

        const subNodes = element.querySelectorAll('p, div, li, span, h1, h2, h3, h4, h5, h6, td');
        subNodes.forEach(child => {
            child.style.direction = "rtl";
            child.style.textAlign = "right";
            child.style.fontFamily = rtlFonts;
        });
    });
}