import { useRef, useState } from "react";
import { ImagePlus, Trash2, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { useEventPhotos } from "./hooks";
import type { EventPhoto } from "./types";

export function EventPhotosTab() {
  const { event, photos, loading, reload } = useEventPhotos();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function upload(files: FileList | null) {
    if (!files || !event) return;

    try {
      setUploading(true);

      for (const file of Array.from(files)) {
        const extension = file.name.split(".").pop()?.toLowerCase() || "png";

        const safeName = crypto.randomUUID();

        const path = `photos/${event.id}/${safeName}.${extension}`;

        const { error: uploadError } = await supabase.storage.from("events").upload(path, file, {
          cacheControl: "3600",
          upsert: false,
          contentType: file.type,
        });

        if (uploadError) {
          console.error(uploadError);
          throw new Error(uploadError.message);
        }

        const { data } = supabase.storage.from("events").getPublicUrl(path);

        const { error: insertError } = await supabase.from("event_photos").insert({
          event_id: event.id,
          image_url: data.publicUrl,
          caption: null,
          uploaded_by: null,
          is_visible: true,
        });

        if (insertError) {
          console.error(insertError);
          throw new Error(insertError.message);
        }
      }

      toast.success("Photos uploadées");

      await reload();
    } catch (e) {
      console.error(e);

      toast.error(e instanceof Error ? e.message : "Erreur upload");
    } finally {
      setUploading(false);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  async function remove(id: string) {
    const { error } = await supabase.from("event_photos").delete().eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Photo supprimée");
    await reload();
  }

  async function toggle(photo: EventPhoto) {
    const { error } = await supabase
      .from("event_photos")
      .update({ is_visible: !photo.is_visible })
      .eq("id", photo.id);

    if (error) {
      toast.error(error.message);
      return;
    }

    await reload();
  }

  if (!event) {
    return <p className="text-muted-foreground">Chargement de l'événement...</p>;
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-2 rounded-full bg-[#0B3FCB] px-5 py-3 text-sm font-medium text-white hover:opacity-95"
      >
        <ImagePlus className="h-4 w-4" />
        Ajouter des photos
      </button>

      <input
        ref={inputRef}
        type="file"
        hidden
        multiple
        accept="image/*"
        onChange={(e) => upload(e.target.files)}
      />

      {uploading && <p className="text-sm text-muted-foreground">Upload en cours...</p>}
      {loading && <p className="text-sm text-muted-foreground">Chargement...</p>}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {photos.map((photo) => (
          <div key={photo.id} className="relative overflow-hidden rounded-2xl bg-white shadow-card">
            <img src={photo.image_url} alt="" className="aspect-square w-full object-cover" />

            <div className="absolute right-2 top-2 flex gap-2">
              <button
                onClick={() => toggle(photo)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white"
              >
                {photo.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>

              <button
                onClick={() => remove(photo.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3">
              <p className="text-xs font-medium text-muted-foreground">
                {photo.is_visible ? "Visible" : "Masquée"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
