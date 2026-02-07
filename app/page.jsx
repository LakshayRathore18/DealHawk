import Image from "next/image" // Import Next.js optimized Image component
import {Zap, Shield, Bell} from "lucide-react"
import AddProductForm from "@/components/AddProductForm";

export default function Home() {

  const user = null;

  const products = [];

  const FEATURES = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Deal Drop extracts prices in seconds, handling JavaScript and dynamic content",
    },
    {
      icon: Shield,
      title: "Always Reliable",
      description:
        "Works across all major e-commerce sites with built-in anti-bot protection",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Get notified instantly when prices drop below your target",
    },
  ];

  return (
    // Main container with full screen height and gradient background
    <main className="min-h-screen bg-linear-to-br from-orange-50 via-white to-orange-50">
      
      {/* Sticky header with blur and border */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        
        {/* Centered content with padding and flex layout */}
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          
          {/* Logo container */}
          <div className="flex items-center gap-3">
            
            {/* Logo image */}
            <Image
              src="/DealHawk-logo.png"   // Path to logo image
              alt="DealHawk Logo"        // Accessibility text
              width={600}                // Original image width
              height={300}               // Original image height
              className="h-11 w-auto scale-125" // Zoomed using scale
            />

          </div>
        </div>
      </header>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-6 py-2 rounded-full text-sm font-medium mb-6">
            Made with ❤️ by Lakshay Rathore
          </div>

          <h2 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Never Miss a Price Drop
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Track prices from any e-commerce site. Get instant alerts when
            prices drop. Save money effortlessly.
          </p>

          {/* Add Product Form */}
          <AddProductForm user={user} />

          {/* Features */}
          {products.length === 0 && (
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
              {FEATURES.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-white p-6 rounded-xl border border-gray-200"
                >
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                    <Icon className="w-6 h-6 text-orange-500" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-600">{description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

    </main>
  )
}
