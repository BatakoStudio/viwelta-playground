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
        "ビエルタが開いていたら閉じます。手順を見返さずに、ショートカットのパネルを開いて、もう一度閉じてみましょう。"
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
        "ページメニューから「Viwelta」を開き直して選びます。この問題では、許可の変更や非表示の操作は不要です。"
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
        "Start reading, then tap the settings button at the far right of the playback controls. Change the reading speed there and listen to the difference. Press Read article again when you want to stop.",
        "読み上げを始めたら、再生コントロールの右端にある設定ボタンをタップします。そこで読み上げ速度を変え、聴こえ方を比べてみましょう。停止するときは「本文を読む」をもう一度押します。"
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
        "Group it with another tag",
        "別のタグでも分類する"
      ],
      "task": [
        "Add a tag of your choice, such as Weekend reading, to A walk by the sea. Keep Practice and Read later. Filter by your new tag to find the story.",
        "「海辺の散歩」に「週末に読む」など自分で決めたタグを追加し、そのタグで絞り込んでみましょう。「練習」と「あとで読む」は残します。"
      ],
      "result": [
        "Your chosen tag is saved, and filtering by it shows the story.",
        "自分で決めたタグが保存され、そのタグで作品を表示できれば達成です。"
      ],
      "hint": [
        "Use the downward arrow → pencil icon, add or select your tag, and tap Save. Then use the search button and tag-shaped filter button.",
        "下向きの矢印 → 鉛筆アイコンからタグを追加・選択し、「保存」します。その後、検索ボタン → タグの形の絞り込みボタンで探します。"
      ]
    },
    {
      "title": [
        "Remove only your extra tag",
        "追加したタグだけ外す"
      ],
      "task": [
        "Clear the filter, then remove only the extra tag you added in the previous exercise from A walk by the sea and save. Keep Practice and Read later.",
        "絞り込みを解除し、前の問題で追加したタグだけを「海辺の散歩」から外して保存してみましょう。「練習」と「あとで読む」は残します。"
      ],
      "result": [
        "The extra tag is no longer assigned to this story; the other tags and saved page remain unchanged.",
        "追加したタグだけが作品から外れ、ほかのタグと保存ページが変わらなければ達成です。"
      ],
      "hint": [
        "Edit the favorite with the pencil icon, deselect the extra tag in its tag field, then tap Save. Do not delete the tag globally in tag settings.",
        "鉛筆アイコンからお気に入りを編集し、タグの欄で追加したタグの選択を外して「保存」します。全体のタグ設定からタグ自体を削除する操作ではありません。"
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
        "Change the background color of Open favorites, then return to the panel and compare it with One screen down.",
        "「お気に入りを開く」の背景色を変更し、パネルに戻って「1画面下へ」と見比べてみましょう。"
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
        "Restore a layout change",
        "配置の変更を元に戻す"
      ],
      "task": [
        "Save the current configuration in a new template, change a button’s position in the live panel, then load that template with Replace to restore the saved position.",
        "現在の構成を新しいテンプレートに保存し、使用中のパネルのボタンの位置を変えてから、「置き換え」で読み込み、保存時の位置に戻してみましょう。"
      ],
      "result": [
        "The moved button returns to its saved position.",
        "変更したボタンの位置が、保存時の位置に戻れば達成です。"
      ],
      "hint": [
        "Save before moving the button. Change the site’s layout, not the template. Replace discards changes made after saving.",
        "移動する前に保存します。変更するのはテンプレートではなく、サイトの配置です。置き換えでは保存後の変更が破棄されます。"
      ]
    },
    {
      "title": [
        "Keep a configuration you customized",
        "気に入った構成を保存し直す"
      ],
      "task": [
        "Change the live panel’s color to one you like, save that configuration in a new template, then change the live color again. Use Replace to load the new template and check that your preferred color returns.",
        "使用中のパネルを好みの色に変え、その構成を新しいテンプレートに保存します。その後もう一度サイト側の色を変え、今保存したテンプレートで置き換えると好みの色に戻ることを確認しましょう。"
      ],
      "result": [
        "The loaded panel reflects the state saved in the new template.",
        "新しく保存した時点の状態が、読み込み後のパネルに反映されれば達成です。"
      ],
      "hint": [
        "Give the new template a recognizable name and choose it when loading. The existing older template is a separate saved configuration.",
        "新しいテンプレートには見分けやすい名前を付け、読み込み時にそれを選びます。以前保存したテンプレートとは別の構成として保存されます。"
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
