import "./globals.css";

export const metadata = { 
  title: "Servicenow",
  description: "at ur doorstep"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}