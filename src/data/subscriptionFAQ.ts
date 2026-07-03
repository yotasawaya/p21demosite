export interface FAQItem {
  question: string;
  answer: string;
}

/** 商品詳細ページ (Section D) 用の代表的な4項目 */
export const productSubscriptionFAQ: FAQItem[] = [
  {
    question: "解約はいつでもできますか？",
    answer: "次回お届け予定日の3日前まで、マイページからいつでも解約いただけます。",
  },
  {
    question: "配送頻度は変更できますか？",
    answer:
      "1ヶ月ごと・2ヶ月ごと・3ヶ月ごとから、マイページでいつでも変更可能です。",
  },
  {
    question: "スキップはできますか？",
    answer: "1回ごとのスキップが可能です。使い切れないときも無駄なく続けられます。",
  },
  {
    question: "初回から割引は適用されますか？",
    answer: "はい。初回のお届けから20%OFFが適用されます。",
  },
];

/** 定期購入ページ (/subscription) 用の10項目 */
export const subscriptionFAQ: FAQItem[] = [
  ...productSubscriptionFAQ,
  {
    question: "送料はかかりますか？",
    answer: "定期購入は回数にかかわらず全国送料無料でお届けします。",
  },
  {
    question: "支払い方法は選べますか？",
    answer:
      "クレジットカード、Amazon Pay、各種キャリア決済に対応しています（Shopify 決済連携予定）。",
  },
  {
    question: "商品を組み合わせて定期購入できますか？",
    answer:
      "はい。ヘアマスク4種を自由に組み合わせて、まとめて定期便に登録いただけます。",
  },
  {
    question: "お届け日の指定はできますか？",
    answer: "初回・2回目以降ともに、ご希望のお届け日と時間帯をご指定いただけます。",
  },
  {
    question: "一時的にお休みできますか？",
    answer:
      "スキップとは別に、次回配送の「お休み（一時停止）」もマイページから設定できます。",
  },
  {
    question: "定期価格はずっと20%OFFですか？",
    answer:
      "はい。継続いただく限り、初回から通常価格の20%OFFが適用され続けます。",
  },
];
