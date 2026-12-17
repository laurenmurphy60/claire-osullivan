import {aboutPage} from './aboutPage'
import {careerPage} from './careerPage'
import {coachingPage} from './coachingPage'
import {contactPage} from './contactPage'
import {homePage} from './homePage'
import {settings} from './settings'
import {sponsorshipPage} from './sponsorshipPage'

export const schemaTypes = [homePage, careerPage, coachingPage, sponsorshipPage, contactPage, aboutPage, settings]

/** One document per page, in menu order. The document id is the type name. */
export const pages = [
  {id: 'homePage', title: 'Home'},
  {id: 'careerPage', title: 'Career'},
  {id: 'coachingPage', title: 'Coaching'},
  {id: 'sponsorshipPage', title: 'Sponsorship'},
  {id: 'contactPage', title: 'Contact'},
  {id: 'aboutPage', title: 'About'},
]

/** Single documents: can't be created twice or deleted. */
export const singletonTypes = new Set([...pages.map((p) => p.id), 'settings'])
