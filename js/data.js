/* ============================================================
   北海道賞雪 2027/01 — 行程資料
   這份檔案是整個網站的「資料來源」，之後要改行程、裝備、
   金額，直接改這裡的物件即可，不需要碰 HTML。
   ============================================================ */

/* 旅伴名單：id 對應 localStorage 存的身份、avatar 對應 SVG symbol、
   color 對應 CSS 變數（珊瑚粉/山吹黃/水色/若竹綠），用來上色 Q 版人物的衣服 */
const PEOPLE = [
  { id: "awei", name: "阿緯", fullName: "葉俊緯", avatar: "avatar-awei", color: "mizu", gender: "male" },
  { id: "zhiyang", name: "致養", fullName: "吳致養", avatar: "avatar-zhiyang", color: "yamabuki", gender: "male" },
  { id: "fengwei", name: "鋒瑋", fullName: "陳鋒瑋", avatar: "avatar-fengwei", color: "coral", gender: "male" },
  { id: "yunting", name: "云婷", fullName: "鄭云婷", avatar: "avatar-yunting", avatarAlt: "avatar-yunting-1", color: "coral", gender: "female" },
  { id: "shengzhao", name: "陞埜", fullName: "黃陞埜", avatar: "avatar-shengzhao", color: "wakatake", gender: "female" },
  { id: "haidi", name: "海蒂", fullName: "劉海蒂", avatar: "avatar-haidi", color: "mizu-soft", gender: "female" },
  { id: "simin", name: "思旻", fullName: "吳思旻", avatar: "avatar-simin", color: "yamabuki-soft", gender: "female" }
];

