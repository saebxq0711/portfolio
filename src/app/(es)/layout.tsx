import "../globals.css";
import { Shell, metadataFor, viewport } from "@/lib/site";
import { es } from "@/content/es";

export { viewport };
export const metadata = metadataFor(es);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="es">{children}</Shell>;
}
