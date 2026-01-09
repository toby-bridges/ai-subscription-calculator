import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI订阅计算器 - 每分钟都在烧钱",
  description: "计算你的AI订阅服务每分钟、每小时、每天的真实成本",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
