export type TicketStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "CHECKED_IN";

export type ShareChannel = "whatsapp" | "email" | "sms" | "copy";

export interface Event {
  id: string;
  created_at: string;
  slug: string;
  title: string;
  organizer_name: string;
  description: string | null;
  category: string | null;
  location_name: string;
  address: string;
  map_url: string | null;
  start_date: string;
  end_date: string | null;
  cover_image: string | null;
  whatsapp_template: string | null;
  sms_template: string | null;
  email_template: string | null;
}

export interface Participant {
  id: string;
  created_at: string;
  event_id: string;
  slug: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  ticket_code: string;
  ticket_type: string | null;
  qr_code: string | null;
  seat_label: string | null;
  checked_in_at: string | null;
  confirmed_at: string | null;
  status: TicketStatus;
  event?: Event | null;
}

export interface EventPhoto {
  id: string;
  created_at: string;
  event_id: string;
  image_url: string;
  caption: string | null;
  uploaded_by: string | null;
  is_visible: boolean;
}

export type AdminTab = "dashboard" | "participants" | "photos" | "settings";