const TRIP_DATA = {
  title: "北海道賞雪",
  subtitle: "2027 冬 · 洞爺湖 · 登別 · 富良野 · 札幌",
  startDate: "2027-01-02T08:00:00+08:00", // 出發倒數基準（台中清泉崗機場集合時間）
  endDate: "2027-01-09T19:55+08:00",

  flights: [
    {
      direction: "去程",
      date: "1/2 (六)",
      flightNo: "JX318",
      from: { code: "RMQ", name: "台中清泉崗" },
      to: { code: "CTS", name: "新千歲機場" },
      depart: "10:20",
      arrive: "15:00",
      note: "入關手續，新千歲機場可能需要排隊等候"
    },
    {
      direction: "回程",
      date: "1/9 (六)",
      flightNo: "JX319",
      from: { code: "CTS", name: "新千歲機場" },
      to: { code: "RMQ", name: "台中清泉崗" },
      depart: "16:00",
      arrive: "19:55",
      note: "提早到機場掛行李，出關後再逛免稅"
    }
  ],

  accommodations: [
    { dateRange: "1/2", name: "洞爺湖畔亭 Toya Kohantei Hotel", note: "面湖房型可遠眺羊蹄山；頂樓有露天溫泉，邊泡湯邊看湖景" },
    { dateRange: "1/3", name: "ホテルまほろば Hotel Mahoroba", note: "登別溫泉，螃蟹吃到飽晚餐" },
    { dateRange: "1/4 - 1/6", name: "Bestdayever", note: "富良野雪場旁小木屋" },
    { dateRange: "1/7 - 1/8", name: "東橫INN 北海道札幌站南口", note: "JR 札幌站南口步行約 5 分鐘，往返小樽、新千歲機場都方便" }
  ],

  // type: charter(包車) / uber / flight / walk
  transportMeta: {
    charter: { label: "包車", color: "coral" },
    uber: { label: "Uber／DiDi", color: "yamabuki" },
    flight: { label: "飛機", color: "mizu" },
    walk: { label: "步行", color: "wakatake" },
    ride: { label: "搭車", color: "wakatake" }
  },

  days: [
    {
      date: "1/2",
      weekday: "六",
      title: "出發日．飛往北海道",
      scene: "scene-toya",
      items: [
        { time: "8:00", place: "台中清泉崗機場 第 2 航廈", activity: "集合" },
        { time: "8:20", place: "台中清泉崗機場 第 2 航廈", activity: "登機手續", important: true },
        { type: "transport", transport: "flight", label: "JX318　【RMQ】10:20 起飛 → 【CTS】15:00 抵達", note: "國際線入境（排隊入境審查、領行李、海關）一般約 45 分鐘～1.5 小時，碰上多班國際線同時抵達會更久；預計 15:50～16:35 出關" },
        { time: "17:00", place: "新千歲機場", activity: "出關後搭包車前往飯店", note: "跟包車業者約 17:00 接機，刻意留 2 小時給入境排隊；提早出關的話，可以先在機場逛逛、買點東西吃，等司機來" },
        { type: "transport", transport: "charter", label: "包車前往「洞爺湖」，車程 1.5 小時（單程接送 ¥45,000）" },
        { time: "18:30", place: "洞爺湖畔亭飯店", activity: "Check in", note: "預計抵達時間（17:00 上車、車程 1.5 小時）；從飯店看往湖的方向可遠眺羊蹄山", stay: true },
        { time: "17:30-20:30", place: "洞爺湖畔亭飯店", activity: "自助晚餐", note: "晚餐時段 17:30-20:30（已跟飯店確認）；預計 18:30 抵達，還有約 2 小時可以吃，建議 Check in 後先吃飯再泡湯。提醒：如果入境排很久、預計 19:30 後才到，記得打電話告知飯店。懷石小火鍋、小烤肉爐、北海道海鮮，現煮拉麵、甜點、霜淇淋機、刨冰機都有；湖景窗邊座位很熱門", meal: true },
        { time: "", place: "洞爺湖畔亭頂樓", activity: "露天溫泉", note: "邊泡湯邊眺望洞爺湖夜景" },
        { time: "", place: "洞爺湖", activity: "湖邊散步看夜景", note: "附近可以去 Seicomart，這是北海道才有的便利商店" },
        { time: "21:00", place: "", activity: "鋒瑋 & 海蒂的兩人時間，請大家不要打擾", important: true }
      ]
    },
    {
      date: "1/3",
      weekday: "日",
      title: "洞爺湖 → 登別地獄谷",
      scene: "scene-jigokudani",
      items: [
        { time: "7:00-9:00", place: "洞爺湖畔亭飯店", activity: "飯店早餐", meal: true },
        { time: "10:00", place: "洞爺湖畔亭飯店", activity: "退房", stay: true },
        { time: "10:00-11:00", place: "洞爺湖", activity: "湖畔散步，依序逛：", stops: ["遠眺羊蹄山", "洞爺湖八景", "汽船棧橋", "湖底軌道", "小商店街"] },
        { type: "transport", transport: "charter", label: "包車前往「登別」，車程 1.5 小時（單程接送 ¥40,000）" },
        { time: "12:30", place: "Mahoroba", activity: "放行李" },
        { time: "13:00", place: "溫泉市場", activity: "閻魔炒麵（使用北海道小麥平打麵、特製醬汁與當地海鮮快炒）；登別硫磺泉溫泉蛋、蒸蛤蠣、炸牡蠣", note: "⚠️ 提醒：無法預約，只能現場排隊，可以視人潮情況決定要吃這間還是別間", meal: true },
        { time: "14:30-16:00", place: "地獄谷", activity: "拍照、看景", note: "1/3 日落約 16:15，提早到 14:30 開始才拍得到天亮的地獄谷；冬季步道積雪結冰，建議大家帶冰爪", highlight: true },
        { time: "16:00-17:30", place: "登別溫泉街", activity: "逛街，依序走：", note: "閻魔堂「地獄の審判」機關表演場次 10:00、11:00、13:00、15:00、17:00、20:00、21:00，這段可以看 17:00 那場；天候不佳可能停演，出發前看一下官網公告", stops: ["貴泉堂本店（鬼怪紀念品）", "玉川本店（老字號伴手禮）", "閻魔堂（閻魔王機關表演）"] },
        { time: "17:30", place: "Mahoroba", activity: "Check in", stay: true },
        { time: "18:00", place: "Mahoroba", activity: "自助晚餐：北海道螃蟹吃到飽（長腳蟹、帝王蟹）、生魚片、干貝、甜蝦、鮭魚卵海鮮丼 DIY；開放式廚房現烤海鮮、天婦羅、拉麵、牛排", meal: true },
        { time: "", place: "", activity: "泡溫泉、休息" }
      ]
    },
    {
      date: "1/4",
      weekday: "一",
      title: "移動日．前進富良野雪場",
      scene: "scene-travel",
      items: [
        { time: "7:00-9:00", place: "Mahoroba", activity: "飯店早餐", meal: true },
        { time: "9:30", place: "Mahoroba", activity: "Check out", stay: true },
        { type: "transport", transport: "charter", label: "包車前往「富良野市區」，車程 3 小時（本日約 8 小時包車，總費用 ¥75,000）" },
        { time: "12:30", place: "富良野市區", activity: "午餐", note: "待討論，可參考美食清單", foodLink: "furano", meal: true },
        { type: "transport", transport: "charter", label: "包車前往「北の峰」雪場，車程約 10-15 分鐘" },
        { time: "14:00-15:15", place: "Rhythm Furano", activity: "雪具租借、尺寸確認、試穿", note: "人多量尺寸、試穿比較花時間，多留一點；事先線上預約可從 13:00 起取件", highlight: true },
        { type: "transport", transport: "charter", label: "包車前往「CoopSapporo 超市 富良野店」，車程 14 分鐘" },
        { time: "15:30-16:30", place: "CoopSapporo 超市 富良野店", activity: "採買食材，一起帶回民宿", note: "記得買 1/5、1/6、1/7 三天的早餐" },
        { type: "transport", transport: "charter", label: "包車前往「Bestdayever」" },
        { time: "17:00", place: "Bestdayever", activity: "Check in", note: "包車在這裡結束；本日包車 8 小時（9:30 出發，17:30 前要結束），中間留了約 30 分鐘緩衝，雪天路況讓車程拉長時可以先壓縮超市採買時間", stay: true },
        { time: "18:00", place: "Bestdayever", activity: "晚餐", note: "待討論，可參考美食清單", foodLink: "furano", meal: true }
      ]
    },
    {
      date: "1/5",
      weekday: "二",
      title: "富良野滑雪 Day 1",
      scene: "scene-snowboard-1",
      planNote: "市區移動已另外找包車，時間和費用確認後更新；Uber、DiDi 先下載好 App、綁好付款方式當備案（7 人加雪具要叫 2 台）",
      items: [
        { time: "07:00-08:00", place: "Bestdayever", activity: "起床吃早餐", note: "1/4 先在超市買好，在小木屋吃；北の峰纜車站的餐廳 10:00 才開，來不及當早餐", meal: true },
        { type: "transport", transport: "uber", label: "08:15 出發，搭 Uber／DiDi 前往「北の峰」，車程 10 分鐘" },
        { time: "09:00-12:00", place: "北の峰", activity: "教練課", highlight: true },
        { time: "12:00-13:00", place: "北の峰", activity: "午餐休息", meal: true },
        { time: "13:00-16:00", place: "北の峰", activity: "教練課", highlight: true },
        { time: "16:00-17:00", place: "北の峰", activity: "自由滑雪", note: "北の峰一般纜車 16:00 停駛，16:00 後只剩夜間纜車（北の峰第1高速リフト，平日 16:00-18:00），需另購夜間票（平日大人 ¥3,100，2026-27 官網）；白天的票能不能搭夜間纜車可洽雪場 0167-22-1111" },
        { type: "transport", transport: "uber", label: "搭 Uber／DiDi 前往「森林精靈露台（ニングルテラス）」" },
        { time: "18:00", place: "森林精靈露台（ニングルテラス）", activity: "夜間點燈散策、手作工坊小店", note: "園區內有賣小吃，可以在這邊先墊墊肚子", highlight: true },
        { time: "19:00", place: "ふらの歓寒村（Kan Kan Mura）", activity: "雪地點燈活動", note: "開放時間 16:00-20:00，最後入場 19:30；入場料每人 ¥500，不用預約（官網 2026-27，期間 12/23-2/28，視積雪調整）", highlight: true },
        { type: "transport", transport: "uber", label: "搭 Uber／DiDi 前往「Bestdayever」，車程 10 分鐘" },
        { time: "20:00", place: "Bestdayever", activity: "晚餐", note: "待討論，可參考美食清單", foodLink: "furano", meal: true }
      ]
    },
    {
      date: "1/6",
      weekday: "三",
      title: "富良野滑雪 Day 2",
      scene: "scene-snowboard-2",
      planNote: "市區移動已另外找包車，時間和費用確認後更新；Uber、DiDi 先下載好 App、綁好付款方式當備案（7 人加雪具要叫 2 台）",
      items: [
        { time: "07:00-08:00", place: "Bestdayever", activity: "起床吃早餐", note: "1/4 先在超市買好，在小木屋吃；北の峰纜車站的餐廳 10:00 才開，來不及當早餐", meal: true },
        { type: "transport", transport: "uber", label: "08:15 出發，搭 Uber／DiDi 前往「北の峰」，車程 10 分鐘" },
        { time: "09:00-12:00", place: "北の峰", activity: "教練課", highlight: true },
        { time: "12:00-13:00", place: "北の峰", activity: "午餐休息", meal: true },
        { time: "13:00-17:00", place: "北の峰", activity: "自由滑雪", note: "北の峰一般纜車 16:00 停駛，16:00 後只剩夜間纜車（北の峰第1高速リフト，平日 16:00-18:00），需另購夜間票（平日大人 ¥3,100，2026-27 官網）；白天的票能不能搭夜間纜車可洽雪場 0167-22-1111", highlight: true },
        { type: "transport", transport: "uber", label: "搭 Uber／DiDi 前往「Bestdayever」，車程 10 分鐘" },
        { time: "18:00", place: "Bestdayever", activity: "晚餐", note: "待討論，可參考美食清單", foodLink: "furano", meal: true }
      ]
    },
    {
      date: "1/7",
      weekday: "四",
      title: "富良野滑雪 Day 3 → 移動札幌薄野",
      scene: "scene-snowboard-3",
      items: [
        { time: "08:00-09:00", place: "Bestdayever", activity: "起床吃早餐", note: "1/4 先在超市買好，在小木屋吃；北の峰纜車站的餐廳 10:00 才開，來不及當早餐", meal: true },
        { type: "transport", transport: "uber", label: "搭 Uber／DiDi 前往「北の峰」，車程 10 分鐘" },
        { time: "10:00-11:30", place: "北の峰", activity: "快樂滑雪", highlight: true },
        { time: "11:30-12:15", place: "北の峰", activity: "午餐", note: "雪場內用餐，餐廳選擇依現場為主", meal: true },
        { time: "12:15-13:15", place: "北の峰", activity: "快樂滑雪", note: "13:15 收板，慢慢走去還雪具", highlight: true },
        { time: "13:30-14:00", place: "Rhythm Furano", activity: "歸還雪具", note: "⚠️ 提醒：雪衣、雪褲用租的人還完就沒得穿，記得另外帶保暖外套和褲子，等一下還要坐狗雪橇。包車 14:00 在 Rhythm 接人，之後同一台車一路載到札幌：Bestdayever 拿行李 → YUMA → 札幌，中途停靠、等候都跟包車業者先確認（原本報價為單程接送 ¥46,000）" },
        { type: "transport", transport: "charter", label: "包車回「Bestdayever」拿行李，車程約 10 分鐘" },
        { time: "14:15", place: "Bestdayever", activity: "拿行李、Check out", note: "⚠️ 待確認：訂房網站寫 10:00 前退房，正在詢問能不能把行李寄放到 14:15。建議早上出門滑雪前就先把行李打包好，回來直接搬上車", stay: true },
        { type: "transport", transport: "charter", label: "同一台包車前往「YUMA（遊馬）」，車程約 5-10 分鐘，行李留在車上" },
        { time: "14:30-15:15", place: "YUMA（遊馬）", activity: "體驗狗狗拉雪橇", note: "狗雪橇冬季營業 9:00-15:00（旅遊網站資料），體驗約 20-30 分鐘（含說明），所以要在 15:00 前開始；預約時順便確認最晚幾點可以開始；已寄信預約，等店家回覆；電話 0167-23-5110", highlight: true, needsBooking: true },
        { type: "transport", transport: "charter", label: "同一台包車直接前往「東橫INN 北海道札幌站南口」，車程約 2 小時" },
        { time: "17:15", place: "東橫INN 北海道札幌站南口", activity: "Check in", note: "⚠️ 提醒：東橫INN 是現場付款，Check in 時各房自己付。1/7、1/8 兩晚合計每間費用：雙人房 ¥27,610（阿緯＆云婷、致養＆陞埜、鋒瑋＆海蒂），思旻單人房 ¥19,400", stay: true },
        {
          time: "17:45-19:45",
          place: "狸小路／大通一帶",
          activity: "自由逛街：以下幾個點都在附近，大家自由選擇想去哪逛，不用照順序一個一個跑",
          note: "19:45 在 SHO-RIN 薄野本店集合吃湯咖哩。ちいかわらんど 2025/7 改裝後疑似改為事前預約制，想去的話請先上官網或電話 011-213-0313 確認入場方式；電視塔前的人行天橋是日劇《First Love 初戀》取景地，晴道走過這座橋尋找投幣洗衣店",
          highlight: true,
          stopsUnordered: true,
          stops: [
            "狸小路商店街：逛街、Shopping",
            { name: "ボークス札幌ショールーム：volks 公仔模型店（PIVOT CROSS 6F，大通駅步行約 2 分鐘）", map: "https://maps.app.goo.gl/cPWtv4hqPiAcy2W79" },
            { name: "ちいかわらんど 札幌パルコ店：吉伊卡哇周邊商店（札幌PARCO本館地下2F，大通駅直結，可能需預約）", map: "https://maps.app.goo.gl/Yyask5Y449bMp9DR9" },
            "大通公園／札幌電視塔：電視塔夜景、天橋拍照"
          ]
        },
        { time: "19:45", place: "SHO-RIN 薄野本店", activity: "湯咖哩", note: "暫定，可從口袋名單改指定其他店；晚上 17:00 開到 03:00（週日到 01:00），湯賣完就收；不定休，且湯售完即打烊，建議事先訂位", needsBooking: true, meal: true, foodLink: "sapporo", tentative: true, mealLabel: "晚餐（暫定 SHO-RIN 湯咖哩）" },
        {
          time: "21:15",
          place: "薄野街區",
          activity: "看夜景、拍照：薄野十字路口（NIKKA 威士忌大看板）、札幌路面電車、COCONO SUSUKINO、元祖札幌拉麵橫丁、薄野南側霓虹街道",
          note: "ホワイトイルミネーション（白色燈飾）點燈 16:30-22:00，駅前通會場到 2/11；想看的話今晚 22:00 前順路看，或 1/8 再看，當天動態調整",
          highlight: true
        },
        { time: "22:45~", place: "SEIS（せいす）", activity: "居酒屋：喝酒、續攤", note: "暫定，可從口袋名單改指定其他店。口袋名單裡的狸小路人氣創意日式居酒屋，以北海道新鮮海鮮、釜炊米飯及精選日本酒聞名；<a href=\"https://maps.app.goo.gl/9dPNq4UNr8oBnPWp8\" target=\"_blank\" rel=\"noopener\">Google 地圖</a>", foodLink: "sapporo", meal: true, tentative: true, mealLabel: "宵夜（暫定 SEIS 居酒屋）" }
      ]
    },
    {
      date: "1/8",
      weekday: "五",
      title: "自由活動日：小樽",
      scene: "scene-otaru",
      planNote: "這天沒有包車，交通以 JR／巴士為主；札幌雪祭要 2/4-2/11 才開始，ホワイトイルミネーション（白色燈飾）點燈 16:30-22:00：駅前通到 2/11、札幌站南口和赤れんが一帶 1 月也有，大通會場只到 12/25；1/7 或 1/8 晚上看狀況動態調整",
      items: [
        { time: "07:30-08:30", place: "札幌市區／小樽", activity: "吃早餐", note: "不在東橫INN吃早餐，改在札幌市區或抵達小樽後再吃；目標搭 09:00 祝津線巴士去水族館，札幌吃的話約 08:15 前要搭上 JR，若在小樽吃則要更早出發；待討論，可參考札幌／小樽美食清單", meal: true, foodLink: ["otaru", "sapporo"], mealLabel: "早餐（札幌市區或小樽）" },
        { type: "transport", transport: "ride", label: "搭 JR 前往「小樽駅」，車程約 35 分鐘" },
        { type: "transport", transport: "ride", label: "轉搭中央巴士前往「小樽水族館」，小樽駅前 3 號乘車處上車，車程約 20-25 分鐘。去程發車（Jorudan 1/8 時刻）：11 祝津線 07:25、08:25、09:00、10:00；10 おたる水族館線 08:40、09:40、10:40；直行 10 號 10:20 起每小時一班。建議搭 09:00 祝津線早點到、不用趕（約 09:25 到，10:00 開館）；沒搭上還有 09:40" },
        { time: "10:00-13:00", place: "小樽水族館", activity: "參觀小樽水族館、看企鵝散步", note: "冬季營業時間 10:00～16:00（最後入館為閉館前 30 分鐘，即 15:30）；企鵝散步每日場次：11:30、12:40、13:30、14:40（共 4 場），這個時段可以看 11:30、12:40 兩場；旅遊網站建議參觀約 2-3 小時，館內有坡度", highlight: true },
        { type: "transport", transport: "ride", label: "搭巴士返回「小樽駅」，車程約 20-25 分鐘。回程發車（Jorudan 1/8 時刻）：12:32、12:50（直行）、13:06、13:32、13:50（直行）、14:06；13:00 離館可搭 13:06 おたる水族館線或 13:32 祝津線" },
        { time: "13:30-14:30", place: "三角市場", activity: "海鮮市場、海鮮丼", note: "暫定，可從口袋名單改指定其他店；營業時間：市場 6:00-17:00、食堂約 7:00-17:00（各店不同），13:30 去時間沒問題；JR小樽駅旁，以新鮮海膽、帝王蟹及豪華海鮮丼聞名；<a href=\"https://maps.app.goo.gl/7qii2Y9oG7diXLYs6\" target=\"_blank\" rel=\"noopener\">Google 地圖</a>", meal: true, foodLink: "otaru", tentative: true, mealLabel: "午餐（暫定 三角市場）" },
        { time: "14:30-16:00", place: "小樽運河", activity: "攝影師拍照＋運河散策", note: "已約攝影師拍照（方案 90 分鐘），三角市場吃完就過去，拍完再慢慢逛小樽；集合地點依攝影師安排。沿岸保留復古石造倉庫，冬季白雪與煤氣燈交織；<a href=\"https://maps.app.goo.gl/ofiSEMWCHacASSAG9\" target=\"_blank\" rel=\"noopener\">Google 地圖</a>", highlight: true },
        {
          time: "16:00-17:45",
          place: "小樽市區",
          activity: "自由逛街＋吃點心：看到什麼吃什麼，逛到哪吃到哪",
          note: "堺町通り商店街沿途可順遊以下幾間特色店，純參考不用每間都排，每間的營業時間標在店名後面。⚠️ 提醒：堺町通り的店大多 17:30-18:00 就打烊，ちいかわ、SNOOPY 茶屋 17:30 關門，想去的話拍完照先去；蒸氣鐘在戶外，天黑後也能拍。營業時間可能變動，出發前再查一次；<a href=\"https://maps.app.goo.gl/q23VrpgVncU815dB6\" target=\"_blank\" rel=\"noopener\">Google 地圖</a>",
          foodLink: "otaru",
          meal: true,
          mealLabel: "點心（堺町通り逛街）",
          stops: [
            { name: "ポプラファーム小樽店 哈蜜瓜冰淇淋（10:30-18:30，L.O. 18:00；在出抜小路內）", map: "https://maps.app.goo.gl/YVuM2bcshN9LMxDq9" },
            { name: "オルゴール堂海鳴楼（營業時間未查到，出發前確認）", map: "https://maps.app.goo.gl/JvBhQEPqhR6faEnD7" },
            { name: "ちいかわもぐもぐ本舗 小樽店（9:30-17:30）", map: "https://maps.app.goo.gl/pTsM19btoabbwpkRA" },
            { name: "SNOOPY茶屋 小樽店（9:30-17:30，外帶 17:00 截止）", map: "https://maps.app.goo.gl/UD2HqVktEy7HnJVc9" },
            { name: "小樽オルゴール堂蒸気からくり時計（戶外，隨時可看）", map: "https://maps.app.goo.gl/J8CCXNP465eWRzAT7" },
            { name: "小樽オルゴール堂 本館（9:00-18:00）", map: "https://maps.app.goo.gl/arHtz6bzMWL9m4mA8" }
          ]
        },
        { type: "transport", transport: "ride", label: "從小樽駅前 4 號乘車處搭中央巴士 9 天狗山ロープウェイ線上山。上山發車（Jorudan 1/8 時刻）：17:40、18:10、18:40、19:10，建議搭 18:10" },
        { time: "18:30-19:30", place: "天狗山", activity: "搭纜車看夜景", note: "北海道三大夜景之一；冬季上山末班纜車 19:48，下山末班 20:00；為了趕渡海家最後點餐，19:30 前要下山搭巴士；<a href=\"https://maps.app.goo.gl/w6o7pMmhCVdetj3H7\" target=\"_blank\" rel=\"noopener\">Google 地圖</a>", highlight: true },
        { type: "transport", transport: "ride", label: "搭 9 天狗山ロープウェイ線巴士返回「小樽駅前」。下山發車（Jorudan 1/8 時刻）：19:07、19:37、20:07、20:42、21:17（末班），建議搭 19:37" },
        { time: "20:00-20:45", place: "らーめん渡海家", activity: "晚餐：拉麵", note: "暫定，可從口袋名單改指定其他店；在 JR 小樽駅附近，不在堺町通り商店街上，所以安排在天狗山下山回到車站後、搭 JR 回札幌前吃；最後點餐 20:30，下山務必搭 19:37 的巴士（20:07 那班到站可能趕不上）。營業時間 11:00-15:00、17:00-21:30（L.O. 20:30），週二公休（各網站資訊不一，出發前建議電話確認 0134-24-6255）；<a href=\"https://maps.app.goo.gl/qFCS4Mm4smRy9jW46\" target=\"_blank\" rel=\"noopener\">Google 地圖</a>", meal: true, foodLink: "otaru", tentative: true, mealLabel: "晚餐（暫定 渡海家）" },
        { type: "transport", transport: "ride", label: "搭 JR 返回「札幌駅」，車程約 35 分鐘（小樽末班車 23:08，時間很寬裕）" },
        { time: "21:45~", place: "札幌市區", activity: "自由活動＋宵夜", note: "回到札幌後沒有安排行程，可自由逛薄野、看ホワイトイルミネーション（白色燈飾，22:00 熄燈，要看得趕快）或回飯店休息；宵夜待討論，可參考美食清單", meal: true, foodLink: "sapporo", mealLabel: "宵夜（札幌）" }
      ]
    },
    {
      date: "1/9",
      weekday: "六",
      title: "賦歸日",
      scene: "scene-flight-home",
      items: [
        { time: "9:00", place: "東橫INN 北海道札幌站南口", activity: "Check out", stay: true },
        { time: "9:30", place: "札幌市區", activity: "吃早餐", note: "待討論，可參考美食清單", meal: true, foodLink: "sapporo", mealLabel: "早餐" },
        { type: "transport", transport: "ride", label: "吃完早餐就出發，約 11:00 搭 JR 快速 Airport 前往「新千歲機場」，車程約 40 分鐘（非包車，當天沒有包車費用）" },
        { time: "12:00", place: "新千歲機場", activity: "提早抵達，買伴手禮、逛機場、吃午餐", note: "班機 16:00 起飛，時間很充裕，可以慢慢逛；行李託運櫃台幾點開放，出發前跟航空公司確認" },
        { time: "12:30", place: "新千歲機場 國內線航廈 4F", activity: "雪初音 SNOWMIKU SKY TOWN", note: "宣傳北海道觀光大使「雪未來（初音未來）」的精品店＋博物館；從國際線航廈走過去約 10 分鐘", people: ["yunting"] },
        { type: "transport", transport: "flight", label: "JX319　【CTS】16:00 起飛 → 【RMQ】19:55 抵達", note: "提早到機場掛行李，出境後再找東西吃、逛免稅" }
      ]
    }
  ],

  // 美食口袋名單（討論用，尚未指定到哪一餐），依地區分頁籤、依性質分類配色
  foodOptions: {
    regions: [
      {
        id: "furano",
        note: "富良野很多店年末年始會休到 1/5 左右，1/4、1/5 想去的店記得先打電話確認有沒有開。營業時間是網路上查到的資料，以店家當天公告為準。",
        label: "富良野",
        groups: [
          {
            category: "咖哩",
            color: "yamabuki",
            items: [
              { name: "湯咖哩 Furanoya", desc: "到北海道一定要吃的名物，富良野市區裡非常有名的店，口味不輸札幌大城市。口味很多，不知道要點什麼的話，通常雞肉湯咖哩最受歡迎。", map: "https://maps.app.goo.gl/k4GgGoMpkGgV1XuGA", hours: "11:30-21:00", hoursNote: "L.O. 20:00（食べログ寫到 20:00）；不定休，常大排長龍" },
              { name: "SURYA印度咖哩", desc: "尼泊爾式咖哩，搭配 nam 餅皮。如果你沒在日本吃過印度咖哩，一定要來試試，店員都是尼泊爾當地人，口味非常道地，nam 都是現烤出來的，讓人想一吃再吃。", map: "https://maps.app.goo.gl/KWjoRYeigjkb8B1v6", hours: "11:00-21:00", hoursNote: "L.O. 20:30；沒有固定公休" },
              { name: "唯我獨尊", desc: "可以說是富良野最有名的咖哩店，牛舌咖哩非常特別，不知道要點什麼的話就點什麼都有的綜合咖哩吧～～", map: "https://maps.app.goo.gl/oWtaY8jx8ssffsnY6", hours: "11:00-15:00, 17:00-20:00", closed: ["一", "五", "六", "日"], hoursNote: "食べログ目前寫只開週二～四；舊資料是 11:00-21:00、週一公休，資訊不一，建議電話確認 0167-23-4784" }
            ]
          },
          {
            category: "燒烤・鐵板燒",
            color: "coral",
            items: [
              { name: "てっぱん・お好み焼き まさ屋", desc: "富良野人氣鐵板燒店，簡單的英文也能電話訂位，最有名的是火焰豬肉，上菜時全場都會安靜，非常熱鬧且戲劇化的上菜～", map: "https://maps.app.goo.gl/jQr4vXFanVDp8Wzh7", hours: "11:30-15:00, 17:00-21:00", closed: ["四"], hoursNote: "L.O. 14:30／20:30；冬季訂位可能一個月前就滿" },
              { name: "忍火 燒肉店", desc: "市區燒肉最推的一家，店家有會講英文的服務人員，點餐可以用 iPad，來到日本當然一定要吃一餐要吃燒肉啦！", map: "https://maps.app.goo.gl/MFPjiWgmzJE2ZTEU7", hours: "16:30-22:00", closed: ["二"], hoursNote: "官網寫午餐暫停到 2027 春天，1 月只有晚餐；L.O. 21:30" }
            ]
          },
          {
            category: "義式・麵食",
            color: "mizu",
            items: [
              { name: "Rincontro", desc: "富良野最好吃的義大利麵，曾經上過米其林指南推薦，對義大利麵的麵體一點都不馬虎，小小的店就有十幾種不同的義大利麵體種類，座位很少，最好需要訂位。店裡常常放著義大利文的廣播，配上道地的食物，彷彿一秒飛到義大利～", map: "https://maps.app.goo.gl/ptWwPKQc7c2fq77M9", hours: "11:00-13:30, 18:00-20:00", closed: ["一"], hoursNote: "L.O. 13:00／19:30；座位少，建議訂位" },
              { name: "ピザ製作所ZIZI", desc: "小小的房子，充滿義大利跟家的味道。老闆是一對和藹可親的老夫妻，老爺爺真的是特地去義大利學回來的手藝～", map: "https://maps.app.goo.gl/qd3t7uCBjyim2ecC7", hours: "11:30-14:00, 18:00-22:00", closed: ["四"], hoursNote: "L.O. 21:30；週六日 11:30-21:00；冬季時間未確認" },
              { name: "支那虎", desc: "我最愛的拉麵店，離開富良野太久就會想念的味道，就像台灣的滷肉飯一樣，每次我都點沾麵加でべそ飯，真是一絕！", map: "https://maps.app.goo.gl/XpdVkYXKzjbmYCjL9", hours: "11:00-14:30, 17:00-20:00", closed: ["一"], hoursNote: "另有不定休；湯賣完提早打烊；只收現金" }
            ]
          },
          {
            category: "在地美食・市集",
            color: "wakatake",
            items: [
              { name: "市場食堂", desc: "應該是我在富良野生活，一年吃過最多次的餐廳，每次想不到吃什麼就去吃市場食堂，滑完雪雪場餐廳人擠人，也是去吃市場食堂後再回家，它就是市場旁附設的餐廳，觀光客不太會去吃，但是備受當地人喜愛。平民美食，CP值高到破表！", map: "https://maps.app.goo.gl/jwhG4XCUsVxKWGGH7", hours: "11:00-15:00", hoursNote: "週五～日到 20:00；不定休；網路資訊不一，可能已改名「市場定食」，出發前確認有營業" },
              { name: "迴轉壽司店 トピカル", desc: "不可思議的迴轉壽司，富良野身處內陸，但是竟然有 CP 值這麼高又新鮮的店，但這家要提早排隊，非常多人。", map: "https://maps.app.goo.gl/jsn6AphzVDqaU76A6", hours: "11:00-21:00", hoursNote: "不定休；人很多要提早排隊" },
              { name: "富良野農夫市集 フラノマルシェ", desc: "有點像集合商店的地方，裡面有小餐廳也有蠻多在地商品可以逛，沒有訂位的時候，可以來這邊吃吃喝喝順便小逛一下～", map: "https://maps.app.goo.gl/M5jro6Dr3wjPwXse7", hours: "10:00-18:00", hoursNote: "12/31、1/1 休；裡面各店公休日不同" },
              { name: "地方料理居酒屋 Kumagera", desc: "超級人氣店家，也上過米其林推薦，最好需要預約，其中生牛肉丼是必吃的招牌，山賊鍋也是這邊的名物！", map: "https://maps.app.goo.gl/FgW1NBe6eGYXQqqw8", hours: "11:30-21:30", closed: ["三"], hoursNote: "L.O. 21:00；年末年始不接受訂位" }
            ]
          },
          {
            category: "便利・自煮",
            color: "neutral",
            items: [
              { name: "便利商店", desc: "想省時間或簡單解決一餐時的備案，超商便當、關東煮、飯糰都是選項。" },
              { name: "超市購買，回去料理", desc: "去超市買食材回 Bestdayever 自己煮，輕鬆吃、也能省一餐外食預算。", maps: ["https://maps.app.goo.gl/Ejn3VDM5nR71UriC8", "https://maps.app.goo.gl/9MJpqsG2RozikhQg8"] }
            ]
          }
        ]
      },
      {
        id: "sapporo",
        note: "營業時間是網路上查到的資料，以店家當天公告為準。",
        label: "札幌/薄野",
        groups: [
          {
            category: "成吉思汗烤肉",
            color: "coral",
            items: [
              { name: "成吉思汗だるま 5・5店", desc: "以北海道特色的成吉思汗烤羊肉聞名。使用傳統炭火鐵鍋燒烤鮮嫩羊肉，搭配洋蔥、青蔥及特製醬汁，香氣十足。", map: "https://maps.app.goo.gl/XzVD7YqBNs5LfoXv6", hours: "17:00-05:00", hoursNote: "L.O. 04:30；無休（12/31-1/2 休）" }
            ]
          },
          {
            category: "湯咖哩",
            color: "yamabuki",
            items: [
              { name: "Suage+ 湯咖喱", desc: "札幌人氣湯咖哩名店，以濃郁香料湯頭、鮮嫩雞腿及大塊北海道蔬菜聞名，食材多以串燒呈現，風味獨特。", map: "https://maps.app.goo.gl/DgxiPQksP27AhhUt6", hours: "11:30-21:00", hoursNote: "L.O. 20:30；週一、週四到 20:30；無休" },
              { name: "CURRY YA! CONG", desc: "札幌人氣咖哩餐廳，以香濃咖哩醬汁與豐富配料聞名，口味濃郁有層次，是札幌值得品嚐的特色美食。", map: "https://maps.app.goo.gl/G95wMRDiLhQbikmS6", hours: "11:30-15:00", closed: ["三"], hoursNote: "只有午餐，賣完就收；店在南 16 条，離薄野有段距離" }
            ]
          },
          {
            category: "拉麵",
            color: "wakatake",
            items: [
              { name: "麺屋雪風 すすきの本店", desc: "札幌人氣拉麵名店，以濃厚味噌湯頭搭配香氣十足的炒香蔬菜聞名，麵條Q彈有嚼勁，是薄野必吃的拉麵之一。", map: "https://maps.app.goo.gl/MrwrUd8TSxFsj23d6", hours: "11:00-14:30, 18:00-03:00", hoursNote: "週五、六晚上到 04:00；L.O. 閉店前 30 分；午餐時段各網站不一" },
              { name: "札幌沾麵 風來堂", desc: "札幌人氣沾麵名店，以濃郁味噌湯頭搭配魚介豚骨高湯聞名，粗麵Q彈有嚼勁，香氣濃厚，是拉麵愛好者的熱門選擇。", map: "https://maps.app.goo.gl/rCPvZ5opHuWtDhdH7", hours: "11:00-15:00, 17:00-20:30", hoursNote: "不定休（約每月 1 次）；地圖這間是豐平本店（學園前），不在薄野；薄野 COCONO SUSUKINO 4F 分店 11:00-24:00" },
              { name: "札幌ラーメン 葉隠", desc: "薄野的味噌拉麵專門店，招牌「ネオ味噌ラーメン」用三種味噌調成微辣湯頭，搭配 100% 北海道小麥熟成捲麵和低溫雞叉燒。只有 12 個吧檯座位、不能訂位，晚上 6-8 點去比較不用排；營業到清晨，很適合當宵夜。", map: "https://www.google.com/maps/search/?api=1&query=%E6%9C%AD%E5%B9%8C%E3%83%A9%E3%83%BC%E3%83%A1%E3%83%B3%20%E8%91%89%E9%9A%A0%20%E5%8D%976%E6%9D%A1%E8%A5%BF5", hours: "18:00-06:00", hoursNote: "L.O. 05:30；沒有固定公休；南 6 条西 5，薄野站步行約 5 分鐘；可刷卡、PayPay" }
            ]
          },
          {
            category: "甜點・伴手禮",
            color: "mizu",
            items: [
              { name: "札幌農学校 JR札幌駅店", desc: "位於JR札幌站內的人氣甜點店，以北海道牛奶餅乾及現烤起司蛋糕聞名，奶香濃郁，是旅客購買伴手禮的熱門選擇。", map: "https://maps.app.goo.gl/izNqSY2Btpa2oswR8", hours: "9:00-21:00", hoursNote: "無休" }
            ]
          },
          {
            category: "輕食・三明治",
            color: "neutral",
            items: [
              { name: "Saera 咖啡與三明治店（珈琲とサンドイッチの店 さえら）", desc: "札幌人氣老字號三明治專賣店，以帝王蟹沙拉三明治與鮮奶油水果三明治聞名，口感鬆軟、餡料豐富，是大通站附近的排隊美食。10:00 開門，可以當早餐吃。", map: "https://maps.app.goo.gl/R6dJT4boWjnrsJZy7", hours: "10:00-18:00", closed: ["三"] }
            ]
          },
          {
            category: "居酒屋",
            color: "coral",
            items: [
              { name: "SEIS（せいす）", desc: "札幌狸小路的人氣創意日式居酒屋，以北海道新鮮海鮮、釜炊米飯及精選日本酒聞名，料理精緻，氣氛熱鬧。", map: "https://maps.app.goo.gl/9dPNq4UNr8oBnPWp8", hours: "15:00-01:00", closed: ["二"], hoursNote: "L.O. 24:00；週六可能 11:45 就開；週日到 23:00" }
            ]
          }
        ]
      },
      {
        id: "otaru",
        note: "營業時間是網路上查到的資料，以店家當天公告為準。",
        label: "小樽",
        groups: [
          {
            category: "海鮮・市場",
            color: "coral",
            items: [
              { name: "三角市場", desc: "位於JR小樽站旁的傳統海鮮市場，以新鮮海膽、帝王蟹及豪華海鮮丼聞名，是品嚐北海道海鮮美食的熱門景點。", map: "https://maps.app.goo.gl/7qii2Y9oG7diXLYs6", hours: "6:00-17:00", hoursNote: "食堂約 7:00 起，各店不同；1/1 休" }
            ]
          },
          {
            category: "拉麵",
            color: "wakatake",
            items: [
              { name: "渡海家", desc: "小樽人氣拉麵店，以清爽鮮美的湯頭、細緻麵條及香嫩叉燒聞名，風味層次豐富，是當地特色拉麵名店。", map: "https://maps.app.goo.gl/qFCS4Mm4smRy9jW46", hours: "11:00-15:00, 17:00-21:30", closed: ["二"], hoursNote: "L.O. 20:30；各網站資訊不一，建議電話確認 0134-24-6255" }
            ]
          },
          {
            category: "甜點・主題商店",
            color: "mizu",
            items: [
              { name: "ポプラファーム小樽店 哈蜜瓜冰淇淋", desc: "北海道人氣哈密瓜甜點店，以香甜多汁的哈密瓜搭配濃郁牛奶霜淇淋聞名，造型吸睛，是小樽熱門打卡美食。", map: "https://maps.app.goo.gl/YVuM2bcshN9LMxDq9", hours: "10:30-18:30", hoursNote: "L.O. 18:00；不定休" },
              { name: "SNOOPY茶屋 小樽店", desc: "以史努比為主題的特色商店，販售可愛限定周邊、甜點及伴手禮，融合日式風格與療癒氛圍，是粉絲必訪景點。", map: "https://maps.app.goo.gl/UD2HqVktEy7HnJVc9", hours: "9:30-17:30", hoursNote: "外帶到 17:00；無休" }
            ]
          }
        ]
      },
      {
        id: "photo-spots",
        label: "拍照地點",
        groups: [
          {
            category: "洞爺湖・登別（1/2-1/3）",
            color: "mizu",
            items: [
              { name: "洞爺湖畔", desc: "飯店頂樓露天溫泉可邊泡湯邊眺望洞爺湖夜景；隔天上午湖畔散策能遠眺羊蹄山、走訪湖底軌道與汽船棧橋，湖景日夜皆美。", ig: "https://www.instagram.com/reel/DH0nj9lzHuH/?xtok=aHZ5N3k2bXp6bHVw" },
              { name: "登別地獄谷", desc: "荒涼奇特的地熱地貌，蒸氣裊裊，視覺張力十足，白天拍照氛圍感很強。1/3 14:30-16:00 行程內。", ig: "https://www.instagram.com/reel/DGsO_pvP3jF/?rpxt=MWI5c2FlaXAwNWdqMw==" }
            ]
          },
          {
            category: "富良野（1/4-1/7）",
            color: "yamabuki",
            items: [
              { name: "森林精靈露台（ニングルテラス）", desc: "夜間點燈散策，森林中的木屋造景溫馨浪漫，很適合拍人像。1/5 18:00 行程內。", ig: "https://www.instagram.com/reel/DFcdFfIy_53/?mdxt=MWdqZXJydDg4aWVkbw==" }
            ]
          },
          {
            category: "小樽（1/8）",
            color: "wakatake",
            items: [
              { name: "小樽運河", desc: "沿岸復古石造倉庫搭配冬季白雪與煤氣燈，氛圍感十足，是小樽最經典的拍照景點。1/8 14:30-16:00 行程內。", map: "https://maps.app.goo.gl/ofiSEMWCHacASSAG9", ig: "https://www.instagram.com/reel/C3cv3CgPX5N/?srtk=bDJucTRlaHRzdnYw" },
              { name: "天狗山夜景", desc: "北海道三大夜景之一，山頂視野遼闊，夜晚纜車＋夜景很適合拍一組有紀念性的合照。1/8 18:30-19:30 行程內。", map: "https://maps.app.goo.gl/w6o7pMmhCVdetj3H7" }
            ]
          },
          {
            category: "札幌（1/7-1/8）",
            color: "coral",
            items: [
              { name: "大通公園／電視塔天橋", desc: "電視塔前的人行天橋是日劇《First Love 初戀》取景地，晚上有電視塔夜景加持，都會感十足。1/7 傍晚行程內。" },
              { name: "薄野十字路口", desc: "NIKKA 威士忌大看板、路面電車、霓虹街景，很有日劇感的都市夜景。1/7 晚上行程內。" },
              { name: "藻岩山夜景", desc: "日本新三大夜景之一，山頂視野極佳，但班次較少需抓緊時間，目前未排入行程。" }
            ]
          }
        ]
      }
    ]
  },

  checklist: [
    "護照（效期 6 個月以上）",
    "Visit Japan Web",
    "日幣現金 / 信用卡",
    "行動網路 / eSim",
    "日常衣物",
    // 展開後列出「裝備」頁「要自己準備的部分」(gear.selfPrepare) 的品項，
    // 兩邊共用同一份清單，避免內容重複維護、彼此失去同步
    { group: "滑雪用具", source: "selfPrepareGear" },
    "暖暖包",
    "常備藥品",
    "相機、記憶卡、行動電源",
    "充電線",
    "盥洗用具（牙刷牙膏）",
    "保養用具",
    "伴手禮採購清單",
    "冰爪（地獄谷、小樽雪地步道）",
    "旅遊平安險",
    "Uber／DiDi App（先綁好付款方式）"
  ],

  // 滑雪裝備
  gear: {
    rental: {
      title: "可租借的部分",
      note: "3 天租金參考",
      items: [
        { name: "雪板", price: "¥19,980" },
        { name: "雪鞋", price: "" },
        { name: "安全帽", price: "¥5,040" },
        { name: "雪衣", price: "¥7,020", note: "會常滑再考慮自己買" },
        { name: "雪褲", price: "¥7,020", note: "會常滑再考慮自己買" }
      ]
    },
    selfPrepare: {
      title: "要自己準備的部分",
      note: "參考價格（NT$）",
      items: [
        { name: "雪鏡", price: "700-2500" },
        { name: "毛帽", price: "", note: "頭會怕冷；或拿下面罩拍照時可以戴上，頭髮比較好看" },
        { name: "面罩", price: "200-400" },
        { name: "內層衣物", price: "", note: "吸濕排汗" },
        { name: "中層衣物", price: "", note: "保暖排汗" },
        { name: "內層手套", price: "300", note: "選可以觸碰手機螢幕的款式" },
        { name: "外層手套", price: "500", note: "可選有掛繩款式方便攜帶" },
        { name: "內搭褲", price: "" },
        { name: "雪襪", price: "250" },
        { name: "護臀", price: "700-1300", note: "超重要，一定要準備" },
        { name: "護膝", price: "300-600", note: "必備" },
        { name: "護肘", price: "" },
        { name: "護腕", price: "400", note: "手腕很容易撐到會痛；或選有保護效果的外層手套" }
      ]
    }
  },

  // 金額紀錄：7 人份分攤明細（保留原始幣別字串，不自動換算加總）
  expenseColumns: [
    { key: "coach", label: "教練", group: "滑雪" },
    { key: "gearSet", label: "雪具租借", group: "滑雪" },
    { key: "liftTicket", label: "雪票", group: "滑雪" },
    { key: "hotel1", label: "1/2 洞爺湖畔亭", group: "住宿" },
    { key: "hotel2", label: "1/3 Mahoroba", group: "住宿" },
    { key: "hotel3", label: "1/4-1/6 Bestdayever", group: "住宿" },
    { key: "hotel4", label: "1/7-1/8 東橫INN", group: "住宿" },
    { key: "charter", label: "包車", group: "交通" }
  ],
  expenses: [
    { name: "阿緯", coach: "¥49,200", gearSet: "¥25,020 ($5,459)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "¥27,610", charter: "¥29,429" },
    { name: "云婷", coach: "¥49,200", gearSet: "¥25,020 ($5,459)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "", charter: "¥29,429" },
    { name: "致養", coach: "¥49,200", gearSet: "¥39,060 ($8,523)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "¥27,610", charter: "¥29,429" },
    { name: "陞埜", coach: "¥49,200", gearSet: "¥39,060 ($8,523)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "", charter: "¥29,429" },
    { name: "鋒瑋", coach: "¥49,200", gearSet: "¥39,060 ($8,523)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "¥27,610", charter: "¥29,429" },
    { name: "海蒂", coach: "¥49,200", gearSet: "¥39,060 ($8,523)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "", charter: "¥29,429" },
    { name: "思旻", coach: "¥49,200", gearSet: "¥39,060 ($8,523)", liftTicket: "", hotel1: "$6,269", hotel2: "$3,847", hotel3: "$7,500", hotel4: "¥19,400", charter: "¥29,429" }
  ],
  expenseFootnotes: [
    "教練：訂金 $25,200（每人 $3,600，約 ¥17,200）已由阿緯先付；尾款 ¥224,000（每人 ¥32,000）現場用日幣付，預計由鋒瑋代付，1/9 再統一跟大家結",
    "雪具租借：¥25,020 為雪板、雪鞋、安全帽（阿緯、云婷雪衣雪褲自備）；¥39,060 為雪板、雪鞋、安全帽、雪衣、雪褲全套，刷卡 $52,742 ＋ 手續費 $791 ＝ $53,533，等於每人分攤合計",
    "1/2 洞爺湖畔亭：agoda 刷卡 $43,233 ＋ 手續費 $648 ＝ $43,881，7 人均分每人 $6,269；1/3 Mahoroba：$26,528 ＋ 手續費 $398 ＝ $26,926，每人 $3,847（每人金額無條件進位到整數）",
    "Bestdayever：已付清給店家",
    "東橫INN：各自現場付款",
    "包車：現場用日幣付，預計由鋒瑋代付，1/9 再統一跟大家結"
  ],

  // 收款進度：阿緯代墊的項目，跟每一戶收錢的狀態。
  // items.amounts 是每人金額：all 為預設，個別人的 id 可覆寫；twd/jpy 有哪個填哪個。
  // households.paid 列出已經給阿緯的 item key；self: true 代表阿緯自己這戶，列出但不收。
  settlement: {
    collector: "阿緯",
    // 阿緯一律用台幣（含手續費）跟大家收；payIn: "jpy" 的戶把台幣金額用這個匯率換成日幣。
    // twdPerJpy = 1 日圓兌多少台幣（例如 0.21）；還沒定就填 null。twd: null 代表台幣金額還沒確定。
    twdPerJpy: null,
    items: [
      { key: "coachDeposit", label: "教練訂金", amounts: { all: { twd: 3600, jpy: 17200 } } },
      { key: "gearSet", label: "雪具租借", note: "台幣金額含刷卡手續費", amounts: { all: { twd: 8523, jpy: 39060 }, awei: { twd: 5459, jpy: 25020 }, yunting: { twd: 5459, jpy: 25020 } } },
      { key: "cabin", label: "1/4-1/6 小木屋 Bestdayever", amounts: { all: { twd: 7500 } } },
      { key: "hotel1", label: "1/2 洞爺湖畔亭", amounts: { all: { twd: 6269 } }, note: "$43,881（含刷卡手續費）÷ 7 人" },
      { key: "hotel2", label: "1/3 Mahoroba", amounts: { all: { twd: 3847 } }, note: "$26,926（含刷卡手續費）÷ 7 人" }
    ],
    households: [
      { members: ["fengwei", "haidi"], payIn: "jpy", paid: ["cabin"], note: "夫妻一起算；鋒瑋在日本工作，1/2 見面時用日幣把阿緯代墊的一次付清（不跟現場代付的錢互抵）；金額是台幣收款金額（含手續費）依匯率換算成日幣" },
      { members: ["zhiyang", "shengzhao"], paid: ["coachDeposit", "gearSet", "cabin", "hotel1", "hotel2"], note: "兩人一起算" },
      { members: ["simin"], paid: ["coachDeposit", "gearSet", "cabin", "hotel1", "hotel2"] },
      { members: ["awei", "yunting"], self: true, note: "阿緯、云婷這戶只列出金額，不用收" }
    ],
    // 現場由鋒瑋用日幣代付，回來後大家再跟他結
    onsite: {
      payer: "鋒瑋",
      items: [
        { label: "包車", perPerson: 29429, people: 7 },
        { label: "教練尾款", perPerson: 32000, people: 7, total: 224000 },
        { label: "1/8 小樽攝影師拍照", perPerson: 18667, people: 3, total: 56000, note: "阿緯、致養、鋒瑋 3 人分（¥56,000 ÷ 3，無條件進位）" }
      ],
      note: "三項都只能付現金，合計約 ¥486,000（包車 ¥206,000 ＋ 教練尾款 ¥224,000 ＋ 拍照 ¥56,000），記得先準備好。旅途中由鋒瑋用日幣先付，1/9 再統一跟大家結（阿緯、云婷也一樣）"
    }
  },

  // 繳費紀錄：主揪代墊項目（原始表單目前只有分類，金額陸續補登）
  payments: [
    { category: "滑雪教練課訂金", amount: "$25,200", payer: "阿緯", date: "", note: "" },
    { category: "小木屋住宿", amount: "$52,500", payer: "阿緯", date: "", note: "" },
    { category: "雪具租借", amount: "$53,533", payer: "阿緯", date: "", note: "費用 $52,742 ＋ 刷卡手續費 $791" },
    { category: "1/2 洞爺湖畔亭住宿（agoda）", amount: "$43,881", payer: "阿緯", date: "", note: "房費 $43,233 ＋ 刷卡手續費 $648" },
    { category: "1/3 Mahoroba 住宿（agoda）", amount: "$26,926", payer: "阿緯", date: "", note: "房費 $26,528 ＋ 刷卡手續費 $398" }
  ]
};
