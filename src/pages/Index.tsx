import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { Leaf, Nut, Grape, ArrowRight, Star, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Featured products data
const featuredProducts = [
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
    description: 'Premium quality Master Brew tea from Venmalar. Fall in love with quality! Comes with a FREE big silver glass.',
    details: {
      benefits: ['Rich in antioxidants', 'Improves mental alertness', 'Supports heart health'],
      usage: 'Boil with water and milk. Add sugar to taste.'
    }
  },
  {
    id: 'n1',
    name: "Sailor's Premium Cashew Nuts",
    price: 499,
    image: '/products/10.png',
    category: 'nuts',
    inStock: true,
    rating: 4.9,
    weight: '500g',
    description: "Sailor's Cashew from Jayankondam. 100% Natural & Premium Quality cashew nuts.",
    details: {
      benefits: ['100% Natural', 'Premium Quality', 'Supports heart health'],
      usage: 'Enjoy as a snack or use in cooking.'
    }
  },
  {
    id: 'df1',
    name: 'KR Pathavan Dry Fruits & Nuts Mix',
    price: 799,
    image: '/products/3.png',
    category: 'dry-fruits',
    inStock: true,
    rating: 4.9,
    weight: '500g',
    description: 'Premium Dry Fruits & Nuts assortment with pistachios, almonds, walnuts, dates, and more.',
    details: {
      benefits: ['Complete nutrition', 'Premium quality', 'Rich in vitamins'],
      usage: 'Perfect for gifting or daily snacking.'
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
    description: 'Premium organic tea from Venmalar. 100% organic, premium quality tea leaves.',
    details: {
      benefits: ['100% Organic', 'Premium quality', 'Rich in antioxidants'],
      usage: 'Brew with hot water and milk.'
    }
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Chennai',
    text: 'The tea quality is exceptional! Reminds me of my grandmother\'s traditional blend.',
    rating: 5
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    location: 'Coimbatore',
    text: 'Best dry fruits in Tamil Nadu. Fresh, authentic, and reasonably priced.',
    rating: 5
  },
  {
    id: 3,
    name: 'Meera Krishnan',
    location: 'Madurai',
    text: 'Bulk orders are so convenient for our family business. Excellent service!',
    rating: 5
  }
];


const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />

      {/* Story Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-fluid">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-poppins font-semibold">
              From <span className="text-gradient-brand">Ariyalur</span>, with Authenticity
            </h2>
            <p className="text-lg text-muted-foreground accent-font leading-relaxed">
              K R Pathavan Trading Company has been the trusted source of premium tea,
              nuts, and dry fruits in Tamil Nadu. Our commitment to quality and authentic flavors has
              made us a household name across South India.
            </p>
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-primary">1+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-accent">1000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl font-bold text-secondary">50+</div>
                <div className="text-sm text-muted-foreground">Premium Products</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container-fluid">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-poppins font-semibold mb-4">
              Our Premium <span className="text-gradient-brand">Collections</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our carefully curated selection of authentic Tamil Nadu products
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <CategoryCard
              title="Premium Tea"
              description="Authentic Tamil Nadu tea powder blends, from traditional Assam to aromatic masala chai"
              href="/tea"
              icon={Leaf}
              variant="tea"
              productCount={8}
            />
            <CategoryCard
              title="Dry Fruits"
              description="Fresh, premium quality dry fruits and nuts mix sourced from the finest orchards"
              href="/dry-fruits"
              icon={Grape}
              variant="gold"
              productCount={1}
            />
            <CategoryCard
              title="Premium Nuts"
              description="Crunchy cashews perfect for snacking and cooking"
              href="/nuts"
              icon={Nut}
              variant="nuts"
              productCount={1}
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-muted/30">
        <div className="container-fluid">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-poppins font-semibold mb-4">
              Featured <span className="text-gradient-brand">Products</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Our customers' favorite picks
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/tea">
              <Button size="lg" variant="outline" className="btn-hero-outline">
                View All Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-fluid">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-poppins font-semibold mb-4">
              What Our <span className="text-gradient-brand">Customers</span> Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Trusted by families across Tamil Nadu
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-none shadow-soft hover-lift">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="flex justify-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                  <div className="text-center">
                    <div className="font-semibold text-foreground mb-1">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk Orders CTA */}
      <section className="section-padding bg-gradient-to-r from-secondary via-primary to-accent text-white">
        <div className="container-fluid text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-poppins font-semibold">
            Partner with Us for Bulk Orders
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto accent-font">
            Special wholesale rates for restaurants, retailers, and distributors.
            Get premium quality products at competitive prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-foreground hover:bg-white/90 shadow-lg">
              Get Bulk Pricing
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="ghost" className="border-2 border-white text-white hover:bg-white hover:text-foreground">
                <MessageCircle className="mr-2 w-5 h-5" />
                WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
