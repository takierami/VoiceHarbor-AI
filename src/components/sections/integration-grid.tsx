"use client";

import { motion, useReducedMotion } from "framer-motion";
import { IntegrationLogo } from "@/components/sections/integration-logo";

export type IntegrationItem = {
  id: string;
  name: string;
  logo: string;
  gridArea: string;
  animationDelay: number;
};

export const integrationItems: IntegrationItem[] = [
  {
    id: "hubspot",
    name: "HubSpot",
    logo: "/integrations/hubspot.svg",
    gridArea: "hubspot",
    animationDelay: 0,
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    logo: "/integrations/google-calendar.svg",
    gridArea: "google-calendar",
    animationDelay: 0.4,
  },
  {
    id: "salesforce",
    name: "Salesforce",
    logo: "/integrations/salesforce.svg",
    gridArea: "salesforce",
    animationDelay: 0.2,
  },
  {
    id: "calendly",
    name: "Calendly",
    logo: "/integrations/calendly.svg",
    gridArea: "calendly",
    animationDelay: 0.6,
  },
  {
    id: "slack",
    name: "Slack",
    logo: "/integrations/slack.svg",
    gridArea: "slack",
    animationDelay: 0.2,
  },
  {
    id: "zapier",
    name: "Zapier",
    logo: "/integrations/zapier.svg",
    gridArea: "zapier",
    animationDelay: 0.4,
  },
  {
    id: "gohighlevel",
    name: "GoHighLevel",
    logo: "/integrations/gohighlevel.svg",
    gridArea: "gohighlevel",
    animationDelay: 0,
  },
];

function AnimatedCard({
  item,
  prefersReducedMotion,
  index,
  className,
}: {
  item: IntegrationItem;
  prefersReducedMotion: boolean | null;
  index: number;
  className?: string;
}) {
  const delay = prefersReducedMotion ? index * 0.08 : item.animationDelay;

  if (prefersReducedMotion) {
    return (
      <div style={{ gridArea: item.gridArea }} className={className}>
        <IntegrationLogo name={item.name} src={item.logo} />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ gridArea: item.gridArea }}
      className={className}
    >
      <IntegrationLogo name={item.name} src={item.logo} />
    </motion.div>
  );
}

export function IntegrationGrid() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-16">
      <div
        className="hidden gap-4 lg:grid lg:grid-cols-3 lg:grid-rows-3"
        style={{
          gridTemplateAreas: `
            "hubspot . google-calendar"
            "salesforce calendly slack"
            "zapier . gohighlevel"
          `,
        }}
      >
        {integrationItems.map((item, index) => (
          <AnimatedCard
            key={item.id}
            item={item}
            prefersReducedMotion={prefersReducedMotion}
            index={index}
            className="min-w-0"
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:hidden">
        {integrationItems.map((item, index) => (
          <AnimatedCard
            key={`mobile-${item.id}`}
            item={{
              ...item,
              animationDelay: index * 0.08,
              gridArea: "auto",
            }}
            prefersReducedMotion={prefersReducedMotion}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
