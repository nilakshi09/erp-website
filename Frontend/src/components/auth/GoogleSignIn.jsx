import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { getApiBaseURL } from '../../services/api';
import { getAuthErrorMessage } from '../../services/authError';

const GOOGLE_SCRIPT = 'https://accounts.google.com/gsi/client';
let scriptPromise = null;

function loadGoogle() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = GOOGLE_SCRIPT;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => {
        scriptPromise = null;
        script.remove();
        reject(new Error('Could not load Google sign-in'));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

function GoogleLogo() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/** "or" divider plus Google's own button. Until Google is ready, a plain button explains why. */
export default function GoogleSignIn() {
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const buttonRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Google keeps the first callback it is given, so point it at the latest handler.
  const handlerRef = useRef(null);
  useEffect(() => {
    handlerRef.current = async ({ credential }) => {
      try {
        const user = await loginWithGoogle(credential);
        toast.success(`Welcome, ${user.name}!`);
        navigate(user.role === 'admin' ? '/admin/dashboard' : '/', { replace: true });
      } catch (err) {
        toast.error(getAuthErrorMessage(err, 'Google sign-in failed'));
      }
    };
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await axios.get(`${getApiBaseURL()}/auth/config`);
        if (!data?.googleClientId) return;
        await loadGoogle();
        if (cancelled || !buttonRef.current) return;
        window.google.accounts.id.initialize({
          client_id: data.googleClientId,
          callback: (response) => handlerRef.current(response),
        });
        window.google.accounts.id.renderButton(buttonRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          logo_alignment: 'center',
          width: Math.min(400, buttonRef.current.parentElement.offsetWidth),
        });
        setReady(true);
      } catch (err) {
        console.error('[Google sign-in]', err.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 mb-5 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        or
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <div ref={buttonRef} className="flex justify-center" />
      {!ready && (
        <button
          type="button"
          onClick={() => toast.error('Google sign-in is not available right now')}
          className="w-full py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition flex items-center justify-center gap-2.5"
        >
          <GoogleLogo />
          Continue with Google
        </button>
      )}
    </div>
  );
}
