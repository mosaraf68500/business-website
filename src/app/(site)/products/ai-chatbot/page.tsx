import { Bot } from "lucide-react";

import { ChatbotChannelsGrid } from "@/components/sections/ai-chatbot/channels-grid";
import {
  CHATBOT_HERO_IMAGE,
  chatbotChannels,
  chatbotFeatures,
  chatbotHighlights,
  chatbotProcess,
  chatbotStats,
  chatbotUseCases,
} from "@/components/sections/ai-chatbot/ai-chatbot-content";
import {
  ProductCTA,
  ProductFeatureGrid,
  ProductHero,
  ProductProcessSteps,
  ProductSection,
  ProductStatsStrip,
} from "@/components/sections/product";
import { PricingSection } from "@/components/shared/pricing-section";
import { getPricingPlans } from "@/data/pricing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "AI Chatbot Solutions for Business",
  description:
    "AI-powered chatbots with multiple AI models and agents for customer support, lead generation, and sales — deploy on website, Facebook, WhatsApp, Telegram, and more. Plans from ৳3,000/mo.",
  path: "/products/ai-chatbot",
  keywords:
    "AI chatbot, business chatbot, customer support bot, WhatsApp bot, Telegram bot, Facebook Messenger bot, AI agent, multi-model chatbot",
});

export default async function AiChatbotPage() {
  const plans = await getPricingPlans("ai-chatbot");

  return (
    <>
      <ProductHero
        tone="accent"
        badgeIcon={Bot}
        badge="AI Chatbot"
        title="Your Business,"
        highlight="Always Online"
        description="AI-powered chatbots trained on your business data — handling customer support, lead generation, and sales 24/7 across every channel."
        primaryCta={{ label: "Get a Free Demo", href: "/contact" }}
        highlights={chatbotHighlights}
        image={CHATBOT_HERO_IMAGE}
        imageAlt="AI Chatbot"
        floatingBadges={[
          { value: "24/7", label: "Online" },
          { value: "3s", label: "Response" },
        ]}
      />

      <ProductStatsStrip stats={chatbotStats} />

      <ProductSection
        badge="Use Cases"
        title="Built for"
        highlight="Every Business Need"
        description="From customer support to lead generation — our AI chatbots handle it all, so your team can focus on what matters."
      >
        <ProductFeatureGrid
          items={chatbotUseCases}
          columns="sm:grid-cols-2 lg:grid-cols-3"
          variant="elevated"
          stagger={0.08}
        />
      </ProductSection>

      <ProductSection
        className="bg-muted/40"
        headingClassName="mb-10"
        descriptionClassName="max-w-xl"
        badge="Channels"
        title="Deploy"
        highlight="Everywhere"
        description="One chatbot, every channel — meet your customers wherever they are."
      >
        <ChatbotChannelsGrid channels={chatbotChannels} />
      </ProductSection>

      <ProductSection
        badge="Features"
        title="Smart, Secure &"
        highlight="Scalable"
        description="Enterprise-grade AI with the simplicity your team needs."
      >
        <ProductFeatureGrid
          items={chatbotFeatures}
          columns="sm:grid-cols-2 lg:grid-cols-3"
          variant="outlined"
          stagger={0.08}
        />
      </ProductSection>

      <PricingSection
        plans={plans}
        className="bg-muted/40"
        title="Simple, Transparent"
        highlight="Pricing"
        description="No setup fees, no hidden costs. Start small and scale as your chatbot handles more conversations."
        periodStyle="plain"
        cta={{ label: "Get Started", href: "/book-call" }}
      />

      <ProductSection
        badge="Our Process"
        title="From Idea to"
        highlight="Live Chatbot"
        description="We handle everything — from training your AI to deploying it across all your channels."
      >
        <ProductProcessSteps steps={chatbotProcess} />
      </ProductSection>

      <ProductCTA
        image={CHATBOT_HERO_IMAGE}
        title="Ready to Automate Your Customer Experience?"
        description="Get a free demo and see how an AI chatbot can transform your business — reduce costs, boost sales, and delight customers."
      />
    </>
  );
}
