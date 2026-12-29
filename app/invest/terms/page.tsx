import type { Metadata } from 'next';
import { Chip, InvestFooter, InvestNav, SectionHeading } from '../../../components/invest-shell';
import { LangPicker } from './lang-picker';
import { getT } from '../../../lib/i18n';

export const metadata: Metadata = {
  title: 'Participation Terms — DevProFlow Lumina',
  description:
    'The terms that govern open-share revenue participation: shared risk, no reimbursement obligation, proving period before distributions, and what can be verified today.',
};

const clauses = [
  {
    n: '01',
    t: 'What you are buying',
    body: [
      'A participation unit is a contractual right to a percentage of one named product’s future distributable revenue — nothing more.',
      'It is not equity or company shares, not a loan, and not a deposit. It is structured as revenue participation; legal treatment can vary by jurisdiction and is determined in the written terms. It carries no ownership of the company, no voting rights, no management rights, and no claim on assets outside the named product’s revenue.',
      'Each product’s shared pool is capped at 30% total; the owner always retains at least 70%. One participant takes a position in one named product — your amount is deducted from that product’s remaining 30%.',
      'When a product’s 30% is fully allocated, its pool CLOSES to new participants — first-come order, and sold-out pools are marked closed on the projection page.',
    ],
  },
  {
    n: '02',
    t: 'This runs on trust — public status is explicit',
    body: [
      'This is a trust-based business participation, offered openly. The public portfolio at devproflow.com/products labels which surfaces are publicly live, restricted, pipeline, parked, or offline. Publicly inspectable examples include marktbit.devproflow.com, auroratoday.devproflow.com, paybridge.devproflow.com and goodsbooks.devproflow.com; pipeline rows are assumptions, not current revenue facts.',
      'The projections on the projection page are planning models built from verified public prices where available, real market sizes, and labeled pipeline assumptions — they describe potential, not guarantees.',
      'Available actual records (checkout/payment records where they exist, plus traffic) are shared in the data room under mutual NDA for participants who want deeper diligence.',
    ],
  },
  {
    n: '03',
    t: 'Entry — any amount from $10',
    body: [
      'There are no fixed tiers. Any amount from $10 per product converts automatically at the entry rate shown on the projection page: share % = amount ÷ the product’s entry valuation.',
      'Conversion rate and allocation are confirmed in writing before any participation counts. If the written terms do not fit, the participant declines and nothing is charged.',
      'Payment rail: PayPal admin.devproflow@gmail.com, using the participation reference issued after registration. Allocation is first-come within each product’s 30% pool.',
    ],
  },
  {
    n: '04',
    t: 'Proving period — each product on its own clock',
    body: [
      'Every product passes through its own proving / trial period. The owner declares a product "launch-ready" only when that product’s revenue operations are actually running.',
      'Month 8 is the earliest realistic mark — not a shared deadline. A product’s revenue counting for distributions begins the month after ITS OWN launch-ready declaration; a slower product simply starts later. No product’s clock depends on another’s.',
      'Nothing is distributable during a proving period: no revenue is claimed, no payout is owed, and no performance complaint can arise — because in this phase there is, by definition, nothing yet to distribute.',
    ],
  },
  {
    n: '05',
    t: 'Distributions — net revenue, after operating costs',
    body: [
      'Distributable amount = that product’s actual revenue received MINUS the operating costs attributable to it: servers and infrastructure, licenses, third-party services, payment processing fees, and similar running costs. Distributions are paid on the schedule in the written confirmation (monthly or quarterly) — calculated from net revenue, never from projections.',
      'The cost breakdown behind each payout is shown in the periodic distribution report for that product, so participants can see gross revenue, deducted costs, and the resulting net.',
      'Revenue goes up and down; both movements are inherent business risk borne by all participants including the owner.',
      'If a product’s net is nothing in a period, it distributes nothing in that period. No product is obliged to subsidize another.',
      'A product’s pool covers its whole revenue line — including units, features, or lines opened or recommended under that product later — so additions feed the same pool you already hold, with no extra buy-in required.',
    ],
  },
  {
    n: '06',
    t: 'Shared risk — no reimbursement obligation',
    body: [
      'This is a business participation, not a guarantee. Profit and loss are borne together.',
      'The owner is not obligated to refund, reimburse, or compensate the participation amount if a product underperforms, earns below projections, delays its launch, or fails — in the proving period or after it.',
      'No participant may bring a claim, demand, or legal action arising from underperformance, loss, delay, or business failure. The single exception: an accrued distribution that was actually earned, actually due under the written terms, and not paid — that debt is real and collectible.',
      'Participation is voluntary and self-directed. There is no pressure and no deadline. Participate only with money you can afford to lose entirely.',
    ],
  },
  {
    n: '07',
    t: 'Owner buyback right',
    body: [
      'The owner may buy back any participation and end that revenue-share relationship at any time, at the owner’s sole discretion.',
      'Buyback price = the GREATER of: (a) 10× the participant’s original deposited amount, or (b) the participation’s percentage value against the product’s then-current new valuation — not the old entry valuation.',
      'After a buyback settles, that participation and its future distribution rights end permanently.',
    ],
  },
  {
    n: '08',
    t: 'Your verification rights',
    body: [
      'Inspect every live product publicly before deciding.',
      'Request data-room access under mutual NDA for available checkout/payment records and traffic.',
      'After launch-ready: periodic distribution reporting per product showing gross revenue, operating-cost deductions, and the net behind each payout.',
    ],
  },
  {
    n: '09',
    t: 'Formalization & honest limits',
    body: [
      'This page is the plain-language summary of the participation framework. The binding version is the written confirmation issued per allocation; where this page and the written confirmation differ, the written confirmation governs.',
      'Governing law and dispute resolution (good-faith negotiation first) are stated in that written agreement.',
      'Independent advice is encouraged — legal, tax, or financial — before participating. A revenue-share participation may be treated differently in different jurisdictions; the written terms govern.',
    ],
  },
  {
    n: '10',
    t: 'New ideas — co-build terms',
    body: [
      'New products added to the ecosystem later — new ideas and new recommended lines — run on different math from the $10 entry conversion on this page.',
      'Co-build entry: from $1,200 per new product. The profit split is 50:50 OF THE OWNER’S 70% — 35% of that product’s net distributable revenue to you, 35% retained by the owner.',
      'You also receive an automatic 1% share carved from the product’s 30% shared pool — 36% of net revenue in total, with the remaining 29% open to regular participants.',
      'Every other rule on this page applies unchanged: net-revenue accounting, the product’s own proving clock, shared risk, and the owner buyback right.',
    ],
  },
];

