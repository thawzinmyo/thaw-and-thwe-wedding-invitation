import { wedding } from "@/wedding";

export function DressCode() {
  return (
    <section id="dress-code" className="flex h-full flex-col items-center overflow-hidden bg-paper px-6 pt-6 text-center">
      <h2 className="font-serif text-5xl">Bride and Groom</h2>
      <img
        src={wedding.photos.dressCode}
        alt="The bride and groom in traditional wedding dress"
        className="dress-sketch invite-float mt-4 h-auto max-h-[min(26rem,52dvh)] w-auto max-w-[min(18rem,88%)] object-contain"
      />
      <p className="mx-auto mt-4 max-w-[17rem] font-serif text-xl leading-snug text-ink/85 italic">
        We will wear traditional wedding dress.
      </p>
    </section>
  );
}

export function GuestDressCode() {
  return (
    <section id="guest-dress-code" className="flex h-full flex-col items-center overflow-hidden bg-paper px-6 pt-5 text-center">
      <h2 className="font-serif text-5xl">Dress Code</h2>
      <p className="mt-1 font-serif text-2xl tracking-[0.04em]">{wedding.dressCode}</p>
      <img
        src={wedding.photos.guestPalette}
        alt="Pastel blush wedding palette for guests"
        className="mt-3 h-auto max-h-[min(28rem,56dvh)] w-auto max-w-[min(16.5rem,78%)] object-contain"
      />
      <p className="mx-auto mt-3 max-w-[17rem] font-serif text-lg leading-snug text-ink/85 italic">
        Wear whatever makes you feel lovely and at ease. There is no need to be formal. Come ready to celebrate
        with us.
      </p>
    </section>
  );
}
