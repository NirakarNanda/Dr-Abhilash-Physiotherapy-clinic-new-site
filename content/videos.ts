/**
 * OUR VIDEOS — single source of truth for the "Our Videos" section.
 *
 * The clinic's videos will live somewhere else (YouTube channel, Drive,
 * etc.). When they are ready, drop entries into the VIDEOS array below —
 * no structural changes needed anywhere else:
 *
 *   { id: "intro", title: "Welcome to Bijayalakshmi Physiotherapy Clinic", url: "https://www.youtube.com/watch?v=XXXX" }
 *
 * Supported `url` forms: YouTube watch / share / shorts / embed URLs and
 * bare 11-char video IDs, plus direct .mp4 links. Thumbnails are optional;
 * without one the section renders an elegant numbered placeholder card.
 * While VIDEOS is empty, the section shows an intentional "coming soon"
 * treatment instead of a broken grid.
 */

export interface VideoEntry {
  /** Stable slug, e.g. "clinic-tour". Used for React keys. */
  id: string;
  title: string;
  description?: string;
  /** YouTube URL / bare ID, a direct .mp4 URL, or a Google Maps play URL. */
  url: string;
  /** Optional poster image URL. */
  thumbnail?: string;
  /** Shown as a badge on the card, e.g. "2:30". */
  duration?: string;
}

