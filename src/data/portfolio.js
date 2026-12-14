export const navItems = [
  { id: "services", href: "#services" },
  { id: "work", href: "#work" },
  { id: "process", href: "#process" },
  { id: "capabilities", href: "#capabilities" },
  { id: "contact", href: "#contact" },
];

export const profile = {
  name: "Rodrigo Berdomás",
  shortName: "Rodrigo Berdomás",
  studioLabel: "Web Engineering",
  role: "Full Stack Web Engineer",
  location: "Buenos Aires, Argentina",
  timezone: "GMT-3 · Remote Worldwide",
  email: "rodriberdomas@gmail.com",
  phone: "+54 9 11 3445-0448",
  phoneHref:
    "https://wa.me/5491134450448?text=Hi%20Rodrigo%2C%20I%27d%20like%20to%20discuss%20a%20web%20project.",
  cv: "/Rodrigo Berdomas CV English.pdf",
  avatar: "/FotoPersonal.jpeg",
  linkedin: "https://www.linkedin.com/in/rodrigoberdomas/",
  github: "https://github.com/rodriberdo96",
};

export const impactStats = [
  { value: "4+", key: "years" },
  { value: "16+", key: "shipped" },
  { value: "4+", key: "clients" },
];

export const skillGroups = [
  {
    id: "frontend",
    titleKey: "frontend",
    skills: ["React", "TypeScript", "JavaScript", "TailwindCSS", "HTML / CSS", "Vite"],
  },
  {
    id: "backend",
    titleKey: "backend",
    skills: ["Node.js", "Express", "MongoDB", "SQL", "Spring Boot", "JWT Auth"],
  },
  {
    id: "tools",
    titleKey: "tools",
    skills: ["Docker", "Git / GitHub", "Vercel", "Render", "Postman", "Leaflet Maps", "AWS Concepts"],
  },
  {
    id: "automation",
    titleKey: "automation",
    skills: ["Make.com", "n8n", "AI Agents", "Relevance AI", "Webhooks", "REST APIs"],
  },
];

export const projects = [
  {
    id: "buenos-aires-movil",
    translationKey: "bamovil",
    category: "client",
    featured: true,
    domain: "buenosairesmovil.com.ar",
    locationBadge: "Buenos Aires · OOH Media",
    tags: ["TypeScript", "React", "TailwindCSS", "Leaflet", "Vercel"],
    image: "/projects/BAMovil_Website.jpg",
    demoURL: "https://www.buenosairesmovil.com.ar",
  },
  {
    id: "dr-luciano-ruggeri",
    translationKey: "drluciano",
    category: "client",
    featured: true,
    domain: "drlucianoruggeri.com.ar",
    locationBadge: "Palermo, CABA · Healthcare",
    tags: ["React", "TailwindCSS", "Local SEO", "WhatsApp Flow"],
    image: "/projects/drlucianoruggeri.png",
    demoURL: "https://www.drlucianoruggeri.com.ar/",
  },
  {
    id: "ai-website-builder",
    translationKey: "aiBuilder",
    category: "fullstack",
    featured: false,
    tags: ["React", "TypeScript", "Node.js", "AI", "Vite"],
    image: "/projects/ai-site-builder.png",
    demoURL: "https://webbuilderproai.netlify.app",
    githubURL: "https://github.com/rodriberdo96/AI-Site-Builder",
  },
  {
    id: "ecommerce-fullstack",
    translationKey: "ecommerce",
    category: "fullstack",
    featured: false,
    tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    image: "/projects/food_del_webapp.png",
    githubURL: "https://github.com/rodriberdo96/Food_Delivery_App",
    demoURL: "https://fooddelapprodri.netlify.app/",
  },
  {
    id: "interior-design-portfolio",
    translationKey: "interior",
    category: "client",
    featured: false,
    tags: ["Squarespace", "Web Design", "Responsive UX"],
    image: "/projects/HaksInterior.png",
    demoURL: "https://www.hakz.ae/",
  },
  {
    id: "ai-real-estate-chatbot",
    translationKey: "chatbot",
    category: "automation",
    featured: false,
    tags: ["Make.com", "WhatsApp", "Webhooks", "REST APIs", "AI"],
    demoURL: "https://us2.make.com/public/shared-scenario/T7ggng2IDBn/chatbot-inmobiliario",
  },
  {
    id: "ai-agent-tools-platform",
    translationKey: "agent",
    category: "automation",
    featured: false,
    tags: ["Relevance AI", "AI Agents", "Tool Integrations"],
    image: "/projects/Landing2.png",
    demoURL:
      "https://app.relevanceai.com/agents/bcbe5a/2c70d50e-b1ad-43b7-8e2f-553133c54366/8fd583db-993b-4e5a-bda0-bea5ebae9c63/embed-chat?hide_tool_steps=false&hide_file_uploads=false&hide_conversation_list=false&bubble_style=agent&primary_color=%23685FFF&bubble_icon=pd%2Fchat&input_placeholder_text=Type+your+message...&hide_logo=false&hide_description=false",
  },
  {
    id: "api-backend-ecommerce",
    translationKey: "backend",
    category: "fullstack",
    featured: false,
    tags: ["Node.js", "Express", "MongoDB", "JWT", "REST APIs"],
    image: "/projects/System_Course.png",
    githubURL: "https://github.com/rodriberdo96/Food_Delivery_App",
  },
  {
    id: "monorepo-ecommerce",
    translationKey: "monorepo",
    category: "fullstack",
    featured: false,
    tags: ["Monorepo", "React", "Node.js", "APIs"],
    image: "/projects/HousinLanding3.png",
    githubURL: "https://github.com/rodriberdo96",
  },
];
