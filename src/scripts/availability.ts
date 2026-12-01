const checkButton = document.querySelector<HTMLButtonElement>('[data-check-availability]');
if (checkButton) {
  const status = document.querySelector<HTMLElement>('[data-availability-status]')!;
  const help = document.querySelector<HTMLElement>('[data-availability-help]')!;
  const skip = document.querySelector<HTMLElement>('[data-availability-skip]')!;
  const ja = document.documentElement.lang === 'ja';
  let timer: ReturnType<typeof setTimeout>;
  function ready() {
    clearTimeout(timer);
    checkButton!.disabled = false;
    status.textContent = ja ? 'このページで Viwelta を使用できます' : 'Viwelta is available on this page';
    help.textContent = ja ? 'Viwelta から応答がありました。次は Safari のページメニューから実際に開き、画面が表示されることを確認しましょう。' : 'Viwelta responded. Next, open it from Safari’s Page Menu and check that its screen appears.';
    skip.hidden = false;
  }
  function check() {
    clearTimeout(timer);
    delete document.documentElement.dataset.viweltaAvailable;
    checkButton!.disabled = true;
    skip.hidden = true;
    status.textContent = ja ? 'このページで Viwelta を使えるか確認しています…' : 'Checking Viwelta on this page…';
    help.textContent = ja ? 'データは追加しません。' : 'No data will be added.';
    timer = setTimeout(() => {
      checkButton!.disabled = false;
      status.textContent = ja ? 'このページで Viwelta の動作を確認できません' : 'Viwelta could not be confirmed on this page';
      help.textContent = ja ? '下の手順で有効化とアクセス許可を確認してください。設定が済んだら「もう一度確認する」を押します。' : 'Check activation and website access using the steps below, then choose Check again.';
    }, 2500);
    document.dispatchEvent(new CustomEvent('viwelta:check'));
  }
  document.addEventListener('viwelta:ready', ready);
  checkButton.addEventListener('click', check);
  document.querySelector('[data-reload-availability]')?.addEventListener('click', () => location.reload());
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();
}
