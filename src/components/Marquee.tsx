import { MARQUEE_ITEMS } from "../data/site";
import { ToothIcon } from "./icons";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-base font-extrabold uppercase tracking-[0.14em] text-white sm:text-lg">
            {item}
          </span>
          <ToothIcon className="h-5 w-5 shrink-0 text-sky-soft" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee relative overflow-hidden bg-gradient-to-r from-primary-dark via-primary to-primary-vivid py-5"
      aria-label="Saúde bucal, clareamento dental, ortodontia, implantes, estética do sorriso e prevenção"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
