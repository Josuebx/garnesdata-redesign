import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Kube } from "@/components/kube/Kube";
import { getMenu } from "@/content/menu";

export const metadata = { title: "Siden finnes ikke" };

export default function NotFound() {
  const menu = getMenu();
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Cell tilt={false} as="section" className="p-8 sm:p-12 lg:col-span-8" aria-label="Siden finnes ikke">
          <p className="font-display text-[6rem] leading-none font-semibold text-brand sm:text-[8rem]">404</p>
          <BlurHeading text="Denne siden finnes ikke – men vi hjelper deg videre." as="h1" className="mt-4 max-w-[18ch] text-[2.2rem] leading-[1.05] sm:text-[3rem]" />
          <p className="mt-4 max-w-[50ch] text-ink-soft">Kanskje lenken er gammel, eller siden har flyttet. Prøv en av snarveiene, eller ta kontakt.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" size="lg">Til forsiden</Button>
            <Button href="/it-support" variant="outline" size="lg">Trenger du support?</Button>
          </div>
        </Cell>
        <Cell className="p-7 lg:col-span-4">
          <p className="text-sm font-semibold text-ink-mute">Populære sider</p>
          <ul className="mt-4 grid gap-2">
            {menu.map((c) => (
              <li key={c.key}>
                <Link href={c.href} className="group/kube flex items-center gap-3 rounded-2xl bg-canvas p-2 pr-4 font-medium">
                  <Kube name={c.icon} color={c.color} size="sm" />
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </Cell>
      </div>
    </div>
  );
}
