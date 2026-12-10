export default function Home() {
  return (
      <div className="bg-[#fbf6f2] w-[1200px] mx-auto">
        <div className="flex justify-between p-[22px]">
          <div style={{ fontFamily: "Playfair Display" }} className="text-[26px] text-[#5b2a4a]">
            Nuvola
          </div>
          <div className="bg-[#5b2a4a] text-white px-[18px] py-[9px] rounded-[30px] text-[13px]">
            Book now
          </div>
        </div>

        <div className="flex p-[22px] gap-[50px] items-center">
          <div className="w-[600px]">
            <div style={{ fontFamily: "Playfair Display" }} className="text-[58px] text-[#5b2a4a] leading-[1.2]">
              Nails that feel like a soft cloud
            </div>
            <div className="text-[#b3a9ae] text-[17px] mt-[20px]">
              Russian manicure and gel nails in the heart of Sliema. Book online in less than a minute.
            </div>
            <div className="bg-[#5b2a4a] text-white px-[26px] py-[13px] rounded-[30px] mt-[30px] inline-block">
              Book your appointment
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero.jpg" className="w-[520px] rounded-[30px]" />
        </div>

        <div className="p-[22px] mt-[60px]">
          <div style={{ fontFamily: "Playfair Display" }} className="text-[38px] text-[#5b2a4a]">
            Our services
          </div>
          <div className="flex gap-[20px] mt-[30px]">
            <div className="bg-[#f2d4d7] p-[30px] rounded-[20px] w-[360px]">
              <div style={{ fontFamily: "Playfair Display" }} className="text-[21px] text-[#5b2a4a]">Russian Manicure</div>
              <div className="text-[#b3a9ae]">90 min</div>
              <div className="text-[23px] mt-[20px]">45 euro</div>
            </div>
            <div className="bg-[#f2d4d7] p-[30px] rounded-[20px] w-[360px]">
              <div style={{ fontFamily: "Playfair Display" }} className="text-[21px] text-[#5b2a4a]">Gel Polish</div>
              <div className="text-[#b3a9ae]">60 min</div>
              <div className="text-[23px] mt-[20px]">35 euro</div>
            </div>
            <div className="bg-[#f2d4d7] p-[30px] rounded-[20px] w-[360px]">
              <div style={{ fontFamily: "Playfair Display" }} className="text-[21px] text-[#5b2a4a]">Nail Art Add-on</div>
              <div className="text-[#b3a9ae]">20 min</div>
              <div className="text-[23px] mt-[20px]">10 euro</div>
            </div>
          </div>
        </div>
      </div>
  );
}
