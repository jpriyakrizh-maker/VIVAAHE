import mandap from './assets/g-mandap.jpg'
import glance from './assets/g-glance.jpg'
import palace from './assets/g-palace.jpg'
import mehndi from './assets/g-mehndi.jpg'
import bride from './assets/g-bride.jpg'
import turban from './assets/g-turban.jpg'
import ring from './assets/g-ring.jpg'

import lotus from './assets/g-lotus.jpg'
import compass from './assets/g-compass.jpg'
import charts from './assets/g-charts.jpg'

import annya from './assets/annya.jpg'
import arjun from './assets/arjun.jpg'
import ramya from './assets/ramya.jpg'
import vikram from './assets/vikram.jpg'

export const NAV = [
  { label: 'Home', to: 'top' },
  { label: 'Discover ', to: 'search' },
  { label: 'Success Stories', to: 'stories' },
  { label: 'Wedding Journal', to: 'gallery' },
  { label: 'Gallery', to: 'gallery' },
]

// first 7 are shown as cards, all 10 open in "Explore Gallery"
export const GALLERY = [
  { title: 'Royal Mandap Décor', img: mandap },
  { title: 'The First Glance', img: glance },
  { title: 'Palace Wedding Venues', img: palace },
  { title: 'Mehndi & Bangles', img: mehndi },
  { title: 'The Traditional Bride', img: bride },
  { title: "Groom's Turban & Garland", img: turban },
  { title: 'Ring Details', img: ring },
  { title: 'Lotus Wedding Invites', img: lotus },
  { title: 'Compass & Wedding Rings', img: compass },
  { title: 'Muhurtham & Horoscope Charts', img: charts },
]

export const PROFILES = [
  { name: 'Annnya S', gender: 'Bride', city: 'Chennai', age: 26, role: 'Software Engineer', community: 'Tamil', education: 'Engineering', img: annya },
  { name: 'Arjun K', gender: 'Groom', city: 'Coimbatore', age: 29, role: 'Data Scientist', community: 'Tamil', education: 'Engineering', img: arjun },
  { name: 'Ramya R', gender: 'Bride', city: 'Madurai', age: 27, role: 'Business Analyst', community: 'Tamil', education: 'Management', img: ramya },
  { name: 'Vikram S', gender: 'Groom', city: 'Trichy', age: 30, role: 'Product Manager', community: 'Tamil', education: 'Management', img: vikram },
]

export const SEARCH_FIELDS = [
  { label: "I'm Looking For", key: 'gender', options: ['Bride', 'Groom'] },
  { label: 'Age Range', key: 'age', options: ['22 – 32', '26 – 35', '30 – 40'] },
  { label: 'Community', key: 'community', options: ['Any', 'Tamil', 'Telugu'] },
  { label: 'Location', key: 'city', options: ['Any', 'Chennai', 'Coimbatore', 'Madurai', 'Trichy'] },
  { label: 'Education', key: 'education', options: ['Any', 'Engineering', 'Management'] },
]

export const RASI = ['Mesham', 'Rishabam', 'Midhunam', 'Kadagam', 'Simmam', 'Kanni', 'Thulam', 'Viruchigam', 'Dhanusu', 'Makaram', 'Kumbam', 'Meenam']

export const INFO = {
  'About Us': 'VIVAAHÉ is a matrimony platform built on trust, tradition and togetherness, helping families find meaningful matches.',
  Contact: 'Write to us at hello@vivaahe.example or call +91 00000 00000 (Mon–Sat, 9am–6pm).',
  'Privacy Policy': 'Your data is yours. Profiles are verified, contact details stay hidden until both families agree to connect.',
  'Help Center': 'Create your profile, discover matches, connect with families. Need help? Our support team is here for you.',
  FAQs: 'Is it free to start? Yes. Are profiles verified? Yes, every profile is checked before it goes live.',
  'Terms & Conditions': 'By using VIVAAHÉ you agree to share only accurate information and to treat every member with respect.',
}
