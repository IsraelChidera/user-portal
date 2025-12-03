import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../../../layout/auth';
import api from '../../../../services/mock/api';

const CompanyPricing = () => {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from session storage
    const storedData = sessionStorage.getItem('registrationData');
    if (!storedData) {
      // If no data, redirect to signup
      navigate('/signup/company');
      return;
    }

    setUserData(JSON.parse(storedData));

    // Fetch pricing plans
    const fetchPricingPlans = async () => {
      try {
        const plans = await api.pricing.getAll();
        setPricingPlans(plans);
        
        // Set the popular plan as the default selected plan
        const popularPlan = plans.find(plan => plan.isPopular && plan.billingCycle === billingCycle);
        if (popularPlan) {
          setSelectedPlan(popularPlan.id);
        }
        
        setIsLoading(false);
      } catch (error) {
        setError('Failed to load pricing plans. Please try again.');
        setIsLoading(false);
      }
    };

    fetchPricingPlans();
  }, [navigate, billingCycle]);

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleContinue = () => {
    if (!selectedPlan) {
      setError('Please select a pricing plan to continue.');
      return;
    }

    // Store selected plan in session storage
    const selectedPlanData = pricingPlans.find(plan => plan.id === selectedPlan);
    sessionStorage.setItem('selectedPlan', JSON.stringify(selectedPlanData));

    // Navigate to payment page
    navigate('/signup/company/payment');
  };

  const filteredPlans = pricingPlans.filter(plan => 
    plan.billingCycle === billingCycle && !plan.isEnterprise
  );

  if (isLoading) {
    return (
      <AuthLayout>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="max-w-2xl">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
          Choose your plan
        </h1>
        <p className="text-gray-600 mb-6">
          Select the plan that works best for your property management needs.
        </p>
        
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        
        {/* Billing Toggle */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 p-1 rounded-lg inline-flex">
            <button
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                billingCycle === 'monthly'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </button>
            <button
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                billingCycle === 'annual'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
              onClick={() => setBillingCycle('annual')}
            >
              Annual <span className="text-green-600 font-semibold">Save 20%</span>
            </button>
          </div>
        </div>
        
        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {filteredPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`bg-white rounded-xl overflow-hidden shadow-md border cursor-pointer transition-all ${
                selectedPlan === plan.id 
                  ? 'border-blue-600 ring-2 ring-blue-600 transform scale-[1.02]' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.isPopular && (
                <div className="bg-blue-600 text-white text-center py-1 text-sm font-medium">
                  Most Popular
                </div>
              )}
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                  {plan.discount && (
                    <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                      {plan.discount}
                    </span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                <ul className="space-y-2">
                  {plan.features.slice(0, 4).map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <svg className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.features.length > 4 && (
                    <li className="text-sm text-gray-600 pl-7">
                      +{plan.features.length - 4} more features
                    </li>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        {/* Enterprise Option */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Enterprise Plan</h3>
              <p className="text-gray-600 text-sm">
                For large property management companies with complex needs.
              </p>
            </div>
            <button 
              onClick={() => window.open('/contact-sales', '_blank')}
              className="bg-white text-blue-600 border border-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50"
            >
              Contact Sales
            </button>
          </div>
        </div>
        
        {/* Continue Button */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate('/signup/company/verification')}
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Back
          </button>
          <button
            onClick={handleContinue}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
          >
            Continue
          </button>
        </div>
        
        {/* Guarantee */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            All plans come with a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default CompanyPricing;