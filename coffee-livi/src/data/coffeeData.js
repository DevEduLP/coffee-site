import coffee1 from '../assets/coffee-1.png'
import coffee2 from '../assets/coffee-2.png'
import coffee3 from '../assets/coffee-3.png'
import coffee4 from '../assets/coffee-4.png'
import badge1 from '../assets/badge 1.png'
import bestprice from '../assets/best-price 1.png'
import coffeebeans from '../assets/coffee-beans 1.png'
import coffeecup from '../assets/coffee-cup 1.png'

export const coffeeMenu = [
  {
    id: 1,
    name: "Cappuccino",
    ratio: "Café 50% | Leite 50%",
    price: 14.9,
    image: coffee1,
  },
  {
    id: 2,
    name: "Chai Latte",
    ratio: "Chai 50% | Leite 50%",
    price: 16.5,
    image: coffee2,
  },
  {
    id: 3,
    name: "Macchiato",
    ratio: "Café 70% | Leite 30%",
    price: 13.9,
    image: coffee3,
  },
  {
    id: 4,
    name: "Espresso",
    ratio: "Café 100% | Intenso",
    price: 9.9,
    image: coffee4,
  },
];

export const featuresData = [
  {
    id: 1,
    title: "Grãos Selecionados",
    description: "Grãos especiais escolhidos a dedo para um sabor marcante.",
    icon: coffeebeans,
  },
  {
    id: 2,
    title: "Alta Qualidade",
    description: "Torra artesanal e preparo cuidadoso em cada xícara.",
    icon: badge1,
  },
  {
    id: 3,
    title: "Extraordinário",
    description: "Um aroma e experiência diferentes de tudo que você já provou.",
    icon: coffeecup,
  },
  {
    id: 4,
    title: "Preço Justo",
    description: "Cafés especiais com valores acessíveis para o seu dia a dia.",
    icon: bestprice,
  },
];

export const testimonialsData = [
  {
    id: 1,
    name: "Jonny Thomas",
    role: "Gerente de Projetos",
    text: "O café da Bean Scene virou parte da minha rotina. O aroma, o equilíbrio da torra e o atendimento impecável fazem toda a diferença logo pela manhã.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: 2,
    name: "Mariana Silva",
    role: "Designer UI/UX",
    text: "Sempre peço o Cappuccino e o Chai Latte. Chegam sempre quentinhos e com uma apresentação linda. É o meu lugar favorito para trabalhar.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: 3,
    name: "Lucas Ferreira",
    role: "Desenvolvedor Front-end",
    text: "Para quem passa o dia codando, um bom Espresso faz milagres. A qualidade dos grãos realmente se destaca em relação às cafeterias comuns.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  },
];