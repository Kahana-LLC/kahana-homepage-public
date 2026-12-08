export default function SlackThankYou() {
  return (
    <figure className="not-prose my-8 overflow-hidden rounded-xl border border-[#E4D9C4] bg-white text-[#1d1c1d] shadow-sm">
      <figcaption className="sr-only">A Slack thank-you sent after the seats work shipped.</figcaption>
      <div className="border-b border-[#ececec] bg-[#f8f8f8] px-4 py-2 text-center text-xs font-semibold text-[#616061]">
        Thursday, November 19th
      </div>
      <div className="flex gap-3 px-4 py-3">
        <img
          src="/assets/headshots/adam_kershner.jpg"
          alt=""
          className="h-9 w-9 shrink-0 rounded-md object-cover"
        />
        <div className="min-w-0">
          <p className="m-0 text-sm">
            <strong>Adam Kershner</strong>
            <span className="ml-2 text-xs text-[#616061]">9:12 AM</span>
          </p>
          <p className="m-0 mt-1 text-[15px] leading-snug">
            Good morning, Priya! I just wanted to say thank you for your work on the seats and access ui. I implemented some of the updates and pushed to PROD yesterday. Then I created a demo walkthrough video and sent it to Larry. I hope you know that your time and effort translated into tangible product improvements that have the capacity to help authors grow their business.             Let me know if you&apos;d like a link to the demo video I sent to Larry.
          </p>
          <p className="m-0 mt-2 flex items-center gap-2 text-sm text-[#616061]">
            <span className="grid h-5 w-5 place-items-center rounded bg-[#ede6d2] text-xs font-bold text-[#8A6622]">P</span>
            2 replies
          </p>
        </div>
      </div>
    </figure>
  );
}
