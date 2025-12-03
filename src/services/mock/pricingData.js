// Mock pricing data for the application
export const pricingPlans = [
  {
    id: 1,
    name: "Basic",
    description: "Perfect for small property managers just getting started",
    price: 49,
    billingCycle: "monthly",
    features: [
      "Up to 10 property listings",
      "Basic analytics",
      "Email support",
      "Standard listing visibility",
      "Basic tenant screening"
    ],
    isPopular: false,
    isEnterprise: false
  },
  {
    id: 2,
    name: "Professional",
    description: "Ideal for growing property management businesses",
    price: 99,
    billingCycle: "monthly",
    features: [
      "Up to 50 property listings",
      "Advanced analytics",
      "Priority email support",
      "Enhanced listing visibility",
      "Comprehensive tenant screening",
      "Document management",
      "Payment processing"
    ],
    isPopular: true,
    isEnterprise: false
  },
  {
    id: 3,
    name: "Enterprise",
    description: "For large property management companies with complex needs",
    price: 249,
    billingCycle: "monthly",
    features: [
      "Unlimited property listings",
      "Enterprise-grade analytics",
      "24/7 dedicated support",
      "Premium listing visibility",
      "Advanced tenant screening",
      "Document management",
      "Payment processing",
      "API access",
      "Custom integrations",
      "Dedicated account manager"
    ],
    isPopular: false,
    isEnterprise: true
  },
  {
    id: 4,
    name: "Basic Annual",
    description: "Perfect for small property managers just getting started",
    price: 470,
    billingCycle: "annual",
    features: [
      "Up to 10 property listings",
      "Basic analytics",
      "Email support",
      "Standard listing visibility",
      "Basic tenant screening"
    ],
    isPopular: false,
    isEnterprise: false,
    discount: "20% off"
  },
  {
    id: 5,
    name: "Professional Annual",
    description: "Ideal for growing property management businesses",
    price: 950,
    billingCycle: "annual",
    features: [
      "Up to 50 property listings",
      "Advanced analytics",
      "Priority email support",
      "Enhanced listing visibility",
      "Comprehensive tenant screening",
      "Document management",
      "Payment processing"
    ],
    isPopular: true,
    isEnterprise: false,
    discount: "20% off"
  },
  {
    id: 6,
    name: "Enterprise Annual",
    description: "For large property management companies with complex needs",
    price: 2390,
    billingCycle: "annual",
    features: [
      "Unlimited property listings",
      "Enterprise-grade analytics",
      "24/7 dedicated support",
      "Premium listing visibility",
      "Advanced tenant screening",
      "Document management",
      "Payment processing",
      "API access",
      "Custom integrations",
      "Dedicated account manager"
    ],
    isPopular: false,
    isEnterprise: true,
    discount: "20% off"
  }
];

// Function to get all pricing plans
export const getAllPricingPlans = () => {
  return Promise.resolve(pricingPlans);
};

// Function to get pricing plans by billing cycle
export const getPricingPlansByBillingCycle = (cycle) => {
  const plans = pricingPlans.filter(plan => plan.billingCycle === cycle);
  return Promise.resolve(plans);
};

// Function to get a pricing plan by ID
export const getPricingPlanById = (id) => {
  const plan = pricingPlans.find(plan => plan.id === parseInt(id));
  if (plan) {
    return Promise.resolve(plan);
  }
  return Promise.reject(new Error('Pricing plan not found'));
};

// Function to get the most popular plan
export const getPopularPricingPlan = () => {
  const popularPlan = pricingPlans.find(plan => plan.isPopular);
  return Promise.resolve(popularPlan || pricingPlans[0]);
};