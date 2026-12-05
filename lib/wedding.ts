// All invitation details live here. Edit this file to update the site.

export type Venue = {
  label: string;
  name: string;
  address: string;
  gps?: string;
  time?: string;
  mapsUrl: string;
};

export type ScheduleItem = { time: string; title: string };
export type Verse = { text: string; source: string };

export const wedding = {
  groom: "Festus",
  groomFullName: "Festus Obiri Ofori Adu",
  bride: "Abena",
  brideFullName: "Abena Okyerebea Asare",

  // Saturday, 6 February 2027 (Ghana time, UTC+0).
  // TODO: set the real start time, e.g. "2027-02-06T10:00:00+00:00".
  date: "2027-02-06T00:00:00+00:00",
  // Shown next to the date in the hero. Leave empty until the time is confirmed.
  timeLabel: "",

  venues: [
    {
      label: "Ceremony & Reception",
      name: "Abiriw",
      address: "Abiriw, Ghana",
      gps: "XWM8+2Q",
      mapsUrl: "https://maps.app.goo.gl/o2o5JUwXtEMSMVLT7",
    },
  ] as Venue[],

  // TODO: add programme items, e.g. { time: "10:00 AM", title: "Ceremony" }.
  // The section (and its quick link) stays hidden while this is empty.
  schedule: [] as ScheduleItem[],

  verses: {
    hero: {
      text: "Two are better than one, because they have a good return for their labour.",
      source: "Ecclesiastes 4:9",
    },
    middle: {
      text: "Love is patient, love is kind. It always protects, always trusts, always hopes, always perseveres.",
      source: "1 Corinthians 13:4, 7",
    },
  } as { hero?: Verse; middle?: Verse },

  rsvpNumbers: ["0249424303", "0532547321", "0256541023"],
  rsvpDeadline: "",
  giftsNote: "Your presence is the greatest gift.",
};

const digits = (phone: string) => phone.replace(/\D/g, "");

export const telHref = (phone: string) => `tel:${digits(phone)}`;

/** "0249424303" -> "024 942 4303" */
export const formatPhone = (phone: string) =>
  digits(phone).replace(/^(\d{3})(\d{3})(\d{4})$/, "$1 $2 $3");
