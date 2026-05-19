// src/routes/invite/$slug.tsx

import { createFileRoute } from "@tanstack/react-router";

import { getTicket } from "@/lib/ticket.functions";

import { HeroSection } from "@/components/invite/hero-section";
import { WelcomeSection } from "@/components/invite/welcome-section";
import { EventDetailsSection } from "@/components/invite/event-details-section";
import { TicketSection } from "@/components/invite/ticket-section";
import { ProgramSection } from "@/components/invite/program-section";
import { TimelineSection } from "@/components/invite/timeline-section";
import { VenueSection } from "@/components/invite/venue-section";
import { PhotoGallerySection } from "@/components/invite/photo-gallery-section";
import { FooterSection } from "@/components/invite/footer-section";
import { QrPassSection } from "@/components/invite/qr-pass-section";

export const Route = createFileRoute("/invite/$slug")({
  loader: async ({ params }) => {
    return await getTicket({
      data: {
        slug: params.slug,
      },
    });
  },

  component: InvitePage,
});

function InvitePage() {
  const data = Route.useLoaderData();

  const participant = data.participant;
  const event = participant.event;

  const photos =
    data.photos?.map((photo) => ({
      id: photo.id,
      url: photo.image_url,
      caption: photo.caption,
    })) ?? [];

  const isCancelled = participant.status === "CANCELLED";

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F5F1E8]">
      {/* HERO */}
      <HeroSection
        eventTitle={event.title}
        organizerName={event.organizer_name}
        participantName={participant.full_name}
        isCancelled={isCancelled}
      />

      {/* WELCOME */}
      <WelcomeSection
        eventTitle={event.title}
        organizerName={event.organizer_name}
        participantName={participant.full_name}
        isCancelled={isCancelled}
      />

      {/* EVENT DETAILS */}
      <EventDetailsSection
        date={event.start_date}
        venue={event.location_name}
        address={event.address}
      />

      {/* TICKET */}
      <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl mx-auto">
        {" "}
        <TicketSection
          participantName={participant.full_name}
          eventTitle={event.title}
          ticketCode={participant.ticket_code}
          isCancelled={isCancelled}
        />
        {/* QR PASS */}
        <QrPassSection
          participantName={participant.full_name}
          participantSlug={participant.slug}
          ticketCode={participant.ticket_code}
          qrCode={participant.qr_code}
          isCancelled={isCancelled}
          eventDate={event.start_date}
          eventTitle={event.title}
        />
      </div>
      {/* PROGRAM */}
      <ProgramSection />

      {/* TIMELINE */}
      <TimelineSection />

      {/* VENUE */}
      <VenueSection venue={event.location_name} address={event.address} mapUrl={event.map_url} />

      {/* PHOTOS */}
      <PhotoGallerySection participantName={participant.full_name} photos={photos} />

      {/* FOOTER */}
      <FooterSection eventTitle={event.title} />
    </main>
  );
}
