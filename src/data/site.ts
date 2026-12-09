import {
  Activity,
  Anchor,
  Bandage,
  Braces,
  Crown,
  Layers,
  ShieldPlus,
  Sun,
  ToothbrushSparkles,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";

export const PHONE_DISPLAY = "(31) 97241-8790";
export const WHATSAPP_NUMBER = "5531972418790";

export const ADDRESS = {
  street: "Rua José Brandão, 315, Sala 403",
  building: "Edifício Centro Empresarial Geraldo Mansur",
  district: "Barreiro, Belo Horizonte/MG",
  cep: "CEP: 30640-020",
};

export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    "Rua José Brandão, 315, Sala 403, Edifício Centro Empresarial Geraldo Mansur, Barreiro, Belo Horizonte/MG, 30640-020",
  ) +
  "&output=embed";

export const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(
    "Rua José Brandão, 315, Barreiro, Belo Horizonte/MG, 30640-020",
  );

/** Monta link de WhatsApp com mensagem pré-preenchida. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WA_DEFAULT = waLink(
  "Olá, Dra. Juliana! Gostaria de agendar uma consulta.",
);

export type Treatment = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
};

export const TREATMENTS: Treatment[] = [
  {
    title: "Limpeza dental",
    description:
      "Remove tártaro e placa bacteriana, ajuda a prevenir cáries e doenças gengivais e mantém o hálito saudável.",
    icon: ToothbrushSparkles,
    image: "/images/limpeza.jpg",
    imageAlt: "Dentista realizando limpeza dental em paciente no consultório",
  },
  {
    title: "Clareamento dental",
    description:
      "Clareia os dentes de forma segura, devolvendo luminosidade ao sorriso com avaliação individualizada.",
    icon: Sun,
    image: "/images/clareamento.jpg",
    imageAlt: "Close do sorriso de uma mulher com dentes claros e saudáveis",
  },
  {
    title: "Tratamento de canal",
    description:
      "Alivia a dor e preserva o dente natural, tratando a infecção no interior da raiz com técnica precisa.",
    icon: Activity,
    image: "/images/tratamento-canal.jpg",
    imageAlt: "Imagem panorâmica dos dentes exibida em monitor no consultório odontológico",
  },
  {
    title: "Ortodontia",
    description:
      "Corrige o alinhamento dos dentes e da mordida para um sorriso harmônico e uma mastigação saudável.",
    icon: Braces,
    image: "/images/ortodontia.jpg",
    imageAlt: "Pessoa posicionando um alinhador transparente nos dentes",
  },
  {
    title: "Implantes dentários",
    description:
      "Substitui dentes perdidos devolvendo função, estética e confiança ao sorrir, com planejamento individualizado.",
    icon: Anchor,
    image: "/images/implantes.jpg",
    imageAlt: "Dentista analisando radiografias dentárias para planejamento de implantes",
  },
  {
    title: "Próteses dentárias",
    description:
      "Reabilita a mastigação e a estética do sorriso com soluções sob medida para cada necessidade.",
    icon: Crown,
    image: "/images/proteses.jpg",
    imageAlt: "Dentista atendendo um paciente idoso no consultório",
  },
  {
    title: "Facetas dentárias",
    description:
      "Lâminas finas aplicadas sobre os dentes para melhorar forma, cor e pequenas imperfeições do sorriso.",
    icon: Layers,
    image: "/images/facetas.jpg",
    imageAlt: "Mulher sorrindo mostrando os dentes após tratamento com facetas",
  },
  {
    title: "Restaurações",
    description:
      "Recupera dentes atingidos pela cárie ou por fraturas, restaurando forma, função e estética natural.",
    icon: Bandage,
    image: "/images/restauracoes.jpg",
    imageAlt: "Dentista de jaleco restaurando o dente de uma paciente",
  },
  {
    title: "Tratamento periodontal",
    description:
      "Cuida das gengivas e das estruturas de suporte dos dentes, prevenindo problemas gengivais e a perda dentária.",
    icon: ShieldPlus,
    image: "/images/periodontal.jpg",
    imageAlt: "Profissionais de odontologia realizando tratamento periodontal em paciente",
  },
  {
    title: "Harmonização orofacial",
    description:
      "Procedimentos que equilibram as proporções do rosto e valorizam a harmonia natural do sorriso.",
    icon: WandSparkles,
    image: "/images/harmonizacao.jpg",
    imageAlt: "Procedimento estético facial sendo realizado em paciente",
  },
];

export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Localização", href: "#localizacao" },
  { label: "Contato", href: "#contato" },
];

export const MARQUEE_ITEMS = [
  "Saúde bucal",
  "Clareamento dental",
  "Ortodontia",
  "Implantes",
  "Estética do sorriso",
  "Prevenção",
];
