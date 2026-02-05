import React, { createContext, useState } from "react";

export const ProductContext = createContext();

function Product_context({ children }) {
 const [products, set_products] = useState([
    { id: 1, name: "Floral Summer Top", image: "/all_images/1.png", price: 100, description: "Soft cotton floral top perfect for summer days. Breathable and stylish for everyday wear. Pairs beautifully with jeans or skirts.", qty: 1 },
    { id: 2, name: "Elegant Maxi Dress", image: "/all_images/2.png", price: 200, description: "A flowy maxi dress designed with delicate prints. Perfect for brunches and evening walks. Comfortable fabric with a flattering fit.", qty: 1 },
    { id: 3, name: "Denim Skirt", image: "/all_images/3.png", price: 300, description: "Classic blue denim skirt with a front slit. Versatile and trendy for casual outings. Easy to pair with any crop top or tee.", qty: 1 },
    { id: 4, name: "Lace Crop Top", image: "/all_images/4.png", price: 400, description: "Stylish lace crop top with detailed embroidery. Adds charm to your festive look. Perfect for parties or casual dates.", qty: 1 },
    { id: 5, name: "Printed Long Skirt", image: "/all_images/5.png", price: 500, description: "Boho-style long skirt with vibrant prints. Light, flowy, and perfect for summer vibes. Match it with a plain white top for a chic look.", qty: 1 },
    { id: 6, name: "Casual Tank Top", image: "/all_images/6.png", price: 600, description: "Soft cotton tank top for daily wear. Keeps you cool and comfortable all day. Ideal for pairing with jeans or shorts.", qty: 1 },
    { id: 7, name: "Evening Gown", image: "/all_images/7.png", price: 700, description: "Graceful evening gown made of satin fabric. Elegant fit that enhances your look. Ideal for parties or special events.", qty: 1 },
    { id: 8, name: "Floral Wrap Dress", image: "/all_images/8.png", price: 800, description: "Beautiful wrap-style dress with soft florals. Lightweight and flowy for any occasion. Gives a romantic summer vibe.", qty: 1 },
    { id: 9, name: "Cotton Midi Skirt", image: "/all_images/9.png", price: 900, description: "Comfortable midi skirt in cotton fabric. Perfect for office or casual outings. Looks great with tucked-in shirts.", qty: 1 },
    { id: 10, name: "Off-Shoulder Top", image: "/all_images/10.png", price: 1000, description: "Trendy off-shoulder top with elastic neckline. Adds elegance with minimal effort. Great for brunch and outings.", qty: 1 },
    { id: 11, name: "Polka Dot Dress", image: "/all_images/11.png", price: 1100, description: "Retro polka dot dress with a modern touch. Light, airy, and comfortable fabric. Perfect for day dates and vacations.", qty: 1 },
    { id: 12, name: "High-Waist Skirt", image: "/all_images/12.png", price: 1200, description: "Chic high-waist skirt with side zipper. Designed to enhance your waistline. Pair it with fitted tops for a sleek look.", qty: 1 },
    { id: 13, name: "Ruffled Maxi Dress", image: "/all_images/13.jpg", price: 1300, description: "Ruffled layers give this maxi a dreamy feel. Soft fabric ensures comfort all day. Ideal for evening dinners or beach walks.", qty: 1 },
    { id: 14, name: "Casual Printed Top", image: "/all_images/14.png", price: 1400, description: "Trendy printed top with relaxed fit. Breathable cotton for hot weather. Best for casual office or daily wear.", qty: 1 },
    { id: 15, name: "Party Skater Dress", image: "/all_images/15.png", price: 1500, description: "Fun and flirty skater dress for parties. Smooth fabric with a twirl-worthy flare. Makes you stand out effortlessly.", qty: 1 },
    { id: 16, name: "Bohemian Maxi", image: "/all_images/16.png", price: 1600, description: "Inspired by boho-chic style. Features earthy tones and detailed prints. Perfect for holidays or casual getaways.", qty: 1 },
    { id: 17, name: "Pleated Mini Skirt", image: "/all_images/17.png", price: 1700, description: "Trendy pleated mini skirt with soft lining. Lightweight and youthful in design. Easy to style with crop tops.", qty: 1 },
    { id: 18, name: "Knotted Crop Top", image: "/all_images/18.png", price: 1800, description: "Stylish knotted crop top with bold prints. Adds a modern edge to your outfit. Ideal for summer fashion looks.", qty: 1 },
    { id: 19, name: "Silk Evening Dress", image: "/all_images/19.png", price: 1900, description: "Luxurious silk dress that drapes beautifully. Soft sheen adds a premium feel. Perfect for dinner parties or dates.", qty: 1 },
    { id: 20, name: "Casual Shirt Dress", image: "/all_images/20.png", price: 2000, description: "Relaxed-fit shirt dress in cotton. Effortless style for daily wear. Combine with sneakers for a trendy look.", qty: 1 },
    { id: 21, name: "Floral Skirt", image: "/all_images/21.png", price: 2100, description: "Bright floral skirt with a breezy fit. Soft elastic waistband for comfort. Perfect for picnics and weekend wear.", qty: 1 },
    { id: 22, name: "Sequin Party Top", image: "/all_images/22.png", price: 2200, description: "Shiny sequin top to glam up your night. Soft inner lining ensures comfort. Pairs perfectly with black jeans.", qty: 1 },
    { id: 23, name: "A-Line Midi Dress", image: "/all_images/23.png", price: 2300, description: "Elegant A-line silhouette for a flattering shape. Made with premium fabric for comfort. Ideal for semi-formal events.", qty: 1 },
    { id: 24, name: "Fitted Pencil Skirt", image: "/all_images/24.png", price: 2400, description: "Smart pencil skirt for professional looks. Stretchable material offers a perfect fit. Great choice for office wear.", qty: 1 },
    { id: 25, name: "V-Neck Blouse", image: "/all_images/25.png", price: 2500, description: "Lightweight V-neck blouse with puff sleeves. Gives a soft and elegant appeal. Suitable for office and casual wear.", qty: 1 },
    { id: 26, name: "Summer Maxi", image: "/all_images/26.png", price: 2600, description: "Flowy maxi dress with tropical prints. Designed for comfort and style. Ideal for beach vacations or summer days.", qty: 1 },
    { id: 27, name: "Layered Short Dress", image: "/all_images/27.png", price: 2700, description: "Cute layered dress for a playful look. Soft polyester fabric for light movement. Perfect for parties or outings.", qty: 1 },
    { id: 28, name: "Striped Crop Top", image: "/all_images/28.png", price: 2800, description: "Trendy striped top with stretch fabric. Offers a snug yet comfy fit. Perfect for casual outings and day wear.", qty: 1 },
    { id: 29, name: "Satin Skirt", image: "/all_images/29.png", price: 2900, description: "Elegant satin skirt that flows naturally. Adds grace and shine to your outfit. Perfect for dinner or night events.", qty: 1 },
    { id: 30, name: "Printed Maxi", image: "/all_images/30.png", price: 3000, description: "Beautiful printed maxi with soft lining. Designed for modern feminine look. Ideal for vacations and evening wear.", qty: 1 },
    { id: 31, name: "Crop Blouse", image: "/all_images/31.png", price: 3100, description: "Trendy crop blouse with puff sleeves. Light material keeps it airy and soft. Perfect for pairing with skirts or denims.", qty: 1 },
    { id: 32, name: "Casual Tunic Dress", image: "/all_images/32.png", price: 3200, description: "Simple tunic-style dress with relaxed fit. Great for daily errands and college. Made with breathable cotton fabric.", qty: 1 },
    { id: 33, name: "Party Maxi Gown", image: "/all_images/33.png", price: 3300, description: "Elegant gown with shimmer details. Comfortable yet classy for evening wear. Designed to make you stand out.", qty: 1 },
    { id: 35, name: "Pleated Long Skirt", image: "/all_images/35.png", price: 3500, description: "Graceful pleated skirt for every occasion. Made from light fabric that flows beautifully. Looks elegant with tucked-in tops.", qty: 1 },
    { id: 36, name: "Linen Summer Top", image: "/all_images/36.png", price: 3600, description: "Linen top perfect for warm weather. Simple yet stylish for effortless dressing. Soft pastel tones add charm.", qty: 1 },
    { id: 37, name: "Printed Wrap Skirt", image: "/all_images/37.png", price: 3700, description: "Stylish wrap skirt with bold floral prints. Adjustable tie-up waist for perfect fit. Ideal for casual brunches.", qty: 1 },
    { id: 38, name: "Embroidered Blouse", image: "/all_images/38.png", price: 3800, description: "Delicate embroidered blouse with soft lining. Lightweight fabric keeps you cool. Perfect for summer festivities.", qty: 1 },
    { id: 39, name: "Velvet Evening Dress", image: "/all_images/39.png", price: 3900, description: "Luxurious velvet texture for a rich feel. Perfect for special occasions. Smooth lining ensures all-day comfort.", qty: 1 },
    { id: 40, name: "Casual Flare Dress", image: "/all_images/40.png", price: 4000, description: "Flared design gives a girly touch. Soft cotton fabric for easy wear. Perfect for college or shopping days.", qty: 1 },
    { id: 41, name: "Layered Skirt", image: "/all_images/41.png", price: 4100, description: "Layered design adds volume and movement. Lightweight and trendy for daily wear. Looks great with crop tops.", qty: 1 },
    { id: 42, name: "Scoop Neck Top", image: "/all_images/42.png", price: 4200, description: "Scoop neck top for a chic look. Stretchable and comfy for all-day use. Matches easily with jeans or skirts.", qty: 1 },
    { id: 43, name: "Denim Dress", image: "/all_images/43.png", price: 4300, description: "Trendy denim dress with front buttons. Durable and stylish at once. Perfect blend of casual and modern.", qty: 1 },
    { id: 44, name: "Chiffon Maxi", image: "/all_images/44.png", price: 4400, description: "Elegant chiffon maxi with light texture. Smooth flow adds grace to your walk. Great for daytime gatherings.", qty: 1 },
    { id: 45, name: "One Shoulder Top", image: "/all_images/45.jpg", price: 4500, description: "Trendy one-shoulder top for party nights. Comfortable fit with bold design. Adds a stylish twist to your outfit.", qty: 1 },
    { id: 46, name: "Long Flared Skirt", image: "/all_images/46.png", price: 4600, description: "Flared maxi skirt with a boho vibe. Comfortable elastic waistline. Best for beach or casual outings.", qty: 1 },
    { id: 47, name: "Sequin Maxi Gown", image: "/all_images/47.jpg", price: 4700, description: "Gorgeous sequin gown for glamorous nights. Smooth satin lining for comfort. Designed for evening elegance.", qty: 1 },
    { id: 48, name: "Ribbed Crop Top", image: "/all_images/48.jpg", price: 4800, description: "Ribbed crop top with snug fit. Stretchable and soft for daily wear. Perfect for layering or solo styling.", qty: 1 },
    { id: 49, name: "Printed Maxi Skirt", image: "/all_images/49.jpg", price: 4900, description: "Colorful printed skirt with flowy feel. Light and easy for everyday use. Great with plain tops or camisoles.", qty: 1 },
    { id: 50, name: "Velvet Party Dress", image: "/all_images/50.jpg", price: 5000, description: "Soft velvet party dress with elegant neckline. Ideal for festive and evening looks. Adds sophistication and comfort.", qty: 1 },
    { id: 51, name: "Polka Crop Top", image: "/all_images/51.jpg", price: 5100, description: "Cute polka dot crop top with frills. Fun, bright, and breathable fabric. Best for summer outings.", qty: 1 },
    { id: 52, name: "Boho Printed Dress", image: "/all_images/52.jpg", price: 5200, description: "Bohemian printed dress with airy fabric. Full-length with relaxed fit. Perfect for vacations and road trips.", qty: 1 },
    { id: 53, name: "Net Lace Gown", image: "/all_images/53.jpg", price: 5300, description: "Beautiful lace gown with net detailing. Elegant and light for evening events. Gives a princess-like charm.", qty: 1 },
  ]);

  const transitional_products=[
    {id:1,name:"Product 1",image:"/trans_images/1.png",price:100,description:"Product 1"},
    {id:2,name:"Product 2",image:"/trans_images/2.png",price:200,description:"Product 2"},
    {id:3,name:"Product 3",image:"/trans_images/3.png",price:300,description:"Product 3"},
    {id:4,name:"Product 4",image:"/trans_images/4.jpg",price:400,description:"Product 4"},
    
   ]

   const online_exclusive_products=[
    {id:1,name:"Product 1",image:"/online_exclusive2/1.png",price:100,description:"Product 1"},
    {id:2,name:"Product 2",image:"/online_exclusive2/2.jpg",price:200,description:"Product 2"},
    {id:3,name:"Product 3",image:"/online_exclusive2/3.jpg",price:300,description:"Product 3"},
    {id:4,name:"Product 4",image:"/online_exclusive2/4.jpg",price:400,description:"Product 4"},
    
   ]

  const [sortOrder, setSortOrder] = useState("default");
  const [priceFilter, setPriceFilter] = useState(null);

  // Sorting logic (same as before)
  function sortByPrice(order) {
    let sorted = [...products];
    if (order === "asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (order === "desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted = [...products];
    }
    set_products(sorted);
    setSortOrder(order);
  }

  // Price filtering logic
  function filterByPrice(limit) {
    // limit = 200, 500, 600, etc.
    if (!limit) {
      setPriceFilter(null);
    } else {
      setPriceFilter(limit);
    }
  }

  // Derived products after filter
  const filteredProducts = priceFilter
    ? products.filter((p) => p.price < priceFilter)
    : products;

  return (
    <ProductContext.Provider
      value={{
        products: filteredProducts, 
        sortByPrice,
        sortOrder,
        filterByPrice,
        priceFilter,
        transitional_products,
        online_exclusive_products,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default Product_context;
