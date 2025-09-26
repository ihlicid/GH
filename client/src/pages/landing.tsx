import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Wrench, Car, Bolt, ShieldCheck, Star, Lock, Headphones, MapPin, Clock, Calendar, Battery, Fan, Gauge, LoaderPinwheel, Plus } from "lucide-react";

export default function Landing() {
  const handleGetStarted = () => {
    window.location.href = "/api/login";
  };

  const handleSignIn = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Wrench className="text-primary text-2xl mr-3" />
              <span className="text-2xl font-bold text-gray-900">GarageHub</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-primary transition-colors">Services</a>
              <a href="#mechanics" className="text-gray-700 hover:text-primary transition-colors">Find Mechanics</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-primary transition-colors">How It Works</a>
              <a href="#about" className="text-gray-700 hover:text-primary transition-colors">About</a>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={handleSignIn}>Sign In</Button>
              <Button onClick={handleGetStarted}>Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Find Trusted Local Mechanics and Workshops</h1>
              <p className="text-xl mb-8 text-blue-100">Connect with verified automotive professionals in your area. Get competitive bids, compare services, and book with confidence.</p>
              
              {/* User Type Selection */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4">I'm looking to:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button 
                    className="bg-white text-primary px-6 py-4 hover:bg-blue-50 transition-colors font-semibold"
                    onClick={handleGetStarted}
                  >
                    <Car className="mr-2 h-4 w-4" />
                    Get My Car Fixed
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-2 border-white text-white px-6 py-4 hover:bg-white/10 transition-colors font-semibold"
                    onClick={handleGetStarted}
                  >
                    <Bolt className="mr-2 h-4 w-4" />
                    Offer My Services
                  </Button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center">
                  <ShieldCheck className="text-success mr-2 h-4 w-4" />
                  <span>Verified Mechanics</span>
                </div>
                <div className="flex items-center">
                  <Star className="text-accent mr-2 h-4 w-4" />
                  <span>Rated & Reviewed</span>
                </div>
                <div className="flex items-center">
                  <Lock className="text-success mr-2 h-4 w-4" />
                  <span>Secure Payment</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Modern automotive repair shop" 
                className="rounded-xl shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Services</h2>
            <p className="text-lg text-gray-600">From routine maintenance to complex repairs, find the right professional for your needs</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { icon: Battery, title: "Oil Change", desc: "Quick lube services" },
              { icon: Gauge, title: "Brake Repair", desc: "Brake pads & rotors" },
              { icon: Battery, title: "Battery Service", desc: "Testing & replacement" },
              { icon: Gauge, title: "Diagnostics", desc: "Engine & electrical" },
              { icon: Fan, title: "AC Repair", desc: "Cooling system service" },
              { icon: LoaderPinwheel, title: "Tire Service", desc: "Rotation & replacement" },
              { icon: Wrench, title: "Tune-up", desc: "Preventive maintenance" },
              { icon: Plus, title: "More Services", desc: "Browse all categories" },
            ].map((service, index) => (
              <Card key={index} className="bg-gray-50 text-center card-hover cursor-pointer border-0">
                <CardContent className="p-6">
                  <service.icon className="text-primary text-3xl mb-4 mx-auto" />
                  <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How GarageHub Works</h2>
            <p className="text-lg text-gray-600">Simple, secure, and efficient way to connect with automotive professionals</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* For Car Owners */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Car className="text-primary mr-3" />
                  For Car Owners
                </h3>
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Post Your Service Request", desc: "Describe your car issue, upload photos, and specify your location" },
                    { step: "2", title: "Receive Competitive Bids", desc: "Local mechanics and workshops bid on your job with pricing and timelines" },
                    { step: "3", title: "Choose Your Mechanic", desc: "Review profiles, ratings, and communicate directly before deciding" },
                    { step: "4", title: "Get Your Car Fixed", desc: "Schedule service, pay securely, and rate your experience" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold mr-4 mt-1">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* For Mechanics */}
            <Card className="p-8 shadow-lg">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Bolt className="text-primary mr-3" />
                  For Mechanics & Workshops
                </h3>
                <div className="space-y-6">
                  {[
                    { step: "1", title: "Create Your Profile", desc: "Showcase your expertise, services, and get verified" },
                    { step: "2", title: "Browse Service Requests", desc: "Find jobs that match your skills and location" },
                    { step: "3", title: "Submit Your Bid", desc: "Provide accurate pricing and timeline estimates" },
                    { step: "4", title: "Complete the Job", desc: "Deliver quality service and build your reputation" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-secondary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold mr-4 mt-1">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Sample Service Request Interface */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Post a Service Request</h2>
            <p className="text-lg text-gray-600">Get started with a simple form to connect with local mechanics</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <form className="space-y-6">
                  <div>
                    <Label htmlFor="category" className="text-sm font-medium text-gray-700 mb-2">Service Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="oil-change">Oil Change</SelectItem>
                        <SelectItem value="brake-repair">Brake Repair</SelectItem>
                        <SelectItem value="battery-service">Battery Service</SelectItem>
                        <SelectItem value="diagnostics">Diagnostics</SelectItem>
                        <SelectItem value="ac-repair">AC Repair</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2">Vehicle Information</Label>
                    <div className="grid grid-cols-3 gap-4">
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Year" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024">2024</SelectItem>
                          <SelectItem value="2023">2023</SelectItem>
                          <SelectItem value="2022">2022</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Make" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="toyota">Toyota</SelectItem>
                          <SelectItem value="honda">Honda</SelectItem>
                          <SelectItem value="ford">Ford</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Model" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="camry">Camry</SelectItem>
                          <SelectItem value="civic">Civic</SelectItem>
                          <SelectItem value="f-150">F-150</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description" className="text-sm font-medium text-gray-700 mb-2">Problem Description</Label>
                    <Textarea 
                      id="description"
                      placeholder="Describe the issue with your vehicle..."
                      className="min-h-[100px]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="location" className="text-sm font-medium text-gray-700 mb-2">Your Location</Label>
                    <Input 
                      id="location"
                      placeholder="Enter your city or ZIP code"
                    />
                  </div>

                  <div>
                    <Label htmlFor="timeline" className="text-sm font-medium text-gray-700 mb-2">Preferred Timeline</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">As soon as possible</SelectItem>
                        <SelectItem value="24hours">Within 24 hours</SelectItem>
                        <SelectItem value="1week">Within 1 week</SelectItem>
                        <SelectItem value="1month">Within 1 month</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button 
                    type="button" 
                    className="w-full" 
                    size="lg"
                    onClick={handleGetStarted}
                  >
                    Post Service Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trust & Safety</h2>
            <p className="text-lg text-gray-600">Your security and satisfaction are our top priorities</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Verified Professionals", desc: "All mechanics and workshops are verified with valid licenses, insurance, and background checks." },
              { icon: Lock, title: "Secure Payments", desc: "All transactions are protected with end-to-end encryption and secure payment processing." },
              { icon: Headphones, title: "24/7 Support", desc: "Our customer support team is available around the clock to help with any questions or concerns." },
            ].map((item, index) => (
              <Card key={index} className="p-8 text-center shadow-lg">
                <CardContent className="p-0">
                  <div className="bg-success/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-success text-2xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">Join thousands of satisfied customers who trust GarageHub for their automotive needs</p>
          
          <div className="flex justify-center space-x-4">
            <Button 
              className="bg-white text-primary px-8 py-3 hover:bg-gray-100 transition-colors font-semibold"
              onClick={handleGetStarted}
            >
              <Car className="mr-2 h-4 w-4" />
              Find a Mechanic
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white px-8 py-3 hover:bg-white/10 transition-colors font-semibold"
              onClick={handleGetStarted}
            >
              <Bolt className="mr-2 h-4 w-4" />
              Join as a Mechanic
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Wrench className="text-primary text-2xl mr-3" />
                <span className="text-2xl font-bold">GarageHub</span>
              </div>
              <p className="text-gray-400">Find trusted local mechanics and workshops for all your automotive needs.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Car Owners</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Post a Service Request</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Browse Mechanics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Mechanics</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Join GarageHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Browse Jobs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms & Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 GarageHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
