import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Leaf } from 'lucide-react';

// Tea products data
const teaProducts = [
  {
    id: 't1',
    name: 'Venmalar Master Brew Tea',
    price: 180,
    image: '/products/8.png',
    category: 'tea',
    inStock: true,
    isNew: true,
    rating: 4.9,
    weight: '500g',
    description: 'Premium quality Master Brew tea from Venmalar. Fall in love with quality! Comes with a FREE big silver glass. Perfect for happy tea times.',
    details: {
      benefits: ['Rich in antioxidants', 'Improves mental alertness', 'Supports heart health', 'Boosts energy levels'],
      usage: 'Boil with water and milk. Add sugar to taste. Best enjoyed for breakfast or evening.',
      origin: 'Tamil Nadu, India'
    }
  },
  {
    id: 't2',
    name: 'Venmal Hotel Blend Tea',
    price: 320,
    image: '/products/7.png',
    category: 'tea',
    inStock: true,
    rating: 4.8,
    weight: '1kg',
    description: 'Organic Hotel Blend tea from Venmal International. Premium 100% quality, export grade tea made in India. Perfect for hotels and restaurants.',
    details: {
      benefits: ['Premium 100% quality', 'Export grade', 'Strong aroma', 'Perfect for bulk use'],
      usage: 'Ideal for hotels, restaurants, and tea stalls. Brew with milk for authentic taste.',
      origin: 'Tamil Nadu, India'
    }
  },
  {
    id: 't3',
    name: 'Supreme Star Premium Assam Tea',
    price: 150,
    image: '/products/9.png',
    category: 'tea',
    inStock: true,
    rating: 4.7,
    weight: '500g',
    description: 'CSA Supreme Star Premium Assam Tea. A robust black tea with rich, malty flavor and deep amber color.',
    details: {
      benefits: ['Rich malty flavor', 'Deep amber color', 'Instant refreshment', 'High caffeine content'],
      usage: 'Boil with water and milk. Perfect for morning and evening tea.',
      origin: 'Assam, India'
    }
  },
  {
    id: 't4',
    name: 'Venmalar Organic Tea 1kg',
    price: 350,
    image: '/products/6.png',
    category: 'tea',
    inStock: true,
    isNew: true,
    rating: 4.9,
    weight: '1kg',
    description: 'Premium organic tea from Venmalar. Fall in love with quality! 100% organic, premium quality tea leaves.',
    details: {
      benefits: ['100% Organic', 'Premium quality', 'Rich in antioxidants', 'Natural taste'],
      usage: 'Brew with hot water and milk. Add sugar or honey to taste.',
      origin: 'Tamil Nadu, India'
    }
  },
  {
    id: 't5',
    name: 'Venmalar Organic Tea 500g',
    price: 190,
    image: '/products/5.png',
    category: 'tea',
    inStock: true,
    rating: 4.8,
    weight: '500g',
    description: 'Premium organic tea from Venmalar with FREE big silver glass. Premium 100% quality, export grade, made in India.',
    details: {
      benefits: ['Premium 100% quality', 'Export grade', 'Made in India', 'Free silver glass included'],
      usage: 'Perfect for daily use. Brew with milk for best taste.',
      origin: 'Tamil Nadu, India'
    }
  },
  {
    id: 't6',
    name: 'Venmalar Organic Tea 250g',
    price: 99,
    image: '/products/4.png',
    category: 'tea',
    inStock: true,
    rating: 4.7,
    weight: '250g',
    description: 'Premium organic tea from Venmalar in convenient 250g pack. Perfect for trying our quality tea.',
    details: {
      benefits: ['Premium quality', 'Convenient pack size', 'Rich flavor', 'Made in India'],
      usage: 'Ideal for small families. Brew with milk and sugar.',
      origin: 'Tamil Nadu, India'
    }
  },
  {
    id: 't7',
    name: 'Venmalar Master Brew Large Pack',
    price: 299,
    image: '/products/2.png',
    category: 'tea',
    inStock: true,
    rating: 4.9,
    weight: '1kg',
    description: 'Premium quality Master Brew tea from Venmalar in large family pack. Happy Tea Times guaranteed!',
    details: {
      benefits: ['Family pack size', 'Premium quality', 'Rich taste', 'Value for money'],
      usage: 'Perfect for families. Brew with milk for authentic taste.',
      origin: 'Tamil Nadu, India'
    }
  },
  {
    id: 't8',
    name: 'Venmalar Organic Tea 100g',
    price: 45,
    image: '/products/1.png',
    category: 'tea',
    inStock: true,
    rating: 4.6,
    weight: '100g',
    description: 'Premium organic tea from Venmalar in travel-friendly 100g pack. Premium 100% quality.',
    details: {
      benefits: ['Travel-friendly size', 'Premium quality', 'Perfect for trial', 'Made in India'],
      usage: 'Ideal for travel or trying our tea. Brew with milk.',
      origin: 'Tamil Nadu, India'
    }
  }
];

const Tea = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [filterBy, setFilterBy] = useState("all");

  const filteredProducts = teaProducts
    .filter((product): product is typeof product & {
      name: string;
      price: number;
      category: string;
      inStock: boolean;
    } => {
      // Ensure all required properties exist and are of correct type
      const hasRequiredProps =
        typeof product?.name === 'string' &&
        typeof product?.price === 'number' &&
        typeof product?.category === 'string' &&
        typeof product?.inStock === 'boolean';

      if (!hasRequiredProps) return false;

      // Apply search and filter
      const searchTermLower = searchTerm.toLowerCase();
      const matchesSearch = product.name.toLowerCase().includes(searchTermLower);

      let matchesFilter = true;
      if (filterBy === "inStock") {
        matchesFilter = product.inStock === true;
      } else if (filterBy === "new") {
        matchesFilter = product.isNew === true;
      } else if (filterBy === "sale") {
        matchesFilter = !!(product as any).originalPrice;
      }

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low": return a.price - b.price;
        case "price-high": return b.price - a.price;
        case "rating": return (b.rating || 0) - (a.rating || 0);
        default: return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-16">
        <div className="container-fluid">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Leaf size={16} />
              <span>Premium Tea Collection</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-poppins font-semibold text-foreground">
              Authentic Tamil Nadu <span className="text-gradient-brand">Tea Powder</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto accent-font">
              Sourced directly from the finest tea gardens of Tamil Nadu. Experience the rich,
              authentic flavors with our fresh approach to traditional blends.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="py-8 px-4 border-b">
        <div className="container-fluid">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search teas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={filterBy} onValueChange={setFilterBy}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Items</SelectItem>
                    <SelectItem value="inStock">In Stock</SelectItem>
                    <SelectItem value="new">New Items</SelectItem>
                    <SelectItem value="sale">On Sale</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-36">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-fluid">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No teas found matching your criteria.</p>
              <Button onClick={() => { setSearchTerm(""); setFilterBy("all"); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tea;