const summaries = [
  {
    lang: 'English — governing version',
    rtl: false,
    paras: [
      "This is a trust-based business built on publicly inspectable products plus clearly labeled pipeline surfaces — not promises on paper.",
      'Participation starts at $10 — any amount auto-converts to a revenue-share % of one chosen product, deducted from that product’s 30% pool; a pool closes to new participants once fully allocated. Each product runs its own proving clock: distributions begin at the earliest around month 8 after that product is declared launch-ready; slower products start later. Your pool covers the product’s whole revenue line, including lines opened or recommended under it later.',
      'Profit and loss are shared. Payouts are calculated from NET revenue — what is left after operating costs such as servers, licenses, infrastructure and payment fees. There is no obligation to refund or compensate if the business underperforms, is delayed, or fails — revenue ups and downs are business risk. Only distributions already owed from actual net revenue can be claimed.',
      'Owner buyback right: the owner may end a participation at any time by paying the greater of 10× your original amount or your share’s value at the product’s then-new valuation. No pressure — participate only with money you can afford to lose.',
      'New product ideas added later run on different math: co-build entry from $1,200 splits the owner’s 70% share 50:50 — 35% to you — plus an automatic 1% carved from the shared 30% pool, for 36% of that product’s net revenue.',
    ],
  },
  {
    lang: '中文 — Chinese',
    rtl: false,
    paras: [
      "这是一项基于信任的业务，建立在可公开检查的产品和明确标注的管线界面之上，而不是纸面承诺。",
      '参与起始价为 10 美元 - 任何金额都会自动转换为收入分成百分比。每个产品都有自己的验证时钟：分发最早在该产品宣布准备就绪后的第 8 个月左右开始；较慢的产品启动较晚。',
      '利润和损失是共享的。支出是根据净收入计算的——扣除服务器、许可证、基础设施和支付费用等运营成本后剩下的部分。如果业务表现不佳、延迟或失败，则没有义务退款或赔偿——收入的起伏是业务风险。只能索取实际净收入中已欠的分配。',
      '所有者回购权：所有者可以随时终止参与，只需支付原金额的 10 倍或按产品当时的新估值计算的股份价值（以较高者为准）。无压力 - 仅用您可以承受损失的资金参与。',
      '后来添加的新产品创意采用了不同的方法：从1,200 $开始的共建条目将所有者的70 ％份额50:50 - 35 ％分配给您-再加上从共享的30 ％池中自动划分的1 ％ ，占该产品净收入的36 ％。',
      '一旦完全分配，每个产品的30 ％池将关闭新参与者；您的份额涵盖该产品的整个收入线，包括稍后在其下开设或推荐的线路。',
    ],
  },
  {
    lang: 'Deutsch — German',
    rtl: false,
    paras: [
      "Dies ist ein vertrauensbasiertes Geschäft auf Grundlage öffentlich prüfbarer Produkte und klar gekennzeichneter Pipeline-Flächen — keine Versprechen auf Papier.",
      'Die Teilnahme beginnt bei 10 $ – jeder Betrag wird automatisch in eine Umsatzbeteiligung in % umgewandelt. Für jedes Produkt läuft seine eigene Testuhr ab: Die Verteilung beginnt frühestens etwa im achten Monat, nachdem das Produkt für die Markteinführung erklärt wurde. langsamere Produkte starten später.',
      'Gewinn und Verlust werden geteilt. Die Auszahlungen werden aus dem Nettoumsatz berechnet – dem, was nach Betriebskosten wie Servern, Lizenzen, Infrastruktur und Zahlungsgebühren übrig bleibt. Es besteht keine Verpflichtung zur Rückerstattung oder Kompensation, wenn das Unternehmen schlechtere Leistungen erbringt, sich verzögert oder scheitert – Umsatzschwankungen sind ein Geschäftsrisiko. Es können nur bereits geschuldete Ausschüttungen aus tatsächlichen Nettoeinnahmen geltend gemacht werden.',
      'Rückkaufrecht des Eigentümers: Der Eigentümer kann eine Beteiligung jederzeit beenden, indem er das Zehnfache Ihres ursprünglichen Betrags oder den Wert Ihres Anteils zum dann neuen Wert des Produkts zahlt, je nachdem, welcher Betrag höher ist. Kein Druck – nehmen Sie nur mit Geld teil, dessen Verlust Sie sich leisten können.',
      'Neue Produktideen, die später hinzugefügt werden, laufen auf einer anderen Mathematik: Co-Build-Eintrag von $ 1.200 teilt den 70% -Anteil des Eigentümers 50:50 - 35% auf Sie - plus ein automatisches 1%, das aus dem geteilten 30% -Pool geschnitzt wurde, für 36% des Nettoumsatzes dieses Produkts.',
      'Der 30 % -Pool jedes Produkts wird für neue Teilnehmer geschlossen, sobald er vollständig zugewiesen wurde. Ihr Anteil deckt die gesamte Umsatzlinie dieses Produkts ab, einschließlich der Linien, die später geöffnet oder empfohlen werden.',
    ],
  },
  {
    lang: 'Français — French',
    rtl: false,
    paras: [
      "Il s’agit d’une activité fondée sur la confiance, appuyée sur des produits publiquement inspectables et des surfaces pipeline clairement identifiées — pas sur des promesses sur papier.",
      'La participation commence à 10 $ - tout montant est automatiquement converti en % de partage des revenus. Chaque produit a sa propre horloge d\'essai : les distributions commencent au plus tôt environ 8 mois après que le produit a été déclaré prêt à être lancé ; les produits plus lents commencent plus tard.',
      'Les profits et les pertes sont partagés. Les paiements sont calculés à partir des revenus NET - ce qui reste après les coûts d\'exploitation tels que les serveurs, les licences, l\'infrastructure et les frais de paiement. Il n\'y a aucune obligation de remboursement ou de compensation si l\'entreprise sous-performe, est retardée ou échoue - les hausses et les baisses de revenus constituent un risque commercial. Seules les distributions déjà dues sur les revenus nets réels peuvent être réclamées.',
      'Droit de rachat du propriétaire : le propriétaire peut mettre fin à une participation à tout moment en payant le plus élevé de 10 fois votre montant initial ou la valeur de votre action à la nouvelle valorisation du produit. Pas de pression : participez uniquement avec de l\'argent que vous pouvez vous permettre de perdre.',
      'Les nouvelles idées de produits ajoutées plus tard fonctionnent sur des calculs différents : co-construire l\'entrée à partir de 1 200 $ divise la part de 70 % du propriétaire 50:50 - 35 % pour vous - plus un 1 % automatique taillé dans le pool partagé de 30 %, pour 36 % du revenu net de ce produit.',
      'Le pool de 30 % de chaque produit se ferme aux nouveaux participants une fois entièrement alloué ; votre part couvre l\'ensemble de la ligne de revenus de ce produit, y compris les lignes ouvertes ou recommandées ultérieurement.',
    ],
  },
  {
    lang: 'Bahasa Melayu — Malay',
    rtl: false,
    paras: [
      "Ini ialah perniagaan berasaskan kepercayaan yang dibina atas produk yang boleh diperiksa secara awam serta permukaan pipeline yang dilabelkan dengan jelas — bukan janji di atas kertas.",
      'Penyertaan bermula pada $10 - sebarang amaun ditukar secara automatik kepada bahagian hasil %. Setiap produk menjalankan jam pembuktiannya sendiri: pengedaran bermula paling awal sekitar bulan 8 selepas produk itu diisytiharkan sedia untuk dilancarkan; produk yang lebih perlahan bermula kemudian.',
      'Untung dan rugi dikongsi bersama. Bayaran dikira daripada hasil BERSIH - apa yang tinggal selepas kos operasi seperti pelayan, lesen, infrastruktur dan yuran pembayaran. Tiada kewajipan untuk membayar balik atau membayar pampasan jika perniagaan berprestasi rendah, tertangguh atau gagal - naik turun hasil adalah risiko perniagaan. Hanya pengagihan yang telah terhutang daripada hasil bersih sebenar boleh dituntut.',
      'Hak beli balik pemilik: pemilik boleh menamatkan penyertaan pada bila-bila masa dengan membayar lebih besar 10x amaun asal anda atau nilai bahagian anda pada penilaian produk yang baharu pada masa itu. Tiada tekanan - sertai hanya dengan wang yang anda mampu untuk kehilangan.',
      'Idea produk baharu yang ditambah kemudian dijalankan pada matematik yang berbeza: kemasukan bersama dari $ 1,200 membahagikan 70% bahagian pemilik 50:50 - 35% kepada anda - ditambah 1% automatik yang diukir dari kolam 30% yang dikongsi, untuk 36% daripada hasil bersih produk tersebut.',
      'Setiap kumpulan 30% produk ditutup kepada peserta baharu setelah diperuntukkan sepenuhnya; bahagian anda meliputi keseluruhan barisan pendapatan produk tersebut, termasuk barisan yang dibuka atau disyorkan di bawahnya kemudian.',
    ],
  },
  {
    lang: 'ไทย — Thai',
    rtl: false,
    paras: [
      "นี่คือธุรกิจที่อิงความไว้วางใจ สร้างจากผลิตภัณฑ์ที่ตรวจสอบได้ในสาธารณะและพื้นที่ pipeline ที่ระบุไว้ชัดเจน ไม่ใช่คำสัญญาบนกระดาษ",
      'การเข้าร่วมเริ่มต้นที่ $10 - จำนวนเงินใดๆ จะแปลงเป็น % ส่วนแบ่งรายได้โดยอัตโนมัติ ผลิตภัณฑ์แต่ละชิ้นมีนาฬิกาพิสูจน์ตัวเอง: การจัดจำหน่ายจะเริ่มเร็วที่สุดประมาณเดือนที่ 8 หลังจากที่ผลิตภัณฑ์ดังกล่าวได้รับการประกาศว่าพร้อมเปิดตัว สินค้าที่ช้ากว่าจะเริ่มในภายหลัง',
      'กำไรขาดทุนมีการแบ่งปันกัน การจ่ายเงินจะคำนวณจากรายได้สุทธิ - สิ่งที่เหลืออยู่หลังจากต้นทุนการดำเนินงาน เช่น เซิร์ฟเวอร์ ใบอนุญาต โครงสร้างพื้นฐาน และค่าธรรมเนียมการชำระเงิน ไม่มีภาระผูกพันในการคืนเงินหรือชดเชยหากธุรกิจมีประสิทธิภาพต่ำกว่า ล่าช้า หรือล้มเหลว - รายได้ที่เพิ่มขึ้นและลดลงถือเป็นความเสี่ยงทางธุรกิจ สามารถอ้างสิทธิ์ได้เฉพาะการแจกแจงที่เป็นหนี้จากรายได้สุทธิจริงเท่านั้น',
      'สิทธิ์ในการซื้อคืนของเจ้าของ: เจ้าของสามารถยุติการมีส่วนร่วมได้ตลอดเวลาโดยจ่ายเงินมากกว่า 10 เท่าของจำนวนเงินเดิมของคุณหรือมูลค่าหุ้นของคุณตามการประเมินราคาใหม่ของผลิตภัณฑ์ ไม่มีความกดดัน - เข้าร่วมด้วยเงินที่คุณสามารถจะสูญเสียเท่านั้น',
      'ไอเดียผลิตภัณฑ์ใหม่ที่เพิ่มเข้ามาในภายหลังทำงานบนคณิตศาสตร์ที่แตกต่างกัน: รายการร่วมสร้างจาก $ 1,200 แบ่งส่วนแบ่ง 70% ของเจ้าของ 50:50 - 35% ให้กับคุณ - บวก 1% อัตโนมัติที่แกะสลักจากกลุ่ม 30% ที่ใช้ร่วมกันคิดเป็น 36% ของรายได้สุทธิของผลิตภัณฑ์นั้น',
      'กลุ่มผลิตภัณฑ์ 30% ของแต่ละผลิตภัณฑ์จะปิดให้กับผู้เข้าร่วมใหม่เมื่อได้รับการจัดสรรอย่างเต็มที่ส่วนแบ่งของคุณครอบคลุมสายรายได้ทั้งหมดของผลิตภัณฑ์รวมถึงรายการที่เปิดหรือแนะนำในภายหลัง',
    ],
  },
  {
    lang: 'Tiếng Việt — Vietnamese',
    rtl: false,
    paras: [
      "Đây là hoạt động kinh doanh dựa trên sự tin cậy, xây dựng trên các sản phẩm có thể kiểm tra công khai và các surface pipeline được ghi nhãn rõ ràng — không phải lời hứa trên giấy.",
      'Việc tham gia bắt đầu ở mức 10 USD - bất kỳ số tiền nào cũng sẽ tự động chuyển đổi thành % chia sẻ doanh thu. Mỗi sản phẩm chạy đồng hồ chứng minh riêng: việc phân phối bắt đầu sớm nhất vào khoảng tháng thứ 8 sau khi sản phẩm đó được tuyên bố sẵn sàng ra mắt; sản phẩm chậm hơn bắt đầu sau.',
      'Lợi nhuận và thua lỗ được chia sẻ. Các khoản thanh toán được tính từ doanh thu NET - phần còn lại sau chi phí vận hành như máy chủ, giấy phép, cơ sở hạ tầng và phí thanh toán. Không có nghĩa vụ hoàn trả hoặc bồi thường nếu doanh nghiệp hoạt động kém, bị trì hoãn hoặc thất bại - doanh thu thăng trầm là rủi ro kinh doanh. Chỉ có thể yêu cầu các khoản phân phối đã nợ từ doanh thu ròng thực tế.',
      'Quyền mua lại của chủ sở hữu: chủ sở hữu có thể kết thúc việc tham gia bất kỳ lúc nào bằng cách trả số tiền lớn hơn gấp 10 lần số tiền ban đầu của bạn hoặc giá trị cổ phiếu của bạn theo mức định giá mới sau đó của sản phẩm. Không có áp lực - chỉ tham gia với số tiền bạn có thể đủ khả năng để mất.',
      'Các ý tưởng sản phẩm mới được thêm vào sau đó chạy trên các phép toán khác nhau: mục đồng xây dựng từ $ 1.200 chia sẻ 70% cổ phần của chủ sở hữu 50:50 - 35% cho bạn - cộng với 1% tự động được khắc từ nhóm 30% được chia sẻ, chiếm 36% doanh thu thuần của sản phẩm đó.',
      'Nhóm 30% của mỗi sản phẩm đóng cửa cho những người tham gia mới sau khi được phân bổ đầy đủ; cổ phiếu của bạn bao gồm toàn bộ dòng doanh thu của sản phẩm đó, bao gồm các dòng được mở hoặc đề xuất dưới nó sau này.',
    ],
  },
  {
    lang: 'Tagalog — Filipino',
    rtl: false,
    paras: [
      "Ito ay isang trust-based na negosyo na binuo sa mga produktong maaaring inspeksyunin nang pampubliko at mga pipeline surface na malinaw na naka-label — hindi mga pangako sa papel.",
      'Ang paglahok ay nagsisimula sa $10 - anumang halaga ay awtomatikong nagko-convert sa isang revenue-share %. Ang bawat produkto ay nagpapatakbo ng sarili nitong orasan na nagpapatunay: ang mga pamamahagi ay nagsisimula sa pinakamaaga sa paligid ng ika-8 buwan pagkatapos ideklarang handa na ang produktong iyon sa paglulunsad; magsisimula ang mas mabagal na mga produkto sa ibang pagkakataon.',
      'Ang kita at pagkalugi ay pinagsasaluhan. Ang mga pagbabayad ay kinakalkula mula sa NET na kita - kung ano ang natitira pagkatapos ng mga gastos sa pagpapatakbo gaya ng mga server, lisensya, imprastraktura at mga bayarin sa pagbabayad. Walang obligasyon na mag-refund o magbayad kung ang negosyo ay hindi maganda ang performance, naantala, o nabigo - ang pagtaas at pagbaba ng kita ay panganib sa negosyo. Ang mga distribusyon lamang na inutang mula sa aktwal na netong kita ang maaaring i-claim.',
      'Karapatan ng buyback ng may-ari: maaaring tapusin ng may-ari ang isang pakikilahok anumang oras sa pamamagitan ng pagbabayad ng mas malaki sa 10x ng iyong orihinal na halaga o ang halaga ng iyong bahagi sa bagong valuation ng produkto. Walang pressure - lumahok lamang sa pera na kaya mong mawala.',
      'Ang mga bagong ideya ng produkto na idinagdag sa ibang pagkakataon ay tumatakbo sa iba \'t ibang matematika: ang co - build entry mula sa $ 1,200 ay naghahati sa 70% share ng may - ari na 50:50 - 35% sa iyo - kasama ang isang awtomatikong 1% na inukit mula sa ibinahaging 30% pool, para sa 36% ng netong kita ng produktong iyon.',
      'Ang 30% pool ng bawat produkto ay magsasara sa mga bagong kalahok sa sandaling ganap na inilaan; ang iyong bahagi ay sumasaklaw sa buong linya ng kita ng produkto, kabilang ang mga linya na binuksan o inirerekomenda sa ilalim nito sa ibang pagkakataon.',
    ],
  },
  {
    lang: '한국어 — Korean',
    rtl: false,
    paras: [
      "이는 공개적으로 검사할 수 있는 제품과 명확히 라벨된 파이프라인 표면을 기반으로 하는 신뢰 기반 비즈니스이며, 종이에 적힌 약속이 아닙니다.",
      '참여는 $10부터 시작됩니다. 모든 금액은 수익 공유 %로 자동 변환됩니다. 각 제품은 자체 증명 시계를 실행합니다. 배포는 해당 제품이 출시 준비가 된 것으로 선언된 후 빠르면 8개월쯤에 시작됩니다. 느린 제품은 나중에 시작됩니다.',
      '이익과 손실은 공유됩니다. 지불금은 서버, 라이센스, 인프라 및 지불 수수료와 같은 운영 비용을 제외한 순 수익으로 계산됩니다. 사업 실적이 저조하거나, 지연되거나, 실패한 경우 환불하거나 보상할 의무가 없습니다. 수익 증가 및 감소는 사업 위험입니다. 실제 순수익에서 이미 지불해야 하는 분배금만 청구할 수 있습니다.',
      '소유자 환매 권리: 소유자는 원래 금액의 10배 또는 제품의 당시 새로운 가치 평가에 따른 주식 가치 중 더 큰 금액을 지불하여 언제든지 참여를 종료할 수 있습니다. 부담이 없습니다. 손실을 감당할 수 있는 돈으로만 참여하세요.',
      '나중에 추가된 새로운 제품 아이디어는 다른 수학으로 실행됩니다. $ 1,200부터 공동 구축 항목은 소유자의 70% 지분을 50:50 - 35% 로 분할하고 공유 30% 풀에서 조각한 자동 1% 를 해당 제품의 순 수익의 36% 로 분할합니다.',
      '각 제품의 30% 풀은 완전히 할당되면 신규 참가자에게 닫힙니다. 귀하의 지분은 나중에 개설되거나 권장되는 라인을 포함하여 해당 제품의 전체 수익 라인을 포함합니다.',
    ],
  },
  {
    lang: '日本語 — Japanese',
    rtl: false,
    paras: [
      "これは、公開状態を確認できる製品と明確にラベル付けされたパイプライン対象に基づく信頼型の事業であり、紙の上の約束ではありません。",
      '参加は 10 ドルから始まり、金額は収益分配率に自動変換されます。各製品は独自の検証クロックを実行します。配布は、その製品が発売準備完了と宣言されてから早ければ 8 か月目頃に始まります。遅い製品は後で開始されます。',
      '利益と損失は共有されます。支払いは純収益、つまりサーバー、ライセンス、インフラストラクチャ、支払い手数料などの運用コストを差し引いた残りから計算されます。ビジネスの業績が下回ったり、遅延したり、失敗したりしても、返金や補償をする義務はありません。収益の増減はビジネスリスクです。実際の純収益からすでに支払われている分配金のみを請求することができます。',
      '所有者買い戻し権: 所有者は、元の金額の 10 倍、または製品のその時点の新しい評価額での株式価値のいずれか大きい方を支払うことで、いつでも参加を終了できます。プレッシャーはありません - 失っても大丈夫な資金だけを持って参加してください。',
      '後で追加された新しい製品のアイデアは、さまざまな方法で実行されます。1,200 $からの共同構築エントリは、所有者の70 ％のシェアを50:50から35 ％に分割します。さらに、共有された30 ％プールから自動的に1 ％を切り分け、その製品の純収益の36 ％を占めます。',
      '各製品の30 ％プールは、完全に割り当てられると新しい参加者に閉じられます。あなたのシェアは、後でそれの下で開かれた、または推奨されるラインを含む、その製品の収益ライン全体をカバーします。',
    ],
  },
  {
    lang: 'العربية — Arabic',
    rtl: true,
    paras: [
      "هذا عمل قائم على الثقة ومبني على منتجات يمكن فحصها علنًا وعلى واجهات pipeline موسومة بوضوح — وليس وعودًا على الورق.",
      'تبدأ المشاركة بـ 10 دولارات - أي مبلغ يتحول تلقائيًا إلى نسبة مشاركة في الإيرادات. يدير كل منتج ساعة إثبات خاصة به: تبدأ التوزيعات في أقرب وقت بعد الشهر الثامن تقريبًا بعد الإعلان عن جاهزية هذا المنتج للإطلاق؛ تبدأ المنتجات الأبطأ لاحقًا.',
      'يتم تقاسم الربح والخسارة. يتم حساب العوائد من صافي الإيرادات - ما يتبقى بعد تكاليف التشغيل مثل الخوادم والتراخيص والبنية التحتية ورسوم الدفع. لا يوجد أي التزام باسترداد الأموال أو التعويض إذا كان أداء العمل ضعيفًا أو تأخر أو فشل - فارتفاع وانخفاض الإيرادات يمثل مخاطرة تجارية. لا يمكن المطالبة إلا بالتوزيعات المستحقة بالفعل من صافي الإيرادات الفعلية.',
      'حق إعادة شراء المالك: يجوز للمالك إنهاء المشاركة في أي وقت عن طريق دفع 10 أضعاف المبلغ الأصلي أو قيمة سهمك بالتقييم الجديد للمنتج آنذاك. لا يوجد ضغط - شارك فقط بالمال الذي يمكنك تحمل خسارته.',
      'يتم إضافة أفكار منتجات جديدة لاحقًا على حسابات مختلفة: المشاركة في البناء من 1200 $ تقسم حصة المالك 70 ٪ 50:50 - 35 ٪ لك - بالإضافة إلى 1 ٪ تلقائيًا من مجموعة 30 ٪ المشتركة، مقابل 36 ٪ من صافي إيرادات هذا المنتج.',
      'تغلق مجموعة 30 ٪ لكل منتج أمام المشاركين الجدد بمجرد تخصيصها بالكامل ؛ تغطي حصتك خط إيرادات هذا المنتج بالكامل، بما في ذلك الخطوط المفتوحة أو الموصى بها لاحقًا.',
    ],
  },
  {
    lang: 'Español — Spanish',
    rtl: false,
    paras: [
      "Este es un negocio basado en la confianza, construido sobre productos públicamente inspectables y superficies pipeline claramente etiquetadas, no sobre promesas en papel.",
      'La participación comienza en $10; cualquier monto se convierte automáticamente en un porcentaje de participación en los ingresos. Cada producto tiene su propio reloj de prueba: las distribuciones comienzan como muy pronto alrededor del mes 8 después de que el producto se declara listo para su lanzamiento; los productos más lentos comienzan más tarde.',
      'Se comparten las pérdidas y ganancias. Los pagos se calculan a partir de los ingresos NETOS: lo que queda después de los costos operativos, como servidores, licencias, infraestructura y tarifas de pago. No existe obligación de reembolsar o compensar si el negocio tiene un rendimiento inferior, se retrasa o fracasa; los altibajos en los ingresos son un riesgo para el negocio. Sólo se pueden reclamar las distribuciones ya adeudadas de los ingresos netos reales.',
      'Derecho de recompra del propietario: el propietario puede finalizar una participación en cualquier momento pagando 10 veces su monto original o el valor de su acción a la nueva valoración del producto en ese momento, lo que sea mayor. Sin presiones: participe sólo con dinero que pueda permitirse perder.',
      'Las nuevas ideas de productos agregadas más tarde se ejecutan en diferentes matemáticas: la participación de $ 1,200 en la coconstrucción divide la participación del 70% del propietario 50:50, 35% para ti, más un 1% automático tallado del grupo compartido del 30%, para el 36% de los ingresos netos de ese producto.',
      'El grupo del 30% de cada producto se cierra a los nuevos participantes una vez que se asigna por completo; su participación cubre toda la línea de ingresos de ese producto, incluidas las líneas abiertas o recomendadas más adelante.',
    ],
  },
  {
    lang: 'Indonesia',
    rtl: false,
    paras: [
      "Ini bisnis berbasis kepercayaan yang dibangun di atas produk yang bisa diperiksa publik serta permukaan pipeline yang diberi label jelas — bukan janji di atas kertas.",
      'Partisipasi mulai $10, jumlah bebas, terkonversi otomatis menjadi persen bagi hasil. Tiap produk punya jam uji coba sendiri: bagi hasil baru dimulai paling cepat bulan ke-8 setelah produk itu dinyatakan launch-ready — produk yang lebih lambat mulai lebih lambat.',
      'Untung dan rugi ditanggung bersama. Bagi hasil dihitung dari revenue BERSIH — sisa setelah dipotong biaya operasional seperti server, lisensi, infrastruktur, dan fee pembayaran. Tidak ada kewajiban ganti rugi, refund, atau kompensasi jika bisnis tidak menghasilkan, terlambat, atau gagal — naik-turunnya pendapatan adalah risiko bisnis. Yang bisa ditagih hanya distribusi yang memang sudah terhutang dari revenue bersih nyata.',
      'Hak buyback pemilik: pemilik boleh mengakhiri partisipasi kapan saja dengan membayar mana yang lebih besar — 10× modal awal atau nilai persen terhadap valuasi baru produk saat itu. Tidak ada paksaan — ikut hanya dengan dana yang siap hilang sepenuhnya.',
      'Ide produk baru yang ditambahkan kemudian berjalan pada matematika yang berbeda: masuk bersama dari $ 1.200 membagi 70% saham pemilik 50:50 - 35% kepada Anda - ditambah 1% otomatis yang diukir dari kumpulan 30% bersama, untuk 36% dari pendapatan bersih produk tersebut.',
      'Setiap kumpulan 30% produk ditutup untuk peserta baru setelah dialokasikan sepenuhnya; bagian Anda mencakup seluruh lini pendapatan produk tersebut, termasuk lini yang dibuka atau direkomendasikan di bawahnya nanti.',
    ],
  },
];

