/**
 * Edit everything about the site here.
 *
 * Replace the name, copy, email, and social URLs with your own details.
 * The layout only uses these values, so you should not need to touch the
 * components just to make the site yours.
 */
export const siteConfig = {
  name: "Lando",
  role: "设计型开发者",
  location: "上海",
  email: "hello@yourdomain.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yourdomain.com",
  description:
    "Lando 是一名常驻上海的设计型开发者，专注于克制好用的界面与有想法的软件。",
  availability: "可接洽新项目",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/your-handle",
    },
    {
      id: "x",
      label: "X",
      href: "https://x.com/your-handle",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-handle/",
    },
    {
      id: "email",
      label: "邮箱",
      href: "mailto:hello@yourdomain.com",
    },
  ],
} as const;

export type SocialId = (typeof siteConfig.socials)[number]["id"];
