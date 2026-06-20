const copyTextToClipboard = async (value: string): Promise<void> => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const fallbackField = document.createElement('textarea');
  fallbackField.value = value;
  fallbackField.setAttribute('readonly', '');
  fallbackField.style.position = 'fixed';
  fallbackField.style.opacity = '0';
  fallbackField.style.pointerEvents = 'none';
  document.body.appendChild(fallbackField);
  fallbackField.select();
  fallbackField.setSelectionRange(0, fallbackField.value.length);

  const didCopy = document.execCommand('copy');
  document.body.removeChild(fallbackField);

  if (!didCopy) {
    throw new Error('Copy failed');
  }
};

export const initContactActions = (): (() => void) | null => {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-value]'));
  if (buttons.length === 0) return null;

  const controller = new AbortController();
  const { signal } = controller;
  const hideTimers = new Map<HTMLButtonElement, number>();

  const clearHideTimer = (button: HTMLButtonElement): void => {
    const timer = hideTimers.get(button);
    if (timer === undefined) return;

    window.clearTimeout(timer);
    hideTimers.delete(button);
  };

  const setCopiedState = (button: HTMLButtonElement, isCopied: boolean): void => {
    if (isCopied) {
      button.dataset.copied = 'true';
      return;
    }

    delete button.dataset.copied;
  };

  buttons.forEach((button) => {
    const value = button.dataset.copyValue ?? '';
    if (!value) return;

    button.addEventListener('click', () => {
      void (async () => {
        try {
          await copyTextToClipboard(value);
          setCopiedState(button, true);
          clearHideTimer(button);

          const timer = window.setTimeout(() => {
            hideTimers.delete(button);
            setCopiedState(button, false);
          }, 1800);

          hideTimers.set(button, timer);
        } catch {
          setCopiedState(button, false);
        }
      })();
    }, { signal });
  });

  return () => {
    hideTimers.forEach((timer) => {
      window.clearTimeout(timer);
    });
    hideTimers.clear();
    controller.abort();
  };
};