/**
 * Fills an empty database with sample products, gallery pieces and site settings
 * so the site has something to show. Run once:  npm run seed
 * Replace everything with real content from /admin afterwards.
 */
import config from '@payload-config'
import { getPayload } from 'payload'

type L = { en: string; hi: string; mr: string }

const products: {
  slug: string
  price: number
  category: 'deities' | 'portraits' | 'keepsakes' | 'corporate'
  personalisable?: boolean
  leadTimeDays?: number
  title: L
  size: L
  finish: L
  summary: L
}[] = [
  {
    slug: 'ganesha-seated', price: 1499, category: 'deities',
    title: { en: 'Ganesha, seated', hi: 'गणेश, बैठी मुद्रा', mr: 'गणपती, बैठी मुद्रा' },
    size: { en: '6 in', hi: '6 इंच', mr: '6 इंच' },
    finish: { en: 'gold finish', hi: 'सुनहरी फ़िनिश', mr: 'सोनेरी फिनिश' },
    summary: { en: 'A seated Ganesha for your home mandir, sculpted by hand in 3D and finished in gold.', hi: 'घर के मंदिर के लिए बैठी मुद्रा में गणेश, 3D में हाथ से गढ़े और सुनहरी फ़िनिश।', mr: 'देवघरासाठी बैठ्या मुद्रेतील गणपती, 3D मध्ये हाताने घडवलेले, सोनेरी फिनिश.' },
  },
  {
    slug: 'hanuman-blessing', price: 1899, category: 'deities',
    title: { en: 'Hanuman, blessing', hi: 'हनुमान, आशीर्वाद मुद्रा', mr: 'हनुमान, आशीर्वाद मुद्रा' },
    size: { en: '8 in', hi: '8 इंच', mr: '8 इंच' },
    finish: { en: 'saffron & gold', hi: 'केसरिया और सुनहरा', mr: 'केशरी आणि सोनेरी' },
    summary: { en: 'Hanuman in the blessing pose, painted saffron and gold by hand.', hi: 'आशीर्वाद मुद्रा में हनुमान, हाथ से केसरिया और सुनहरे रंग में।', mr: 'आशीर्वाद मुद्रेतील हनुमान, हाताने केशरी आणि सोनेरी रंगवलेले.' },
  },
  {
    slug: 'krishna-with-flute', price: 1699, category: 'deities',
    title: { en: 'Krishna with flute', hi: 'बाँसुरी वाले कृष्ण', mr: 'बासरीवाले कृष्ण' },
    size: { en: '7 in', hi: '7 इंच', mr: '7 इंच' },
    finish: { en: 'hand-painted', hi: 'हाथ से रंगे', mr: 'हाताने रंगवलेले' },
    summary: { en: 'Krishna playing the flute, every fold of cloth sculpted and painted by hand.', hi: 'बाँसुरी बजाते कृष्ण, कपड़ों की हर सिलवट हाथ से गढ़ी और रंगी।', mr: 'बासरी वाजवणारे कृष्ण, वस्त्रांची प्रत्येक घडी हाताने घडवलेली आणि रंगवलेली.' },
  },
  {
    slug: 'buddha-meditating', price: 1299, category: 'deities',
    title: { en: 'Buddha, meditating', hi: 'ध्यानमग्न बुद्ध', mr: 'ध्यानस्थ बुद्ध' },
    size: { en: '6 in', hi: '6 इंच', mr: '6 इंच' },
    finish: { en: 'stone finish', hi: 'पत्थर जैसी फ़िनिश', mr: 'दगडासारखी फिनिश' },
    summary: { en: 'A calm meditating Buddha with a carved-stone finish.', hi: 'पत्थर जैसी फ़िनिश में शांत, ध्यानमग्न बुद्ध।', mr: 'दगडासारख्या फिनिशमधील शांत, ध्यानस्थ बुद्ध.' },
  },
  {
    slug: 'name-keychain', price: 299, category: 'keepsakes', personalisable: true, leadTimeDays: 3,
    title: { en: 'Name keychain', hi: 'नाम वाली कीचेन', mr: 'नावाची कीचेन' },
    size: { en: '2 in', hi: '2 इंच', mr: '2 इंच' },
    finish: { en: 'your colours', hi: 'आपके रंग', mr: 'तुमचे रंग' },
    summary: { en: 'Your name, your colours. Made in sets for weddings and events too.', hi: 'आपका नाम, आपके रंग। शादियों और समारोहों के लिए सेट में भी।', mr: 'तुमचं नाव, तुमचे रंग. लग्न आणि समारंभांसाठी सेटमध्येही.' },
  },
  {
    slug: 'mini-portrait-from-photo', price: 2999, category: 'portraits', personalisable: true, leadTimeDays: 7,
    title: { en: 'Mini portrait from a photo', hi: 'फ़ोटो से छोटी प्रतिमा', mr: 'फोटोवरून छोटी प्रतिमा' },
    size: { en: '4 in', hi: '4 इंच', mr: '4 इंच' },
    finish: { en: 'hand-painted', hi: 'हाथ से रंगी', mr: 'हाताने रंगवलेली' },
    summary: { en: 'Send a photo and get a small sculpted portrait with real likeness.', hi: 'एक फ़ोटो भेजें और हूबहू छोटी प्रतिमा पाएँ।', mr: 'एक फोटो पाठवा आणि हुबेहूब छोटी प्रतिमा मिळवा.' },
  },
]

