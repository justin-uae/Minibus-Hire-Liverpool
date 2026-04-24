import React from 'react';
import { Mail, Phone, MapPin, Car } from 'lucide-react';
import { Link } from 'react-router-dom';
import PaymentMethods from '../assets/payment.png';
import Logo from '../assets/Logo.png';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name: 'Our Fleets', href: '/minibus-fleet' },
        { name: 'Coach Hire', href: '/coachhire' },
        { name: 'Minibus Hire', href: '/minibus' },
        { name: 'About Us', href: '/about-us' },
        { name: 'Contact Us', href: '/contact-us' },
    ];

    const legalLinks = [
        { name: 'Terms & Conditions', href: '/termsandcondition' },
        { name: 'Privacy Policy', href: '/privacy' },
    ];

    const phoneNumber = import.meta.env.VITE_CONTACT_NUMBER_SECOND;
    const companyEmail = import.meta.env.VITE_COMPANY_EMAIL;
    const appURL = import.meta.env.VITE_APP_URL;

    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-10 relative overflow-hidden">
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(249,115,22,0.1) 20px, rgba(249,115,22,0.1) 40px),
                                      repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(249,115,22,0.1) 20px, rgba(249,115,22,0.1) 40px)`
                }} />
            </div>

            {/* Top border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* ── Main grid: 2 columns on lg, 1 on sm ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

                    {/* ── Column 1: Company info + Quick Links + Legal ── */}
                    <div className="flex flex-col gap-4">
                        <Link to="/" className="flex items-center gap-3 group w-fit">
                            <img
                                src={Logo}
                                loading="lazy"
                                alt="Minibus Hire Liverpool Logo"
                                className="h-16 w-auto transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="text-lg font-bold text-white">
                                Minibus Hire<span className="text-orange-400"> Liverpool</span>
                            </span>
                        </Link>

                        <div className="flex flex-col gap-3 mt-1">
                            <div className="flex items-start gap-2 group">
                                <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0 mt-0.5">
                                    <MapPin className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-sm font-medium">Vernon St, Liverpool, Merseyside L2 2AY</span>
                            </div>
                            <div className="flex items-center gap-2 group">
                                <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0">
                                    <Phone className="w-4 h-4 text-white" />
                                </div>
                                <a href={`tel:+${phoneNumber}`} className="text-sm hover:text-orange-400 transition-colors font-medium">
                                    0151 665 0000
                                </a>
                            </div>
                            <div className="flex items-center gap-2 group">
                                <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0">
                                    <Mail className="w-4 h-4 text-white" />
                                </div>
                                <a href={`mailto:${companyEmail}`} className="text-sm hover:text-orange-400 transition-colors font-medium break-all">
                                    {companyEmail}
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="mt-2">
                            <h3 className="text-orange-400 font-bold text-xs uppercase tracking-wider mb-3">
                                Quick Links
                            </h3>
                            <ul className="flex flex-col gap-2">
                                {quickLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.href}
                                            className="text-sm font-medium hover:text-orange-400 transition-colors relative group w-fit flex items-center gap-1.5"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-orange-500 flex-shrink-0" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h3 className="text-orange-400 font-bold text-xs uppercase tracking-wider mb-3">
                                Legal
                            </h3>
                            <ul className="flex flex-col gap-2">
                                {legalLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            to={link.href}
                                            className="text-sm font-medium hover:text-orange-400 transition-colors flex items-center gap-1.5 w-fit"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-orange-500 flex-shrink-0" />
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* ── Column 2: Mission + Services + Payment ── */}
                    <div className="flex flex-col gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Car className="w-4 h-4 text-orange-400" />
                                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">About Minibus Hire Liverpool</span>
                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                Minibus Hire Liverpool is the only company you need for minibus and coach hire in Liverpool. We carry hundreds of passengers every week across the UK. Our drivers are fully CRB checked with over 30 years of experience in the transportation industry. Open 24/7 for all your group travel needs.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-orange-400 font-bold text-xs uppercase tracking-wider mb-3">Our Services</h3>
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                                {[
                                    'Airport Transfers',
                                    'Weddings & Events',
                                    'Corporate Travel',
                                    'Stag & Hen Parties',
                                    'Race Days',
                                    'Sports Events',
                                    'Holiday Transfers',
                                    'City Tours',
                                ].map((service) => (
                                    <li key={service} className="flex items-center gap-1.5 text-sm text-gray-400">
                                        <span className="w-1 h-1 rounded-full bg-orange-500 flex-shrink-0" />
                                        {service}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-col items-start gap-1 mt-auto">
                            <span className="text-xs text-gray-400 font-medium">We Accept:</span>
                            <div className="rounded-lg p-2 shadow-md bg-white/5">
                                <img
                                    src={PaymentMethods}
                                    alt="PayPal, Mastercard, Visa, Maestro, Apple Pay, Google Pay"
                                    className="w-full max-w-[220px] h-auto"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="flex items-center justify-center gap-4 my-8">
                    <div className="w-24 h-0.5 bg-gradient-to-r from-transparent to-orange-500/50" />
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-orange-500" />
                        <div className="w-2 h-2 rounded-full bg-orange-400" />
                        <div className="w-2 h-2 rounded-full bg-orange-500" />
                    </div>
                    <div className="w-24 h-0.5 bg-gradient-to-l from-transparent to-orange-500/50" />
                </div>

                {/* Copyright */}
                <div className="text-center">
                    <p className="text-sm text-gray-400 font-medium">
                        © {currentYear}{' '}
                        <a
                            href={appURL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-orange-400 hover:text-orange-300 font-bold transition-colors"
                        >
                            Minibus Hire Liverpool
                        </a>
                        {' '}• All rights reserved
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-3">
                        <Car className="w-4 h-4 text-orange-500" />
                        <p className="text-xs text-gray-500">Premium Transport Services • Safe & Reliable</p>
                    </div>
                </div>
            </div>

            {/* Bottom border */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
        </footer>
    );
};

export default Footer;
