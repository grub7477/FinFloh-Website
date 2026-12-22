import axios from "axios";
import Link from "next/link";
import HeadComponent from "../../components/Common/HeadComponent";
import WebsiteLayout from "../../components/Layouts/WebsiteLayout";
import generateUtmUrls from "../../utils/utmUrls";
import { PRODUCT } from "../../components/Common/ProductArea";
import { CategoryDate, parsePost } from ".";
import { useEffect, useState } from "react";
import NewNewsLetter from "../../components/Common/NewNewsLetter";
import ProductSidebar from "../../components/Sections/ProductSidebar/productSidebar";

const utmURLs = generateUtmUrls("blog_page");
export const PRODUCT_INFO_MAP_blog = {
  [PRODUCT.Integration]: {
    title: "Invoice Automation",
    url_navbar: utmURLs.integrationsAndInvoiceVerification_navbar,
    url_footer: utmURLs.integrationsAndInvoiceVerification_footer,
    url_otherProducts: utmURLs.integrationsAndInvoiceVerification_otherProducts,
  },
  [PRODUCT.CollaborativeCommunication]: {
    title: "Dispute Resolution",
    url_navbar: utmURLs.collaborativeCommunication_navbar,
    url_footer: utmURLs.collaborativeCommunication_footer,
    url_otherProducts: utmURLs.collaborativeCommunication_otherProducts,
  },
  [PRODUCT.AIDrivenCollections]: {
    title: "Collections",
    url_navbar: utmURLs.accountsReceivableCollections_navbar,
    url_footer: utmURLs.accountsReceivableCollections_footer,
    url_otherProducts: utmURLs.accountsReceivableCollections_otherProducts,
  },
  [PRODUCT.BuyerIntelligence]: {
    title: "Credit Scoring & Decisions",
    url_navbar: utmURLs.creditdecisioning_navbar,
    url_footer: utmURLs.creditdecisioning_footer,
    url_otherProducts: utmURLs.creditdecisioning_otherProducts,
  },

  [PRODUCT.AutomatedCashApp]: {
    title: "Cash Application",
    url_navbar: utmURLs.automatedCashApplication_navbar,
    url_footer: utmURLs.automatedCashApplication_footer,
    url_otherProducts: utmURLs.automatedCashApplication_otherProducts,
  },
};

// const BLOG_PRODUCTS_SIDEBAR_ORDER = [
//   PRODUCT.Integration,
//   PRODUCT.AIDrivenCollections,
//   PRODUCT.AutomatedCashApp,
//   PRODUCT.BuyerIntelligence,
// ];

// const BlogProductsSidebar = () => (
//   <aside className="blog-products-sidebar" aria-label="FinFloh products">
//     <div className="blog-products-sidebar-card">
//       <header className="blog-products-sidebar-header">
//         <span className="blog-products-sidebar-eyebrow">Solutions</span>
//         <p className="blog-products-sidebar-lede">
//           Explore the FinFloh order-to-cash platform
//         </p>
//       </header>
//       <nav className="blog-products-sidebar-nav" aria-label="Product pages">
//         {BLOG_PRODUCTS_SIDEBAR_ORDER.map((key) => {
//           const info = PRODUCT_INFO_MAP_blog[key];
//           if (!info) return null;
//           return (
//             <Link key={key} href={info.url_navbar}>
//               <a className="blog-products-sidebar-link">
//                 <span className="blog-products-sidebar-link-text">
//                   {info.title}
//                 </span>
//                 <span className="blog-products-sidebar-chevron" aria-hidden="true">
//                   ›
//                 </span>
//               </a>
//             </Link>
//           );
//         })}
//       </nav>
//       <div className="blog-products-sidebar-highlight">
//         <Link href="/flohsense-ai-agent">
//           <a className="blog-products-sidebar-link blog-products-sidebar-link--flohsense">
//             <span className="blog-products-sidebar-link-text">FlohSense AI</span>
//             <span className="blog-products-sidebar-badge">New</span>
//             <span className="blog-products-sidebar-chevron" aria-hidden="true">
//               ›
//             </span>
//           </a>
//         </Link>
//       </div>
//     </div>
//   </aside>
// );

const RelatedPost = ({ post }) => (
  <div className="related-post-container">
    {/* <div className="related-post-img">
      {post?.img && <img src={post?.img} loading="lazy" alt={post?.title} />}
    </div> */}
    <div className="related-post-content">
      <CategoryDate category={post?.context} />

      <a href={`/blog/${post?.slug}`}>
        <h4 dangerouslySetInnerHTML={{ __html: post?.title }}></h4>
      </a>
      <div>{post?.date}</div>

      {/* <div
        className="related-post-excerpt"
        dangerouslySetInnerHTML={{ __html: post?.excerpt }}
      ></div> */}
    </div>
  </div>
);

const RelatedPosts = ({ posts }) => {
  if (!posts?.length) return null;

  const limitedPosts = posts.slice(0, 2);

  return (
    <div className="related-posts-grid">
      {limitedPosts.map((post) => (
        <RelatedPost key={post.id} post={post} />
      ))}
    </div>
  );
};

