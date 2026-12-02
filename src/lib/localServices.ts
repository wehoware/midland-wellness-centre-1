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
    faqs: getLocalServiceFaqs(slug),
    faq_schema: null,
    service_schema: null,
    breadcrumb_schema: null,
  } as ServiceDetail;
}

interface Faq {
  id: string;
  question: string;
  answer: string;
  display_order: number;
}

/**
 * Fallback FAQs per service, used when the CMS has none. Content is generic,
 * factual Ontario/physiotherapy guidance — no invented business claims.
 * Keyed by canonical service slug.
 */
const LOCAL_SERVICE_FAQS: Record<string, { question: string; answer: string }[]> = {
  "physiotherapy-in-scarborough": [
    {
      question: "Do I need a doctor's referral for physiotherapy in Ontario?",
      answer: "No. Ontario residents can see a physiotherapist directly without a referral. However, some extended health insurance plans require a physician's referral for reimbursement, so check your plan before your first visit.",
    },
    {
      question: "How many physiotherapy sessions will I need?",
      answer: "It depends on your condition, its severity, and how long you have had it. Many people notice meaningful improvement within 4 to 8 sessions. Your physiotherapist will assess you and recommend a personalised treatment plan with a realistic timeline.",
    },
    {
      question: "Is physiotherapy covered by insurance?",
      answer: "Most extended health benefit plans in Canada include physiotherapy coverage. Coverage amounts vary by plan, so confirm the details with your insurer. We provide detailed receipts you can submit for reimbursement.",
    },
    {
      question: "What should I wear to my first appointment?",
      answer: "Wear comfortable, loose-fitting clothing that allows easy movement and access to the area being treated — for example, shorts for a knee injury or a tank top for a shoulder problem. Bring any relevant medical reports, imaging results, or referral documents.",
    },
  ],
  "massage-therapy-in-scarborough": [
    {
      question: "Is massage therapy covered by insurance in Ontario?",
      answer: "Many extended health benefit plans cover massage therapy performed by a Registered Massage Therapist (RMT). Check your plan for coverage details and whether a doctor's note is required. Receipts are provided for insurance claims.",
    },
    {
      question: "How often should I get massage therapy?",
      answer: "For general wellness and stress relief, once or twice a month is common. For specific issues like chronic muscle tension or injury recovery, your therapist may recommend weekly sessions initially, tapering as you improve.",
    },
    {
      question: "What conditions can massage therapy help with?",
      answer: "Massage therapy commonly helps with muscle tension, back and neck pain, headaches, stress, poor circulation, sports injuries, and postural strain. It works well alongside physiotherapy and chiropractic care.",
    },
    {
      question: "Does massage therapy hurt?",
      answer: "Treatment should not be painful. Deep tissue work can feel intense, but pressure is always adjusted to your comfort level. Communicate openly with your therapist — they will adapt the treatment to what your body needs.",
    },
  ],
  "electrotherapy-in-scarborough": [
    {
      question: "Is electrotherapy safe?",
      answer: "Yes. Electrotherapy is a safe, non-invasive treatment that uses controlled, low-level electrical stimulation. It is not suitable for everyone — people with pacemakers, pregnant individuals (over the abdomen or lower back), and certain other conditions should avoid it. Your therapist screens for contraindications before treatment.",
    },
    {
      question: "Does electrotherapy hurt?",
      answer: "No. Most people feel a mild tingling or gentle pulsing sensation. The intensity is always adjusted to your comfort level and therapeutic need.",
    },
    {
      question: "What conditions does electrotherapy treat?",
      answer: "Electrotherapy is used to reduce pain, decrease inflammation, improve circulation, re-educate weakened muscles, and accelerate tissue healing. It is commonly part of a broader physiotherapy treatment plan rather than a standalone treatment.",
    },
    {
      question: "How long does an electrotherapy session take?",
      answer: "A typical electrotherapy application lasts 15 to 30 minutes and is usually combined with other treatments such as manual therapy or exercise during the same visit.",
    },
  ],
  "kinesio-taping-in-scarborough": [
    {
      question: "How long does kinesio tape stay on?",
      answer: "Kinesio tape typically stays on for 3 to 5 days. It is water-resistant, so you can shower with it. Remove it sooner if you notice skin irritation, itching, or increased pain.",
    },
    {
      question: "Does kinesio tape restrict movement?",
      answer: "No — that is what makes it different from rigid athletic tape. Kinesio tape is elastic and designed to support muscles and joints while allowing your full range of motion.",
    },
    {
      question: "What is kinesio taping used for?",
      answer: "It is used to support injured or overused muscles, reduce swelling and bruising, improve posture awareness, and relieve pain — commonly for sports injuries, back pain, shoulder problems, and knee conditions.",
    },
    {
      question: "Can I apply kinesio tape myself?",
      answer: "Application technique matters — incorrect taping can be ineffective or irritating. Have it applied by a trained therapist first, who can then show you how to reapply simple applications at home if appropriate.",
    },
  ],
  "orthotics-in-scarborough": [
    {
      question: "Are custom orthotics covered by insurance?",
      answer: "Many extended health plans in Canada cover custom orthotics, often requiring a prescription from a physician or chiropodist. Check your plan for coverage amounts and requirements before ordering.",
    },
    {
      question: "How long do custom orthotics last?",
      answer: "With normal use, custom orthotics typically last 1 to 3 years depending on your activity level, weight, and the materials used. They should be reassessed if your symptoms change or return.",
    },
    {
      question: "Do orthotics hurt when you first wear them?",
      answer: "A short adjustment period is normal. Most people adapt within one to two weeks by gradually increasing wear time. Persistent pain is not normal — contact the clinic so the fit can be adjusted.",
    },
    {
      question: "What conditions do custom orthotics help with?",
      answer: "Custom orthotics help with flat feet, high arches, plantar fasciitis, heel pain, bunions, shin splints, and knee, hip, or lower back pain related to poor foot mechanics.",
    },
  ],
  "chiropractic-adjustments-in-scarborough": [
    {
      question: "Are chiropractic adjustments safe?",
      answer: "Yes, when performed by a licensed chiropractor. Your chiropractor assesses your health history and condition first and uses techniques appropriate for you. Serious complications are rare, and mild temporary soreness is the most common side effect.",
    },
    {
      question: "Does the cracking sound mean something is breaking?",
      answer: "No. The popping sound is simply gas being released from the joint fluid — similar to cracking your knuckles. It is not bones grinding or breaking, and an adjustment can be effective even without any sound.",
    },
    {
      question: "How many chiropractic sessions will I need?",
      answer: "It varies with your condition. Acute issues may improve in a few visits, while long-standing problems often need a longer course of care. Your chiropractor will recommend a plan after your initial assessment.",
    },
    {
      question: "Is chiropractic care covered by insurance?",
      answer: "Most extended health benefit plans in Canada include chiropractic coverage. Check your plan for details. Receipts are provided for insurance reimbursement.",
    },
  ],
};

/** Fallback FAQs for a service slug — empty array when none are defined. */
export function getLocalServiceFaqs(slug: string): Faq[] {
  const entries = LOCAL_SERVICE_FAQS[slug] ?? [];
  return entries.map((faq, index) => ({
    id: `local-faq-${slug}-${index}`,
    question: faq.question,
    answer: faq.answer,
    display_order: index + 1,
  }));
}

/** FAQPage JSON-LD for a set of FAQs — used when the CMS doesn't supply one. */
export function buildFaqSchema(faqs: Faq[]): object | null {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
