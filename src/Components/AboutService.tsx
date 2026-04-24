import React from 'react';
import { Shield, Users, MapPin, Clock, Award, Star, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutService: React.FC = () => {
    const features = [
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Safety First",
            description: "All vehicles purchased from well-known manufacturers with detailed inspections and tracking devices installed",
            color: "from-orange-400 to-orange-500"
        },
        {
            icon: <Users className="h-8 w-8" />,
            title: "Professional Drivers",
            description: "Fully qualified drivers with expert knowledge of Liverpool, CRB checked and fully qualified to drive on a hire and reward basis",
            color: "from-orange-400 to-orange-500"
        },
        {
            icon: <MapPin className="h-8 w-8" />,
            title: "Nationwide Coverage",
            description: "We don't just cover Liverpool — our minibus and coach hire service is available nationwide across the UK",
            color: "from-green-400 to-green-500"
        },
        {
            icon: <Clock className="h-8 w-8" />,
            title: "24/7 Helpline",
            description: "Round-the-clock customer support so you're never left waiting — call us anytime on 0151 665 0000",
            color: "from-purple-400 to-purple-500"
        }
    ];

    const vehicles = [
        { size: "8 Seater", type: "Minibuses" },
        { size: "16-24 Seater", type: "Minibuses" },
        { size: "56-72 Seater", type: "Coaches" }
    ];

    return (
        <section className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-12 lg:mb-16">
                    <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        About Our Service
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                        Welcome to Minibus Hire Liverpool
                    </h2>
                    <p className="text-gray-300 text-base lg:text-lg max-w-3xl mx-auto">
                        Minibus Hire Liverpool is the only company you need when you require a minibus from or to Liverpool. Book your minibus hire and coach hire today!
                    </p>
                </div>

                {/* Main Content */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 lg:p-12 border border-gray-600 mb-12">
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Home of the world famous Beatles, Liverpool is one of the UK's most vibrant and exciting cities. You may find yourself flying into Liverpool John Lennon Airport — named after the legendary Beatle himself. Whether you're visiting The Beatles Story, shopping at Liverpool One's 137 stores, or heading to the famous Aintree Racecourse for the Grand National, we'll get you there in comfort.
                        </p>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            We carry hundreds of passengers every week across the UK and provide a service second to none. Our expert drivers and management team have over 30 years of experience in the transportation industry. You can rest assured our minibus hire and coach hire service will be reliable and professional.
                        </p>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            We are the preferred transport provider to many Liverpool football club fans and are available for any event including football, race days, business events and many more. We have 8, 10, 12, 14, 16 seater minibuses available and 36, 46, 52, 72 seater coaches.
                        </p>
                        <p className="text-gray-300 leading-relaxed">
                            We are a family run minibus hire company in Liverpool and take great pride in providing the best service across Merseyside. All the drivers we employ are fully CRB checked and fully qualified to drive minibuses and coaches on a hire and reward basis.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-2xl p-8 border border-orange-500/30 mb-12">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="flex items-center gap-3">
                                <Phone className="h-6 w-6 text-orange-400 flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-orange-400 font-semibold uppercase tracking-wide mb-0.5">Call Us</p>
                                    <a href="tel:01516650000" className="text-white font-bold text-lg hover:text-orange-400 transition-colors">0151 665 0000</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-6 w-6 text-orange-400 flex-shrink-0" />
                                <div>
                                    <p className="text-xs text-orange-400 font-semibold uppercase tracking-wide mb-0.5">Email Us</p>
                                    <a href="mailto:contact@minibusesliverpool.co.uk" className="text-white font-bold hover:text-orange-400 transition-colors">contact@minibusesliverpool.co.uk</a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Customer Testimonial */}
                    <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-2xl p-8 border border-orange-500/30 mb-12">
                        <div className="flex items-start gap-4">
                            <Star className="h-8 w-8 text-orange-400 flex-shrink-0 mt-1" fill="currentColor" />
                            <div>
                                <p className="text-gray-200 italic leading-relaxed mb-4">
                                    "This has got to be the best and cheapest minibus company in Liverpool. I got a quote from Manchester to Liverpool return for only £150."
                                </p>
                                <p className="text-orange-400 font-semibold">- Rupert Jones</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="relative group"
                        >
                            <div className="relative bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-6 border border-gray-600 hover:border-orange-500 transition-all duration-300 hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-orange-500/20 h-full">
                                {/* Icon */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                    {feature.icon}
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-300 leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Fleet Section */}
                <div className="max-w-4xl mx-auto mb-16">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">Our Fleet</h3>
                        <p className="text-gray-300">
                            We have some of the best minibus and coach hire vehicles in Liverpool that can carry up to 72 passengers
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6">
                        {vehicles.map((vehicle, index) => (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl p-6 border border-gray-600 hover:border-orange-500 transition-all duration-300 text-center"
                            >
                                <div className="text-3xl font-bold text-orange-400 mb-2">{vehicle.size}</div>
                                <div className="text-gray-300">{vehicle.type}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Services Section */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 lg:p-12 border border-gray-600">
                        <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <Award className="h-8 w-8 text-orange-400" />
                            Our Services Include
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-6 text-gray-300">
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Airport transfers from Liverpool John Lennon Airport</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Weddings and family functions</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Aintree race days and sports events</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Corporate events and business meetings</span>
                                </li>
                            </ul>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Liverpool FC football match transfers</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Stag and hen dos</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Nights out and social events</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-orange-400 mt-1">•</span>
                                    <span>Tours across the UK and Europe</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Vehicle Amenities */}
                <div className="max-w-4xl mx-auto mt-12">
                    <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600">
                        <h3 className="text-xl font-bold text-white mb-6">Vehicle Amenities</h3>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-gray-300 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>Front &amp; rear climate control</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>Reclining seats</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>3-point seatbelts</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>Free Wi-Fi &amp; charging outlets</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>LCD screens &amp; DVD players</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>Onboard restrooms</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>Ample luggage space</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>State of the art GPS</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                <span>Tracking devices</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Special Offers */}
                <div className="max-w-4xl mx-auto mt-12">
                    <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-2xl p-8 border border-green-500/30">
                        <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                            <Award className="h-8 w-8 text-green-400" />
                            Why Choose Minibus Hire Liverpool?
                        </h3>
                        <div className="space-y-3 text-gray-200">
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1 text-xl">✓</span>
                                <span><strong>Open 24 hours a day, 7 days a week</strong> all year round</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1 text-xl">✓</span>
                                <span><strong>Our quote match guarantee</strong> enables you to get the best quote</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1 text-xl">✓</span>
                                <span><strong>8, 10, 12, 14, 16 seater minibuses</strong> available including coaches</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1 text-xl">✓</span>
                                <span><strong>National minibus and tour service</strong> across the UK</span>
                            </p>
                            <p className="flex items-start gap-2">
                                <span className="text-green-400 mt-1 text-xl">✓</span>
                                <span><strong>Only CRB checked</strong> minibus and coach hire drivers</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="text-center mt-16">
                    <div className="inline-block bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-8 border border-gray-600">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Experience the Best of Liverpool With Us
                        </h3>
                        <p className="text-gray-300 mb-6 max-w-2xl">
                            To get a no obligation quote please fill in the online quote form and we will contact you with a competitive quote. Or call our customer services team on <strong className="text-orange-400">0151 665 0000</strong>.
                        </p>
                        <Link to={'/contact-us'} className="bg-gradient-to-r from-orange-400 to-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-orange-500 hover:to-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50 hover:scale-105">
                            Get Your Quote Now
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutService;
