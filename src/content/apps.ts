/** Where to find the apps and services the chapters and cards mention. The same for all languages. */
interface App {
  /** By language, with English for the languages not listed. */
  name: { en: string; [locale: string]: string };
  website: string;
  /** No country in the address, so that each reader gets their own store. */
  appStore?: string;
  googlePlay?: string;
}

export const appNames = [
  'whatsapp',
  'gitlab',
  'prozorro',
  'diia',
  'paypal',
  'grammarly',
  'snapchat',
] as const;
export type AppName = (typeof appNames)[number];

export const apps: Record<AppName, App> = {
  whatsapp: {
    name: { en: 'WhatsApp' },
    website: 'https://www.whatsapp.com/',
    appStore: 'https://apps.apple.com/app/id310633997',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.whatsapp',
  },
  gitlab: { name: { en: 'GitLab' }, website: 'https://about.gitlab.com/' },
  prozorro: { name: { en: 'Prozorro' }, website: 'https://prozorro.gov.ua/' },
  diia: {
    name: { en: 'Diia', uk: 'Дія' },
    website: 'https://diia.gov.ua/',
    appStore: 'https://apps.apple.com/app/id1489717872',
    googlePlay: 'https://play.google.com/store/apps/details?id=ua.gov.diia.app',
  },
  paypal: {
    name: { en: 'PayPal' },
    website: 'https://www.paypal.com/',
    appStore: 'https://apps.apple.com/app/id283646709',
    googlePlay:
      'https://play.google.com/store/apps/details?id=com.paypal.android.p2pmobile',
  },
  grammarly: {
    name: { en: 'Grammarly' },
    website: 'https://www.grammarly.com/',
    appStore: 'https://apps.apple.com/app/id1158877342',
    googlePlay:
      'https://play.google.com/store/apps/details?id=com.grammarly.android.keyboard',
  },
  snapchat: {
    name: { en: 'Snapchat' },
    website: 'https://www.snapchat.com/',
    appStore: 'https://apps.apple.com/app/id447188370',
    googlePlay:
      'https://play.google.com/store/apps/details?id=com.snapchat.android',
  },
};
