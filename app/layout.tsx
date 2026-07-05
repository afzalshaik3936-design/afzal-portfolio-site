import "./globals.css";import type { Metadata } from "next";
export const metadata: Metadata={title:"Afzal Shaik | Portfolio",description:"Portfolio of Afzal Shaik"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body>{children}</body></html>}