const gallery: { category: 'deities' | 'portraits' | 'keepsakes' | 'corporate'; title: L; caption: L }[] = [
  { category: 'deities', title: { en: 'Ganesha, seated', hi: 'गणेश, बैठी मुद्रा', mr: 'गणपती, बैठी मुद्रा' }, caption: { en: '12 in · hand-painted gold', hi: '12 इंच · हाथ से सुनहरा', mr: '12 इंच · हाताने सोनेरी' } },
  { category: 'portraits', title: { en: 'Portrait bust', hi: 'प्रतिमा बस्ट', mr: 'अर्धपुतळा' }, caption: { en: '8 in · stone finish', hi: '8 इंच · पत्थर फ़िनिश', mr: '8 इंच · दगडी फिनिश' } },
  { category: 'keepsakes', title: { en: 'Name keychains', hi: 'नाम वाली कीचेन', mr: 'नावाच्या कीचेन' }, caption: { en: 'a set made for a wedding', hi: 'एक शादी के लिए बना सेट', mr: 'लग्नासाठी बनवलेला सेट' } },
  { category: 'deities', title: { en: 'Durga, standing', hi: 'दुर्गा, खड़ी मुद्रा', mr: 'दुर्गा, उभी मुद्रा' }, caption: { en: '18 in · resin', hi: '18 इंच · रेज़िन', mr: '18 इंच · रेझिन' } },
  { category: 'deities', title: { en: 'The detail in the crown', hi: 'मुकुट की बारीकी', mr: 'मुकुटातील बारकावे' }, caption: { en: '0.05 mm layers', hi: '0.05 मिमी परतें', mr: '0.05 मिमी थर' } },
  { category: 'corporate', title: { en: 'Logo keepsakes', hi: 'लोगो यादगार', mr: 'लोगो आठवणी' }, caption: { en: 'made for a team event', hi: 'एक टीम इवेंट के लिए', mr: 'टीम कार्यक्रमासाठी' } },
]

const LOCALES = ['en', 'hi', 'mr'] as const

async function run() {
  const payload = await getPayload({ config })

  const existing = await payload.count({ collection: 'products' })
  if (existing.totalDocs > 0) {
    payload.logger.info('Products already exist, skipping seed.')
    process.exit(0)
  }

  for (const p of products) {
    const doc = await payload.create({
      collection: 'products',
      locale: 'en',
      data: {
        slug: p.slug, price: p.price, category: p.category, personalisable: !!p.personalisable,
        leadTimeDays: p.leadTimeDays ?? 3, inStock: true, featured: true,
        title: p.title.en, size: p.size.en, finish: p.finish.en, summary: p.summary.en,
      },
    })
    for (const l of ['hi', 'mr'] as const) {
      await payload.update({ collection: 'products', id: doc.id, locale: l, data: { title: p.title[l], size: p.size[l], finish: p.finish[l], summary: p.summary[l] } })
    }
  }

  for (const [i, g] of gallery.entries()) {
    const doc = await payload.create({ collection: 'gallery', locale: 'en', data: { category: g.category, order: i, title: g.title.en, caption: g.caption.en } })
    for (const l of ['hi', 'mr'] as const) {
      await payload.update({ collection: 'gallery', id: doc.id, locale: l, data: { title: g.title[l], caption: g.caption[l] } })
    }
  }

  await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: { studioName: 'Roopreekh Studio', artistName: 'Manoj', city: 'Nashik, Maharashtra', whatsapp: '919226197074' } })
  for (const l of LOCALES.slice(1)) await payload.updateGlobal({ slug: 'site-settings', locale: l, data: { city: 'नाशिक, महाराष्ट्र' } })

  payload.logger.info(`Seeded ${products.length} products and ${gallery.length} gallery pieces.`)
  process.exit(0)
}

try {
  await run()
} catch (e) {
  console.error(e)
  process.exit(1)
}
