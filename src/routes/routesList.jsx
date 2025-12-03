import {lazy} from "react";

// Auth Pages
const Signup = lazy(() => import("../pages/auth/signup"));
const TenantSignup = lazy(() => import("../pages/auth/tenant/signup"));
const TenantVerification = lazy(() => import("../pages/auth/tenant/verification"));
const CompanySignup = lazy(() => import("../pages/auth/company/signup"));
const CompanyVerification = lazy(() => import("../pages/auth/company/verification"));
const CompanyPricing = lazy(() => import("../pages/auth/company/pricing"));
const CompanyPayment = lazy(() => import("../pages/auth/company/payment"));
const Login = lazy(() => import("../pages/auth/login"));

// Front Pages
const Landing = lazy(() => import("../pages/front/Landing"));
const Listings = lazy(() => import("../pages/front/Listings"));
const Pricing = lazy(() => import("../pages/front/Pricing"));

// Dashboard Pages
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));
const Explore = lazy(() => import("../pages/dashboard/Explore"));
const NearYou = lazy(() => import("../pages/dashboard/NearYou"));
const PropertyDetails = lazy(() => import("../pages/dashboard/PropertyDetails"));

const ROUTES = {
  // Front Pages
  home: {
    path: "/",
    isPrivate: false,
    component: Landing,
    title: "Home",
  },
  listings: {
    path: "/listings",
    isPrivate: false,
    component: Listings,
    title: "Property Listings",
  },
  pricing: {
    path: "/pricing",
    isPrivate: false,
    component: Pricing,
    title: "Pricing Plans",
  },
  propertyDetails: {
    path: "/properties/:id",
    isPrivate: false,
    component: PropertyDetails,
    title: "Property Details",
  },

  // Auth Pages
  login: {
    path: "/login",
    isPrivate: false,
    component: Login,
    title: "Login",
  },
  signup: {
    path: "/signup",
    isPrivate: false,
    component: Signup,
    title: "Signup",
  },
  tenantSignup: {
    path: "/signup/tenant",
    isPrivate: false,
    component: TenantSignup,
    title: "Tenant Signup",
  },
  tenantVerification: {
    path: "/signup/tenant/verification",
    isPrivate: false,
    component: TenantVerification,
    title: "Verify Your Account",
  },
  companySignup: {
    path: "/signup/company",
    isPrivate: false,
    component: CompanySignup,
    title: "Company Signup",
  },
  companyVerification: {
    path: "/signup/company/verification",
    isPrivate: false,
    component: CompanyVerification,
    title: "Verify Your Account",
  },
  companyPricing: {
    path: "/signup/company/pricing",
    isPrivate: false,
    component: CompanyPricing,
    title: "Choose a Plan",
  },
  companyPayment: {
    path: "/signup/company/payment",
    isPrivate: false,
    component: CompanyPayment,
    title: "Payment Details",
  },

  // Dashboard Pages
  dashboard: {
    path: "/dashboard",
    isPrivate: true,
    component: Dashboard,
    title: "Dashboard",
  },
  explore: {
    path: "/explore",
    isPrivate: true,
    component: Explore,
    title: "Explore Properties",
  },
  nearYou: {
    path: "/near-you",
    isPrivate: true,
    component: NearYou,
    title: "Properties Near You",
  }
}

export default ROUTES;
