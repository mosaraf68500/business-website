import { MessageSquare } from "lucide-react";

import { MotionDiv } from "@/components/shared/motion";

/** "Deploy Everywhere" channel tiles. */
export function ChatbotChannelsGrid({ channels }: { channels: string[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
      {channels.map((channel, i) => (
        <MotionDiv
          key={channel}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="text-center p-5 rounded-2xl border border-border bg-card hover:border-accent/30 hover:shadow-md transition-all flex items-center justify-center gap-2"
        >
          <MessageSquare size={16} className="text-accent" />
          <p className="font-heading font-bold text-sm">{channel}</p>
        </MotionDiv>
      ))}
    </div>
  );
}
