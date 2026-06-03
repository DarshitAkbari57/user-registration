import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegistrationCard from '../components/registration/RegistrationCard.jsx';
import Button from '../components/ui/Button.jsx';
import { getWellbeingPillars } from '../api/endpoints.js';
import { setPillars } from '../features/registration/registrationSlice.js';
import { ROUTES, PILLARS_FALLBACK } from '../utils/constants.js';

export default function Step6Pillars() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const stored = useSelector((s) => s.registration.pillars);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(stored || []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await getWellbeingPillars(1);
        const list = Array.isArray(res?.data) ? res.data : null;
        if (!cancelled) setItems(list && list.length ? list : PILLARS_FALLBACK);
      } catch {
        if (!cancelled) setItems(PILLARS_FALLBACK);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const toggle = (id) => {
    setSelected((prev) => {
      const idx = prev.indexOf(id);
      if (idx >= 0) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const onDone = () => {
    if (selected.length !== 3) return;
    dispatch(setPillars(selected));
    navigate(ROUTES.PROCESSING);
  };

  return (
    <AuthLayout>
      <RegistrationCard
        maxWidth="max-w-4xl"
        title="Select any 3 well-being pillars goal you want to achieve"
      >
        {loading ? (
          <p className="py-10 text-center text-sm text-gray-500">Loading pillars...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((p) => {
              const order = selected.indexOf(p.id);
              const isSel = order >= 0;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggle(p.id)}
                  className={`relative rounded-md border p-3 text-left transition ${
                    isSel
                      ? 'border-brand-coral bg-brand-coral/5'
                      : 'border-brand-input-border bg-white hover:border-brand-coral'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                        isSel ? 'border-brand-coral bg-brand-coral text-white' : 'border-gray-300'
                      }`}
                    >
                      {isSel && (
                        <span className="text-[10px] font-bold leading-none">{order + 1}</span>
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-brand-navy">{p.pillar_title}</p>
                      <p className="mt-0.5 text-xs text-gray-500">{p.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            className="min-w-32"
            onClick={() => navigate(ROUTES.INTERESTS)}
          >
            &lt; Back
          </Button>
          <Button
            type="button"
            className="min-w-32"
            disabled={selected.length !== 3}
            onClick={onDone}
          >
            Done
          </Button>
        </div>
      </RegistrationCard>
    </AuthLayout>
  );
}
