import { RootDocument } from "@/components/root-document";

export const viewport = { themeColor: "#0d1017" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="de">{children}</RootDocument>;
}
