export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  title: string;
  price: string;
  description: string;
  defaultImage: ProductImage;
  hoverImage: ProductImage;
  loopImage?: ProductImage;
  thumbnails: ProductImage[];
}

export const products: Product[] = [
  {
    title: "柑橘抹茶茶饮",
    description: "清新的柑橘风味衬托出抹茶的醇厚茶香。",
    price: "¥16.99",
    defaultImage: { src: "/img/NewCanBack0001.jpg", alt: "柑橘抹茶茶饮" },
    hoverImage: {
      src: "https://raw.githubusercontent.com/MadarcSport/pulsius/79342eb31f1fd31d15931c222c596182fd92254d/Can-pulsius-steam-001.gif",
      alt: "柑橘抹茶茶饮动画",
    },
    loopImage: { src: "/img/can-citrus-loop.webm", alt: "柑橘抹茶茶饮动画" },
    thumbnails: [
      { src: "/img/NewCanBack0001.jpg", alt: "柑橘抹茶茶饮" },
      { src: "/img/pulsius-citrus-lifestyle.png", alt: "柑橘抹茶茶饮生活场景" },
      {
        src: "/img/pulsius-citrus-white-splash.png",
        alt: "柑橘抹茶茶饮飞溅画面",
      },
    ],
  },
  {
    title: "菠萝姜黄茶",
    description: "香甜的菠萝与温和的姜黄香气相融合。",
    price: "¥17.99",
    defaultImage: { src: "/img/NewCanBack0002.jpg", alt: "菠萝姜黄茶" },
    hoverImage: {
      src: "/img/can-pineapple-anim001.gif",
      alt: "菠萝姜黄茶动画",
    },
    loopImage: { src: "/img/can-pineapple-loop.webm", alt: "菠萝姜黄茶动画" },
    thumbnails: [
      { src: "/img/NewCanBack0002.jpg", alt: "菠萝姜黄茶" },
      {
        src: "/img/pulsius-pineapple-turmeric-lifestyle.png",
        alt: "菠萝姜黄茶生活场景",
      },
      {
        src: "/img/pulsius-pineapple-turmeric-white-splash.png",
        alt: "菠萝姜黄茶飞溅画面",
      },
    ],
  },
  {
    title: "芒果生姜茶",
    description: "多汁芒果的甜美过后，留下温暖的生姜余韵。",
    price: "¥19.99",
    defaultImage: { src: "/img/NewCanBack0003.jpg", alt: "芒果生姜茶" },
    hoverImage: { src: "/img/can-mango-anim01.gif", alt: "芒果生姜茶动画" },
    loopImage: { src: "/img/can-mango-loop.webm", alt: "芒果生姜茶动画" },
    thumbnails: [
      { src: "/img/NewCanBack0003.jpg", alt: "芒果生姜茶" },
      {
        src: "/img/pulsius-mango-ginger-lifestyle.png",
        alt: "芒果生姜茶生活场景",
      },
      {
        src: "/img/pulsius-mango-ginger-white-splash.png",
        alt: "芒果生姜茶飞溅画面",
      },
    ],
  },
];
