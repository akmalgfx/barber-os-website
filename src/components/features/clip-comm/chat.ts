// Small helpers for the Clip AI chat demos: append a bubble, show the typing dots, then the reply.
export const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, reduce ? 0 : ms));

export function chatLog(log: HTMLElement) {
  const add = (cls: string, html: string) => {
    const li = document.createElement('li');
    li.className = cls;
    li.innerHTML = html;
    log.append(li);
    log.scrollTo({ top: log.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
    return li;
  };
  /** Typing dots, then the bot's message. Returns null if `alive()` went false meanwhile. */
  const say = async (html: string, alive: () => boolean = () => true, ms = 750) => {
    const d = add('bot typing', '<i></i><i></i><i></i>');
    await wait(ms);
    d.remove();
    return alive() ? add('bot', html) : null;
  };
  const slots = (list: string[], onPick: (s: string, row: HTMLElement) => void) => {
    const row = add('slots', '');
    list.forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = s;
      b.addEventListener('click', () => {
        row.querySelectorAll('button').forEach((x) => ((x as HTMLButtonElement).disabled = true));
        b.classList.add('is-pick');
        onPick(s, row);
      }, { once: true });
      row.append(b);
    });
    return row;
  };
  return { add, say, slots };
}
