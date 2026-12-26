# Safe Side Transportation

Marketing and booking website for a US auto transport company. Customers can learn about each shipping service and request a quote in a few steps.

**Live site:** [safesidetransportation.us](https://safesidetransportation.us)

## Features

- **Multi-step quote form**: customers can add several vehicles to one request
- **Vehicle lookup**: make and model lists come from the NHTSA vPIC API, so customers pick real vehicles instead of typing them
- **Address autocomplete**: pickup and delivery locations use Mapbox geocoding
- **CRM integration**: quote requests are sent straight to the company's CRM
- **Service pages**: car, motorcycle, RV and trailer, boat and heavy equipment shipping
- **Trust sections**: how it works, recently delivered vehicles, average rates, testimonials and FAQ
- **Responsive design**: works on phones, tablets and desktop

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- React Router
- Swiper and Lucide icons
- Deployed on Vercel

## Project structure

```
src/
  components/
    layout/     Navbar, footer, mobile menu, services dropdown
    sections/   Hero, quote form, how it works, rates, FAQ, testimonials
  pages/
    services/   One page per shipping service, plus legal pages
  routes/       App routes
```

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Author

Built by [Sanat Abdalov](https://www.linkedin.com/in/sanat-abdalov-03b488192), a frontend developer with 6+ years in US auto transport. Portfolio: [sanatdev99.github.io](https://sanatdev99.github.io)
