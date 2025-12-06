import { useState } from 'react';
import { Palette, Calendar, User, Tag, ArrowRight, Search, TrendingUp, Bookmark, Menu, X, Mail, Phone, MapPin, BookmarkCheck } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

type Page = 'home' | 'articles' | 'about' | 'contact' | 'article-detail';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = ['All', 'Design', 'Development', 'UI/UX', 'Tutorial'];

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Modern Web Design Trends in 2024',
      excerpt: 'Explore the latest design trends shaping the future of web development, from minimalist interfaces to bold typography.',
      content: `The web design landscape is constantly evolving, and 2024 brings exciting new trends that are reshaping how we create digital experiences.

Minimalism Continues to Dominate: Clean, simple interfaces with plenty of white space are more popular than ever. Users appreciate the clarity and ease of navigation that minimalist design provides.

Bold Typography Takes Center Stage: Large, expressive fonts are being used as primary design elements. Typography is no longer just about readability—it's a key part of the visual identity.

Dark Mode Everywhere: Dark themes have become a standard expectation. They reduce eye strain and look modern and sophisticated.

Micro-Interactions Add Delight: Small animations and transitions make interfaces feel alive and responsive. These subtle touches significantly improve user engagement.

3D Elements and Immersive Graphics: With improved web performance, designers are incorporating more 3D elements to create memorable experiences.

Accessibility First: WCAG compliance is now a fundamental requirement, not an afterthought. Inclusive design benefits everyone.

The key is finding the right balance between following trends and maintaining usability. Great design serves the user first.`,
      author: 'Sarah Martinez',
      date: 'Dec 1, 2024',
      category: 'Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Building Scalable React Applications',
      excerpt: 'Learn best practices for structuring large-scale React applications with proper state management and component architecture.',
      content: `Building a scalable React application requires careful planning and adherence to best practices from the start.

Component Architecture: Break down your UI into small, reusable components. Each component should have a single responsibility and be easy to test independently.

State Management: Choose the right state management solution for your needs. For small apps, React's built-in hooks might be enough. For larger apps, consider Redux, Zustand, or Jotai.

Code Organization: Structure your project logically. Group files by feature rather than by type. This makes it easier to locate and modify related code.

Performance Optimization: Use React.memo, useMemo, and useCallback to prevent unnecessary re-renders. Implement code splitting and lazy loading for better initial load times.

TypeScript Integration: Type safety catches errors early and improves developer experience. The initial investment in types pays off in maintainability.

Testing Strategy: Write tests at multiple levels—unit tests for components, integration tests for features, and e2e tests for critical user flows.

Documentation: Keep your code well-documented. Use tools like Storybook to showcase components and their usage.

Remember, scalability isn't just about handling more users—it's about making your codebase easier to maintain and extend over time.`,
      author: 'Mike Johnson',
      date: 'Nov 28, 2024',
      category: 'Development',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=600',
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'The Art of Minimalist UI Design',
      excerpt: 'Discover how less can be more in user interface design. Create clean, intuitive experiences that users love.',
      content: `Minimalist UI design is about removing everything that isn't essential, leaving only what serves the user's needs.

Principles of Minimalism:

Clarity First: Every element should have a clear purpose. Remove anything that doesn't directly support user goals.

Whitespace is Your Friend: Don't be afraid of empty space. It gives elements room to breathe and helps create visual hierarchy.

Limited Color Palette: Stick to 2-3 primary colors. Use color purposefully to draw attention and convey meaning.

Typography Hierarchy: Use size, weight, and spacing to create clear content hierarchy without relying on decorative elements.

Consistent Patterns: Establish and maintain consistent interaction patterns throughout your interface.

Benefits of Minimalist Design:

- Faster load times due to fewer assets
- Better mobile experience with simplified interfaces
- Improved accessibility with clearer focus
- Easier maintenance and updates
- Timeless aesthetic that ages well

The goal isn't to make interfaces boring—it's to make them effortlessly usable. Every design decision should enhance clarity and functionality.`,
      author: 'Emma Davis',
      date: 'Nov 25, 2024',
      category: 'UI/UX',
      image: 'https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?auto=compress&cs=tinysrgb&w=600',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'TypeScript Best Practices for 2024',
      excerpt: 'Master TypeScript with these advanced tips and tricks that will make your code more maintainable and type-safe.',
      content: `TypeScript has become essential for building robust JavaScript applications. Here are the practices that will elevate your TypeScript code.

Strong Typing from the Start: Define interfaces and types early. Avoid 'any' unless absolutely necessary—it defeats the purpose of TypeScript.

Use Union Types Effectively: Union types provide flexibility while maintaining type safety. They're perfect for handling multiple possible states.

Leverage Type Guards: Use type predicates and discriminated unions to narrow types safely in your code.

Generic Functions and Components: Generics make your code reusable while preserving type information. Master them to write truly flexible abstractions.

Utility Types: TypeScript's built-in utility types (Partial, Pick, Omit, etc.) can simplify complex type transformations.

Strict Mode Always: Enable strict mode in tsconfig.json. It catches more errors and forces better practices.

Type Inference: Let TypeScript infer types where obvious. Explicit types are great, but over-annotation makes code harder to read.

Organize Type Definitions: Keep types in dedicated files when they're shared across modules. Use barrel exports for clean imports.

Document Complex Types: Add JSDoc comments to explain complex type definitions. Your future self will thank you.

The investment in proper typing pays dividends in fewer bugs, better refactoring, and improved developer experience.`,
      author: 'Alex Chen',
      date: 'Nov 22, 2024',
      category: 'Tutorial',
      image: 'https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=600',
      readTime: '10 min read'
    },
    {
      id: 5,
      title: 'Creating Accessible Web Experiences',
      excerpt: 'Understanding WCAG guidelines and implementing accessibility features that make the web inclusive for everyone.',
      content: `Web accessibility isn't optional—it's a fundamental requirement for creating inclusive digital experiences.

Key Accessibility Principles:

Perceivable: Information must be presentable in ways all users can perceive. This includes text alternatives for images, captions for videos, and sufficient color contrast.

Operable: Users must be able to operate the interface. Ensure keyboard navigation works, provide sufficient time for interactions, and avoid content that causes seizures.

Understandable: Information and operation must be understandable. Use clear language, consistent navigation, and helpful error messages.

Robust: Content must work with current and future tools. Use semantic HTML and follow web standards.

Practical Implementation:

Semantic HTML: Use proper heading hierarchy, lists, buttons, and links. Screen readers rely on semantic structure.

Keyboard Navigation: Everything clickable should be keyboard accessible. Test by navigating without a mouse.

Color Contrast: Ensure text meets WCAG contrast ratios (4.5:1 for normal text, 3:1 for large text).

Alt Text: Write descriptive alt text for images. Make it meaningful and contextual.

Form Labels: Every input needs a properly associated label. Use placeholder text as guidance, not labels.

Focus Indicators: Never remove focus outlines without providing an alternative visual indicator.

ARIA When Needed: Use ARIA attributes to enhance semantics, but semantic HTML is always preferable.

Accessibility benefits everyone, not just users with disabilities. It improves SEO, usability, and reaches a wider audience.`,
      author: 'Sarah Martinez',
      date: 'Nov 20, 2024',
      category: 'Development',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=600',
      readTime: '7 min read'
    },
    {
      id: 6,
      title: 'Color Theory for Web Designers',
      excerpt: 'Master the psychology of colors and learn how to create harmonious color palettes that enhance user experience.',
      content: `Understanding color theory is essential for creating visually appealing and effective web designs.

Color Psychology Basics:

Red: Energy, passion, urgency. Use for calls-to-action and important alerts.
Blue: Trust, stability, professionalism. Popular for corporate and tech brands.
Green: Growth, health, harmony. Perfect for eco-friendly and wellness brands.
Yellow: Optimism, happiness, attention. Use sparingly as an accent color.
Purple: Creativity, luxury, wisdom. Works well for premium brands.
Orange: Friendliness, enthusiasm, warmth. Great for approachable brands.

Creating Harmonious Palettes:

Analogous Colors: Choose colors next to each other on the color wheel for harmonious, serene designs.

Complementary Colors: Use opposite colors for vibrant, high-contrast designs that grab attention.

Triadic Colors: Select three evenly spaced colors for balanced, colorful palettes.

Monochromatic: Use variations of a single hue for sophisticated, cohesive designs.

Practical Application:

60-30-10 Rule: Use your primary color for 60%, secondary for 30%, and accent for 10% of your design.

Test Accessibility: Ensure your color choices meet WCAG contrast requirements.

Consider Cultural Context: Colors have different meanings in different cultures.

Create Consistent Systems: Define your palette early and use it consistently across your entire design.

The right colors don't just look good—they communicate your brand, guide user attention, and evoke emotions that support your goals.`,
      author: 'Emma Davis',
      date: 'Nov 18, 2024',
      category: 'Design',
      image: 'https://images.pexels.com/photos/1261731/pexels-photo-1261731.jpeg?auto=compress&cs=tinysrgb&w=600',
      readTime: '5 min read'
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts[0];

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const openArticle = (post: BlogPost) => {
    setSelectedArticle(post);
    setCurrentPage('article-detail');
    window.scrollTo(0, 0);
  };

  const toggleBookmark = (postId: number) => {
    if (bookmarks.includes(postId)) {
      setBookmarks(bookmarks.filter(id => id !== postId));
    } else {
      setBookmarks([...bookmarks, postId]);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('articles');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const ArticleCard = ({ post }: { post: BlogPost }) => (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => openArticle(post)}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleBookmark(post.id);
          }}
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition-colors"
        >
          {bookmarks.includes(post.id) ? (
            <BookmarkCheck size={18} className="text-orange-600" />
          ) : (
            <Bookmark size={18} className="text-gray-700" />
          )}
        </button>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full flex items-center gap-1">
            <Tag size={14} />
            {post.category}
          </span>
          <span className="text-gray-500 text-sm">{post.readTime}</span>
        </div>

        <h3
          onClick={() => openArticle(post)}
          className="text-xl font-bold text-gray-900 mb-3 hover:text-orange-600 transition-colors cursor-pointer"
        >
          {post.title}
        </h3>

        <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">{post.excerpt}</p>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <User size={16} />
            <span>{post.author}</span>
          </div>
          <span className="text-sm text-gray-500">{post.date}</span>
        </div>
      </div>
    </article>
  );

  const renderHome = () => (
    <>
      <div className="bg-gradient-to-r from-orange-500 to-rose-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Design & Development Insights</h2>
            <p className="text-xl text-orange-100 mb-8">
              Explore creative ideas, tutorials, and industry insights from passionate developers and designers
            </p>
            <form onSubmit={handleSearch} className="flex items-center max-w-2xl mx-auto bg-white rounded-lg p-2 shadow-lg">
              <Search className="text-gray-400 ml-3" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 outline-none text-gray-900"
              />
              <button type="submit" className="px-6 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="text-orange-600" size={24} />
            <h2 className="text-3xl font-bold text-gray-900">Featured Article</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 bg-gradient-to-br from-orange-50 to-rose-50 rounded-2xl overflow-hidden shadow-lg">
            <div className="h-96 cursor-pointer" onClick={() => openArticle(featuredPost)}>
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 bg-orange-600 text-white text-sm font-semibold rounded-full">
                  {featuredPost.category}
                </span>
                <span className="text-gray-600 text-sm">{featuredPost.readTime}</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">{featuredPost.title}</h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <User size={18} />
                  <span>{featuredPost.author}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={18} />
                  <span>{featuredPost.date}</span>
                </div>
              </div>
              <button
                onClick={() => openArticle(featuredPost)}
                className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors w-fit"
              >
                Read More <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
            <div className="hidden md:flex gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-orange-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1, 4).map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigateTo('articles')}
              className="px-8 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              View All Articles
            </button>
          </div>
        </section>

        <section className="mt-16 bg-gradient-to-r from-orange-600 to-rose-600 text-white rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Never Miss an Update</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest articles, tutorials, and design inspiration delivered to your inbox
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center max-w-md mx-auto bg-white rounded-lg p-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-2 outline-none text-gray-900"
            />
            <button type="submit" className="px-6 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors">
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="mt-4 text-orange-100 font-semibold">Thank you for subscribing!</p>
          )}
        </section>
      </main>
    </>
  );

  const renderArticles = () => (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <h2 className="text-4xl font-bold text-gray-900 mb-8">All Articles</h2>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No articles found matching your criteria.</p>
        </div>
      )}
    </main>
  );

  const renderArticleDetail = () => {
    if (!selectedArticle) return null;

    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
        <button
          onClick={() => navigateTo('home')}
          className="text-orange-600 hover:text-orange-700 font-semibold mb-8 flex items-center gap-2"
        >
          ← Back to Articles
        </button>

        <article className="bg-white rounded-xl shadow-lg overflow-hidden">
          <img
            src={selectedArticle.image}
            alt={selectedArticle.title}
            className="w-full h-96 object-cover"
          />

          <div className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-2 bg-orange-600 text-white text-sm font-semibold rounded-full">
                {selectedArticle.category}
              </span>
              <span className="text-gray-600">{selectedArticle.readTime}</span>
              <button
                onClick={() => toggleBookmark(selectedArticle.id)}
                className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {bookmarks.includes(selectedArticle.id) ? (
                  <BookmarkCheck size={24} className="text-orange-600" />
                ) : (
                  <Bookmark size={24} className="text-gray-700" />
                )}
              </button>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{selectedArticle.title}</h1>

            <div className="flex items-center gap-6 mb-8 pb-8 border-b">
              <div className="flex items-center gap-2 text-gray-600">
                <User size={20} />
                <span className="font-medium">{selectedArticle.author}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={20} />
                <span>{selectedArticle.date}</span>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </article>

        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts
              .filter(post => post.category === selectedArticle.category && post.id !== selectedArticle.id)
              .slice(0, 2)
              .map(post => (
                <ArticleCard key={post.id} post={post} />
              ))}
          </div>
        </div>
      </main>
    );
  };

  const renderAbout = () => (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">About CreativeSpace</h2>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
        <p className="text-gray-700 leading-relaxed mb-6">
          CreativeSpace is dedicated to inspiring and educating designers and developers worldwide. We believe in
          sharing knowledge, fostering creativity, and building a community of passionate creators.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Through in-depth articles, tutorials, and insights, we aim to help you stay ahead of industry trends
          and master the skills needed to create exceptional digital experiences.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-orange-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">What We Cover</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Modern web design trends</li>
            <li>✓ Development best practices</li>
            <li>✓ UI/UX principles</li>
            <li>✓ Step-by-step tutorials</li>
            <li>✓ Industry insights</li>
          </ul>
        </div>
        <div className="bg-rose-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✓ Quality content</li>
            <li>✓ Practical examples</li>
            <li>✓ Community focused</li>
            <li>✓ Always learning</li>
            <li>✓ Inclusive approach</li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Join Our Community</h3>
        <p className="text-gray-700 leading-relaxed mb-6">
          Be part of a growing community of designers and developers. Subscribe to our newsletter,
          bookmark your favorite articles, and never miss an update.
        </p>
        <button
          onClick={() => navigateTo('home')}
          className="px-8 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
        >
          Start Reading
        </button>
      </div>
    </main>
  );

  const renderContact = () => (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 min-h-screen">
      <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Get in Touch</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Mail className="text-orange-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                <a href="mailto:taousanis98@gmail.com" className="text-gray-600 hover:text-orange-600 transition-colors">taousanis98@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-rose-100 rounded-lg">
                <Phone className="text-rose-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                <a href="tel:+306946569843" className="text-gray-600 hover:text-orange-600 transition-colors">+30 694 656 9843</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <MapPin className="text-orange-600" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Location</h4>
                <p className="text-gray-600">Thessaloniki, Greece</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea
                rows={4}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                placeholder="Your message..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-orange-500 to-rose-500 text-white sticky top-0 z-50 shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <Palette size={32} />
              <h1 className="text-2xl font-bold">CreativeSpace</h1>
            </button>
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => navigateTo('home')}
                className={`font-medium transition-colors ${currentPage === 'home' ? 'text-white' : 'text-orange-100 hover:text-white'}`}
              >
                Home
              </button>
              <button
                onClick={() => navigateTo('articles')}
                className={`font-medium transition-colors ${currentPage === 'articles' ? 'text-white' : 'text-orange-100 hover:text-white'}`}
              >
                Articles
              </button>
              <button
                onClick={() => navigateTo('about')}
                className={`font-medium transition-colors ${currentPage === 'about' ? 'text-white' : 'text-orange-100 hover:text-white'}`}
              >
                About
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className={`font-medium transition-colors ${currentPage === 'contact' ? 'text-white' : 'text-orange-100 hover:text-white'}`}
              >
                Contact
              </button>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                className="hidden md:block px-6 py-2 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition-colors"
              >
                Subscribe
              </button>
              <button
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-6 py-4 border-t border-orange-400">
              <nav className="space-y-3">
                <button
                  onClick={() => navigateTo('home')}
                  className="block w-full text-left text-orange-100 hover:text-white font-medium"
                >
                  Home
                </button>
                <button
                  onClick={() => navigateTo('articles')}
                  className="block w-full text-left text-orange-100 hover:text-white font-medium"
                >
                  Articles
                </button>
                <button
                  onClick={() => navigateTo('about')}
                  className="block w-full text-left text-orange-100 hover:text-white font-medium"
                >
                  About
                </button>
                <button
                  onClick={() => navigateTo('contact')}
                  className="block w-full text-left text-orange-100 hover:text-white font-medium"
                >
                  Contact
                </button>
              </nav>
            </div>
          )}
        </nav>
      </header>

      {currentPage === 'home' && renderHome()}
      {currentPage === 'articles' && renderArticles()}
      {currentPage === 'article-detail' && renderArticleDetail()}
      {currentPage === 'about' && renderAbout()}
      {currentPage === 'contact' && renderContact()}

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette size={28} />
                <h3 className="text-xl font-bold">CreativeSpace</h3>
              </div>
              <p className="text-gray-400">Inspiring designers and developers worldwide with quality content.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                {categories.slice(1).map(cat => (
                  <li key={cat}>
                    <button
                      onClick={() => {
                        setSelectedCategory(cat);
                        navigateTo('articles');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => navigateTo('articles')} className="hover:text-white transition-colors">All Articles</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Stay Connected</h4>
              <p className="text-gray-400 mb-4">Subscribe for the latest updates</p>
              <button
                onClick={() => {
                  navigateTo('home');
                  setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 100);
                }}
                className="px-6 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
              >
                Subscribe Now
              </button>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 CreativeSpace. Built by Giorgos Taousanis. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