export default async function TermsPage() {
  const { t } = await getT();
  const tp = t.termsPage;
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />
      <InvestNav active="terms" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-14 text-center">
          <div className="mb-6 animate-fade-in">
            <Chip>{tp.chip}</Chip>
          </div>
          <h1 className="text-4xl sm:text-6xl font-serif-display tracking-tight mb-6 text-[#fcfdff] animate-fade-up">
            {tp.heroA}
            <br />
            <span className="text-iris">{tp.heroB}</span>
          </h1>
          <p
            className="text-base sm:text-xl text-[#a1a4a5] max-w-2xl mx-auto leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            {tp.heroSub}
          </p>
        </div>
      </section>

      {/* Trust basis strip */}
      <section className="relative py-10 border-t border-[#292d30]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-lg border border-[#1f5c38] bg-[#0a120c] p-6 text-center">
            <p className="text-base text-[#a1a4a5] leading-relaxed">
              <span className="text-white font-semibold">{tp.trustA}</span> {tp.trustB}{' '}
              <span className="font-mono-label text-[#3ad389]">marktbit · auroratoday · paybridge ·
              goodsbooks</span>{' '}
              {tp.trustC}
            </p>
          </div>
        </div>
      </section>

      {/* Clauses */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={tp.clausesIndex}
            title={tp.clausesTitle}
            accent={tp.clausesAccent}
            sub={tp.clausesSub}
          />
          <div className="space-y-4">
            {clauses.map((c, ci) => (
              <div key={c.n} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="text-sm font-mono-label text-iris">{c.n}</span>
                  <h3 className="text-base font-semibold text-white">
                    {tp.clauseTitles[ci] ?? c.t}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {c.body.map((p, i) => (
                    <li key={i} className="flex gap-2.5 text-base text-[#a1a4a5] leading-relaxed">
                      <span className="text-[#464a4d] mt-0.5">—</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multilingual summary */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeading
            index={tp.summaryIndex}
            title={tp.summaryTitle}
            accent={tp.summaryAccent}
            sub={tp.summarySub}
          />
          <LangPicker summaries={summaries} />
          <p className="text-sm text-[#6e727a] mt-5 text-center">{tp.summaryNote}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 border-t border-[#292d30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif-display tracking-tight mb-4 text-[#fcfdff]">
            {tp.ctaA} <span className="text-iris">{tp.ctaB}</span>
          </h2>
          <p className="text-base text-[#a1a4a5] max-w-xl mx-auto mb-8">{tp.ctaSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/invest/projection" className="btn-white-pill inline-flex items-center gap-2">
              {tp.btn1}
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a
              href="mailto:hello@devproflow.com?subject=Participation%20terms"
              className="btn-ghost inline-flex items-center gap-2 text-sm"
            >
              {tp.btn2}
            </a>
          </div>
        </div>
      </section>

      <InvestFooter />
    </main>
  );
}
