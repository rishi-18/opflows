import { DollarSign, ShoppingCart, CreditCard, Activity } from "lucide-react";

const cards = [
  {
    title: "Total Sales",
    value: "$12,426",
    change: "+20.1% from last month",
    icon: DollarSign,
    color: "bg-blue-500",
  },
  {
    title: "Subscriptions",
    value: "+2,350",
    change: "+180.1% from last month",
    icon: CreditCard,
    color: "bg-purple-500",
  },
  {
    title: "Orders",
    value: "+573",
    change: "+19% from last month",
    icon: ShoppingCart,
    color: "bg-green-500",
  },
  {
    title: "Active Now",
    value: "234",
    change: "+12 since last hour",
    icon: Activity,
    color: "bg-orange-500",
  },
];

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-600">{card.title}</p>
              <div className={`w-10 h-10 ${card.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <p className="text-gray-900 mb-1">{card.value}</p>
              <p className="text-gray-500">{card.change}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
