// One-time content updates for an existing database. Each migration runs exactly once
// (recorded in the "migrations" collection) the first time the API starts after a deploy.
import mongoose from 'mongoose';
import { Service, Country, TourPackage, Faq, Scholarship, LeadType, ResearchService } from '../models/content.js';
import { Setting } from '../models/system.js';
import {
  LEAD_TYPE_DEFAULTS, LEGACY_LEAD_TYPES, RESEARCH_SERVICE_DEFAULTS, RESEARCH_SERVICE_DEFAULTS_V2, CONTACT_EMAIL, OFFICE_HOURS, ABOUT, BUSINESS_SETUP_SERVICE, NEW_COUNTRIES, COUNTRY_ORDER, HOMEPAGE_COUNTRIES, FOOTER_COUNTRIES,
} from './contentDefaults.js';
import { countryTemplate } from './seedData.js';

const nameIs = (name) => new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');

const MIGRATIONS = [
  {
    id: '2026-11-11-lnpak-content-update',
    async up() {
      // Contact, working hours and About Us.
      const site = await Setting.findOne({ key: 'site' });
      if (site) {
        site.set('contact.email', CONTACT_EMAIL);
        site.set('contact.officeHours', OFFICE_HOURS);
        site.set('about', ABOUT);
        await site.save();
      }

      // Immigration Services → Business Setup & Relocation.
      const svc = await Service.findOne({ $or: [{ serviceType: 'immigration' }, { slug: 'immigration-services' }] });
      if (svc) {
        svc.set({ ...BUSINESS_SETUP_SERVICE, faqs: svc.faqs, process: svc.process, seo: {} });
        await svc.save();
      }

      // New destination pages.
      for (const [name, isoCode, region] of NEW_COUNTRIES) {
        if (!(await Country.exists({ name: nameIs(name) }))) await Country.create(countryTemplate(name, isoCode, region));
      }

      // Homepage, footer and ordering.
      for (const c of await Country.find()) {
        const pos = COUNTRY_ORDER.findIndex((n) => n.toLowerCase() === c.name.toLowerCase());
        c.sortOrder = pos === -1 ? 100 + c.sortOrder : pos;
        c.isFeatured = HOMEPAGE_COUNTRIES.some((n) => n.toLowerCase() === c.name.toLowerCase());
        c.showInFooter = FOOTER_COUNTRIES.some((n) => n.toLowerCase() === c.name.toLowerCase());
        await c.save();
      }

      // Tour packages: no prices on the website.
      await TourPackage.updateMany({}, { $unset: { price: 1, priceNote: 1 } });
      for (const t of await TourPackage.find({ summary: /itinerary, hotels and price/ })) {
        t.summary = t.summary.replace('itinerary, hotels and price', 'itinerary and hotels');
        await t.save();
      }
    },
  },
  {
    id: '2026-11-12-tour-categories',
    async up() {
      // Old country-based categories → the new package types (destination stays on each package).
      const map = { turkey: 'family', dubai: 'family', malaysia: 'family', europe: 'family', saudi: 'religious', spiritual: 'religious' };
      for (const [from, to] of Object.entries(map)) await TourPackage.updateMany({ category: from }, { $set: { category: to } });
    },
  },
  {
    id: '2026-11-12-multiple-offices',
    async up() {
      // The existing single address becomes the first (head) office; staff add the others in Admin → Site Settings.
      const site = await Setting.findOne({ key: 'site' });
      if (site && !(site.contact?.offices || []).length && site.contact?.address) {
        site.set('contact.offices', [{ name: 'Head Office', address: site.contact.address, mapUrl: site.contact.mapUrl || undefined }]);
        await site.save();
      }
    },
  },
  {
    // FAQs can now be placed on specific pages. The homepage used to show the first FAQs, so existing ones stay there.
    id: '2026-11-23-faq-pages-and-scholarship-source',
    async up() {
      await Faq.updateMany({ $or: [{ pages: { $exists: false } }, { pages: { $size: 0 } }] }, { $set: { pages: ['home'] } });
      // Government scholarships already labelled in the old free-text type get the new funding-source value.
      await Scholarship.updateMany({ fundingSource: { $in: [null, ''] }, scholarshipType: /government/i }, { $set: { fundingSource: 'government' } });
      await Scholarship.updateMany({ fundingSource: { $in: [null, ''] }, scholarshipType: /universit|institution/i }, { $set: { fundingSource: 'institution' } });
    },
  },
  {
    id: '2026-11-29-lead-types',
    async up() {
      // Lead types move from a fixed code list into the database so staff can manage them.
      let order = 0;
      for (const [value, title] of LEAD_TYPE_DEFAULTS) {
        order += 10;
        const existing = await LeadType.findOne({ value });
        if (!existing) await LeadType.create({ value, title, isSystem: true, sortOrder: order });
      }
      for (const [value, title] of LEGACY_LEAD_TYPES) {
        if (!(await LeadType.exists({ value }))) await LeadType.create({ value, title, isSystem: true, isPublished: false, sortOrder: 900 });
      }
      // "Documentation Services" is now called "Translation & Attestation" everywhere.
      await LeadType.updateOne({ value: 'documentation', title: { $in: ['Documentation Services', 'Documentation'] } }, { $set: { title: 'Translation & Attestation' } });
      await Service.updateMany({ serviceType: 'documentation', title: { $in: ['Documentation Services', 'Documentation'] } }, { $set: { title: 'Translation & Attestation' } });
    },
  },
  {
    id: '2026-11-29-research-services',
    async up() {
      // The six "How we can support you" cards become editable records with their own detail pages.
      let order = 0;
      for (const { slug, icon, en, ru, zh } of RESEARCH_SERVICE_DEFAULTS) {
        order += 10;
        if (await ResearchService.exists({ slug })) continue;
        await ResearchService.create({ slug, icon, sortOrder: order, ...en, i18n: { ru, zh } });
      }
    },
  },
  {
    id: '2026-11-29-research-services-v2',
    async up() {
      // The research page was redesigned: replace the first six cards (only if nobody edited them) with the new ones.
      for (const { slug, en } of RESEARCH_SERVICE_DEFAULTS) {
        await ResearchService.deleteOne({ slug, title: en.title });
      }
      let order = 0;
      for (const { slug, icon, en, ru, zh } of RESEARCH_SERVICE_DEFAULTS_V2) {
        order += 10;
        if (await ResearchService.exists({ slug })) continue;
        await ResearchService.create({ slug, icon, sortOrder: order, ...en, i18n: { ru, zh } });
      }
    },
  },
  {
    id: '2026-12-03-fix-documentation-slug',
    async up() {
      // The Translation & Attestation service ended up with a pasted URL as its slug, so the menu link 404'd.
      const svc = await Service.findOne({ serviceType: 'documentation' });
      if (svc && svc.slug !== 'translation-and-attestation'
        && !(await Service.exists({ slug: 'translation-and-attestation', _id: { $ne: svc._id } }))) {
        await Service.updateOne({ _id: svc._id }, { $set: { slug: 'translation-and-attestation' } });
      }
    },
  },
];

const Migration = mongoose.models.Migration
  || mongoose.model('Migration', new mongoose.Schema({ _id: String, status: String, finishedAt: Date }, { timestamps: true }));

export async function runMigrations() {
  for (const m of MIGRATIONS) {
    const done = await Migration.findById(m.id).lean();
    if (done?.status === 'done') continue;
    // Claim it so two server instances starting together don't both run it.
    try {
      if (!done) await Migration.create({ _id: m.id, status: 'running' });
      else if (Date.now() - new Date(done.updatedAt).getTime() < 5 * 60 * 1000) continue; // another instance is running it
    } catch (e) {
      if (e.code === 11000) continue;
      throw e;
    }
    await m.up();
    await Migration.updateOne({ _id: m.id }, { status: 'done', finishedAt: new Date() });
    console.log(`Migration applied: ${m.id}`);
  }
}
