import React from 'react';
import { Link } from 'react-router-dom';

const SinglePostBody = () => {
  return (
    <div className="single-post-body">
      {/* Hero / Title Area */}
      <section className="relative bg-[#1A1A1A] pt-[180px] pb-[120px] lg:pt-[240px] lg:pb-[160px]">
        <div className="container mx-auto px-4">
          <div className="max-w-[900px] mx-auto text-center">
            <span className="inline-block text-[14px] font-medium uppercase tracking-[2px] text-[#FF6B35] mb-5">
              Food &amp; Restaurant
            </span>
            <h1 className="text-white text-[32px] leading-[1.2] md:text-[48px] lg:text-[60px] font-bold mb-8">
              The Art of Crafting Perfect Flavors in Modern Cuisine
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[#B5B5B5] text-[15px]">
              <div className="flex items-center gap-3">
                <img
                  src="/images/avatar.jpg"
                  alt="Author"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <span className="text-white font-medium">By John Carter</span>
              </div>
              <span className="hidden sm:inline-block w-[1px] h-4 bg-[#3D3D3D]" />
              <span>March 15, 2024</span>
              <span className="hidden sm:inline-block w-[1px] h-4 bg-[#3D3D3D]" />
              <span>5 Min Read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="relative -mt-[60px] lg:-mt-[80px] pb-[60px] lg:pb-[80px]">
        <div className="container mx-auto px-4">
          <div className="max-w-[1200px] mx-auto overflow-hidden rounded-[16px]">
            <img
              src="/images/post-featured.jpg"
              alt="Featured"
              className="w-full h-[280px] md:h-[420px] lg:h-[560px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-[80px] lg:pb-[120px]">
        <div className="container mx-auto px-4">
          <div className="max-w-[900px] mx-auto">
            <p className="text-[#555555] text-[17px] leading-[1.8] mb-8">
              In the ever-evolving world of modern cuisine, the pursuit of perfect flavor remains
              at the heart of every great dish. From the careful selection of fresh ingredients to
              the precise balance of spices and seasonings, crafting an unforgettable culinary
              experience requires both passion and skill.
            </p>

            <p className="text-[#555555] text-[17px] leading-[1.8] mb-10">
              Our chefs believe that every plate tells a story. Whether it is a classic recipe
              passed down through generations or a bold new creation inspired by global flavors,
              the goal is always the same: to delight the senses and bring people together around
              the table.
            </p>

            <h2 className="text-[#1A1A1A] text-[26px] md:text-[34px] font-bold leading-[1.3] mb-6">
              The Importance of Fresh Ingredients
            </h2>

            <p className="text-[#555555] text-[17px] leading-[1.8] mb-8">
              Freshness is the foundation of great cooking. Locally sourced produce, seasonal
              vegetables, and high-quality proteins not only enhance the taste of a dish but also
              contribute to its nutritional value. When ingredients are at their peak, they require
              less manipulation to shine on the plate.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="overflow-hidden rounded-[12px]">
                <img
                  src="/images/post-content-1.jpg"
                  alt="Fresh ingredients"
                  className="w-full h-[260px] object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[12px]">
                <img
                  src="/images/post-content-2.jpg"
                  alt="Plated dish"
                  className="w-full h-[260px] object-cover"
                />
              </div>
            </div>

            <blockquote className="relative bg-[#F7F7F7] border-l-4 border-[#FF6B35] rounded-r-[12px] px-8 py-7 mb-10">
              <p className="text-[#1A1A1A] text-[19px] md:text-[22px] font-medium leading-[1.6] italic">
                &ldquo;Great food is not just about satisfying hunger; it is about creating
                memories that linger long after the last bite.&rdquo;
              </p>
              <cite className="block mt-4 text-[#FF6B35] text-[15px] font-semibold not-italic">
                — Chef Maria Lopez
              </cite>
            </blockquote>

            <h2 className="text-[#1A1A1A] text-[26px] md:text-[34px] font-bold leading-[1.3] mb-6">
              Balancing Flavors and Textures
            </h2>

            <p className="text-[#555555] text-[17px] leading-[1.8] mb-8">
              A truly memorable dish engages all the senses. The interplay between sweet, salty,
              sour, bitter, and umami flavors creates depth, while contrasting textures add an
              element of surprise. Achieving this balance is both an art and a science, requiring
              careful attention to detail at every stage of preparation.
            </p>

            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3 text-[#555555] text-[17px] leading-[1.8]">
                <span className="mt-[10px] w-2 h-2 rounded-full bg-[#FF6B35] flex-shrink-0" />
                <span>Choose seasonal ingredients for maximum flavor and freshness.</span>
              </li>
              <li className="flex items-start gap-3 text-[#555555] text-[17px] leading-[1.8]">
                <span className="mt-[10px] w-2 h-2 rounded-full bg-[#FF6B35] flex-shrink-0" />
                <span>Layer flavors gradually to build complexity without overpowering.</span>
              </li>
              <li className="flex items-start gap-3 text-[#555555] text-[17px] leading-[1.8]">
                <span className="mt-[10px] w-2 h-2 rounded-full bg-[#FF6B35] flex-shrink-0" />
                <span>Pay attention to plating — we eat with our eyes first.</span>
              </li>
              <li className="flex items-start gap-3 text-[#555555] text-[17px] leading-[1.8]">
                <span className="mt-[10px] w-2 h-2 rounded-full bg-[#FF6B35] flex-shrink-0" />
                <span>Taste and adjust as you go for the perfect final result.</span>
              </li>
            </ul>

            <p className="text-[#555555] text-[17px] leading-[1.8] mb-10">
              Ultimately, the art of crafting perfect flavors is a journey of continuous learning
              and experimentation. By respecting the ingredients, embracing creativity, and
              staying true to the craft, every cook can create dishes that not only satisfy but
              inspire.
            </p>

            {/* Tags & Share */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8 border-t border-[#E5E5E5]">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[#1A1A1A] font-semibold text-[15px]">Tags:</span>
                {['Cuisine', 'Flavor', 'Cooking', 'Recipes'].map((tag) => (
                  <Link
                    key={tag}
                    to="#"
                    className="px-4 py-2 rounded-full bg-[#F7F7F7] text-[#555555] text-[14px] hover:bg-[#FF6B35] hover:text-white transition-colors"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#1A1A1A] font-semibold text-[15px]">Share:</span>
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                  <Link
                    key={social}
                    to="#"
                    aria-label={social}
                    className="w-10 h-10 rounded-full bg-[#F7F7F7] flex items-center justify-center text-[#555555] hover:bg-[#FF6B35] hover:text-white transition-colors"
                  >
                    <span className="text-[13px] font-semibold uppercase">{social[0]}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / Next Navigation */}
      <section className="pb-[80px] lg:pb-[120px]">
        <div className="container mx-auto px-4">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/blog/previous-post"
              className="group flex items-center gap-5 p-6 rounded-[16px] bg-[#F7F7F7] hover:bg-[#1A1A1A] transition-colors"
            >
              <div className="w-[100px] h-[80px] rounded-[10px] overflow-hidden flex-shrink-0">
                <img
                  src="/images/post-prev.jpg"
                  alt="Previous post"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="block text-[13px] uppercase tracking-[1px] text-[#FF6B35] font-semibold mb-2">
                  Previous Post
                </span>
                <h3 className="text-[#1A1A1A] group-hover:text-white text-[18px] font-semibold leading-[1.4] transition-colors">
                  Exploring Seasonal Flavors in Everyday Cooking
                </h3>
              </div>
            </Link>

            <Link
              to="/blog/next-post"
              className="group flex items-center gap-5 p-6 rounded-[16px] bg-[#F7F7F7] hover:bg-[#1A1A1A] transition-colors md:flex-row-reverse md:text-right"
            >
              <div className="w-[100px] h-[80px] rounded-[10px] overflow-hidden flex-shrink-0">
                <img
                  src="/images/post-next.jpg"
                  alt="Next post"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="block text-[13px] uppercase tracking-[1px] text-[#FF6B35] font-semibold mb-2">
                  Next Post
                </span>
                <h3 className="text-[#1A1A1A] group-hover:text-white text-[18px] font-semibold leading-[1.4] transition-colors">
                  Secrets Behind a Perfectly Plated Dish
                </h3>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SinglePostBody;