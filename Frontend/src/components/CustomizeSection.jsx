import { useEffect, useMemo, useState } from 'react';
import { Plus, X } from 'lucide-react';

const services = [
  { id: 1, name: 'Student Management', price: 999 },
  { id: 2, name: 'Attendance System', price: 799 },
  { id: 3, name: 'Fee Management', price: 899 },
  { id: 4, name: 'Exam & Results', price: 1099 },
  { id: 5, name: 'Batch Management', price: 899 },
  { id: 6, name: 'Test Series', price: 999 },
  { id: 7, name: 'Assignment Module', price: 699 },
  { id: 8, name: 'Performance Analytics', price: 1199 },
];

export default function CustomizeSection() {
  const [cart, setCart] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(86400);

  useEffect(() => {
    if (!isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price, 0), [cart]);

  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const addToCart = (item) => setCart((prev) => [...prev, { ...item, cartId: `${item.id}-${Date.now()}-${Math.random()}` }]);
  const removeFromCart = (cartId) => setCart((prev) => prev.filter((i) => i.cartId !== cartId));

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  return (
    <section id="customize" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black text-slate-900">Customize ERP</h2>
          <p className="mt-2 text-slate-600">Build your plan by selecting modules. Cart and delivery timer work instantly.</p>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Services</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {services.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-md hover:scale-105 transition-transform">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold text-slate-900">{item.name}</p>
                      <p className="mt-2 text-sm font-semibold text-slate-700">{`₹${item.price}`}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors flex items-center justify-center"
                      aria-label={`Add ${item.name}`}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="bg-white p-6 rounded-xl shadow-lg sticky top-20">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Your ERP Plan</h3>
              <span className="text-xs font-medium text-slate-500">{cart.length} items</span>
            </div>
            {isSubmitted && (
              <p className="mt-2 text-sm font-semibold text-indigo-700">{`Delivery in: ${formatTime(timeLeft)}`}</p>
            )}
            {isSubmitted && (
              <div className="mt-3 rounded-xl bg-indigo-50 border border-indigo-100 p-3 text-sm text-indigo-700">
                Your request has been received
              </div>
            )}

            <div className="mt-5 space-y-3 max-h-[320px] overflow-auto pr-1">
              {cart.length === 0 && (
                <div className="text-sm text-slate-500 rounded-xl border border-dashed border-slate-200 p-4 text-center">
                  Add services to build your plan.
                </div>
              )}

              {cart.map((item) => (
                <div key={item.cartId} className="rounded-xl border border-slate-100 p-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">{`₹${item.price}`}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.cartId)}
                    className="w-7 h-7 rounded-md bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors flex items-center justify-center"
                    aria-label={`Remove ${item.name}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Total</span>
                <span className="text-2xl font-black text-slate-900">{`₹${total}`}</span>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-xl font-medium shadow-md hover:shadow-lg hover:scale-105 transition-transform"
              >
                Request Custom ERP
              </button>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => alert('Our team will contact you')}
                  className="w-full bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors"
                >
                  Get Full School ERP
                </button>
                <button
                  type="button"
                  onClick={() => alert('Our team will contact you')}
                  className="w-full bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors"
                >
                  Get Full Coaching ERP
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

