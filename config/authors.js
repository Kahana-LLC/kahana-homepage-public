// Default avatar placeholder
const DEFAULT_AVATAR =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%233C584A"%3E%3Cpath d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"%2F%3E%3C%2Fsvg%3E';

const authors = {
  "Zainab Mansoor Ali Siddique": {
    name: "Zainab Mansoor Ali Siddique",
    role: "Marketing",
    bio: "",
    linkedinProfile: "https://www.linkedin.com/in/zenobe-mansoor-ali/",
    avatar: "/assets/headshots/zainab_mansoor_ali_siddique.png",
  },
  "Adam Kershner": {
    name: "Adam Kershner",
    role: "Founder",
    bio: "Founder of Kahana. Building hubs, clubs, and honest creator tools — and writing the case studies as we ship.",
    linkedinProfile: "https://www.linkedin.com/in/adam-kershner/",
    xProfile: "https://x.com/adam_kershner",
    avatar: "/assets/headshots/adam_kershner.jpg",
    portfolioSlug: "adam-kershner",
  },
  "Jordan Kern": {
    name: "Jordan Kern",
    role: "CMO",
    bio: "Jordan is the CMO of Kahana, where he leads marketing and sales strategy. With expertise in SaaS and performance marketing, he focuses on driving business growth through strategic team leadership and data-driven decision making.",
    linkedinProfile: "https://www.linkedin.com/in/jordankern/",
  },
  "Vruksha Joshi": {
    name: "Vruksha Joshi",
    role: "Engineer",
    bio: "I'm self-motivated and really enjoy working towards a goal. What drives me is the sense of progress and the satisfaction of achieving something meaningful. To reach my goals, I focus on building confidence in my abilities and trusting the process. I believe that consistent effort, along with learning from challenges along the way, will get me to where I want to be.",
    linkedinProfile: "https://www.linkedin.com/in/vruksha-joshi-576a9818b/",
  },
  "Jescetta Joy": {
    name: "Jescetta Joy",
    role: "Product Strategy",
    bio: "Jescetta brings extensive product management experience from Walmart and holds a Master of Engineering Management from Duke University. As a Certified Scrum Product Owner (CSPO), she specializes in crafting purposeful innovations that drive meaningful impact. Her approach combines strategic thinking with a deep commitment to solving real-world problems that make a difference in people's lives.",
    linkedinProfile: "https://www.linkedin.com/in/jescetta-joy/",
  },
  "Sonakshi Singh": {
    name: "Sonakshi Singh",
    role: "Product Marketing Manager",
    bio: "Sonakshi is a Product Marketing Manager at Kahana, where she blends customer insights, creative storytelling, and strategic thinking to drive product adoption and user engagement. With experience spanning B2B SaaS, D2C, and AI-driven platforms, she is passionate about crafting compelling go-to-market strategies that resonate with users and fuel sustainable growth.",
    linkedinProfile: "https://www.linkedin.com/in/sonakshisingh27/",
  },
  "Venkesh Agarwal": {
    name: "Venkesh Agarwal",
    role: "Product & Analytics",
    bio: "Venkesh Agarwal is a Product Manager at Kahana, where he supports cross-functional initiatives that blend product development with data-driven product marketing. He focuses on campaign strategy, performance analytics, and user-centric solutions that drive engagement and growth. With a foundation in technical execution and strategic insight, Venkesh helps shape products that resonate deeply with users and scale effectively in the market.",
    linkedinProfile: "https://www.linkedin.com/in/venkesh-agarwal/",
  },
  "Vedant Gupta": {
    name: "Vedant Gupta",
    role: "Product Manager",
    bio: "Vedant is a Product Manager at Kahana, where he leads product development and go-to-market strategy for secure enterprise browser solutions. Combining technical insight with customer empathy, he partners with engineering and design to deliver intuitive, scalable products that enhance enterprise security and user productivity.",
    linkedinProfile: "https://www.linkedin.com/in/vedantgupta23/",
    avatar: "/assets/headshots/vedant_gupta.jpg",
  },
  "Shivangi Chamoli": {
    name: "Shivangi Chamoli",
    role: "Data Analyst",
    bio: "Shivangi is a Data Analyst at Kahana, working at the intersection of data and marketing to drive user engagement, product adoption, and business growth. She analyzes user behavior and platform interaction data to uncover insights that shape marketing strategies, optimize onboarding and retention, and inform go-to-market initiatives. Collaborating with product, strategy, and marketing teams, she helps align data-driven decisions with customer needs and business outcomes.",
    linkedinProfile: "https://www.linkedin.com/in/shivangichamoli/",
  },
  "Vinit Juneja": {
    name: "Vinit Juneja",
    role: "Product Manager",
    bio: "Vinit is a product manager at Kahana, where he researches more about AI tools and customer insights and uses strategic thinking to drive product adoption and user engagement. With experience in creating AI automated tools, working with big tech Companies like Samsung, he is passionate about the product and obsessed with how customers think!",
    linkedinProfile: "https://www.linkedin.com/in/vinitjuneja",
  },
  "Saideep Pajjuri": {
    name: "Saideep Pajjuri",
    role: "Software Engineer",
    bio: "Saideep is a software engineer at Kahana who thrives on solving complex problems and bringing innovative solutions to life across both hardware and software domains. Known for his passion for optimizing systems and driving ideas from concept to reality, he is always excited to take on new challenges and continuously learn and grow along the way.",
    linkedinProfile: "https://www.linkedin.com/in/saideep-pajjuri/",
  },
  "Shalvi Save": {
    name: "Shalvi Save",
    role: "Product Manager",
    bio: "Shalvi is a dynamic product manager fueled by meaningful challenges that ignite innovation and create positive impact. Holding a degree in Engineering Management from Duke University, she leverages her expertise in Lean Manufacturing and Supply Chain Management to drive efficient, high-impact solutions. With a focus on growth, learning, and real-world problem-solving, Shalvi sets ambitious, outcome-oriented goals to build products that transform industries and improve lives.",
    linkedinProfile: "https://www.linkedin.com/in/shalvi-save/",
    avatar: "/assets/headshots/shalvi_save.jpg",
  },
  "Fahiza Syed": {
    name: "Fahiza Syed",
    role: "Product Manager",
    bio: "Fahiza is an innovative product manager passionate about tackling complex challenges in Generative AI, APIs, product management, contact centers, pricing, and monetization. With 5 years of SaaS experience in software development and technical product management, including a proven track record at Verizon India, she has driven significant cost savings, accelerated go-to-market strategies, and enhanced user experiences through effective cross-functional collaboration with internal (engineering & UX) and external (sales, marketing) stakeholders. Specializing in Technology Strategy and Product Management, Fahiza sets ambitious, outcome-oriented goals to deliver transformative products that optimize operations and elevate customer experiences.",
    linkedinProfile: "https://www.linkedin.com/in/fahiza-aafreen-syed/",
    avatar: "/assets/headshots/fahiza_syed.jpg",
  },

  "Konika Dhull": {
    name: "Konika Dhull",
    role: "Product and Data Analyst",
    bio: "I am an enthusiast about bridging Computer Science and Business together with a strong interest in product strategy, data analysis, and emerging technologies. Passionate about the intersection of tech and innovation. 2x All-American athlete driven by curiosity and impact.",
    linkedinProfile: "https://www.linkedin.com/in/konika-dhull/",
  },
  "Rishikes Ramachandran": {
    name: "Rishikes Ramachandran",
    role: "Engineer",
    bio: "Rishikes specializes in engineering management, cybersecurity, and AI. Prior to Kahana, Rishikes has experience as a Project Engineer at Advance Energy Solutions and as a Manufacturing Engineer at ZF Wind Power.",
    linkedinProfile: "https://www.linkedin.com/in/rishikes-ramachandran",
    avatar: "/assets/headshots/rishikes_ramachandran.jpg",
  },
  "Hritik Chalse": {
    name: "Hritik Chalse",
    role: "Product Marketing Manager",
    bio: "Hritik is a Product Marketing Manager at Kahana, where he focuses on community engagement and research and development. With a Masters in Engineering Management from Duke University and an undergraduate background in engineering, he is dedicated to advancing innovative technology solutions.",
    linkedinProfile: "https://www.linkedin.com/in/hritik-chalse-56a0261aa/",
    avatar: "/assets/headshots/hritik_chalse.jpg",
  },
  "Nipun Manghi": {
    name: "Nipun Manghi",
    role: "Product Marketing & Business Development",
    bio: "Nipun Manghi is a dynamic professional with expertise spanning product marketing, business development, customer success, and MarTech. With a strong foundation in computer engineering and a Master of Engineering Management from Duke University, Nipun blends technical acumen with strategic storytelling to drive impactful go-to-market strategies and customer engagement. He is passionate about bridging the gap between technology and business, leveraging his experience at Fuqua I&E to deliver innovative solutions and measurable results.",
    linkedinProfile: "https://www.linkedin.com/in/nipunmanghi/",
    avatar: "/assets/headshots/nipun_manghi.jpg",
  },
  "Khyati Bhatia": {
    name: "Khyati Bhatia",
    role: "Strategy",
    bio: "I believe the best strategies start with curiosity and a good cup of chai (tea). Duke Fuqua MMS '25 | Marketing & Business Development Enthusiast | Data-Driven Strategist",
    linkedinProfile: "https://www.linkedin.com/in/khyatibhatia10/",
    avatar: "/assets/headshots/khyati_bhatia.jpg",
  },

  "Sanku Rajshree Rao": {
    name: "Sanku Rajshree Rao",
    role: "Software Engineer",
    bio: "I’m a software engineer passionate about AI and automation, with a love for creating both smart solutions and fresh bakes. Baking has taught me patience and creativity, while my experience as an orientation leader on campus helped me grow in leadership, teamwork, and collaboration. I thrive in environments where I can learn, share ideas, and build meaningful projects with others.",
    linkedinProfile: "https://www.linkedin.com/in/sanku-rajshree-rao/",
    avatar: "/assets/headshots/Rajshree_Rao.jpg",
  },
  
  "Jonathan Gans": {
    name: "Jonathan Gans",
    role: "CEO",
    bio: "Biomedical Engineering graduate from Duke University, previously in Deloitte's corporate strategy practice, and renowned Dog Whisperer in the Windy City. Building an elegant future of work.",
    linkedinProfile: "https://www.linkedin.com/in/jonathan-gans1/",
    avatar: "/assets/headshots/jonathan_gans.jpg",

  },
  "Mohammed Muneebuddin": {
    name: "Mohammed Muneebuddin",
    role: "Cybersecurity Analyst",
    bio: "I am a cybersecurity and GRC professional with a strong background in enterprise security, compliance, and risk management. With a track record of bridging technical and business needs, I specialize in aligning security operations with regulatory requirements and organizational goals.",
    linkedinProfile: "https://www.linkedin.com/in/mmuneeb16/",
    avatar: "/assets/headshots/mohammed_muneebuddin.jpg",
  },
  "Rajrajeshwari Gaware": {
    name: "Rajrajeshwari Gaware",
    role: "Product Manager",
    bio: "Rajrajeshwari is a customer-centric Product Manager at Kahana, passionate about building products that truly serve user needs. She specializes in community-focused product management, collaborating directly with users through interviews, support, and other channels to gather feedback, understand pain points, and iterate on solutions that make a real difference. Her approach combines data-driven insights with genuine user empathy to create products that users love and actively engage with.",
    linkedinProfile: "https://www.linkedin.com/in/rajrajeshwari-gaware/",
    avatar: "/assets/headshots/rajrajeshwari_gaware.jpg",
  },
  "Durgesh Tiwari": {
    name: "Durgesh Tiwari",
    role: "Software Engineer",
    bio: "Durgesh is a software engineer at Kahana specializing in both software and hardware engineering with a passion for augmented and virtual reality technologies. He brings expertise in developing immersive AR/VR browser solutions and cutting-edge spatial computing applications. With a strong foundation in full-stack development and hardware integration, Durgesh focuses on creating seamless user experiences that bridge the gap between digital and physical worlds through innovative AR/VR products.",
    linkedinProfile: "https://www.linkedin.com/in/durgesh98/",
    avatar: "/assets/headshots/durgesh_tiwari.jpg",
  },
  "Ankit Sai Allam": {
    name: "Ankit Sai Allam",
    role: "Product Management Intern",
    bio: "I'm Ankit Sai Allam, someone loves solving complex problems through thoughtful strategy and teamwork. I've worked on AI tools, and I'm passionate about building things that are both useful and meaningful.",
    linkedinProfile: "https://www.linkedin.com/in/ankitsai/",
    avatar: "/assets/headshots/ankit_sai_allam.png",
  },
  "Pallavi M": {
    name: "Pallavi M",
    role: "Security",
    bio: "I am someone who is driven by growth and meaningful progress. I enjoy taking initiative, building things from scratch, and pushing myself beyond my comfort zone. I value discipline, consistency, and continuous self-improvement, and I'm always looking for ways to turn ideas into practical outcomes. Challenges motivate me, and I see every experience as an opportunity to learn, refine my thinking, and evolve both personally and professionally.",
    linkedinProfile: "https://www.linkedin.com/in/pallavi-m-ise/",
    avatar: "/assets/headshots/pallavi_m.png",
  },
  "Rohan Mehere": {
    name: "Rohan Mehere",
    role: "Product Manager",
    bio: "With a background across Product Management, Technical Sales and Customer Success, I'm driven by the tangible sense of progress that comes from solving complex problems. I thrive at the intersection of technical innovation and business strategy. My professional journey is fueled by a belief in consistent effort and the satisfaction of seeing a project move from a conceptual \"pain point\" to a high-impact solution.",
    linkedinProfile: "https://www.linkedin.com/in/rohan-mehere/",
    avatar: "/assets/headshots/rohan_mehere.png",
  },
  "Ravi Chandra Dasari": {
    name: "Ravi Chandra Dasari",
    role: "Data Analyst",
    bio: "I'm a data analyst with hands-on experience turning large, messy datasets into clear insights that drive business decisions. I work across SQL, Excel, Power BI, and Python to analyze performance, build dashboards, and help teams move from intuition to evidence.",
    linkedinProfile: "https://www.linkedin.com/in/ravi-chandra-dasari/",
    avatar: "/assets/headshots/ravi_chandra_dasari.png",
  },
  "Abhinav Chandra": {
    name: "Abhinav Chandra",
    role: "Product Marketing Manager",
    bio: "I'm Abhinav Chandra, a pragmatic, execution-focused Product Marketing Manager with over 5 years of hands-on B2B SaaS experience. Throughout my career across all my roles in recent years I am someone who has owned end-to-end GTM strategies of multiple product suites, worked on refining ideal customer profiles to attract, acquire and retain end users delivering PLG motion and PLS motion and driving lifecycle and growth marketing initiatives, accelerated demand generation and shaped product positioning and messaging. I have led 0-to-1 MVP launches that transform complex AI-powered platforms into compelling, high-ROI customer value propositions and predictable revenue engines along with leading ABM initiatives, I live in Voice of the Customer changelog and user data. I like to be seen like an evangelist between Product, Sales and Customer Success, living in the roadmap while driving business and revenue impact.",
    linkedinProfile: "https://www.linkedin.com/in/abhinav--chandra/",
    avatar: "/assets/headshots/Abhinav.jpg",
  },
  
};

module.exports = authors;
