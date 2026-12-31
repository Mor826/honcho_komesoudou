// 完走特典アーカイブ ＆ エンディング図鑑（Utils.loadScriptOnce による遅延ロード・2段階アンロック対応）
window.Honcho = window.Honcho || {};

window.Honcho.Archive = (function () {
  function renderInto(container) {
    const Utils = window.Honcho.Utils;
    const Config = window.Honcho.Config;
    const meta = window.Honcho.Storage.loadMeta();
    const mv = window.Honcho.Storage.getMultiverseStatus();

    const isCleared = meta.cleared > 0 || Boolean(mv.honchoRice && mv.honchoRice.cleared);
    const isHardCleared = meta.hardCleared > 0 || Boolean(mv.honchoRice && mv.honchoRice.hardCleared);

    // エンディング図鑑（未クリアでも一覧と達成状況を確認可能）
    const catalogHtml = Config.ENDINGS_CATALOG.map((item) => {
      const cnt = (meta.unlockedEndings && meta.unlockedEndings[item.id]) || 0;
      return `
        <div class="catalog-item ${cnt > 0 ? 'unlocked' : ''}">
          <div><strong>${item.icon} ${cnt > 0 ? Utils.escapeHtml(item.name) : '？？？'}</strong> ${
        cnt > 0 ? `<span class="small-note">（達成 ${cnt}回）</span>` : ''
      }</div>
          <div class="small-note">条件目安：${Utils.escapeHtml(item.hint)}</div>
        </div>
      `;
    }).join('');

    const mvNotes = [];
    if (mv.taisei && mv.taisei.cleared) {
      mvNotes.push('📜 『大政稟議 1840–1870』完走記録を確認：幕末の大改修で築かれた新律令と昌平坂・小石川御薬園の学統が、百五十年後の本朝の台所を支えています。');
    }
    if (mv.senbatsu && (mv.senbatsu.cleared || mv.senbatsu.won)) {
      mvNotes.push('🚩 『選抜兵棋演習：武芸祭』完走記録を確認：武州の本家で正座していた甥・次郎は、武州横浜伝習所付属の総大将として武芸祭の盤面へ挑んでいます。');
    }
    if (mv.gungitaku && (mv.gungitaku.cleared || mv.gungitaku.won)) {
      mvNotes.push('🍶 『軍議卓：鳥羽伏見の戦い』完走記録を確認：冠位と大型タイピンの重圧から唯一ログアウトできる聖域『OB会館』は、やがて甥の次郎たちにも受け継がれます。');
    }
    if ((mv.labScale && mv.labScale.cleared) || (mv.labscale && mv.labscale.cleared)) {
      mvNotes.push('🧪 『ラボ・スケール』完走記録を確認：本家の茶の間で窒素肥料を増産してくれた兄（化学工房の親方）は、いずこの世でも現場と本部の板挟みに強い技術屋です。');
    }

    const lockedNoticeHtml = !isCleared
      ? `<div class="archive-sec">
           <h4>🔒 完走特典史料（未解禁）</h4>
           <p>いずれかの難易度で全十二ヶ月を一度完走（エンドSS / S / A / B達成）すると、<strong>『主計寮経済白書（おこめ券本位制と五穀準備論争）』</strong>および<strong>『典薬寮×武州料理髪上：外米・五穀救荒献立集』</strong>が解禁されます。</p>
           <p class="small-note">※さらに高難度モード完走で、極秘付録『権主計頭（姉上）の婚活苦戦記録』が追加解禁されます！</p>
         </div>`
      : `
        <section class="archive-sec">
          <h4>📜 一、主計寮経済白書：おこめ券本位制と「五穀準備拡張規定」論争</h4>
          <p>本朝の通貨『おこめ券（および電子米穀手帳）』は、国内と南洋道三毛作の実物米収穫高を物理的な裏付け（ベースマネー）とし、無利子国債の通貴・富裕公民による<strong>「自主奉納償却（自ら償還請求権を放棄して家門の徳を刻む逆・徳政令）」</strong>と合わせてインフレ・外資投機を構造的に排除してきた。</p>
          <p>また中央政府の予算規模が極めてスリムである一方、全国数万の郷里（里と家門）が無償の『雑徭』と『おこころざし（差し入れ競争）』で自律稼働しているため、市場外取引が巨大すぎて国際機関のGDPモデルでは国力を正しく計測できない。</p>
          <p><strong>なぜ中庸派の『おむぎ券（補助通貨）』が地雷なのか：</strong>幕末開国時の金銀比価問題と同様、法定交換レートで二種類の穀物通貨を並行流通させれば<strong>グレシャムの法則（悪貨は良貨を駆逐する）</strong>が作動し、凶作時に価値の上がった『おこめ券』が全国の大福帳へ退蔵されて市場から蒸発してしまう。ゆえに<strong>「市中流通はおこめ券一本を死守し、主計寮の発行準備資産バスケットにのみ五穀備蓄を熱量換算で算入する」</strong>という新律令二・一こそが唯一の正道であった。</p>
        </section>

        <section class="archive-sec">
          <h4>🍛 二、典薬寮（小石川御薬園）× 武州料理髪上謹製：外米・五穀救荒献立集</h4>
          <ul>
            <li><strong>横浜『船員滞在宿』流・鶏油五穀炒飯（洋風ピラフ）</strong>：粘りの少ない輸入長粒米に麦・粟を混ぜ、鶏油と瀬戸内専売塩、刻み根菜で香ばしく炒め上げた一品。港の外国船員から武州の学生まで大人気。</li>
            <li><strong>小石川御薬園直伝・カカオ隠し味の薬膳咖喱（カレー）</strong>：典薬寮の本草香辛料に長崎オランダ通りのカカオを微量溶かし込んだ滋養強壮献立。パサつく外米との相性が抜群で、江戸・大阪の自粛不況を吹き飛ばした立役者。</li>
            <li><strong>郷土軍直会（なおらい）名物・早生十割蕎麦と羆（くま）汁</strong>：空き庭で六十日収穫できる早生蕎麦に、巻狩りで授かった山の神（羆・猪）の脂と根菜・味噌を合わせた北国最強の防寒救荒食。</li>
            <li><strong>酒蔵救済・吟醸酒粕と甘藷（サツマイモ）の蒸し羊羹</strong>：青木昆陽ゆかりの甘藷と酒蔵の酒粕を合わせた無砂糖甘味。残業明けの権主計頭（姉上）の密かな大好物。</li>
          </ul>
        </section>

        <section class="archive-sec">
          <h4>${isHardCleared ? '💌 三、【武州本家・極秘保管】権主計頭（姉上）の婚活苦戦記録' : '🔒 三、【極秘付録】権主計頭（姉上）の婚活苦戦記録（高難度完走で解禁）'}</h4>
          ${
            isHardCleared
              ? `<p>昌平坂学問所付属から「才媛（国二）で実家に残る」はずが、うっかり国司元服と高等学校を突破して<strong>大名格の武士・五位通貴（大型タイピン着用）</strong>へ昇り詰めてしまった姉上。兄嫁や大叔母が善意で持ってくる縁談は、毎回以下の悲劇を辿っている。</p>
                 <ul>
                   <li><strong>事例壱（旗本格・他省庁奏任官との見合い）</strong>：料亭の襖を開けた瞬間、姉上の冠位ネクタイと大型タイピンを見た相手が典礼規定に従って下座へ平伏。終始「主計寮への予算陳情と業務報告」で二時間が終了。</li>
                   <li><strong>事例弐（同格の独身大名格・五位以上を探した結果）</strong>：該当者が「北京（稚内）で氷点下三十度のなか素手同然で羆と蝦夷の親玉を追い回す脳筋防人将校」か「伝習所の研究室から三ヶ月出てこない鍋島系マッド親方」しか残っておらず白紙に。</li>
                   <li><strong>本家茶の間の余波</strong>：酔った姉上がポロリと零した「……もう面倒だし、次郎が元服して落ち着いたら本家で……」という一言を廊下で聞いてしまった甥の次郎（十五歳）は、その日以来、姉上の前では一ミリも背筋を崩さず『姉上！』と大声で呼ぶようになったという。</li>
                 </ul>`
              : '<p class="small-note">※高難度モード『二年連続大冷夏・複合危機』を完走（エンドSS/S/A/B）すると、武州本家の茶の間に封印された極秘記録が閲覧可能になります。</p>'
          }
        </section>
      `;

    container.innerHTML = `
      <div class="archive-wrap">
        <section class="archive-sec">
          <h4>🏅 結末図鑑（全${Config.ENDINGS_CATALOG.length}種）＆ 通算執務記録</h4>
          <p class="small-note">通算執務：<strong>${meta.played}回</strong> ／ 完走：<strong>${meta.cleared}回</strong>（勲三等［SS］：${meta.rankSS || 0}回 ／ 勲四等［S］：${meta.rankS}回 ／ 感状［A］：${meta.rankA}回 ／ 電子血判お遍路［B］：${meta.rankB}回 ／ 高難度完走：${meta.hardCleared}回） ／ 最高徳：<strong>${meta.bestVirtue}</strong> ／ 最多電子血判：<strong>${meta.maxBloodSeals}万筆</strong></p>
          <div class="catalog-grid">${catalogHtml}</div>
        </section>
        ${lockedNoticeHtml}
        <section class="archive-sec">
          <h4>🔗 シリーズ連動記録</h4>
          ${
            mvNotes.length
              ? `<ul>${mvNotes.map((n) => `<li>${Utils.escapeHtml(n)}</li>`).join('')}</ul>`
              : '<p class="small-note">※同一ブラウザで姉妹作（『大政稟議』『選抜兵棋演習』『軍議卓』『ラボ・スケール』）を完走すると、一族の連動小話が追記されます。</p>'
          }
        </section>
        <section class="archive-sec" style="border-bottom:none;">
          <h4>🌐 姉妹作ポータル（ブラウザ完結SLGシリーズ）</h4>
          <ul>
            <li><a href="https://mor826.github.io/senbatsu-heiki-enshu/" target="_blank" rel="noopener noreferrer"><strong>『選抜兵棋演習：武芸祭』</strong></a> ── 甥・次郎が武州横浜伝習所付属の総大将として挑む選抜兵棋演習SLG</li>
            <li><a href="https://mor826.github.io/gungitaku/" target="_blank" rel="noopener noreferrer"><strong>『軍議卓：鳥羽伏見の戦い』</strong></a> ── 現代のOB会館から鳥羽伏見の軍議盤面を紐解く歴史兵棋SLG</li>
            <li><a href="https://mor826.github.io/taisei_ringi/" target="_blank" rel="noopener noreferrer"><strong>『大政稟議 1840–1870』</strong></a> ── 幕末30年の大改修を経て「新律令」を築き上げる政体運営SLG</li>
            <li><a href="https://mor826.github.io/lab-scale/" target="_blank" rel="noopener noreferrer"><strong>『ラボ・スケール（LAB SCALE）』</strong></a> ── 研究開発と現場スケールアップの板挟みを捌く化学工学運営SLG</li>
            <li><a href="https://mor826.github.io/tactical-command-td/" target="_blank" rel="noopener noreferrer"><strong>『Tactical Command (TD)』</strong></a> ── 戦術防衛指揮シミュレーション</li>
            <li><a href="https://mor826.github.io/tactical-command-cic/" target="_blank" rel="noopener noreferrer"><strong>『Tactical Command: CIC』</strong></a> ── 戦闘指揮所（CIC）レーダー戦術シミュレーション</li>
          </ul>
        </section>
      </div>
    `;
  }

  return { renderInto };
})();
