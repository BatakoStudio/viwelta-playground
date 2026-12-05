// Suggestions describe an outcome rather than requiring completion of the current course.
export const courseRecommendations: Record<string, {heading: [string,string]; description: [string,string]}> = {
    hide: {heading:['Want to hide distracting parts of a page?','気になる表示を隠してみませんか？'], description:['Select a page element, hide it, and restore it when needed.','ページの一部を選んで非表示にし、元に戻す操作を学べます。']},
    shortcuts: {heading:['Want to operate a page from Viwelta?','ページの操作を、ビエルタから試してみませんか？'], description:['Use a sample shortcut to open and close a note on the page.','サンプルのショートカットで、ページのメモを開閉する操作を試せます。']},
    'create-shortcut': {heading:['Want to make a page button your own shortcut?','ページのボタンを、自分のショートカットにしてみませんか？'], description:['Select a target, register it, and try the shortcut you created.','対象を選んで登録し、作ったショートカットで操作する方法を学べます。']},
    scroll: {heading:['Want to scroll with less effort?','スクロールをもっと楽にしてみませんか？'], description:['Move by one screen or start and stop automatic scrolling.','1画面分の移動や、自動スクロールの開始・停止を試せます。']},
    speech: {heading:['Want to listen to an article?','本文を音声で聴いてみませんか？'], description:['Start, pause, and resume reading, or read from a selected position.','読み上げの開始・一時停止・再開や、選んだ位置からの再生を学べます。']},
    favorites: {heading:['Want to return to where you stopped reading?','読んでいた続きに戻れるようにしませんか？'], description:['Save a reading position, update it, and open it from your favorites.','読書位置を保存・更新し、お気に入りから続きに戻る方法を学べます。']},
    tags: {heading:['Want to organize your favorites with tags?','お気に入りをタグで整理してみませんか？'], description:['Add and save a tag, filter by it, and clear the filter.','タグを付けて保存し、そのタグで絞り込む操作を学べます。']},
    layout: {heading:['Want a panel that suits you?','パネルを使いやすい見た目・配置にしてみませんか？'], description:['Change button colors and arrange buttons where you want them.','ボタンの色や並びを変更し、使用中のパネルで確認できます。']},
    templates: {heading:['Want to save and reuse your button setup?','ボタンの構成を保存して使い直してみませんか？'], description:['Save a template, customize the panel, then load it to apply the saved setup.','構成を保存し、カスタマイズ後に読み込んで、保存した状態の反映を確認できます。']},
    chain: {heading:['Want to continue to the next chapter automatically?','自動で次の話へ進めるようにしませんか？'], description:['Connect automatic scrolling to a next-chapter shortcut and learn how to stop it.','自動スクロール後に次の話へ進む設定と、連続した操作の止め方を学べます。']}
};
