// Mock data for NGOs
export const featuredNgos = [
  {
    id: "clean-water-initiative",
    name: "Clean Water Initiative",
    description: "Providing clean and safe drinking water to communities in need around the world.",
    category: "Health",
    image: "/placeholder.svg?height=300&width=500",
    goal: 500000,
    raised: 325000,
    location: "Global",
  },
  {
    id: "education-for-all",
    name: "Education For All",
    description: "Working to ensure every child has access to quality education regardless of their background.",
    category: "Education",
    image: "/placeholder.svg?height=300&width=500",
    goal: 750000,
    raised: 420000,
    location: "Africa, Asia",
  },
  {
    id: "green-earth-alliance",
    name: "Green Earth Alliance",
    description: "Protecting our planet through conservation efforts, reforestation, and sustainable practices.",
    category: "Environment",
    image: "/placeholder.svg?height=300&width=500",
    goal: 350000,
    raised: 210000,
    location: "Global",
  },
]

//All the registered NGOs
export const allNgos = [
  ...featuredNgos,
  {
    id: "childrens-hope",
    name: "Children's Hope",
    description: "Supporting vulnerable children with healthcare, education, and protection services.",
    category: "Children",
    image: "/placeholder.svg?height=300&width=500",
    goal: 600000,
    raised: 380000,
    location: "South Asia",
  },
  {
    id: "disaster-relief-network",
    name: "Disaster Relief Network",
    description: "Providing immediate assistance to communities affected by natural disasters and conflicts.",
    category: "Humanitarian",
    image: "/placeholder.svg?height=300&width=500",
    goal: 1000000,
    raised: 750000,
    location: "Global",
  },
  {
    id: "womens-empowerment-fund",
    name: "Women's Empowerment Fund",
    description: "Empowering women through economic opportunities, education, and advocacy for gender equality.",
    category: "Women's Rights",
    image: "/placeholder.svg?height=300&width=500",
    goal: 450000,
    raised: 290000,
    location: "Africa, Middle East",
  },
  {
    id: "ocean-conservation-trust",
    name: "Ocean Conservation Trust",
    description: "Working to protect marine ecosystems and promote sustainable ocean management.",
    category: "Environment",
    image: "/placeholder.svg?height=300&width=500",
    goal: 400000,
    raised: 180000,
    location: "Global",
  },
  {
    id: "rural-healthcare-initiative",
    name: "Rural Healthcare Initiative",
    description: "Bringing essential healthcare services to underserved rural communities.",
    category: "Health",
    image: "/placeholder.svg?height=300&width=500",
    goal: 550000,
    raised: 320000,
    location: "Africa, South Asia",
  },
  {
    id: "tech-education-foundation",
    name: "Tech Education Foundation",
    description:
      "Bridging the digital divide by providing technology education and resources to underserved communities.",
    category: "Education",
    image: "/placeholder.svg?height=300&width=500",
    goal: 300000,
    raised: 190000,
    location: "Global",
  },
].map((ngo) => ({
  ...ngo,
  coverImage: `/placeholder.svg?height=600&width=1200`,
  founded: Math.floor(Math.random() * 20) + 1990,
  employees: Math.floor(Math.random() * 500) + 10,
  mission:
    "Our mission is to create lasting change in communities around the world through innovative solutions and partnerships.",
  about:
    "We are a dedicated team of professionals and volunteers working together to address the most pressing challenges facing our world today. Through our programs and initiatives, we aim to create sustainable impact and empower communities to build a better future.",
  headquarters: `${["New York", "London", "Geneva", "Nairobi", "Delhi", "Singapore"][Math.floor(Math.random() * 6)]}, ${
    ["USA", "UK", "Switzerland", "Kenya", "India", "Singapore"][Math.floor(Math.random() * 6)]
  }, ${["USA", "UK", "Switzerland", "Kenya", "India", "Singapore"][Math.floor(Math.random() * 6)]}`,
  email: `info@${ngo.id.replace(/-/g, "")}.org`,
  phone: `+1-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
  website: `https://www.${ngo.id.replace(/-/g, "")}.org`,
  socialMedia: {
    facebook: `https://facebook.com/${ngo.id}`,
    twitter: `https://twitter.com/${ngo.id}`,
    instagram: `https://instagram.com/${ngo.id}`,
  },
  approaches: [
    {
      title: "Community-Led Solutions",
      description: "We believe in empowering communities to lead their own development and create sustainable change.",
    },
    {
      title: "Innovative Partnerships",
      description: "We collaborate with diverse stakeholders to leverage resources and expertise for maximum impact.",
    },
    {
      title: "Evidence-Based Programs",
      description: "Our work is guided by research, data, and best practices to ensure effective interventions.",
    },
    {
      title: "Long-Term Sustainability",
      description: "We focus on creating lasting solutions that continue to benefit communities for generations.",
    },
  ],
  projects: [
    {
      title: `${ngo.name} Flagship Initiative`,
      description: `Our primary project addressing the core mission of ${ngo.name} with innovative approaches and community involvement.`,
      image: "/placeholder.svg?height=300&width=500",
      status: "Active",
      goal: Math.floor(Math.random() * 200000) + 100000,
      raised: Math.floor(Math.random() * 100000) + 50000,
    },
    {
      title: "Community Empowerment Program",
      description:
        "Building capacity within local communities to address their own challenges and create sustainable solutions.",
      image: "/placeholder.svg?height=300&width=500",
      status: "Active",
      goal: Math.floor(Math.random() * 100000) + 50000,
      raised: Math.floor(Math.random() * 50000) + 25000,
    },
    {
      title: "Research & Innovation Lab",
      description: "Developing and testing new approaches to address complex social and environmental challenges.",
      image: "/placeholder.svg?height=300&width=500",
      status: "Upcoming",
      goal: Math.floor(Math.random() * 150000) + 75000,
      raised: Math.floor(Math.random() * 30000) + 5000,
    },
  ],
  impact: {
    stats: [
      {
        value: `${Math.floor(Math.random() * 100) + 10}K+`,
        label: "People Helped",
      },
      {
        value: `${Math.floor(Math.random() * 50) + 5}`,
        label: "Countries Reached",
      },
      {
        value: `${Math.floor(Math.random() * 20) + 5}`,
        label: "Years of Impact",
      },
    ],
    stories: [
      {
        title: "Transforming Lives in Rural Communities",
        description: "How our programs have created lasting change for families and individuals in underserved areas.",
        image: "/placeholder.svg?height=300&width=500",
        person: "Maria Rodriguez",
        location: "Community Leader",
      },
      {
        title: "Building Resilience After Crisis",
        description: "Stories of recovery and renewal from communities that have faced significant challenges.",
        image: "/placeholder.svg?height=300&width=500",
        person: "James Ochieng",
        location: "Program Participant",
      },
    ],
  },
  updates: [
    {
      title: "Annual Impact Report Released",
      content:
        "We're proud to share the results of our work over the past year, highlighting key achievements and lessons learned.",
      date: "June 15, 2023",
      type: "Report",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "New Partnership Announcement",
      content: "We're excited to announce a strategic partnership that will expand our reach and enhance our programs.",
      date: "April 3, 2023",
      type: "News",
    },
    {
      title: "Community Success Story",
      content: "Learn how one community transformed their local environment through our collaborative program.",
      date: "February 20, 2023",
      type: "Story",
      image: "/placeholder.svg?height=400&width=600",
    },
  ],
}))

