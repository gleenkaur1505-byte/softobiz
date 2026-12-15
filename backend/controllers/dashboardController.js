const User = require("../models/User");
const Service = require("../models/Service");
const Industry = require("../models/Industry");
const CaseStudy = require("../models/CaseStudy");
const Blog = require("../models/Blog");
const Testimonial = require("../models/Testimonial");
const Job = require("../models/Job");
const Application = require("../models/Application");
const Enquiry = require("../models/Enquiry");
const ClientLogo = require("../models/ClientLogo");
const Faq = require("../models/Faq");


//It counts records from all our main MongoDB collections
//and sends the totals to the admin dashboard.
//eg: Total Services: 8, Total Blogs: 12, Total Jobs: 5

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalServices,
      totalIndustries,
      totalCaseStudies,
      totalBlogs,
      totalTestimonials,
      totalJobs,
      totalApplications,
      totalEnquiries,
      totalClientLogos,
      totalFaqs
    ] = await Promise.all([
      User.countDocuments(),
      Service.countDocuments(),
      Industry.countDocuments(),
      CaseStudy.countDocuments(),
      Blog.countDocuments(),
      Testimonial.countDocuments(),
      Job.countDocuments(),
      Application.countDocuments(),
      Enquiry.countDocuments(),
      ClientLogo.countDocuments(),
      Faq.countDocuments()
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalServices,
        totalIndustries,
        totalCaseStudies,
        totalBlogs,
        totalTestimonials,
        totalJobs,
        totalApplications,
        totalEnquiries,
        totalClientLogos,
        totalFaqs
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDashboardStats
};