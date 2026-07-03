"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { FAQItem } from "@/data/subscriptionFAQ";

export default function SubscriptionFAQ({
  items,
  title = "定期購入について",
}: {
  items: FAQItem[];
  title?: string;
}) {
  return (
    <div>
      {title && (
        <h3 className="font-serif-jp font-light text-xl md:text-2xl mb-6">
          {title}
        </h3>
      )}
      <Accordion.Root type="single" collapsible className="border-t border-pharma-line">
        {items.map((item, i) => (
          <Accordion.Item
            key={i}
            value={`item-${i}`}
            className="border-b border-pharma-line"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex items-center justify-between w-full text-left py-5 gap-4">
                <span className="font-sans-jp text-[15px] flex items-start gap-3">
                  <span className="font-cormorant text-pharma-burgundy text-lg leading-none mt-0.5">
                    Q
                  </span>
                  {item.question}
                </span>
                <span className="shrink-0 text-pharma-ink-soft transition-transform duration-300 group-data-[state=open]:rotate-45">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
              <p className="font-sans-jp text-sm text-pharma-ink-soft leading-relaxed pb-5 pl-7">
                {item.answer}
              </p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
