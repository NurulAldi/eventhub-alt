import type { Metadata } from "next";
import { Suspense } from "react";
import { getVisibleEventById } from "@/lib/services/event-service";
import EventDetailClient from "./EventDetailClient";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const event = await getVisibleEventById(id);
    if (!event) {
      return {
        title: "Event Tidak Ditemukan",
        description: "Detail event atau informasi kampus tidak ditemukan di EventHub Kampus.",
      };
    }

    const cleanDescription = event.description.replace(/\s+/g, " ").trim();
    const snippet =
      cleanDescription.length > 160
        ? `${cleanDescription.slice(0, 157)}...`
        : cleanDescription;
    const summary = `${event.category} oleh ${event.organizer} • ${event.date} • ${event.location}. ${snippet}`;

    return {
      title: event.title,
      description: summary,
      openGraph: {
        type: "article",
        title: event.title,
        description: summary,
        images: event.image
          ? [
              {
                url: event.image,
                alt: event.title,
              },
            ]
          : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: event.title,
        description: summary,
        images: event.image ? [event.image] : undefined,
      },
    };
  } catch {
    return {
      title: "Detail Event",
      description: "Lihat detail kegiatan, jadwal, dan pendaftaran event di EventHub Kampus.",
    };
  }
}

export default function EventDetailPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <div className="flex-1 flex items-center justify-center py-20 bg-[#F7F4EE] text-sm text-[#6F7580]">
          Memuat detail event...
        </div>
      }
    >
      <EventDetailClient params={params} />
    </Suspense>
  );
}
