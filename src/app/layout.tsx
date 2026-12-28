import type { Metadata } from "next";
import "./globals.css";
import {PageShell} from "@/components/Site";
export const metadata: Metadata = {
 title: {default:"Ashritha Chit Funds | Part of Ashritha Group",template:"%s | Ashritha Chit Funds"},
 description:"Corporate information and educational resources from Ashritha Chit Funds, part of Ashritha Group.",
 robots:{index:true,follow:true}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><PageShell>{children}</PageShell></body></html>;
}
