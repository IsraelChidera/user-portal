import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import FrontLayout from '../../layout/front';
import api from '../../services/mock/api';

const Pricing = () => {
  const [pricingPlans, setPricingPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [billingCycle, setBillingCycle] = useState('monthly');

  useEffect(() => {
    const fetchPricingPlans = async () => {
      try {
        const plans = await api.pricing.getAll();
        setPricingPlans(plans);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching pricing plans:', error);
        setIsLoading(false);
      }
    };

    fetchPricingPlans();
  }, []);

  const filteredPlans = pricingPlans.filter(plan => plan.billingCycle === billingCycle);

  return (
    <FrontLayout>
      {/* Page Header */}
      <div className="bg-blue-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Choose the plan that works best for your property management needs. All plans include our core features.
          </p>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          {/* Billing Toggle */}
          <div className="flex justify-center mb-12">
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

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredPlans.filter(plan => !plan.isEnterprise).map((plan) => (
                <div 
                  key={plan.id} 
                  className={`bg-white rounded-xl overflow-hidden shadow-lg border ${
                    plan.isPopular ? 'border-blue-600' : 'border-gray-200'
                  }`}
                >
                  {plan.isPopular && (
                    <div className="bg-blue-600 text-white text-center py-2 font-medium">
                      Most Popular
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                      <span className="text-gray-600">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                      {plan.discount && (
                        <span className="ml-2 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded">
                          {plan.discount}
                        </span>
                      )}
                    </div>
                    <Link
                      to={`/signup?plan=${plan.id}`}
                      className={`block w-full text-center py-3 px-4 rounded-lg font-medium mb-6 ${
                        plan.isPopular
                          ? 'bg-blue-600 text-white hover:bg-blue-700'
                          : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
                      } transition-colors`}
                    >
                      Get Started
                    </Link>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-4">Features include:</h4>
                      <ul className="space-y-3">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-start">
                            <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Enterprise Plan */}
          {!isLoading && (
            <div className="mt-16 bg-gray-50 rounded-xl p-8 border border-gray-200">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise Plan</h3>
                  <p className="text-gray-700 mb-6">
                    For large property management companies with complex needs and custom requirements.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {filteredPlans
                      .find(plan => plan.isEnterprise)
                      ?.features.slice(0, 5)
                      .map((feature, index) => (
                        <li key={index} className="flex items-start">
                          <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    <li className="flex items-start">
                      <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="text-gray-700">And much more...</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Contact our sales team</h4>
                  <p className="text-gray-700 mb-6">
                    Get a customized plan tailored to your specific business needs with dedicated support.
                  </p>
                  <Link
                    to="/contact-sales"
                    className="block w-full text-center bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Contact Sales
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I change plans later?
              </h3>
              <p className="text-gray-700">
                Yes, you can upgrade or downgrade your plan at any time. Changes to your subscription will be prorated.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is there a free trial?
              </h3>
              <p className="text-gray-700">
                Yes, we offer a 14-day free trial on all plans so you can test out the features before committing.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What payment methods do you accept?
              </h3>
              <p className="text-gray-700">
                We accept all major credit cards, including Visa, Mastercard, American Express, and Discover. We also support PayPal.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I cancel my subscription?
              </h3>
              <p className="text-gray-700">
                Yes, you can cancel your subscription at any time. You'll continue to have access to your plan until the end of your billing period.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to streamline your property management?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of property managers who are already using PMAT to grow their business.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            Get Started Today
          </Link>
          <p className="text-blue-200 mt-4">
            No credit card required for trial
          </p>
        </div>
      </div>
    </FrontLayout>
  );
};

export default Pricing;