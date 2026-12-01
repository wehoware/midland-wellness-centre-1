// Local fallback services used when the remote services API is unavailable.
import { SERVICES } from "@/constants";
import type { ServiceItem, ServiceDetail } from "@/lib/api";

const toServiceItem = (s: (typeof SERVICES)[number]): ServiceItem =>
  ({
    id: s.id,
    client_id: "local",
    category_id: null,
    title: s.title,
    slug: s.id,
    description: s.description,
    content: null,
    thumbnail: s.image,
    thumbnail_alt: s.title,
    fee: null,
    fee_currency: null,
    fee_label: null,
    service_code: null,
    duration: null,
    tags: null,
    active: true,
    featured: false,
    rating: 0,
    reviews_count: 0,
    views: 0,
    created_at: "2025-01-01T00:00:00Z",
    updated_at: "2025-01-01T00:00:00Z",
    meta_title: `${s.title} in Scarborough | Midland Wellness Centre`,
    meta_description: s.description,
    meta_keywords: null,
    open_graph_title: null,
    open_graph_description: null,
    open_graph_image: null,
    twitter_title: null,
    twitter_description: null,
    twitter_image: null,
    canonical_url: null,
    robots_meta: null,
    schema_type: null,
    seo_score: null,
    target_keywords: null,
    cta_heading: null,
    cta_body: null,
    cta_button_text: null,
    cta_button_url: null,
    allow_social_share: true,
    wehoware_service_categories: null,
  }) as ServiceItem;

export function getLocalServices(): ServiceItem[] {
  return SERVICES.map(toServiceItem);
}

export function getLocalServiceDetail(slug: string): ServiceDetail | null {
  const item = SERVICES.find((s) => s.id === slug);
  if (!item) return null;
  return {
    ...toServiceItem(item),
    related_blogs: [],
    faqs: [],
    faq_schema: null,
    service_schema: null,
    breadcrumb_schema: null,
  } as ServiceDetail;
}
