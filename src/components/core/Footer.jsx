import { footerLinks } from "../../utils/footerlinks";
import QuickLinks from "../common/QuickLinks";
import { Separator } from "../ui/separator";

console.log(footerLinks[8])
const Footer = () => {
    return (
        <>
            <QuickLinks />
            <div className="mx-200 my-100">
                <p className="my-15 text-[12px] text-gray-500 font-normal">◊ No Cost EMI is available with the purchase of an eligible product made using qualifying cards on 3- or 6-month tenures from most leading card issuers. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions. Minimum order spend applies as per your card issuer’s threshold. No Cost EMI is not available to Business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. Terms apply.</p>

                <p className="my-15 text-[12px] text-gray-500 font-normal">∆ Instant cashback is available with the purchase of an eligible product with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001.00 applies. Click here to see instant cashback amounts and eligible devices. Instant cashback is available for up to two orders per rolling 90-day period with an eligible card. Card eligibility is subject to terms and conditions between you and your card issuer. Total transaction value is calculated after any trade-in credit or eligible discount is applied. Any subsequent order adjustment(s) or cancellation(s) may result in instant cashback being recalculated, and any refund may be adjusted to account for instant cashback clawback; this may result in no refund being made to you. Offer may be revised or withdrawn at any time without any prior notice. Additional terms apply. Instant cashback is not available to Business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Multiple separate orders cannot be combined for instant cashback.</p>
                <p className="my-15 text-[12px] text-gray-500 font-normal">± Listed pricing is Maximum Retail Price (inclusive of all taxes).</p>

                <p className="my-15 text-[12px] text-gray-500 font-normal">† Mac, iPad and Apple Watch trade-in is available only in-store in India. Apple Retail Online in India does not offer trade-in for Mac, iPad and Apple Watch. Trade‑in values will vary based on the condition, year and configuration of your eligible trade‑in device. Not all devices are eligible for credit. You must be at least the age of majority to be eligible to trade in for credit. Trade‑in value may be applied towards a qualifying new device purchase. Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made. Sales tax may be assessed on full value of a new device purchase. In-store trade‑in requires presentation of a valid photo ID (local law may require saving this information). Some stores may have additional requirements. Apple or its trade‑in partners reserve the right to refuse, cancel or limit the quantity of any trade‑in transaction for any reason. More details are available from Apple’s trade‑in partner for trade‑in and recycling of eligible devices. Restrictions and limitations may apply.</p>

                <p className="my-15 text-[12px] text-gray-500 font-normal">‡ New subscribers only. ₹119.00/month after trial. Offer is available for new Apple Music subscribers with a new eligible device for a limited time only. Offer redemption for eligible audio devices requires connecting or pairing to an Apple device running the latest iOS or iPadOS. Offer redemption for Apple Watch requires connecting or pairing to an iPhone running the latest iOS. Offer good for three months after eligible device activation. Only one offer per Apple Account, regardless of the number of eligible devices you purchase. Plan automatically renews until cancelled. Restrictions and other offerterms(opens in new window) apply.</p>

                <p className="my-15 text-[12px] text-gray-500 font-normal">1.
                    Special pricing available to qualified customers. To learn more about how to start qualifying for special pricing, talk to an Apple Specialist in a store or give us a call on 000800 040 1966.</p>

                <p className="my-15 text-[12px] text-gray-500 font-normal">2.
                    Apple Intelligence is available in beta. Some features may not be available in all regions or languages. For feature and language availability and system requirements, see support.apple.com/121115(opens in new window).</p>
                <Separator orientation="horizontal" className={"my-15"} />

                <div className="text-xs">
                    <div className="max-w-7xl mx-auto px-8 py-12">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

                            <div className="my-10">
                                {footerLinks.slice(0, 2).map((section, index) => (
                                    <div key={index}>
                                        <h3 className="font-semibold text-black mb-3 text-sm">
                                            {section.title}
                                        </h3>
                                        <ul className="space-y-2 my-15">
                                            {section.links.map(link => (
                                                <li key={link.id} className="my-10">
                                                    <a
                                                        href={link.link}
                                                        className="hover:underline hover:text-black"
                                                    >
                                                        {link.title}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div className="my-10">
                                {footerLinks.slice(2, 4).map((section, index) => (
                                    <div key={index}>
                                        <h3 className="font-semibold text-black mb-3 text-sm">
                                            {section.title}
                                        </h3>
                                        <ul className="space-y-2 my-5">
                                            {section.links.map(link => (
                                                <li key={link.id} className="my-10">
                                                    <a
                                                        href={link.link}
                                                        className="hover:underline hover:text-black"
                                                    >
                                                        {link.title}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <h3 className="font-semibold text-black mb-3 text-sm">
                                    {footerLinks[4].title}
                                </h3>
                                <ul className="space-y-2">
                                    {footerLinks[4].links.map(link => (
                                        <li key={link.id} className="my-10">
                                            <a href={link.link} className="hover:underline hover:text-black ">
                                                {link.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="space-y-8">
                                {footerLinks.slice(5, 8).map((section, index) => (
                                    <div key={index}>
                                        <h3 className="font-semibold text-black mb-3 text-sm">
                                            {section.title}
                                        </h3>
                                        <ul className="space-y-2">
                                            {section.links.map(link => (
                                                <li key={link.id} className="my-10">
                                                    <a
                                                        href={link.link}
                                                        className="hover:underline hover:text-black"
                                                    >
                                                        {link.title}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div>
                                <div>
                                    <h3 className="font-semibold text-black mb-3 text-sm">
                                        {footerLinks[8].title}
                                    </h3>
                                    <ul className="space-y-2">
                                        {footerLinks[8].links.map(link => (
                                            <li key={link.id} className="my-10">
                                                <a href={link.link} className="hover:underline hover:text-black">
                                                    {link.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="my-10">
                                    <h3 className="font-semibold text-black mb-3 text-sm">
                                        {footerLinks[9].title}
                                    </h3>
                                    <ul className="space-y-2">
                                        {footerLinks[9].links.map(link => (
                                            <li key={link.id} className="my-10">
                                                <a href={link.link} className="hover:underline hover:text-black">
                                                    {link.title}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <Separator orientation="horizontal" className={"my-15"} />
            </div>



        </>
    )
}


export default Footer;