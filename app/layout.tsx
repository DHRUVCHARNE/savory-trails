import Navbar from "./components/navbar";
import GlobalState from "./context";
import "./globals.css";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      >
        <GlobalState>
        <div 
        className="min-h-screen bg-gray-900 text-gray-100 text-lg"
        >
          <Navbar />
          {children}
        </div>
        </GlobalState>
      </body>
    </html>
  );
}