export const VIDEOS: VideoEntry[] = [
  /* Recovery videos from the clinic's own archive (Healing_Here repo,
     public/assets/acheivements) — resized to 360p for the web (72 MB ->
     ~21 MB total) and copied to /public/videos with clean filenames.
     Each card carries the recovery story: what happened, how many
     sessions/days it took where recorded, and how it was managed.
     Where the archive records no session count, none is claimed. */
  {
    id: "stroke-rehab-1",
    title: "Stroke Rehab — Initial Assessment",
    description:
      "Stroke rehab, part 1. Dr. Abhilash assesses the patient and builds a tailored rehabilitation plan — the foundation of the whole recovery.",
    url: "/videos/stroke-rehab-1.mp4",
    thumbnail: "/videos/posters/stroke-rehab-1.jpg",
    duration: "0:24",
  },
  {
    id: "stroke-rehab-2",
    title: "Stroke Rehab — Mid-Treatment Progress",
    description:
      "Stroke rehab, part 2. Targeted exercises and therapies — the patient walks with a walker as mobility and strength come back.",
    url: "/videos/stroke-rehab-2.mp4",
    thumbnail: "/videos/posters/stroke-rehab-2.jpg",
    duration: "0:38",
  },
  {
    id: "stroke-rehab-3",
    title: "Stroke Rehab — Final Recovery Stage",
    description:
      "Stroke rehab, part 3. Walking with a walker, supported by Dr. Abhilash — restored function after dedicated physiotherapy.",
    url: "/videos/stroke-rehab-3.mp4",
    thumbnail: "/videos/posters/stroke-rehab-3.jpg",
    duration: "0:43",
  },
  {
    id: "pivd",
    title: "Successful Treatment of a PIVD Case",
    description:
      "Prolapsed Intervertebral Disc — a challenging spinal case. The patient walks again with a walker after treatment under Dr. Abhilash's guidance.",
    url: "/videos/pivd.mp4",
    thumbnail: "/videos/posters/pivd.jpg",
    duration: "1:20",
  },
  {
    id: "vertebrae-pivd-2-sessions",
    title: "PIVD — Results After Just 2 Sessions",
    description:
      "Prolapsed Intervertebral Disc treated with specialized physiotherapy — remarkable improvement in only two sessions.",
    url: "/videos/vertebrae.mp4",
    thumbnail: "/videos/posters/vertebrae.jpg",
    duration: "0:24",
  },
  {
    id: "brachial-plexus-20-sessions",
    title: "Brachial Plexus Injury — Progress After 20 Sessions",
    description:
      "Brachial plexus injury. 20 focused, personalized physiotherapy sessions rebuilt strength and mobility in the patient's arm.",
    url: "/videos/brachial-plexus-injury.mp4",
    thumbnail: "/videos/posters/brachial-plexus-injury.jpg",
    duration: "0:24",
  },
  {
    id: "stroke-craniotomy-rehab",
    title: "Stroke Craniotomy Rehabilitation",
    description:
      "The patient came two months after a stroke craniotomy. Specialized physiotherapy improved motor skills, mobility and overall function.",
    url: "/videos/stroke-rehab.mp4",
    thumbnail: "/videos/posters/stroke-rehab.jpg",
    duration: "0:22",
  },
  {
    id: "rotator-cuff-recovery",
    title: "Rotator Cuff Injury — Patient Success Story",
    description:
      "Rotator cuff injury. Specialized physiotherapy restored shoulder mobility and eased pain — the patient raises his arm overhead again.",
    url: "/videos/frozen-shoulder.mp4",
    thumbnail: "/videos/posters/frozen-shoulder.jpg",
    duration: "0:25",
  },
  {
    id: "alcohol-myopathy-rehab",
    title: "Rehabilitation of Alcohol Myopathy",
    description:
      "Alcohol myopathy. A comprehensive physiotherapy approach to muscle weakness — rebuilding strength and everyday function.",
    url: "/videos/alcohol-myopathy.mp4",
    thumbnail: "/videos/posters/alcohol-myopathy.jpg",
    duration: "0:45",
  },
  {
    id: "bells-palsy-exercises",
    title: "Bell's Palsy — Facial Exercises",
    description:
      "Bell's palsy. A young patient practising facial muscle movements as part of recovery. Session count not recorded for this case.",
    url: "/videos/bells-palsy.mp4",
    thumbnail: "/videos/posters/bells-palsy.jpg",
    duration: "0:24",
  },
  {
    id: "total-knee-replacement-standing",
    title: "Total Knee Replacement — Standing Again",
    description:
      "Total knee replacement. An elderly patient standing and bearing weight after surgery. Session count not recorded for this case.",
    url: "/videos/total-knee-replacement.mp4",
    thumbnail: "/videos/posters/total-knee-replacement.jpg",
    duration: "0:07",
  },
  /* Recovery videos from the clinic's Google Maps listing, collected
     2026-12-11 (5 videos, all uploaded by the clinic itself). Maps
     plays these only in its own viewer and gives no direct .mp4, so each
     card shows the Maps thumbnail and opens the video on Google Maps.
     Newest first. When the clinic uploads a new video to Maps, add one
     entry here — same shape, thumbnail + Maps play URL. */
  {
    id: "new-equipment",
    title: "New equipment: Sonomed 7S & HMS Combo Therapy",
    description: "Aug 2026 · Uploaded by the clinic on Google Maps",
    url: "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8419734,83.8992571,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhASPk6odRBrf1_yHcLmtPbp!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9RTpI_tm69c8C9dfessNSFeDQgB2uYaby0TdcJ4sXFWQLERgpWSU_mesYI9HYieLCUXO7_SEIw4sEh76c16Y8Fue8_03_D2CMQ8i2491oip4Q_GVDhk9Pml0AgeAJocAT6Cpsz8_h8wg9tR%3Dw203-h360-k-no!7i720!8i1280!4m19!1m9!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!2sBijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)!8m2!3d20.8418913!4d83.8991438!9m1!1b1!16s%2Fg%2F11rt_sgp1x!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RTpI_tm69c8C9dfessNSFeDQgB2uYaby0TdcJ4sXFWQLERgpWSU_mesYI9HYieLCUXO7_SEIw4sEh76c16Y8Fue8_03_D2CMQ8i2491oip4Q_GVDhk9Pml0AgeAJocAT6Cpsz8_h8wg9tR=w450-h800-k-no",
    duration: "0:23",
  },
  {
    id: "recovered-36-sessions",
    title: "Fully recovered after 36 sessions",
    description: "Jul 2026 · Uploaded by the clinic on Google Maps",
    url: "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8419734,83.8992571,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhCrNxtecH7_LcyLAMi7SvYt!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9RRoNaitYwOrFOWol78LI2fl48Xb_kPxYDXMjabIpCYoe5pZXdHrvA8j8mxUEY9HXO6XQ_2pTbMeAHI7mb97G8nmbXjjU9ujepqecgq9i_SmiQ2CKGYcyoBCb5DKIFNWPUawDTkypExIxw%3Dw203-h270-k-no!7i720!8i960!4m19!1m9!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!2sBijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)!8m2!3d20.8418913!4d83.8991438!9m1!1b1!16s%2Fg%2F11rt_sgp1x!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9RRoNaitYwOrFOWol78LI2fl48Xb_kPxYDXMjabIpCYoe5pZXdHrvA8j8mxUEY9HXO6XQ_2pTbMeAHI7mb97G8nmbXjjU9ujepqecgq9i_SmiQ2CKGYcyoBCb5DKIFNWPUawDTkypExIxw=w600-h800-k-no",
    duration: "2:30",
  },
  {
    id: "knee-replacement",
    title: "Total knee replacement recovery",
    description: "Jul 2026 · Uploaded by the clinic on Google Maps",
    url: "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8419734,83.8992571,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhAL0UePuo5v_lGtPhbq-K4q!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9S6hp9k1H12OuT6NJLWQ4XzZkU4sUKK7p0RvvhbFCAinp4x7J34q_-tsa47bc1ao6lVFYxa1timFQCOHVGsBhkBDJCBU47a2Z80yTCwAE81HXtd1V1dHgKuiQqTNn32L2zQ8yKA9tHQLD2n%3Dw203-h434-k-no!7i598!8i1280!4m19!1m9!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!2sBijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)!8m2!3d20.8418913!4d83.8991438!9m1!1b1!16s%2Fg%2F11rt_sgp1x!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S6hp9k1H12OuT6NJLWQ4XzZkU4sUKK7p0RvvhbFCAinp4x7J34q_-tsa47bc1ao6lVFYxa1timFQCOHVGsBhkBDJCBU47a2Z80yTCwAE81HXtd1V1dHgKuiQqTNn32L2zQ8yKA9tHQLD2n=w360-h768-k-no",
    duration: "1:20",
  },
  {
    id: "recovery-day-8",
    title: "Recovery — Day 8",
    description: "Jan 2026 · Uploaded by the clinic on Google Maps",
    url: "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8419734,83.8992571,3a,75y,90t/data=!3m8!1e5!3m6!1sCIABIhCEL8Ahex5FXNaiCRIwueLk!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9S9FiCkWF5pSNM3mXdUyoTaylcRWcAFKWnovGJTmoGhWnalTr8tfTGjAoUzkt1OutXoX77npeOqbQR02hzCQNJNrvcyvuNidg1AoavrvXnOvnTrnoFuvCLanIdQ1Z31JuGcCTxVsDrVAk3y%3Dw203-h152-k-no!7i640!8i480!4m19!1m9!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!2sBijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)!8m2!3d20.8418913!4d83.8991438!9m1!1b1!16s%2Fg%2F11rt_sgp1x!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9S9FiCkWF5pSNM3mXdUyoTaylcRWcAFKWnovGJTmoGhWnalTr8tfTGjAoUzkt1OutXoX77npeOqbQR02hzCQNJNrvcyvuNidg1AoavrvXnOvnTrnoFuvCLanIdQ1Z31JuGcCTxVsDrVAk3y=w800-h600-k-no",
    duration: "1:19",
  },
  {
    id: "inside-the-clinic",
    title: "Inside the clinic",
    description: "Oct 2022 · Uploaded by the clinic on Google Maps",
    url: "https://www.google.com/maps/place/Bijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)/@20.8419734,83.8992571,3a,75y,90t/data=!3m8!1e5!3m6!1sCIHM0ogKEICAgIC-hMHzjQE!2e10!3e10!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9T8--Nqe8BNcUBokR8GWMF-KsAd6h7AjoIzo9wSpdUXodmuIkb716HUkuUwXShWfp9NxKEanNWAhU2jVN6i1loZmRBCuzFLe9pIdhH4D1RHEBECK0NgHNup6aaguPKJ7w5h-tw-%3Dw203-h114-k-no!7i1920!8i1080!4m19!1m9!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!2sBijayalakshmi+physiotherapy+clinic(Dr+Abhilash+NandaPT)!8m2!3d20.8418913!4d83.8991438!9m1!1b1!16s%2Fg%2F11rt_sgp1x!3m8!1s0x3a23f330557aa273:0x34182999ff11a86f!8m2!3d20.8418913!4d83.8991438!10e5!14m1!1BCgIgAQ!16s%2Fg%2F11rt_sgp1x?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
    thumbnail:
      "https://lh3.googleusercontent.com/gps-cs-s/ANWiy9T8--Nqe8BNcUBokR8GWMF-KsAd6h7AjoIzo9wSpdUXodmuIkb716HUkuUwXShWfp9NxKEanNWAhU2jVN6i1loZmRBCuzFLe9pIdhH4D1RHEBECK0NgHNup6aaguPKJ7w5h-tw-=w800-h450-k-no",
    duration: "0:08",
  },
];

export const VIDEOS_COPY = {
  eyebrow: "Our Videos",
  title: "Watch recovery happen",
  body: "Treatment walkthroughs, exercise guides and patient stories — straight from the clinic floor.",
  comingSoonTitle: "The cameras are warming up",
  comingSoonBody:
    "We are filming treatment walkthroughs, guided exercises and recovery stories. New videos land here as soon as they are ready.",
  notifyLabel: "Get notified at your visit",
} as const;

/** Normalize a YouTube URL / bare ID to an embed URL. Returns null for mp4s. */
export function toYouTubeEmbed(url: string): string | null {
  const m =
    url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/) ||
    (url.match(/^[\w-]{11}$/) ? [url, url] : null);
  if (!m) return null;
  return `https://www.youtube.com/embed/${m[1]}?rel=0`;
}

export function isDirectVideo(url: string): boolean {
  return /\.mp4(\?|$)/i.test(url);
}
