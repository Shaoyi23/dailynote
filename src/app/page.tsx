import type { Metadata } from "next";
import { AmbientBackground } from "@/components/ambient-background";
import { Avatar } from "@/components/avatar";
import { FigmaMark, ReactMark, TypeScriptMark } from "@/components/icons";
import { PillLink } from "@/components/pill-link";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { TextLink } from "@/components/text-link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.role}`,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.location,
  },
  sameAs: siteConfig.socials
    .filter((social) => social.href.startsWith("http"))
    .map((social) => social.href),
};

export default function Home() {
  return (
    <main
      id="main"
      tabIndex={-1}
      lang="zh-CN"
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 py-10 outline-none sm:py-16"
    >
      <AmbientBackground />

      <div className="relative z-10 w-full max-w-[34rem]">
        <div className="w-full">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          />

          <h1 className="sr-only">
            {siteConfig.name} — {siteConfig.role}，常驻{siteConfig.location}
          </h1>

          <RevealGroup className="flex flex-col gap-7 sm:gap-9">
            <RevealItem>
              <Avatar />
            </RevealItem>

            <div className="flex flex-col gap-4 sm:gap-5">
              <RevealItem>
                <p className="text-body text-pretty text-ink">
                  我是{" "}
                  <span className="name-highlight">{siteConfig.name}</span>，一名常驻{siteConfig.location}的{siteConfig.role}。喜欢安静克制的界面、快速的软件，以及让产品显得有人情味的小细节。
                </p>
              </RevealItem>

              <RevealItem>
                <p className="text-body text-pretty text-secondary">
                  日常和 <PillLink href="https://www.typescriptlang.org/" icon={<TypeScriptMark />} label="TypeScript">TypeScript</PillLink>、<PillLink href="https://react.dev/" icon={<ReactMark />} label="React">React</PillLink> 还有 <PillLink href="https://www.figma.com/" icon={<FigmaMark />} label="Figma">Figma</PillLink> 打交道，常在设计和技术之间来回。喜欢在小团队里，把模糊的想法做成能上线的产品。
                </p>
              </RevealItem>

              <RevealItem>
                <p className="text-body text-pretty text-secondary">
                  平时写<TextLink href="/blog" tone="plum">博客</TextLink>，也做<TextLink href="/ux-lab" tone="clay">UX 小实验</TextLink>，还整理了一份<TextLink href="/track" tone="sky">赛道指南</TextLink>。想一起做点什么，欢迎<TextLink href={`mailto:${siteConfig.email}`} tone="clay">写信</TextLink>。
                </p>
              </RevealItem>
            </div>

            <RevealItem>
              <div className="flex flex-col gap-6">
                <hr className="border-0 border-t border-line" />
                <SiteFooter />
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </main>
  );
}
