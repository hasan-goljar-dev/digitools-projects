import userImg from '../assets/user.png'
import rocketImg from '../assets/rocket.png'
import boxImg from '../assets/Icon (Stroke).png'
const Dummy = () => {
  return (
    <div>
      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-3">
              Get Started In 3 Steps
            </h2>
            <p className="text-gray-500">
              Start using premium digital tools in minutes, not hours.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="relative bg-white rounded-2xl border p-8 text-center shadow-sm hover:shadow-xl transition duration-300">
              <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center font-semibold shadow">
                01
              </div>
              <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-2xl text-purple-600 mb-4">
                <img src={userImg} alt="" />
              </div>
              <h3 className="font-semibold text-lg mb-2">
                Create Account
              </h3>

              <p className="text-gray-500 text-sm">
                Sign up for free in seconds. No credit card required.
              </p>
            </div>



            <div className="relative bg-white rounded-2xl border p-8 text-center shadow-sm hover:shadow-xl transition duration-300">
              <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center font-semibold shadow">
                02
              </div>

              <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-2xl text-purple-600 mb-4">
            <img src={boxImg} alt="" />
              </div>

              <h3 className="font-semibold text-lg mb-2">
                Choose Products
              </h3>

              <p className="text-gray-500 text-sm">
                Browse our catalog and select tools that fit your needs.
              </p>
            </div>


  
            <div className="relative bg-white rounded-2xl border p-8 text-center shadow-sm hover:shadow-xl transition duration-300">
              <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-purple-600 text-white text-sm flex items-center justify-center font-semibold shadow">
                03
              </div>

              <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-2xl text-purple-600 mb-4">
            <img src={rocketImg} alt="" />
              </div>

              <h3 className="font-semibold text-lg mb-2">
                Start Creating
              </h3>

              <p className="text-gray-500 text-sm">
                Download and start using your premium tools instantly.
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-3">
              Simple, Transparent Pricing
            </h2>

            <p className="text-gray-500">
              Choose the plan that fits your needs. Upgrade anytime.
            </p>
          </div>


          <div className="grid md:grid-cols-3 gap-8">

    
            <div className="bg-white rounded-2xl border p-8 shadow-sm hover:shadow-xl transition">
              <h3 className="font-semibold text-lg">Starter</h3>
              <p className="text-gray-500 text-sm mb-4">
                Perfect for getting started
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-gray-500"> /Month</span>
              </div>

              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Access to 10 free tools</li>
                <li>✓ Basic templates</li>
                <li>✓ Community support</li>
                <li>✓ 1 project per month</li>
              </ul>

              <button className="w-full py-3 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition">
                Get Started Free
              </button>
            </div>




            <div className="relative rounded-2xl p-8 text-white shadow-xl bg-linear-to-b from-purple-600 to-indigo-700 scale-105">

              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-xs text-black px-4 py-1 rounded-full font-medium">
                Most Popular
              </span>

              <h3 className="font-semibold text-lg">Pro</h3>
              <p className="text-purple-100 text-sm mb-4">
                Best for professionals
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-purple-200"> /Month</span>
              </div>

              <ul className="space-y-3 text-sm text-purple-100 mb-8">
                <li>✓ Access to all premium tools</li>
                <li>✓ Unlimited templates</li>
                <li>✓ Priority support</li>
                <li>✓ Unlimited projects</li>
                <li>✓ Cloud sync</li>
                <li>✓ Advanced analytics</li>
              </ul>

              <button className="w-full py-3 rounded-full bg-white text-purple-700 hover:bg-gray-100 transition">
                Start Pro Trial
              </button>
            </div>



 
            <div className="bg-white rounded-2xl border p-8 shadow-sm hover:shadow-xl transition">
              <h3 className="font-semibold text-lg">Enterprise</h3>

              <p className="text-gray-500 text-sm mb-4">
                For teams and businesses
              </p>

              <div className="mb-6">
                <span className="text-4xl font-bold">$99</span>
                <span className="text-gray-500"> /Month</span>
              </div>

              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                <li>✓ Everything in Pro</li>
                <li>✓ Team collaboration</li>
                <li>✓ Custom integrations</li>
                <li>✓ Dedicated support</li>
                <li>✓ SLA guarantee</li>
                <li>✓ Custom branding</li>
              </ul>

              <button className="w-full py-3 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition">
                Contact Sales
              </button>
            </div>

          </div>

        </div>
      </section>



   
      <section className="bg-linear-to-r from-purple-600 via-indigo-600 to-purple-700 py-28 text-white">

        <div className="max-w-4xl mx-auto text-center px-4">

          <h2 className="text-4xl font-bold mb-4">
            Ready To Transform Your Workflow?
          </h2>

          <p className="text-purple-100 mb-10">
            Join thousands of professionals using DigiTools to work smarter.
            Start your free trial today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">

            <button className="bg-white text-purple-700 px-8 py-3 rounded-full font-medium hover:scale-105 transition">
              Explore Products
            </button>

            <button className="border border-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-purple-700 transition">
              View Pricing
            </button>

          </div>

          <p className="mt-6 text-sm text-purple-200">
            14-day free trial • No credit card required • Cancel anytime
          </p>

        </div>

      </section>

    </div>
  );
};

export default Dummy;