import Link from "next/link";
import PublicLayout from "@/components/public/PublicLayout";
import { Sprout } from "lucide-react";
export default function NotFound(){return <PublicLayout><section className="not-found-page"><div><Sprout size={64}/><p className="eyebrow">404 · Lost in the field</p><h1>This path has no harvest.</h1><p>The page may have moved or never existed.</p><Link className="button button-primary" href="/">Back to home</Link></div></section></PublicLayout>}
