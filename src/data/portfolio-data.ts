/* eslint-disable @typescript-eslint/no-explicit-any */
// Legacy portfolio data - consider migrating to JSON service
// This file is kept for backward compatibility
// New implementations should use the portfolio service

import { fetchPortfolioData } from '../services/portfolio-service';

// Re-export types from service
export type { Project, NavigationItem, LogoInfo, ContactInfo, PortfolioData } from '../services/portfolio-service';

// Legacy exports for backward compatibility
let cachedData: any = null;

export async function getPortfolioData() {
  if (!cachedData) {
    cachedData = await fetchPortfolioData();
  }
  return cachedData;
}

// Legacy exports - these will be deprecated
export const logoInfo = {
  imageUrl: '/images/jiyun-bang-logo.png',
  alt: 'JB Creative Designer Logo',
  title: 'Creative Designer',
  subtitle: 'Brand Identity & Digital Design',
};

// Comprehensive project data updated to user's provided details (images pending)
export const projects = [
  {
    id: 1,
    title: 'Property Council of Australia',
    slug: 'property-council-australia',
    youtubeVideoId: 'AJlKOltbHTU',
    description:
      "A resource platform designed to help property industry professionals find what they need.",
    longDescription:
      "I designed a digital resource hub for the Property Council of Australia. Clear navigation and accessible information architecture make a large library of industry resources easy to browse and search.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_Website.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_Brochure_Cover.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_Brochure_Internel%20page%201.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_Brochure_Internel%20page%202.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_Campaign.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_UI.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Property%20Council%20of%20Australia/Property%20Council%20of%20Australia_Website.jpg',
    ],
    category: ['UX & UI', 'WEB'],
    year: '2020',
    tags: ['UX & UI', 'WEB'],
    client: 'Property Council of Australia',
    role: 'UX/UI Designer',
    duration: '3 months',
    tools: ['Figma', 'Photoshop'],
    challenges: "Making a large, complex library of industry resources easy to navigate while meeting accessibility standards.",
    solutions: "A card-based layout with clear categories and search, so members can scan, filter and find resources quickly.",
    results: "The client was pleased with the result, and the new structure was expected to lift member engagement.",
  },
  {
    id: 33,
    title: "Yarra & Co",
    slug: "yarra-and-co",
    youtubeVideoId: "sf-J5K6pEkQ",
    description: "Brand, packaging and digital design for Yarra & Co, a Melbourne coffee roaster.",
    longDescription: "Work for Yarra & Co across brand stationery, coffee packaging, shop interiors, the website and digital advertising.",
    imageUrl: "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/YARRA_%26_CO._coffee_products.jpg",
    images: [
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/YARRA_%26_CO._brand_stationery.jpg",
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/YARRA_%26_CO._coffee_products.jpg",
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/Yarra%26CO_Package.jpg",
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/Yarra%26CO_Shop_interior.jpg",
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/Yarra%26CO_Web.jpg",
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/Yarra%26CO_coffee_cups_and_merchandise.jpg",
      "https://d3qyzk1t4w1lja.cloudfront.net/Images/YARRA_%26_CO/Yarra%26Co_Digital%20Ads.jpg",
    ],
    category: ["BI & CI", "Package", "WEB"],
    year: "",
    tags: ["BI & CI", "Package", "WEB"],
    client: "Yarra & Co",
    role: "",
    duration: "",
    tools: [],
    challenges: "",
    solutions: "",
    results: "",
  },
  {
    id: 34,
    title: 'Click & Dry',
    slug: 'click-and-dry',
    youtubeVideoId: 'T9X71ygvMcY',
    description:
      'Brand, packaging, exhibition and digital design for Click&Dry™ Spray Dry Nozzles.',
    longDescription:
      'I designed a cohesive visual system for Click&Dry™ across its responsive digital platform, trade exhibition booths, product case packaging, technical brochures, catalogues, tutorial guides and out-of-home campaign visuals.',
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Web%26%20Campaign.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Web%26%20Campaign.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Exhibition_booth.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_China%20conference_Small_booth.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Product_packaging.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Brochure_packag.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Product_catalog_portfolio.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_Tutorial_Package.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_OOH_Exhibition.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_OOH_Studio%20cut1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_OOH_Studio%20cut2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/click-and-dry/CND_OOH_Studio%20cut3.jpg',
    ],
    category: ['BI & CI', 'Package', 'Printing', 'Signage', 'WEB'],
    year: '2024',
    tags: ['BI & CI', 'Package', 'Printing', 'Signage', 'WEB'],
    client: 'Click&Dry™',
    role: 'Brand & Digital Designer',
    duration: '',
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges:
      'Translating complex spray dry nozzle engineering into clear, persuasive visuals across both digital platforms and physical trade exhibitions.',
    solutions:
      'Built a unified visual language pairing technical diagrams, product photography and clean layouts across web, print, packaging and large-format booth signage.',
    results:
      'A consistent global brand presence supporting international trade shows, product launches and digital lead generation.',
  },
  {
    id: 2,
    title: 'Fischer Storage Range Catalogue',
    slug: 'fischer-storage-range-catalogue',
    description:
      "A product catalogue presenting Fischer Plastic Products’ full storage range for industrial, commercial and home use.",
    longDescription:
      "I designed the Fischer Storage Range catalogue around how customers shop: clear product categories, strong photography and a consistent brand system, so buyers can find the right storage solution quickly.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Fischer_Product_Brochure.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Fischer_Product_Brochure_internal2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Fischer_Product_Brochure_internal.jpg',
    ],
    category: ['Printing'],
    year: '2019',
    tags: ['Printing'],
    client: 'Fischer Plastic Products',
    role: 'Graphic Designer',
    duration: '2 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop'],
    challenges:
      "Presenting a large, varied product range clearly while keeping the brand consistent for very different customers.",
    solutions:
      "Clear categorisation, high-quality product photography and one consistent design language from cover to cover.",
    results:
      "A catalogue that works as both an e-catalogue and a printed edition, with every product listed on-brand.",
  },
  {
    id: 3,
    title: 'Uppercup Website Design',
    slug: 'uppercup-website-design',
    description:
      "A website that gives Uppercup an engaging, easy-to-use online home for its brand.",
    longDescription:
      "I designed a responsive website for Uppercup that puts the brand, its products and its services front and centre, with simple navigation on every device.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Uppercup_website.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Uppercup_website.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/uppercup_Draft_cp1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/uppercup_Draft_subpage1-3.jpg',
    ],
    category: ['UX & UI', 'WEB'],
    year: '2019',
    tags: ['UX & UI', 'WEB'],
    client: 'Uppercup',
    role: 'Web & UX/UI Designer',
    duration: '3 month',
    tools: ['Adobe XD', 'Hubspot'],
    challenges: "Conveying the brand clearly while keeping navigation smooth across devices.",
    solutions:
      "A responsive design with a clean layout, clear product categories and engaging visuals.",
    results:
      "An easy-to-navigate website that lifted engagement and strengthened Uppercup’s online presence.",
  },
  {
    id: 4,
    title: 'Sleep Australasia® Project',
    slug: 'sleep-australasia-project',
    description:
      "A new sub-brand for SlumberCare Bedding, from identity to website, print and packaging.",
    longDescription:
      "While at SlumberCare Bedding, I created the Sleep Australasia® sub-brand: a distinct identity, a responsive website and a full range of brochures, catalogues, packaging and advertising. The aim was to stand apart in the bedding market while staying connected to the parent brand.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Brand-guide.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Brand-guide.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SA_Website.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Landscape_Brochure.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Landscape_Brochure_2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Landscape_Brochure_2-1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/flyer2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/flyer.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Box-design.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/FOOT-PROTECTOR4.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Box-design.jpg',
    ],
    category: ['BI & CI', 'Package', 'Photography', 'Printing', 'Signage', 'UX & UI', 'WEB'],
    year: '2017',
    tags: ['BI & CI', 'Package', 'Photography', 'Printing', 'Signage', 'UX & UI', 'WEB'],
    client: 'SlumberCare Bedding',
    role: 'Brand, Graphic & Web Designer',
    duration: '6 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop', 'WordPress'],
    challenges:
      "Keeping the sub-brand consistent with SlumberCare while appealing to a different customer segment.",
    solutions:
      "A cohesive sub-brand identity, a modern responsive website and a full suite of marketing and advertising materials.",
    results:
      "A distinct sub-brand that strengthened SlumberCare’s market position and gave it a platform for growth.",
  },
  {
    id: 5,
    title: 'Therapedic® Project',
    slug: 'therapedic-project',
    description:
      "Localising Therapedic®, a leading US bedding brand, for the Australian market.",
    longDescription:
      "SlumberCare Bedding holds the exclusive Australian rights to Therapedic®. I adapted the brand for local customers and designed its website, packaging, brochures, catalogues, promotional materials and exhibition assets.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Website_all-1.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Website_all-1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Serial_Backend.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Therapedic_Emblem.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Gift-card.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Truck-sign.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/specsheet5.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/specsheet4.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/specsheet3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/specsheet2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/specsheet1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/FB_Marketing2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/FB_Marketing.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Boxdesign2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/FOOT-PROTECTOR6.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Rollup-banner.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Rollup-banner2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Rollup-banner3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Bow-banner2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Bow-banner.jpg',
    ],
    category: ['BI & CI', 'Printing', 'UX & UI', 'WEB'],
    year: '2018',
    tags: ['BI & CI', 'Printing', 'UX & UI', 'WEB'],
    client: 'SlumberCare Bedding',
    role: 'Brand, Graphic & Web Designer',
    duration: '7 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop', 'WordPress'],
    challenges: "Keeping the US brand recognisable while adapting design and messaging for Australian customers.",
    solutions:
      "A locally adapted visual identity, applied consistently across the website, packaging and promotional assets.",
    results:
      "Therapedic® became one of SlumberCare’s core brands in the Australian market.",
  },
  {
    id: 6,
    title: 'SlumberCare Bedding',
    slug: 'slumbercare-bedding',
    description:
      "Brand development and a responsive website for SlumberCare Bedding, serving both retail customers and business partners.",
    longDescription:
      "This project covered SlumberCare Bedding’s brand from end to end: a clear visual identity, messaging built around sleep science and comfort, packaging and print, and a website that supports product discovery and B2B enquiries from hotel and retail partners.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Website_all.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Website_page.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Website_subpage.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Website_subpage2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Square_Brochure.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Square_Brochure_internal.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Guarantee-card.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Letterhead-business-card.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/envelop.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Document2.jpg',
    ],
    category: ['BI & CI', 'WEB', 'Printing', 'Package'],
    year: '2018',
    tags: ['BI & CI', 'WEB', 'Printing', 'Package'],
    client: 'SlumberCare Bedding',
    role: 'Brand & Web Designer',
    duration: '4 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop', 'WordPress'],
    challenges:
      "Appealing to both retail shoppers and institutional clients without losing clarity or trust.",
    solutions:
      "A unified visual and messaging system, matching print and packaging, and a website with dedicated B2B enquiry flows, case studies and product showcases.",
    results:
      "A clearer brand, stronger B2B enquiry flows and a scalable set of assets for ongoing marketing.",
  },
  {
    id: 7,
    title: 'Gather ‘n’ Grow',
    slug: 'gather-n-grow',
    description:
      "A brand built from the ground up for Gather ‘n’ Grow, across identity, print, UX/UI and web.",
    longDescription:
      "I built the Gather ‘n’ Grow brand from scratch, from identity and print collateral to UX/UI and a working website. It feels warm and trustworthy, reflecting the organisation’s values of growth, connection and learning, and infographics keep information easy for everyone to follow.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/gather_LOGO.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/gather_Website.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/gather_LOGO.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/gather_SUB-Screen.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/gather_main_Screen.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/gather_business-card-1.jpg',
    ],
    category: ['BI & CI', 'Printing', 'UX & UI', 'WEB'],
    year: '2020',
    tags: ['BI & CI', 'Printing', 'UX & UI', 'WEB'],
    client: "Gather 'n' Grow",
    role: 'Brand, UX & Graphic Designer',
    duration: '3 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop', 'WordPress'],
    challenges:
      "Being professional yet approachable for both learners and community partners, and keeping every touchpoint consistent.",
    solutions:
      "A flexible identity system, friendly UX/UI, key print materials and a responsive website.",
    results:
      "A consistent, memorable brand with a stronger presence online and offline, and more engagement from its audiences.",
  },
  {
    id: 8,
    title: 'Future Readiness Index – University',
    slug: 'future-readiness-index-university',
    description:
      "Print-ready learning materials for a university’s Future Readiness Index, with infographics and custom icons.",
    longDescription:
      "I designed print materials that help students and educators assess and improve their readiness for future challenges. Custom icons, charts and infographics make complex data clear and actionable, all within the university’s brand.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Report-Cover.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Report-Cover.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Report-graph.jpg',
    ],
    category: ['Printing'],
    year: '2021',
    tags: ['Printing'],
    client: 'University Analysts',
    role: 'Graphic Designer',
    duration: '2 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop'],
    challenges:
      "Turning complex data into charts and infographics that are clear, engaging and on-brand.",
    solutions:
      "Custom icons, charts and infographics with a clear visual hierarchy, easy for students and educators to digest.",
    results:
      "Classroom-ready resources that made the readiness metrics easier to understand and supported workshops.",
  },
  {
    id: 9,
    title: 'AHPC Project',
    slug: 'ahpc-project',
    description:
      "Brochures, guides and promotional materials for AHPC.",
    longDescription:
      "I designed a set of brochures, guides and promotional pieces that explain AHPC’s programs and initiatives. Structured layouts, clean typography and consistent branding keep dense information clear for members and stakeholders.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/A4_Brochure.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/A4_Brochure.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/A4_Brochure_page.jpg',
    ],
    category: ['Printing'],
    year: '2022',
    tags: ['Printing'],
    client: 'AHPC – engaged through a prior collaboration',
    role: 'Graphic Designer',
    duration: '2 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop'],
    challenges:
      "Explaining complex organisational information in materials that still feel professional and engaging.",
    solutions:
      "Structured layouts, a consistent visual identity and high-quality, print-ready files.",
    results: "Polished print materials that improved AHPC’s communication with stakeholders.",
  },
  {
    id: 10,
    title: 'Sweet Secrets',
    slug: 'sweet-secrets',
    description:
      "An online shop, product photography and print promotion for Sweet Secrets.",
    longDescription:
      "I designed Sweet Secrets’ online shop, created its product photography and produced brochures and flyers for its campaigns, keeping one appealing brand across screen and print.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_tag.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_tag.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_logo.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_businesscard.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/fb.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_tag.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_menu.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_paperbag.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/SweetScerets_Giftcup.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo4.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo5.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo6.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo7.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo8.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo10-1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo11.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Photo12.jpg',
    ],
    category: ['BI & CI', 'Package', 'Photography', 'Printing', 'UX & UI', 'WEB'],
    year: '2019',
    tags: ['BI & CI', 'Package', 'Photography', 'Printing', 'UX & UI', 'WEB'],
    client: 'Sweet Secrets',
    role: 'Brand & Graphic Designer',
    duration: '3 months',
    tools: ['Adobe InDesign', 'Adobe Illustrator', 'Photoshop', 'WordPress'],
    challenges: "Keeping the brand cohesive across digital and print while making product photos work hard for online sales.",
    solutions:
      "A user-friendly online shop, professional product photography and print materials that match the brand.",
    results:
      "An integrated brand experience that made shopping online easier and supported marketing campaigns.",
  },
  {
    id: 11,
    title: 'The Dream',
    slug: 'the-dream',
    description:
      "Signage and print for The Dream, built to stand out in physical spaces.",
    longDescription:
      "I designed large-format signs, banners and printed collateral for The Dream, with clear messaging and a consistent visual style that carries the brand into physical spaces.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/A3-menu.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Takeaway-meunu.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Business-card-1.jpg',
    ],
    category: ['Printing', 'Signage'],
    year: '2018',
    tags: ['Printing', 'Signage'],
    client: 'The Dream',
    role: 'Graphic Designer',
    duration: '1 month',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'InDesign'],
    challenges: "Communicating the brand clearly and catching attention in busy physical spaces.",
    solutions: "Bold, readable signs and print materials with clear messaging and consistent branding.",
    results: "Signage and print that made the brand more visible and engaging in person.",
  },
  {
    id: 12,
    title: 'First National Real Estate',
    slug: 'first-national-real-estate',
    description:
      "A property listings platform for First National Real Estate, designed for clients and agents.",
    longDescription:
      "I designed a listings platform that lets clients and agents work together easily. The focus was on clear information architecture, simple navigation, strong property search and listings that work on any device.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/WEB_LP_CONCEPT.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/WEB_LP.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Canstar_LP_Draft_final.png',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Canstar_LP_Draft_ver3_B.png',
    ],
    category: ['UX & UI', 'WEB'],
    year: '2018',
    tags: ['UX & UI', 'WEB'],
    client: 'First National Real Estate',
    role: 'UX/UI Designer',
    duration: '3 months',
    tools: ['Adobe XD', 'photoshop', 'Illustrator', 'hubspot'],
    challenges: "Balancing detailed property data with a simple, engaging experience.",
    solutions: "Clear navigation, responsive layouts and a strong visual hierarchy that make browsing properties intuitive.",
    results:
      "A platform that improved property discovery and strengthened First National’s online presence.",
  },
  {
    id: 13,
    title: 'Shaina',
    slug: 'shaina',
    description: "A full brand identity for Shaina, from logo to collateral.",
    longDescription:
      "I created Shaina’s brand from the ground up: logo, typography, colour and visual language, applied across business cards, packaging, promotional materials and an e-catalogue.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/logodesign_on-leather.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/logodesign_on-leather.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/logodesign.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Business-card-1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Brouchure_Front.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Brouchure_FrontBack.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Brouchure_in1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Brouchure_in3.jpg',
    ],
    category: ['BI & CI', 'Printing'],
    year: '2022',
    tags: ['BI & CI', 'Printing'],
    client: 'Shaina',
    role: 'Brand & Graphic Designer',
    duration: '3 months',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop'],
    challenges: "Making the identity distinctive yet flexible enough for both digital and print.",
    solutions: "A cohesive visual system of logo, typography, colour palette and brand collateral.",
    results: "A strong, recognisable identity that reinforced Shaina’s market presence.",
  },
  {
    id: 14,
    title: 'ConnectLab',
    slug: 'connectlab',
    description: "A data platform for ConnectLab, designed to make complex information easy to explore.",
    longDescription:
      "I designed a platform that helps users work with complex data, with intuitive navigation, clear dashboards and visualisations, and responsive, accessible layouts across devices.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/ConnectLabs_Draft_final2.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ConnectLabs_Process.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ConnectLabs_Services.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Blog_Concept.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/PCA-System-of-Record.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Playbook.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/proposal-book.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ebooks1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ebooks2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ebooks3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Book.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Book_inside.jpg',
    ],
    category: ['UX & UI', 'WEB'],
    year: '2024',
    tags: ['UX & UI', 'WEB'],
    client: 'ConnectLab',
    role: 'UX/UI Designer',
    duration: '3 months',
    tools: ['Figma', 'Photoshop', 'Illustrator', 'Hubspot'],
    challenges: "Presenting complex data simply and interactively for a diverse range of users.",
    solutions: "Clear dashboards, intuitive navigation and responsive layouts.",
    results: "A platform that made working with data easier and more visually engaging.",
  },
  {
    id: 15,
    title: 'Mission Taekwondo',
    slug: 'mission-taekwondo',
    description: "Brand identity and promotional materials for Mission Taekwondo.",
    longDescription:
      "I created Mission Taekwondo’s identity, from logo, typography and colour to the wider visual language, and carried it into posters, flyers and signage so the brand feels consistent online and in person.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Business-card.jpg',
    images: ['https://d3qyzk1t4w1lja.cloudfront.net/Images/Business-card.jpg', 'https://d3qyzk1t4w1lja.cloudfront.net/Images/logo-2.jpg'],
    category: ['BI & CI', 'Printing'],
    year: '2017',
    tags: ['BI & CI', 'Printing'],
    client: 'Mission Taekwondo',
    role: 'Brand & Graphic Designer',
    duration: '2 months',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop'],
    challenges: "Building a strong, recognisable brand that resonates with students and the local community.",
    solutions:
      "A cohesive visual system of logo, typography, colour palette and promotional materials.",
    results:
      "A complete identity that raised Mission Taekwondo’s profile and recognition.",
  },
  {
    id: 16,
    title: 'Hock-Tech',
    slug: 'hock-tech',
    description:
      "Brand identity and a full e-commerce website for Hock-Tech.",
    longDescription:
      "I created Hock-Tech’s brand identity and designed, built and launched its online shop, with product pages, cart, checkout and responsive layouts, supported by product photography and marketing materials.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/logo2.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/logo-1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ebay_pagedesign.jpg',
    ],
    category: ['BI & CI', 'UX & UI', 'WEB'],
    year: '2015',
    tags: ['BI & CI', 'UX & UI', 'WEB'],
    client: 'Hock-Tech',
    role: 'Brand & UX/UI Designer',
    duration: '4 months',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop', 'WordPress', 'Shopify', 'Figma'],
    challenges: "Building a cohesive brand while delivering an intuitive, responsive online store.",
    solutions:
      "A consistent visual identity, a responsive e-commerce site with full checkout, plus photography and marketing materials.",
    results:
      "A fully functional online store that strengthened the brand and supported sales growth.",
  },
  {
    id: 17,
    title: 'Hazone',
    slug: 'hazone',
    description:
      "Brand identity, online shop and product content for Hazone.",
    longDescription:
      "For Hazone I developed the brand identity and a complete e-commerce website, from product listings to cart and checkout, designed to work smoothly on any device. Product photography and marketing materials rounded out the launch.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Web.jpg',
    images: ['https://d3qyzk1t4w1lja.cloudfront.net/Images/Web.jpg'],
    category: ['WEB'],
    year: '2024',
    tags: ['WEB'],
    client: 'Hazone',
    role: 'Brand & UX/UI Designer',
    duration: '4 months',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop', 'WordPress', 'Shopify', 'Figma'],
    challenges: "Pairing a cohesive brand with an intuitive, responsive shopping experience.",
    solutions:
      "Consistent brand visuals, a full e-commerce build with product pages and checkout, and supporting photography and marketing.",
    results:
      "A working online store that strengthened the brand and supported sales growth.",
  },
  {
    id: 18,
    title: 'MWorld Publication',
    slug: 'mworld-publication',
    description: "Illustrated books for lower primary students, from illustration to print.",
    longDescription:
      "I illustrated, laid out and prepared print-ready files for a series of educational books for lower primary students, designed to make reading and learning inviting for young children.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/books_series.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/books_series.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/book_fangs.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/books_sleep.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_DBS.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_rome.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_sharks.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_rome.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_rome.jpg',
    ],
    category: ['Printing'],
    year: '2025',
    tags: ['Printing'],
    client: 'MWorld',
    role: 'Illustrator & Print Designer',
    duration: '1 year',
    tools: ['Adobe Illustrator', 'Adobe InDesign', 'Photoshop'],
    challenges: "Making content engaging, educational and visually right for young readers.",
    solutions:
      "Bright, friendly illustrations, simple layouts for easy reading and careful print preparation.",
    results: "A series of engaging books that support learning for young children.",
  },
  {
    id: 19,
    title: 'MWorld App Project',
    slug: 'mworld-app-project',
    description:
      "An interactive iPad learning app for school students.",
    longDescription:
      "I designed an iPad app for MWorld’s school program, with intuitive navigation, interactive lessons and engaging layouts made for children, while keeping it accessible and consistent with the MWorld brand.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Mworld_entry.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Mworld_entry.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/DBS1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/DBS2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/DBS3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/DBS4.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/earlyAustralian00.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/earlyAustralian.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/earlyAustralian1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/earlyAustralian2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/earlyAustralian4.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ProtectedArea.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ProtectedArea2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ProtectedArea3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ProtectedArea4.jpg',
    ],
    category: ['UX & UI'],
    year: '2013',
    tags: ['UX & UI'],
    client: 'MWorld',
    role: 'Graphic Designer',
    duration: '3 years',
    tools: ['Photoshop', 'Illustrator', 'indesign'],
    challenges:
      "Balancing usability and interactivity for school students on iPad.",
    solutions:
      "Intuitive navigation, interactive content and child-friendly layouts, built with accessibility in mind.",
    results:
      "An interactive, age-appropriate app that makes learning more engaging.",
  },
  {
    id: 20,
    title: 'MWorld Graphic Design',
    slug: 'mworld-graphic-design',
    description:
      "Visual assets for MWorld, created with a cross-disciplinary team of designers, project managers and educators.",
    longDescription:
      "I worked within a team of designers, project managers and educators to create MWorld’s educational materials, marketing collateral and digital graphics, all held together by one consistent visual language.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_website.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/digital-marketing.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWorld_A4-Horizontal-Brochure-Mockup.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/teacherguide.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/lessonplanner.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Title-Library.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MWORLD_banner.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/MAILCHIMP.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/folder_front.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/folder_open.jpg',
    ],
    category: ['BI & CI', 'Printing', 'UX & UI', 'WEB'],
    year: '2013',
    tags: ['BI & CI', 'Printing', 'UX & UI', 'WEB'],
    client: 'MWorld',
    role: 'Graphic Designer / Collaborator',
    duration: '2 years',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges:
      "Keeping one cohesive brand across many contributors and disciplines.",
    solutions:
      "Clear visual guidelines, a shared workflow and regular reviews.",
    results:
      "A consistent set of educational and marketing materials that reinforced MWorld’s brand.",
  },
  {
    id: 21,
    title: 'Infographic & Blog Content',
    slug: 'infographic-blog-contents',
    description:
      "Illustrated infographics that turn complex user roadmaps into something easy to follow.",
    longDescription:
      "I studied user roadmaps in depth and translated them into illustrated infographics, then integrated them into blog content with a clear hierarchy and comfortable reading on any device.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/infographic_scenario_concept_ver1.jpg',
    images: [],
    category: ['UX & UI'],
    year: '2025',
    tags: ['UX & UI'],
    client: 'Internal Project / Freelance',
    role: 'UX/UI Designer & Content Designer',
    duration: '2 months',
    tools: ['Illustrator'],
    challenges: "Making complex user roadmaps intuitive and engaging while staying on-brand.",
    solutions: "User flows and roadmaps redrawn as illustrated infographics and supporting visuals.",
    results: "Content that helped readers grasp the information quickly and kept them engaged.",
  },
  {
    id: 22,
    title: 'ZEN Oriental Holistic Health',
    slug: 'zen-oriental-holistic-health',
    description:
      "A calm, cohesive identity for ZEN Oriental Holistic Health across print, signage and web.",
    longDescription:
      "I designed ZEN’s identity system, including logo, typography, colour and visual elements, and applied it to business cards, brochures, signage and digital assets. The look conveys balance, wellness and professionalism, reflecting the practice’s holistic approach.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_website_front.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/zenwebsite.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_logo.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_business-card.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/chadstone_signage.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_envelope-and-letterhead.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_banner.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_SIGNAGE.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_Tri-fold-leaflet.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ZEN_Uniform.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/ZenT-Shirt-uniform_Back.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Zen_SIGNAGE_photo.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/melton.jpeg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Plan1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Plan2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Plan3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Plan4.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Plan5.jpg',
    ],
    category: ['BI & CI', 'Printing', 'Signage', 'WEB'],
    year: '2012',
    tags: ['BI & CI', 'Printing', 'Signage', 'WEB'],
    client: 'ZEN Oriental Holistic Health',
    role: 'Brand & Graphic Designer',
    duration: '3 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign', 'Website (Hard-coding)'],
    challenges: "Conveying wellness and professionalism in an identity that stays simple and memorable.",
    solutions: "One cohesive brand system applied across every print and digital touchpoint.",
    results: "A unified identity that built recognition and trust with clients.",
  },
  {
    id: 23,
    title: 'Yoshi',
    slug: 'yoshi',
    description: "Photography plus menu and in-store design for Yoshi.",
    longDescription:
      "I created the photography for Yoshi’s website and designed its first menus and store displays, giving the brand a cohesive look online and in store from day one.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/yoshi_website.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/pic1.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/pic2.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/pic3.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/pic4.jpg',
    ],
    category: ['Photography', 'WEB', 'BI & CI'],
    year: '2011',
    tags: ['Photography', 'WEB', 'BI & CI'],
    client: 'Yoshi',
    role: 'Photographer & Graphic Designer',
    duration: '2 months',
    tools: ['Adobe Photoshop', 'Illustrator', 'InDesign', 'Wordpress'],
    challenges: "Creating visuals that fit the brand and appeal to customers both online and in store.",
    solutions: "Professional photography plus menus and store layouts in the brand’s style.",
    results: "Cohesive visuals online and in store that boosted engagement and recognition.",
  },
  {
    id: 24,
    title: 'Tuloan Lingerie',
    slug: 'tuloan-lingerie',
    description:
      "Brand identity and an online store for Tuloan Lingerie.",
    longDescription:
      "I created Tuloan Lingerie’s identity, from logo and typography to colour and visual style, and designed and built a responsive online store with simple navigation, smooth checkout and attractive product presentation.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/tuloan_businesscard.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/tuloan_businesscard.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/tuloan_box.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/tuloan-gift-box.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/tuloan_Envelope.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Tuloan-website.jpg',
    ],

    category: ['BI & CI', 'Package', 'Printing', 'Signage', 'WEB'],
    year: '2010',
    tags: ['BI & CI', 'Package', 'Printing', 'Signage', 'WEB'],
    client: 'Tuloan Lingerie',
    role: 'Brand & UX/UI Designer',
    duration: '3 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'WordPress / WooCommerce'],
    challenges: "Unifying the brand while creating a seamless, attractive shopping experience.",
    solutions: "A cohesive identity system and a responsive e-commerce platform built around it.",
    results:
      "A strong online presence with better brand recognition and a smooth shopping experience.",
  },
  {
    id: 25,
    title: 'Top5Floors',
    slug: 'top5floors',
    description:
      "Brochures, catalogues and promotional print for Top5Floors.",
    longDescription:
      "I designed brochures, catalogues and promotional handouts that present Top5Floors’ products clearly, with careful typography, layout and imagery that stay true to the brand.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/top5_logoshot.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/top5_poster.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/top5_printing.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/top5_web.jpg',
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Top5-Brochure-Display.jpg',
    ],
    category: ['Printing', 'UX & UI'],
    year: '2024',
    tags: ['Printing', 'UX & UI'],
    client: 'Top5Floors',
    role: 'Graphic Designer',
    duration: '2 months',
    tools: ['Adobe InDesign', 'Illustrator', 'Photoshop'],
    challenges: "Showcasing the products attractively while staying on-brand.",
    solutions: "Clear layouts and carefully chosen imagery that put the product range first.",
    results: "High-quality print that strengthened brand recognition and supported marketing.",
  },
  {
    id: 26,
    title: 'TEN Matsuri',
    slug: 'ten-matsuri',
    description:
      "Logo, signage and business cards for TEN Matsuri.",
    longDescription:
      "I developed TEN Matsuri’s identity package, covering logo, signage and business cards, capturing the festive, cultural spirit of the brand through typography, colour and graphic detail.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/LOGO.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/LOGO.jpg',
    ],
    category: ['BI & CI', 'Signage'],
    year: '2025',
    tags: ['BI & CI', 'Signage'],
    client: 'TEN Matsuri',
    role: 'Graphic Designer',
    duration: '1.5 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges:
      "Creating a striking identity that captures TEN Matsuri’s festive, cultural character.",
    solutions:
      "Logo concepts, signage layouts and business cards built on one visual language.",
    results:
      "A memorable, consistent identity that strengthened brand recognition.",
  },
  {
    id: 27,
    title: 'The mall25',
    slug: 'the-mall25',
    description:
      "UX and UI for The mall25’s online shopping platform, designed with its e-commerce developers.",
    longDescription:
      "I designed the user experience and interface for The mall25’s online store, working closely with its developers. Wireframes, prototypes and high-fidelity mockups helped test and refine the user flows before build.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Themall25_Web.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Themall25_Web.jpg',
    ],
    category: ['UX & UI', 'WEB'],
    year: '2025',
    tags: ['UX & UI', 'WEB'],
    client: 'The mall25',
    role: 'UX/UI Designer',
    duration: '3 months',
    tools: ['Figma', 'Adobe XD', 'Sketch', 'Illustrator'],
    challenges:
      "Handling a wide product range while keeping shopping simple and seamless.",
    solutions:
      "User flows, wireframes and interactive prototypes, refined with the development team to improve navigation and hierarchy.",
    results:
      "A polished design that simplified navigation and improved the shopping experience.",
  },
  {
    id: 28,
    title: 'Taekwon-Kumdo Australia Association',
    slug: 'taekwon-kumdo-australia-association',
    description:
      "Logo, signage and business cards for the Taekwon-Kumdo Australia Association.",
    longDescription:
      "I created the association’s identity, covering logo, signage and business cards, drawing on the discipline, tradition and energy of Taekwon-Kumdo. Typography, colour and symbolism reflect the martial art’s heritage.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/Taekwon-Kumdo-Australia-Association_logo.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/Taekwon-Kumdo-Australia-Association_logo.jpg',
    ],
    category: ['BI & CI', 'Package', 'Printing'],
    year: '2025',
    tags: ['BI & CI', 'Package', 'Printing'],
    client: 'Taekwon-Kumdo Australia Association',
    role: 'Graphic Designer',
    duration: '2 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges:
      "Honouring the tradition of Taekwon-Kumdo while appealing to a modern audience.",
    solutions:
      "Logos, signage and business cards that use the art’s symbolism within one consistent identity.",
    results:
      "A professional, cohesive identity that strengthened the association’s presence.",
  },
  {
    id: 29,
    title: 'SPjain',
    slug: 'spjain',
    description:
      "UX and UI concept designs for SP Jain’s digital platform.",
    longDescription:
      "I developed concept designs for the university’s web and mobile platform, exploring modern UX/UI approaches to usability, engagement and accessibility. Wireframes, prototypes and interactive mockups were used to test and refine the user flows.",
    imageUrl: 'https://d3qyzk1t4w1lja.cloudfront.net/Images/spjain.jpg',
    images: [
      'https://d3qyzk1t4w1lja.cloudfront.net/Images/spjain.jpg',
    ],
    category: ['UX & UI', 'WEB'],
    year: '2025',
    tags: ['UX & UI', 'WEB'],
    client: 'SPjain',
    role: 'UX/UI Designer',
    duration: '2 months',
    tools: ['Figma', 'Adobe XD', 'Sketch', 'Illustrator'],
    challenges: "Balancing fresh ideas with usability while reflecting the SP Jain brand.",
    solutions:
      "Wireframes and high-fidelity prototypes exploring different interaction models and visual styles.",
    results:
      "Concept directions that gave the client clear usability insights for its digital strategy.",
  },
  {
    id: 30,
    title: 'Stella Podaegi',
    slug: 'stella-podaegi',
    description:
      "Logo, business cards and packaging for Stella Podaegi.",
    longDescription:
      "I created Stella Podaegi’s identity package, from logo to business cards and packaging, aiming for a sophisticated, memorable brand that reflects its personality and values.",
    imageUrl: '',
    images: [],
    category: ['BI & CI', 'Package', 'Printing'],
    year: '2025',
    tags: ['BI & CI', 'Package', 'Printing'],
    client: 'Stella Podaegi',
    role: 'Graphic Designer',
    duration: '1.5 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges: "Communicating the brand’s sophistication and individuality.",
    solutions:
      "A logo, business cards and packaging that share one tone and visual language.",
    results: "A cohesive, professional identity with stronger recognition and visual impact.",
  },
  {
    id: 31,
    title: 'SJ Accounting Service',
    slug: 'sj-accounting-service',
    description:
      "Logo, signage and business cards for SJ Accounting Service.",
    longDescription:
      "I developed SJ Accounting Service’s identity package, covering logo, signage and business cards, using clean typography and a considered colour palette to communicate professionalism, trust and clarity.",
    imageUrl: '',
    images: [],
    category: ['BI & CI', 'Signage'],
    year: '2025',
    tags: ['BI & CI', 'Signage'],
    client: 'SJ Accounting Service',
    role: 'Graphic Designer',
    duration: '1.5 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges: "Reflecting trustworthiness and expertise in a professional identity.",
    solutions: "Logos, signage and business cards with clean typography and a cohesive colour scheme.",
    results:
      "A consistent identity that built recognition and gives clients confidence.",
  },
  {
    id: 32,
    title: 'Romeo Hair & Beauty',
    slug: 'romeo-hair-beauty',
    description:
      "Logo, signage and business cards for Romeo Hair & Beauty.",
    longDescription:
      "I created Romeo Hair & Beauty’s identity package, covering logo, signage and business cards, with refined typography and colour that reflect the salon’s elegance and style.",
    imageUrl: '',
    images: [],
    category: ['BI & CI', 'Signage'],
    year: '2025',
    tags: ['BI & CI', 'Signage'],
    client: 'Romeo Hair & Beauty',
    role: 'Graphic Designer',
    duration: '2 months',
    tools: ['Adobe Illustrator', 'Photoshop', 'InDesign'],
    challenges: "Capturing the salon’s elegant image in a way that appeals to its clientele.",
    solutions:
      "Logos, signage and business cards with refined typography, colour and graphic detail.",
    results:
      "A stylish, professional identity that strengthened recognition and attracted its target clients.",
  },
];

export const navigationItems = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const skills = [
  'Brand Identity',
  'UX & UI Design',
  'Web Development',
  'Print Design',
  'Packaging Design',
  'Photography',
  'Signage Design',
  'Product Design',
];

export const contactInfo = {
  email: 'leojiyun@gmail.com',
  phone: '0433 009 116',
  location: 'Melbourne, Australia',
  availability: 'Available for new projects',
};

// Helper function to get project by slug
export const getProjectBySlug = (slug: string) => {
  return projects.find((project) => project.slug === slug);
};

// Helper function to get related projects
export const getRelatedProjects = (currentProjectId: number, limit = 3) => {
  return projects.filter((project) => project.id !== currentProjectId).slice(0, limit);
};
