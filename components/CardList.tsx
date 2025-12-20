'use client'
import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularContent = [
  {
    id: 1,
    name: "Adidas CoreFit T-Shirt",
    shortDescription:
      "Lightweight athletic t-shirt designed for daily training and comfort.",
    description:
      "The Adidas CoreFit T-Shirt is made from breathable cotton blend fabric with moisture-wicking technology to keep you dry during workouts. Designed with a regular fit, it provides both flexibility and comfort for everyday wear or gym sessions.",
    price: 39.9,
    sizes: ["s", "m", "l", "xl", "xxl"],
    colors: ["gray", "purple", "green"],
    images: {
      gray: "/products/1g.png",
      purple: "/products/1p.png",
      green: "/products/1gr.png",
    },
  },
  {
    id: 2,
    name: "Puma Ultra Warm Zip",
    shortDescription:
      "Soft fleece zip-up jacket for warmth and comfort in cool weather.",
    description:
      "The Puma Ultra Warm Zip is built with insulating fleece fabric and a high collar design to trap warmth. Perfect for outdoor runs or casual layering, it offers a stylish look while keeping you cozy in colder conditions.",
    price: 59.9,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "green"],
    images: { gray: "/products/2g.png", green: "/products/2gr.png" },
  },
  {
    id: 3,
    name: "Nike Air Essentials Pullover",
    shortDescription:
      "Classic pullover hoodie with soft cotton blend and streetwear style.",
    description:
      "The Nike Air Essentials Pullover delivers casual comfort with a soft interior lining and ribbed cuffs. Its versatile design makes it ideal for lounging, training, or pairing with jeans for a modern street look.",
    price: 69.9,
    sizes: ["s", "m", "l"],
    colors: ["green", "blue", "black"],
    images: {
      green: "/products/3gr.png",
      blue: "/products/3b.png",
      black: "/products/3bl.png",
    },
  },
  {
    id: 4,
    name: "Nike Dri Flex T-Shirt",
    shortDescription:
      "Moisture-wicking training t-shirt for performance and mobility.",
    description:
      "Stay dry and comfortable with the Nike Dri Flex T-Shirt. Built with Nike’s Dri-FIT fabric, it pulls sweat away from the skin while offering a natural stretch for unrestricted movement during workouts.",
    price: 29.9,
    sizes: ["s", "m", "l"],
    colors: ["white", "pink"],
    images: { white: "/products/4w.png", pink: "/products/4p.png" },
  },
  {
    id: 5,
    name: "Under Armour StormFleece",
    shortDescription:
      "Weather-resistant fleece jacket designed for outdoor training.",
    description:
      "The Under Armour StormFleece combines lightweight warmth with water-resistant technology, making it suitable for chilly mornings and unpredictable weather. Its durable build ensures comfort and protection wherever you go.",
    price: 49.9,
    sizes: ["s", "m", "l"],
    colors: ["red", "orange", "black"],
    images: {
      red: "/products/5r.png",
      orange: "/products/5o.png",
      black: "/products/5bl.png",
    },
  },
];
const latestTransactions = [
  {
    id: 1,
    title: "Order Payment",
    badge: "John Doe",
    image:
      "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=800",
    count: 1400,
  },
  {
    id: 2,
    title: "Payment for Services",
    badge: "Jane Smith",
    image:
      "https://images.pexels.com/photos/4969918/pexels-photo-4969918.jpeg?auto=compress&cs=tinysrgb&w=800",
    count: 2100,
  },
  {
    id: 3,
    title: "Order Payment",
    badge: "Michael Johnson",
    image:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800",
    count: 1300,
  },
  {
    id: 4,
    title: "Payment for Services",
    badge: "Lily Adams",
    image:
      "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=800",
    count: 2500,
  },
  {
    id: 5,
    title: "Order Payment",
    badge: "Sam Brown",
    image:
      "https://images.pexels.com/photos/1680175/pexels-photo-1680175.jpeg?auto=compress&cs=tinysrgb&w=800",
    count: 1400,
  },
];
const CardList = ({title} :{title :string}) => {
  
  return (
    <div className="">
          <h1 className="text-lg font-medium mb-6">{title}</h1>
          <div className="flex flex-col gap-4">
          {title ==='Popular Content' ? popularContent.map(product=>(
              <Card key={product.id}  className="flex-row products-center  justify-between  p-2">
                <div className="relative w-12 h-12 rounded overflow-hidden ">
                  <Image src={Object.values(product.images)[0]} alt={product.name} fill className="object-cover"/>
                </div>
                <CardContent className="p-0 flex-1 "  >
                  <CardTitle className="text-xs font-medium">
                    {product.name}
                  </CardTitle>
                </CardContent>
                  <CardFooter className=" px-0 pr-1">${product.price.toFixed(2)}K</CardFooter>
              </Card>
            )) : latestTransactions.map(item=>(
              <Card key={item.id}  className="flex-row items-center  justify-between  p-2">
                <div className="relative w-12 h-12 rounded overflow-hidden ">
                  <Image src={item.image} alt={item.title} fill className="object-cover"/>
                </div>
                <CardContent className="p-0 flex-1 "  >
                  <CardTitle className="text-xs font-medium">
                    {item.title}
                  </CardTitle>
                    <Badge variant='secondary'>{item.badge}</Badge>
                </CardContent>
                  <CardFooter className=" px-0 pr-1">{item.count /1000}K</CardFooter>
              </Card>
            ))}
        </div>
    </div>
  );
}

export default CardList;
