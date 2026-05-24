// src/components/invite/photo-gallery-section.tsx
import SlideReveal from "../animations/SlideReveal";

type Photo = {
  id: string;
  url: string;
  caption?: string | null;
};

interface Props {
  participantName: string;
  photos: Photo[];
}
async function downloadPhoto(url: string, filename: string) {
  try {
    const response = await fetch(url);

    const blob = await response.blob();

    const blobUrl = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = blobUrl;
    a.download = filename;

    document.body.appendChild(a);

    a.click();

    a.remove();

    window.URL.revokeObjectURL(blobUrl);
  } catch (e) {
    console.error(e);
  }
}
export function PhotoGallerySection({ participantName, photos }: Props) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <SlideReveal direction="down" distance={40} duration={1.2} delay={0.1}>
        <div className="mb-12 text-center ">
          <p className="mb-3 text-xs font-bold tracking-[0.4em] uppercase text-[#C89B3C]">
            Souvenirs de l'événement
          </p>
          <h2 className="font-serif italic text-4xl text-[#1F4D3A]">Vos photos</h2>
          <p className="mt-3 text-sm text-[#5B3A29]/60">
            {participantName}, retrouvez ici les images publiées par l'organisateur.
          </p>
        </div>
      </SlideReveal>

      {photos.length === 0 ? (
        <div className="rounded-3xl border border-[#1F4D3A]/10 bg-white p-8 text-center shadow-sm">
          <p className="font-serif italic text-xl text-[#1F4D3A]">
            Les photos seront ajoutées après l'événement.
          </p>
          <p className="mt-2 text-sm text-[#5B3A29]/60">
            Cette page se mettra à jour dès que l'organisateur publiera les images.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 mx-auto">
          {photos.map((photo, index) => (
            <SlideReveal
              key={photo.id}
              direction="down"
              distance={24}
              duration={1}
              delay={0.03 * index}
            >
              <button
                type="button"
                onClick={() => downloadPhoto(photo.url, `photo-${photo.id}.jpg`)}
                className="group mx-auto block w-full overflow-hidden rounded-xl border border-[#1F4D3A]/10 bg-white shadow-sm text-left cursor-pointer"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={photo.url}
                    alt={photo.caption ?? "Photo de l'événement"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium text-[#1F4D3A]">Télécharger</p>
                  {photo.caption ? (
                    <p className="mt-1 text-xs text-[#5B3A29]/60">{photo.caption}</p>
                  ) : null}
                </div>
              </button>
            </SlideReveal>
          ))}
        </div>
      )}
    </section>
  );
}
