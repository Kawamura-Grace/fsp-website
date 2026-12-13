import type { Metadata } from "next";
import { getPrivacyBody } from "@/lib/media";
import MarkdownContent from "@/components/media/MarkdownContent";
import MediaHeader from "@/components/media/MediaHeader";
import Footer from "@/components/Footer";

const siteUrl = "https://fsp.grace-foods.com";
const pageUrl = `${siteUrl}/privacy`;

export const metadata: Metadata = {
  title: "プライバシーポリシー | Food & Sweets Partners",
  description:
    "Food & Sweets Partnersが取得する個人情報の利用目的と取り扱いを記載しています。",
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  const body = getPrivacyBody();

  return (
    <div className="bg-bg min-h-screen flex flex-col">
      <MediaHeader />
      <main className="flex-1 py-24 max-md:py-16">
        <div className="max-w-[760px] mx-auto px-8 max-sm:px-5">
          <h1 className="font-sm text-[34px] max-md:text-[24px] font-medium leading-[1.5] tracking-[0.04em] text-ink mb-12">
            プライバシーポリシー
          </h1>

          <MarkdownContent markdown={body} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
