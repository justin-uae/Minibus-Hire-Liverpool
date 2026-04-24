import { Link, useNavigate } from 'react-router-dom';
import { Clock, User, Bus, ChevronLeft } from 'lucide-react';
import BookingForm from '../Components/BookingForm';
import SEOHead from '../Components/SEOHead';
import staticBlogs, { type StaticBlog } from '../data/staticBlogs';

interface StaticBlogPageProps {
  slug: string;
}

export default function StaticBlogPage({ slug }: StaticBlogPageProps) {
  const navigate = useNavigate();
  const blog = staticBlogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center px-4">
          <h1 className="text-3xl font-black text-gray-900 mb-4">Page Not Found</h1>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white font-bold rounded-xl shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
            Browse All Articles
          </Link>
        </div>
      </div>
    );
  }

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.metaDescription,
    image: blog.image,
    author: {
      '@type': 'Organization',
      name: blog.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Minibus Hire Liverpool',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.minibusesliverpool.co.uk/logo.png',
      },
    },
    datePublished: blog.publishedDate,
    url: `https://www.minibusesliverpool.co.uk/${blog.slug}`,
    keywords: blog.keywords,
  };

  // Related articles: same category, excluding self, max 3
  const related = staticBlogs
    .filter((b) => b.category === blog.category && b.slug !== blog.slug)
    .slice(0, 3);

  return (
    <>
      <SEOHead
        title={blog.title}
        description={blog.metaDescription}
        keywords={blog.keywords}
        canonicalUrl={`/${blog.slug}`}
        ogImage={blog.image}
        ogType="article"
        publishedTime={blog.publishedDate}
        schema={blogSchema}
        appendSiteName={true}
      />

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-16">
        {/* Breadcrumb */}
        <div className="border-b border-gray-200 bg-white shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
              <Link to="/" className="hover:text-orange-600 font-medium transition-colors">
                Home
              </Link>
              <span className="text-gray-400">→</span>
              <Link to="/blogs" className="hover:text-orange-600 font-medium transition-colors">
                Blog
              </Link>
              <span className="text-gray-400">→</span>
              <span className="text-gray-900 font-semibold truncate">{blog.title}</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column — Article */}
            <div className="lg:col-span-6 xl:col-span-7">
              <article>
                {/* Header */}
                <header className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block bg-gradient-to-r from-orange-600 to-orange-700 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                      {blog.category}
                    </span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                    {blog.title}
                  </h1>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-orange-600" />
                      </div>
                      <span className="font-semibold text-gray-900">{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Clock className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="font-medium">{blog.readTime}</span>
                    </div>
                  </div>
                </header>

                {/* Featured Image */}
                <div className="mb-8 sm:mb-12">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-200">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: '500px' }}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none mb-12 prose-headings:text-gray-900 prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-a:text-orange-600 prose-strong:text-gray-900 prose-li:text-gray-700 prose-p:text-gray-700">
                  <div dangerouslySetInnerHTML={{ __html: blog.contentHtml }} />
                </div>

                {/* Related Articles */}
                {related.length > 0 && (
                  <div className="mt-12">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <Bus className="w-7 h-7 text-orange-600" />
                      Related Articles
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {related.map((rel) => (
                        <RelatedCard
                          key={rel.slug}
                          blog={rel}
                          onClick={() => navigate(`/${rel.slug}`)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Back link */}
                <div className="mt-12 text-center lg:text-left">
                  <Link
                    to="/blogs"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Back to All Articles
                  </Link>
                </div>
              </article>
            </div>

            {/* Right Column — Booking Form (sticky) */}
            <div className="lg:col-span-6 xl:col-span-5">
              <div className="lg:sticky lg:top-24">
                <BookingForm showTitle={false} className="shadow-2xl" />

                <div className="mt-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200 shadow-lg">
                  <h3 className="font-bold text-gray-900 text-lg mb-2 flex items-center gap-2">
                    <Bus className="w-5 h-5 text-orange-600" />
                    Why Book With Us?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 font-bold">✓</span>
                      <span>Professional drivers available 24/7</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 font-bold">✓</span>
                      <span>Premium fleet across UK</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 font-bold">✓</span>
                      <span>Best price guaranteed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-600 font-bold">✓</span>
                      <span>Instant booking confirmation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Related Article Card ───────────────────────────────────────────────────
const RelatedCard = ({ blog, onClick }: { blog: StaticBlog; onClick: () => void }) => (
  <div
    onClick={onClick}
    className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-orange-300 hover:-translate-y-2"
  >
    <div className="relative overflow-hidden h-40">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
    <div className="p-4">
      <div className="flex items-center gap-2 mb-2 text-xs text-orange-600">
        <Clock className="w-3.5 h-3.5" />
        <span className="font-medium">{blog.readTime}</span>
      </div>
      <h3 className="text-sm font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">
        {blog.title}
      </h3>
      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{blog.metaDescription}</p>
    </div>
  </div>
);
