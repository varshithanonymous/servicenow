"use client";

export default function Page() {
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Servicenow</h1>
          <button className="rounded-xl px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
            Buy now
          </button>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-20 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Welcome</h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">To grocery</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="rounded-xl px-8 py-4 text-lg font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
                Buy now
              </button>
              <button className="rounded-xl border-2 px-8 py-4 text-lg font-semibold hover:opacity-80 transition" style={{borderColor: '#334155'}}>
                View cart
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8">About</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto text-center">ai wish</p>
        </section>

        <section className="py-20 max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105" style={{background: '#1e293b'}}>
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-bold mb-3">va</h3>
            <p className="opacity-70">as</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105" style={{background: '#1e293b'}}>
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-bold mb-3">23</h3>
            <p className="opacity-70">ge</p>
          </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">What People Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
          <div className="rounded-xl p-6 shadow-lg" style={{background: '#1e293b'}}>
            <p className="mb-4 italic">""</p>
            <div className="font-bold">Rajesh K.</div>
            <div className="text-sm opacity-70"></div>
          </div>
          <div className="rounded-xl p-6 shadow-lg" style={{background: '#1e293b'}}>
            <p className="mb-4 italic">""</p>
            <div className="font-bold">Anjali P.</div>
            <div className="text-sm opacity-70"></div>
          </div>
          </div>
        </section>
        
        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Get In Touch</h2>
          <div className="text-center text-xl opacity-90">
            <p>Email: support@servicenowgrocery.com</p><p>Phone: +91-9876543210</p><p>Address: 123 Main Street, Hyderabad, Telangana, India</p>
          </div>
        </section>
        
        <section className="py-20 max-w-4xl mx-auto px-6">
          <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="mb-6 opacity-90">Subscribe to our newsletter for the latest updates</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <input type="email" placeholder="Enter your email" className="rounded-lg px-6 py-3 text-black" />
              <button className="rounded-lg px-8 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-6">
            <div className="flex gap-6 justify-center mb-4">
              
            </div>
          </div>
          <p className="opacity-60 text-center">© 2024 Servicenow • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}