import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import AuthLayout from '../components/layout/AuthLayout.jsx';
import RegistrationCard from '../components/registration/RegistrationCard.jsx';
import Accordion from '../components/ui/Accordion.jsx';
import Button from '../components/ui/Button.jsx';
import { getWellnessInterests } from '../api/endpoints.js';
import { toastApiError } from '../api/axiosInstance.js';
import { setInterests } from '../features/registration/registrationSlice.js';
import { ROUTES, CLOUDFRONT_URL } from '../utils/constants.js';

export default function Step5Interests() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const stored = useSelector((s) => s.registration.interests);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(new Set(stored || []));

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await getWellnessInterests();
        // API returns either data: [...items] or data: [[...items]]
        let list = [];
        if (Array.isArray(res?.data)) {
          list = Array.isArray(res.data[0]) ? res.data[0] : res.data;
        }
        if (!cancelled) setItems(list);
      } catch (e) {
        toastApiError(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const grouped = useMemo(() => {
    const groups = {};
    items.forEach((it) => {
      const key = it.interest_type || 'Other';
      if (!groups[key]) groups[key] = [];
      groups[key].push(it);
    });
    return groups;
  }, [items]);

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const onNext = () => {
    dispatch(setInterests(Array.from(selected)));
    navigate(ROUTES.PILLARS);
  };

  const countByGroup = (rows) => rows.filter((r) => selected.has(r.id)).length;

  return (
    <AuthLayout>
      <RegistrationCard
        maxWidth="max-w-3xl"
        title="Select all wellness interests that apply — at least one is required."
      >
        {loading ? (
          <p className="py-10 text-center text-sm text-gray-500">Loading interests...</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {Object.entries(grouped).map(([groupName, rows]) => (
              <Accordion
                key={groupName}
                title={groupName}
                badge={countByGroup(rows) || null}
              >
                <div className="flex flex-wrap gap-2">
                  {rows.map((it) => {
                    const isSel = selected.has(it.id);
                    return (
                      <button
                        key={it.id}
                        type="button"
                        onClick={() => toggle(it.id)}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                          isSel
                            ? 'border-brand-coral bg-brand-coral text-white'
                            : 'border-brand-input-border bg-white text-brand-navy hover:border-brand-coral'
                        }`}
                      >
                        {it.interest_icon && (
                          <img
                            src={`${CLOUDFRONT_URL}/${isSel && it.interest_white_icon ? it.interest_white_icon : it.interest_icon}`}
                            alt=""
                            className="h-4 w-4 object-contain"
                            style={{
                              filter: isSel 
                                ? 'brightness(0) invert(1)' 
                                : 'invert(55%) sepia(34%) saturate(735%) hue-rotate(307deg) brightness(91%) contrast(91%)'
                            }}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        )}
                        <span>{it.name}</span>
                      </button>
                    );
                  })}
                </div>
              </Accordion>
            ))}
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            className="min-w-32"
            onClick={() => navigate(ROUTES.CREDENTIALS)}
          >
            &lt; Back
          </Button>
          <Button
            type="button"
            className="min-w-32"
            disabled={selected.size < 1}
            onClick={onNext}
          >
            Next
          </Button>
        </div>
      </RegistrationCard>
    </AuthLayout>
  );
}
