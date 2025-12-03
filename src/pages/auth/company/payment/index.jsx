import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../../../layout/auth';
import api from '../../../../services/mock/api';

const CompanyPayment = () => {
  const [userData, setUserData] = useState(null);
  const [planData, setPlanData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    billingAddress: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from session storage
    const storedUserData = sessionStorage.getItem('registrationData');
    const storedPlanData = sessionStorage.getItem('selectedPlan');
    
    if (!storedUserData || !storedPlanData) {
      // If no data, redirect to signup
      navigate('/signup/company');
      return;
    }

    setUserData(JSON.parse(storedUserData));
    setPlanData(JSON.parse(storedPlanData));
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      const formattedValue = value
        .replace(/\s/g, '') // Remove existing spaces
        .replace(/\D/g, '') // Remove non-digits
        .slice(0, 16); // Limit to 16 digits
      
      // Add spaces after every 4 digits
      const parts = [];
      for (let i = 0; i < formattedValue.length; i += 4) {
        parts.push(formattedValue.slice(i, i + 4));
      }
      
      setFormData({
        ...formData,
        [name]: parts.join(' ')
      });
      return;
    }
    
    // Format expiry date (MM/YY)
    if (name === 'expiryDate') {
      const formattedValue = value
        .replace(/\D/g, '') // Remove non-digits
        .slice(0, 4); // Limit to 4 digits
      
      if (formattedValue.length > 2) {
        setFormData({
          ...formData,
          [name]: `${formattedValue.slice(0, 2)}/${formattedValue.slice(2)}`
        });
      } else {
        setFormData({
          ...formData,
          [name]: formattedValue
        });
      }
      return;
    }
    
    // Format CVV (3 or 4 digits)
    if (name === 'cvv') {
      const formattedValue = value
        .replace(/\D/g, '') // Remove non-digits
        .slice(0, 4); // Limit to 4 digits
      
      setFormData({
        ...formData,
        [name]: formattedValue
      });
      return;
    }
    
    // For other fields, just update the value
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateForm = () => {
    // Basic validation
    if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
      setError('Please enter a valid card number');
      return false;
    }
    
    if (!formData.cardName) {
      setError('Please enter the name on card');
      return false;
    }
    
    if (!formData.expiryDate || formData.expiryDate.length < 5) {
      setError('Please enter a valid expiry date (MM/YY)');
      return false;
    }
    
    if (!formData.cvv || formData.cvv.length < 3) {
      setError('Please enter a valid CVV');
      return false;
    }
    
    if (!formData.billingAddress || !formData.city || !formData.state || !formData.zipCode) {
      setError('Please complete all billing address fields');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    setError('');
    
    try {
      // In a real app, this would process the payment and create the account
      // For mock purposes, we'll just simulate a successful payment
      
      const paymentData = {
        userId: userData.id,
        planId: planData.id,
        amount: planData.price,
        billingCycle: planData.billingCycle,
        paymentMethod: {
          type: 'credit_card',
          lastFour: formData.cardNumber.slice(-4),
          expiryDate: formData.expiryDate
        },
        billingAddress: {
          address: formData.billingAddress,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country
        }
      };
      
      await api.payments.processPayment(paymentData);
      
      // Clear session storage
      sessionStorage.removeItem('registrationData');
      sessionStorage.removeItem('selectedPlan');
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      setError('Payment processing failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!userData || !planData) {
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
          Payment Details
        </h1>
        <p className="text-gray-600 mb-6">
          Enter your payment information to complete your registration.
        </p>
        
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Payment Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Card Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number
                    </label>
                    <input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="cardName" className="block text-sm font-medium text-gray-700 mb-1">
                      Name on Card
                    </label>
                    <input
                      id="cardName"
                      name="cardName"
                      type="text"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <input
                        id="expiryDate"
                        name="expiryDate"
                        type="text"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <input
                        id="cvv"
                        name="cvv"
                        type="text"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Billing Address</h2>
                
                <div className="space-y-4">
                  <div>
                    <label htmlFor="billingAddress" className="block text-sm font-medium text-gray-700 mb-1">
                      Address
                    </label>
                    <input
                      id="billingAddress"
                      name="billingAddress"
                      type="text"
                      value={formData.billingAddress}
                      onChange={handleInputChange}
                      placeholder="123 Main St"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="New York"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
                        State
                      </label>
                      <input
                        id="state"
                        name="state"
                        type="text"
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="NY"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">
                        ZIP Code
                      </label>
                      <input
                        id="zipCode"
                        name="zipCode"
                        type="text"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        placeholder="10001"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Navigation Buttons */}
              <div className="flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => navigate('/signup/company/pricing')}
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Processing...' : 'Complete Registration'}
                </button>
              </div>
            </form>
          </div>
          
          {/* Order Summary */}
          <div className="md:col-span-1">
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900">{planData.name}</h3>
                  <p className="text-gray-600 text-sm">{planData.description}</p>
                </div>
                
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">${planData.price}</span>
                  </div>
                  
                  {planData.discount && (
                    <div className="flex justify-between mb-2 text-green-600">
                      <span>Discount</span>
                      <span>{planData.discount}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between font-semibold text-lg mt-4">
                    <span>Total</span>
                    <span>${planData.price}/{planData.billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                </div>
                
                <div className="border-t border-gray-200 pt-4 text-sm text-gray-600">
                  <p>Your subscription will begin today with a 14-day free trial. You won't be charged until the trial ends.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-center">
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm text-gray-600">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default CompanyPayment;