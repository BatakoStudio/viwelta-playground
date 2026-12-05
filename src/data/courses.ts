import {createShortcutCourse} from './createShortcut.ts';
export type Locale = 'en' | 'ja';
export const locales: Locale[] = ['en', 'ja'];
export const text = (lang: Locale, en: string, ja: string) => lang === 'ja' ? ja : en;
type Pair = [string, string];
type Step = {context: Pair; title: Pair; instructions: Pair[]; result: Pair; help: Pair; reference: {doc: string; label: Pair}; target?: {id: string; label: Pair}};
export type Course = {id: string; icon: string; title: Pair; description: Pair; minutes: number; buttons: Pair; doc: string; steps: Step[]};
export const courses: Course[] = [
  {
    "id": "basics",
    "icon": "◎",
    "title": [
      "Start using Viwelta",
      "はじめてのビエルタ"
    ],
    "description": [
      "Enable Viwelta in Safari, then open it on this page.",
      "Safari でビエルタを有効にし、このページで開いてみましょう。"
    ],
    "minutes": 5,
    "buttons": [
      "Enable Viwelta and practice opening and closing it",
      "ビエルタの有効化と、開く・閉じる操作を試します"
    ],
    "doc": "getting-started",
    "steps": [
      {
        "title": [
          "Turn on Viwelta",
          "ビエルタを有効にする"
        ],
        "instructions": [
          [
            "Viwelta works as an extension: an extra tool used on the Safari page you are viewing. Opening the Viwelta app alone does not start it on a page. Start by turning it on in Safari.",
            "ビエルタは、今見ている Safari のページ上で使う追加機能です。このような機能を「拡張機能」と呼びます。ビエルタアプリを開くだけではページ上で使えないため、まず Safari で有効にしましょう。"
          ],
          [
            "Find the address field on this screen, then tap the Page Menu button beside it.",
            "今の画面で、サイトのアドレスが表示されている欄を探し、その横のページメニューボタンをタップします。"
          ],
          [
            "Open Manage Extensions and turn on Viwelta. If it is already on, leave it on.",
            "「機能拡張を管理」を開き、「Viwelta」をオンにします。すでにオンなら、変更する必要はありません。"
          ],
          [
            "Turning on the switch alone does not finish setup. Return to the Page Menu and tap Viwelta to launch the extension. Complete the two permission prompts described below.",
            "オンにするだけでは準備は完了しません。ページメニューに戻り、「Viwelta」をタップして拡張機能を起動します。続けて、下で説明する2つの許可を選びます。"
          ]
        ],
        "result": [
          "After choosing Always Allow, then Always Allow on Every Website, choose Check again in the status panel below. Continue when it says Viwelta is available on this page.",
          "「常に許可」→「すべてのウェブサイトで常に許可」を選んだ後、下の動作確認欄で「もう一度確認する」を押します。「このページでビエルタを使用できます」と表示されたら次へ進みます。"
        ],
        "help": [
          "Menu names and icons vary by OS version. You can also open Settings → Apps → Safari → Extensions → Viwelta and enable it there. On older versions, Safari is directly under Settings.",
          "OS によっては「拡張機能を管理」と表示されます。見つからない場合は「設定」アプリ →「アプリ」→「Safari」→「機能拡張」または「拡張機能」→「Viwelta」から有効にできます。以前の OS では「設定」の直下に「Safari」があります。"
        ],
        "reference": {
          "doc": "getting-started",
          "label": [
            "Enabling Viwelta in Safari",
            "Safari で有効にする方法"
          ]
        },
        "context": [
          "This course starts after installation and guides you on iPhone or iPad.",
          "ビエルタのインストールが済んだところから、iPhone・iPad での操作を案内します。"
        ]
      },
      {
        "title": [
          "Open Viwelta on this page",
          "このページでビエルタを開く"
        ],
        "instructions": [
          [
            "Open the Page Menu beside the address field again and tap Viwelta.",
            "アドレス欄の横のページメニューをもう一度開き、「Viwelta」をタップします。"
          ],
          [
            "When Viwelta’s feature chooser appears over the page, tap Shortcut. The small window that opens is called a panel.",
            "ページの上にビエルタの機能を選ぶ画面が出たら、「ショートカット」をタップします。開いた小さなウィンドウを「パネル」と呼びます。"
          ]
        ],
        "result": [
          "The Shortcut panel is open. Leave it open for the next step.",
          "ショートカットのパネルが開けば完了です。次の手順で使うので、開いたままにします。"
        ],
        "help": [
          "If no chooser appears, close Safari’s menu, reload this page, and try Page Menu → Viwelta again. If it still does not open, return to Step 1 to check setup.",
          "何も表示されない場合は Safari のメニューを閉じ、このページを再読み込みしてから、ページメニュー →「Viwelta」を試してください。それでも開かない場合は、ステップ1に戻って設定を確認します。"
        ],
        "reference": {
          "doc": "troubleshooting",
          "label": [
            "When Viwelta does not open",
            "ビエルタが開かないとき"
          ]
        },
        "context": [
          "You have enabled Viwelta. Next, open the Shortcut panel on this page.",
          "ビエルタを有効にして、この案内に戻ったところです。次は、このページでショートカットのパネルを開きます。"
        ]
      },
      {
        title: ['Move the panel out of the way', 'パネルを邪魔にならない場所へ動かす'],
        context: ['The Shortcut panel is open. Move it so you can read the guide and tap the page buttons.', 'ショートカットのパネルが開いている状態です。説明やページのボタンに重ならない場所へ動かしましょう。'],
        instructions: [
          ['Tap the panel to make it active and show its controls. Find the drag handle in the title area at the top.', 'パネルをタップしてアクティブにし、操作アイコンを表示します。上部のタイトル部分にある移動ハンドルを探します。'],
          ['Keep your finger on the handle, drag toward another corner, and release. Choose a corner that does not cover these instructions or the next-step button. You can move it again whenever it gets in the way.', '移動ハンドルを指で押さえたまま別の隅へ動かし、指を離します。この説明や「できた・次へ」のボタンに重ならない隅を選びます。邪魔になったら、いつでも同じ方法で動かせます。'],
          ['After moving it, close the panel with the upper-left ×. If it has become less prominent, tap the panel first to show its controls, then tap ×.', '移動できたら、パネル左上の「×」で閉じます。パネルが目立たない表示になっていたら、先にパネルをタップして操作アイコンを表示し、それから「×」を押します。']
        ],
        result: ['You moved the panel to another corner and closed it with ×.', 'パネルを別の隅へ動かし、「×」で閉じられたら次へ進みます。'],
        help: ['If you already closed it, open Page Menu → Viwelta → Shortcut again. Drag the handle at the top, rather than a shortcut button.', 'すでに閉じていたら、ページメニュー →「Viwelta」→「ショートカット」で開き直します。ショートカットのボタンではなく、上部の移動ハンドルを押さえて動かしてください。'],
        reference: {doc: 'getting-started', label: ['Moving the panel', 'パネルの位置を変える方法']}
      },
      {
        "title": [
          "Choose another feature",
          "別の機能も開いてみる"
        ],
        "instructions": [
          [
            "From this guide, open the Page Menu → Viwelta again.",
            "この案内を見ている状態で、もう一度ページメニュー →「Viwelta」を開きます。"
          ],
          [
            "This time choose Hide elements. This is the tool for selecting parts of a page to hide.",
            "今度は「要素を非表示」を選びます。ページの一部を選んで隠すための機能です。"
          ],
          [
            "Do not select anything yet. Tap × in Viwelta’s panel to close without making changes.",
            "今回は何も選ばず、ビエルタのパネルの「×」で閉じます。ページは変更しません。"
          ],
          [
            "Next, prepare the demo data for practice. Whenever you need a feature, open Viwelta from the same Page Menu.",
            "次は練習用のデモデータを準備します。使うときは、同じページメニューから「Viwelta」を開きます。"
          ]
        ],
        "result": [
          "You know where to open Viwelta and how to choose a feature.",
          "ビエルタの開く場所と、機能の選び方を確認できれば完了です。"
        ],
        "help": [
          "If you selected something by accident, close with × to discard the unsaved selection. You do not need to save anything in this setup course.",
          "間違えてページの一部を選んでも、「×」で閉じれば未保存の変更を取り消せます。このコースでは何も保存する必要はありません。"
        ],
        "reference": {
          "doc": "shortcuts",
          "label": [
            "What shortcut buttons can do",
            "ショートカットでできること"
          ]
        },
        "context": [
          "You have closed the Shortcut panel and returned to the guide.",
          "ショートカットのパネルを閉じ、この案内に戻ったところです。"
        ]
      },
      {
        title: ['Prepare demo data and start practicing', '練習用データを準備して操作を体験する'],
        context: ['You have opened Viwelta and returned to this guide. Now prepare the data for practice.', 'ビエルタの画面を開いて、この案内に戻ったところです。次は練習で使うデータを準備します。'],
        instructions: [
          ['Use the practice-data section below. Review the supported operation and the confirmation shown by Viwelta.', '下の練習用データの案内で対応する操作を確認し、ビエルタが表示する確認画面を読みます。'],
          ['Choose Add demo data to add the practice shortcuts and favorite. Existing data is kept; cancelling adds nothing.', '「デモデータを追加」を押すと、練習用のショートカットとお気に入りが追加されます。既存データは残り、キャンセルした場合は追加しません。'],
          ['When the page says the data is ready, choose Try opening a note. After that first activity, you can choose any course.', '準備完了の表示が出たら「最初の練習：メモを開いてみる」を押します。最初の操作を試した後は、好きなコースを選べます。']
        ],
        result: ['Demo data is ready, and you can start the first practice activity.', '練習用データの準備完了が表示され、最初の練習を始められます。'],
        help: ['If no confirmation appears, check website access, reload this page, and try again. Cancelling keeps you here so you can try later.', '確認画面が出なければ、このサイトへのアクセス許可を確認して再読み込みし、もう一度試します。キャンセルしてもこの手順に残り、後からもう一度試せます。'],
        reference: {doc: 'getting-started', label: ['Practicing with demo data', 'デモデータで練習する']}
      }
    ]
  },
  {
    "id": "hide",
    "icon": "◌",
    "title": [
      "Hide part of a page",
      "不要な部分を隠す"
    ],
    "description": [
      "Hide the practice banner, then bring it back.",
      "練習用のバナーを隠して、元に戻してみましょう。"
    ],
    "minutes": 4,
    "buttons": [
      "No shortcut needed",
      "ショートカットは使いません"
    ],
    "doc": "hide-elements",
    "steps": [
      {
        "title": [
          "Find the practice banner",
          "隠すバナーを見つける"
        ],
        "instructions": [
          [
            "Find the yellow Practice banner in the practice area pinned above these instructions.",
            "手順の上に固定されている練習欄で、黄色い「練習用バナー」を確認します。"
          ],
          [
            "Keep this banner in mind. It is the part of the page you will hide in this exercise.",
            "この練習では、その黄色いバナーだけを隠します。バナーの場所を確認できたら、次へ進みましょう。"
          ]
        ],
        "result": [
          "You can see the yellow banner on this page.",
          "黄色い「練習用バナー」が見つかれば完了です。"
        ],
        "help": [
          "If the banner was hidden in an earlier attempt, open Viwelta → Hide elements, show all hidden elements, and save before starting again.",
          "前の練習で隠した場合は、ビエルタの「要素を非表示」で「すべての項目を表示する」を選び、変更を保存してから始めてください。"
        ],
        "reference": {
          "doc": "hide-elements",
          "label": [
            "What hiding a page element does",
            "ページの一部を隠す機能について"
          ]
        },
        "target": {
          "id": "practice-banner",
          "label": [
            "Find the yellow banner on this page",
            "このページの黄色いバナーを見る"
          ]
        },
        "context": [
          "Start from this page with the practice area visible.",
          "このページにある黄色いバナーを使って練習します。"
        ]
      },
      {
        "title": [
          "Select, hide, and save",
          "バナーを選んで隠す"
        ],
        "instructions": [
          [
            "Open Safari’s Page Menu, tap Viwelta, then choose Hide elements.",
            "Safari のページメニューから「Viwelta」を開き、「要素を非表示」をタップします。"
          ],
          [
            "Tap the yellow Practice banner on the page. A frame shows the selected part.",
            "ページ上の黄色い「練習用バナー」をタップします。選んだ部分に枠が表示されます。"
          ],
          [
            "If the frame includes too much, tap the magnifying-glass − control to shrink it. If it includes only text, tap the magnifying-glass + control to expand it until the yellow banner is surrounded.",
            "枠が記事全体まで囲んでいる場合は、虫眼鏡に「−」が付いたボタンで範囲を小さくします。文字だけを囲んでいる場合は、虫眼鏡に「＋」が付いたボタンで範囲を広げ、黄色いバナー全体を選びます。"
          ],
          [
            "Tap the crossed-out eye icon beside the selection to hide the framed banner.",
            "選択した部分の近くにある、目に斜線の入ったボタンをタップします。枠で囲んだバナーが隠れます。"
          ],
          [
            "Tap the ✓ control, Save changes and close, to keep the change.",
            "「✓」（変更を保存して閉じる）をタップし、変更を保存します。"
          ],
          [
            "Once Viwelta closes, return to this guide and choose Got it, next.",
            "ビエルタの画面が閉じてから、この案内の「できた・次へ」を押します。"
          ]
        ],
        "result": [
          "The yellow banner is hidden, and the change has been saved with ✓.",
          "黄色いバナーが隠れ、「✓」で保存してビエルタの画面を閉じたら次へ進みます。"
        ],
        "help": [
          "Read the instructions before selecting. While selecting, page taps are used to choose elements. Hide the banner and save with ✓ before using the tutorial buttons again.",
          "先に手順を読んでから操作してください。選択中は、ページをタップすると非表示の対象を選びます。バナーを隠し、「✓」で保存してから案内のボタンを操作してください。"
        ],
        "reference": {
          "doc": "hide-elements",
          "label": [
            "Adjusting the selected area",
            "選択範囲の調整方法"
          ]
        },
        "context": [
          "You have found the yellow banner; it is still visible.",
          "黄色いバナーが表示されている状態から操作します。"
        ]
      },
      {
        "title": [
          "Check that it stays hidden",
          "保存できたか確認する"
        ],
        "instructions": [
          [
            "With Viwelta closed, tap Safari’s reload button to reload this page.",
            "ビエルタの画面を閉じた状態で、Safari の再読み込みボタンをタップして、このページを読み直します。"
          ],
          [
            "Look where the yellow banner was. Only the banner should be hidden; this guide should remain visible.",
            "黄色いバナーがあった場所を確認します。バナーだけが隠れ、この案内はそのまま表示されているはずです。"
          ]
        ],
        "result": [
          "The banner stays hidden after reloading.",
          "再読み込みした後も、バナーが表示されなければ完了です。"
        ],
        "help": [
          "If the banner returns, repeat Select, hide, and save. If you hid the guide too, restore hidden elements in the next step and try selecting only the yellow banner.",
          "バナーが戻る場合は「バナーを選んで隠す」をもう一度試してください。案内まで隠した場合は、次の手順で元に戻してから、黄色いバナーだけを選び直します。"
        ],
        "reference": {
          "doc": "hide-elements",
          "label": [
            "Saving or discarding a change",
            "変更の保存と取り消し"
          ]
        },
        "context": [
          "The banner has been hidden and saved, and Viwelta is closed.",
          "バナーを隠して保存し、ビエルタの画面を閉じたところです。"
        ]
      },
      {
        "title": [
          "Show the banner again",
          "バナーを元に戻す"
        ],
        "instructions": [
          [
            "Open Safari’s Page Menu → Viwelta → Hide elements again.",
            "Safari のページメニュー →「Viwelta」→「要素を非表示」をもう一度開きます。"
          ],
          [
            "Tap the eye icon, Show all hidden elements, then tap ✓ to save and close.",
            "目の形のボタン（すべての項目を表示する）をタップし、「✓」で変更を保存して閉じます。"
          ],
          [
            "Look at the practice area again.",
            "練習用のページに戻り、黄色いバナーが表示されているか確認します。"
          ]
        ],
        "result": [
          "The banner is visible again. Finish the guide to reveal more elements you can practice hiding.",
          "バナーが再び表示されれば、基本の操作は完了です。「できた・完了」を押すと、ほかの要素を隠す練習へ進めます。"
        ],
        "help": [
          "Show all hidden elements also restores other parts you hid on this practice site.",
          "この操作では、この練習サイトでほかに隠した部分も表示されます。"
        ],
        "reference": {
          "doc": "hide-elements",
          "label": [
            "Restoring hidden elements",
            "隠した部分を元に戻す方法"
          ]
        },
        "context": [
          "The banner is hidden; you are viewing this page normally.",
          "バナーが隠れたこのページで、表示を元に戻します。"
        ]
      }
    ]
  },
  {
    "id": "shortcuts",
    "icon": "↗",
    "title": [
      "Use a shortcut",
      "ショートカットを使う"
    ],
    "description": [
      "Open a page’s note from a button in Viwelta.",
      "ページ内のボタンを、ビエルタから操作してみましょう。"
    ],
    "minutes": 4,
    "buttons": [
      "Show note",
      "メモを開く"
    ],
    "doc": "shortcuts",
    "steps": [
      {
        "title": [
          "Try the page button",
          "ページのボタンを押してみる"
        ],
        "instructions": [
          [
            "If Viwelta’s panel covers the practice area, close it with its upper-left ×. You will first use the website button directly.",
            "ビエルタのパネルが練習用のページに重なっていたら、左上の「×」で閉じます。まず Web ページ側のボタンを直接押します。"
          ],
          [
            "Find the “Try a page button” box in the practice area.",
            "練習用のページにある「ボタンの操作を試す」という欄を探します。"
          ],
          [
            "Tap Show note inside that box. Read the message that appears.",
            "その中の「メモを開く」をタップし、下にメッセージが表示されることを確認します。"
          ],
          [
            "Tap the same button again to close the note.",
            "同じボタンをもう一度タップして、メモを閉じておきます。"
          ]
        ],
        "result": [
          "The page button opens and closes a note.",
          "「メモを開く」を押すとメモが表示され、もう一度押すと閉じれば完了です。"
        ],
        "help": [
          "This button belongs to the website. Next you will operate the same button through Viwelta.",
          "今押したのは Web ページ側のボタンです。次は、同じボタンをビエルタから操作します。"
        ],
        "reference": {
          "doc": "shortcuts",
          "label": [
            "How page-element shortcuts work",
            "ページ要素のショートカットについて"
          ]
        },
        "target": {
          "id": "practice-toggle",
          "label": [
            "Find the Show note button",
            "ページの「メモを開く」ボタンを見る"
          ]
        },
        "context": [
          "Start with the website button, before operating Viwelta.",
          "まず、このページに置いてあるボタンの動作を確認します。"
        ]
      },
      {
        "title": [
          "Find the sample shortcut",
          "ビエルタのボタンを見つける"
        ],
        "instructions": [
          [
            "If the Shortcut panel is already open, keep it open. Otherwise, open the Page Menu → Viwelta → Shortcut.",
            "ショートカットのパネルがすでに開いていれば、そのまま使います。閉じていたら、ページメニュー →「Viwelta」→「ショートカット」を開きます。"
          ],
          [
            "Look for the sample button named Show note. In Viwelta, a shortcut is a button that performs a saved action.",
            "パネルの中から、サンプルの「メモを開く」を探します。ビエルタでは、このように登録した操作を実行するボタンを「ショートカット」と呼びます。"
          ]
        ],
        "result": [
          "You can find Show note inside Viwelta’s panel.",
          "ビエルタのパネルで「メモを開く」が見つかれば完了です。"
        ],
        "help": [
          "If Show note is missing, the Adding a shortcut button link below explains how to register this page’s note button.",
          "「メモを開く」がない場合は、下の「ショートカットの追加方法」から、このページのボタンを登録する方法を確認できます。"
        ],
        "reference": {
          "doc": "shortcuts",
          "label": [
            "Adding a shortcut button",
            "ショートカットの追加方法"
          ]
        },
        "context": [
          "The note is closed. Next use Viwelta’s panel.",
          "ページのメモを閉じたところです。次はビエルタを使います。"
        ]
      },
      {
        "title": [
          "Run the shortcut",
          "ショートカットを押してみる"
        ],
        "instructions": [
          [
            "Tap Show note in Viwelta’s panel, rather than the button inside the page.",
            "Web ページ側ではなく、ビエルタのパネルにある「メモを開く」をタップします。"
          ],
          [
            "Look at the note area on the practice page.",
            "練習用のページにメモが表示されるか確認します。"
          ],
          [
            "Tap the same shortcut once more to close the note.",
            "同じショートカットをもう一度押して、メモを閉じます。"
          ]
        ],
        "result": [
          "The shortcut performs the same action as the original page button.",
          "元のボタンを直接押さなくても、同じメモを開いたり閉じたりできれば完了です。"
        ],
        "help": [
          "If the button is unavailable, its saved page target may need to be selected again. The user guide explains how to reselect it.",
          "ボタンが押せない場合は、登録されている操作対象を選び直す必要があります。手順は「詳しい使い方」で確認できます。"
        ],
        "reference": {
          "doc": "troubleshooting",
          "label": [
            "When a shortcut does not respond",
            "ショートカットが反応しないとき"
          ]
        },
        "context": [
          "The Shortcut panel is open and Show note is visible.",
          "ビエルタのパネルで「メモを開く」を見つけたところです。"
        ]
      }
    ]
  },
  createShortcutCourse,
  {
    "id": "scroll",
    "icon": "↓",
    "title": [
      "Scroll with a button",
      "スクロールする"
    ],
    "description": [
      "Move down one screen and try automatic scrolling.",
      "ボタンでページを移動し、自動スクロールも試しましょう。"
    ],
    "minutes": 4,
    "buttons": [
      "One screen down / Auto scroll",
      "1画面下へ / 自動スクロール"
    ],
    "doc": "scrolling",
    "steps": [
      {
        "title": [
          "Open the scroll buttons",
          "スクロール用のボタンを探す"
        ],
        "instructions": [
          [
            "Keep the Shortcut panel open if it is already visible. Otherwise, open the Page Menu → Viwelta → Shortcut.",
            "ショートカットのパネルが開いていれば、そのまま使います。閉じていたら、ページメニュー →「Viwelta」→「ショートカット」を開きます。"
          ],
          [
            "Find One screen down and Auto scroll in the sample buttons.",
            "サンプルの「1画面下へ」と「自動スクロール」を探します。"
          ],
          [
            "Check that this page has a long article below the guide. You will use it to see how the page moves.",
            "案内の下、または横には長い記事があります。この記事を使って、ページの動きを確認します。"
          ]
        ],
        "result": [
          "The two sample scroll buttons are visible in Viwelta.",
          "ビエルタで2つのスクロール用ボタンが見つかれば完了です。"
        ],
        "help": [
          "If a button is missing, check the registered samples. You can learn how to create a Scroll shortcut in the user guide.",
          "ボタンがない場合は、登録されているサンプルを確認してください。スクロール用ボタンの作り方は「詳しい使い方」にあります。"
        ],
        "reference": {
          "doc": "scrolling",
          "label": [
            "Creating scroll buttons",
            "スクロール用ボタンの作り方"
          ]
        },
        "target": {
          "id": "practice-reading",
          "label": [
            "Find the practice article",
            "練習に使う記事を見る"
          ]
        },
        "context": [
          "Use the long article on this page to practice scrolling.",
          "このページの長い記事を使って、移動のしかたを試します。"
        ]
      },
      {
        "title": [
          "Move down one screen",
          "ボタンで1画面分進む"
        ],
        "instructions": [
          [
            "Use Back to the guide if you are near the bottom of the article. With the Shortcut panel open, tap One screen down once.",
            "記事の末尾付近にいる場合は、先に「手順へ戻る」で上へ戻ります。ショートカットのパネルで「1画面下へ」を1回押します。"
          ],
          [
            "Watch how far the article moves.",
            "記事がどのくらい移動したか確認します。"
          ],
          [
            "After checking the movement, tap Back to the guide to continue these instructions.",
            "移動量を確認したら「手順へ戻る」でこの案内へ戻り、次へ進みます。"
          ]
        ],
        "result": [
          "The page moves down by about the height of the visible screen.",
          "今見えている画面の高さ、およそ1つ分だけ下へ移動すれば完了です。"
        ],
        "help": [
          "If you are at the bottom, there is no space left to scroll. Move toward the top and try again.",
          "ページの末尾では、それ以上下へ進めません。上へ戻ってから、もう一度押してください。"
        ],
        "reference": {
          "doc": "scrolling",
          "label": [
            "Adjusting the scroll distance",
            "スクロール量の変え方"
          ]
        },
        "context": [
          "The Shortcut panel is open.",
          "ショートカットのパネルを開いた状態で続けます。"
        ]
      },
      {
        "title": [
          "Start automatic scrolling",
          "自動でスクロールする"
        ],
        "instructions": [
          [
            "Tap Auto scroll once, then leave the page untouched for a moment.",
            "「自動スクロール」を1回押し、少しの間、画面を触らずに待ちます。"
          ],
          [
            "Watch the article move continuously.",
            "記事が少しずつ下へ動き続けることを確認します。"
          ],
          [
            "Tap Auto scroll again to stop it. Return with Back to the guide before finishing the course.",
            "同じ「自動スクロール」をもう一度押して止めます。「手順へ戻る」で案内に戻ってから、コースを完了します。"
          ]
        ],
        "result": [
          "You can start and stop scrolling with the same button.",
          "同じボタンで、自動スクロールの開始と停止ができれば完了です。"
        ],
        "help": [
          "Moving the page with your finger can also stop automatic scrolling. Start it again to try once more.",
          "指でページを動かすと自動スクロールが止まることもあります。もう一度試すときは、ボタンを押して開始してください。"
        ],
        "reference": {
          "doc": "scrolling",
          "label": [
            "Changing auto-scroll speed",
            "自動スクロールの速度を変える方法"
          ]
        },
        "context": [
          "You have returned to the guide after the one-screen move.",
          "1画面分の移動を試し、案内に戻ったところです。"
        ]
      }
    ]
  },
  {
    "id": "speech",
    "icon": "♫",
    "title": [
      "Listen to an article",
      "本文を読み上げる"
    ],
    "description": [
      "Listen to the practice article and pause the reading.",
      "記事を音声で聴き、一時停止と再開を試しましょう。"
    ],
    "minutes": 5,
    "buttons": [
      "Read article",
      "本文を読む"
    ],
    "doc": "read-aloud",
    "steps": [
      {
        "title": [
          "Choose the text to read",
          "読む本文を確認する"
        ],
        "instructions": [
          [
            "Find the practice story, A walk by the sea, beside or below the guide.",
            "案内の横、または下にある記事「海辺の散歩」を探します。"
          ],
          [
            "Keep the Shortcut panel open if it is already visible. Otherwise, open the Page Menu → Viwelta → Shortcut. Find Read article.",
            "ショートカットのパネルが開いていれば、そのまま使います。閉じていたら、ページメニュー →「Viwelta」→「ショートカット」を開き、「本文を読む」を探します。"
          ],
          [
            "The reading area is the part of a page Viwelta reads. The sample uses the article body, not this guide.",
            "ビエルタが読む部分を「読み上げ領域」と呼びます。このサンプルでは、案内文ではなく記事の本文を読みます。"
          ]
        ],
        "result": [
          "You can find the article and the Read article button.",
          "記事と「本文を読む」ボタンが見つかれば完了です。"
        ],
        "help": [
          "If a reading-area setting is requested, open the adjustment icon at the top of the shortcut panel → Settings → Site → Reading area. Select the article body, review the preview, and save.",
          "領域の設定を求められた場合は、パネル上部の調整アイコン →「設定」→「サイト」→「読み上げ領域」を開きます。記事の本文を選び、プレビューを確認して保存してください。"
        ],
        "reference": {
          "doc": "read-aloud",
          "label": [
            "Selecting the reading area",
            "読み上げ領域の選び方"
          ]
        },
        "target": {
          "id": "practice-reading",
          "label": [
            "Find the article body",
            "読み上げる本文を見る"
          ]
        },
        "context": [
          "This page contains the article used for reading practice.",
          "このページの記事「海辺の散歩」を読み上げます。"
        ]
      },
      {
        "title": [
          "Start and stop reading",
          "読み上げを始めて止める"
        ],
        "instructions": [
          [
            "Set your device volume to a comfortable level using its volume buttons.",
            "端末の音量ボタンで、聞き取りやすい大きさに調整します。"
          ],
          [
            "Tap Read article once in Viwelta.",
            "ビエルタの「本文を読む」を1回タップします。"
          ],
          [
            "Listen for the voice and look for the highlighted text. The page may scroll to the text being read; you can return with Back to the guide.",
            "音声が聞こえ、記事の読まれている部分が強調表示されるか確認します。読み上げ位置に合わせてページが動いた場合は、「手順へ戻る」で案内に戻れます。"
          ],
          [
            "Tap the Read article shortcut again to stop.",
            "「本文を読む」のショートカットをもう一度タップし、読み上げを停止します。"
          ],
          [
            "Check that the voice has stopped. You can try the button again whenever you want to read the article.",
            "音声が止まったことを確認します。もう一度聴きたいときは、同じボタンで開始できます。"
          ],
          [
            "After the voice stops, choose Got it, next to continue these instructions.",
            "音声が止まったことを確認してから「できた・次へ」で次の手順へ進みます。"
          ]
        ],
        "result": [
          "You have heard the article, seen the highlighted text, and stopped the reading.",
          "音声と読まれている部分の強調表示を確認し、読み上げを停止できれば完了です。"
        ],
        "help": [
          "If nothing is heard, check the volume and whether the reading area is saved. If Safari asks for another tap to play, tap the displayed playback control.",
          "聞こえない場合は、音量と読み上げ領域の設定を確認してください。再生のための操作を求められたら、表示されている再生ボタンをタップします。"
        ],
        "reference": {
          "doc": "troubleshooting",
          "label": [
            "When reading does not start",
            "読み上げが始まらないとき"
          ]
        },
        "context": [
          "Read all the actions before starting so you know how to stop before continuing to the next step.",
          "開始前に停止までの手順を読んでください。読み上げを止めてから次のステップへ進みます。"
        ]
      },
      {
        "title": [
          "Pause and continue",
          "一時停止して続きを聴く"
        ],
        "instructions": [
          [
            "Tap Read article again to start a new reading session.",
            "「本文を読む」をタップし、もう一度読み上げを始めます。"
          ],
          [
            "In Viwelta’s reading controls, tap the pause button.",
            "ビエルタの読み上げ操作にある、一時停止のボタンをタップします。"
          ],
          [
            "Wait a moment, then tap Resume.",
            "少し待ってから「再開」をタップします。"
          ],
          [
            "Listen for the reading to continue from where it paused.",
            "止めた位置の続きから、読み上げが再開することを確認します。"
          ],
          [
            "Tap the Read article shortcut again to stop.",
            "「本文を読む」のショートカットをもう一度タップし、読み上げを停止します。"
          ],
          [
            "Check that the voice has stopped before completing this step.",
            "音声が止まったことを確認してから、このステップを完了します。"
          ]
        ],
        "result": [
          "You have paused, resumed from the same place, and stopped the reading.",
          "一時停止と同じ位置からの再開を試し、最後に読み上げを停止できれば完了です。"
        ],
        "help": [
          "Tapping Read article itself again stops the session. Use Pause in the playback controls when you want to resume from the same place.",
          "「本文を読む」をもう一度押すと、読み上げ自体が停止します。同じ位置から再開したいときは、読み上げ操作の「一時停止」を使ってください。"
        ],
        "reference": {
          "doc": "read-aloud",
          "label": [
            "Using reading controls",
            "読み上げ操作の使い方"
          ]
        },
        "context": [
          "The reading is stopped. This time, try pausing and resuming, then stop before finishing.",
          "前のステップで読み上げを停止したところです。今度は一時停止と再開を試し、最後に停止します。"
        ]
      },
      {
        "title": [
          "Read from a selected position",
          "選んだ位置から読み上げる"
        ],
        "context": [
          "Reading is stopped. This time, select a passage in the article and start from there instead of the beginning. Read through the stopping instructions before starting.",
          "読み上げは停止した状態です。今度は記事の途中を選び、そこから読み始めます。開始前に、停止までの手順を読んでください。"
        ],
        "instructions": [
          [
            "In the practice story, touch and hold text partway through the article and select the sentence you want to start from. Select within the article body, not this guide.",
            "練習用の記事の途中にある文字を長押しし、読み始めたい文を選択します。この案内文ではなく、記事の本文を選びます。"
          ],
          [
            "Keep the text selected and tap Read article in Viwelta. If Read from selection appears, choose it.",
            "文字を選択したまま、ビエルタの「本文を読む」をタップします。「選択位置から再生」が表示されたら、それを選びます。"
          ],
          [
            "Listen and check the highlighted text to confirm that reading starts near your selected position rather than at the beginning of the article.",
            "音声と強調表示で、記事の先頭ではなく選んだ位置の付近から読み始めることを確認します。"
          ],
          [
            "Tap the Read article shortcut again to stop.",
            "「本文を読む」のショートカットをもう一度タップし、読み上げを停止します。"
          ],
          [
            "Check that the voice has stopped before completing the course.",
            "音声が止まったことを確認してから、コースを完了します。"
          ]
        ],
        "result": [
          "You have started reading from a selected position in the article and stopped playback.",
          "記事の途中で選んだ位置から読み上げ、最後に停止できれば完了です。"
        ],
        "help": [
          "Select text inside the configured reading area. If reading starts elsewhere, stop playback, select a sentence in the article body again, and try once more.",
          "設定した読み上げ領域の中の文字を選んでください。別の位置から始まる場合は、いったん停止し、記事本文の文を選び直してから試します。"
        ],
        "reference": {
          "doc": "read-aloud",
          "label": [
            "Reading from a selected position",
            "途中の文章から読む"
          ]
        },
        "target": {
          "id": "practice-reading",
          "label": [
            "Find a passage to select",
            "読み始める文を選ぶ本文を見る"
          ]
        }
      }
    ]
  },
  {
    "id": "favorites",
    "icon": "☆",
    "title": [
      "Save your reading position",
      "お気に入りを使う"
    ],
    "description": [
      "Save the next chapter and return to it later.",
      "読んだところを保存して、続きから開いてみましょう。"
    ],
    "minutes": 5,
    "buttons": [
      "Save this page / Open favorites",
      "このページを保存 / お気に入りを開く"
    ],
    "doc": "favorites",
    "steps": [
      {
        "title": [
          "Save Chapter 1",
          "まず第1話を保存する"
        ],
        "instructions": [
          [
            "Look at the chapter heading on this page. If it already says Chapter 1, stay here. Otherwise, use the chapter list to open Chapter 1.",
            "このページの記事が「第1話」になっていることを確認します。第1話なら移動は不要です。別の話を表示していたら、話数一覧で「第1話」を選びます。"
          ],
          [
            "Open the Page Menu → Viwelta → Shortcut, then tap Save this page. This saves a reading position in Viwelta’s favorites.",
            "ページメニュー →「Viwelta」→「ショートカット」を開き、「このページを保存」を押します。ビエルタのお気に入りに、今のページを保存する操作です。"
          ],
          [
            "If asked which favorite to update, choose A walk by the sea. If a save form appears, check the title and save. An existing match may update immediately.",
            "更新するお気に入りを選ぶ画面が出たら「海辺の散歩」を選びます。保存画面が出た場合は、名前を確認して保存します。一致する項目があれば、そのまま更新されることもあります。"
          ],
          [
            "Tap Open favorites and check the saved page under A walk by the sea. Use the ← control to return to the shortcut buttons.",
            "「お気に入りを開く」を押し、「海辺の散歩」の保存ページが第1話になっているか確認します。確認したら「←」でショートカットのボタンに戻ります。"
          ]
        ],
        "result": [
          "A walk by the sea is saved at Chapter 1.",
          "「海辺の散歩」の第1話を保存できたら次へ進みます。"
        ],
        "help": [
          "This resets only this sample’s reading position to Chapter 1, so the exercise works even if you saved a later chapter before. These are Viwelta favorites, not Safari bookmarks.",
          "以前に第2話以降を保存していても、まず第1話を保存し直すことで同じ手順を試せます。ここで使うのは Safari のブックマークではなく、ビエルタのお気に入りです。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "Saving a page to favorites",
            "お気に入りにページを保存する方法"
          ]
        },
        "target": {
          "id": "story-title",
          "label": [
            "Check the current chapter",
            "記事の話数を確認する"
          ]
        },
        "context": [
          "Start by saving a known position, even if you have tried this course before.",
          "初めてでも繰り返しでも同じように試せるよう、まず第1話を保存します。"
        ]
      },
      {
        "title": [
          "Go to the next chapter",
          "第2話へ進む"
        ],
        "instructions": [
          [
            "Find the chapter list near the article heading.",
            "記事の見出しの近くにある話数一覧を探します。"
          ],
          [
            "If Viwelta’s panel covers the chapter list, close it with its upper-left ×. Tap Chapter 2 in the article’s chapter list.",
            "パネルが話数一覧に重なっていたら、左上の「×」で閉じます。記事の話数一覧で「第2話」をタップします。"
          ],
          [
            "Check that the article heading now shows Chapter 2.",
            "記事の見出しに「第2話」と表示されていることを確認します。"
          ]
        ],
        "result": [
          "You are viewing Chapter 2.",
          "第2話のページを表示できれば完了です。"
        ],
        "help": [
          "The Next chapter link at the bottom of Chapter 1 also opens Chapter 2. The guide remembers your step when you change pages.",
          "第1話の末尾にある「次の話」からも進めます。ページが変わっても、案内の続きはこのブラウザー内に記憶されます。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "How saved reading positions work",
            "お気に入りに保存する位置について"
          ]
        },
        "target": {
          "id": "story-title",
          "label": [
            "Find the chapter list",
            "記事の話数一覧を見る"
          ]
        },
        "context": [
          "Chapter 1 has been saved in Viwelta.",
          "第1話をお気に入りに保存したところです。"
        ]
      },
      {
        "title": [
          "Save your place",
          "続きの位置を保存する"
        ],
        "instructions": [
          [
            "On Chapter 2, open Viwelta’s Shortcut panel again if it is closed.",
            "第2話で、ビエルタのパネルが閉じていたら、もう一度「ショートカット」を開きます。"
          ],
          [
            "Tap the sample Save this page button.",
            "サンプルの「このページを保存」をタップします。"
          ],
          [
            "If asked which favorite to update, choose the existing A walk by the sea item and save. Then tap Open favorites and check that the saved page name changed from Chapter 1 to Chapter 2. Return with ← after checking.",
            "更新先を選ぶ画面が出たら、既存の「海辺の散歩」を選んで保存します。その後「お気に入りを開く」で、保存ページ名が「第1話」から「第2話」に変わったことを確認し、「←」でボタンの画面に戻ります。"
          ]
        ],
        "result": [
          "The favorite now remembers Chapter 2 instead of Chapter 1.",
          "「海辺の散歩」の保存ページが第2話になれば完了です。"
        ],
        "help": [
          "A matching favorite may update immediately without a chooser. To keep a single reading position, update the existing favorite rather than adding another one.",
          "一致するお気に入りがあると、選択画面を出さずに更新される場合があります。続きを保存するときは、新規登録ではなく既存のお気に入りを更新します。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "Saving to an existing favorite",
            "既存のお気に入りを更新する方法"
          ]
        },
        "context": [
          "You are viewing Chapter 2; its position has not been saved yet.",
          "第2話を表示しています。次は、この位置を保存します。"
        ]
      },
      {
        "title": [
          "Return to the saved chapter",
          "保存した続きに戻る"
        ],
        "instructions": [
          [
            "Use Open Chapter 3 without saving above to leave Chapter 2. If Chapter 3 is already open, stay here. Do not tap Save this page on Chapter 3.",
            "上の「保存せずに第3話へ移動する」を押して、第2話とは別のページへ移動します。すでに第3話なら、そのまま進めます。第3話では「このページを保存」を押さないでください。"
          ],
          [
            "Reopen Page Menu → Viwelta → Shortcut, tap Open favorites, then tap A walk by the sea.",
            "ページメニュー →「Viwelta」→「ショートカット」を開き直し、「お気に入りを開く」から「海辺の散歩」をタップします。"
          ],
          [
            "Check that the page changes from Chapter 3 to Chapter 2, the chapter you saved.",
            "第3話から、保存しておいた「第2話」に戻ったことを、ページの見出しで確認します。"
          ]
        ],
        "result": [
          "Chapter 2 opens. Continue Step 4 here and choose Done to complete the course.",
          "第2話が開けば、保存した続きに戻れています。そのままステップ4の「できた・完了」でコースを完了します。"
        ],
        "help": [
          "If Chapter 1 opens, return to Chapter 2 and repeat the save step.",
          "第1話が開く場合は、第2話へ進み、ひとつ前の保存手順をもう一度試してください。"
        ],
        "reference": {
          "doc": "favorite-settings",
          "label": [
            "Settings for saving pages",
            "ページを保存するときの設定"
          ]
        },
        "context": [
          "The favorite remembers Chapter 2. Opening it returns to that chapter while keeping your course at Step 4.",
          "お気に入りの保存ページは第2話です。お気に入りから第2話へ戻っても、操作手順はステップ4のまま続けられます。"
        ]
      }
    ]
  },
  {
    "id": "tags",
    "icon": "#",
    "title": [
      "Organize favorites with tags",
      "タグで整理する"
    ],
    "description": [
      "Add a tag to a favorite, then use it to filter your reading list.",
      "お気に入りにタグを付けて、そのタグで作品を絞り込んでみましょう。"
    ],
    "minutes": 4,
    "buttons": [
      "Open favorites",
      "お気に入りを開く"
    ],
    "doc": "favorites",
    "steps": [
      {
        "title": [
          "Find the favorite to organize",
          "タグを付けるお気に入りを確認する"
        ],
        "context": [
          "Tags are labels you add to group favorites. Use the sample story without opening its saved page.",
          "タグは、お気に入りを分類するために付ける目印です。保存先のページは開かず、サンプルの作品にタグを付けます。"
        ],
        "instructions": [
          [
            "Open Viwelta’s Shortcut panel and tap Open favorites. If the list is already open, keep it open.",
            "ビエルタのショートカットパネルから「お気に入りを開く」をタップします。すでに一覧が開いていれば、そのまま使います。"
          ],
          [
            "Find A walk by the sea and tap its downward arrow to open the details.",
            "「海辺の散歩」を探し、下向きの矢印をタップして詳細を開きます。"
          ],
          [
            "Find its existing Practice tag. Keep this tag when adding another one in the next step.",
            "すでに付いている「練習」タグを確認します。次のステップで新しいタグを付けるときも、このタグは残します。"
          ]
        ],
        "result": [
          "The story details are open and you have checked its existing tags.",
          "作品の詳細を開き、今付いているタグを確認できれば完了です。"
        ],
        "help": [
          "If the sample is missing, use the practice-data section on this page and confirm the operation in Viwelta. If Practice is missing, you can add it along with your new tag in the next step.",
          "サンプルがなければ、このページの練習用データの案内で操作内容を確認し、ビエルタで確定してください。「練習」タグがない場合は、次のステップで新しいタグと一緒に追加できます。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "Tags on favorites",
            "お気に入りのタグ"
          ]
        }
      },
      {
        "title": [
          "Add and save a tag",
          "タグを付けて保存する"
        ],
        "context": [
          "Add Read later to the sample story. A favorite can have more than one tag.",
          "サンプルの作品に「あとで読む」を付けます。1つのお気に入りには、複数のタグを付けられます。"
        ],
        "instructions": [
          [
            "In the story details, tap the pencil icon to edit the favorite.",
            "作品の詳細にある鉛筆アイコンから、お気に入りの編集画面を開きます。"
          ],
          [
            "In the tag field, enter Read later and use the add button. If that tag already exists, select it instead. Keep Practice selected too.",
            "タグの欄で「あとで読む」と入力し、追加ボタンを押します。すでに同じタグがあれば、それを選びます。「練習」も選んだままにします。"
          ],
          [
            "Tap Save to save the favorite. Adding a tag in the field alone does not save its assignment.",
            "「保存」でお気に入りを保存します。タグの欄に追加しただけでは、作品への割り当ては保存されません。"
          ],
          [
            "In the list, open the story details again if needed and check that both Practice and Read later are shown.",
            "一覧に戻ったら、必要に応じて作品の詳細を開き、「練習」と「あとで読む」の両方が付いていることを確認します。"
          ]
        ],
        "result": [
          "Read later is saved on the story alongside Practice.",
          "「練習」を残したまま、「あとで読む」を付けて保存できれば完了です。"
        ],
        "help": [
          "If Read later is already assigned, keep it; there is no need to create a duplicate. Leave the favorite name, memo, and saved page unchanged.",
          "すでに「あとで読む」が付いていれば、そのままで大丈夫です。同じタグを重複して作る必要はありません。作品名・メモ・保存ページは変更しません。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "Adding and saving tags",
            "タグの追加と保存"
          ]
        }
      },
      {
        "title": [
          "Filter by your tag",
          "付けたタグで絞り込む"
        ],
        "context": [
          "The demo contains one favorite. Check the selected tag filter, rather than a change in the number of stories.",
          "デモのお気に入りは「海辺の散歩」1件です。件数の変化ではなく、「あとで読む」が絞り込み条件に選ばれたことを確認します。"
        ],
        "instructions": [
          [
            "Close the story details with the downward arrow, then tap the search button in the favorites list.",
            "下向きの矢印で作品の詳細を閉じ、お気に入り一覧の検索ボタンをタップします。"
          ],
          [
            "Leave the search text empty. Open the tag-shaped filter button and choose Read later. If Read later is already a pinned tab, you can open that tab instead.",
            "検索欄の文字は空にします。タグの形の絞り込みボタンから「あとで読む」を選びます。すでに「あとで読む」タブがある場合は、そのタブを開いても構いません。"
          ],
          [
            "Check that Read later is shown as the selected filter and A walk by the sea remains visible. If you used the pinned tab, check that the Read later tab is selected. With one favorite, the displayed story count stays the same.",
            "「あとで読む」が選択中の条件として表示され、「海辺の散歩」が表示されていることを確認します。タブを使った場合は「あとで読む」タブが選択されていることを確認します。お気に入りが1件なので、表示件数は変わりません。"
          ]
        ],
        "result": [
          "Read later is selected as the filter or active tab, and the tagged story is visible.",
          "「あとで読む」が条件またはタブとして選択され、タグを付けた作品が表示されていれば完了です。"
        ],
        "help": [
          "If the tag or story is missing, clear any typed search text and check that you saved the tag in the previous step. A tag can be used for filtering without pinning it as a tab.",
          "タグや作品が見つからない場合は、検索欄に文字が残っていないか、前のステップでタグを付けて保存したか確認します。タブにピン留めしなくても、タグで絞り込めます。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "Filtering favorites by tag",
            "タグによる絞り込み"
          ]
        }
      },
      {
        "title": [
          "Clear the filter and keep the tag",
          "絞り込みを解除する"
        ],
        "context": [
          "Clearing a filter removes the selected condition, not the tag assigned to the favorite. With one favorite, the same story remains visible.",
          "絞り込みの解除は、選択中の条件を外す操作です。作品に付けたタグは削除しません。お気に入りが1件なので、解除後も同じ作品が表示されます。"
        ],
        "instructions": [
          [
            "Tap × on the selected Read later filter to remove the filter. If you used the Read later tab, use the house tab to return to this site’s list.",
            "選んだ「あとで読む」の条件にある「×」で絞り込みを解除します。「あとで読む」タブを使った場合は、家のアイコンのタブでこのサイトの一覧へ戻ります。"
          ],
          [
            "Open the story details and check that Read later is still assigned, then close the details.",
            "作品の詳細を開き、「あとで読む」が残っていることを確認してから、詳細を閉じます。"
          ]
        ],
        "result": [
          "You have added a tag, used it to filter the list, and cleared the filter without removing the tag.",
          "タグの追加・保存、タグでの絞り込み、絞り込みの解除を試せれば完了です。"
        ],
        "help": [
          "If the list is still narrowed down, clear any remaining search text or tag filters. You do not need to delete the tag itself.",
          "まだ一覧が絞られている場合は、検索文字やほかのタグの条件が残っていないか確認します。タグ自体を削除する必要はありません。"
        ],
        "reference": {
          "doc": "favorites",
          "label": [
            "Using tag filters",
            "タグの絞り込み条件"
          ]
        }
      }
    ]
  },
  {
    "id": "layout",
    "icon": "▦",
    "title": [
      "Change button appearance",
      "見た目・配置を変える"
    ],
    "description": [
      "Change a sample button’s color and position.",
      "ボタンの色や並びを、自分の使いやすい形に変えましょう。"
    ],
    "minutes": 5,
    "buttons": [
      "Use the sample shortcuts on this site",
      "このサイトに登録済みのサンプルボタン"
    ],
    "doc": "layouts-templates",
    "steps": [
      {
        "title": [
          "Move the panel",
          "パネルを別の隅へ動かす"
        ],
        "instructions": [
          [
            "Open the Page Menu → Viwelta → Shortcut. If the panel is already open, use it as it is.",
            "ページメニュー →「Viwelta」→「ショートカット」を開きます。すでに開いていれば、そのまま使います。"
          ],
          [
            "Tap the panel to make it active and show its controls.",
            "パネルをタップしてアクティブにし、操作アイコンを表示します。"
          ],
          [
            "In the running shortcut panel, find the drag handle in the title area at the top.",
            "通常のショートカットのパネルで、上部のタイトル部分にある移動ハンドルを探します。"
          ],
          [
            "Keep your finger on it, drag toward another corner, and release.",
            "ハンドルを指で押さえたまま別の隅の近くへ動かし、指を離します。"
          ],
          [
            "Check that the panel is easier to use in its new corner.",
            "パネルの位置が変わったことを確認します。"
          ]
        ],
        "result": [
          "The panel moves to one of the four screen corners.",
          "画面の四隅のいずれかにパネルを移動できれば完了です。"
        ],
        "help": [
          "Choose another corner if the panel covers the part of the page you want to see.",
          "見たい部分にパネルが重なっている場合は、別の隅へ動かしてみてください。"
        ],
        "reference": {
          "doc": "getting-started",
          "label": [
            "Moving the panel",
            "パネルの位置を変える方法"
          ]
        },
        "context": [
          "Before changing colors or layout, move the panel out of the way.",
          "色や配置を変える前に、パネルを操作の邪魔にならない場所へ動かします。"
        ]
      },
      {
        "title": [
          "Open button settings",
          "ボタンの設定を開く"
        ],
        "instructions": [
          [
            "If the Shortcut panel is not open, open the Page Menu → Viwelta → Shortcut.",
            "ショートカットのパネルが閉じていたら、ページメニュー →「Viwelta」→「ショートカット」を開きます。"
          ],
          [
            "Tap the adjustment icon at the top of Viwelta’s panel, then choose Settings.",
            "パネル上部の調整アイコンをタップし、表示されたメニューから「設定」を選びます。"
          ],
          [
            "Open the Buttons tab. Find the sample One screen down button in the list.",
            "「ボタン」タブを開き、一覧からサンプルの「1画面下へ」を探します。"
          ]
        ],
        "result": [
          "The sample button appears in the settings list.",
          "設定の一覧に「1画面下へ」が表示されれば完了です。"
        ],
        "help": [
          "The adjustment icon opens the management menu. You can close the panel and reopen Viwelta if you lose your place.",
          "調整アイコンは、ショートカットを管理するメニューを開くボタンです。迷ったらパネルを閉じ、ビエルタを開き直して構いません。"
        ],
        "reference": {
          "doc": "shortcuts",
          "label": [
            "Editing a shortcut button",
            "ショートカットの編集方法"
          ]
        },
        "context": [
          "Change a sample button registered for this practice site.",
          "この練習サイトに登録されたサンプルの見た目を変えます。"
        ]
      },
      {
        "title": [
          "Change the button color",
          "ボタンの色を変える"
        ],
        "instructions": [
          [
            "Tap ⋯ beside the sample One screen down button, then choose Edit.",
            "サンプルの「1画面下へ」の横にある「⋯」をタップし、「編集」を選びます。"
          ],
          [
            "In the background-color setting, choose a custom color and select a color you like. Tap Save.",
            "背景色の設定でカスタムの色を選び、好みの色に変更します。その後「保存」をタップします。"
          ],
          [
            "Saving returns to the button list. Tap the ← control to return to the running shortcut panel and check One screen down.",
            "保存するとボタン一覧に戻ります。「←」で通常のショートカットのパネルへ戻り、「1画面下へ」の色を確認します。"
          ],
          [
            "Buttons that cannot be used on the current page use an inactive style instead of their custom color. One screen down is available here, so you can check its color without pressing it.",
            "今のページで使えないボタンは、設定した色ではなく非アクティブ用のスタイルで表示されます。「1画面下へ」はこのページでも使えるため、押さずに色を確認できます。"
          ]
        ],
        "result": [
          "The button uses the color you selected.",
          "選んだ色でボタンが表示されれば完了です。"
        ],
        "help": [
          "Use One screen down for this exercise; it is available on this page. Buttons whose targets are missing, such as Show note here, use the inactive style instead of the custom color.",
          "この練習では、このページでも使える「1画面下へ」を選びます。このページに対象がない「メモを開く」などのボタンは非アクティブになり、設定した色ではなく非アクティブ用のスタイルで表示されます。"
        ],
        "reference": {
          "doc": "shortcuts",
          "label": [
            "Changing icons and colors",
            "アイコンと色の変え方"
          ]
        },
        "context": [
          "The Buttons tab shows the sample button list.",
          "設定の「ボタン」タブで、サンプルを見つけたところです。"
        ]
      },
      {
        "title": [
          "Arrange the buttons",
          "ボタンの並びを変える"
        ],
        "instructions": [
          [
            "Open the adjustment icon → Settings again, then choose the Layout tab.",
            "もう一度、調整アイコン →「設定」を開き、「配置」タブを選びます。"
          ],
          [
            "Try a grid layout. Keep your finger on a sample button, drag it to another cell, then release.",
            "グリッド形式を試します。サンプルのボタンを指で押さえたまま別のマスへ動かし、指を離します。"
          ],
          [
            "Save the layout with ✓. From the button list, tap ← to return to the shortcut panel and check the arrangement.",
            "「✓」で配置を保存します。ボタン一覧に戻ったら「←」で通常のパネルへ戻り、並びを確認します。"
          ]
        ],
        "result": [
          "The buttons appear in the arrangement you saved.",
          "保存した並びでボタンが表示されれば完了です。"
        ],
        "help": [
          "Try a small grid first. The user guide explains adding rows and other layout controls.",
          "最初は小さなグリッドで試してください。行を増やすなどの詳しい操作は、下の「詳しい使い方」で確認できます。"
        ],
        "reference": {
          "doc": "layouts-templates",
          "label": [
            "Arranging buttons in a grid",
            "グリッドでボタンを並べる方法"
          ]
        },
        "context": [
          "You have saved the color and returned to the running panel.",
          "色を保存し、通常のショートカットのパネルに戻ったところです。"
        ]
      }
    ]
  },
  {
    "id": "templates",
    "icon": "▤",
    "title": [
      "Use a template",
      "テンプレートを使う"
    ],
    "description": [
      "Save your configuration, customize the live panel, then load the template to see the saved configuration applied.",
      "今の構成を保存し、使用中のボタンを変更してから読み込み、テンプレートの構成が反映されることを確かめましょう。"
    ],
    "minutes": 5,
    "buttons": [
      "The sample buttons already on this site",
      "このサイトに登録済みのサンプルボタン"
    ],
    "doc": "layouts-templates",
    "steps": [
      {
        "title": [
          "Save the current configuration",
          "今の構成を保存する"
        ],
        "context": [
          "Save the current buttons and layout as a template before changing them. Later, Replace will discard the site’s current configuration and load this saved one.",
          "変更する前のボタンと配置を、テンプレートに保存します。後で「置き換え」で読み込み、使用中の構成を破棄して、この保存した構成に戻します。"
        ],
        "instructions": [
          [
            "Look at One screen down in the normal Shortcut panel and remember its current color.",
            "通常のショートカットパネルで「1画面下へ」の色を確認し、覚えておきます。"
          ],
          [
            "Open the adjustment icon → Templates → Create template. Select this site’s configuration as the source, not Empty template.",
            "調整アイコン →「テンプレート」→「テンプレートを作成」を開き、作成元には「空のテンプレート」ではなく、このサイトの構成を選びます。"
          ],
          [
            "Give it a recognizable name, such as Before customization, and tap Save. When repeating the course, save a fresh snapshot of the current configuration so you know which state you will restore.",
            "「変更前の構成」など見分けやすい名前を付け、「保存」します。繰り返す場合も、今回の変更前の構成を新たに保存し、どの状態へ戻すのか分かるようにします。"
          ]
        ],
        "result": [
          "The configuration before customization is saved in a template.",
          "今回変更する前の構成を、テンプレートに保存できれば完了です。"
        ],
        "help": [
          "The replacement later in this course discards changes made after saving, including any added buttons. Finish or save any other work before proceeding.",
          "後の置き換えでは、保存後に加えた変更や追加したボタンも破棄されます。ほかの編集中の作業があれば、先に終えてから進めてください。"
        ],
        "reference": {
          "doc": "layouts-templates",
          "label": [
            "Saving and replacing with a template",
            "テンプレートの保存と置き換え"
          ]
        }
      },
      {
        "title": [
          "Customize the live panel",
          "使用中のボタンを変更する"
        ],
        "context": [
          "Customize the site’s live shortcuts after saving. Leave the saved template unchanged.",
          "保存後に、このサイトで使用中のショートカットをカスタマイズします。保存したテンプレートは変更しません。"
        ],
        "instructions": [
          [
            "Use ← to return from Templates to the normal Shortcut panel.",
            "「←」でテンプレート一覧から通常のショートカットパネルへ戻ります。"
          ],
          [
            "Open the adjustment icon → Settings → Buttons. Use One screen down’s ⋯ → Edit to choose a clearly different button color, then tap Save. Keep its name and action unchanged.",
            "調整アイコン →「設定」→「ボタン」を開きます。「1画面下へ」の「⋯」→「編集」で、元とは明らかに違うボタンの色を選び、「保存」します。名前や動作は変えません。"
          ],
          [
            "Use ← to return to the normal panel and check that One screen down now has the new color.",
            "「←」で通常のパネルへ戻り、「1画面下へ」が変更後の色になっていることを確認します。"
          ]
        ],
        "result": [
          "The live panel shows your customized color. The template still holds the configuration from before the change.",
          "使用中のパネルの色が変われば完了です。テンプレートには、変更前の構成が保存されたままです。"
        ],
        "help": [
          "If you opened the saved template’s Edit button, return to the normal panel and open this site’s Settings instead. You do not need to inspect or edit the template’s contents.",
          "保存したテンプレートの編集を開いた場合は、通常のパネルへ戻り、このサイトの「設定」を開き直します。テンプレートの中身を確認・編集する必要はありません。"
        ],
        "reference": {
          "doc": "layouts-templates",
          "label": [
            "Saving and replacing with a template",
            "テンプレートの保存と置き換え"
          ]
        }
      },
      {
        "title": [
          "Replace with the saved template",
          "テンプレートで置き換える"
        ],
        "context": [
          "Replace discards the current buttons and layout, including the color change you just made, and loads the saved configuration. Add would keep the customized buttons, so use Replace here.",
          "「置き換え」は、先ほど変えた色を含む使用中のボタンと配置を破棄し、保存した構成を読み込みます。「追加」では変更したボタンが残るため、今回は「置き換え」を使います。"
        ],
        "instructions": [
          [
            "Open the adjustment icon → Templates and find the template saved in Step 1.",
            "調整アイコン →「テンプレート」を開き、ステップ1で保存したテンプレートを探します。"
          ],
          [
            "Tap Load template, choose Replace, and tap Load template again.",
            "「テンプレートを読み込む」を押し、読み込み方法に「置き換え」を選んで、もう一度「テンプレートを読み込む」を押します。"
          ],
          [
            "Read the replacement confirmation. Confirm that you are loading the template from before customization, then confirm the replacement.",
            "置き換えの確認内容を読み、変更前に保存したテンプレートであることを確認してから、置き換えを確定します。"
          ],
          [
            "After loading, use ← to return to the normal Shortcut panel.",
            "読み込みが完了したら、「←」で通常のショートカットパネルへ戻ります。"
          ]
        ],
        "result": [
          "The saved template has been loaded. Next, check its colors and layout in the live panel.",
          "保存したテンプレートを読み込めれば完了です。次に、使用中のパネルで色・配置の反映を確認します。"
        ],
        "help": [
          "If you chose Add, the customized buttons remain alongside added copies. Loading with Replace replaces that whole site configuration with the saved template. Loaded page-element shortcuts require target selection again; this exercise only checks the restored appearance.",
          "「追加」を選ぶと、変更したボタンを残してコピーが増えます。「置き換え」で読み込むと、サイトの構成全体が保存したテンプレートに置き換わります。読み込んだページ要素のボタンは対象の再設定が必要です。この練習では見た目が戻ることを確認します。"
        ],
        "reference": {
          "doc": "layouts-templates",
          "label": [
            "Saving and replacing with a template",
            "テンプレートの保存と置き換え"
          ]
        }
      },
      {
        "title": [
          "Check that the template is applied",
          "テンプレートの反映を確認する"
        ],
        "context": [
          "Check that the live panel now matches the colors and layout saved in the template in Step 1. No button execution is needed.",
          "使用中のパネルが、ステップ1でテンプレートに保存した色・配置になっているか確認します。ボタンを実行する必要はありません。"
        ],
        "instructions": [
          [
            "Find One screen down in the normal panel. Check that it has the color you saved in the template in Step 1.",
            "通常のパネルで「1画面下へ」を確認し、ステップ1でテンプレートに保存した色になっていることを確認します。"
          ],
          [
            "Check that the other buttons and their arrangement also match the saved configuration. Loading with Replace applies the template’s complete button set and layout.",
            "ほかのボタンや並びも、保存した構成になっているか確認します。「置き換え」で読み込むと、テンプレートのボタンと配置がまとめて反映されます。"
          ]
        ],
        "result": [
          "The live panel matches the button colors and layout saved in the template.",
          "テンプレートに保存したボタンの色・配置が、使用中のパネルに反映されていれば完了です。"
        ],
        "help": [
          "If the customized color remains, check that you chose Replace and completed its confirmation using the template saved before the change.",
          "変更後の色が残る場合は、変更前に保存したテンプレートを選んだか、「置き換え」を選び、最後の確認まで確定したかを確認してください。"
        ],
        "reference": {
          "doc": "layouts-templates",
          "label": [
            "Saving and replacing with a template",
            "テンプレートの保存と置き換え"
          ]
        }
      }
    ]
  },
  {
    "id": "chain",
    "icon": "→",
    "title": [
      "Go to the next page automatically",
      "操作をつなげる"
    ],
    "description": [
      "Open the next chapter after automatic scrolling finishes.",
      "自動スクロールが終わったら、次の話へ進むようにしてみましょう。"
    ],
    "minutes": 6,
    "buttons": [
      "Auto scroll / Next chapter",
      "自動スクロール / 次の話"
    ],
    "doc": "scrolling",
    "steps": [
      {
        "title": [
          "Try the next-chapter button",
          "次の話へ進むボタンを試す"
        ],
        "instructions": [
          [
            "Check the article heading. If it already says Chapter 1, stay on this page; otherwise choose Chapter 1 in the chapter list.",
            "記事が第1話になっているか確認します。第1話なら、そのままで大丈夫です。別の話なら、話数一覧の「第1話」を選びます。"
          ],
          [
            "Open Safari’s Page Menu → Viwelta → Shortcut, then tap Next chapter.",
            "Safari のページメニュー →「Viwelta」→「ショートカット」を開き、サンプルの「次の話」を押します。"
          ],
          [
            "Check that Chapter 2 opens, then use the chapter list to return to Chapter 1. The panel may close when you move between pages.",
            "第2話が開くことを確認し、話数一覧から第1話へ戻ります。ページを移動すると、ビエルタのパネルが閉じることがあります。"
          ]
        ],
        "result": [
          "The Next chapter shortcut can open Chapter 2.",
          "「次の話」ボタンで第2話へ移動できれば完了です。"
        ],
        "help": [
          "Try this button on its own before connecting it to auto scroll. If it does not work, check its page-element target in the user guide.",
          "自動スクロールとつなぐ前に、このボタン単独で動くことを確認します。動かない場合は、「詳しい使い方」で対象の選び直しを確認してください。"
        ],
        "reference": {
          "doc": "shortcuts",
          "label": [
            "Selecting a next-page link",
            "次のページへ進むリンクの選び方"
          ]
        },
        "target": {
          "id": "story-title",
          "label": [
            "Find the chapter list",
            "記事の話数一覧を見る"
          ]
        },
        "context": [
          "Begin on Chapter 1 of this course’s practice article.",
          "このコースの練習記事で、第1話から試します。"
        ]
      },
      {
        "title": [
          "Open auto-scroll settings",
          "自動スクロールの設定を開く"
        ],
        "instructions": [
          [
            "Back on Chapter 1, open the Page Menu → Viwelta → Shortcut again if needed. Tap the adjustment icon → Settings → Buttons.",
            "第1話へ戻ったら、必要に応じてページメニュー →「Viwelta」→「ショートカット」を開き直します。調整アイコン →「設定」→「ボタン」を開きます。"
          ],
          [
            "Find Auto scroll, tap ⋯ beside it, then choose Edit.",
            "「自動スクロール」の横にある「⋯」をタップし、「編集」を選びます。"
          ],
          [
            "Find the After scrolling setting in the Auto scroll edit screen.",
            "「自動スクロール」の編集画面で、「終了後の操作」という項目を探します。"
          ]
        ],
        "result": [
          "You can find After scrolling in the Auto scroll edit screen.",
          "「自動スクロール」の編集画面で「終了後の操作」が見つかれば完了です。"
        ],
        "help": [
          "Choose the automatic-scrolling sample, not the One screen down button.",
          "「1画面下へ」ではなく、自動スクロール用のサンプルを選んでください。"
        ],
        "reference": {
          "doc": "scrolling",
          "label": [
            "Auto-scroll settings",
            "自動スクロールの設定"
          ]
        },
        "context": [
          "You have tested Next chapter and returned to Chapter 1.",
          "次の話へ進むボタンを試し、第1話に戻ったところです。"
        ]
      },
      {
        "title": [
          "Choose the next action",
          "次に実行する操作を選ぶ"
        ],
        "instructions": [
          [
            "Open the After scrolling menu and change Do nothing to Run a shortcut.",
            "「終了後の操作」の選択欄を開き、「何もしない」から「ショートカットを実行」に変更します。"
          ],
          [
            "Under Shortcut to run, open the shortcut selection list and select Next chapter.",
            "表示された「実行するショートカット」で、ショートカットの選択一覧を開き、「次の話」を選びます。"
          ],
          [
            "Set Wait before the action to 3 seconds. Leave Resume auto scroll after the action off for this first try.",
            "「実行までの待ち時間」を3秒にします。初回は「操作後に自動スクロールを再開」をオフにしておきます。"
          ],
          [
            "Tap Save. From the button list, use ← to return to the running shortcut panel.",
            "「保存」をタップします。ボタン一覧に戻ったら「←」で通常のショートカットのパネルへ戻ります。"
          ]
        ],
        "result": [
          "Auto scroll is set to run Next chapter when it finishes.",
          "自動スクロールの後に「次の話」を実行する設定が保存できれば完了です。"
        ],
        "help": [
          "If Next chapter is not available, first check that its shortcut is registered and its target is selected.",
          "「次の話」を選べない場合は、ボタンが登録され、操作対象が設定されているか確認してください。"
        ],
        "reference": {
          "doc": "scrolling",
          "label": [
            "Configuring the next action",
            "完了後の動作の設定方法"
          ]
        },
        "context": [
          "The Auto scroll edit screen is open.",
          "「自動スクロール」の編集画面を開いたところです。"
        ]
      },
      {
        "title": [
          "Try the connected actions",
          "つなげた操作を試す"
        ],
        "instructions": [
          [
            "Use the chapter-list link below to return to the story and check its current chapter. If it is Chapter 1 or Chapter 2, stay on that chapter. Chapter 3 has no next chapter, so choose Chapter 1 or Chapter 2 only if you are on Chapter 3.",
            "下の「記事の話数一覧へ」で読み物に戻り、現在の話数を確認します。第1話・第2話なら、そのまま試せます。第3話には次の話がないため、第3話の場合だけ話数一覧で第1話か第2話に戻ります。"
          ],
          [
            "Open the Shortcut panel if needed, tap Auto scroll, and leave the screen untouched.",
            "必要に応じてショートカットのパネルを開き、「自動スクロール」を押して、画面を触らずに待ちます。"
          ],
          [
            "Wait until the page reaches the bottom and the configured countdown finishes.",
            "ページの末尾まで進み、設定した待ち時間が終わるのを待ちます。"
          ],
          [
            "Check that Chapter 1 advances to Chapter 2, or Chapter 2 advances to Chapter 3. The action is complete even if the panel closes. Use Back to the guide to return to these instructions.",
            "第1話から始めた場合は第2話へ、第2話から始めた場合は第3話へ、自動で進むことを確認します。パネルが閉じても問題ありません。「手順へ戻る」で、この案内に戻ります。"
          ]
        ],
        "result": [
          "After scrolling and the countdown finish, the chapter after the one you started from opens automatically.",
          "スクロールと待ち時間が終わった後に、開始した話の次の話へ自動で進めれば完了です。"
        ],
        "help": [
          "Touching the page or switching tabs can stop the sequence. To stop deliberately, press the auto-scroll button again.",
          "途中でページを触ったり、別のタブを開いたりすると停止します。自分で止めたいときは、自動スクロールのボタンをもう一度押してください。"
        ],
        "reference": {
          "doc": "scrolling",
          "label": [
            "Stopping and repeating a sequence",
            "連続した操作の停止と繰り返し"
          ]
        },
        "target": {
          "id": "story-title",
          "label": [
            "Go to the story’s chapter list",
            "記事の話数一覧へ"
          ]
        },
        "context": [
          "After saving the settings, check the story’s current chapter before testing. You can start from Chapter 1 or Chapter 2.",
          "設定を保存したら、動作確認の前に記事の現在の話数を確認します。第1話・第2話のどちらからでも試せます。"
        ]
      }
    ]
  }
];
export const pick = (pair: Pair, lang: Locale) => pair[lang === 'ja' ? 1 : 0];
