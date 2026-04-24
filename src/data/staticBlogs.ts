export interface StaticBlog {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string;
  category: string;
  author: string;
  readTime: string;
  publishedDate: string; // ISO 8601
  image: string;         // absolute URL or public path
  contentHtml: string;   // full HTML body of the article
}

const staticBlogs: StaticBlog[] = [
  // ─── 1 ───────────────────────────────────────────────────────────────────────
  {
    slug: 'coach-hire',
    title: 'Coach Hire Glasgow',
    metaDescription:
      'Cheap coach hire Glasgow with driver. Book with the fastest growing coach hire company in Glasgow. 56, 64 and 72 passenger coaches available.',
    keywords: 'coach hire Glasgow, cheap coach hire Glasgow, Glasgow coach hire with driver',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-01-10',
    image: 'https://images.pexels.com/photos/29005978/pexels-photo-29005978.jpeg',
    contentHtml: `
      <h2>Coach Hire Glasgow</h2>
      <p>Minibus Hire Glasgow offers cheap coach hire with driver across Glasgow and the UK. Book with the fastest growing coach hire company in Glasgow and let our superb coaches and professional drivers make your journey one to remember.</p>

      <p>The coach hire package is great for large groups who want to travel together to their destination. This option is popular for people travelling to sporting events, wedding parties, and school functions. Many people feel safer travelling when a professional driver takes them to their destination. Hiring a professional driver also reduces stress and creates a more enjoyable experience.</p>

      <h3>Our Coach Fleet</h3>
      <p>For those of you looking for a very large mode of transport, we have 56, 64 and 72 passenger coaches ready to whisk you away to your desired location in Glasgow. Our coaches come with state-of-the-art features to make your journeys as comfortable as possible:</p>
      <ul>
        <li>Free Wi-Fi on board</li>
        <li>Electrical outlets to keep your devices charged</li>
        <li>Television monitors</li>
        <li>Restroom facilities</li>
        <li>Extra leg-room and reclining chairs</li>
        <li>Extensive luggage space</li>
      </ul>

      <h3>Our Price Promise</h3>
      <p>Our price promise guarantee enables you to save always when booking a coach in Glasgow. We will beat any like-for-like genuine quote for coach hire across Glasgow by 5%. We also offer discounts for customers who would like to book regular journeys from or to Glasgow Airport.</p>

      <h3>Book Your Coach Today</h3>
      <p>Whether you're travelling to a corporate event, wedding, race day, concert or any other occasion, call us today for a no-obligation quote. We cover Glasgow and all destinations nationwide.</p>
    `,
  },

  // ─── 2 ───────────────────────────────────────────────────────────────────────
  {
    slug: 'minibus-hire',
    title: 'Minibus Hire Glasgow',
    metaDescription:
      'Cheap Glasgow minibus hire service with driver. Book with the fastest growing minibus hire company in Glasgow. Nationwide coverage available.',
    keywords: 'minibus hire Glasgow, cheap minibus hire Glasgow, Glasgow minibus hire with driver',
    category: 'Minibus Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-01-15',
    image: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/7f/32/3d/d8/90/v1_E10/E10QFYF.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=0a0060df4ff1dfd2e0a4d1a3be6fc308294f92ba40d0f52d87d0d385c946ac9e',
    contentHtml: `
      <h2>Minibus Hire Glasgow</h2>
      <p>Book with the fastest growing minibus hire and coach hire company in Glasgow. We don't just cover Glasgow but offer our service nationwide. Our great minibus drivers and superb minibus vehicles will make your journey one to remember.</p>

      <p>Our ethos is to deliver brilliant minibus service to all customers all the time. We do everything to make sure you get picked up on time every time by tracking flights, free meet and greet service, updates via SMS and 24 hour helpline. We take the stress out of travelling by road across the UK.</p>

      <h3>Minibus Hire Provides Professional Transportation</h3>
      <p>Minibus Hire provides professional transportation service for business professionals and executives in the city of Glasgow. Business professionals can depend on Glasgow Minibus Hire for fast and convenient transportation to the airport. Many executives hire professional transportation to travel to important business meetings.</p>

      <h3>Our Minibus Fleet</h3>
      <p>We can also offer you 24, 16, and 8 passenger minibuses for those smaller groups. Rest assured, the comfort and style will not go amiss. Features include:</p>
      <ul>
        <li>Free Wi-Fi to browse the internet on-route</li>
        <li>Electrical outlets in our coaches and minibuses</li>
        <li>Ample luggage space</li>
        <li>4 and 5 passenger vehicles also available for smaller groups</li>
      </ul>

      <h3>Why Choose Glasgow Minibus Hire?</h3>
      <ol>
        <li>The fastest growing minibus hire and coach hire company in Glasgow.</li>
        <li>Professional and reliable bus drivers with full qualifications.</li>
        <li>Guaranteed to beat any like-for-like quote by 5%.</li>
        <li>We cover airport transfers, race days, stag and hen, sports events, concerts, conferences and more.</li>
        <li>NHS and public service workers receive up to 5% discount.</li>
        <li>24-hour helpline with SMS updates and flight tracking.</li>
      </ol>

      <h3>Special Discounts</h3>
      <p>We are also giving discounts to NHS and public service workers of up to 5% on minibus hire bookings and coach hire bookings across Glasgow. We also offer extra discounts when booking day hire for our minibuses or coaches. Please email us your journey information to contact@minibusesliverpool.co.uk for a detailed quote.</p>
    `,
  },

  // ─── 3 ───────────────────────────────────────────────────────────────────────
  {
    slug: 'airport-minibus',
    title: 'Airport Minibus Glasgow',
    metaDescription:
      'Glasgow Airport minibus hire specialists. Pick up or drop off at the best prices for any group size. Meet and greet service with flight tracking available.',
    keywords: 'Glasgow Airport minibus, airport transfer Glasgow, Glasgow Airport taxi, airport minibus hire',
    category: 'Airport Transfers',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-01-20',
    image: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/4c/a3/ae/41/a9/v1_E10/E106K35R.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=307f55524e1898b2ccdb81c90f48d2e37b2b1a8ed61af988aba5c48a7f8e35d7',
    contentHtml: `
      <h2>Airport Minibus Glasgow</h2>
      <p>The airport minibus package is a popular option for people who do a great deal of travelling. Hiring an airport minibus prevents people from having to rely on family and friends to drive them to the airport. People who use airport minibuses can leave their car at home instead of parking in an airport garage, which can be very expensive.</p>

      <p>A lot of us can probably relate to the struggle of going on a family holiday, being stressed out about everyone getting there on time, and ensuring you have most definitely got the case with all of the toiletries in. Why not hire a minibus to give you the smoothest transfer to Glasgow Airport?</p>

      <h3>Our Glasgow Airport Service</h3>
      <p>Here at Glasgow Minibus Hire, we keep a close eye on all flights coming into the airport, which allows us to make exceptions for flight delays. We also offer a meet and greet service, as well as text message updates. We cater for 8-16 passengers and have ample space for luggage.</p>

      <ul>
        <li>Flight monitoring — pickup times adjusted automatically for delays</li>
        <li>Meet and greet service in the arrivals hall</li>
        <li>Fixed, all-inclusive pricing quoted upfront</li>
        <li>Modern, air-conditioned vehicles with ample luggage space</li>
        <li>Fully licensed and insured professional drivers</li>
        <li>24/7 service, 365 days a year</li>
      </ul>

      <h3>Get a Quote</h3>
      <p>If you would like a quote on airport minibus hire please call our transfer operators or contact us using the form on this page. We are available 24 hours a day, 7 days a week to assist with all your Glasgow Airport transfer requirements. We also have got discounts available for regular airport bookings.</p>
    `,
  },

  // ─── 4 ───────────────────────────────────────────────────────────────────────
  {
    slug: 'self-driving-minibus',
    title: 'Self Drive Minibus Glasgow',
    metaDescription:
      'Self drive minibus hire Glasgow. Flexible daily and weekly rental with 8, 10, 12 and 16 seater options. Ideal for business trips, sporting events and family gatherings.',
    keywords: 'self drive minibus Glasgow, self drive minibus hire Glasgow, hire minibus yourself Glasgow',
    category: 'Self Drive',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-01-25',
    image: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/c4/4f/b1/8d/f9/v1_E10/E10891V5.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=c4607f836d0c7da1641ddd1d138a5e2daeb1bb9b37c052a5e64082b12f34e8d5',
    contentHtml: `
      <h2>Self Drive Minibus Glasgow</h2>
      <p>The self-driving minibus package is an excellent option for customers that don't require a personal driver. This option is ideal for customers that need to rent professional transportation, but prefer to drive themselves to the destination. Business professionals take advantage of this package because it gives them the privacy to prepare for business meetings.</p>

      <p>With Glasgow evolving day by day, it is quickly turning into a mini-London. This means a lot of business is coming into Glasgow, but this also increases the amount of traffic on the road. This is where our Self Drive Minibus service comes into play. This package is ideal for business trips as it allows all colleagues to arrive at a meeting or location together and on time.</p>

      <h3>Perfect for All Occasions</h3>
      <p>This self-driving package also works great for sporting events of any kind. This is great for schools and colleges who are having to transport their students to an event. Glasgow's Minibus self-driving package can also be great for those sport lovers who all want to club in to spectate their sport of interest.</p>

      <p>Glasgow's Minibus self-driving package is also popular for events like weddings and family events that allow everyone to be in the same place at once and arrive on time.</p>

      <h3>Available Vehicle Sizes</h3>
      <ul>
        <li>8 seater minibus — ideal for small family trips and city travel</li>
        <li>10 seater minibus — great for groups needing a bit more space</li>
        <li>12 seater minibus — popular for sports teams and weekend breaks</li>
        <li>16 seater minibus — perfect for larger groups with luggage</li>
      </ul>

      <h3>Driver Requirements</h3>
      <ul>
        <li>Valid full UK or international driving licence</li>
        <li>Minimum age 25</li>
        <li>At least 2 years' driving experience</li>
        <li>No more than 6 penalty points on the licence</li>
      </ul>

      <h3>Book Today</h3>
      <p>We offer competitive daily and weekly rental rates with no hidden extras. Long-term hires receive additional discounts. This is especially useful when your business only needs to travel a couple of times of year, and may not make sense to own their own vehicle. Contact us today for a tailored quote.</p>
    `,
  },

  // ─── 5 ───────────────────────────────────────────────────────────────────────
  {
    slug: 'minibus-fleet',
    title: 'Minibus Fleet Glasgow',
    metaDescription:
      'View our minibus fleet in Glasgow. Vehicles from 4 to 72 passengers including 8, 10, 12, 16, 24 seater minibuses and 56, 64, 72 seat coaches.',
    keywords: 'minibus fleet Glasgow, minibus vehicles Glasgow, coach fleet Glasgow',
    category: 'Minibus Fleet',
    author: 'Minibus Hire Glasgow',
    readTime: '4 min read',
    publishedDate: '2024-02-01',
    image: 'https://elements-resized.envatousercontent.com/envato-dam-assets-production/EVA/TRX/a9/b4/72/cb/1a/v1_E10/E1066292.jpg?w=1600&cf_fit=scale-down&q=85&format=auto&s=8b3cc2e6870e05dffc43920feb86c46ce81f046100de52c47ab3cd2e0e68ef0d',
    contentHtml: `
      <h2>Minibus Fleet Glasgow</h2>
      <p>So, how do you know if we've got what you need? Well, we don't come shy of a range of vehicles we can offer to you. We have a nice fleet of minibus hire vehicles that can carry any number of passengers across Greater Glasgow.</p>

      <h3>Our Vehicle Range</h3>
      <p>For those of you who are looking for a very large mode of transport such as coaches — perhaps for a big social event in the city centre with all of the guests — we have 56, 64 and 72 passenger coaches ready to whisk you away to your desired location in Glasgow.</p>

      <p>We can also offer you 24, 16, and 8 passenger minibuses for those smaller groups. We haven't forgotten about the smaller groups out there — Minibus Hire Glasgow also offers 4 and 5 passenger vehicles as well.</p>

      <h3>Vehicle Features</h3>
      <p>For both our coaches and minibuses we can offer you state-of-the-art features, to make your journeys as comfortable as possible:</p>
      <ul>
        <li>Free Wi-Fi to browse the internet at your leisure</li>
        <li>Electrical outlets to keep your devices charged throughout your journey</li>
        <li>Extensive luggage space — no need to worry about heavy suitcases</li>
        <li>Television monitors (coaches)</li>
        <li>Restroom facilities (large coaches)</li>
        <li>Extra leg-room and reclining chairs</li>
        <li>Air conditioning and climate control</li>
        <li>GPS tracking devices</li>
      </ul>

      <h3>All Drivers Fully Qualified</h3>
      <p>All of our drivers are fully qualified and will offer you a professional and reliable transport service. We will provide you with an extensive amount of luggage space in these vehicles as well, so if you're planning to tour the vibrant city of Glasgow for a couple of days — rest assured, you will not need to wear the same outfit twice!</p>

      <h3>Book Your Vehicle</h3>
      <p>We also offer all forms of payment, whichever method is easiest for you. Don't miss out on the best deals that we have to offer — please get in touch with our friendly advisors who can find you the best possible deal with Glasgow Minibus Hire across the city.</p>
    `,
  },
  {
    slug: 'dukinfield-coach-hire-and-minibus-hire',
    title: 'Dukinfield Coach Hire and Minibus Hire',
    metaDescription: 'Dukinfield Coach Hire – tailored coach and minibus hire serving Glasgow and beyond. Fleet of 100+ vehicles from 8 to 80 passengers.',
    keywords: 'Dukinfield coach hire, coach hire Dukinfield, minibus hire Dukinfield, Dukinfield coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/19382245/pexels-photo-19382245.jpeg',
    contentHtml: `
      <h2>Dukinfield Coach Hire and Minibus Hire</h2>
      <p>At Dukinfield Coach Hire we offer a tailored coach and minibus service with the ability to cater for a large array of needs and requirements. Serving the Glasgow area and beyond, we boast a fleet of over one hundred vehicles with seating available from 8 to 80 passengers. Our service guarantees reliability, excellence and value for money. We offer a highly diverse fleet including minibuses, luxury coaches, executive coaches and double-decker coaches, all with great accessibility and suitable for everyone.</p>

      <h3>Luxury Coaches</h3>
      <p>Our fleet of luxury coaches offer all the facilities required for a trip away. With a central TV, heating and air conditioning for every seat, curtains and an onboard toilet and washroom, all of your requirements will be catered for. This service can accommodate up to 70 passengers, providing the utmost comfort for a trip away.</p>

      <h3>Executive Coaches</h3>
      <p>If you are looking for something more, we have a wide range of executive coaches available for hire. These premium coaches offer the very best in comfort and elegance – lounge seating, multiple TVs, superb air conditioning, central heating, a premium audio system and full bar. There is also a hot and cold drinks facility with fridge aboard every vehicle. Our executive coaches can accommodate up to 80 passengers and come in both single and double decks.</p>

      <h3>Minibuses</h3>
      <p>Dukinfield Coach Hire specialises in minibus travel and can accommodate your specific needs. We can provide vehicles ranging from 8-seat capacity to 17-seater minibuses. This service is ideal for schools and colleges. Every minibus boasts a power side door, smart air conditioning, multiple power outlets and fantastic luggage room. Minibuses can be hired with or without one of our specialist drivers.</p>

      <h3>Airport Transfers</h3>
      <p>We offer one of the most reliable and dependable airport services in the region and pride ourselves on punctuality, friendly service and value for money. Glasgow Airport is the UK's third largest airport, and we have built our reputation as Glasgow's premium airport transfer service, frequently welcoming returning customers who count upon our exceptional service. We offer a meet and greet service if required, and our friendly drivers provide the latest tracking technology to accommodate your time of arrival reliably.</p>

      <h3>Safety</h3>
      <p>We endeavour to employ only the most reliable and highly experienced drivers, all of whom possess a Driver Certificate of Professional Competence (CPC). Our vehicles are fitted with speed limiters, anti-lock braking systems, engine brake retarders and 3-point seat belts on every seat. Our entire fleet meets the Driver and Vehicle Standards Agency (DVSA) safety and roadworthiness guidelines.</p>

      <h3>Things to Do in Glasgow</h3>
      <p>If you are travelling to Glasgow, make the most of what the city has to offer. Glasgow boasts two of the biggest football clubs in the world – Glasgow United and Glasgow City. The Trafford Centre offers designer brands, high-end department stores and great entertainment. The Science and Industry Museum tells the story of the world's first industrial city, and Glasgow Art Gallery displays many works of local and international significance and is free to enter.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Dukinfield coach hire quote.</p>
    `,
  },
  {
    slug: 'eccles-coach-hire-and-minibus-hire',
    title: 'Eccles Coach Hire and Minibus Hire',
    metaDescription: 'Eccles Coach Hire – our wheels help put your plans in motion. 24/7 coach and minibus hire from Glasgow for events, airport transfers and more.',
    keywords: 'Eccles coach hire, coach hire Eccles, minibus hire Eccles, Eccles coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/7533140/pexels-photo-7533140.jpeg',
    contentHtml: `
      <h2>Eccles Coach Hire</h2>
      <p>Our wheels help put your plans in motion. At Eccles Coach Hire, we help you and your group get from A to B – and back again! Based in Glasgow, our first-rate, cost-effective coaches and minibuses are available for hire on a 24/7 basis. We provide services all across the North West for those looking for transportation to any event – nights out on the town, football games, school trips, sports team games, stag and hen dos, away days and much more! We also provide reliable and competitively priced airport transfers to and from Glasgow Airport.</p>

      <h3>Our Drivers</h3>
      <p>A friendly bunch, all our drivers at Eccles Coach Hire have significant commercial driving experience and are required to know Greater Glasgow's roads and motorways like the back of their hands. Our drivers are subject to CRB and DBS checks to ensure the safety and security of our passengers. Each of our drivers are uniformed and comprehensively trained to provide the utmost customer service, from luggage handling to giving route recommendations.</p>

      <h3>Our Vehicles</h3>
      <p>From 8-seater minibuses to 57-seater coaches, our entire fleet is clean, of high specification and kitted out with the latest mod cons such as Wi-Fi access and charging ports. Our coaches are modern and sleek in design with comfortable seating, air conditioning, overhead storage and 3-point seatbelts, EBS with brake assist and lane control.</p>
      <p>The fleet includes:</p>
      <ul>
        <li>8-seater minibus – perfect for airport runs</li>
        <li>12-seater minibus – the go-to choice for hen parties</li>
        <li>16-seater minibus – for a day at the races</li>
        <li>20-seater mini coach – great for sports teams on tournament day</li>
        <li>25-seater mini coach – an excellent choice for community day trips</li>
        <li>30-seater mini coach – otherwise known as the 'teambuilding transporter'</li>
        <li>47-seater standard coach – the teachers' favourite for school trips</li>
        <li>55-seater standard coach – a popular wedding party transfer vehicle</li>
        <li>57-seater large standard coach – commonly chosen for university away days</li>
      </ul>
      <p>Additional services including disabled access, bathroom facilities, reclining seats, digital screens, party/disco lighting and tables are available on request.</p>

      <h3>Our Booking Procedure</h3>
      <p>It's incredibly easy to book one of our minibuses or coaches. Call today to speak with one of our helpful Customer Assistants and get a quote. Alternatively, you can email your request or fill in the enquiry form. On confirmation of your booking, you will receive an email detailing all the details of your travel arrangement. Customers are required to pay a deposit to secure their bookings – no administration fees or VAT.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Eccles coach hire quote.</p>
    `,
  },
  {
    slug: 'failsworth-coach-hire-and-minibus-hire',
    title: 'Failsworth Coach Hire and Minibus Hire',
    metaDescription: "Failsworth Coach Hire – Glasgow's premier coach and minibus hire service. Over 20 years of meeting customers' transportation needs safely and affordably.",
    keywords: 'Failsworth coach hire, coach hire Failsworth, minibus hire Failsworth, Failsworth coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30387389/pexels-photo-30387389.jpeg',
    contentHtml: `
      <h2>Failsworth Coach Hire and Minibus Hire</h2>
      <p>We are Failsworth Coach Hire, Glasgow's premier coach and minibus hire service. Over the past twenty years we have met thousands of satisfied customers' transportation needs. If you are planning a journey for a group, then we are the company for you. Situated near the heart of our city, there is no one better placed to offer you comfortable and safe transportation around, from and to Glasgow.</p>

      <h3>Our Fleet</h3>
      <p>Our fleet of vehicles is regularly serviced and updated to include the latest models. The Failsworth Coach Hire fleet is equipped with the finest current safety features – ABS brakes, three-point seat belts, secured storage compartments and much more. Moreover, our drivers have all received first aid training. Our friendly uniformed drivers are not only trained and experienced in operating our vehicles, they are also expert customer service providers.</p>

      <h3>Airport Transfers</h3>
      <p>One of our most requested services is providing minibuses and coaches for parties to and from Glasgow Airport. We can provide advice on timing and logistics and are careful to monitor data on flights on the day so that we can amend your travel times accordingly. Book with us, and you can enjoy your holiday with one less thing to worry about.</p>

      <h3>School, College and University Services</h3>
      <p>At Failsworth Coach Hire we can provide daily vehicles for pupils' journeys to and from school, as well as transport for class outings. Our vehicles have on-board facilities such as Wi-Fi to keep pupils happy and entertained on their journey. All of our staff have been vetted through enhanced DBS checks, personal and professional referees, and independent background checks, ensuring that your students will always be in safe hands.</p>

      <h3>Special Occasions</h3>
      <p>We have years of experience in providing transportation for weddings, birthdays, anniversaries and more. Models from our luxury range of vehicles are the perfect way to ensure that your event has the requisite amount of style and opulence. We are able to provide a range of refreshments including alcoholic and non-alcoholic beverages. Our drivers will all be wearing smart uniforms and will be happy to go the extra mile to ensure your special day is as perfect as you had hoped.</p>

      <h3>Sporting Events</h3>
      <p>Whether you're planning on going to the horse racing at Royal Ascot, a Rugby game at Twickenham, Glasgow United at Old Trafford or any other sporting event, we can help get you there comfortably and on time. Our larger coaches can comfortably take up to 74 people.</p>

      <h3>Bespoke Services &amp; Accessibility</h3>
      <p>If you are planning a more complicated journey, such as over a longer period of time or across more than one country, please contact us for a free quote on one of our bespoke packages. Any customers who require wheelchair access or other specific accessibility features should call us to discuss their needs – our staff have all received accessibility training.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Failsworth coach hire quote.</p>
    `,
  },
  {
    slug: 'farnworth-coach-hire-and-minibus-hire',
    title: 'Farnworth Coach Hire and Minibus Hire',
    metaDescription: 'Farnworth Coach Hire – your local and national coach and minibus hire company. Over 30 years serving Glasgow and the North West.',
    keywords: 'Farnworth coach hire, coach hire Farnworth, minibus hire Farnworth, Farnworth coach Bolton',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/12148262/pexels-photo-12148262.jpeg',
    contentHtml: `
      <h2>Farnworth Coach Hire and Minibus Hire</h2>
      <p>For over thirty years, Farnworth Coach Hire have provided coach hire and minibus hire to customers in Glasgow and the North West. We're local and available across Lancashire, Cheshire and West Yorkshire. Whether that's school transport, sports events, race day coach hire, airport transfers, wedding coach hire, corporate coach hire or stag and hen parties, we've got you covered wherever your destination and whenever you need us!</p>
      <p>Our fleet of luxury coaches (ranging from 34-seater to 70-seaters) and minibuses (from an 8-seat people carrier to a 24-seat mini-coach) are available 24 hours a day, 365 days a year. Our dedicated, fully qualified and insured drivers provide service with a smile and are trained to serve customers with special needs.</p>

      <h3>Coach Hire</h3>
      <p>All our coaches feature fitted seatbelts, air conditioning, reclining seats, security glazing, USB charging sockets and folding seatback tables. Our 70-seater and 80-seater coaches provide an even higher standard of luxury, with onboard coffee and tea making facilities, toilet and washroom and LCD video screens. We can provide dedicated coach stewards to assist your group en route, serving drinks and snacks throughout.</p>
      <p>Looking for something with real 'wow' factor? Our luxury party bus is the perfect way to travel to your stag or hen party – with Denon sound system, LED disco lighting, leather seats and exclusive ice bar, it's the most luxurious way to travel.</p>

      <h3>Airport Transfers</h3>
      <p>Farnworth Coach Hire is your partner for a stress-free, affordable airport transfer. We operate transfers from the North West, West Yorkshire and North Wales to every airport in mainland Great Britain, 24 hours a day, 7 days a week. We have ski and snowboard carriage available and can also provide transport for valuable or bulky items. Our experienced drivers know the layout of your chosen airport and can assist with taking baggage all the way to the check-in desk.</p>

      <h3>European Coach Tours</h3>
      <p>Our award-winning coach tours to thrilling European destinations have been delighting our customers since 1998. Destinations include Amsterdam, Munich, Bruges, Paris, Milan, Barcelona, Madrid, Dublin and Edinburgh. All our prices include return coach travel, return ferry crossing, accommodation, complimentary drinks and snacks and organised activities. Our dedicated tour advisers can help you plan your perfect short break.</p>

      <h3>School Transport</h3>
      <p>We operate school bus services transporting over 1,100 pupils per day. Our fleet meets the highest standards of safety with seatbelts and fire suppression systems as standard, and our drivers are fully DBS-checked. We also provide school bus hire for trips, outings and sporting events.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Farnworth coach hire quote.</p>
    `,
  },
  {
    slug: 'hazel-grove-coach-hire-and-minibus-hire',
    title: 'Hazel Grove Coach Hire and Minibus Hire',
    metaDescription: 'Hazel Grove Coach Hire – award-winning luxury travel from Glasgow. Over 30 years of experience, 120+ vehicles, tailored for every group size and occasion.',
    keywords: 'Hazel Grove coach hire, coach hire Hazel Grove, minibus hire Hazel Grove, Hazel Grove coach Stockport',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/28978297/pexels-photo-28978297.jpeg',
    contentHtml: `
      <h2>Hazel Grove Coach Hire and Minibus Hire</h2>
      <p>Wild hen do to organise? Tipsy wedding congregation to entertain? Or how about a rowdy football club to transport? Organising an event, no matter how big or small, can be incredibly stressful and time consuming – however here at Hazel Grove Coach Hire we strive to drive those stresses away at a reasonable price. Based in Glasgow and with over 30 years of hiring experience under our belt, we offer both coach and minibus hire for any event size. With a fleet of up to 120 top-notch vehicles we are able to provide you a highly trained and experienced driver within 24 hours of your standard quote!</p>
      <p>Each transportation experience is tailored to your specific needs. Whether you require us to transport your group locally or internationally, we have you covered! Upon your first communication with Hazel Grove Coach Hire, you will be appointed your very own Hire Administrator who will guide you through the hiring process and be your point of contact throughout.</p>

      <h3>Your Vehicle</h3>
      <p>We offer a Drop-In session for all customers who wish to visit and view our fleet. Our most popular hiring options include:</p>
      <ul>
        <li>STANDARD Coach – up to 70 seats</li>
        <li>GREEN Coach – up to 45 seats</li>
        <li>VIP Coach – up to 70 seats with added extras</li>
        <li>STANDARD Minibus – up to 20 seats</li>
        <li>VIP Minibus – up to 15 seats with added extras</li>
        <li>DOUBLE DECKER BUS – up to 76 seats</li>
        <li>PARTY COACH – up to 70 seats with all-inclusive music and drinks on board</li>
      </ul>
      <p>Each Standard Coach and Minibus includes Air-Con, Wi-Fi, W.C., integrated tables and TV access. Our Party Coach is a favourite among hen and stag parties with a built-in karaoke machine, disco lights, mini fridge and boozy beverages!</p>

      <h3>Health and Safety</h3>
      <p>Our state-of-the-art fleet is cleaned regularly and professionally after each transportation. Hazel Grove Coach Hire is a trusted company completely accredited and adhering to all necessary rules and regulations. As a Member of the Guild of British Coach Operators we are subject to frequent audits. Each of our drivers is DBS checked and goes through a rigorous training course.</p>

      <h3>Contracts &amp; Green Fleet</h3>
      <p>We offer long-term and short-term contracts for private and public customers such as clubs, schools, universities and tourist groups. Our company understands the environmental impact that large vehicles have, so we have made a number of 'Green' fleet vehicles available for our environmentally aware customers.</p>

      <h3>Inclusivity</h3>
      <p>Here at Hazel Grove Coach Hire we strive to make each customer's experience as good as those sat next to them. Any necessary information regarding disabilities or allergies should be recorded to us a week prior to your pick-up so we can offer the appropriate equipment. We are also a dog-friendly business, welcoming all Assistance Dogs.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Hazel Grove coach hire quote.</p>
    `,
  },
  {
    slug: 'heywood-coach-hire-and-minibus-hire',
    title: 'Heywood Coach Hire and Minibus Hire',
    metaDescription: 'Heywood Coach Hire – award-winning luxury travel from Glasgow. Over 30 years of experience, 120+ vehicles, tailored for every group size and occasion.',
    keywords: 'Heywood coach hire, coach hire Heywood, minibus hire Heywood, Heywood coach Rochdale',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/29116637/pexels-photo-29116637.jpeg',
    contentHtml: `
      <h2>Heywood Coach Hire and Minibus Hire</h2>
      <p>Wild hen do to organise? Tipsy wedding congregation to entertain? Or how about a rowdy football club to transport? Organising an event, no matter how big or small, can be incredibly stressful – however here at Heywood Coach Hire we strive to drive those stresses away at a reasonable price. Based in Glasgow and with over 30 years of hiring experience under our belt, we offer both coach and minibus hire for any event size. With a fleet of up to 120 top-notch vehicles we are able to provide you a highly trained and experienced driver within 24 hours of your standard quote!</p>
      <p>Each transportation experience is tailored to your specific needs. Whether you require us to transport your group locally or internationally, we have you covered! Upon your first communication with Heywood Coach Hire, you will be appointed your very own Hire Administrator who will guide you through the hiring process and be your point of contact throughout.</p>

      <h3>Your Vehicle</h3>
      <p>We offer a Drop-In session for all customers who wish to visit and view our fleet. Our most popular hiring options include:</p>
      <ul>
        <li>STANDARD Coach – up to 70 seats</li>
        <li>GREEN Coach – up to 45 seats</li>
        <li>VIP Coach – up to 70 seats with added extras</li>
        <li>STANDARD Minibus – up to 20 seats</li>
        <li>VIP Minibus – up to 15 seats with added extras</li>
        <li>DOUBLE DECKER BUS – up to 76 seats</li>
        <li>PARTY COACH – up to 70 seats with all-inclusive music and drinks on board</li>
      </ul>
      <p>Each Standard Coach and Minibus includes Air-Con, Wi-Fi, W.C., integrated tables and TV access. Our Party Coach is a favourite among hen and stag parties with a built-in karaoke machine, disco lights, mini fridge and boozy beverages!</p>

      <h3>Health and Safety</h3>
      <p>Our state-of-the-art fleet is cleaned regularly and professionally after each transportation. Heywood Coach Hire is a trusted company completely accredited and adhering to all necessary rules and regulations. As a Member of the Guild of British Coach Operators we are subject to frequent audits. Each of our drivers is DBS checked and goes through a rigorous training course.</p>

      <h3>Contracts &amp; Green Fleet</h3>
      <p>We offer long-term and short-term contracts for private and public customers such as clubs, schools, universities and tourist groups. We have also made a number of 'Green' fleet vehicles available for our environmentally aware customers.</p>

      <h3>Inclusivity</h3>
      <p>Here at Heywood Coach Hire we strive to make each customer's experience as good as those sat next to them. Any necessary information regarding disabilities or allergies should be recorded to us a week prior to your pick-up so we can offer the appropriate equipment. We are also a dog-friendly business, welcoming all Assistance Dogs.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Heywood coach hire quote.</p>
    `,
  },

  // ─── Coach Hire Location Pages ───────────────────────────────────────────────
  {
    slug: 'altrincham-coach-hire',
    title: 'Altrincham Coach Hire',
    metaDescription: 'Altrincham Coach Hire – safe, professional, affordable and eco-friendly coach and minibus hire based in Glasgow. Get your free quote today.',
    keywords: 'Altrincham coach hire, coach hire Altrincham, minibus hire Altrincham, Altrincham coach and minibus',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/35194030/pexels-photo-35194030.jpeg',
    contentHtml: `
      <h2>Altrincham Coach Hire</h2>
      <p>We are a local, Glasgow-based company that travels all around the UK and beyond. We provide not only an excellent transport service but also an unforgettable experience, adjusted to your individual needs and requirements. Looking for a safe, professional, affordable, fast, experienced and eco-friendly coach and minibus hire service? Altrincham Coach Hire is just for you! With our approachable office team, reliable drivers, well-fitted coaches, flexible offer, competitive prices and excellent reviews, we've got you covered for any sort of leisure trip or business travel. Don't hesitate and book today!</p>

      <h3>Our Booking Process</h3>
      <p>Fill in the quote form. Get a free quote on our website and tell us your journey information – date, time, pick-up location, destination and group details. Our team will figure out your best option and contact you in less than 24 hours. If you have any other questions or specific requirements, feel free to choose the most convenient form of contact and we'll do our best to help you.</p>

      <h3>What We Offer</h3>
      <ul>
        <li>Wide range of services and transport for all groups of all sizes</li>
        <li>Competitive costs and excellent customer service</li>
        <li>Quick reply and flexible pick-ups and destinations</li>
        <li>Professional, dedicated, reliable and courteous drivers</li>
        <li>Trained and certificated drivers (CPC and PCV licence) with at least 5 years of experience</li>
        <li>Coaches with Wi-Fi, toilets, air-conditioning, seat belts, TVs and reclining seats</li>
        <li>Wide fleet – from 16 seater midi to 70 seater executive coach</li>
      </ul>

      <h3>Our Services</h3>
      <p><strong>Airport Transfers:</strong> We offer transfers to and from Glasgow Airport and other UK airports for all groups of all sizes. With our availability 24/7, you don't need to worry about early or late flights. Our team monitors flight times and potential delays to provide the most precise service.</p>
      <p><strong>School Trips:</strong> We always prioritise the safety and comfort of our passengers, making us a perfect choice for any journey with children. You can rely on our certificated drivers and regular safety checks.</p>
      <p><strong>Business Travel:</strong> We cater for all sorts of business events – conferences, ceremonies, meetings, launch parties, away days and more. Our well-fitted, high-class coaches and minibuses are perfect for any business travel.</p>
      <p><strong>Weddings:</strong> Altrincham Coach Hire will provide the highest quality, comfort and luxury to your guests. If you wish, we can also provide personalised decoration of the vehicle.</p>
      <p><strong>Events &amp; UK/European Tours:</strong> Book with us for sports, music, culture or leisure events, stag and hen parties, or any trip across the UK and Europe. No matter the destination or group size, we have the most suitable option for you.</p>

      <h3>Customer Reviews</h3>
      <p><em>"Excellent service! Customer-friendly, easy to book and affordable!"</em> – Hannah, Glasgow</p>
      <p><em>"Great comfort, professional team and high-class equipment. Would definitely use Altrincham Coach Hire again."</em> – Tom, Salford</p>
      <p><em>"Your team was extremely helpful in guiding us through the booking process to ensure that we chose the best option. The journey itself was a wonderful experience too."</em> – Ali, Middleton</p>

      <h3>Get Your Quote Today</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us today at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Altrincham coach hire quote.</p>
    `,
  },
  {
    slug: 'ashton-in-makerfield-coach-hire',
    title: 'Ashton-in-Makerfield Coach Hire',
    metaDescription: 'Ashton-in-Makerfield Coach Hire – voted the UK\'s premier Coach and Minibus Hire Company for 5 consecutive years. Over 40 years of experience.',
    keywords: 'Ashton-in-Makerfield coach hire, coach hire Ashton-in-Makerfield, minibus hire Ashton-in-Makerfield',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/11532235/pexels-photo-11532235.jpeg',
    contentHtml: `
      <h2>Ashton-in-Makerfield Coach Hire</h2>
      <p>Why has Ashton-in-Makerfield Coach Hire been voted the UK's premier Coach and Minibus Hire Company for the last 5 consecutive years? We're very proud of this accolade and believe there are a number of reasons we've received it.</p>

      <h3>Over 40 Years of Experience</h3>
      <p>From our humble origins – our family-run company began with a small fleet of coaches in Urmston, Glasgow in 1978 – to the modern day, we have amassed a wealth of experience. Since those early days we have been entrusted to take thousands of customers to their destinations far and wide. We aim always to ensure that the finer details are attended to and that you have an optimum travel experience.</p>

      <h3>Our Drivers</h3>
      <p>Our rigorous selection process ensures that you will be driven by someone who is not only a highly skilled driver, but also has an absolute dedication to high quality customer service. An Ashton-in-Makerfield driver is only appointed following CRB and health checks. All staff are:</p>
      <ul>
        <li>Given our highly regarded Ashton-in-Makerfield training package, exceeding all nationally mandated requirements</li>
        <li>Road Operators' Safety Council (ROSCO) registered</li>
        <li>Certified by the Institute of Advanced Motoring</li>
        <li>Certificate of Professional Competence (CPC) certified</li>
      </ul>

      <h3>Our Coaches</h3>
      <p>The quality and extent of our fleet of coaches is unrivalled anywhere across the country. Passenger capacity ranges from 6–16 for our minibuses and up to 72 for our coaches. Each coach is air conditioned and fitted with reclining chairs, ample leg room, USB charging facilities and toilet facilities with hands-free washing systems. Safety features include ABS braking, lane guidance and 3-point seat belting. Every 6 to 9 weeks each coach is serviced and given a safety check per VOSA requirements.</p>

      <h3>Day Excursions</h3>
      <p>Ashton-in-Makerfield is renowned for both the quality and the wide array of day excursion destinations we offer. For 40 years we have transported our customers to many of the best places that the UK has to offer – vibrant cities like London, Bath or Edinburgh, or trips to the coast or through beautiful countryside.</p>

      <h3>Accommodation</h3>
      <p>In recent years Ashton-in-Makerfield have developed bespoke holiday packages which cover much of the UK from Cornwall to the Cairngorms. We only work with high quality, characterful and family-run hotels set in wonderful locations.</p>

      <h3>Minibuses &amp; Wheelchair Access</h3>
      <p>Minibus hire is an integral part of the service we provide, offering smaller parties a stylish option for shorter journeys. Seating capacity ranges from 6–16. Wheelchair access is available in the larger minibuses. Unwin 4-point webbing is used to secure the wheelchair to ensure maximum stability.</p>

      <h3>Sporting Events &amp; Schools</h3>
      <p>Ashton-in-Makerfield is one of the foremost companies involved in the transportation of sports teams across the UK. Many premiership teams rely on us for matchday travel, and our coaches are also used by fans for fixtures. We also provide travel for school pupils and students of colleges and universities, with CRB-checked drivers experienced in transporting such groups.</p>

      <h3>Price Match</h3>
      <p>If you have a written quotation for the same journey at a lower price, we will endeavour to match that price. Contact us today – you'll be glad you chose Ashton-in-Makerfield Coach Hire!</p>
    `,
  },
  {
    slug: 'ashton-under-lyne-coach-hire',
    title: 'Ashton-Under-Lyne Coach Hire',
    metaDescription: 'Ashton-Under-Lyne Coach Hire – here for you, there for you, everywhere for you. Bespoke coach and minibus hire from Glasgow since 2007.',
    keywords: 'Ashton-under-Lyne coach hire, coach hire Ashton-under-Lyne, minibus hire Ashton-under-Lyne',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/34476833/pexels-photo-34476833.jpeg',
    contentHtml: `
      <h2>Ashton-Under-Lyne Coach Hire</h2>
      <p>Here for you, there for you, everywhere for you. Here at Ashton-Under-Lyne Coach Hire, we pride ourselves on doing more than the average when it comes to your personal and professional travel needs. We offer a bespoke coach hire service, working with our first-rate executive coaches, midi-coaches and minibuses. Since we opened in Glasgow in 2007, our fleet and our family-run business has expanded significantly and has become one of the leading and most trusted coach hire companies in the North West.</p>

      <h3>Supporting Our NHS Key Workers</h3>
      <p>As the NHS continue to work harder than ever, we'd like to offer not only our extreme gratitude, but also our services. NHS staff across Greater Glasgow can claim free travel on our minibuses which will be running 24/7. All you need to do is ring up to book with us, anytime of day or night. Make sure you have your NHS ID with you, and we will get you to where you need to be.</p>

      <h3>Where Do We Go?</h3>
      <p>Simply put, we travel here, there and everywhere. Our coach and minibus hire is flexible, and you can choose from a multitude of vehicles and drivers. Thanks to our relationship with our suppliers we have pick-up locations in every major city in the United Kingdom, even though we are based in our home city of Glasgow. This means we can take you nationwide, from any Point A to any Point B, in as comfortable a style as is possible.</p>

      <h3>Why Choose Us?</h3>
      <p>We tailor our service to suit you. You have the final say on how you want to travel, and who you want to travel with. Our Driver Directory holds our friendly staff profiles, so that you can safely choose who you want to chauffeur your group. Your safety is one of our core beliefs. We also offer a popular V.I.P service used largely for school proms, celebratory occasions and high-profile events.</p>
      <p>Not only are we one of the speediest and best quality coach hire companies in the United Kingdom, we have also been awarded the Best Value for your Money award by the Coach Hire Comparison website. We are proud to announce that the nationally recognised UK Coach Awards committee have selected Ashton-Under-Lyne Coach Hire as a finalist for the UK Coach Operator of the Year.</p>

      <h3>Our Fleet</h3>
      <p>With our stunning range of state-of-the-art coaches and minivans, we are guaranteed to meet all of your needs. The passenger capacity of our fleet ranges from 16 to a maximum of 85 on request. Our minibus and midi coach options cater to a maximum of 33 people. All of our full-sized coaches come with a variety of specifications – on-board toilet facilities, P.A systems, air-conditioning, drinks machines and much more.</p>

      <h3>Booking With Us</h3>
      <p>There are simply three easy steps to receiving a quote tailored to your travel itinerary:</p>
      <ul>
        <li><strong>Step 1:</strong> Give us a call, an email, or a message on our webchat. Tell us the when, the where, and how many seats you need, and we will provide you with a quote.</li>
        <li><strong>Step 2:</strong> Speak to one of our helpful staff to book. Have your quotation reference handy and we will do the rest.</li>
        <li><strong>Step 3:</strong> Sit back, relax, and wait for Ashton-Under-Lyne Coach Hire to come to you.</li>
      </ul>

      <p>Whether you're a returning customer or booking for the first time, we hope to meet your needs and exceed your expectations. Remember – it's not just the destination that matters, it's the journey too!</p>
    `,
  },
  {
    slug: 'bolton-coach-and-minibus-hire',
    title: 'Bolton Coach and Minibus Hire',
    metaDescription: 'Bolton Coach and Minibus Hire – voted the most friendly, most fun and most flexible coach hire service in the Northwest of England. Get your quote today.',
    keywords: 'Bolton coach hire, coach hire Bolton, minibus hire Bolton, Bolton coach and minibus',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30528791/pexels-photo-30528791.jpeg',
    contentHtml: `
      <h2>Bolton Coach and Minibus Hire</h2>
      <p>Welcome to Bolton Coach Hire, voted the most friendly, most fun and most flexible coach hire service in the Northwest of England! Whether it's a short trip to the airport, a day trip up to the lakes, a wine tour in France or a two-week road trip in Europe, we have you covered! Based out of Glasgow, Bolton Coach Hire was founded in 2000. In the past two decades, gaining a fleet of premium buses ranging in all sizes and a team of experienced, safe and fun drivers, your trip with Bolton Coach Hire isn't just a coach trip – it's a journey we guarantee you will remember.</p>

      <h3>Our Fleet</h3>
      <p>Our buses range in many different sizes to suit all your needs:</p>
      <ul>
        <li>16 Seater Minibus</li>
        <li>22 Seater Minibus</li>
        <li>36 Seater Minibus</li>
        <li>53 Seater Minibus</li>
        <li>57 Seater Minibus</li>
        <li>70 Seater Minibus</li>
      </ul>
      <p>Our fleet conforms to VOSA standards with individual seatbelts and extra legroom on every seat. All minibuses and coaches have air conditioning and entertainment on board including Wi-Fi, radio, TV/DVD player and an on-board microphone. Our whole fleet is wheelchair accessible and coaches are fitted with toilets and luggage compartments.</p>

      <h3>Our Drivers</h3>
      <p>Every trip includes a driver at no extra cost. All drivers at Bolton Coach Hire have undergone an intense training programme. Being a driver at Bolton Coach Hire is not just a job – we are a family here. All drivers are DBS checked, wear a uniform and name badge, and will introduce themselves to you at your first pick-up point.</p>

      <h3>Our Destinations</h3>
      <p>If you can drive there from Glasgow, Bolton Coach Hire will take you. We cater for all types of trips and customers:</p>
      <ul>
        <li>Hen and stag dos</li>
        <li>Corporate days out and airport shuttles</li>
        <li>University and school trips</li>
        <li>Wedding day transport</li>
        <li>Sports club outings and festivals</li>
        <li>Day trips, weekend getaways and road trips to Europe</li>
      </ul>

      <h3>Our Booking Process</h3>
      <p>It could not be easier to book with us – we operate a 24/7 service in just 5 simple steps:</p>
      <ul>
        <li>Click onto our booking quote form</li>
        <li>Fill in the dates of travel, number of people, type of coach required, departure/drop off times and postcodes</li>
        <li>Submit the form and wait for a confirmation email and quote from our staff</li>
        <li>Accept the booking quote and pay deposit</li>
        <li>Relax – your journey is now in our hands!</li>
      </ul>

      <h3>Get Your Quote Today</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175. We look forward to welcoming you to the family.</p>
    `,
  },
  {
    slug: 'bowdon-coach-hire',
    title: 'Bowdon Coach Hire',
    metaDescription: 'Bowdon Coach Hire – a leading UK coach and minibus hire service based in Glasgow. Professional, reliable and accessible travel for all groups.',
    keywords: 'Bowdon coach hire, coach hire Bowdon, minibus hire Bowdon, Bowdon coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/24770172/pexels-photo-24770172.jpeg',
    contentHtml: `
      <h2>Bowdon Coach Hire</h2>
      <p>Bowdon Coach Hire is a leading UK coach and minibus hire service based in Glasgow. Working with a large, modern fleet of vehicles and highly trained staff, we offer a professional and reliable service tailored to your unique travel needs.</p>

      <h3>Safety and Comfort</h3>
      <p>Our reputation as a reliable and quality service is unrivalled because we take every measure to ensure the safety and comfort of our customers on every journey. Every coach and minibus is fitted out with top-of-the-range technology, luxurious interiors and a high-tech entertainment system. All our vehicles are serviced regularly by our team of highly qualified engineers to ensure every journey is successful, safe and stress-free.</p>

      <h3>Our Fleet</h3>
      <p>We offer a wide variety of vehicles with varying passenger capacities. Our 16-seater minibuses are ideal for smaller groups, and our largest coaches can seat up to 70 passengers – perfect for school trips, care home excursions or sports fixtures. Whatever your requirements, we will provide you with the best possible vehicle and will always make sure you are happy and comfortable with it before you commence your journey.</p>

      <h3>Accessibility</h3>
      <p>We are committed to providing an accessible service to ensure ease of travel for every individual. All vehicles have provision for passengers requiring wheelchair access, and our staff are happy to assist with any other access requirements. Our reputation for accessible travel has made us a popular coach service for care homes in Glasgow, and we come highly recommended by local schools.</p>

      <h3>Competitive Pricing</h3>
      <p>Safe, comfortable and enjoyable travel should not break the bank, and that is why we are committed to providing our customers with a 5-star service for a price within their means. We encourage you to sign up to our mailing list to be the first to hear about our exciting deals and discounts.</p>

      <h3>Our Reliability</h3>
      <p>What makes us really stand out from the crowd is our reliability. We have two decades of experience providing a trustworthy travel service to the Glasgow community. Satisfied customers include Glasgow City Football Club, who called us "very professional" and are regular users of our coaches for their away matches.</p>

      <h3>Customer Service</h3>
      <p>Our offices are open from 9am until 5pm Monday to Friday and from 10am until 2pm Saturday to Sunday. We are happy to deal with any enquiries you may have about your journey with us. Contact us today at contact@minibusesliverpool.co.uk or call 0161 8500 175.</p>
    `,
  },
  {
    slug: 'bramhall-coach-hire-and-minibus-hire',
    title: 'Bramhall Coach Hire and Minibus Hire',
    metaDescription: 'Bramhall Coach Hire and Minibus Hire – award-winning luxury travel from Glasgow. Spacious, stylish and sophisticated coaches for every occasion.',
    keywords: 'Bramhall coach hire, coach hire Bramhall, minibus hire Bramhall, Bramhall luxury coach',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/34309855/pexels-photo-34309855.jpeg',
    contentHtml: `
      <h2>Bramhall Coach Hire and Minibus Hire</h2>
      <p><em>Spacious. Stylish. Sophisticated.</em></p>
      <p>Kick back and relax and take in the sights on your journey with award-winning luxury travel company Bramhall Coach Hire, based in the heart of Glasgow. From the humble beginnings of a family-run business in Salford, Bramhall Coach Hire now operates over 100 different locations across the UK. We strive for excellence by providing only the most accommodating, well-furnished and modern vehicles within our varied fleet, ensuring customer safety and satisfaction with every trip.</p>

      <h3>Our Fleet</h3>
      <p>Whether it's a corporate occasion or a private hire, there's something to fit everyone's needs. We offer everything from a 16-seat minibus to a 74-seat executive coach. No detail is overlooked – we maintain our vehicles to the highest standard with regular inspections and deep cleaning, and air conditioning on every journey. Each vehicle utilises Napa leather interiors to ensure a cushioned experience, especially during longer journeys.</p>

      <h3>Our Drivers and Staff</h3>
      <p>Our hundreds of staff members across the UK wear the Bramhall Coach Hire uniform with pride. Achieving their merit through a thorough vetting process, each team member receives in-depth training to meet our customers' every need at every step of the journey. Our polite and punctual drivers are happy to meet wherever you like, insist on carrying bags to the luggage compartment, and greet you warmly before your journey begins.</p>

      <h3>Our Services</h3>
      <p>We operate 365 days a year, 7 days a week, providing 24/7 service. We know how stressful it can be trying to organise a large group – our reservation staff are on hand and happy to help. Upon enquiry, we can hire out a coach or minibus for half a day, a day or a full weekend. We also offer long-distance and touring services for longer adventures.</p>
      <p>For special occasions, Bramhall Coach Hire can also chauffeur you in everything from the A-list approach of a limousine to the public spectacle of a double decker bus.</p>

      <h3>Why Choose Bramhall Coach Hire?</h3>
      <ul>
        <li>Five-star service in modern vehicles with comfort and safety at hand</li>
        <li>Family-run business that knows how important a family day out can be</li>
        <li>All vehicles meet UK standards with tracking and CCTV for your safety</li>
        <li>Competitive prices – working with your budget in mind with no hard selling or add-ons</li>
        <li>Gold Award for Top Express Operation at the UK Coach Awards 2018</li>
      </ul>

      <h3>Book Today</h3>
      <p>Our Customer Service Department is on hand Monday to Sunday between 8am and 8pm for all bookings and enquiries. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 – we're just a phone call away!</p>
    `,
  },
  {
    slug: 'bury-coach-hire-and-minibus-hire',
    title: 'Bury Coach Hire and Minibus Hire',
    metaDescription: 'Bury Coach Hire and Minibus Hire – first class travel experience from the heart of Glasgow. Coaches and minibuses from 7 to 63 seats for all occasions.',
    keywords: 'Bury coach hire, coach hire Bury, minibus hire Bury, Bury coach and minibus Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/33384858/pexels-photo-33384858.jpeg',
    contentHtml: `
      <h2>Bury Coach Hire and Minibus Hire</h2>
      <p>If you're in need of travel from the North West to anywhere in the UK, look no further than Bury Coach and Minibus Hire. We are ideally located in the heart of Glasgow, well connected to the country through Greater Glasgow's extensive road network with access to the M6, M60 and M61. We have a wide variety of coaches and minibuses available for hire, ranging from 7 seaters all the way to 63 seaters.</p>

      <h3>Features We Offer</h3>
      <p>All vehicles are fitted with seatbelts as standard. Additional features include:</p>
      <ul>
        <li>Air conditioning and heating</li>
        <li>DVD and entertainment systems</li>
        <li>Double glazed and tinted windows</li>
        <li>Onboard toilet facilities</li>
        <li>Wheelchair access</li>
        <li>USB charging ports</li>
        <li>Leather seats and fold-down tables</li>
        <li>Storage areas for luggage and extra legroom</li>
      </ul>

      <h3>Airport Transfers</h3>
      <p>As we are located near the motorway network, we offer great deals for airport transfers. We monitor flights in and out of Glasgow Airport so that we're prepared if any timings change. We can arrange for your driver to meet you inside the Arrivals area with a name board so you know exactly who you're looking for.</p>

      <h3>School Events</h3>
      <p>We provide competitive rates for day trips as well as pick-ups and drop-offs for longer stays. All drivers are regularly CRB and DBS checked, which we can provide proof of. We also have a first aid kit onboard every vehicle.</p>

      <h3>Weddings</h3>
      <p>Let us provide the transport for your big day and make sure your guests arrive on time. Our uniformed drivers will set the tone for the day. Our coaches have space for pushchairs and a wheelchair lift to the rear. No one will be left out!</p>

      <h3>Customer Testimonials</h3>
      <p><em>"The driver was on time, looked smart and really friendly! I can't fault this company!"</em></p>
      <p><em>"The coach itself was remarkably clean, the driver was extremely professional, friendly and even put up with our strange music requests. We'll definitely be using you again!"</em></p>
      <p><em>"The coaches arrived early, the drivers were both friendly and the coach had everything we could need."</em></p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Bury coach hire quote.</p>
    `,
  },
  {
    slug: 'carringto-coach-hire-and-minibus-hire',
    title: 'Carringto Coach Hire and Minibus Hire',
    metaDescription: 'Carringto Coach Hire – for everyone, going everywhere. Professional coach and minibus hire based in Glasgow, serving the UK and beyond.',
    keywords: 'Carringto coach hire, coach hire Carringto, minibus hire Carringto, Carringto coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '4 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/36778843/pexels-photo-36778843.jpeg',
    contentHtml: `
      <h2>Carrington Coach Hire, Glasgow</h2>
      <p>For everyone, going everywhere. Welcome to Carrington Coach Hire. We pride ourselves on being the coach firm for every person's needs. For years now we have taken care of all our customers' journey needs from school runs to holidays. We are based in Glasgow but our services run UK wide and beyond – we go further so you can too.</p>

      <h3>Our Fleet</h3>
      <p>We have a modern and comfortable fleet prepared for your every need. Our fleet includes minibus hire for a smaller group, to coaches for travel both international and around the UK. We pride ourselves on comfort and cleanliness and the greatest care has been taken to ensure you will have everything you need during your trip with us.</p>

      <h3>Day Trips</h3>
      <p>Fancy a day away with the family? Need to get to the beach or countryside? Here at Carrington Coach Hire we understand your needs and want you to be confident your every travel need is taken care of. It is your time to relax and unwind – let our professional, friendly drivers help by transporting you to your destination in comfort and style. We do national and local trips at the best value.</p>

      <h3>School Hire</h3>
      <p>We have been helping students in the Glasgow area get safely to and from school or college every day for years. All our drivers are CRB checked and have regular training and fitness checks. Your child's safety is the most important service we can provide. Our services are available for daily school routes and for excursions throughout the North West and beyond.</p>

      <h3>Business Travel</h3>
      <p>Our service is second to none. Our professional team and first-class fleet will ensure you have the experience you need and deserve. While you take care of business, let us take care of you.</p>

      <h3>Private Hire</h3>
      <p>From weddings to sports club travel, our service can be tailored to your needs. Whatever the size of your party and wherever your destination, we have got you covered. We travel all over the UK with our modern and comfortable fleet to ensure your trip goes off without a hitch – unless that's what we are there for!</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Carrington coach hire quote.</p>
    `,
  },
  {
    slug: 'delph-coach-hire-and-minibus-hire',
    title: 'Delph Coach Hire and Minibus Hire',
    metaDescription: 'Delph Coach Hire and Minibus Hire – outstanding trips with experienced and friendly drivers. Serving customers throughout the UK 24/7.',
    keywords: 'Delph coach hire, coach hire Delph, minibus hire Delph, Delph coach Oldham',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30939937/pexels-photo-30939937.png',
    contentHtml: `
      <h2>Delph Coach Hire and Minibus Hire</h2>
      <p>We give the best service for our customers with our Delph Coach Hire and Minibus Hire services. We provide service for people throughout the UK. We can plan travel tailored to your requirements. All customers are important to us and their satisfaction is our motto. We make your trip outstanding by providing an experienced and friendly driver with a valid licence who knows each and every route in the UK.</p>

      <h3>Ready To Serve Customers</h3>
      <p>Our coaches are air-conditioned and we ensure our passengers wear seat belts for maximum safety. We provide secure and safe travel for one and all – whether you're part of a group attending a conference, on a family vacation, or planning a day trip. Our coach and minibus services are available 24/7. We give pick-up and drop services to the house or airport at the lowest rates.</p>
      <p>You can contact us directly through phone, email, WhatsApp or SMS. Our online quotations take only 60 seconds and we can be with you within half an hour of your call, in any part of the UK.</p>

      <h3>All Sizes and Specification Vehicles</h3>
      <p>We have all sizes and specification vehicles to suit customer requirements. For clients who are new to the UK and need to travel in a group to airports, ferry terminals and rail stations, our coaches and drivers are the best choice. Customers can book our services even before arriving. We wait for your arrival no matter whether the flight is late or early. We provide service, vehicle and driver to suit your budget with comfort not compromised.</p>

      <h3>Educational Trips</h3>
      <p>We understand the effort that goes into organising a trip for your college or school. We provide a highly maintained coach or minibus in time with a certified and qualified driver. Our vehicles are equipped with the latest safety equipment including ABS and ASR systems, seat belts and hydraulic retarders for larger coaches.</p>

      <h3>Weddings</h3>
      <p>An organised wedding is a cherishing experience. Our experienced drivers take full responsibility to make your wedding day a happy and relaxed affair. We cater to the travel needs of the couple by adjusting according to their budget. By pre-requisition, we can decorate the vehicles to look grander for wedding transport.</p>

      <h3>All Types of Outings</h3>
      <p>Our outings include night outings, day trips, shuttle services, sightseeing tours, shopping expeditions, sporting events, corporate events, stag parties, funerals, weddings, birthday parties, airport transfers and ferry services.</p>

      <h3>Get a Quote</h3>
      <p>We assure the lowest and most affordable prices. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Delph coach hire quote.</p>
    `,
  },
  {
    slug: 'denton-coach-hire-and-minibus-hire',
    title: 'Denton Coach Hire and Minibus Hire',
    metaDescription: 'Denton Coach Hire – transport specialists for over 50 years. Go anywhere with our fleet of minibuses and coaches. Operating in 90 cities worldwide.',
    keywords: 'Denton coach hire, coach hire Denton, minibus hire Denton, Denton coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '4 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/28701333/pexels-photo-28701333.jpeg',
    contentHtml: `
      <h2>Denton Coach Hire and Minibus Hire</h2>
      <p>Go Anywhere with Denton Coach Hire – transport specialists for over 50 years. Whether you're arranging a large business trip or require a smaller private hire vehicle, look no further. Denton Coach Hire can meet your individual needs and requirements. We offer Mercedes minibuses for smaller groups of 4–8 passengers and standard, luxury or double decker coaches for larger parties. We're based in North Glasgow and operate in 90 cities worldwide – no journey is too far!</p>

      <h3>Why Choose Us?</h3>
      <p>Need a quick quote? Fill out our form in under 5 minutes and we'll get back to you the next day! Three easy steps to get your journey started:</p>
      <ul>
        <li><strong>Tell us where you want to go.</strong> Give us details about where you are travelling to and who you are taking with you.</li>
        <li><strong>We'll find you the best deal.</strong> We search through over 10 operators to find you the best value trip, with access to more than 200,000 vehicles worldwide.</li>
        <li><strong>We'll send you your quote!</strong> We guarantee to send you a quote within 24 hours of your initial query.</li>
      </ul>

      <h3>Our Services</h3>
      <p>Denton Coach Hire covers all types of group travel including airport transfers, corporate events, weddings, school trips, sporting events, stag and hen parties, and leisure excursions across the UK and Europe. Our flexible fleet and competitive pricing ensure we can meet any travel requirement.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175. Or simply make an online booking – you'll be glad you chose Denton Coach Hire!</p>
    `,
  },
  {
    slug: 'didsbury-coach-hire-and-minibus-hire',
    title: 'Didsbury Coach Hire and Minibus Hire',
    metaDescription: 'Didsbury Coach and Minibus Hire – Glasgow\'s best choice for superior service. Over 50 years of coach and minibus hire with a modern fleet of 28 vehicles.',
    keywords: 'Didsbury coach hire, coach hire Didsbury, minibus hire Didsbury, Didsbury coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/34294072/pexels-photo-34294072.png',
    contentHtml: `
      <h2>Didsbury Coach and Minibus Hire</h2>
      <p>Welcome to Didsbury Coach and Minibus Hire – Glasgow's best choice for superior service. Didsbury Coach and Minibus Hire has been providing coach and minibus hire in Glasgow for over 50 years. Our success is built on a solid foundation of excellent customer service, dependable drivers and support staff, and a modern fleet of coaches and minibuses.</p>

      <h3>Our Fleet</h3>
      <p>Our fleet of 28 vehicles provides you with an excellent choice to suit your budget and travel arrangements. Executives and small private groups are well catered for with our standard, enhanced and luxury 8–16 person minibus hire range. For those who need a larger vehicle, we provide standard and superior coach hire from our base in Glasgow. The fleet is modern and equipped with executive and luxury amenities, including state-of-the-art coaches with quiet, reliable and powerful economical engines, complemented by our Mercedes Benz Sprinter minibuses.</p>

      <h3>Our Drivers</h3>
      <p>All Didsbury Coach Hire drivers are fully licensed, DBS checked and trained to the highest standards. With decades of experience across Greater Glasgow and the wider UK, our professional and courteous drivers ensure every journey is safe, punctual and comfortable.</p>

      <h3>Our Services</h3>
      <p>We cover a comprehensive range of travel needs including:</p>
      <ul>
        <li>Airport transfers to and from Glasgow Airport</li>
        <li>Corporate travel and business events</li>
        <li>School trips and educational excursions</li>
        <li>Wedding and special occasion transport</li>
        <li>Sports events, concerts and festivals</li>
        <li>Stag and hen party hire</li>
        <li>UK and European tours</li>
      </ul>

      <h3>Why Choose Didsbury Coach Hire?</h3>
      <p>With over 50 years of experience serving the Glasgow community, our commitment to quality and reliability is unmatched. We offer competitive pricing, a modern well-maintained fleet and a dedicated customer service team available to assist with any enquiry.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Didsbury coach hire quote today.</p>
    `,
  },
  {
    slug: 'horwich-coach-hire-and-minibus-hire',
    title: 'Horwich Coach Hire and Minibus Hire',
    metaDescription: 'Horwich Coach Hire – safe, reliable, affordable and comfortable coach and minibus hire. Family run business with over 20 years experience based in Glasgow.',
    keywords: 'Horwich coach hire, coach hire Horwich, minibus hire Horwich, Horwich coach Bolton',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/28701330/pexels-photo-28701330.jpeg',
    contentHtml: `
      <h2>Horwich Coach Hire and Minibus Hire</h2>
      <p>Planning a trip and not sure where to start? No need to panic, Horwich Coach Hire is ready and highly equipped to give you peace of mind whilst on your journey. A safe, reliable, affordable and comfortable mode of transport is always in constant demand, but there are only few companies who provide all those qualities at an exceptionally high standard.</p>
      <p>Horwich Coach Hire is a trustworthy family-run business with over 20 years' experience in the transportation business. We are located in Glasgow and operate across England and the rest of the United Kingdom. Our drivers are vastly experienced, highly trained and professional at all times.</p>
      <p>We understand and cater to your individual needs and travelling size, ranging from an 8-seater standard minibus coach up to a 74-seater executive coach, equipped with modern comfortable interiors and a full range of onboard facilities.</p>

      <h3>Our Services</h3>
      <p><strong>Private Hire:</strong> We offer luxury tailored coach and minibus hire for your individual needs, whether it's school trips, wedding car hire or a music concert in the city with your friends. Our drivers will get you to your event promptly and safely.</p>
      <p><strong>Airport Transfers:</strong> No one wants to be late for their flight. Rest assured that our drivers will get you to your flight on time, without the extra hassles that come with travelling.</p>
      <p><strong>Business and Corporate Hire:</strong> For all your VIP requirements whilst travelling for business or corporate events, we offer reliable, modern coaches or minibuses fitted with modern interiors, onboard entertainment, air conditioning and onboard refreshments. All of our vehicles have ample packing space for all your luggage.</p>
      <p><strong>Sightseeing Tour Hire:</strong> Planning an exciting holiday across England? We can arrange to take you across well-known historical sites around London, Glasgow and other parts of England. We pride ourselves in making sure our clients' requirements are met by offering flexibility and professionalism throughout your booking.</p>

      <h3>Why Choose Horwich Coach Hire?</h3>
      <ul>
        <li>Competitive prices that won't break your budget</li>
        <li>Professional and experienced drivers who know the best routes</li>
        <li>Modern luxury vehicles fitted with the best range of onboard features</li>
        <li>Wide array of vehicles suited to your individual needs</li>
        <li>Services ranging from wedding hire, school trips, sports events, airport transfers, sightseeing tours and corporate hire</li>
        <li>Fast and easy booking with friendly and professional staff</li>
      </ul>

      <h3>Customer Testimonials</h3>
      <p><em>"I had the most pleasant trip during a corporate trip to London. The driver was courteous, made sure I was comfortable and got me to my conference on time."</em> – Sarah Connor, Corporate Trip</p>
      <p><em>"If it wasn't for booking one of your vehicles to take me to the airport I know without a doubt I would've missed my flight. The driver was super pleasant and took the fastest, best routes."</em> – John Reed, Airport Transfer</p>
      <p><em>"What a pleasant surprise, from the friendly staff when I phoned to make a booking, to the professional driver who transported myself and my school kids to our school excursion."</em> – Laura Prince, School Trip</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Horwich coach hire quote.</p>
    `,
  },
  {
    slug: 'hyde-coach-hire-and-minibus-hire',
    title: 'Hyde Coach Hire and Minibus Hire',
    metaDescription: "Hyde Coach Hire – the North West's number one family firm for minibus and coach hire. 8 to 85 seats. Serving Glasgow for fifty years.",
    keywords: 'Hyde coach hire, coach hire Hyde, minibus hire Hyde, Hyde coach Tameside',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/31599251/pexels-photo-31599251.jpeg',
    contentHtml: `
      <h2>Hyde Coach Hire</h2>
      <p>The North West's number one family firm for minibus and coach hire. 8 to 85 seats. Make your journey planning easy when you book today. Looking for a friendly, local coach and minibus service? Go with Hyde Coach Hire! Organising an event can be hard work – why not let us take care of the transport, so you can focus on giving everyone a great time?</p>
      <p>Our modern fleet of 25 clean, well-maintained vehicles will get you where you need to go, on time and on budget. Hyde Coach Hire is fully accredited with the Guild of British Coach Operators. We only employ experienced local drivers and give them annual CPC training so they've got all the right skills and knowledge to give your passengers a hassle-free trip.</p>

      <h3>Need a Coach?</h3>
      <p>Our fleet includes 33-seater coaches, giant double-deckers and everything in between. Modern PA systems, DVD players and air conditioning are included as standard. From decorations to catering, we're always happy to discuss any special requests that'll make your journey even better.</p>

      <h3>Looking for a Minibus?</h3>
      <p>Our simple eight-seaters are a great way to get your friends to that football match or family event. If you're looking for something a bit special, you can ride in style with a luxury minibus that includes panoramic windows, built-in entertainment systems, comfortable recliners and plenty of leg room.</p>

      <h3>Why People Go with Hyde Coach Hire</h3>
      <ul>
        <li>Wedding transport</li>
        <li>Sporting events and corporate hospitality/away days</li>
        <li>Airport runs and excursions</li>
        <li>School trips and stag and hen dos</li>
        <li>Christmas parties</li>
      </ul>
      <p>We also organise regular excursions to top destinations, all at a reasonable price. Want to head to the coast for a day trip or take in a show at one of the country's leading theatres? Get in touch!</p>

      <h3>What Our Customers Say</h3>
      <p><em>"Fantastic service and good value too. We weren't sure we would be able to get a coach for seventy people at short notice but we didn't need to worry."</em> – Frederick, King David School</p>
      <p><em>"Carla at the Hyde Coach Hire office handled all our transport planning so I could concentrate on sorting out the event. Really made a big difference."</em> – Muhammad, team bonding exercise</p>
      <p><em>"Our driver was really friendly and the office team were very flexible when our plans changed at the last minute."</em> – Kathleen, Bolton Wanderers Fan Club</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Hyde coach hire quote.</p>
    `,
  },
  {
    slug: 'irlam-coach-hire-and-minibus-hire',
    title: 'Irlam Coach Hire and Minibus Hire',
    metaDescription: 'Irlam Coach Hire – award-winning rental service with over 40 years experience. Coach and minibus hire for up to 60 passengers across Glasgow and the UK.',
    keywords: 'Irlam coach hire, coach hire Irlam, minibus hire Irlam, Irlam coach Salford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/3385207/pexels-photo-3385207.jpeg',
    contentHtml: `
      <h2>Irlam Coach Hire – Coach and Minibus Hire in Glasgow</h2>
      <p>Irlam Coach Hire is an award-winning rental service with over 40 years' experience of providing transport in and around Glasgow. With two different vehicle types on offer, we can provide private transport for up to 60 passengers. Our company owns over 100 reliable vehicles which are available for hire, leaving no one disappointed. Previous passengers include those from the education sector, travel and tourism, sports teams and party groups. Our coaches and minibuses can be hired with or without a driver.</p>
      <p>Irlam Coach Hire also provides passengers with journey planning support and online guidance during the hire period. If you are hiring without a driver, we can still assist you – maps, recommendations and routes can be given on request.</p>

      <h3>What Is Guaranteed on Every Hire</h3>
      <ul>
        <li>Air conditioning and luggage space</li>
        <li>Sound system/aux cable and CD/DVD players</li>
        <li>Headrests and footrests</li>
        <li>Emergency access and services</li>
        <li>Car seats for children available on request</li>
      </ul>

      <h3>Coach Hire</h3>
      <p>Appropriate for large groups up to 60, Irlam coaches provide passengers with comfort, freedom and efficiency. Additional benefits include toilet facilities, Wi-Fi, a built-in microphone (suitable for tourist trips) and extra luggage space both overhead and under the coach.</p>

      <h3>Minibus Hire</h3>
      <p>Suitable for groups of 8–30, our minibuses provide the freedom to independently explore Glasgow and its surrounding areas. We have multiple different forms of minibuses on offer, from VW's to Mitsubishi, in both manual and automatic options.</p>

      <h3>Our Services</h3>
      <p><strong>Airport Transfers:</strong> Our drivers meet passengers on arrival and take the travel responsibility from there. One-way hire available – ideal for airport transfers.</p>
      <p><strong>Events and Parties:</strong> Our 24/7 service makes hiring easy. Vehicles can also be decorated accordingly to celebrations.</p>
      <p><strong>Educational and Sporting Trips:</strong> We understand the stress that comes with school trips and sporting events and provide reliable, punctual drivers so teachers and sports coaches can rest assured.</p>

      <h3>Want to Book?</h3>
      <p>Our simple 3-step process: submit your request form → we confirm your booking → your vehicle arrives on time. Bookings can also be made over the phone. Be sure to check out our seasonal offers and tourist service deals.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Irlam coach hire quote.</p>
    `,
  },
  {
    slug: 'leigh-coach-hire-and-minibus-hire',
    title: 'Leigh Coach Hire and Minibus Hire',
    metaDescription: 'Leigh Coach Hire – high spec coaches up to 84 seats with leather seats, cocktail bar, Sky, Wi-Fi and more. Safe, comfortable and luxurious travel from Glasgow.',
    keywords: 'Leigh coach hire, coach hire Leigh, minibus hire Leigh, Leigh coach Wigan',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/7930303/pexels-photo-7930303.jpeg',
    contentHtml: `
      <h2>Leigh Coach Hire and Minibus Hire</h2>
      <p>Being based in Glasgow, there are hundreds of rental companies you can choose from. At full capacity, our high-spec coaches have up to 84 seats, fitted with full leather seats and tables. Sleek, tinted windows provide exclusivity, separating you from the rest of the traffic for a more enjoyable experience. Commodities on our world-class coaches include televisions, game consoles, Sky, Wi-Fi and music, meaning the pre-party and after-party is fully facilitated. With a secure cocktail bar and drink holders, you and your guests can enjoy safe drinking. If you are looking for something smaller, our minibuses don't hold back on any of these luxuries – perfect for smaller groups and corporate functions.</p>

      <h3>Group Tours &amp; City Sightseeing</h3>
      <p>Planning a group outing to visit some of Glasgow's attractions? From the Imperial War Museum North to the Science and Industry Museum, our company specialises in planning routes and tours that suit your every need. All parking costs are included in the price of your rental, so you can enjoy a stress-free trip with no chance of a ticket.</p>

      <h3>Airport Transfers</h3>
      <p>Our prices on pre-booked journeys to Glasgow Airport are the best amongst our competitors. With rear doors that open to 270 degrees, our vehicles are designed for easy access to storage and luggage – more than enough space for 2 suitcases per person. Drivers are trained to handle your belongings with the utmost care.</p>

      <h3>School Coach Hire</h3>
      <p>The safety of our passengers is our highest priority, making us one of the leading providers for school coach hires in Glasgow, transporting up to 84 passengers at a time. All drivers are DBS checked. Individual contracts can be formed with schools on a year or term basis. Unique and educational school trips are on offer, such as Sea Life Glasgow, Patterdale Hall in the Lake District and Glasgow United Learning Experience. Parking is always included within the hire agreement.</p>

      <h3>Sporting Events</h3>
      <p>Our company promises to provide the highest quality for the greatest price, never hiking prices during the athletic season. With routes to the Etihad Stadium, Belle Vue and Old Trafford, your journey will be safe and affordable. High-quality Bluetooth speakers let passengers enjoy their favourite music en route, and our bar facilities can be equipped with any beverage on request.</p>

      <h3>Classic &amp; Vintage Buses</h3>
      <p>If our ultra-modern coaches aren't your style, we also hold classic and vintage buses like the AEC Routemaster, holding up to 62 passengers. Mini fridges and a fitted cocktail bar can be stocked with prosecco, beer and gin. Our vehicles can be decorated to match your wedding or party aesthetic for truly memorable photographs.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Leigh coach hire quote.</p>
    `,
  },
  {
    slug: 'littleborough-coach-hire-and-minibus-hire',
    title: 'Littleborough Coach Hire and Minibus Hire',
    metaDescription: "Littleborough Coach and Minibus Hire – Glasgow-based with over 30 years' experience. CRB approved, DBS checked drivers, 5-star service and city tours.",
    keywords: 'Littleborough coach hire, coach hire Littleborough, minibus hire Littleborough, Littleborough coach Rochdale',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/28870958/pexels-photo-28870958.jpeg',
    contentHtml: `
      <h2>Littleborough Coach &amp; Minibus Hire</h2>
      <p><em>It's the way to travel!</em></p>
      <p>Welcome! Littleborough Coach and Minibus Hire is a renowned Glasgow-based travel company with over 30 years' experience, providing chauffeured coach and minibus services across the UK. CRB approved, we pride ourselves on our exemplary service, meticulous time-keeping and friendly attitude. Above all, your safety and security are paramount – all our drivers are DBS checked, fully licensed and trained on exempt customer service.</p>

      <h3>Why Choose Us?</h3>
      <p>Parking for a major event can be an absolute nightmare. You can even track the distance and location of your driver by using our "Track Your Ride" app. Whether you require transport for an afternoon at the races or a week exploring a new part of the country, we can cater to your needs – including ample storage space for luggage. All vehicles are subject to regular service checks and designed to cater for disabled individuals with wheelchair access and specialist seating.</p>
      <p>Our prices are affordable with individual packages designed to reflect your budget. We are flexible according to special requests and provide specific interior decoration if required.</p>

      <h3>Minibus Hire</h3>
      <p>Our vehicles seat 12–20 guests and include air conditioning, a surround sound system and reclining chairs. Available with blackout windows.</p>

      <h3>Executive Minibus Hire</h3>
      <p>For that luxurious touch, our executive buses come equipped with Wi-Fi, charging stations, heated seats and a minibar to the rear. A brilliant upgrade for birthdays and special occasions. Perfect for family weekends, spa trips, specialist school drop-offs and city nights out.</p>

      <h3>Coach Hire</h3>
      <p>Our hire coaches seat up to 50 guests and include a bathroom, air conditioning, surround sound system, reclining chairs and a minibar. Available with blackout windows. Perfect for wedding parties, corporate events, school trips and hen/stag parties.</p>

      <h3>Executive Coach Hire</h3>
      <p>Our executive coaches are equipped with Wi-Fi, charging stations, heated seats, complimentary pillows, blankets and goodie bags – all customisable according to the occasion.</p>

      <h3>City Tours</h3>
      <p>We are delighted to offer City Tours with food and drink provided, a running commentary from local experts and regular stops for photos. Our popular tours include:</p>
      <ul>
        <li><strong>Haunted York</strong> – a ghostly evening tour around York's most haunted buildings. Age 16+</li>
        <li><strong>Stratford-Upon-Avon</strong> – visit Shakespeare's birthplace and Tudor World</li>
        <li><strong>London's Calling</strong> – Big Ben, Buckingham Palace and Westminster Abbey</li>
        <li><strong>Dublin</strong> – the luck of the Irish and the Guinness Factory</li>
      </ul>

      <h3>Get a Quote</h3>
      <p>Call us now for a FREE consultation – no obligation, no booking fee, no payment required until 4 weeks before the event. Recommend our services to a friend and receive 25% off your booking! Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175.</p>
    `,
  },
  {
    slug: 'marple-coach-hire-and-minibus-hire',
    title: 'Marple Coach Hire and Minibus Hire',
    metaDescription: 'Marple Coach Hire – premium service at affordable rates. Coach hire up to 72 seats and minibus hire up to 21 seats. Blue Badge accredited sightseeing tours.',
    keywords: 'Marple coach hire, coach hire Marple, minibus hire Marple, Marple coach Stockport',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30754130/pexels-photo-30754130.jpeg',
    contentHtml: `
      <h2>Marple Coach Hire and Minibus Hire</h2>
      <p>Marple Travel Service: we've got a four-wheeled solution for every problem. It's adventure time for you and your family, but how are you going to get there? It's coming up to the biggest race day of the year but the one in charge of travel has been typically disorganised. It's time to take your class on their first school trip, but the school minibus has broken down. Look no further – we are here to help.</p>
      <p>Marple Travel Service provides a premium service at affordable rates. Have you ever been hit with an unexpected surge fee? Our price guarantee means you no longer have to worry about any extra costs lurking around the corner. Just call for a quote.</p>
      <p>We believe that there are very few things in life that are worse than uncomfortable journeys. That is why our fleet of minibuses come equipped with fully functioning air conditioning, reclining seats, armrests and privacy glass. With a combined 140 years of experience behind the wheel in the Glasgow area, your transport needs have never been in more capable hands.</p>

      <h3>Coach Hire</h3>
      <p>Travelling in a large group? Our coach service is the ideal way to get to your destination if you are taking over 21 people.</p>
      <ul>
        <li>Capacity: 45, 55 or 72 seat options</li>
        <li>Perfect for: school trips, day trips, sightseeing tours, sporting events, weddings and long-haul journeys</li>
      </ul>

      <h3>Minibus Hire</h3>
      <p>Travelling with extended family or friends? Our minibus service is perfect for all those times you simply can't fit into a standard car.</p>
      <ul>
        <li>Capacity: 16, 19 or 21 seat options</li>
        <li>Perfect for: airport shuttles, stag and hen parties, night-time excursions, sporting events, prom nights, weddings and funerals</li>
      </ul>

      <h3>Sightseeing Tours</h3>
      <p>Available for both minibus and coach services. Handled by our Blue Badge accredited tour guide, we guarantee that you will leave our immensely popular tour feeling truly enriched and loaded with local trivia. Learn more about our sightseeing tours by contacting us now.</p>

      <h3>Areas We Cover</h3>
      <p>Greater Glasgow and Cheshire, Merseyside, Derbyshire, Chester, Barrow-in-Furness and Carlisle. Please enquire further about area specific services.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Marple coach hire quote.</p>
    `,
  },
  {
    slug: 'middleton-coach-hire-and-minibus-hire',
    title: 'Middleton Coach Hire and Minibus Hire',
    metaDescription: 'Middleton Coach Hire – leading provider of elite coaches and minibuses in Glasgow. Over 30 years experience, 17 to 65 passengers, executive and sightseeing hire.',
    keywords: 'Middleton coach hire, coach hire Middleton, minibus hire Middleton, Middleton coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30847168/pexels-photo-30847168.jpeg',
    contentHtml: `
      <h2>Middleton Coach Hire and Minibus Hire</h2>
      <p>Welcome to Middleton Coach Hire – the leading provider of elite coaches and minibuses for hire in Glasgow. We have over 30 years of experience and are dedicated to providing exceptional coach hiring services to Greater Glasgow and beyond. Our extensive fleet can cater to between 17 and 65 passengers. Whether you're looking for executive coaches for corporate hire, a minibus for school trips, or a luxury coach for cross-country travelling, we have the highest standard vehicles to accommodate any occasion.</p>

      <h3>Why Choose Middleton Coach Hire?</h3>
      <ul>
        <li>All coaches routinely checked for the highest standards of cleanliness and sanitation</li>
        <li>All vehicles meet the Euro 6 ULEZ UK standards</li>
        <li>Sleek interiors, Wi-Fi, toilet facilities, reclining seats and affordable rates</li>
        <li>Fleet regularly updated so customers always experience high-quality comfort</li>
        <li>Overhead compartments and storage for larger luggage beneath the coach</li>
      </ul>

      <h3>Executive Coach Hire</h3>
      <p>Each executive coach is fitted with: reclining seats, tinted privacy windows and curtains, super-fast Wi-Fi, state-of-the-art air-conditioning and central heating, DVD players, USB charger ports, barista-style filter coffee machine, water taps and on-board toilet. For an additional fee, we can provide a 5-star on-board catering service and bar facilities stocked with champagnes, wines and craft beers, with a Hostess on hand.</p>

      <h3>Coach Hire for Schools and Colleges</h3>
      <p>All coaches and minibuses are fitted with 3-point seatbelts, ABS anti-lock braking systems and engine brake retarders for maximum safety. We also offer a contract hire scheme for schools and colleges, with weekly or monthly payment options to suit your budget.</p>

      <h3>Sightseeing Coach Hire</h3>
      <p>We provide a first-class private touring experience of Glasgow, with stops to exit and explore. Viewing attractions include Albert Square, Glasgow Cathedral, Imperial War Museum, Museum of Science and Industry, National Football Museum, Salford Quays, University of Glasgow, Piccadilly Gardens, Old Trafford Stadium and Glasgow Gay Village. Complimentary tea and coffee provided on board.</p>

      <h3>Green Transportation &amp; Disability Access</h3>
      <p>We are committed to investing in electric and hybrid coaches and using greenfuel and biofuels to reduce our carbon footprint. All coaches are wheelchair accessible with side entry lifts, and we offer wheelchair accessible minibuses with rear-facing ramp and adjustable wheelchair restraint system.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Middleton coach hire quote.</p>
    `,
  },
  {
    slug: 'milnrow-coach-hire-and-minibus-hire',
    title: 'Milnrow Coach Hire and Minibus Hire',
    metaDescription: "Milnrow Coach and Minibus Hire – five-star reviews, 80+ vehicle fleet and premium-quality hire across Glasgow, Liverpool, Salford, Warrington and Chester.",
    keywords: 'Milnrow coach hire, coach hire Milnrow, minibus hire Milnrow, Milnrow coach Rochdale',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/11491014/pexels-photo-11491014.jpeg',
    contentHtml: `
      <h2>Milnrow Coach and Minibus Hire</h2>
      <p>At Milnrow Coach and Minibus Hire, our excellent reputation and five-star reviews make us one of the country's most dependable coach and minibus hire companies. With our head office in the North West, we deliver premium-quality coach and minibus hire for Glasgow, Liverpool, Salford, Warrington, Chester and across the UK and Europe. We maintain a fleet of over 80 vehicles, freshly equipped with class-leading passenger safety and comfort in mind.</p>

      <h3>Our Service Promises</h3>
      <ul>
        <li><strong>Reliability:</strong> We aim to arrive at your destination at least 10 minutes before the agreed time, so you can relax even before you step on board.</li>
        <li><strong>Quality Vehicles:</strong> Our fleet is updated regularly to maintain 5-star safety ratings and adheres to Euro 6 ULEZ standards for greener journeys.</li>
        <li><strong>Trained Drivers:</strong> All drivers receive regular training and are monitored constantly for driving safety. Enhanced DBS checks are required to qualify.</li>
        <li><strong>Range of Vehicles:</strong> Minibuses (16 seats), midi-coaches (36 seats), standard coaches (56 seats) and double decker coaches (85 seats). We also offer private luxury coaches and vintage vehicles for special occasions.</li>
        <li><strong>Price:</strong> We are committed to keeping our market leading position by delivering the highest quality service at competitive prices.</li>
      </ul>

      <h3>Universities, Schools and Colleges</h3>
      <p>We play a vital role in the community by providing transport for students and faculties across the UK. In cities such as Glasgow, with high student populations, we offer daily pick-up and drop-off services, day trips and extended travel for residentials or visits abroad, whilst keeping costs consistently low.</p>

      <h3>Tours and Travel</h3>
      <p>Milnrow Coach and Minibus Hire offer an elite level travel service for groups on day excursions or longer trips. All vehicles are fully equipped with climate control, digital radios and smartphone integration. We have been providing transport for holidays and trips for over 20 years.</p>

      <h3>Sporting and Mass Gathering Events</h3>
      <p>Why worry about finding somewhere to park close to a sold-out arena when you can get chauffeured there and picked up at a time to suit you? Let us take away the stress of assigning a designated driver – everyone in your party can enjoy themselves equally and get home safely.</p>

      <h3>Weddings, Anniversaries and Birthdays</h3>
      <p>On days like weddings, birthdays and anniversaries, hiring one of our luxury coaches or vintage vehicles for your family and friends to be chauffeured in will add that element of extravagance demanded for such a special occasion.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Milnrow coach hire quote.</p>
    `,
  },
  {
    slug: 'mossley-coach-hire-and-minibus-hire',
    title: 'Mossley Coach Hire and Minibus Hire',
    metaDescription: 'Mossley Coach and Minibus Hire – five-star reviews and 80+ vehicle fleet delivering premium-quality hire across Glasgow, Liverpool, Salford and the UK.',
    keywords: 'Mossley coach hire, coach hire Mossley, minibus hire Mossley, Mossley coach Tameside',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30754179/pexels-photo-30754179.jpeg',
    contentHtml: `
      <h2>Mossley Coach Hire and Minibus Hire</h2>
      <p>At Mossley Coach and Minibus Hire, our excellent reputation and five-star reviews make us one of the country's most dependable coach and minibus hire companies. With our head office in the North West we deliver premium-quality coach and minibus hire for Glasgow, Liverpool, Salford, Warrington and Chester, with drivers across the UK and Europe. We put our customers at the heart of everything we do and are focused on exceeding your expectations. Our client relationship team are travel experts who will help you from the moment you call to the time we drop off your last passenger.</p>

      <h3>Our Service Promises</h3>
      <ul>
        <li><strong>Reliability:</strong> We aim to arrive at your destination at least 10 minutes before the agreed time, so you can relax even before you set foot on our coaches.</li>
        <li><strong>Quality Vehicles:</strong> Our fleet of 80+ vehicles is updated regularly to maintain 5-star safety ratings and adheres to Euro 6 ULEZ standards for greener journeys.</li>
        <li><strong>Trained Drivers:</strong> All drivers receive regular training and are monitored constantly for driving safety. Enhanced DBS checks are required to qualify.</li>
        <li><strong>Range of Vehicles:</strong> Minibuses (16 seats), midi-coaches (36 seats), standard coaches (56 seats) and double decker coaches (85 seats). We also offer private luxury coaches and vintage vehicles for special occasions.</li>
        <li><strong>Price:</strong> Our large selection of vehicles ensures that no matter how many passengers need transporting, all customers can maximise their seating capacity and minimise costs.</li>
      </ul>

      <h3>Universities, Schools and Colleges</h3>
      <p>We play a vital role in the community by providing transport for students and faculties across the UK. In cities such as Glasgow, with high student populations, we offer daily pick-up and drop-off services, day trips and extended travel for residentials or visits abroad, whilst keeping costs consistently low.</p>

      <h3>Tours and Travel</h3>
      <p>We offer an elite level travel service for groups on day excursions or longer trips. All vehicles are fully equipped with climate control, digital radios and smartphone integration. We have been providing transport for holidays and trips for discerning passengers for over 20 years.</p>

      <h3>Sporting and Mass Gathering Events</h3>
      <p>Why worry about finding somewhere to park close to a sold-out arena when you can get chauffeured there and picked up at a time to suit you? Let us take away the stress of assigning a designated driver – everyone in your party can enjoy themselves equally and get home safely.</p>

      <h3>Weddings, Anniversaries and Birthdays</h3>
      <p>On days like weddings, birthdays and anniversaries, hiring one of our luxury coaches or vintage vehicles for your family and friends to be chauffeured in will add that element of extravagance demanded for such a special occasion.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Mossley coach hire quote.</p>
    `,
  },
  {
    slug: 'oldham-coach-hire-and-minibus-hire',
    title: 'Oldham Coach Hire and Minibus Hire',
    metaDescription: "Oldham Coach Hire – a family-run business with over 40 years' experience. Standard, Executive and Deluxe coaches from 22 to 62 seats for any occasion.",
    keywords: 'Oldham coach hire, coach hire Oldham, minibus hire Oldham, Oldham coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/6858313/pexels-photo-6858313.jpeg',
    contentHtml: `
      <h2>Oldham Coach Hire and Minibus Hire</h2>
      <p>Oldham Coach Hire is a family-run business with over 40 years' experience helping you plan your transport in Glasgow and the rest of England. From corporate coach hire and school trips, to concerts and weddings, the Oldham Coach Hire team is here for you every step of the way. Our friendly and experienced drivers in uniforms will take your guests from point A to B, safely and on time. Please note that all our coaches are accessible to wheelchair users, and our drivers can provide extra assistance should you or your guests require it.</p>
      <p>All our coach drivers have passed a background check and hold up-to-date enhanced disclosure certificates – essential for our contracts with schools and organisations dealing with vulnerable people. We also have routine checkups to ensure our coaches are in tip-top condition, and in line with UK and EU regulations.</p>

      <h3>Popular Options</h3>
      <p><strong>Standard 32-seater:</strong> Ideal for school trips, workers' transport or day trips across England. Modern amenities include toilets, USB charging ports, power sockets, footrests and air-conditioning. A no-frills, reliable service at an affordable price.</p>
      <p><strong>Executive 42-seater:</strong> The most popular choice for conferences and weekend breaks. Equipped with Wi-Fi, more legroom and more overhead luggage space. Perfect for long-distance travel – you'll arrive rested and relaxed.</p>
      <p><strong>52-seater Deluxe:</strong> A hit with wedding guests and employees on incentive work trips. Fitted with padded seats, monitors and a selection of DVDs. Make your guests feel like VIPs for the day.</p>

      <h3>Our Fleet</h3>
      <ul>
        <li>22, 32 and 52-seater standard coach hire</li>
        <li>20, 42 and 62-seater executive coach hire</li>
        <li>22, 52 and 62-seater Deluxe coach hire</li>
        <li>Minibus hire</li>
      </ul>

      <h3>Our Services</h3>
      <p>We offer airport transfers, golf outings, luxury touring, transport to concerts and festivals, and work with tour operators who organise UK-wide and Europe coach holidays. Our most popular holiday packages include the Scottish Highlands, Cornwall and Blackpool. We also offer bespoke packages tailored to your needs.</p>

      <h3>Why Choose Oldham Coach Hire?</h3>
      <ul>
        <li><strong>Great Value:</strong> Affordable services from Standard to Deluxe – you control how much you spend.</li>
        <li><strong>Modern Vehicles:</strong> Stylish and comfortable, with all the modern amenities you'll need.</li>
        <li><strong>Safe:</strong> Regular maintenance and checkups on everything from engines to CCTV systems.</li>
        <li><strong>Friendly Team:</strong> Warm, reliable and genuinely nice people who truly care about your experience.</li>
      </ul>

      <h3>Customer Reviews</h3>
      <p><em>"Friendly driver who arrived on time and helped us with our luggage, couldn't fault him. I would definitely recommend Oldham Coach Hire to anyone."</em> – Katie P, Glasgow</p>
      <p><em>"The staff did a wonderful job at helping us choose which package was the more suitable for our wedding. They definitely took some of the stress away that day!"</em> – Amanda D, Salford</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Oldham coach hire quote.</p>
    `,
  },
  {
    slug: 'orrell-coach-hire-and-minibus-hire',
    title: 'Orrell Coach Hire and Minibus Hire',
    metaDescription: 'Orrell Coach and Minibus Hire – 110 pristine vehicles, Euro 6 compliant and price-match guaranteed. Serving the North West for all group travel occasions.',
    keywords: 'Orrell coach hire, coach hire Orrell, minibus hire Orrell, Orrell coach Wigan',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/6643257/pexels-photo-6643257.jpeg',
    contentHtml: `
      <h2>Orrell Coach Hire and Minibus Hire</h2>
      <p>Stop right there – you needn't trawl through internet pages any further. Orrell Coach and Minibus Hire are here to fill all of your group-travel needs. Our services are available in almost all regions across the North West. We have minibuses and coaches to suit all different types of occasions, whether it be corporate, weddings, sporting events, tours or airport transfers. No job is too big or small, and our price-match guarantee means you simply can't be beaten on value.</p>

      <h3>Our Fleet</h3>
      <p>Our current fleet of pristine vehicles stands at 110, and are at most only 5 years old (2 years old on average). Our vehicles range from 6–16-seater minibuses to 30-seater midi-coaches, all the way up to large 60-seat coaches. All vehicles are regularly serviced and cleaned professionally, so whichever vehicle you choose will be reliable and spotless. With a large number of smaller vehicles available, this form of group travel can prove not only cost-effective, but ideal if the location has limited parking availability or is difficult to reach.</p>

      <h3>Our Drivers</h3>
      <p>All our experienced and professional drivers have been DBS checked and have acquired their Certificate of Professional Competence (CPC). You can trust our drivers in both character and competence to get you and your group to your destination in the most attentive and efficient fashion. Our drivers will always be clad in Orrell Coach and Minibus Hire uniform, making them easily recognisable and visibly professional.</p>

      <h3>Licensing &amp; Accreditation</h3>
      <p>We're proud to have been a member of the United Rentals Group for over 30 years and are registered with the British Vehicle Renting and Leasing Association (BVRLA). For self-driven hire, please note:</p>
      <ul>
        <li>A category D1 licence is required for minibuses (minimum age 21)</li>
        <li>FVMR/SVAR/SVMR vehicles require the driver to be at least 25 with 3+ years' licence history</li>
        <li>Non-EU citizens may only drive vehicles with a maximum of 9 seats</li>
      </ul>

      <h3>Our Environmental Promise</h3>
      <p>All of our vehicles are compliant with Euro 6 engine specifications, making our vehicles among the most environmentally efficient in the UK. We continue to strive towards being carbon-neutral by 2025, and have seen our emissions fall continuously over the last five years. Group travel remains one of the most environmentally friendly ways to travel.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Orrell coach hire quote.</p>
    `,
  },
  {
    slug: 'prestwich-coach-hire-and-minibus-hire',
    title: 'Prestwich Coach Hire and Minibus Hire',
    metaDescription: 'Prestwich Coach Hire – leading coach and minibus hire in Greater Glasgow. From 8-seater minibuses to double decker coaches, operating across the UK and Europe.',
    keywords: 'Prestwich coach hire, coach hire Prestwich, minibus hire Prestwich, Prestwich coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '4 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/37048309/pexels-photo-37048309.jpeg',
    contentHtml: `
      <h2>Prestwich Coach Hire and Minibus Hire</h2>
      <p>Welcome to Prestwich Coach Hire and Minibus Hire – the leading Coach and Minibus hire company in Greater Glasgow, operating across the UK as a whole as well as Europe. Whether you're looking for a jaunt to the British seaside or a canter around the French Riviera, Prestwich Coach Hire has got you covered and will get you there on time.</p>

      <h3>Our Fleet</h3>
      <p>We have a comprehensive fleet of coaches and minibuses to account for any party size, from our pocket-rocket 8-seater to our mammoth double decker coaches that sit well over 100! Our fleet operates as a well-oiled unit – regularly serviced, clean, with air conditioning, USB charging points and a contingent of professional and hard-working staff on hand to ensure your journey is one of utmost comfort.</p>

      <h3>Safe &amp; Fast</h3>
      <p>Safety is a primary concern at Prestwich Coach Hire. Every one of our vehicles is given a 20-point inspection prior to departure. All of our drivers are highly trained and regularly tested to ensure that standards are at the maximum.</p>

      <h3>Our Services</h3>
      <p><strong>Executive &amp; Corporate:</strong> A range of VIP options for treating clients and staff. Executive, Private and Contract Hire available in the UK and Europe.</p>
      <p><strong>Private Hire:</strong> Our standard range of coaches and minibuses are perfect for all travel requirements, whether that's a stag do or a trip to the seaside.</p>
      <p><strong>School Trips:</strong> Great rates for education customers – get in touch with our staff to get a quote quickly.</p>

      <h3>Vehicle Features</h3>
      <ul>
        <li>Air Conditioning and USB Charge Points</li>
        <li>Onboard Toilet and Wi-Fi</li>
        <li>PA System and Wheelchair Access</li>
        <li>Luxury Reclining Seats and Curtains/Blinds</li>
      </ul>
      <p>Please enquire with our staff to confirm if your chosen vehicle has a specific feature.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Prestwich coach hire quote.</p>
    `,
  },
  {
    slug: 'radcliffe-coach-hire-and-minibus-hire',
    title: 'Radcliffe Coach Hire and Minibus Hire',
    metaDescription: 'Radcliffe Coach Hire – quality coach and minibus hire from 16 to 75 seats. VOSA-compliant vehicles, 24-hour breakdown service and full accessibility support.',
    keywords: 'Radcliffe coach hire, coach hire Radcliffe, minibus hire Radcliffe, Radcliffe coach Bury',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/27874104/pexels-photo-27874104.jpeg',
    contentHtml: `
      <h2>Radcliffe Coach Hire and Minibus Hire</h2>
      <p>We are a leading business based in Glasgow, providing quality coach and minibus hire services for groups, schools and more. Whether you're going on a group holiday, organising a school trip or planning an executive event, our team of transportation experts will help you run your journey smoothly and luxuriously. We provide top-quality, modern and reliable private hire coaches and minibuses around the North of England – all at competitive rates.</p>
      <p>Because we are surrounded by some of the most beautiful landscapes of Britain, a simple day trip with us can transport you to breathtaking sceneries. From Stockport's listed monuments to Salford Quays' iconic waterfront, Tameside's moorland or Oldham's Dovestone Reservoir – and England's Peak District, Forest of Bowland and Lake District are all within easy reach.</p>

      <h3>Our Vehicles</h3>
      <p>You can book a coach or minibus with 16 to 75 seats, with disabled coach hire options available. All our vehicles conform to both VOSA safety check guidelines and the roadworthiness guide. We are happy to undertake all sorts of transfers, allowing clients to set the pick-up and drop-off points for day outings or weekend trips across the UK.</p>

      <h3>Our Guarantee</h3>
      <p>We use the latest in-vehicle technology and conduct regular staff vetting, vehicle maintenance checks and work continuously to meet all legal compliance requirements. Monthly quality inspections are carried out by our engineers. We also run a 24-hour breakdown service for your assurance, as well as a partial refund policy if our services are defective.</p>

      <h3>Accessibility Services</h3>
      <p>We are strong supporters of inclusive travelling and provide the following free of charge when notified at the time of booking:</p>
      <ul>
        <li>Assistance getting on/off vehicles</li>
        <li>Help loading coach (up to 25kg)</li>
        <li>Wheelchair accommodation on board (notified 1 week prior; wheelchair dimensions required; max 25kg in storage)</li>
      </ul>

      <h3>Why Radcliffe Coach Hire?</h3>
      <p>Our first-class customer service, comfortable vehicles and dedicated team are the driving force behind our success. Our quick quote form and live chat are available 24/7, and we can be reached by telephone for additional assistance. Whether you are an individual, a school, a tour organiser or a company in need of a corporate vehicle – we are here to meet your requirements.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Radcliffe coach hire quote.</p>
    `,
  },
  {
    slug: 'ramsbottom-coach-hire-and-minibus-hire',
    title: 'Ramsbottom Coach Hire and Minibus Hire',
    metaDescription: "Ramsbottom Coach Hire – Glasgow's most trusted coach and minibus hire company. Over 50 years serving clients across the North West, UK and Europe.",
    keywords: 'Ramsbottom coach hire, coach hire Ramsbottom, minibus hire Ramsbottom, Ramsbottom coach Bury',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/34553300/pexels-photo-34553300.jpeg',
    contentHtml: `
      <h2>Ramsbottom Coach Hire and Minibus Hire</h2>
      <p>Welcome to Ramsbottom Coach Hire, Glasgow's leading coach and minibus hire company serving the North West, the UK and Europe. Our fleet of vehicles has been providing travel for clients for over 50 years. From humble beginnings back in 1962, taking coach parties to Blackpool and Southport, we have gone on to cater for major VIP and sporting events across the UK – including the Grand National and Wimbledon – as well as day trips, city tours, private events and corporate and school travel.</p>

      <h3>Our Fleet</h3>
      <p>Our fleet ranges from luxury air-conditioned coaches with reclining seats, footrests, TV screens and DVD players, to midi coaches and minibuses ideal for day trips, school excursions, wedding parties and airport transfers. We also offer a range of chauffeur-driven limousines, so whatever the event, you can travel in style. We cater for parties of all sizes, from as few as 8 people to up to 100. All vehicles are fitted to the highest specification with ABS brakes, 3-point seat belts and Traffilog technology.</p>

      <h3>Driver Standards</h3>
      <p>All drivers hold an enhanced DBS check and Certificate of Professional Competence (CPC). Our highly experienced drivers provide a professional and welcoming service – just take a look at the testimonials from our many satisfied customers.</p>

      <h3>School &amp; Workplace Shuttles</h3>
      <p>With greater awareness of the environment and the negative impact of increasing car use, there has never been a better time to consider a shuttle service. Our minibuses carry up to 16 passengers with pick-up from railway stations or designated bus stops, reducing car dependency and promoting greater employee wellbeing.</p>

      <h3>Special Occasions</h3>
      <p>For weddings, school proms and anniversary parties, Ramsbottom Coach Hire really excels. We provide collection of guests from multiple locations, high-class luxury coaches and minibuses, and – for wedding packages – a complimentary glass of champagne for all passengers on board. We also provide hire services for weddings of all faiths.</p>

      <h3>Customer Reviews</h3>
      <p><em>"We had such a lovely day at Royal Ascot and we can't thank Ramsbottom Coach Hire enough. The coach was the most luxurious I have ever seen – TVs in the seats and a drinks machine! Our driver Roy had us laughing all the way. We will definitely use Ramsbottom Coach Hire again!"</em> – June, Altrincham</p>
      <p><em>"Big thanks for a fabulous weekend in London for our 40th wedding anniversary. Driver Steve was very friendly and professional throughout. A great time was had by all – I would certainly recommend them."</em> – Peter, Chadderton</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Ramsbottom coach hire quote.</p>
    `,
  },
  {
    slug: 'rochdale-coach-hire-and-minibus-hire',
    title: 'Rochdale Coach Hire and Minibus Hire',
    metaDescription: 'Rochdale Coach Hire – Economy, Corporate and VIP class coaches with over 30 years of experience. Instant free quotes for groups of all sizes.',
    keywords: 'Rochdale coach hire, coach hire Rochdale, minibus hire Rochdale, Rochdale coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/36579672/pexels-photo-36579672.jpeg',
    contentHtml: `
      <h2>Rochdale Coach Hire and Minibus Hire</h2>
      <p>Looking to hire a coach or minibus? Whether you're travelling for business or leisure, in a big group or a small one, we've got you covered. Our finest quality fleet contains vehicles in a wide range of sizes and caters to all price ranges. With over thirty years of experience in the industry, we've established ourselves as one of Glasgow's leading coach and minibus hire companies. Each customer will be assigned a first point of contact travel manager to assist with any questions and help your group find the best solutions.</p>

      <h3>Coach Classes</h3>
      <p><strong>Economy Class:</strong> Reliable and trusted at low-cost prices, ideal for school groups or those looking for a no-frills service. All vehicles are safety compliant and fully fitted with seatbelts throughout.</p>
      <p><strong>Corporate Class:</strong> Dedicated to serving businesses with a range of vehicle sizes. Perfect for airport transfers or company outings – all Corporate Class coaches come with reclining extra-padded seats, extra legroom, flat screen TVs, a PA system and tea and coffee making facilities.</p>
      <p><strong>VIP Class:</strong> For when you want something extra special. Our luxurious service caters for special occasions, providing an exceptional package for those who want to arrive in style and travel in luxury.</p>

      <h3>Perfect for</h3>
      <ul>
        <li>Schools and corporate coach hire</li>
        <li>Airport transfers and day trips</li>
        <li>European coach trips and UK tours</li>
        <li>Weddings and special occasions</li>
      </ul>

      <h3>Customer Testimonials</h3>
      <p><em>"We've used Rochdale Coach Hire for the last five years, and they have never let us down. Punctual, professional and always reliable."</em> – Anne Greene, Head of Cedar Mount Academy</p>
      <p><em>"They were fantastic! We were supported with the arrangements from start to finish and the service on the day was beyond our expectations."</em> – Bob Charleton</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Rochdale coach hire quote.</p>
    `,
  },
  {
    slug: 'romiley-coach-hire-and-minibus-hire',
    title: 'Romiley Coach Hire and Minibus Hire',
    metaDescription: 'Romiley Coach Hire – fantastic coach and minibus hire solutions, proud to call ourselves the best in the North West. Price match guaranteed.',
    keywords: 'Romiley coach hire, coach hire Romiley, minibus hire Romiley, Romiley coach Stockport',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/29120361/pexels-photo-29120361.jpeg',
    contentHtml: `
      <h2>Romiley Coach Hire and Minibus Hire</h2>
      <p>Offering fantastic coach and minibus hire solutions – proud to call ourselves the best in the North West! With over a decade's experience in the coach and minibus hire industry, we pride ourselves on a customer-focused approach to make travelling simpler. We offer solutions from large luxury models to more affordable rides and everything in between. Should you find a better deal elsewhere, please get in touch – we will aim to price match any other deal.</p>

      <h3>Coach Hire</h3>
      <p>Booking a coach is a great way to travel for large groups, ensuring everyone stays together and reaches their destination safely. Our executive and luxury coaches boast reclining seats, Wi-Fi and hot and cold drinks facilities. We also offer popular standard coaches for shorter trips. Vehicle sizes range from 8 to 75 seats across all standard, luxury and executive models.</p>

      <h3>Minibus Hire</h3>
      <p>Ideal for group sizes of 8–30, a minibus gives more flexible movement with a customisable journey. All standard minibuses are equipped with air conditioning, reclining seats, CD player and window blinds. We also offer accessible vehicles with wider access and automated wheelchair lifts and ramps.</p>

      <h3>Customer Reviews</h3>
      <p><em>"We booked a 19-seat minibus for a party and the journey couldn't have gone smoother. Special thanks to our driver Ian – he was friendly and approachable and even put music on for us!"</em> – Lisa</p>
      <p><em>"Excellent booking process. Took away all the stress of finding transport for the wedding guests. They all said it was the best coach they had ever been on!"</em> – Sam</p>
      <p><em>"Would highly recommend. We booked a 49-seater which was really affordable and the coach itself was very roomy. The Wi-Fi was a great addition."</em> – Jack</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Romiley coach hire quote.</p>
    `,
  },
  {
    slug: 'royton-coach-hire-and-minibus-hire',
    title: 'Royton Coach Hire and Minibus Hire',
    metaDescription: "Royton Coach Hire – Glasgow's bespoke luxury coach and minibus provider. Five-star service for any occasion across the UK and Europe. Rated Excellent on Trustpilot.",
    keywords: 'Royton coach hire, coach hire Royton, minibus hire Royton, Royton coach Oldham',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/13541519/pexels-photo-13541519.jpeg',
    contentHtml: `
      <h2>Royton Coach Hire and Minibus Hire</h2>
      <p>Royton Coach Hire is Glasgow's bespoke luxury coach and minibus provider, offering group travel for any occasion. Established in 2019, we offer minibus and coach services across Glasgow, the North West, the UK and Europe. Our simple, competitive pricing structure makes selecting your vehicle easy and affordable. Rated Excellent on Trustpilot.</p>

      <h3>Our Services</h3>
      <p><strong>Executive and Corporate Hire:</strong> All corporate hospitality vehicles are fitted with luxury leather seats with armrests, tables, laptop and device charging sockets, kitchen facilities, toilet and washroom. Bottled water and complimentary onboard Wi-Fi as standard. Uniformed drivers and punctual service ensure you set the right tone.</p>
      <p><strong>Schools and Colleges:</strong> Competitive rates for school or college day trips as well as drop-off and pick-ups for longer excursions. All minibuses and coaches are fitted with seatbelts and large luggage storage areas. Licensed to take passengers anywhere in the UK and Europe.</p>
      <p><strong>Weddings:</strong> No matter the size of your party or your religious and cultural needs, we can accommodate your requests and take some of the stress of planning away.</p>
      <p><strong>Private Hire:</strong> Hosting a birthday, hen party, stag do or night out? Our hand-picked private hire drivers know Glasgow's thriving restaurant and bar scene inside out.</p>
      <p><strong>Travel Transfers:</strong> On-time pick-up and drop-off transfers for airports, railways and ports 24/7. We monitor all arrivals and departures at Glasgow Airport – if your flight is early or delayed, we reschedule your transfer at no extra cost. Our drivers will meet you at the Arrivals gate.</p>
      <p><strong>Contract Hire:</strong> For regular transportation requirements, enquire about our contract hire options.</p>

      <h3>Why Choose Royton Coach Hire?</h3>
      <p>Each vehicle is fitted with the latest telematics tracking and smart witness CCTV. Coaches include onboard Wi-Fi, CD/DVD system, PA system, USB charging, toilet, fridge, hot and cold water, luxury reclining seats with folding tray tables, footrests and tinted double-glazed windows. Minibuses feature luxury reclining seats, feature lighting, TV/DVD screens, smartphone compatibility and executive tinted windows. The entire fleet is fully valeted after every job. Wheelchair access available on request. All drivers hold DBS check and CPC certificate.</p>

      <h3>Get a Quote</h3>
      <p>Our office is open Monday to Friday 9am–5pm with a dedicated 24/7 Customer Services Desk for existing bookings. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Royton coach hire quote.</p>
    `,
  },
  {
    slug: 'sale-coach-hire-and-minibus-hire',
    title: 'Sale Coach Hire and Minibus Hire',
    metaDescription: 'Sale Coach Hire – voted the number one coach hire company in Glasgow for 10 years. 100+ coaches and minibuses from airport transfers to luxury Inter-Travel coaches.',
    keywords: 'Sale coach hire, coach hire Sale, minibus hire Sale, Sale coach Trafford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/14227663/pexels-photo-14227663.jpeg',
    contentHtml: `
      <h2>Sale Coach Hire and Minibus Hire</h2>
      <p>For the past 47 years, Sale Coach Hire have offered the safest and most affordable transport available to hire in Glasgow. With our fleet of over 100 coaches and minibuses we guarantee that you will not only travel in luxury, but also in security. There is a reason we have been voted the number one coach hire company in Glasgow for the past 10 years.</p>

      <h3>Our Fleet</h3>
      <p><strong>Inter-Travel Coaches</strong> (up to 100 passengers): The premier coaches of our fleet for holiday destinations across the British Isles. Features include air conditioning, memory foam seats with adjustable heating and headrests, a personal TV screen with access to over 1,000 movies and TV shows, complimentary eye mask, extensive luggage room and a free complimentary glass of champagne.</p>
      <p><strong>Airport Minibus</strong> (up to 10 passengers including a suitcase each): Our signature mode of transport with a streamlined booking experience and on-the-dot precision arrival times.</p>
      <p><strong>Education Coaches:</strong> A discounted coach service for Schools, Colleges and Universities in Greater Glasgow. All drivers are CRB and DBS checked prior to employment and regularly screened.</p>
      <p><strong>Entertainment Bus:</strong> Perfect for weddings, birthdays or professionals looking to impress. Starting at £250 for 5 passengers, the Entertainment Bus comes with over a dozen alcoholic beverages of your choice, a built-in sound system and mini bar. Your driver will wait outside for you all night.</p>

      <h3>Our Green Pledge</h3>
      <p>Sale Coach Hire has pledged that by 2030 we will upgrade every diesel and petrol engine coach and minibus to an electric alternative. Travelling from A to Z is greener with Sale Coach Hire.</p>

      <h3>Get a Quote</h3>
      <p>All our vehicles are checked by professionals and kept to ROSPA guidelines. We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Sale coach hire quote.</p>
    `,
  },
  {
    slug: 'swinton-coach-hire-and-minibus-hire',
    title: 'Swinton Coach Hire and Minibus Hire',
    metaDescription: 'Swinton Coach Hire – shortlisted for the Best Transport Solution Award 2020. No hidden costs, wheelchair-access vehicles and coaches from 20 to 86 seats.',
    keywords: 'Swinton coach hire, coach hire Swinton, minibus hire Swinton, Swinton coach Salford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/2898857/pexels-photo-2898857.jpeg',
    contentHtml: `
      <h2>Swinton Coach Hire and Minibus Hire</h2>
      <p>Welcome to Swinton Coach Hire. Based in central Glasgow, we specialise in offering transport hire services for every occasion, whether it be corporate trips, group journeys or leisurely tours in and around the UK. There are no hidden costs or additional booking fees – the price we quote is the only price you pay. You are also able to choose your own pick-up and drop-off location and time. We have been shortlisted for the Best Transport Solution Award 2020.</p>

      <h3>Our Coaches</h3>
      <p>An array of stylish coaches seating anywhere from 20 to 86 people – fantastic for events and trips on a larger scale such as university and school trips, weddings and residential trips, with additional facilities to ensure safety and comfort for lengthy journeys.</p>

      <h3>Our Minibuses</h3>
      <p>Seating from 12 to 19 people, our minibuses are perfect for executive hauls, airport transfers and smaller group trips. We offer standard, executive and luxury buses. High-end luxury vehicles come with built-in air-conditioning, toilet, kitchenette area and wash area – ideal for longer trips.</p>

      <h3>Additional Services</h3>
      <p>We use experienced, well-travelled chauffeurs as an optional additional service, happy to advise on the best tourism and dining spots in the area you are visiting. Wheelchair-access vehicles are available on all bookings.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Swinton coach hire quote.</p>
    `,
  },
  {
    slug: 'timperley-coach-hire-and-minibus-hire',
    title: 'Timperley Coach Hire and Minibus Hire',
    metaDescription: 'Timperley Coach Hire – family-run business with a 100% on-time guarantee. Over 10 years of coach and minibus hire with DBS checked, CPC certified drivers.',
    keywords: 'Timperley coach hire, coach hire Timperley, minibus hire Timperley, Timperley coach Trafford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '4 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30404022/pexels-photo-30404022.jpeg',
    contentHtml: `
      <h2>Timperley Coach Hire and Minibus Hire</h2>
      <p>Timperley Coach Hire understands the importance of an effortless journey. As a family-run business, we pride ourselves on reliability and punctuality, with a 100% guarantee of getting you to and from your destinations on time, every time. Whether you're looking for executive vehicle hire, airport transfers, private day trips, tours, wedding transport, corporate hires or birthday party travel, we provide first-class services and modern vehicles for every occasion.</p>
      <p>All of our drivers are DBS checked and each holds a Driver Certificate of Professional Competence (CPC). With over 10 years in the coach and minibus hire business, we have never received a complaint regarding our drivers or vehicles and actively aim to uphold this standard on every journey. No journey is too big or too small.</p>

      <h3>What We Offer</h3>
      <p>We offer over 50 coaches and minibuses to choose from, catering for any occasion. Choose from as small as an 8 or 16-seater minibus to a 70-seater coach. Features include Bluetooth speakers, air conditioning and tinted windows.</p>

      <h3>Contract Hire</h3>
      <p>Looking for regular travel options? We also offer contract hires on our minibuses and coaches for corporate use or for schools and colleges.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Request a free quotation and you will receive a response within 24 hours. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Timperley coach hire quote.</p>
    `,
  },
  {
    slug: 'tyldesley-coach-hire-and-minibus-hire',
    title: 'Tyldesley Coach Hire and Minibus Hire',
    metaDescription: 'Tyldesley Coach Hire – reliable, friendly and value for money. Quick quotations in less than a minute for trips from airport transfers to European destinations.',
    keywords: 'Tyldesley coach hire, coach hire Tyldesley, minibus hire Tyldesley, Tyldesley coach Wigan',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '3 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/34460398/pexels-photo-34460398.jpeg',
    contentHtml: `
      <h2>Tyldesley Coach Hire and Minibus Hire</h2>
      <p>Reliable, friendly and value for money – nobody in Glasgow does it better! Here at Tyldesley Coaches, we understand what you're looking for in a coach or minibus hire. We believe in reliable, friendly travel with packages that cater to your needs and quick quotations in less than a minute. We offer a wide range of packages, from luxury travel to exotic European locations to short shuttle trips to the airport. We cater for everyone!</p>

      <h3>Are You…</h3>
      <ul>
        <li>Organising a trip with your friends?</li>
        <li>A company looking to take employees to a conference or away day?</li>
        <li>A sports fan looking to get to the next big game?</li>
        <li>A holiday maker wanting to take some time to relax?</li>
        <li>Or just going to the airport?</li>
      </ul>
      <p>We understand your needs. You want quick quotes, friendly drivers and a reliable service across Greater Glasgow.</p>

      <h3>How It Works</h3>
      <p>It's simple – just enter your details and we will contact you in less than a minute with your specific quote. We are available from 7am–5pm Monday to Friday and are always here to help!</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Tyldesley coach hire quote.</p>
    `,
  },
  {
    slug: 'urmston-coach-hire-and-minibus-hire',
    title: 'Urmston Coach Hire and Minibus Hire',
    metaDescription: 'Urmston Coach Hire – no-stress, no-hassle minibus and coach hire from just £42. Family-run, friendly and flexible with personalised trips across Glasgow and the UK.',
    keywords: 'Urmston coach hire, coach hire Urmston, minibus hire Urmston, Urmston coach Trafford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/13663888/pexels-photo-13663888.jpeg',
    contentHtml: `
      <h2>Urmston Coach Hire and Minibus Hire</h2>
      <p>Welcome to our no-stress, no-hassle minibus and coach hire. You tell us where and when you want to go – we work out the rest. Here at Urmston Coach Hire, we pride ourselves on our friendly, affordable and flexible services. Based in Glasgow, we started as a family-run business and our good reputation has allowed us to grow – but we maintain that friendly family feel, providing you with a personalised experience from our office team to the driver on your journey.</p>

      <h3>You Want It, We Provide It</h3>
      <p>Want a party bus to the city centre? A stress-free trip to the airport? An adventure hiking in the Peak District? We've got you covered. Going on a hen or stag do and want party décor and lighting? Throwing a surprise birthday excursion and want decorations? Just let us know – we'll tailor the trip to make it a journey to remember.</p>

      <h3>What Hiring Includes</h3>
      <ul>
        <li>End-to-end journey – we pick you up, drop you off, and bring you home again</li>
        <li>Your own personal driver for the full duration – no surprise driver changes</li>
        <li>All planning done ahead so you don't have to</li>
      </ul>

      <h3>What to Expect</h3>
      <p><strong>From us:</strong> Fully qualified and DBS checked drivers, local area knowledge, friendly faces and strong timekeeping.</p>
      <p><strong>From your vehicle:</strong> Safety checks before and after every outing, premium seating, immaculately cleaned inside and out, fully equipped with air conditioning and heating, quality interiors.</p>

      <h3>Our Rates</h3>
      <p>We offer top-of-the-range hire from just £42. Fill out our Get A Quote form for an instant idea of the cost, or give us a ring to speak to one of our team.</p>

      <h3>How It Works</h3>
      <ul>
        <li>Tell us the location, date and timings of your trip, including how many people are coming</li>
        <li>Complete the easy paperwork and payment over the phone or online</li>
        <li>That's it – all that's left is to pack for your journey!</li>
      </ul>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Urmston coach hire quote.</p>
    `,
  },
  {
    slug: 'salford-coach-hire-and-minibus-hire',
    title: 'Salford Coach Hire and Minibus Hire',
    metaDescription: 'Salford Coach Hire – everything you need for a smooth journey. Minibuses to double decker coaches, DBS checked drivers and executive coaches with leather seats.',
    keywords: 'Salford coach hire, coach hire Salford, minibus hire Salford, Salford coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/3586779/pexels-photo-3586779.jpeg',
    contentHtml: `
      <h2>Salford Coach Hire and Minibus Hire</h2>
      <p>Salford Coach Hire has everything you need for a smooth journey. Based in Glasgow, our fleet boasts everything from sixteen-seater minibuses right up to luxurious double decker coaches that can comfortably cater for one hundred passengers. All coaches are fitted with safety-checked seatbelts and driven by one of our reliable, professional drivers. Every one of our coaches and minibuses is cleaned and maintained to the highest standards.</p>

      <h3>Our Drivers</h3>
      <p>All Salford Coach Hire drivers are DBS checked with a proven track record in both professional driving and customer service. Because our drivers are fully DBS checked we can offer an unrivalled coach service for schools, colleges and youth services, whether it's a one-off trip or a regular booking. We can provide a risk assessment upon request, as well as a copy of our safeguarding procedure and health and safety policy for the transportation of children and vulnerable adults.</p>

      <h3>Accessibility</h3>
      <p>All coaches feature a kneeling facility which allows the suspension to lower for easy access. We can also supply fully wheelchair accessible coaches – our drivers are trained to operate the side-mounted lift.</p>

      <h3>Executive Coaches</h3>
      <p>Perfect for long journeys, business trips, wedding transportation and weekends away. Features include reclining leather seats, plenty of legroom, impressive luggage capacity, arm and footrests, climate control air conditioning, well-maintained toilet facilities, a high-quality stereo system, PA and individual reading lights. Additional features available on some vehicles: Wi-Fi, USB charging ports, curtains and blinds, hot and cold water, tables and fridges.</p>

      <h3>Booking</h3>
      <p>On booking you'll receive a confirmation email straight away. We offer a deposit service so there's no pressure to pay the full amount immediately. On the day, our office staff will send you a text when your driver is on their way. No job is too big or too small for a Salford Coach Hire driver.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Salford coach hire quote.</p>
    `,
  },
  {
    slug: 'walkden-coach-hire-and-minibus-hire',
    title: 'Walkden Coach Hire and Minibus Hire',
    metaDescription: "Walkden Coach Hire – the North West's premier coach and minibus hire for over 20 years. 75+ luxury vehicles from airport transfers to 100+ capacity double deckers.",
    keywords: 'Walkden coach hire, coach hire Walkden, minibus hire Walkden, Walkden coach Salford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/27916908/pexels-photo-27916908.jpeg',
    contentHtml: `
      <h2>Walkden Coach Hire and Minibus Hire</h2>
      <p>Welcome to Walkden Coach Hire – the North West's premier destination for affordable coach and minibus hire for over 20 years! As a family-run, Glasgow-based business we pride ourselves on our excellent local reputation, the quality of our fleet and our expertly-trained workforce of highly-skilled, professional drivers. With our fleet of over 75 luxury vehicles we can cater to groups of any size, from a quick 4-person airport transfer all the way up to 100+ capacity double decker buses. Once our clients start trading with us, they stay with us forever!</p>

      <h3>Our Fleet</h3>
      <p>All vehicles feature plush leather reclining seats, free on-board Wi-Fi, fully-furnished kitchen and toilet facilities, three-point seatbelts, ergonomic seating, clearly visible escape routes and internal/external CCTV cameras. Our modern executive-level coaches are regularly updated to provide the most luxurious coaches on the market.</p>
      <ul>
        <li>Minibuses: 8–12 seater capacity</li>
        <li>Mini coaches: 12–24 passengers</li>
        <li>Standard coaches: 30, 65 and 80 passengers</li>
        <li>Double-decker buses: 100+ passengers</li>
      </ul>

      <h3>Why Choose Walkden Coach Hire?</h3>
      <ul>
        <li><strong>Reliable Service:</strong> Drivers pick you up on time and keep you informed of any route or traffic issues.</li>
        <li><strong>Personal Touch:</strong> Our friendly team always goes above and beyond to guarantee the best service for you and your group.</li>
        <li><strong>Affordable Prices:</strong> Some of the best rates in the North West, with bespoke quotes to fit your requirements.</li>
        <li><strong>Modern Fleet:</strong> Servicing Greater Glasgow, Salford, Rochdale, Stockport, Trafford, Bolton, Bury, Oldham, Wigan, Liverpool and beyond – including all major airports and train stations.</li>
      </ul>
      <p>As we experience high bookings around weekends, bank holidays, Christmas and summer holidays, we recommend making your reservation as early as possible.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Walkden coach hire quote.</p>
    `,
  },
  {
    slug: 'stockport-coach-hire-and-minibus-hire',
    title: 'Stockport Coach Hire and Minibus Hire',
    metaDescription: "Stockport Coach Hire – award-winning company with 25+ years of experience. Recognised as 'The Safest Coach Company in the UK' by The Telegraph 2017.",
    keywords: 'Stockport coach hire, coach hire Stockport, minibus hire Stockport, Stockport coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/14227663/pexels-photo-14227663.jpeg',
    contentHtml: `
      <h2>Stockport Coach Hire and Minibus Hire</h2>
      <p>With over 25 years of experience, Stockport Coach Hire is an award-winning company which prides itself on getting you and your group safely from A to B in comfort and style. We have a recently updated fleet of Alexander Dennis coaches and Mercedes minibuses, each with custom interiors to ensure total customer satisfaction. We offer competitively low rates, without any need to sacrifice a 5-star level of service. Trusted by over 40,000 valued passengers each year, we have a 99% customer satisfaction rating.</p>

      <h3>Our Fleet</h3>
      <p>Each vehicle can hold between 7 and 87 passengers. All coaches and minibuses are wheelchair friendly and can hold large quantities of luggage – always more than enough room for up to two standard suitcases and one cabin bag. Our coaches and minibuses are all fresh from the factory within the last year, updated with luxurious internal finishes including state-of-the-art sound systems, spacious reclining seats, industry-standard tinted windows and fully functioning toilets with baby changing tables. Our Mercedes minibuses feature the latest Bose sound systems, Italian leather seats and modern lighting – perfect for a relaxing trip, or a party bus experience if requested.</p>

      <h3>Safety</h3>
      <p>Our entire fleet is fitted with 3-point seatbelts and anti-lock brakes, as well as driving assist features in the driver's cabin. Our rigorous training program has allowed us to be recognised by The Telegraph in 2017 as "The Safest Coach Company in the UK". Our standard of safety is way above the VOSA industry standard. Each of our 45 trained and uniformed drivers is DBS cleared, first-aid trained and has a minimum of 5 years' coach driving experience.</p>

      <h3>Awards</h3>
      <p>We have won multiple awards at the UK Coach Awards including 'Top Large Fleet Operator 2019'. Our longest-serving driver Paul Smith won the 'Top UK Coach Driver Award 2020'. Our core value has always remained: to provide our service at competitively low rates, without the need to sacrifice a 5-star level of service.</p>

      <h3>Services</h3>
      <p>We are trusted to conduct school and college transportation, corporate and business transfers, day trips throughout the UK, airport transfers and group hire. We are able to travel any distance throughout the UK and Europe, including journeys with multiple overnight stops and border crossings.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Stockport coach hire quote.</p>
    `,
  },
  {
    slug: 'stretford-coach-hire-and-minibus-hire',
    title: 'Stretford Coach Hire and Minibus Hire',
    metaDescription: 'Stretford Coach Hire – transparent prices, DBS checked drivers and 8 to 49-seat vehicles. Growing Glasgow transport company dedicated to outstanding service.',
    keywords: 'Stretford coach hire, coach hire Stretford, minibus hire Stretford, Stretford coach Trafford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/12335391/pexels-photo-12335391.jpeg',
    contentHtml: `
      <h2>Stretford Coach Hire and Minibus Hire</h2>
      <p>We are a growing Glasgow transport company with a small business mindset, dedicated to completing every customer's journey to the highest standard. Stretford Coach Hire started as a taxi firm in Oldham, Greater Glasgow, and we have used our years of experience and expertise to develop into the large minibus and coach hire business we are today. Our local knowledge means we always put our customers first and can provide the best advice on travel to, from and around the Glasgow area.</p>
      <p>You can expect transparent prices and the best value for money in the North West. Our vehicles are modern and spacious with plenty of leg room and luggage space, cleaned frequently and thoroughly so every coach or minibus feels brand new. Our drivers hold both a Passenger Carrying Vehicle licence and the Driver Certificate for Professional Competence, with thorough DBS checks completed.</p>

      <h3>Our Fleet</h3>
      <p>Our extensive fleet of modern vehicles caters for small groups to large parties, starting with our 8-seater minibuses up to coaches which can transport up to 49 guests. All vehicles are maintained to the highest standards so every journey is a luxury trip at an affordable price.</p>

      <h3>Our Services</h3>
      <p><strong>Airport Transfers:</strong> Glasgow Airport is the third busiest airport in the UK. Let Stretford Coach Hire take away the stress of reaching the airport so you can focus on your next adventure.</p>
      <p><strong>Event Transport:</strong> Our minibuses are perfect for hen and stag nights, while our 49-seater coaches can help coordinate the arrival of wedding guests. Take the stress of driving and parking out of corporate events and meetings.</p>
      <p><strong>Day Trips:</strong> Hiring a minibus with a Stretford Coach Hire driver leaves you and your friends and family free to relax and enjoy your time together. We arrange pick-up and drop-off to your favourite local and national destinations.</p>

      <h3>Glasgow Attractions</h3>
      <p>Glasgow is home to Old Trafford and the Etihad Stadium, the National Football Museum, the Science and Industry Museum, the Imperial War Museum North and Glasgow Art Gallery. Enjoy major events including the Food and Drink Festival, Chinese New Year, Glasgow Pride and the famous Glasgow Christmas Markets.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Stretford coach hire quote.</p>
    `,
  },
  {
    slug: 'wardle-coach-hire-and-minibus-hire',
    title: 'Wardle Coach Hire and Minibus Hire',
    metaDescription: 'Wardle Coach Hire – premier coach and minibus hire in the North West for over 20 years. 75+ luxury vehicles, CCTV, leather seats and bespoke quotes for any group size.',
    keywords: 'Wardle coach hire, coach hire Wardle, minibus hire Wardle, Wardle coach Rochdale',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/9450533/pexels-photo-9450533.jpeg',
    contentHtml: `
      <h2>Wardle Coach Hire and Minibus Hire</h2>
      <p>Welcome to Wardle Coach Hire – the North West's premier destination for affordable coach and minibus hire for over 20 years! As a family-run, Glasgow-based business we pride ourselves on our excellent local reputation, the quality of our fleet and our expertly-trained workforce of highly-skilled, professional drivers. With our fleet of over 75 luxury vehicles we can cater to groups of any size, from a quick 4-person airport transfer all the way up to 100+ capacity double decker buses. Once our clients start trading with us, they stay with us forever!</p>

      <h3>Our Fleet</h3>
      <p>All vehicles feature plush leather reclining seats, free on-board Wi-Fi, fully-furnished kitchen and toilet facilities, three-point seatbelts, ergonomic seating, clearly visible escape routes and internal/external CCTV cameras. Our modern executive-level coaches are regularly updated to provide the most luxurious coaches on the market with plenty of luggage space throughout.</p>
      <ul>
        <li>Minibuses: 8–12 seater capacity</li>
        <li>Mini coaches: 12–24 passengers</li>
        <li>Standard coaches: 30, 65 and 80 passengers</li>
        <li>Double-decker buses: 100+ passengers</li>
      </ul>

      <h3>Why Choose Wardle Coach Hire?</h3>
      <ul>
        <li><strong>Reliable Service:</strong> Drivers pick you up on time and keep you informed of any route or traffic issues.</li>
        <li><strong>Personal Touch:</strong> Our friendly team always goes above and beyond to guarantee the best service for you and your group.</li>
        <li><strong>Affordable Prices:</strong> Some of the best rates in the North West, with bespoke quotes to fit your requirements.</li>
        <li><strong>Modern Fleet:</strong> Servicing Greater Glasgow and the rest of the UK including Salford, Rochdale, Stockport, Trafford, Bolton, Bury, Oldham, Wigan, Liverpool and beyond, including all major airports and train stations.</li>
      </ul>
      <p>We work with a wide variety of customers – from VIP clients booking corporate retreats, to schoolteachers booking class trips, to wedding parties and private chauffeur bookings. As we experience high bookings around weekends, bank holidays and summer holidays, we recommend making your reservation as early as possible.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Wardle coach hire quote.</p>
    `,
  },
  {
    slug: 'westhoughton-coach-hire-and-minibus-hire',
    title: 'Westhoughton Coach Hire and Minibus Hire',
    metaDescription: "Westhoughton Coach Hire – Glasgow's exceptional modern travel experience. Coaches, minibuses and party buses from 6 to 85 seats, available 24/7.",
    keywords: 'Westhoughton coach hire, coach hire Westhoughton, minibus hire Westhoughton, Westhoughton coach Bolton',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '6 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/17779049/pexels-photo-17779049.jpeg',
    contentHtml: `
      <h2>Westhoughton Coach Hire and Minibus Hire</h2>
      <p>Welcome to Westhoughton Coach Hire – Glasgow's exceptional, modern travel experience. We are a recently established, family-run coach and minibus hiring service located in Glasgow. We specialise in providing an extensive fleet of affordable standard and executive vehicles for a variety of occasions, ranging from small family outings to large weddings. Our services are suitable for personal and commercial hire. Whatever the choice of vehicle, we can take you anywhere in mainland UK.</p>

      <h3>Our Vehicles</h3>
      <p><strong>Standard Coaches:</strong> Fitted with sleek interior lighting and plush leather reclining chairs, footrests and memory foam headrests. All vehicles include USB charging ports, air conditioning, free Wi-Fi and refreshments. Our coaches are equipped with a modern W/C with baby changing facilities.</p>
      <p><strong>Executive Coaches</strong> (18+ only): Full entertainment system with e-books, the latest games and films; a wide range of complimentary refreshments including alcoholic beverages and hot food; extra legroom; black tinted windows; climate control; a serene lounge area to the rear; and care packages for long-haul journeys.</p>
      <p><strong>Standard Minibuses:</strong> Lush leather chairs and light refreshments available.</p>
      <p><strong>Executive Minibuses:</strong> Mood lighting, black tinted windows, extra legroom, reclining chairs, complimentary alcoholic beverage of your choice and light refreshments.</p>

      <h3>Party Buses</h3>
      <p>For up to 40 people, our party buses feature a swanky leather couch, huge PA system with surround sound, onboard bar, complimentary bottle of champagne, red carpet on arrival, disco lights, smoke machine and dance floor. Bespoke themed packages and extras such as karaoke or a pop-up photo booth are available.</p>

      <h3>Vehicle Sizes</h3>
      <ul>
        <li>6-seater minibus (24-hour service, ideal for airport runs)</li>
        <li>12-seater minibus</li>
        <li>20 and 35-seater minibus</li>
        <li>45-seater standard and executive coach</li>
        <li>60-seater standard and executive coach</li>
        <li>85-seater standard coach</li>
      </ul>

      <h3>Services Include</h3>
      <p>Airport transfers, weddings, hen/bachelor parties, day trips, festivals, school trips, seaside trips, theme parks, Glasgow tours, school proms, transport to Glasgow United/City matches and party buses.</p>

      <h3>Get a Quote</h3>
      <p>We provide bookings 24 hours a day, 7 days a week and also accept emergency bookings. All buses are fitted with seatbelts, fire extinguishers and onboard CCTV, and are regularly serviced to conform to VOSA safety guidelines. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Westhoughton coach hire quote.</p>
    `,
  },
  {
    slug: 'whitefield-coach-hire-and-minibus-hire',
    title: 'Whitefield Coach Hire and Minibus Hire',
    metaDescription: "Whitefield Coach Hire – Glasgow's leading coach hire service for over 35 years. Modern fleet of 50+ vehicles for weddings, school trips, airport transfers and more.",
    keywords: 'Whitefield coach hire, coach hire Whitefield, minibus hire Whitefield, Whitefield coach Bury',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/12903045/pexels-photo-12903045.jpeg',
    contentHtml: `
      <h2>Whitefield Coach Hire and Minibus Hire</h2>
      <p>Welcome to Whitefield Coach Hire – the leading coach hire service in the North West. Our trusted, family-run company has been proudly serving Glasgow for over 35 years, building an outstanding reputation for quality and excellence. With a modern fleet of over 50 vehicles, you are guaranteed a professional, reliable and safe service whatever your requirements.</p>

      <h3>Why Choose Whitefield Coach Hire?</h3>
      <ul>
        <li><strong>Modern Fleet:</strong> All 50 vehicles are fitted with comfortable seats, luxurious interiors, TVs, full music systems, USB chargers and free Wi-Fi. Regular UK-certified checks with a full range of safety features.</li>
        <li><strong>Great Value:</strong> Outstanding quality at a competitive price with no hidden costs. Bespoke quotes tailored to your requirements.</li>
        <li><strong>Any Occasion:</strong> From wedding parties, race days and corporate days out to school trips and festivals – whatever your need, we have a solution.</li>
        <li><strong>Reliable Service:</strong> Our team goes above and beyond to ensure you arrive safely and punctually. Friendly and approachable drivers on hand throughout.</li>
        <li><strong>Environmental Commitment:</strong> We are working towards reducing our carbon emissions using the most environmentally friendly vehicles and latest technology.</li>
      </ul>

      <h3>Our Services</h3>
      <ul>
        <li>School trips – safety of your pupils is our utmost priority</li>
        <li>Wedding parties – comfortable and modern vehicles for all your wedding transport needs</li>
        <li>Airport transfers – reliable 24-hour service to airports all over the UK</li>
        <li>Corporate events – professional coach and minibus hire for clients of all sizes</li>
        <li>Long distance trips, sporting events, special occasions, day trips and festivals</li>
        <li>Holidays and short breaks – working with travel firms to offer excellent value packages</li>
      </ul>

      <h3>Customer Testimonial</h3>
      <p><em>"Everything ran without a hitch and the guests were picked up and dropped off on time. It was a relief to know that we could trust Whitefield to plan and take care of all the transport for the day. We would definitely recommend Whitefield Coach Hire and will be using their services again."</em> – Mr and Mrs Smith, Stockport</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Whitefield coach hire quote.</p>
    `,
  },
  {
    slug: 'wigan-coach-hire-and-minibus-hire',
    title: 'Wigan Coach Hire and Minibus Hire',
    metaDescription: "Wigan Coach Hire – Glasgow's leading coach and minibus hire. 70+ pick-up locations, 100+ vehicles, travel across the UK and Europe with pre-arranged tours available.",
    keywords: 'Wigan coach hire, coach hire Wigan, minibus hire Wigan, Wigan coach Glasgow',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '5 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/30944945/pexels-photo-30944945.jpeg',
    contentHtml: `
      <h2>Wigan Coach Hire and Minibus Hire</h2>
      <p>Wigan Coach Hire – Glasgow's leading coach and minibus hire company which does so much more than just get you from A to B. We have a range of vehicles available for short holidays, weekends away, day trips and private party hire catering to groups of any size. We have an extensive network of over 70 pick-up locations all over the North of England and travel to destinations throughout the entire UK – and even some locations in France, Luxembourg and Germany.</p>
      <p>We are dedicated to making your next trip the trip of a lifetime, because we understand that no two bookings are alike. Whether you need travel for a corporate event, school trip or your own wedding reception, we tailor everything to your personal requirements.</p>

      <h3>Our Fleet</h3>
      <p>With over 100 different vehicles to choose from, choose from executive coaches, double deckers, vintage buses, standard coaches or minibuses which all vary in style and size:</p>
      <ul>
        <li>Minibuses: up to 30 people</li>
        <li>Standard coaches: 56 passengers</li>
        <li>Double deckers: up to 120 passengers</li>
      </ul>
      <p>Our vehicles are regularly upgraded with state-of-the-art accessories, the latest technology, safety features and environmental measures. We work closely with the Driver and Vehicle Standards Agency (DVSA) to be as green and environmentally friendly as possible.</p>

      <h3>Private Hire</h3>
      <p>We cater for all ages and all types of occasion – wedding receptions, birthday celebrations, stag or hen dos, sports matches, corporate events, school trips, Christmas parties and more. The possibilities are endless.</p>

      <h3>Pre-Arranged Day Trips and Holidays</h3>
      <p>We also have a selection of tours available to different destinations, varying in duration from day trips to week-long holidays. These package trips can be booked out for private hire or are ideal for smaller groups, couples and singles who want to explore new places hassle-free.</p>

      <h3>Travel Guaranteed Safe, Comfortable and Stylish</h3>
      <p>All professional drivers hold crystal-clear CRBs and licences, with extensive training to maintain our 5-star service. All vehicles are regularly serviced with up-to-date safety features including ABS brakes and 3-point seatbelts. Every vehicle comes fully equipped with spacious seating, reclining chairs, air conditioning, Wi-Fi, toilets, a television, bar and ample storage space. We plan all routes in advance, receive the latest travel updates and are happy to do multiple pick-ups and drop-offs.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Wigan coach hire quote.</p>
    `,
  },
  {
    slug: 'worsley-coach-hire-and-minibus-hire',
    title: 'Worsley Coach Hire and Minibus Hire',
    metaDescription: "Worsley Coach Hire – Glasgow's number one choice for coach and minibus hire. Luxury minibuses, minicoaches, executive coaches and chauffeur services for all occasions.",
    keywords: 'Worsley coach hire, coach hire Worsley, minibus hire Worsley, Worsley coach Salford',
    category: 'Coach Hire',
    author: 'Minibus Hire Glasgow',
    readTime: '4 min read',
    publishedDate: '2024-04-10',
    image: 'https://images.pexels.com/photos/31018035/pexels-photo-31018035.jpeg',
    contentHtml: `
      <h2>Worsley Coach Hire and Minibus Hire</h2>
      <p>Welcome to Worsley Coach Hire – Glasgow's number one choice for coach and minibus hire. What started as a small business soon became a household name in Glasgow and rose to the top of recommendations. We offer a variety of wonderful vehicles to suit the size of your party and get you to your destination in style. Our company is proud of the family values it was built on – we care about you and we care about your journey.</p>
      <p>We strive to provide the best experience and ensure that we create a lasting relationship with the people who choose us. Just last year, we were there for over 300 happy customers on their journeys, earning those memories a place in their hearts forever.</p>

      <h3>Our Vehicles</h3>
      <p><strong>Luxury Black Minibuses</strong> (up to 20 people): Perfect for a family trip, pre-wedding party or a comfortable air-conditioned premium journey. Spacious with plenty of open-spaced boot room for luggage.</p>
      <p><strong>MiniCoaches</strong> (up to 50 people): Exclusively from Worsley Coach Hire and perfectly suited to larger parties. Ideal for school trips or small wedding parties. Comfortable seats, on-board Wi-Fi and speakers throughout – connect your device and hit play on the perfect playlist.</p>
      <p><strong>Executive Coaches</strong> (up to 100 people): The big leagues for larger wedding parties, multiple class trips or professional conferences. Capacity for luggage in the storage compartment to keep your things safe.</p>

      <h3>Chauffeur Service</h3>
      <p>Not only do we offer collections from the branch, but we also have incredible chauffeurs who are happy to cater to all of your travel needs. Our chauffeurs are friendly, considerate and passionate about providing an unparalleled customer experience. No arguing over maps, no misdirecting SatNavs or confusing road signs – just you, your party and the open road.</p>

      <h3>Enjoy the Journey</h3>
      <p>With Worsley Coach Hire, the journey is just as important as the destination. We have a range of high-quality, recently serviced and smooth-running vehicles to suit your needs. The easy booking and collection system makes the entire process seamless and reliable. We lift the stress of travel off your shoulders so you can relax before the key is even in the ignition.</p>

      <h3>Get a Quote</h3>
      <p>We aim to beat any like-for-like quote by 5%. Contact us at contact@minibusesliverpool.co.uk or call 0161 8500 175 for your free Worsley coach hire quote.</p>
    `,
  },
];

export default staticBlogs;
