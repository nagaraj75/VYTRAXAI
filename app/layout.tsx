export const metadata = {
  title: "ImpactSphere AI — Explanation Portal",
  description:
    "Theoretical explanation of ImpactSphere AI multi-agent change intelligence platform, grounded in the PRD document.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}