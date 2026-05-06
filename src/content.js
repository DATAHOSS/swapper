(() => {
  const MESSAGE_TYPE = "facebook-text-swapper:swap";

  function isVisible(element) {
    if (!element) {
      return false;
    }

    const rect = element.getBoundingClientRect();
    const style = window.getComputedStyle(element);
    return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
  }

  function normalizeText(text) {
    return (text || "").replace(/\u00a0/g, " ").trim();
  }

  function findSearchBox() {
    const candidates = [
      ...document.querySelectorAll('input[type="search"], input[role="combobox"], input[aria-label*="Search" i], input[placeholder*="Search" i], [contenteditable="true"][aria-label*="Search" i]')
    ];

    return candidates.find((element) => {
      const label = `${element.getAttribute("aria-label") || ""} ${element.getAttribute("placeholder") || ""}`.toLowerCase();
      return isVisible(element) && label.includes("search");
    });
  }

  function findStatusComposer() {
    const dialogs = [...document.querySelectorAll('[role="dialog"], [aria-modal="true"]')].filter(isVisible);
    const scopes = dialogs.length ? dialogs : [document];
    const composerLabels = [
      "what's on your mind",
      "create a public post",
      "write something",
      "post text"
    ];

    for (const scope of scopes) {
      const editables = [...scope.querySelectorAll('[contenteditable="true"][role="textbox"], [contenteditable="true"]')].filter(isVisible);
      const match = editables.find((element) => {
        const label = `${element.getAttribute("aria-label") || ""} ${element.getAttribute("data-lexical-editor") || ""} ${element.textContent || ""}`.toLowerCase();
        return composerLabels.some((needle) => label.includes(needle)) || element.getAttribute("data-lexical-editor") === "true";
      });

      if (match) {
        return match;
      }
    }

    return null;
  }

  function getText(element) {
    if ("value" in element) {
      return element.value;
    }

    return normalizeText(element.innerText || element.textContent);
  }

  function setNativeValue(input, value) {
    const prototype = Object.getPrototypeOf(input);
    const descriptor = Object.getOwnPropertyDescriptor(prototype, "value");

    if (descriptor?.set) {
      descriptor.set.call(input, value);
    } else {
      input.value = value;
    }
  }

  function replaceEditableText(element, value) {
    element.focus();
    document.execCommand("selectAll", false, null);
    document.execCommand("insertText", false, value);
    element.dispatchEvent(new InputEvent("input", {
      bubbles: true,
      cancelable: true,
      data: value,
      inputType: "insertText"
    }));
  }

  function setText(element, value) {
    element.focus();

    if ("value" in element) {
      setNativeValue(element, value);
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }

    replaceEditableText(element, value);
  }

  function toast(message, isError = false) {
    const existing = document.getElementById("facebook-text-swapper-toast");
    existing?.remove();

    const node = document.createElement("div");
    node.id = "facebook-text-swapper-toast";
    node.textContent = message;
    node.style.cssText = [
      "position:fixed",
      "z-index:2147483647",
      "right:16px",
      "bottom:16px",
      "max-width:320px",
      "padding:10px 12px",
      "border-radius:8px",
      "background:" + (isError ? "#b3261e" : "#1877f2"),
      "color:#fff",
      "font:13px/1.4 system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif",
      "box-shadow:0 8px 30px rgba(0,0,0,.22)"
    ].join(";");

    document.documentElement.appendChild(node);
    window.setTimeout(() => node.remove(), 2800);
  }

  function swapText() {
    const searchBox = findSearchBox();
    const statusComposer = findStatusComposer();

    if (!searchBox || !statusComposer) {
      toast("Open a Facebook status composer, then click the extension again.", true);
      return;
    }

    const searchText = getText(searchBox);
    const statusText = getText(statusComposer);

    setText(searchBox, statusText);
    setText(statusComposer, searchText);
    toast("Facebook search and status text swapped.");
  }

  if (!window.__facebookTextSwapperInstalled) {
    window.__facebookTextSwapperInstalled = true;
    chrome.runtime.onMessage.addListener((message) => {
      if (message?.type === MESSAGE_TYPE) {
        swapText();
      }
    });
  }
})();
