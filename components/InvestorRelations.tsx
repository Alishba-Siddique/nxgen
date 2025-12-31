export default function InvestorRelations() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-[#F1F1FF]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-[50px] font-epilogue font-bold text-orange-500 mb-6">
          Investor Relations
        </h2>
        <p className="text-3xl md:text-6xl font-poppins font-light text-gray-800 mb-12">
          NXGEN is building a transformative product that is a high growth business on solid fundamentals.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12 text-[18px]">
          <div>
            <p className="text-gray-600">
            <strong>Massive Market Potential:</strong> Surging EV adoption is fueling unprecedented demand for charging. The U.S. could require up to 900,000 public EV chargers by 2030, creating a multi-billion dollar opportunity.</p>
          </div>

          <div>
            <p className="text-gray-600">
            <strong>Massive Market Potential: </strong>We collaborate with utilities, municipalities, and property owners to secure prime locations and grid access for our stations. These alliances accelerate deployment and create a defensible network.</p></div>
          <div>
            <p className="text-gray-600">
            <strong>Experienced Leadership: </strong>Seasoned clean energy executives drive our vision. Our team's proven track record in large scale infrastructure and technology ensures disciplined execution.</p>
          </div>

          <div>
            <p className="text-gray-600">
            <strong>Scalable, Recurring Model: </strong>Each  station generates ongoing revenue through user fees, subscriptions, and fleet charging contracts. Investors and founders share a single aligned equity structure, underscoring our commitment to long-term value creation.</p></div>

        </div>

        <div className="text-center flex justify-start md:justify-center ">
          <button className="flex gap-1 bg-orange-500 hover:bg-orange-600 text-white px-10 py-2 rounded-full font-medium text-base transition text-center items-center justify-center">
          BOOK A CALL
          <svg className="-rotate-45" width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <mask id="mask0_4370_5" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="34" height="34">
          <rect x="16.9707" width="24" height="24" transform="rotate(45 16.9707 0)" fill="#D9D9D9"/>
          </mask> 
          <g mask="url(#mask0_4370_5)">
          <path d="M8.76826 17.2536L8.76826 15.2737H22.3447L16.2636 9.19261L17.6778 7.7784L26.1631 16.2637L17.6778 24.749L16.2636 23.3347L22.3447 17.2536L8.76826 17.2536Z" fill="white"/>
          </g>
          </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

