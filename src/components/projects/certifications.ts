import EFSET from "../../assets/images/efset.webp"
import CS from "../../assets/images/foundationalCS.webp"
import Web from "../../assets/images/responsiveWeb.webp"
import FrontEnd from "../../assets/images/frontEnd.webp"
import B1English from "../../assets/images/b1English.webp"
import AprendeSQL from "../../assets/images/aprendeSQL.webp"
import Claude101 from "../../assets/images/claude101.webp"

// Las primeras se ven siempre; el resto, al pulsar «Ver todas»
export const featuredCount = 3

export interface Certification {
  id: number
  title: string
  issuer: string
  date: string
  category: string
  img: string
  link: string
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp",
    date: "2025",
    category: "Backend",
    img: CS,
    link: "https://www.freecodecamp.org/certification/Brianmichel/foundational-c-sharp-with-microsoft",
  },
  {
    id: 2,
    title: "Front End Development Libraries",
    issuer: "freeCodeCamp",
    date: "2025",
    category: "Frontend",
    img: FrontEnd,
    link: "https://www.freecodecamp.org/certification/brianmichel/front-end-development-libraries",
  },
  {
    id: 3,
    title: "EF SET English Certificate — C1 Advanced",
    issuer: "EF SET",
    date: "2024",
    category: "Idioma",
    img: EFSET,
    link: "https://cert.efset.org/VQfdLP",
  },
  {
    id: 4,
    title: "Aprende SQL",
    issuer: "midudev",
    date: "2026",
    category: "Backend",
    img: AprendeSQL,
    link: "https://certificados.midudev.com/8b81e76d-6d2b-4544-b93e-de947f6b80e6.pdf",
  },
  {
    id: 5,
    title: "Claude 101",
    issuer: "Anthropic",
    date: "2026",
    category: "IA",
    img: Claude101,
    link: "https://academy.claude.com/verify/69905b70058fc16ce585cb08a92d86da",
  },
  {
    id: 6,
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "2025",
    category: "Frontend",
    img: Web,
    link: "https://www.freecodecamp.org/certification/Brianmichel/responsive-web-design",
  },
  {
    id: 7,
    title: "B1 English for Developers",
    issuer: "freeCodeCamp",
    date: "2026",
    category: "Idioma",
    img: B1English,
    link: "https://www.freecodecamp.org/certification/brianmichel/b1-english-for-developers",
  },
]
