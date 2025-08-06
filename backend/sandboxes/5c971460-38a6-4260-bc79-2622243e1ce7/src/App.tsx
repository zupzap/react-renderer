import React, { useState, FC, useMemo } from 'react';

// --- TYPE DEFINITIONS ---
type ProductImage = {
  id: number;
  src: string;
  alt: string;
};

type Review = {
  id: number;
  author: string;
  rating: number;
  title: string;
  text: string;
  verifiedPurchase: boolean;
  date: string;
};

type Testimonial = {
  id: number;
  doctorName: string;
  credentials: string;
  quote: string;
  imageUrl: string;
};

type BeforeAfter = {
  id: number;
  beforeSrc: string;
  afterSrc: string;
  description: string;
};

type SubscriptionOption = {
  id: 'one-time' | 'subscribe';
  label: string;
  price: number;
  originalPrice?: number;
  discountInfo?: string;
};

interface Product {
  id: string;
  name: string;
  brand: string;
  shortDescription: string;
  fullDescription: string;
  images: ProductImage[];
  subscriptionOptions: SubscriptionOption[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  ingredients: string[];
  howToUse: string[];
  testimonials: Testimonial[];
  beforeAfters: BeforeAfter[];
  stock: number;
}

// --- MOCK DATA ---
const mockProduct: Product = {
  id: 'LS-AAS-01',
  name: 'Elysian Glow Anti-Aging Serum',
  brand: 'Aura Luxe Cosmetics',
  shortDescription: 'A revolutionary, peptide-infused serum designed to visibly reduce wrinkles, firm skin, and restore youthful radiance in weeks.',
  fullDescription: 'Discover the pinnacle of skincare innovation with Elysian Glow. Our potent, dermatologist-approved formula combines cutting-edge peptides, hyaluronic acid, and botanical antioxidants to target all signs of aging. This lightweight, fast-absorbing serum deeply hydrates, boosts collagen production, and protects against environmental stressors, revealing a smoother, firmer, and more luminous complexion.',
  images: [
    { id: 1, src: 'https://images.unsplash.com/photo-1587503433393-13a8b4aa7e84?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200', alt: 'Luxury serum bottle on a marble surface' },
    { id: 2, src: 'https://images.unsplash.com/photo-1620916566398-39f168a27e27?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200', alt: 'Serum texture on a hand' },
    { id: 3, src: 'https://images.unsplash.com/photo-1556228723-933e9929e0a0?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200', alt: 'Woman applying serum to her face' },
    { id: 4, src: 'https://images.unsplash.com/photo-1618321213328-21f6d337d187?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200', alt: 'Close-up of the serum bottle and dropper' }
  ],
  subscriptionOptions: [
    { id: 'one-time', label: 'One-time purchase', price: 85.00 },
    { id: 'subscribe', label: 'Subscribe & Save (15%)', price: 72.25, originalPrice: 85.00, discountInfo: 'Deliver every 30 days. Skip or cancel anytime.' }
  ],
  rating: 4.9,
  reviewCount: 248,
  stock: 27,
  ingredients: ['Matrixyl 3000™', 'Hyaluronic Acid', 'Vitamin C (Ascorbic Acid)', 'Niacinamide', 'Green Tea Extract', 'Glycerin', 'Aqua (Water)'],
  howToUse: [
    'Start with a clean, dry face.',
    'Apply 2-3 drops of serum onto your fingertips.',
    'Gently massage into the face and neck in an upward, circular motion.',
    'Allow to fully absorb before applying moisturizer or sunscreen.',
    'Use morning and night for best results.'
  ],
  testimonials: [
    { id: 1, doctorName: 'Dr. Eleanor Vance', credentials: 'MD, Board-Certified Dermatologist', quote: 'Elysian Glow is a standout product. The combination of peptides and antioxidants is clinically proven to be effective. I recommend it to my patients seeking significant anti-aging results without a prescription.', imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400' }
  ],
  beforeAfters: [
    { id: 1, beforeSrc: 'https://images.unsplash.com/photo-1599326889024-957235334a13?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600', afterSrc: 'https://images.unsplash.com/photo-1600057201648-5e4839818820?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600', description: 'Reduction in fine lines on forehead after 8 weeks' }
  ],
  reviews: [
    { id: 1, author: 'Isabella R.', rating: 5, title: 'Holy Grail Product!', text: 'I have never seen results like this. My skin is firmer, my pores are smaller, and I genuinely look younger. Worth every single penny.', verifiedPurchase: true, date: '2 weeks ago' },
    { id: 2, author: 'Samantha L.', rating: 5, title: 'Incredible texture and results', text: 'The serum feels so luxurious and absorbs beautifully. I started noticing a difference in my smile lines after about 3 weeks. The subscription is a great deal.', verifiedPurchase: true, date: '1 month ago' },
    { id: 3, author: 'David C.', rating: 4, title: 'Very good, but pricey', text: 'This is a fantastic serum and it definitely works. The price is a bit steep, but the results are there. My skin feels much more hydrated and smooth.', verifiedPurchase: false, date: '1 month ago' }
  ]
};

// --- SVG ICONS ---
const StarIcon: FC<{ className?: string; filled: boolean }> = ({ className = 'w-5 h-5', filled }) => (
  <svg className={`${className} ${filled ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const HeartIcon: FC<{ className?: string; isFilled: boolean }> = ({ className = 'w-6 h-6', isFilled }) => (
  <svg
    className={`${className} transition-colors duration-200 ${isFilled ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
    fill={isFilled ? 'currentColor' : 'none'}
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.5l1.318-1.182a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z" />
  </svg>
);

const ShieldCheckIcon: FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
    </svg>
);

const CheckCircleIcon: FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

// --- SUB-COMPONENTS ---

const Rating: FC<{ rating: number; count: number }> = ({ rating, count }) => (
  <div className="flex items-center">
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <StarIcon key={i} filled={i < Math.round(rating)} />
      ))}
    </div>
    <p className="ml-2 text-sm font-medium text-gray-500">{rating.toFixed(1)} ({count} reviews)</p>
  </div>
);

