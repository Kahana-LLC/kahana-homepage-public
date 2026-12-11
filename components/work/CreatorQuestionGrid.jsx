import KahanaIcon from '../KahanaIcon';
import useReveal from './useReveal';

export default function CreatorQuestionGrid({
  questions = [],
  title = 'The unanswered questions that hold a creator at zero',
}) {
  const [ref, shown] = useReveal(0.2);
  if (!questions.length) return null;

  return (
    <div ref={ref} className="mt-8">
      <h3 className="font-bricolage text-2xl font-semibold tracking-tight text-[#1A1814] sm:text-3xl">
        {title}
      </h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {questions.map((item, index) => (
          <div
            key={item.question}
            className="work-rise flex items-start gap-3 rounded-2xl border border-[#E8DFC6] bg-white px-4 py-4"
            style={{ animationDelay: shown ? `${index * 90}ms` : undefined }}
            data-shown={shown ? 'true' : 'false'}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8D8] text-[#1A1814]">
              {item.icon === 'dollar' ? (
                <span className="font-bricolage text-lg font-semibold leading-none" aria-hidden="true">$</span>
              ) : (
                <KahanaIcon name={item.icon} className="h-5 w-5" />
              )}
            </span>
            <div>
              <p className="font-semibold text-[#1A1814]">{item.question}</p>
              <p className="mt-1 text-sm leading-snug text-[#6B5C45]">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
