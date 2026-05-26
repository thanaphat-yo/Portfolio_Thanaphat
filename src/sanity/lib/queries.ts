import { defineQuery } from 'next-sanity'

export const projectsQuery = defineQuery(`
  *[_type == "project"] | order(order asc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    description,
    "image": image.asset->url,
    tags,
    category,
    isFeatured,
    badge,
    github,
    link,
    layout
  }
`)

export const experienceQuery = defineQuery(`
  *[_type == "experience"] | order(order asc, _createdAt desc) {
    _id,
    role,
    company,
    companyShort,
    status,
    duration,
    description,
    achievements,
    skills,
    icon,
    companyIcon,
    "image": image.asset->url,
    badgeVariant,
    isRightAligned
  }
`)

export const skillsQuery = defineQuery(`
  *[_type == "skill"] | order(order asc, _createdAt desc) {
    _id,
    title,
    description,
    icon,
    tags
  }
`)

export const certificationsQuery = defineQuery(`
  *[_type == "certification"] | order(order asc, _createdAt desc) {
    _id,
    title,
    issuer,
    issued,
    expires,
    description,
    tags,
    "image": image.asset->url,
    icon,
    isFeatured,
    verifyId,
    verifyLink,
    iconColor
  }
`)

export const workshopsQuery = defineQuery(`
  *[_type == "workshop"] | order(order asc, _createdAt desc) {
    _id,
    title,
    provider,
    date,
    description,
    icon
  }
`)
