import { readFileSync } from "fs";
import path from "path";

// FSPメディア（/media）のカテゴリ・記事メタデータ
// 本文は content/media/*.md（media_draft配下の確定版mdを機械的に加工したもの）を読み込む

export type CategorySlug =
  | "startup-procedures"
  | "back-office"
  | "hiring"
  | "product-manufacturing"
  | "management-turnaround";

export type Category = {
  slug: CategorySlug;
  name: string;
};

export const CATEGORIES: Record<CategorySlug, Category> = {
  "startup-procedures": { slug: "startup-procedures", name: "開業手続き" },
  "back-office": { slug: "back-office", name: "バックオフィス・仕組み化" },
  hiring: { slug: "hiring", name: "採用・人材" },
  "product-manufacturing": { slug: "product-manufacturing", name: "商品・製造" },
  "management-turnaround": { slug: "management-turnaround", name: "経営・再生" },
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  publishedAt: string; // ISO date (YYYY-MM-DD)
  contentFile: string; // content/media/ 配下のファイル名
};

export const ARTICLES: Article[] = [
  {
    slug: "confectionery-vs-restaurant-license",
    title: "菓子製造業許可と飲食店営業許可の違い・取り方",
    description:
      "菓子店の開業で最初につまずきやすい「どちらの許可が必要か」を整理。菓子製造業許可と飲食店営業許可の違い、判断の考え方、許可取得の流れを解説します。",
    category: "startup-procedures",
    publishedAt: "2026-08-24",
    contentFile: "article-1.md",
  },
  {
    slug: "patisserie-startup-funding-plan",
    title: "パティスリー開業の資金計画｜費用の分け方と融資の考え方",
    description:
      "パティスリーの開業資金・費用は、「いくら」という単一の数字ではなく、設備投資・運転資金・予備費の3項目で考えるのが基本。資金計画を立てる順番と、自己資金・融資のバランスの考え方を整理します。",
    category: "startup-procedures",
    publishedAt: "2026-08-24",
    contentFile: "article-2.md",
  },
  {
    slug: "accounting-backoffice-before-opening",
    title: "開業前に決めるべき会計・バックオフィスの仕組み",
    description:
      "開業前に決めておかないと後で痛い目を見るバックオフィスの仕組みを、優先度順に整理。会計ソフト・POSレジ・証憑管理・税理士・シフト管理の5項目を解説します。",
    category: "back-office",
    publishedAt: "2026-08-24",
    contentFile: "article-3.md",
  },
  {
    slug: "hokenjo-pre-consultation-guide",
    title: "菓子製造業の許可申請で保健所に聞かれること・準備する書類",
    description:
      "保健所への事前相談では何を聞かれ、許可申請時にはどんな書類が必要になるのか。事前相談のポイントと申請書類の一般的な構成、早めに動くべき理由を整理します。",
    category: "startup-procedures",
    publishedAt: "2026-08-24",
    contentFile: "article-4.md",
  },
  {
    slug: "startup-schedule-planning",
    title: "開業スケジュールの立て方：何ヶ月前から何を準備するか",
    description:
      "資金調達・物件と許認可・仕入先・採用・バックオフィスなど、複数のタスクが同時並行で進む開業準備。開業希望日から逆算して、何ヶ月前に何を始めるべきかを項目ごとに整理します。",
    category: "startup-procedures",
    publishedAt: "2026-08-24",
    contentFile: "article-5.md",
  },
  {
    slug: "accounting-software-selection-guide",
    title: "個人事業主におすすめの会計ソフトの選び方｜青色申告対応",
    description:
      "個人事業主・個人店が会計ソフトを選ぶときの基準を整理します。見るべきは価格の安さではなく、青色申告特別控除65万円・インボイス制度・電子帳簿保存法への対応と、税理士との連携のしやすさです。",
    category: "back-office",
    publishedAt: "2026-09-02",
    contentFile: "article-6.md",
  },
  {
    slug: "pos-register-selection-criteria",
    title: "洋菓子店・和菓子屋のPOSレジの選び方｜比較する8つの基準",
    description:
      "洋菓子店・和菓子屋などの菓子店と飲食店向けに、POSレジを選ぶ8つの基準を整理しました。決済手数料、会計ソフトとの連携、テイクアウトの軽減税率、インボイス対応レシートの確認点がわかります。",
    category: "back-office",
    publishedAt: "2026-09-02",
    contentFile: "article-7.md",
  },
  {
    // ロードマップ外の新規記事（記事21）。afb承認2件（03plus・BiZiMo）の配置先として
    // 2026-09-03河村決裁で企画（決裁ログ 3d0ac4b0-e272-815e-a88e-d09bd423b8a2）。
    // 河村赤入れ反映済み（2026-09-03）。publishedAtは公開日として確定。
    slug: "store-phone-line-and-tablet-selection",
    title: "店舗の電話番号と店舗用端末の選び方",
    description:
      "開業準備で後回しにしがちな「店舗の電話番号」と「接客・会計用の端末」。固定電話回線か固定電話番号アプリか、汎用タブレット購入か法人向けレンタルかを、判断材料とともに整理します。",
    category: "back-office",
    publishedAt: "2026-09-03",
    contentFile: "article-8.md",
  },
  {
    slug: "small-store-shift-management",
    title: "小規模店舗のシフト管理、属人化させない仕組みとツール選び",
    description:
      "小規模店舗のシフト管理を属人化させないため、前提条件の文書化→フロー固定→ツール導入という順序と、シフト管理ツールを比較するときの3つの観点、シフト作成に関わる法定労働時間・休憩・割増賃金のルールをあわせて整理します。",
    category: "back-office",
    publishedAt: "2026-09-14",
    contentFile: "article-9.md",
  },
  {
    slug: "post-opening-accounting-checklist",
    title: "開業後に慌てないための経理の仕組み化チェックリスト",
    description:
      "開業直後は後回しになりがちな経理を、「開業直後」「日次」「月次」「年次」の4つのタイミングに分け、それぞれでやるべきことをチェックリスト形式で整理します。",
    category: "back-office",
    publishedAt: "2026-09-14",
    contentFile: "article-10.md",
  },
  {
    slug: "first-staff-hire-selection",
    title: "菓子店・カフェのスタッフ採用、最初の1人をどう選ぶか",
    description:
      "菓子店・カフェの最初の1人採用で見るべきはスキルの高さではなく、基準がない状態で確認しながら動けるかどうか。募集時の労働条件明示など会社側が先に用意すべき点も整理します。",
    category: "hiring",
    publishedAt: "2026-09-14",
    contentFile: "article-11.md",
  },
  {
    slug: "food-industry-hiring-challenges",
    title: "飲食業界の採用が難しい理由と、個人店にできる工夫",
    description:
      "飲食業界の採用難は公的統計にもはっきり表れる構造的な問題です。個人店に向いた工夫として、応募前の条件すり合わせ・育成の仕組み化・採用チャネルの絞り込みの3点を整理します。",
    category: "hiring",
    publishedAt: "2026-09-14",
    contentFile: "article-12.md",
  },
  {
    slug: "cost-management-postponed-risks",
    title: "原価管理を後回しにすると起きること｜原価率と最低限の仕組み",
    description:
      "原価管理を後回しにした分は、値上げのタイミング・資金繰りの相談・利益改善の場面でまとめて跳ね返ってきます。後回しになりやすい理由と、原価率が悪化した商品に気づくために最低限固定しておくべき仕組みを整理します。",
    category: "back-office",
    publishedAt: "2026-10-05",
    contentFile: "article-13.md",
  },
  {
    slug: "staff-retention-evaluation-training",
    title: "定着率を上げるための評価・育成の考え方",
    description:
      "個人店が大手企業の等級制度を縮小して持ち込むと、たいてい運用が止まります。スキルマップ・昇給条件の文章化・振り返り頻度の固定という3点で考える、定着率向上のための評価・育成の仕組みを整理します。",
    category: "hiring",
    publishedAt: "2026-10-05",
    contentFile: "article-14.md",
  },
  {
    slug: "sole-proprietor-vs-corporation-bakery-startup",
    title: "個人事業か法人か？菓子店開業の形態選びの考え方",
    description:
      "開業の形態は、最初の1〜2年の利益・雇用人数・契約相手で決めます。開業手続きと費用、社会保険・税金の違い、菓子店で特に注意したい営業許可の名義の扱いを整理します。",
    category: "startup-procedures",
    publishedAt: "2026-10-05",
    contentFile: "article-15.md",
  },
  {
    slug: "property-search-overlooked-conditions",
    title: "物件探しで菓子店・カフェ経営者が見落としがちな条件",
    description:
      "内見では見えない条件こそ、物件探しで後悔しやすい点です。用途地域・保健所の施設基準・電気ガス給排水排気・消防・賃貸借契約の条件という、契約前に確認したい5点を公的資料に基づいて整理します。",
    category: "startup-procedures",
    publishedAt: "2026-10-05",
    contentFile: "article-16.md",
  },
  {
    // 記事22（Squareの導入手順）。アフィリエイト（もしも・Square）の成約を生む柱記事。
    // 2026-11-17河村決裁（「このまま公開してよい」）で公開。
    slug: "square-setup-before-opening",
    title: "菓子店・カフェのSquare導入の流れと費用｜開業前に洋菓子店で入れて分かったこと",
    description:
      "Squareの導入手順を、洋菓子店で実際に設定した順に解説。端末の価格、決済手数料の条件、8%と10%の税率設定でつまずいた点、QRコード決済の審査、予約の受け方まで。",
    category: "back-office",
    publishedAt: "2026-11-17",
    contentFile: "article-17.md",
  },
  {
    // 記事23（Squareのケーキ予約の受け方）。記事22（導入の流れ）の予約の節を掘り下げる記事。
    // 2026-11-18河村決裁（公開許可済み）で公開。
    slug: "square-cake-reservation-setup",
    title: "Squareでケーキの予約を受ける方法｜洋菓子店の設定と、つまずいたところ",
    description:
      "洋菓子店でSquareのケーキ予約を設定した記録。予約サイトの支払い、店頭・電話の予約の入れ方（注文予約と伝票を保存）、日ごとの受付上限の考え方を書きます。確認できなかった点も明記します。",
    category: "back-office",
    publishedAt: "2026-11-18",
    contentFile: "article-18.md",
  },
];

const CONTENT_DIR = path.join(process.cwd(), "content", "media");

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticleBody(article: Article): string {
  return readFileSync(path.join(CONTENT_DIR, article.contentFile), "utf-8");
}

export function getAboutBody(): string {
  return readFileSync(path.join(CONTENT_DIR, "about.md"), "utf-8");
}

export function getDisclaimerBody(): string {
  return readFileSync(path.join(CONTENT_DIR, "disclaimer.md"), "utf-8");
}

export function getPrivacyBody(): string {
  return readFileSync(path.join(CONTENT_DIR, "privacy.md"), "utf-8");
}

export function getArticlesByCategory(): { category: Category; articles: Article[] }[] {
  const order: CategorySlug[] = [
    "startup-procedures",
    "back-office",
    "hiring",
    "product-manufacturing",
    "management-turnaround",
  ];
  return order
    .map((slug) => ({
      category: CATEGORIES[slug],
      articles: ARTICLES.filter((a) => a.category === slug),
    }))
    .filter((group) => group.articles.length > 0);
}
