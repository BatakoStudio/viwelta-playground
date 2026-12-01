import type {Course} from './courses';

export const createShortcutCourse: Course = {
  id: 'create-shortcut', icon: '+',
  title: ['Create a shortcut', 'ショートカットを登録する'],
  description: ['Register a page button and try your new shortcut.', 'ページのボタンを登録して、作ったショートカットで操作してみましょう。'],
  minutes: 6,
  buttons: ['Show answer — no demo data needed', '「答えを開く」ボタン。デモデータの追加は不要です'],
  doc: 'shortcuts',
  steps: [
    {
      title: ['Try the button you will register', '登録するボタンを試す'],
      context: ['You will create a shortcut yourself. The practice button stays above these instructions.', '今回は自分でショートカットを登録します。操作対象のボタンは、この手順の上に表示されています。'],
      instructions: [
        ['Tap Show answer in the practice area above. Check that an answer appears below the button.', '上の練習欄にある「答えを開く」をタップし、ボタンの下に答えが表示されることを確認します。'],
        ['Tap it again to close the answer. This is the page button you will register, not a button in Viwelta.', 'もう一度押して答えを閉じます。これから登録するのは、この Web ページ側のボタンです。']
      ],
      result: ['The page button opens and closes the answer.', 'ページ側のボタンで答えを開いたり閉じたりできれば、次へ進みます。'],
      help: ['If Viwelta covers the target, tap its panel to reveal its controls and close it with ×.', 'Viwelta が対象に重なっていたら、パネルをタップして操作アイコンを表示し、「×」で閉じます。'],
      reference: {doc: 'shortcuts', label: ['Page-element shortcuts', 'ページ要素のショートカット']}
    },
    {
      title: ['Select the button and save a shortcut', 'ボタンを選んで登録する'],
      context: ['Read all the actions before starting. While selecting a target, finish the selection and save before returning to this guide.', '先に手順を最後まで読んでから操作します。対象の選択中は、この案内に戻らず、選択と保存まで続けてください。'],
      instructions: [
        ['Open Safari’s Page Menu → Viwelta → Shortcut.', 'Safari のページメニュー →「Viwelta」→「ショートカット」を開きます。'],
        ['Tap the panel to make it active, then tap the adjustment icon and open Settings → Buttons.', 'パネルをタップしてアクティブにし、調整アイコンから「設定」→「ボタン」を開きます。'],
        ['Choose Add shortcut, then choose Page element as its action.', '「ショートカットを追加」を押し、動作の種類に「ページの要素」を選びます。'],
        ['Choose Select target. On the webpage, tap the Show answer button in the practice area. Select the button itself, not this guide or the surrounding box.', '「対象を選択」を押し、Web ページ上の練習欄にある「答えを開く」ボタン自体をタップします。この案内や、ボタンを囲む枠は選びません。'],
        ['Finish the target-selection confirmation shown by Viwelta and return to the shortcut editor.', 'Viwelta が表示する対象選択の確認を完了し、ショートカットの登録画面に戻ります。'],
        ['Set the name to Show answer, choose an icon you can recognize, and leave the other settings unchanged for now.', '名前を「答えを開く」にし、見分けやすいアイコンを選びます。ほかの設定は今回はそのままにします。'],
        ['Tap Save. Wait until the new shortcut appears in the button list, then return to these instructions.', '「保存」を押します。ボタン一覧に追加されたことを確認してから、この案内に戻ります。']
      ],
      result: ['Show answer appears in Viwelta’s button list.', 'Viwelta のボタン一覧に「答えを開く」が追加されていれば、登録できています。'],
      help: ['Do not create another copy if Show answer is already in the list. If the wrong target was selected, edit that shortcut and select the target again.', 'すでに一覧に「答えを開く」があれば、重複して作る必要はありません。別のものを選んでしまった場合は、そのショートカットを編集し、対象を選び直します。'],
      reference: {doc: 'shortcuts', label: ['Adding and saving a shortcut', 'ショートカットの追加と保存']}
    },
    {
      title: ['Return to the running panel', '操作用のパネルに戻る'],
      context: ['The shortcut is saved. Now find the button you created in the normal panel.', '登録は完了しています。次は、普段の操作用パネルで、作ったボタンを確認します。'],
      instructions: [
        ['Use ← in Viwelta to return from Settings to the running Shortcut panel.', 'Viwelta の「←」で、設定画面から通常のショートカットパネルに戻ります。'],
        ['Tap the panel to make it active and find the shortcut named Show answer with the icon you chose.', 'パネルをタップしてアクティブにし、自分で選んだアイコンの「答えを開く」を探します。']
      ],
      result: ['Your saved shortcut is visible in the running panel.', '操作用のパネルに、登録した「答えを開く」が見つかれば次へ進みます。'],
      help: ['If it is missing, return to Settings → Buttons and check whether you saved it and whether its scope includes this page.', '見つからない場合は「設定」→「ボタン」に戻り、保存されているか、適用範囲がこのページを含むかを確認します。'],
      reference: {doc: 'shortcuts', label: ['Shortcut names, icons, and scope', '名前・アイコン・適用範囲']}
    },
    {
      title: ['Run your new shortcut', '登録したショートカットを試す'],
      context: ['Use the button inside Viwelta this time. The practice area above shows the result.', '今度は Viwelta 側のボタンを使います。結果は上の練習欄で確認できます。'],
      instructions: [
        ['Tap Show answer inside Viwelta, rather than the original page button.', 'Web ページ側の元のボタンではなく、Viwelta の「答えを開く」をタップします。'],
        ['Check that the answer opens in the practice area above. Tap the same shortcut again and check that it closes.', '上の練習欄に答えが表示されることを確認します。同じショートカットをもう一度押し、答えが閉じることも確認します。']
      ],
      result: ['The shortcut you created opens and closes the answer. You have registered and tested a page button.', '自分で登録したショートカットで答えを開閉できれば完了です。ページのボタンを登録し、動作確認までできました。'],
      help: ['If another element responds or the shortcut is unavailable, edit it and reselect the Show answer page button. Save before trying again.', '別の要素が反応する場合や押せない場合は、ショートカットを編集し、ページ側の「答えを開く」を対象に選び直します。保存してから再度試します。'],
      reference: {doc: 'shortcuts', label: ['Editing the target', '対象の選び直し']}
    }
  ]
};
