
import React, { useState } from 'react';
import BookingFlow from './components/BookingFlow';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => setIsAdmin(false)}
            >
              <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white mr-3 shadow-lg shadow-teal-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold text-slate-800 tracking-tight">ZenFlow</span>
                <span className="hidden sm:inline text-xs block text-teal-600 font-bold uppercase tracking-widest leading-none">Massage Clinic</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsAdmin(!isAdmin)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${isAdmin ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {isAdmin ? 'Exit Admin' : 'Admin Login'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {!isAdmin ? (
          <div className="space-y-12">
            <header className="text-center max-w-2xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
                Rejuvenate Your <span className="text-teal-600">Body & Mind</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8">
                Experience world-class therapeutic massage treatments. Book your session in seconds.
              </p>
            </header>
            
            <BookingFlow />

            <section className="grid sm:grid-cols-3 gap-8 pt-20">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Instant Confirmation</h3>
                <p className="text-sm text-slate-500">Get a WhatsApp confirmation immediately after booking.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Expert Therapists</h3>
                <p className="text-sm text-slate-500">Choose from our team of highly trained massage specialists.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <h3 className="font-bold text-slate-800 mb-2">Safe & Private</h3>
                <p className="text-sm text-slate-500">Your personal data is encrypted and handled with extreme care.</p>
              </div>
            </section>
          </div>
        ) : (
          <AdminPanel />
        )}
      </main>

      {/* Mobile Footer CTA */}
      {!isAdmin && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 sm:hidden z-50">
           <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold shadow-lg"
           >
             Book Your Session
           </button>
        </div>
      )}
    </div>
  );
};

export default App;
