import { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import axios from 'axios';

const ERP_MODULES = {
  school: [
    { id: 1, _id: 'school-1', name: 'Student Management', price: 999, category: 'school' },
    { id: 2, _id: 'school-2', name: 'Attendance Management', price: 799, category: 'school' },
    { id: 3, _id: 'school-3', name: 'Examination & Results', price: 1099, category: 'school' },
    { id: 4, _id: 'school-4', name: 'Fee Management', price: 899, category: 'school' },
    { id: 5, _id: 'school-5', name: 'Parent Communication', price: 699, category: 'school' },
    { id: 6, _id: 'school-6', name: 'Notice & Announcements', price: 599, category: 'school' },
    { id: 7, _id: 'school-7', name: 'Complaint Management', price: 749, category: 'school' },
    { id: 8, _id: 'school-8', name: 'Transport Management', price: 1199, category: 'school' },
    { id: 9, _id: 'school-9', name: 'Performance Analytics', price: 1299, category: 'school' },
  ],
  coaching: [
    { id: 7,  _id: 'coaching-1',  name: 'Student Management', price: 999,  category: 'coaching' },
    { id: 8,  _id: 'coaching-2',  name: 'Faculty Management',  price: 899,  category: 'coaching' },
    { id: 9,  _id: 'coaching-3',  name: 'Courses & Batches',   price: 1099, category: 'coaching' },
    { id: 10, _id: 'coaching-4',  name: 'Fee Management',      price: 899,  category: 'coaching' },
    { id: 11, _id: 'coaching-5',  name: 'Fee Reports',         price: 699,  category: 'coaching' },
    { id: 12, _id: 'coaching-6',  name: 'Student Reports',     price: 799,  category: 'coaching' },
    { id: 13, _id: 'coaching-7',  name: 'Tests',               price: 999,  category: 'coaching' },
    { id: 14, _id: 'coaching-8',  name: 'Results',             price: 849,  category: 'coaching' },
    { id: 15, _id: 'coaching-9',  name: 'Study Materials',     price: 749,  category: 'coaching' },
    { id: 16, _id: 'coaching-10', name: 'Notifications',       price: 599,  category: 'coaching' },
  ],
};

function sanitizePrice(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export default function CustomizeERP() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const queryType = searchParams.get('type');
  const initialType = location.state?.type || queryType || 'school';
  const normalizedInitialType = initialType === 'coaching' ? 'coaching' : 'school';
  const [selectedType, setSelectedType] = useState(normalizedInitialType);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDropActive, setIsDropActive] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    const currentType = location.state?.type || queryType;
    if (currentType === 'school' || currentType === 'coaching') {
      setSelectedType(currentType);
    }
  }, [location.state, queryType]);

  const modulesToShow = useMemo(() => {
    if (queryType === 'school') return ERP_MODULES.school;
    if (queryType === 'coaching') return ERP_MODULES.coaching;
    const seen = new Set();
    return [...ERP_MODULES.school, ...ERP_MODULES.coaching].filter((m) => {
      if (seen.has(m.name)) return false;
      seen.add(m.name);
      return true;
    });
  }, [queryType]);

  const addToCart = (service) => {
    const serviceKey = service._id || service.id;
    const item = {
      ...service,
      price: sanitizePrice(service?.price),
      cartId: `${serviceKey || 'bundle'}-${Date.now()}-${Math.random()}`,
    };
    setCart((prev) => {
      const alreadyExists = prev.items.some((existingItem) => existingItem.name === item.name);
      if (alreadyExists) return prev;
      const updatedItems = [...prev.items, item];
      const updatedTotal = updatedItems.reduce((sum, i) => sum + sanitizePrice(i.price), 0);
      return {
        items: updatedItems,
        total: updatedTotal,
      };
    });
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => {
      const updatedItems = prev.items.filter((item) => item.cartId !== cartId);
      const updatedTotal = updatedItems.reduce((sum, i) => sum + sanitizePrice(i.price), 0);
      return {
        items: updatedItems,
        total: updatedTotal,
      };
    });
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  const selectFullERP = (type) => {
    setSelectedType(type);
    const sourceModules = ERP_MODULES[type];
    const items = sourceModules.map((service, index) => ({
      ...service,
      price: sanitizePrice(service?.price),
      cartId: `${service._id || service.id || type}-${Date.now()}-${index}`,
    }));
    const total = items.reduce((sum, item) => sum + sanitizePrice(item.price), 0);
    setCart({ items, total });
  };

  const handleDragStart = (event, serviceId) => {
    event.dataTransfer.setData('serviceId', String(serviceId));
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const serviceId = event.dataTransfer.getData('serviceId');
    const service = modulesToShow.find((s) => String(s._id || s.id) === String(serviceId));
    if (service) addToCart(service);
    setIsDropActive(false);
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }

      if (cart.items.length === 0) return;

      const payload = {
        items: cart.items.map((item) => ({
          name: item.name,
          price: sanitizePrice(item.price),
        })),
        total: sanitizePrice(cart.total),
      };

      const { data } = await axios.post(
        `${apiBase}/requests`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setStatusMessage(data?.message || 'Your request has been received');
      setIsSubmitted(true);
    } catch (error) {
      if (error?.response?.status === 401) {
        window.location.href = '/login';
        return;
      }
      setStatusMessage(error?.response?.data?.message || 'Failed to submit request');
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Customize Your ERP</h1>
          <p className="mt-3 text-slate-600">Build your perfect ERP package by selecting the services you need.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Available Services</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {modulesToShow.map((service, index) => {
                const isSelected = cart.items.some((item) => item.name === service.name);
                return (
                  <div
                    key={service._id || service.id || index}
                    draggable
                    onDragStart={(e) => handleDragStart(e, service._id || service.id)}
                    className={`p-5 rounded-2xl shadow-md hover:scale-105 transition-all duration-200 cursor-grab active:cursor-grabbing border-2 ${
                      isSelected
                        ? 'bg-indigo-50 border-indigo-400 ring-1 ring-indigo-300'
                        : 'bg-white border-transparent'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className={`text-base font-semibold pr-3 ${isSelected ? 'text-indigo-700' : 'text-slate-900'}`}>
                        {service.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => addToCart(service)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-indigo-100 text-indigo-600'
                            : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                        }`}
                        aria-label={`Add ${service.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <p className={`mt-3 text-sm font-semibold ${isSelected ? 'text-indigo-600' : 'text-slate-700'}`}>
                      {`INR ${service.price}`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <aside
            onDragOver={(e) => {
              e.preventDefault();
              setIsDropActive(true);
            }}
            onDragLeave={() => setIsDropActive(false)}
            onDrop={handleDrop}
            className={`bg-white p-6 rounded-2xl shadow-lg sticky top-20 border transition-colors ${
              isDropActive ? 'border-indigo-300 bg-indigo-50/50' : 'border-slate-100'
            }`}
          >
            <h2 className="text-xl font-bold text-slate-900">Your ERP Plan</h2>

            {isSubmitted && (
              <div className="mt-3 rounded-xl bg-indigo-50 border border-indigo-100 p-3 text-sm text-indigo-700">
                {statusMessage || 'Your request has been received'}
              </div>
            )}

            <div className="mt-5 space-y-3 max-h-[320px] overflow-auto pr-1">
              {cart.items.length === 0 && (
                <div className="text-sm text-slate-500 rounded-xl border border-dashed border-slate-200 p-4 text-center">
                  Add services with + or drag them here.
                </div>
              )}

              {cart.items.map((item) => (
                <div key={item.cartId} className="rounded-xl border border-slate-100 p-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{`INR ${item.price}`}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.cartId)}
                    className="w-7 h-7 rounded-md bg-red-50 text-red-500 hover:bg-red-100 transition-colors flex items-center justify-center"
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
                <span className="text-2xl font-black text-slate-900">{`INR ${cart.total}`}</span>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="w-full mt-3 bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors"
              >
                Clear Cart
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-xl font-medium shadow-md hover:scale-105 transition-transform"
              >
                Request Custom ERP
              </button>

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {(selectedType === 'school' || (!location.state?.type && !queryType)) && (
                  <button
                    type="button"
                    onClick={() => selectFullERP('school')}
                    className="w-full bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors"
                  >
                    Get Full School ERP
                  </button>
                )}
                {(selectedType === 'coaching' || (!location.state?.type && !queryType)) && (
                  <button
                    type="button"
                    onClick={() => selectFullERP('coaching')}
                    className="w-full bg-white border border-slate-200 text-slate-700 py-2.5 rounded-xl font-medium hover:bg-slate-50 transition-colors"
                  >
                    Get Full Coaching ERP
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
