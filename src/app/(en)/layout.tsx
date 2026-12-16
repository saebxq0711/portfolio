import "../globals.css";
import { Shell, metadataFor, viewport } from "@/lib/site";
import { en } from "@/content/en";

export { viewport };
export const metadata = metadataFor(en);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
