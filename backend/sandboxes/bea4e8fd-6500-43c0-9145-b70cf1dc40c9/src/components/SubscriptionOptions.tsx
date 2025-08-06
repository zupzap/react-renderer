import React, { useState } from 'react';

interface Subscription {
  name: string;
  price: number;
  discount: string;
}

const SubscriptionOptions: React.FC = () => {
  const [selectedSubscription, setSelectedSubscription] = useState<string | null>(null);

  const subscriptions: Subscription[] = [
    { name: 'Monthly', price: 99, discount: 'Save 10%' },
    { name: 'Quarterly', price: 279, discount: 'Save 15%' },
    { name: 'Annual', price: 999, discount: 'Save 20%' },
  ];

  const handleSubscriptionChange = (name: string) => {
    setSelectedSubscription(name);
  };

  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold mb-4">Subscription Options</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {subscriptions.map((subscription) => (
          <div
            key={subscription.name}
            className={`bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition duration-300 ${selectedSubscription === subscription.name ? 'border-2 border-blue-500' : ''}`}
            onClick={() => handleSubscriptionChange(subscription.name)}
            aria-label={`Select ${subscription.name} subscription`}
            tabIndex={0}
          >
            <h3 className="text-xl font-semibold mb-2">{subscription.name}</h3>
            <p className="text-gray-700">${subscription.price}/month</p>
            <p className="text-green-500">{subscription.discount}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SubscriptionOptions;
