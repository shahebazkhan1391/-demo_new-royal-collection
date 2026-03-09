export type Product = {
    id: string;
    name: string;
    category: "Jeans" | "Shirts" | "T-Shirts";
    price: number;
    sizes: string[];
    image: string;
    description: string;
};

export const products: Product[] = [
    {
        id: "j1",
        name: "Slim Fit Blue Jeans",
        category: "Jeans",
        price: 1499,
        sizes: ["30", "32", "34", "36"],
        image: "https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8amVhbnN8ZW58MHx8fHwxNzczMDY0MzUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Premium slim fit blue jeans designed for maximum comfort and modern style. Features durable denim, perfect stitching, and a clean finish."
    },
    {
        id: "j2",
        name: "Classic Denim Jeans",
        category: "Jeans",
        price: 1299,
        sizes: ["30", "32", "34", "36"],
        image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8amVhbnN8ZW58MHx8fHwxNzczMDY0MzUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "The timeless classic denim jeans for everyday wear. A relaxed straight fit that offers great movement."
    },
    {
        id: "j3",
        name: "Black Street Jeans",
        category: "Jeans",
        price: 1599,
        sizes: ["28", "30", "32", "34"],
        image: "https://images.unsplash.com/photo-1637069585336-827b298fe84a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8amVhbnN8ZW58MHx8fHwxNzczMDY0MzUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Edgy black street style jeans. Features a slightly tapered fit and soft, high-quality washed denim."
    },
    {
        id: "s1",
        name: "Casual Cotton Shirt",
        category: "Shirts",
        price: 999,
        sizes: ["S", "M", "L", "XL"],
        image: "https://plus.unsplash.com/premium_photo-1678218594563-9fe0d16c6838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8c2hpcnR8ZW58MHx8fHwxNzczMDY0NDE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Breathable cotton casual shirt suitable for any day out. Lightweight and easy to iron."
    },
    {
        id: "s2",
        name: "Blue Check Shirt",
        category: "Shirts",
        price: 1099,
        sizes: ["M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8c2hpcnR8ZW58MHx8fHwxNzczMDY0NDE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Classic blue checkered pattern that looks great tucked or untucked. A staple for both casual and semi-formal looks."
    },
    {
        id: "s3",
        name: "Formal White Shirt",
        category: "Shirts",
        price: 1199,
        sizes: ["M", "L", "XL", "XXL"],
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8c2hpcnR8ZW58MHx8fHwxNzczMDY0NDE1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Crisp, elegant formal white shirt. Engineered to resist wrinkles and keep you looking sharp all day."
    },
    {
        id: "t1",
        name: "Oversized Street T-Shirt",
        category: "T-Shirts",
        price: 799,
        sizes: ["M", "L", "XL"],
        image: "https://plus.unsplash.com/premium_photo-1673356302067-aac3b545a362?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MXx8dHNoaXJ0fGVufDB8fHx8MTc3MzA2NDQxOHww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Heavyweight drop-shoulder oversized t-shirt for an elite streetwear look. Super soft and incredibly durable."
    },
    {
        id: "t2",
        name: "Classic White Tee",
        category: "T-Shirts",
        price: 599,
        sizes: ["S", "M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8dHNoaXJ0fGVufDB8fHx8MTc3MzA2NDQxOHww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "The perfect everyday white crewneck tee. Tailored to fit excellently around the arms and chest."
    },
    {
        id: "t3",
        name: "Graphic Print T-Shirt",
        category: "T-Shirts",
        price: 899,
        sizes: ["M", "L", "XL"],
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8M3x8dHNoaXJ0fGVufDB8fHx8MTc3MzA2NDQxOHww&ixlib=rb-4.1.0&q=80&w=1080",
        description: "Stand out with this unique graphic print. Made from premium combed cotton to ensure the print lasts without fading."
    }
];
