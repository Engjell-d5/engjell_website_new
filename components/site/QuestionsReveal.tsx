'use client';

import { useEffect, useState } from 'react';
import FounderQuestionsForm from '@/components/FounderQuestionsForm';

/**
 * "Answer the questions" on /building-in-albania: the full founder questions
 * form, collapsed until asked for. Opens by itself when the address ends in
 * #questions (where /founder-questions now redirects).
 */
export default function QuestionsReveal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      if (window.location.hash === '#questions') setOpen(true);
    };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      {!open && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            className="btn btn-forest"
            aria-expanded={open}
            aria-controls="founder-questions-form"
            onClick={() => setOpen(true)}
          >
            Answer the questions
          </button>
          <p className="text-[15px] text-warm-muted">Download your answers, or send them to me.</p>
        </div>
      )}
      <div id="founder-questions-form" hidden={!open}>
        {open && <FounderQuestionsForm locale="en" />}
      </div>
    </div>
  );
}