const Post = ({ post }) => {
  const [isFixed, setIsFixed] = useState(true);

  const rewriteContentUrls = (html) => {
    if (!html) return html;
    let updated = html.replace(
      /https?:\/\/blog\.finfloh\.com(?!\/wp-)/g,
      "https://finfloh.com/blog",
    );

    const siteSlugs = [
      "book-a-demo",
      "pricing",
      "about-us",
      "privacy-policy",
      "terms-of-use",
      "podcast",
      "why-finfloh",
      "free-trial",
      "get-a-quote",
      "refer",
      "roi-calculator",
      "glossary",
      "awards",
      "cookie-policy",
      "credit-decisioning",
      "collaborative-communication",
      "invoice-automation",
      "accounts-receivable-collections",
      "flohsense-ai-agent",
      "product-hunt",
      "lp",
      "homePage-pricing",
      "free-credit-score",
    ];

    const slugAlternation = siteSlugs.join("|");
    const rootPageRegex = new RegExp(
      `https://finfloh\\.com/blog/(${slugAlternation})(?=[$/\\"?#])|https://finfloh\\.com/blog/(${slugAlternation})$`,
      "g",
    );

    updated = updated.replace(rootPageRegex, (match) => {
      return match.replace("https://finfloh.com/blog/", "https://finfloh.com/");
    });

    return updated;
  };

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const blogContent = document.querySelector(".container-main");
  //     const header = document.querySelector(".blog-header-content");
  //     const newsletter = document.querySelector(".newsletter");

  //     if (!blogContent || !header || !newsletter) return;

  //     const blogBottom = blogContent.getBoundingClientRect().bottom;
  //     const headerHeight = header.offsetHeight;
  //     console.log("blogBottom", blogBottom);
  //     console.log("headerHeight", headerHeight);

  //     if (blogBottom <= headerHeight) {
  //       // Stop fixing the header when it reaches the end of the blog content
  //       setIsFixed(false);
  //     } else {
  //       // Keep the header fixed while inside the blog content
  //       setIsFixed(true);
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);
  useEffect(() => {
    const handleAnchorClick = (event) => {
      if (event.target.tagName === "A" && event.target.hash) {
        event.preventDefault(); // Prevent default scroll behavior

        const targetId = event.target.hash.substring(1); // Remove the `#`
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const headerOffset = 80; // Adjust this value based on your fixed header height
          const elementPosition =
            targetElement.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);
  return (
    <WebsiteLayout>
      <HeadComponent
        title={post?.metaTitle || post?.title}
        description={post?.description}
        canonicalUrl={post?.canonical_url}
      />
      <div className="bg-container">
        <div className="container-main">
          <div className="blog-header">
            <div className="blog-header-content">
              <div className="blog-header-start">
                <div
                  style={{ color: "#00954A", marginBottom: "0px" }}
                  dangerouslySetInnerHTML={{ __html: post?.category }}
                ></div>
                <div
                  style={{ color: "#fff" }}
                  dangerouslySetInnerHTML={{ __html: post?.date }}
                ></div>
              </div>
              <div className="blog-header-middle">
                <h1
                  style={{ color: "#fff" }}
                  dangerouslySetInnerHTML={{ __html: post?.title }}
                ></h1>
              </div>
            </div>
            <div className="blog-header-img">
              <img src={post?.imgURL} loading="lazy" alt="blog post finfloh" />
            </div>
          </div>
          <div className="blog-post-body-with-sidebar">
            <div className="blog-imgAndContents">
              <div className="blog-header-end">
                <img
                  src={post?.authorDetail?.avatarURL}
                  alt="blog post finfloh"
                />
                <div class="blog-author">
                  <p className="blog-author__highlight">Author</p>
                  <p
                    dangerouslySetInnerHTML={{
                      __html: post?.authorDetail?.name,
                    }}
                  ></p>
                </div>
              </div>
              <div
                className="blog-post-content-all"
                dangerouslySetInnerHTML={{
                  __html: rewriteContentUrls(post?.content),
                }}
              ></div>

              <RelatedPosts posts={post?.relatedPosts} />

              {/* newsletters section */}

              <div className="about-calculate-container">
                <div className="about-calculate-content">
                  <p
                    className="about-calculate-heading"
                    style={{ color: "#fff" }}
                  >
                    Take Control of Your <br /> Order-to-Cash Journey Today!
                  </p>
                </div>
                <div className="cal-btn">
                  <a
                    target="_blank"
                    // className="quote_anchor"
                    href={
                      "https://finfloh.com/book-a-demo?utm_source=blog_page_cta&utm_medium=finfloh_website"
                    }
                  >
                    <button className="quote-roi-btn">
                      Talk to us
                      <img src="/images/Redirect-roi.svg" alt="redirect-logo" />
                    </button>
                  </a>
                </div>
              </div>
            </div>
            {<ProductSidebar />}
          </div>
        </div>
      </div>
      <NewNewsLetter
        heading="Subscribe to FinFloh's Blog"
        text="Stay updated with the latest Invoice-to-Cash insights, best practices & trends"
      />
    </WebsiteLayout>
  );
};
export async function getServerSideProps({ req, query }) {
  const { data: post } = await axios.get(
    `https://blogfinflohcom.wpcomstaging.com/wp-json/wp/v2/posts?slug=${query.slug}`,
  );
  if (post.length === 0) {
    return {
      notFound: true,
    };
  }

  const author = await axios
    .get(
      `https://blogfinflohcom.wpcomstaging.com/wp-json/wp/v2/users/${post[0]?.author}`,
    )
    .catch(() => {});

  const media = await axios
    .get(
      `https://blogfinflohcom.wpcomstaging.com/wp-json/wp/v2/media/${post[0]?.featured_media}`,
    )
    .catch(() => {});

  const categories = await axios
    .get(
      `https://blogfinflohcom.wpcomstaging.com/wp-json/wp/v2/categories?include=${post[0]?.categories?.join(
        ",",
      )}`,
    )
    .catch(() => {});

  // Fetch author data for related posts
  const relatedPosts = post[0]?.["jetpack-related-posts"] || [];

  return {
    props: {
      post: parsePost({
        ...post[0],
        authorDetail: author?.data || {
          avatar_urls: {
            ["96"]: "",
          },
        },
        media: media?.data,
        category: categories?.data[0]?.name,
        "jetpack-related-posts": relatedPosts,
      }),
    },
  };
}

export default Post;