const ImageGallery: FC<{ images: ProductImage[]; activeImage: ProductImage; setActiveImage: (image: ProductImage) => void }> = ({ images, activeImage, setActiveImage }) => (
  <div className="w-full">
    <div className="relative overflow-hidden bg-gray-100 rounded-lg aspect-square group">
      <img
        src={activeImage.src}
        alt={activeImage.alt}
        className="object-cover w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-110"
      />
       <div className="absolute top-3 right-3 bg-white bg-opacity-75 backdrop-blur-sm rounded-full px-2 py-1 text-xs font-bold text-gray-800 pointer-events-none">HOVER TO ZOOM</div>
    </div>
    <div className="grid grid-cols-4 gap-2 mt-4 sm:gap-4">
      {images.map(image => (
        <button
          key={image.id}
          onClick={() => setActiveImage(image)}
          className={`aspect-square overflow-hidden rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${activeImage.id === image.id ? 'ring-2 ring-indigo-500' : 'ring-1 ring-gray-200'}`}>
          <img src={image.src} alt={image.alt} className="object-cover w-full h-full" />
        </button>
      ))}
    </div>
  </div>
);

const ProductDetailsTabs: FC<{ product: Product }> = ({ product }) => {
  const [activeTab, setActiveTab] = useState('ingredients');

  const tabs = [
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'howToUse', label: 'How to Use' },
    { id: 'testimonials', label: 'Dermatologist Testimonials' },
  ];

  return (
    <div className="w-full py-12 border-t">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${activeTab === tab.id ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-8 text-gray-700">
        {activeTab === 'ingredients' && (
          <ul className="space-y-2 list-disc list-inside">
            {product.ingredients.map(ing => <li key={ing}>{ing}</li>)}
          </ul>
        )}
        {activeTab === 'howToUse' && (
          <ol className="space-y-2 list-decimal list-inside">
            {product.howToUse.map(step => <li key={step}>{step}</li>)}
          </ol>
        )}
        {activeTab === 'testimonials' && (
            <div>
              {product.testimonials.map(t => (
                  <figure key={t.id} className="p-4 bg-gray-50 rounded-lg">
                      <blockquote className="text-gray-800 italic">“{t.quote}”</blockquote>
                      <figcaption className="flex items-center mt-4">
                          <img className="w-12 h-12 rounded-full object-cover" src={t.imageUrl} alt={t.doctorName} />
                          <div className="ml-4">
                              <div className="font-bold text-gray-900">{t.doctorName}</div>
                              <div className="text-sm text-gray-500">{t.credentials}</div>
                          </div>
                      </figcaption>
                  </figure>
              ))}
            </div>
        )}
      </div>
    </div>
  );
};

const BeforeAfterGallery: FC<{ results: BeforeAfter[] }> = ({ results }) => (
    <div className="w-full py-12 bg-slate-50">
        <h2 className="text-2xl font-bold tracking-tight text-center text-gray-900 sm:text-3xl">Visible Results</h2>
        <p className="mt-4 text-lg text-center text-gray-600">Clinically proven to deliver transformative results.</p>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-1 max-w-2xl mx-auto">
            {results.map(result => (
                <div key={result.id} className="text-center">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <img src={result.beforeSrc} alt="Before using the serum" className="rounded-lg shadow-md object-cover aspect-square"/>
                            <p className="mt-2 font-semibold text-gray-700">Before</p>
                        </div>
                        <div>
                            <img src={result.afterSrc} alt="After using the serum" className="rounded-lg shadow-md object-cover aspect-square"/>
                            <p className="mt-2 font-semibold text-gray-700">After</p>
                        </div>
                    </div>
                    <p className="mt-4 text-sm text-gray-600 italic">{result.description}</p>
                </div>
            ))}
        </div>
    </div>
);

