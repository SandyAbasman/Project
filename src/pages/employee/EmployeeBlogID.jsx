import { useEffect, useState } from "react";
import Upperlayout from "../../components/Upperlayout";
import { ArrowLeft, Mail } from "lucide-react";
import Button from "../../components/Button";
import Loading from "../../components/Loading";
import { Link, useParams } from "react-router";
import {
  useGetBlogMutation,
  useGetBlogPostByIdQuery,
} from "../../redux/profileSlice";

// Mock data for single blog post
// const mockBlog = {
//   id: 1,
//   title: "The Future of Construction Hiring",
//   content: `The construction industry is undergoing significant changes in hiring practices. With the advent of new technologies and changing workforce demographics, employers need to adapt to stay competitive.

//   In recent years, we've seen a marked shift towards digital platforms for recruitment. Mobile-friendly applications, video interviews, and AI-powered candidate screening are becoming standard practices. These technologies not only streamline the hiring process but also help reach a wider pool of qualified candidates.

//   Another critical development is the growing emphasis on skills-based hiring. Traditional credentials are being supplemented with practical skill assessments. Many firms are now using virtual reality simulations to test candidates' abilities in realistic job scenarios before making hiring decisions.

//   Workforce development programs are also playing a crucial role. Partnerships between construction companies and vocational schools are helping to bridge the skills gap. These programs often include:
//   - Apprenticeship opportunities
//   - Certification courses
//   - Safety training modules
//   - Leadership development tracks

//   The industry is also seeing increased diversity initiatives. Companies that prioritize inclusive hiring practices are reporting better team performance and innovation. This includes targeted outreach programs and mentorship opportunities for underrepresented groups in construction.

//   As we look to the future, sustainability skills will become increasingly important. With green building practices and renewable energy projects on the rise, workers with LEED certifications and experience in eco-friendly construction methods will be in high demand.

//   Employers who embrace these changes and invest in both technology and human capital will be best positioned for success in the coming decade. The key will be finding the right balance between technological efficiency and maintaining the human touch that's so crucial in our industry.`,
//   image: "/images/blogImage.svg",
//   tags: [{ id: 1, text: "Hiring Trends" }],
//   created_at: "2024-03-15T08:00:00Z",
// };

const EmployeeBlogID = () => {
  const { id } = useParams();
  const { data: blog, isLoading } = useGetBlogPostByIdQuery(id);
  const [blogPost, setBlogPost] = useState(null);
  const [page] = useState(0);
  const [related, setRelated] = useState();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [getBlog] = useGetBlogMutation();

  useEffect(() => {
    const fetchBlogPosts = async () => {
      setLoading(true);
      try {
        const res = await getBlog(page).unwrap();
        setRelated(res);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogPosts();
  }, [page, getBlog]);

  useEffect(() => {
    // Simulate API call with mock data
    const timer = setTimeout(() => {
      setBlogPost(blog);
      //   setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [blog]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribed with email:", email);
    setEmail("");
  };

  if (isLoading || loading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-start gap-[1.69rem] bg-inherit px-[0.1rem] pb-[1rem] md:px-0">
      <Upperlayout />
      <Link to={"/employee/blog"}>
        <p className="flex items-center gap-[0.5rem] text-Semi-bold-Title-Large text-primary-40">
          <ArrowLeft /> Back
        </p>
      </Link>
      <div className="flex h-auto w-full flex-row items-center justify-start md:items-center md:justify-between">
        <div className="item-start flex w-full flex-shrink-0 flex-col gap-[0.5rem] md:w-fit md:gap-[0.6875rem]">
          <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">
            {blog.title}
          </h2>
          <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
            {blog.tags.map((tag, index) => (
              <p key={index}>{tag.text}</p>
            ))}
          </p>
        </div>
      </div>

      {blogPost ? (
        <div className="flex h-auto w-full flex-col items-start gap-[2rem] self-stretch bg-inherit md:flex-row">
          <div className="flex w-full flex-col items-start rounded-[1.5rem] md:w-[70%]">
            <img
              src={blogPost.image}
              className="w-full rounded-t-[1.5rem] object-cover md:h-[400px]"
              alt="Main blog"
            />
            <div className="flex w-full flex-col items-start gap-[1rem] bg-white p-[1.5rem]">
              <div className="flex items-center gap-[1.875rem]">
                <p className="flex items-center justify-center gap-[0.625rem] rounded-[6.25rem] bg-primary-98 px-[0.625rem] py-[0.5rem] text-Regular-Body-Medium text-primary-20">
                  {blogPost.tags[0].text}
                </p>
                <p className="text-Regular-Body-Medium text-primary-10">
                  {formatDate(blogPost.created_at)}
                </p>
              </div>
              <h1 className="text-Semi-bold-Title-Large text-primary-10">
                {blogPost.title}
              </h1>
              <div className="prose text-Regular-Body-Large text-neutral-40">
                {blogPost?.content?.split("\n").map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[2rem] md:w-[30%]">
            <div className="flex w-full flex-col items-start gap-[1rem]">
              <div className="hidden w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem] md:flex">
                <h2 className="text-xl text-primary-10 md:text-Semi-bold-Title-Large">
                  More Post
                </h2>
                <div className="flex w-full flex-col items-start gap-[1rem]">
                  {related.slice(0, 3).map((post) => (
                    <Link
                      className="w-full"
                      key={post.id}
                      to={`/employee/singleblog/${post.id}`}
                    >
                      <div className="flex w-full flex-col items-start gap-[1rem] rounded-[0.5rem] bg-primary-98 p-[1rem] md:flex-row">
                        <img
                          src={post.image || "/images/Imageblogsmall.svg"}
                          className="h-auto w-full rounded-[0.5rem] md:h-[5rem] md:w-[5rem]"
                          alt={post.title}
                        />
                        <div className="flex flex-col items-start gap-[0.5rem]">
                          <h3 className="text-lg text-primary-10 md:text-Semi-bold-Body-Large">
                            {post.title}
                          </h3>
                          <p className="text-Regular-Body-Large text-neutral-40">
                            {formatDate(post.created_at)}
                          </p>
                          <p className="line-clamp-2 text-Regular-Body-Large text-neutral-40">
                            {post.content}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col items-start gap-[1.5rem] rounded-[1.5rem] bg-white p-[1.5rem]">
              <h3 className="flex items-center gap-[0.5rem] text-Semi-bold-Title-Large text-primary-10">
                <Mail className="h-[1.5rem] w-[1.5rem]" /> Stay Updated!
              </h3>
              <div className="flex w-full flex-col gap-[1rem]">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex h-[2.9375rem] w-full items-center rounded border border-neutral-80 px-[1rem] py-[0.8125rem] outline-none"
                />
                <Button className="w-full" onClick={handleSubscribe}>
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-64 w-full items-center justify-center text-primary-40">
          Article not found
        </div>
      )}
    </div>
  );
};

export default EmployeeBlogID;
