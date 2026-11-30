type Pair = [string, string];
type Exercise = {title: Pair; task: Pair; result: Pair; hint: Pair};
export const exercises: Record<string, Exercise[]> = {
  "basics": [
    {
      "title": [
        "Open it without the guide",
        "案内を見ずに開いてみる"
      ],
      "task": [
        "Close Viwelta if it is open. Without looking back at the steps, open its Shortcut panel and close it again.",
        "Viwelta が開いていたら閉じます。手順を見返さずに、ショートカットのパネルを開いて、もう一度閉じてみましょう。"
      ],
      "result": [
        "You can open and close the panel yourself.",
        "自分でパネルを開き、閉じられたら達成です。"
      ],
      "hint": [
        "Use the Page Menu beside the address → Viwelta → Shortcut. Close with the panel’s upper-left ×.",
        "アドレス欄の横のページメニュー →「Viwelta」→「ショートカット」です。閉じるときは、パネル左上の「×」を使います。"
      ]
    },
    {
      "title": [
        "Choose a different feature",
        "使う機能を選び分ける"
      ],
      "task": [
        "Open Hide elements instead of Shortcut, then close with × without selecting anything.",
        "今度は「ショートカット」ではなく「要素を非表示」を開き、何も選ばず「×」で閉じてみましょう。"
      ],
      "result": [
        "You can choose which Viwelta feature to open.",
        "使いたい機能を選んで開けたら達成です。"
      ],
      "hint": [
        "Open Viwelta again from the Page Menu. In this exercise you do not need to change permissions or hide anything.",
        "ページメニューから Viwelta を開き直して選びます。この問題では、許可の変更や非表示の操作は不要です。"
      ]
    }
  ],
  "shortcuts": [
    {
      "title": [
        "Make a shortcut for a new button",
        "別のボタンを登録してみる"
      ],
      "task": [
        "Create your own Page element shortcut for the Show answer button below. Name it Show answer and run it from Viwelta.",
        "下の「答えを開く」を対象に、ページ要素のショートカットを自分で作ってみましょう。名前を「答えを開く」にして、Viwelta から押してみてください。"
      ],
      "result": [
        "The answer opens and closes when you use your new shortcut.",
        "作ったショートカットで、答えを開いたり閉じたりできたら達成です。"
      ],
      "hint": [
        "Open the adjustment icon → Settings → Buttons → Add shortcut. Choose Page element, select the Show answer button on this page, and save. Finish selecting and saving before returning to this guide.",
        "調整アイコン →「設定」→「ボタン」からショートカットを追加します。動作に「ページ要素」を選び、このページの「答えを開く」を対象にして保存します。対象の選択と保存を終えてから、案内に戻ってください。"
      ]
    },
    {
      "title": [
        "Use both buttons",
        "2つの操作を使い分ける"
      ],
      "task": [
        "Use Show note for the original note and Show answer for the answer. Try opening both from Viwelta.",
        "元のメモは「メモを開く」、追加した答えは「答えを開く」で、それぞれ開いてみましょう。"
      ],
      "result": [
        "Each shortcut operates its own page button.",
        "それぞれのボタンで、別々の内容を開けたら達成です。"
      ],
      "hint": [
        "If both shortcuts open the same content, edit the new shortcut and reselect Show answer as its target.",
        "両方で同じ内容が開く場合は、追加したショートカットの対象を「答えを開く」に選び直してください。"
      ]
    }
  ],
  "scroll": [
    {
      "title": [
        "Try a shorter scroll",
        "半画面ずつ進めてみる"
      ],
      "task": [
        "Change the sample distance-scroll button to move down 0.5 screens, then try pressing it twice on the article.",
        "指定量のスクロールボタンを「下へ・0.5画面」に変更し、記事の上で2回押してみましょう。"
      ],
      "result": [
        "Each press moves about half a screen. Two presses move about one screen in total.",
        "1回で半画面ほど、2回で合計およそ1画面分進めたら達成です。"
      ],
      "hint": [
        "Open the button’s ⋯ → Edit. Choose By distance and 0.5 screens, then save. Use ← to return to the running panel.",
        "ボタンの「⋯」→「編集」で、スクロール方式を「指定量」、移動量を0.5画面にして保存します。「←」で通常のパネルに戻って試します。"
      ]
    },
    {
      "title": [
        "Find a comfortable speed",
        "読みやすい速さを探す"
      ],
      "task": [
        "Try auto scroll at two different speeds and choose the one that feels easier to read. Stop it before finishing.",
        "自動スクロールを2種類の速度で試し、読みやすいほうを選んでみましょう。最後に停止してください。"
      ],
      "result": [
        "You can notice the difference and stop scrolling yourself.",
        "速さの違いを確認し、自分で止められたら達成です。"
      ],
      "hint": [
        "Edit Auto scroll and change its speed. Save before testing. Press the same shortcut to stop.",
        "「自動スクロール」を編集して速度を変え、保存してから試します。同じショートカットを押すと停止できます。"
      ]
    }
  ],
  "speech": [
    {
      "title": [
        "Start from the middle",
        "途中の文章から聴いてみる"
      ],
      "task": [
        "With reading stopped, select a sentence in the middle of the article, then start Read article.",
        "読み上げを停止した状態で、記事の途中の一文を選択し、「本文を読む」を押してみましょう。"
      ],
      "result": [
        "Reading begins around the selected sentence rather than the beginning.",
        "冒頭ではなく、選んだ文章のあたりから読み始めれば達成です。"
      ],
      "hint": [
        "Touch and hold text inside the article body and adjust the selection. Select article text, not this exercise. If prompted, tap Read from selection.",
        "記事本文の文字を長押しして範囲を選びます。この問題文ではなく、記事の文章を選んでください。操作を求められたら「選択位置から読む」を押します。"
      ]
    },
    {
      "title": [
        "Choose a reading speed",
        "聴きやすい速さに変える"
      ],
      "task": [
        "Compare the normal reading speed with a slower speed. Choose the one you prefer, then stop reading.",
        "通常の速さと、少し遅い速さで聴き比べてみましょう。聴きやすいほうを選んだら、読み上げを停止します。"
      ],
      "result": [
        "You can change the reading speed and stop playback.",
        "速度を変えて聴き、停止できたら達成です。"
      ],
      "hint": [
        "Use the voice/speed controls while reading. Press Read article again when you want to stop.",
        "読み上げ中の音声・速度の操作から変更します。停止するときは「本文を読む」をもう一度押します。"
      ]
    }
  ],
  "favorites": [
    {
      "title": [
        "Save the final chapter",
        "今度は第3話を保存する"
      ],
      "task": [
        "Open Chapter 3 and save it to the existing A walk by the sea favorite. Return to Chapter 1, then open the favorite again.",
        "第3話を開き、既存の「海辺の散歩」に保存してみましょう。いったん第1話に戻り、お気に入りから開き直します。"
      ],
      "result": [
        "The favorite opens Chapter 3.",
        "お気に入りから第3話を開けたら達成です。"
      ],
      "hint": [
        "Use the chapter list, then Save this page. Update the existing favorite instead of creating another one.",
        "話数一覧で第3話へ進み、「このページを保存」を押します。新規登録ではなく、既存のお気に入りを更新します。"
      ]
    },
    {
      "title": [
        "Leave a reading memo",
        "メモを残してみる"
      ],
      "task": [
        "Add a short memo such as Finished Chapter 3 to the favorite, then check it is still saved at Chapter 3.",
        "お気に入りに「第3話まで読んだ」などの短いメモを付け、保存ページが第3話のままか確認してみましょう。"
      ],
      "result": [
        "The memo is saved without changing the reading position.",
        "メモが保存され、続きの位置も変わらなければ達成です。"
      ],
      "hint": [
        "In the favorite list, open the item’s downward arrow → pencil icon, edit the memo, and save.",
        "お気に入り一覧で項目の下向きの矢印 → 鉛筆アイコンから編集し、メモを入力して保存します。"
      ]
    }
  ],
  "tags": [
    {
      "title": [
        "Add your own tag",
        "自分でタグを付ける"
      ],
      "task": [
        "Add a tag named Read later to A walk by the sea, keeping the existing Practice tag.",
        "「海辺の散歩」に「あとで読む」というタグを追加してみましょう。元の「練習」タグも残します。"
      ],
      "result": [
        "The favorite has both tags.",
        "1つのお気に入りに、両方のタグが付いていれば達成です。"
      ],
      "hint": [
        "Open the favorite’s downward arrow → pencil icon. Add the new tag in the tag field and save.",
        "お気に入りの下向きの矢印 → 鉛筆アイコンから編集します。タグの欄で新しいタグを追加し、保存してください。"
      ]
    },
    {
      "title": [
        "Find it by your new tag",
        "追加したタグで探す"
      ],
      "task": [
        "Clear the text search and any old filters. Filter by Read later and find the story again.",
        "文字検索と以前の絞り込みを消し、「あとで読む」タグで作品を探してみましょう。"
      ],
      "result": [
        "The story appears when you select your new tag.",
        "追加したタグで作品が見つかれば達成です。"
      ],
      "hint": [
        "Open search, tap the tag-shaped button, and choose Read later. Remove the selected filter with × when finished.",
        "検索を開き、タグの形のボタンから「あとで読む」を選びます。終わったら、選んだ条件の「×」で絞り込みを外します。"
      ]
    }
  ],
  "layout": [
    {
      "title": [
        "Change the look of a different button",
        "別のボタンの色も変える"
      ],
      "task": [
        "Change the background color of One screen down, then return to the panel and compare it with Show note.",
        "「1画面下へ」の背景色を変更し、パネルに戻って「メモを開く」と見比べてみましょう。"
      ],
      "result": [
        "The two buttons can be distinguished by their colors.",
        "2つのボタンを色で見分けられるようになれば達成です。"
      ],
      "hint": [
        "Use the adjustment icon → Settings → Buttons, then the chosen button’s ⋯ → Edit. Keep the names unchanged so the other courses remain easy to follow.",
        "調整アイコン →「設定」→「ボタン」から、対象の「⋯」→「編集」を開きます。ほかのコースでも探せるよう、ボタン名はそのままにして色だけ変えます。"
      ]
    },
    {
      "title": [
        "Put a useful button first",
        "使うボタンを押しやすい位置へ"
      ],
      "task": [
        "Move One screen down to the upper-left cell of the layout, save, and check it in the running panel.",
        "配置で「1画面下へ」を左上のマスへ移し、保存して通常のパネルで確認してみましょう。"
      ],
      "result": [
        "The button is displayed in the position you chose.",
        "選んだ位置にボタンが並べば達成です。"
      ],
      "hint": [
        "Use the Layout tab, drag the button to the destination cell, and save with ✓. Use ← to return to the panel.",
        "「配置」タブでボタンを移動先のマスへドラッグし、「✓」で保存します。「←」でパネルへ戻ります。"
      ]
    }
  ],
  "templates": [
    {
      "title": [
        "Give the template your own name",
        "分かりやすい名前を付ける"
      ],
      "task": [
        "Rename Practice template to My buttons, then leave the template list and reopen it.",
        "「練習用テンプレート」の名前を「自分用のボタン」に変え、いったん一覧を閉じてから開き直してみましょう。"
      ],
      "result": [
        "The new name remains in the template list.",
        "開き直しても新しい名前が残っていれば達成です。"
      ],
      "hint": [
        "In Templates, use the rename icon beside the item, enter the new name, and save with ✓. This changes the template name, not your site buttons.",
        "テンプレート一覧で項目の名前変更アイコンから新しい名前を入力し、「✓」で保存します。変わるのはテンプレート名で、サイトのボタン名ではありません。"
      ]
    },
    {
      "title": [
        "Compare the saved contents",
        "保存した内容を確かめる"
      ],
      "task": [
        "Open the renamed template with its Edit icon and check that the sample buttons are still there. Return without changing them.",
        "名前を変えたテンプレートを編集アイコンで開き、サンプルのボタンが残っていることを確認しましょう。変更せずに戻ります。"
      ],
      "result": [
        "Renaming the template has kept its saved buttons.",
        "名前を変えても、保存したボタンが残っていれば達成です。"
      ],
      "hint": [
        "Use the pencil-shaped Edit icon to inspect the contents. Use ← to return to the template list.",
        "鉛筆の形の編集アイコンで内容を確認します。「←」でテンプレート一覧へ戻れます。"
      ]
    }
  ],
  "chain": [
    {
      "title": [
        "Change the waiting time",
        "次の話へ進むまでの時間を変える"
      ],
      "task": [
        "Set the auto-scroll completion delay to five seconds. Start it on Chapter 1 and watch when Chapter 2 opens.",
        "自動スクロール後の待ち時間を5秒にして、第1話で試してみましょう。末尾に着いてから第2話へ進むまでを確認します。"
      ],
      "result": [
        "The next chapter opens after the five-second delay.",
        "設定した待ち時間の後に第2話が開けば達成です。"
      ],
      "hint": [
        "Edit Auto scroll, keep Next chapter as its next action, change only the delay, and save. Return to Chapter 1 before starting.",
        "「自動スクロール」の編集で、次の動作は「次の話」のまま、待ち時間だけを変えて保存します。開始前に第1話へ戻ってください。"
      ]
    },
    {
      "title": [
        "Stop before the next action",
        "次の動作の前に止める"
      ],
      "task": [
        "Return to Chapter 1 and start auto scroll again. Stop it with the same button before it opens Chapter 2.",
        "第1話へ戻ってもう一度自動スクロールを開始し、第2話へ進む前に同じボタンで停止してみましょう。"
      ],
      "result": [
        "The sequence stops and Chapter 1 stays open.",
        "操作が止まり、第1話のままになれば達成です。"
      ],
      "hint": [
        "Press the auto-scroll shortcut while scrolling or during the waiting countdown. Start it again only when you want to resume the exercise.",
        "スクロール中、または待ち時間のカウント中に、自動スクロールのショートカットを押します。再び試すときだけ、もう一度開始してください。"
      ]
    }
  ]
};