const ReviewsSection: FC<{ reviews: Review[], averageRating: number, reviewCount: number }> = ({ reviews, averageRating, reviewCount }) => (
    <div className="w-full py-12 border-t">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Customer Reviews</h2>
        <div className="mt-4 flex items-center">
            <p className="text-lg font-bold text-gray-900">{averageRating.toFixed(1)}</p>
            <div className="ml-2 flex items-center">
                {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} filled={i < Math.round(averageRating)} className="w-6 h-6" />
                ))}
            </div>
            <p className="ml-4 text-gray-600">Based on {reviewCount} reviews</p>
        </div>
        <div className="mt-8 space-y-8">
            {reviews.map(review => (
                <div key={review.id} className="border-b pb-8">
                    <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} filled={i < review.rating} />
                        ))}
                        <h3 className="ml-4 font-bold text-gray-900">{review.title}</h3>
                    </div>
                    <p className="text-gray-700 italic">{review.text}</p>
                    <div className="mt-4 flex items-center text-sm text-gray-500">
                        <p>{review.author} - {review.date}</p>
                        {review.verifiedPurchase && (
                            <span className="ml-4 flex items-center text-green-600">
                                <CheckCircleIcon className="w-4 h-4 mr-1" /> Verified Purchase
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    </div>
);

// --- MAIN APP COMPONENT ---
const App: FC = () => {
  const product = mockProduct;

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptionId, setSelectedOptionId] = useState<SubscriptionOption['id']>('subscribe');
  const [isWishlisted, setIsWishlisted] = useState(false);

  const selectedOption = useMemo(() => 
      product.subscriptionOptions.find(opt => opt.id === selectedOptionId) || product.subscriptionOptions[0]
  , [selectedOptionId, product.subscriptionOptions]);

  const handleAddToCart = () => {
    console.log(`Added to cart: ${quantity} x ${product.name} (${selectedOption.label})`);
    // Here you would typically dispatch an action to a global state manager like Redux or Zustand
    alert(`Added ${quantity} x ${product.name} to your cart!`);
  };

  return (
    <div className="bg-white font-sans">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Image Gallery */}
          <ImageGallery images={product.images} activeImage={activeImage} setActiveImage={setActiveImage} />

          {/* Right Column: Product Info & Actions */}
          <div className="flex flex-col">
            <p className="text-sm font-semibold tracking-wide uppercase text-indigo-600">{product.brand}</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 mt-2">{product.name}</h1>
            
            <div className="mt-4">
              <Rating rating={product.rating} count={product.reviewCount} />
            </div>

            <p className="mt-6 text-base text-gray-700">{product.shortDescription}</p>

            {/* Subscription Options */}
            <div className="mt-8">
              <div className="space-y-4">
                {product.subscriptionOptions.map(option => (
                  <button 
                    key={option.id} 
                    onClick={() => setSelectedOptionId(option.id)}
                    className={`w-full text-left p-4 border rounded-lg transition-all duration-200 ${selectedOptionId === option.id ? 'border-indigo-500 ring-2 ring-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'}`}>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-900">{option.label}</span>
                      <div className="text-right">
                         {option.originalPrice && <p className="text-sm text-gray-500 line-through">${option.originalPrice.toFixed(2)}</p>}
                        <p className="text-xl font-bold text-gray-900">${option.price.toFixed(2)}</p>
                      </div>
                    </div>
                    {option.discountInfo && <p className="text-sm text-gray-500 mt-1">{option.discountInfo}</p>}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Section */}
            <div className="mt-8">
                {product.stock > 0 && product.stock < 30 && (
                    <div className="text-sm text-red-600 font-medium mb-2">Only {product.stock} left in stock - order soon!</div>
                )}
                <div className="flex items-stretch gap-4">
                    <div className="flex items-center border border-gray-300 rounded-md">
                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-l-md">-</button>
                        <span className="px-4 py-2 font-medium text-gray-800">{quantity}</span>
                        <button onClick={() => setQuantity(q => Math.min(10, q + 1))} className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-r-md">+</button>
                    </div>
                    <button 
                        onClick={handleAddToCart}
                        className="flex-1 bg-indigo-600 text-white font-bold py-3 px-6 rounded-md hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400">
                        Add to Cart
                    </button>
                    <button onClick={() => setIsWishlisted(w => !w)} aria-label="Add to wishlist" className="p-3 border border-gray-300 rounded-md hover:bg-gray-100">
                        <HeartIcon isFilled={isWishlisted} />
                    </button>
                </div>
            </div>

            {/* Trust Signals */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                        <ShieldCheckIcon className="w-10 h-10 text-green-600 mr-2"/>
                        <div>
                            <p className="font-bold text-gray-800">30-Day Money-Back Guarantee</p>
                            <p>Not satisfied? Get a full refund, no questions asked.</p>
                        </div>
                    </div>
                </div>
            </div>

          </div>
        </div>

        {/* Lower Sections */}
        <div className="mt-16">
          <BeforeAfterGallery results={product.beforeAfters} />
          <ProductDetailsTabs product={product} />
          <ReviewsSection reviews={product.reviews} averageRating={product.rating} reviewCount={product.reviewCount} />
        </div>
      </main>
    </div>
  );
}

export default App;
