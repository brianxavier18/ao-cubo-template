// Adaptador reutilizável para campos editáveis (input/textarea e contenteditable/Lexical)
(function (global) {
  function getEditableContext(rawTarget) {
    if (!rawTarget || rawTarget.nodeType !== Node.ELEMENT_NODE) return null;
    if (rawTarget.closest && rawTarget.closest("code, pre")) return null;

    const isStandardInput =
      rawTarget.tagName === "TEXTAREA" ||
      (rawTarget.tagName === "INPUT" && ["text", "search", "email"].includes(rawTarget.type));

    if (isStandardInput) {
      return { type: "standard", root: rawTarget };
    }

    if (rawTarget.isContentEditable) {
      const richRoot = rawTarget.closest('[contenteditable="true"]') || rawTarget;
      return { type: "rich", root: richRoot };
    }

    return null;
  }

  function getTextNodeAtCaret(sel, root) {
    if (!sel || !root) return null;
    const node = sel.anchorNode;
    const offset = sel.anchorOffset;
    if (!node || !root.contains(node)) return null;

    if (node.nodeType === Node.TEXT_NODE) {
      return { node, offset };
    }

    if (node.nodeType === Node.ELEMENT_NODE && offset > 0) {
      let child = node.childNodes[offset - 1];
      while (child && child.nodeType !== Node.TEXT_NODE) {
        child = child.lastChild;
      }
      if (child && child.nodeType === Node.TEXT_NODE) {
        return { node: child, offset: child.nodeValue.length };
      }
    }
    return null;
  }

  function replaceSelectionInRichEditor(root, replacement) {
    let ok = false;
    try {
      ok = document.execCommand("insertText", false, replacement);
    } catch (_) {
      ok = false;
    }

    // Fallback para editores baseados em Lexical (WhatsApp Web) apenas quando insertText falha
    if (!ok) {
      try {
        const dt = new DataTransfer();
        dt.setData("text/plain", replacement);
        const pasteEvent = new ClipboardEvent("paste", {
          clipboardData: dt,
          bubbles: true,
          cancelable: true
        });
        root.dispatchEvent(pasteEvent);
      } catch (_) {
        return false;
      }
    }
    return true;
  }

  function replaceStandardRange(input, start, end, replacement) {
    const nextValue = input.value.slice(0, start) + replacement + input.value.slice(end);
    const nextPos = start + replacement.length;
    input.value = nextValue;
    if (typeof input.setSelectionRange === "function") {
      input.setSelectionRange(nextPos, nextPos);
    }
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return nextValue;
  }

  global.AoCuboEditable = {
    getEditableContext,
    getTextNodeAtCaret,
    replaceSelectionInRichEditor,
    replaceStandardRange
  };
})(typeof window !== "undefined" ? window : globalThis);
