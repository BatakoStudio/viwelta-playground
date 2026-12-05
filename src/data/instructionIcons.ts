import type {Locale} from './courses';

type Icon = {id: string; label: [string, string]; aliases: [string[], string[]]; character?: string; paths?: string[]; circle?: boolean; magnifier?: boolean};
// Demo characters: SafariExtension/Sources/picker-core.ts, demoData().
// Control paths: SafariExtension/Sources/element-picker.ts and favorites.ts.
// These are visual references, not interactive buttons. User-chosen icons are excluded.
export const instructionIcons: Icon[] = [
    ...([
        ['note', 'Show note', 'メモを開く', '✎'],
        ['down', 'One screen down', '1画面下へ', '↓'],
        ['auto', 'Auto scroll', '自動スクロール', '⇣'],
        ['speech', 'Read article', '本文を読む', '♫'],
        ['save-page', 'Save this page', 'このページを保存', '☆'],
        ['favorites', 'Open favorites', 'お気に入りを開く', '★'],
        ['next', 'Next chapter', '次の話', '→'],
        ['home', 'Course list', 'コース一覧', '⌂']
    ].map(([id, en, ja, character]) => ({id, label: [en, ja], aliases: [[en], [`「${ja}」`]], character})) as Icon[]),
    {id:'tag-filter', label:['Filter by tag','タグで絞り込み'], aliases:[['tag-shaped filter button'],['タグの形の絞り込みボタン']], paths:['M3 3h8l10 10-8 8L3 11ZM7 7h.01']},
    {id:'search', label:['Search','検索'], aliases:[['magnifying-glass search button','search button'],['虫眼鏡の検索ボタン','検索ボタン']], paths:['M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15ZM16 16l5 5']},
    {id:'add-tag', label:['Add tag','タグを追加'], aliases:[['add button'],['追加ボタン']], paths:['M12 5v14M5 12h14']},
    {id:'load-template', label:['Load template','テンプレートを読み込む'], aliases:[['Load template'],['「テンプレートを読み込む」']], paths:['M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5']},
    {id:'edit', label:['Edit','編集'], aliases:[['pencil-shaped Edit button','pencil-shaped Edit icon','pencil icon','Edit icon'],['鉛筆の形の編集ボタン','鉛筆の形の編集アイコン','鉛筆アイコン','編集アイコン']], paths:['m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15Z']},
    {id:'rename', label:['Rename','名前変更'], aliases:[['rename icon'],['名前変更アイコン']], paths:['M4 20h16M7 16l1-4L18 2l4 4-10 10Z']},
    {id:'site-tab', label:['This site','このサイト'], aliases:[['house tab'],['家のアイコンのタブ']], paths:['M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9']},
    {id:'more', label:['More actions','操作メニュー'], aliases:[['⋯'],['「⋯」','⋯']], character:'⋯'},
    {id:'save-close', label:['Save changes and close','変更を保存して閉じる'], aliases:[['✓ control, Save changes and close'],['「✓」（変更を保存して閉じる）']], paths:['m5 12 4 4L19 6']},
    {id:'shrink', label:['Shrink selection','選択範囲を縮める'], aliases:[['magnifying-glass − control'],['虫眼鏡に「−」が付いたボタン']], paths:['M15.3 15.3 21 21M7.5 10.5h6'], magnifier:true},
    {id:'expand', label:['Expand selection','選択範囲を広げる'], aliases:[['magnifying-glass + control'],['虫眼鏡に「＋」が付いたボタン']], paths:['M15.3 15.3 21 21M7.5 10.5h6M10.5 7.5v6'], magnifier:true},
    {id:'settings', label:['Settings menu','設定メニュー'], aliases:[['adjustment icon'],['調整アイコン']], paths:['M4 7h7m6 0h3M4 17h3m6 0h7M11 4v6M7 14v6']},
    {id:'save', label:['Save','保存'], aliases:[['✓','Save'],['「✓」','✓','「保存」']], paths:['m5 12 4 4L19 6']},
    {id:'back', label:['Back','戻る'], aliases:[['←'],['「←」','←']], paths:['m14 5-7 7 7 7M7 12h14']},
    {id:'close', label:['Close','閉じる'], aliases:[['×'],['「×」','×']], paths:['m6 6 12 12M18 6 6 18']},
    {id:'pause', label:['Pause','一時停止'], aliases:[['pause button','Pause'],['一時停止のボタン','「一時停止」']], paths:['M8 4v16M16 4v16']},
    {id:'play', label:['Resume','再開'], aliases:[['Resume'],['「再開」']], paths:['m8 4 12 8-12 8Z']},
    {id:'selection-play', label:['Read from selection','選択位置から再生'], aliases:[['Read from selection'],['「選択位置から再生」']], paths:['m8 4 12 8-12 8Z']},
    {id:'hide', label:['Hide selection','選択部分を隠す'], aliases:[['crossed-out eye icon'],['目に斜線の入ったボタン','斜線の付いた目のアイコン','斜線付きの目のアイコン']], paths:['M3 12s3.3-5 9-5 9 5 9 5-1.2 1.8-3.3 3.2','M14.1 14.1A3 3 0 0 1 9.9 9.9M4 4l16 16']},
    {id:'show', label:['Show all','すべて表示'], aliases:[['eye icon'],['目のアイコン','目のボタン']], paths:['M3 12s3.3-5 9-5 9 5 9 5-3.3 5-9 5-9-5-9-5Z'], circle:true},
    {id:'details', label:['Details','詳細'], aliases:[['downward arrow','down arrow'],['下向きの矢印']], paths:['m6 9 6 6 6-6']}
];

export type InstructionPart = {text: string; icon?: Icon};
export function instructionParts(value: string, lang: Locale): InstructionPart[] {
    const locale = lang === 'ja' ? 1 : 0;
    const aliases = instructionIcons.flatMap(icon => {
        const names = [...icon.aliases[locale]];
        if (icon.character && value.split(' / ').includes(icon.label[locale])) names.push(icon.label[locale]);
        return names.map(name => ({name, icon}));
    }).sort((a,b) => b.name.length - a.name.length);
    const parts: InstructionPart[] = [];
    let plain = '';
    for (let index = 0; index < value.length;) {
        const match = aliases.find(({name}) => value.startsWith(name,index)
            && (lang === 'ja' || (!/[A-Za-z]/.test(value[index-1] || '') && !/[A-Za-z]/.test(value[index+name.length] || ''))));
        if (!match) { plain += value[index++]; continue; }
        if (plain) { parts.push({text:plain}); plain = ''; }
        let icon = match.icon;
        if (icon.id === 'close' && /絞り込み|filter/i.test(value)) icon = {...icon, label:['Remove filter','絞り込みを解除']};
        parts.push({text:icon.label[locale],icon});
        index += match.name.length;
    }
    if (plain) parts.push({text:plain});
    return parts;
}