// Mock data for marketplace products
export const marketplaceProducts = [
  {
    id: "handwoven-basket",
    name: "Handwoven Basket",
    description: "Beautiful handwoven basket made by local artisans.",
    category: "Home Decor",
    price: 39.99,
    image: "/placeholder.svg?height=300&width=300",
    ngo: "Artisan Empowerment Initiative",
    details:
      "This basket is handcrafted using traditional techniques passed down through generations. Each basket is unique and supports local artisans in rural communities.",
    impact: "Your purchase provides fair wages to artisans and supports education programs in their communities.",
  },
  {
    id: "organic-coffee",
    name: "Organic Fair Trade Coffee",
    description: "Delicious, sustainably sourced coffee from small-scale farmers.",
    category: "Fair Trade",
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    ngo: "Sustainable Farming Cooperative",
    details:
      "Our coffee is grown using organic methods and harvested at peak ripeness. It's then roasted to perfection to bring out its rich, complex flavors.",
    impact:
      "This coffee supports fair wages for farmers and sustainable agricultural practices that protect the environment.",
  },
  {
    id: "recycled-tote",
    name: "Recycled Plastic Tote Bag",
    description: "Stylish and eco-friendly tote bag made from recycled plastic bottles.",
    category: "Sustainable",
    price: 24.99,
    image: "/placeholder.svg?height=300&width=300",
    ngo: "Ocean Cleanup Coalition",
    details:
      "This durable tote bag is made from recycled plastic bottles collected from beaches and waterways. It's water-resistant and perfect for everyday use.",
    impact: "Each bag helps remove plastic waste from the environment and supports ocean cleanup initiatives.",
  },
  {
    id: "beaded-bracelet",
    name: "Beaded Friendship Bracelet",
    description: "Colorful beaded bracelet handmade by women artisans.",
    category: "Accessories",
    price: 19.99,
    image: "/placeholder.svg?height=300&width=300",
    ngo: "Women's Economic Empowerment Project",
    details:
      "These bracelets are handcrafted by women artisans using traditional beading techniques. Each bracelet features a unique color combination.",
    impact:
      "Your purchase provides economic opportunities for women in underserved communities and supports skills training programs.",
  },
  {
    id: "organic-soap",
    name: "Organic Herbal Soap Set",
    description: "Set of three handmade organic soaps with natural herbs and essential oils.",
    category: "Organic",
    price: 29.99,
    image: "/placeholder.svg?height=300&width=300",
    ngo: "Sustainable Living Collective",
    details:
      "This set includes three handmade soaps crafted with organic ingredients, natural herbs, and pure essential oils. Gentle on skin and free from harsh chemicals.",
    impact: "These soaps support sustainable farming practices and provide income for small-scale organic farmers.",
  },
  {
    id: "upcycled-notebook",
    name: "Upcycled Leather Notebook",
    description: "Unique notebook made from upcycled leather and recycled paper.",
    category: "Sustainable",
    price: 34.99,
    image: "/placeholder.svg?height=300&width=300",
    ngo: "Eco-Friendly Crafts Cooperative",
    details:
      "This unique notebook features a cover made from upcycled leather and 100% recycled paper pages. Each notebook is one-of-a-kind and perfect for journaling or sketching.",
    impact:
      "Your purchase supports sustainable manufacturing practices and provides employment opportunities for artisans specializing in upcycling.",
  },
]

