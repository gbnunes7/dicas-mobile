import { OnboardingItem } from "@/src/types/onboarding";

const onboardingData: OnboardingItem[] = [
  {
    id: 1,
    title: "OLÁ!",
    description:
      "Bem-vindo ao DICAS GRANDE TIJUCA, o app que conecta você aos melhores lugares da Grande Tijuca com ofertas e cupons exclusivos! Descubra o que há de melhor e economize com a gente. Vamos nessa?",
    image: require("../../../assets/images/banner-1.jpeg"),
    type: "onboarding",
  },
  {
    id: 2,
    title: "APROVEITE DESCONTOS EXCLUSIVOS",
    description:
      "Nosso clube oferece cupons e promoções para os melhores estabelecimentos da Grande Tijuca. Prepare-se para economizar e curtir o melhor da região com vantagens exclusivas!",
    image: require("../../../assets/images/banner-2.jpeg"),
    type: "onboarding",
  },
  {
    id: 3,
    title: "GUIA COMPLETO DA REGIÃO",
    description:
      "Descubra passeios imperdíveis, lugares incríveis e experiências locais para todos os gostos. E o melhor: tudo com descontos especiais! Junte-se a nós e explore a Grande Tijuca como nunca antes.",
    image: require("../../../assets/images/banner-3.png"),
    type: "onboarding",
  },
  {
    id: 4,
    title: "BEM-VINDO AO DICAS GRANDE TIJUCA!",
    description: "",
    image: require("../../../assets/images/banner-1.jpeg"),
    type: "welcome",
  },
];

export default onboardingData;