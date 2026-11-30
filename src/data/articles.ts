import {text, type Locale} from './courses';
const chapters = [
 [
  ['At the edge of the town, a small path follows the sea. In the morning the water is almost silver. A fishing boat moves slowly across the bay, leaving a line that disappears as quickly as it arrives.','町のはずれに、海に沿って続く小さな道があります。朝の水面は銀色に近く、湾をゆっくり横切る漁船が一本の線を残しています。その線も、波の間ですぐに消えていきます。'],
  ['We stop beside an old wooden bench. There is no need to hurry. The sounds are simple: a wave against a stone, a bicycle on the path, someone opening the shutters of a quiet café.','古い木のベンチのそばで足を止めます。急ぐ必要はありません。石に寄せる波、自転車が通る音、静かな喫茶店の窓を開ける音。耳を澄ますと、小さな音がひとつずつ聞こえてきます。'],
  ['A notebook fits easily into a coat pocket. Today it holds no plans, just a few words about the light. Paying attention to a small detail can change the feeling of an ordinary walk.','上着のポケットには小さな手帳が入っています。今日書いてあるのは予定ではなく、光の色についての短い言葉だけです。ささやかなものに目を向けると、いつもの散歩も少し違って感じられます。'],
  ['Beyond the boats, a lighthouse marks the end of the harbor. Its white walls catch the sun before the streets do. We decide to follow the shore until we can see the other side of it.','船の向こうでは、灯台が港の端を示しています。白い壁は、町の通りよりも先に日差しを受けています。灯台の向こう側が見えるところまで、海岸を歩くことにしました。'],
  ['The pavement changes to a narrow gravel path. Each footstep has a different sound here. Small flowers grow between the stones, and the wind carries the faint smell of bread from the town.','舗装された道が、細い砂利道に変わります。ここでは足音も違って聞こえます。石の隙間に小さな花が咲き、風は町から焼きたてのパンの匂いを運んできます。'],
  ['A sign points toward a garden on the hill. Someone has painted a blue leaf beside the name. We have walked this way before, but have never noticed that small invitation.','丘の庭を示す看板がありました。名前の横には青い葉が描かれています。以前もこの道を歩いたのに、その小さな案内には気づきませんでした。'],
  ['For a moment we look back at the harbor. The boats are smaller now, and the café has set two chairs outside. The town has started its day while we have been watching the water.','少しだけ港を振り返ります。船は小さくなり、喫茶店の前には椅子が二つ出ています。水面を眺めている間に、町の一日も始まっていました。'],
  ['We close the notebook and take the path uphill. The sea remains visible between the trees. At the top, a green gate stands open, and the garden waits quietly beyond it.','手帳を閉じて、坂道を上がります。木々の間からは、まだ海が見えます。坂の上では緑の門が開き、その向こうに静かな庭が待っていました。']
 ],
 [
  ['The garden gate opens onto a path lined with rosemary. A small brass bell hangs beside it, but there is no need to ring. A handwritten sign welcomes anyone who wants a quiet place to sit.','庭の門の先には、ローズマリーに囲まれた道が続いています。小さな真鍮のベルがありますが、鳴らす必要はありません。静かに座りたい人を迎える、手書きの看板がありました。'],
  ['A cat watches from the wall and then returns to the important business of sleeping in the sun. We choose a bench under a tree, leaving the sunny corner undisturbed.','塀の上の猫はこちらを眺め、すぐに日なたで眠るという大切な仕事に戻りました。日当たりのよい場所はそのままにして、木の下のベンチに座ります。'],
  ['The garden is not large, but every turn offers a different view. From one corner we can see the lighthouse. From another, there is only a row of clay pots and a bright patch of sky.','庭は大きくありませんが、曲がり角ごとに違う景色があります。灯台が見える場所もあれば、植木鉢の列と明るい空だけが見える場所もあります。'],
  ['Near the bench is a shallow bowl filled with rainwater. A bird lands on its edge, pauses, and takes a quick drink. We stay still long enough to see the tiny circles spreading across the surface.','ベンチのそばには、雨水のたまった浅い器があります。鳥が縁に降りて、少し待ってから水を飲みました。じっとしていると、水面に小さな輪が広がるところまで見えます。'],
  ['A gardener arrives with a basket of tools. She tells us the blue leaves on the signs were painted by a neighbor. Each one points toward a place where people are welcome to rest.','道具を入れたかごを持って、庭の手入れをする人が来ました。看板の青い葉は近所の人が描いたもので、休める場所を示しているのだと教えてくれました。'],
  ['We open the notebook again. This time the page holds a drawing of the gate and a few words about the bird. It is not an accurate drawing, but it will be enough to remember this morning.','もう一度手帳を開きます。今度は門の絵と、鳥についての短い言葉を書きました。正確な絵ではありませんが、今朝を思い出すには十分です。'],
  ['Before leaving, we walk once around the garden. New leaves are growing beside the older ones. Some flowers are still closed. There is no single moment when everything here is finished.','帰る前に、庭を一周します。古い葉のそばには新しい葉が育ち、まだ閉じたままの花もあります。ここでは、すべてが完成する一瞬というものはないようです。'],
  ['Beyond the far gate, another path returns to the sea. We thank the gardener and follow it downhill. The lighthouse is closer now, and a warm wind moves through the grass.','奥の門の先には、海へ戻る別の道があります。庭の人にお礼を言って、坂を下ります。灯台は先ほどより近く、暖かい風が草の間を通り抜けていきます。']
 ],
 [
  ['The path reaches the shore on the other side of the lighthouse. Here the waves are louder and the stones are smooth. We find a place to sit, with enough room to watch the water without blocking the path.','道は灯台の反対側の海岸に出ました。こちらでは波の音が大きく、石は滑らかです。道をふさがずに水を眺められる場所を見つけ、腰を下ろします。'],
  ['A family is looking for shells farther along the beach. Each discovery is carried carefully to a flat stone. After a while, they put most of the shells back where they found them.','少し先の浜辺では、家族が貝殻を探しています。見つけるたびに平らな石へ大切に運んでいますが、しばらくすると、ほとんどを元の場所に戻していました。'],
  ['We think about the garden and its unfinished flowers. There is comfort in a place that asks for nothing to be completed today. The walk has no checklist, and the notebook has room for another day.','庭と、まだ開いていなかった花のことを考えます。今日中に何かを完成させなくてよい場所は、気持ちを楽にしてくれます。散歩にはチェックリストがなく、手帳には明日も書く余白があります。'],
  ['On the way back, we choose a different street. A bakery has opened its door. We buy a small loaf wrapped in paper, still warm enough to hold through the bag.','帰りは違う通りを選びました。パン屋の扉が開いています。紙に包まれた小さなパンを買うと、袋越しにもまだ温かさが伝わってきました。'],
  ['The café near the harbor is busy now. We recognize the chairs we saw earlier, but someone has added a vase of yellow flowers to the table. A familiar place can change while we are away.','港の喫茶店は、もうにぎわっています。朝に見た椅子は同じですが、テーブルには黄色い花の入った花瓶が増えていました。留守にしている間にも、見慣れた場所は変わります。'],
  ['We stop at the first bench one last time. The sea is blue instead of silver. The boat from the morning is tied beside the harbor wall, and someone is folding a sail on the deck.','最初のベンチで最後にもう一度休みます。海は銀色から青色に変わりました。朝の船は港の壁に沿ってつながれ、甲板では帆を畳む人がいます。'],
  ['In the notebook we write down the way to the garden. It will be easy to return, but we leave a little space beside the directions. Next time, there may be another turn we want to take.','手帳には庭への道順を書きました。また来るのは簡単ですが、道順の横には少し余白を残します。次は、別の角を曲がりたくなるかもしれません。'],
  ['At home, the bread is still a little warm. We place the notebook by the window and open it to the drawing of the green gate. The walk is over, but the quiet feeling stays for a while.','家に着いても、パンは少し温かいままでした。手帳を窓辺に置き、緑の門を描いたページを開きます。散歩は終わりましたが、静かな気分はもうしばらく続きます。']
 ]
];
export function paragraphs(lang: Locale, chapter: number) {
 return chapters[chapter-1].map(pair=>pair[lang === 'ja' ? 1 : 0]);
}
export const storyTitle = (lang: Locale) => text(lang,'A walk by the sea','海辺の散歩');
