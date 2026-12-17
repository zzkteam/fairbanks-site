import { Heart, Scale, Shield, Users } from "lucide-react";

/** Conteúdo da página Sobre, compartilhado entre /sobre e os protótipos em /lab/sobre. */
export const commissions = [
  "Comissão Especial da Advocacia de Família e Sucessões",
  "Comissão de Soluções Consensuais de Conflitos",
  "Comissão Especial de Direito Notarial e Registros Públicos",
  "Comissão Permanente de Mulheres Advogadas",
  "Comissão Especial do Acadêmico e da Acadêmica de Direito",
];

export const trajectory = [
  { label: "Formação", title: "Direito e Filosofia", text: "Graduada em Direito e em Filosofia, base que une técnica jurídica e reflexão sobre as pessoas por trás de cada processo." },
  { label: "Doutorado", title: "PUC-SP", text: "Doutora pela Pontifícia Universidade Católica de São Paulo, uma das principais escolas de Direito do país." },
  { label: "Advocacia", title: "Mais de 20 anos em família e sucessões", text: "Inventários, divórcios e partilhas, guarda, convivência e alimentos, com prioridade para a mediação e a via extrajudicial." },
  { label: "Pesquisa", title: "Pós-doutorado em Educação (Unifesp)", text: "Pesquisa sobre a universidade, o acesso e a permanência de estudantes e o direito educacional, com publicações na área." },
  { label: "Instituição", title: "Cinco comissões da OAB/SP", text: "Participação ativa em comissões de família e sucessões, soluções consensuais, direito notarial, mulheres advogadas e acadêmicos." },
  { label: "Imprensa", title: "Rádio, jornal e publicações", text: "Participação no Jornal Nova Manhã (Nova Brasil), livro com o Sindpesp e publicações acadêmicas." },
];

export const values = [
  { icon: Heart, title: "Escuta", text: "Divórcio, guarda e inventário tocam o emocional. Ouvimos antes de propor qualquer caminho." },
  { icon: Scale, title: "Estratégia", text: "Cada decisão é tomada com o mapa completo: alternativas, prazos, custos e riscos explicados em linguagem clara." },
  { icon: Users, title: "Presença", text: "A advogada conduz o caso pessoalmente e mantém o cliente informado em cada etapa." },
  { icon: Shield, title: "Sigilo e transparência", text: "Tudo o que é tratado fica protegido pelo sigilo profissional. Honorários combinados por escrito, antes de começar." },
];

export const profiles = [
  "Casais que vão casar ou formalizar união estável e querem definir o regime de bens.",
  "Pessoas em processo de separação, com ou sem filhos, que preferem resolver por acordo.",
  "Mães e pais que precisam regulamentar guarda, convivência ou pensão alimentícia.",
  "Famílias que perderam alguém e precisam fazer o inventário com rapidez e segurança.",
  "Quem deseja planejar a sucessão do patrimônio em vida, com testamento, doações ou holding.",
  "Compradores, vendedores e proprietários de imóveis, inclusive em leilões e locações.",
  "Estudantes, famílias e instituições com conflitos ligados ao direito à educação.",
];

export const sobreCrumbs = [{ name: "Início", path: "/" }, { name: "Sobre" }];

export const sobreQuote =
  "A técnica jurídica deve sustentar decisões delicadas com transparência, serenidade e estratégia.";
