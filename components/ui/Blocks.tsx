import { RichText } from "./RichText";
import { Faq } from "./Faq";

export type Block =
  | { t: "h2" | "h3" | "h4" | "p" | "quote"; x: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "faq"; q: string; a: string }
  | { t: "table"; rows: string[][] };

/** Rendrer artikkelinnhold hentet fra garnesdata.no som strukturerte blokker. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  const out: React.ReactNode[] = [];
  let faqs: { q: string; a: string }[] = [];
  const flush = (key: string) => {
    if (faqs.length) {
      out.push(<Faq key={key} items={faqs} compact />);
      faqs = [];
    }
  };
  blocks.forEach((b, i) => {
    if (b.t === "faq") {
      faqs.push({ q: b.q, a: b.a });
      return;
    }
    flush(`faq-${i}`);
    switch (b.t) {
      case "h2":
        out.push(<h2 key={i}><RichText text={b.x.replace(/\*\*/g, "")} /></h2>);
        break;
      case "h3":
        out.push(<h3 key={i}><RichText text={b.x.replace(/\*\*/g, "")} /></h3>);
        break;
      case "h4":
        out.push(<h4 key={i}><RichText text={b.x.replace(/\*\*/g, "")} /></h4>);
        break;
      case "p":
        out.push(<p key={i}><RichText text={b.x} /></p>);
        break;
      case "quote":
        out.push(<blockquote key={i}><RichText text={b.x} /></blockquote>);
        break;
      case "ul":
        out.push(<ul key={i}>{b.items.map((it, j) => <li key={j}><RichText text={it} /></li>)}</ul>);
        break;
      case "ol":
        out.push(<ol key={i}>{b.items.map((it, j) => <li key={j}><RichText text={it} /></li>)}</ol>);
        break;
      case "table":
        out.push(
          <div key={i} className="overflow-x-auto">
            <table>
              <tbody>
                {b.rows.map((r, j) => (
                  <tr key={j}>{r.map((c, k) => (j === 0 ? <th key={k}>{c}</th> : <td key={k}>{c}</td>))}</tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        break;
    }
  });
  flush("faq-end");
  return <div className="prose-gd">{out}</div>;
}
