"use client";
import React from "react";
import { motion } from "framer-motion";

/* eslint-disable */

const TermsPage = () => {
  return (
    <main className="min-h-screen bg-background text-foreground py-20 px-6 sm:px-10 md:px-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-4xl mx-auto space-y-10"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl font-bold sm:text-5xl text-primary dark:text-secondary mt-5"
        >
          General Terms & Conditions
        </motion.h1>

        <motion.div variants={itemVariants} className="text-muted-foreground text-lg space-y-4">
          <p>
            By creating a Linkorgvoip.com Account, or by the continued use of our Services, you have accepted...
          </p>
          <ul className="list-disc pl-5">
            <li>Domain Name Terms and Conditions ("Domain Name Conditions")</li>
            <li>Voice Terms and Conditions ("Voice Conditions")</li>
            <li>Privacy Policy ("Privacy Policy")</li>
            <li>Delivery Terms & Conditions</li>
          </ul>
        </motion.div>

        {/* 1. Definitions */}
        <motion.section variants={itemVariants} className="space-y-3">
          <h2 className="text-xl font-semibold">1. Definitions</h2>
          <div className="space-y-3 text-muted-foreground text-sm sm:text-base">
            {definitions.map((item, index) => (
              <div key={index}>
                <strong>{item.term}</strong>: {item.definition}
              </div>
            ))}
          </div>
        </motion.section>

        {/* 2. Provision of Services */}
        {provision.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.content || item.definition}</p>
          </motion.section>
        ))}

        {/* 3. Your Obligations */}
        {obligations.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}

        {/* 4. Warranties */}
        {warranties.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}

        {/* 5. Indemnity */}
        {indeminity.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}
         {/* 6. Fees */}
        {fees.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}

         {/* 7. Liabilities */}
        {liability.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}
         {/* 8. Termination */}
        {termination.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}
         {/* 9. General */}
        {general.map((item, index) => (
          <motion.section key={index} variants={itemVariants} className="space-y-3">
            {item.title && <h2 className="text-xl font-semibold">{item.title}</h2>}
            <p className="text-muted-foreground">{item.definition}</p>
          </motion.section>
        ))}
        {/* Continue for indemnity, fees, liability, termination, general... */}
        {/* You can reuse the same structure for those as well */}
      </motion.div>
    </main>
  );
};
export default TermsPage;

const definitions = [
  { term: "Account Details", definition: "The details that You give to Us when You create an account with Us." },
  { term: "Chargeback", definition: "A situation where We have initially received payment from You, but that payment has been subsequently rejected..." },
  { term: "Communications Regulator", definition: "A government regulator responsible for Phone Numbers and/or Voice Service provision." },
  { term: "Consumer", definition: `You are a consumer if You are an individual not: (a) using or planning to use Our Services...` },
  { term: "Contract", definition: `The contract between You and Us formed by Your acceptance of the Conditions...` },
  { term: "Dashboard", definition: `The Dashboard provided by Us at https://www.linkorgvoip.com...` },
  { term: "Domain Name", definition: "An Internet top level domain name capable of registration through Us." },
  { term: "Fees", definition: "Our fees as set out at: https://www.linkorgvoip.com." },
  { term: "Geographic Phone Numbers", definition: "Any phone number that is not a Premium Phone Number..." },
  { term: "Initial Period", definition: "The initial period we will provide your Service for." },
  { term: "Intellectual Property Rights", definition: "All IP rights, whether registered or not, including patents, copyrights, trademarks, etc." },
  { term: "Non-Geographic Phone Numbers", definition: "Any phone number that is not a Premium Phone Number..." },
  { term: "Phone Numbers", definition: "Geographic, Non-Geographic, and Premium Phone Numbers accessible on the public telephone network." },
  { term: "Premium Phone Numbers / Memorable Phone Numbers", definition: "Numbers designated by Us as Premium or Memorable..." },
  { term: "Privacy Service", definition: "Requested Domain's ownership is temporarily changed..." },
  { term: "Registry", definition: "The organisation that operates the zone file converting Domain Names..." },
  { term: "Renewal", definition: "The renewal of Services provided to you as per your Dashboard..." },
  { term: "Renewal Fee", definition: "Our fees as set out in the renewal price list." },
  { term: "Requested Domain", definition: "The Domain Name You ask Us to register." },
  { term: "Sales Tax", definition: "A consumption tax charged at the point of purchase." },
  { term: "Services", definition: "The services set out in clause 2.1, as amended from time to time." },
  { term: "Whois", definition: "A domain name search tool for a top level domain name registry database." },
  { term: "You / Your", definition: "The person or business entering into this Contract with Us." },
  { term: "Voice Service", definition: "A platform to allow audio conversations via public or private data connection." },
];
const provision = [
    {
    title: "2. PROVISION OF SERVICES",
    content: "We will provide to You the following Services in accordance with the Conditions:",
  },
  { term: "", definition: "The Services shall include (but shall not be limited to):" },
  { term: "", definition: "purchase of Geographic Phone Numbers, Non-Geographic Phone Numbers and Premium Phone Number"},
  { term: "", definition: "provision of Voice Services"}, 
  { term: "", definition: "registering the Requested Domain;"}, 
  { term: "", definition: "processing the Renewal;"}, 
  { term: "", definition: "managing the information maintained in the Whois in relation to the Requested Domain;"},
    { term: "", definition: "providing a Dashboard to allow You to manage the Requested Domain, Geographic "},
  { term: "", definition: "Phone Numbers, Non-Geographic Phone Numbers and Premium Phone Number" },
  { term: "", definition: "providing telephone and e-mail support for the Services between the times displayed at: https://www.linkorgvoip.com/contact/ at Our sole discretion;" },
  { term: "", definition: "providing the Privacy Service (where applicable); and" },
  { term: "", definition: "providing relevant software, hardware and infrastructure maintenance and upgrades at Our sole discretion and without a requirement on Us to give notice to You of such maintenance or upgrades." },
  { term: "", definition: "Without prejudice to Our other rights and remedies, We may at Our sole discretion suspend the provision of the whole or any part of the Services (temporarily or permanently) and will have no liability to provide the Services on the occurrence of any of the following events:" },
  { term: "", definition: "an event of Force Majeure as set out in clause 9.3.1;" },
  { term: "", definition: "upgrade or maintenance of Our or the Requested Domain Registry's IT systems, but We will restore the provision of the affected Services as soon as reasonably practicable following the suspension;" },
  { term: "", definition: "the issue by any court of competent jurisdiction or other competent authority (including, but without limitation, a person appointed under a Dispute Resolution Policy for the determination of a dispute) of an order which is binding on Us which has the effect of suspending Our Services; or" },
  { term: "", definition: "if You fail to pay any Fees or any other sums owing by You to Us when they fall due." },
  { term: "", definition: `To the fullest extent permitted by law and save as provided elsewhere in the Conditions, the Services are provided by Us on an "as is" and "as available" basis and no warranty or representation (express or implied) of any kind is given that the Services will be provided on an uninterrupted, timely, secure or error-free basis.` },
];
const obligations = [
  {
    title: "3. YOUR OBLIGATIONS",
    content: "",
  },
  { term: "", definition: "notify Us immediately if You know or have reason to suspect that there has been any unauthorised use of the Services;" },
  { term: "", definition: "notify Us immediately if You know or have reason to suspect that there is or may be any court proceedings or other proceedings (including but without limitation any complaint, proceedings or similar) which involve the Services we provide you with;"},
  { term: "", definition: "ensure that We have Your correct name, postal address, phone, fax and email information and credit and/or debit card details at all times;"}, 
  { term: "", definition: "provide identification, documentary evidence and information that We reasonably require in order to be able to carry out the Services and You agree that We may keep copies of any identification and documentary evidence on Our files for the purposes of providing and maintaining the Services;"}, 
  { term: "", definition: "notify Us of the authorised representatives whose instructions We may accept on Your behalf;"}, 
  { term: "", definition: "not use or suffer the Services to be used for any unlawful purpose or for the publication of, linking to, issue or display of, any unlawful material including any software which is pirated or which breaches any Intellectual Property Rights or any material which is obscene, pornographic, threatening, malicious, harmful, abusive, defamatory or which breaches the rights including Intellectual Property Rights of any third party or which is or encourages criminal acts or contains any virus, worm, trojan horse or other harmful code whether under English law or regulations, the laws or regulations of Your country or of any other location where the results of such purpose or the material in question can be accessed;"},
  { term: "", definition: `not use or suffer the Services to be allowed to be used in breach of generally accepted standards and codes of practice for the use of the Internet, including but not limited to the sending of unsolicited e-mails, "mail bombing" or the impersonation of another person whether living or dead; and` },
  { term: "", definition: `not use the services of any third party for the purposes, in breach of generally accepted standards and codes of practice for the use of the Internet, including but not limited to: the sending of unsolicited e-mails, "mail bombing", the impersonation of another person whether living or dead, or the publication of, linking to, issue or display of any material that refers to Us or any of Our products or services without Our prior written consent.` },
  { term: "", definition: "You agree and acknowledge that:" },
  { term: "", definition: "We are under no obligation to register or continue to provide our Services to you;" },
  { term: "", definition: "We have made no representations or warranties to You as to the availability of our Services" },
  { term: "", definition: "in the event of a Chargeback by Your credit card company or other credit institution We shall have the immediate right at Our sole discretion to take ownership of and suspend provision of the Services. Where We exercise Our right under this clause 3.2.3, the Services will be reinstated upon payment by You to Us of any outstanding Fees and a Chargeback administration fee of 100 GB." },
  { term: "", definition: "the provision of our Services shall only be provided to You on the strict basis that the You consent to the processing of Your data as stated in Our Privacy Policy." },
  { term: "", definition: "You abide by the Communications Act of 2003 and the latest Ofcom guidance on the provision of Calling Line Identification facilities." },
];
const warranties = [
  {
    title: "4. WARRANTIES",
    content: "By entering into this Contract You warrant that:",
  },
  { term: "", definition: "all the identity, contact and credit and/or debit card information supplied to Us by You in accordance with provision of Our Services is correct, current and complete;" },
  { term: "", definition: "all passwords or any other identifiers that You use in connection with the Services will at all times be kept confidential, used properly and will not be disclosed to any unauthorised person;"},
  { term: "", definition: "any activity carried out in connection with the Services which requires the use of passwords or other identifiers will be carried out by You or someone authorised to act on Your behalf;"},
  { term: "", definition: "You accept full liability for all actions done, charges incurred and losses suffered by You for any activity carried out in connection with the Services which requires the use of Your passwords or other identifiers, whether carried out with Your authorisation or not;"},
  { term: "", definition: "You have all necessary permissions, licenses and consents to use the Services and that You will not infringe any Intellectual Property Rights of any other person or entity;"},
  { term: "", definition: "You will obtain all necessary permissions, licenses and consents that may be or are required from time to time to enable Us to provide You with Services;"},
  { term: "", definition: "You will not use the Services or allow them to be used for the publication, web forwarding, linking to, issue of or display of any material which in Our absolute discretion may harm Us, Our reputation or otherwise bring Us into disrepute."},
];
const indeminity = [
  {
    title: "5. INDEMNITY",
    content: "You will fully indemnify and keep Us and Our officers, partners, employees and agents fully indemnified against all liabilities, costs, claims, expenses, demands, damages, penalties and losses (including professional costs and expenses) whether directly or indirectly suffered or incurred by Us arising out of or connected with:",
  },
  { term: "", definition: "Your breach of the Contract; or"},
  { term: "", definition: "Your breach of any warranty given in clause 4; or"},
];
const fees = [
  {
    title: "6. FEES AND PAYMENT",
    content: "Any sums payable by You to Us under this Contract are exclusive of any other Sales Tax and shall be made in the currency stated at https://www.linkorgvoip.com.",
  },
  { term: "", definition: "All sums payable to Us under this Contract shall be paid in full without any deduction set-off or withholding other than as required by law. You shall not be entitled to assert any credit, set-off or counterclaim against Us in order to justify withholding payment of any such amount in whole or in part."},
  { term: "", definition: "We are under no obligation to commence the Services, unless and until We have received the required Fees and any other sums outstanding from You to Us."},
  { term: "", definition: "We may at Our discretion retain ownership of the Services until all Fees and sums owed to Us by You have been received in full and cleared funds."},
  { term: "", definition: "Where You authorise the payment of any Fees by credit and/or debit card, We may deduct other amounts becoming payable under this Contract under that credit and/or debit card without obtaining additional or further authorisation from You."},
  { term: "", definition: "Where You have registered more than one credit and/or debit card with Us, We will take the Fees in the order of preference You designate to them in Your Dashboard."},
  { term: "", definition: "Subject to clause 8.5 We will not provide credit notes or refunds."},
  { term: "", definition: "For the avoidance of doubt and subject to clause 8.5, once a request for a Service has been placed, You do not have the right to cancel such request."},
];
const liability = [
  {
    title: "7. LIABILITY",
    content: "Nothing in this Contract excludes or limits Our liability for death or personal injury caused by Our negligence or any damage or liability incurred by You as a result of fraud or fraudulent misrepresentation by Us.",
  },
  { term: "", definition: "We will not be liable to You in contract, tort or otherwise, including negligence for any direct or indirect immediate or consequential loss, damage, costs, expenses or other claims arising out of or in connection with this Contract for:"},
  { term: "", definition: "loss of profit;"},
  { term: "", definition: "loss of business, contracts or revenue;"},
  { term: "", definition: "loss of expected savings or goodwill;"},
  { term: "", definition: "loss of initial registration or use, or both (for whatever reason) of the Services."},
  { term: "", definition: "Subject to clause 7.1 Our total liability to You, whether under these Conditions or otherwise, including liability for negligence, shall be no more than 7,500 GBP"},
  { term: "", definition: "All conditions, warranties or other terms which might have effect between You and Us or be implied or incorporated into this Contract whether by statute, common law or otherwise are hereby excluded to the fullest extent permitted by law, including without limitation any implied conditions or warranties."},
];
const termination = [
  {
    title: "8. TERMINATION",
    content: "We will provide the Services to You for the Initial Period and will continue to provide them beyond the Initial Period, subject to termination in accordance with this clause 8.",
  },
  { term: "", definition: "Following the Initial Period either party may terminate the Contract by giving 30 days written notice to the other."},
  { term: "", definition: "Without prejudice to any other rights or remedies which We may have, We may terminate the Contract without liability to You immediately on giving notice to You if You fail to pay Us any sum due under the Contract on the due date for payment and You remain in default not less than seven days after being notified in writing to make such payment."},
  { term: "", definition: "Without prejudice to any other rights or remedies which the parties may have, either party may terminate the Contract without liability to the other immediately on giving notice to the other if:"},
  { term: "", definition: "the other party commits a material breach of any of the terms of the Contract and (if such a breach is remediable) fails to remedy that breach within 30 days of that party being notified in writing of the breach; or"},
  { term: "", definition: "the other party (being a company) is deemed unable to pay its debts within the meaning of section 123 of the Insolvency Act 1986 or (being a natural person) is deemed either unable to pay its debts or has no reasonable prospect of so doing, in either case, within the meaning of section 268 of the Insolvency Act 1986; or"},
  { term: "", definition: "the other party has a receiver, manager, administrator or administrative receiver appointed over its assets or income, has passed a resolution for its winding-up, or has a petition presented to any court for its winding-up or an administration order; or"},
  { term: "", definition: "the other party suspends or ceases, or threatens to suspend or cease, to carry on all or a substantial part of its business."},
  { term: "", definition: "Subject to clause 8.6, if You are a Consumer You have the right to cancel the Contract by notice to Us in writing within 7 days and receive a full refund at no additional cost from either; the date the Contract is formed, or the date that You receive confirmation from Us that the Contract is formed, whichever is the later."},
  { term: "", definition: "You will no longer have the right to cancel the Contract set out in clause 8.5 once We have commenced the Services with Your consent."},
  { term: "", definition: "Due to the real time nature of Our Services, where following termination We are unable to cancel any Services, We may make a minimum charge to You to cover costs incurred by Us for the provision of these Services."},
  { term: "", definition: "On termination of the Contract for any reason You agree that:"},
  { term: "", definition: "We shall have the right at Our sole discretion to immediately delete Your account with Us;"},
  { term: "", definition: "Your entitlement to use any of Our Services will immediately cease;"},
  { term: "", definition: "Any and all of Your accrued and future rights, including rights in any accrued and future goodwill, in the Services shall immediately cease; and"},
  { term: "", definition: "You shall have not have any title to or any licence to the whole or any part of the Service and full ownership and title in shall immediately revert to Us."},
];
const general = [
  {
    title: "9. GENERAL",
    content: "",
  },
  { term: "Confidential Information", definition: "Each party undertakes that it shall not at any time disclose to any person any confidential information concerning the business, affairs, customers, clients or suppliers of the other party, except as permitted by clause 9.1.2."},
  { term: "", definition: "Each party may disclose the other party's confidential information:"},
  { term: "", definition: "to its employees, officers, representatives or advisers who need to know such information for the purposes of carrying out the party's obligations under this Contract. Each party shall ensure that its employees, officers, representatives or advisers to whom it discloses the other party's confidential information comply with this clause 9.1.2.1; and"},
  { term: "", definition: "as may be required by law, court order, Dispute Resolution Policy or any governmental or regulatory authority."},
  { term: "", definition: "No party shall use any other party's confidential information for any purpose other than to perform its obligations under this Contract." },
  { term: "Intellectual Property", definition: ""},
  { term: "", definition: "You acknowledge and agree that You will not own or acquire ownership of any Intellectual Property Rights in or relating to the Services other than those rights expressly granted by this Contract."},
  { term: "Force Majeure", definition: ""},
  { term: "", definition: `Neither party shall have any liability under or be deemed to be in breach of this Contract for any delays or failures in performance of this Contract which result from circumstances beyond the reasonable control of that party (a "Force Majeure"). The party affected by such circumstances shall promptly notify the other party in writing when such circumstances cause a delay or failure in performance and of when they expect the circumstances to cease to do so. If such circumstances continue for a continuous period of more than 90 days, either party may terminate this Contract by written notice to the other party.`},
  { term: "Data Protection", definition: ""},
  { term: "", definition: "Any personal data that We obtain from You during the provision of the Services will be held by Us in accordance with Our Privacy Policy."},
  { term: "", definition: "Without prejudice to Clause 9.4.1 You acknowledge and agree:"},
  { term: "", definition: "that any personal data that You provide to Us for the purposes of providing our Services will be provided to the Registry, Communications Provider or such other regulatory or government authority as is required in order to provide your Services;"},
  { term: "", definition: "that details of Your name, address and payment record may be submitted to a credit reference agency for the purposes of checking your credit worthiness."},
  { term: "Amendments", definition: ""},
  { term: "", definition: "We have the right to amend this Contract at any time by giving You Notice (as defined below in clause 9.10). Any such Notice shall not take effect for 28 days. After the 28 day notice period has elapsed any amendments specified in the Notice shall take immediate effect."},
  { term: "", definition: "You may request an amendment to this Contract by giving Us Notice in accordance with clause 9.10.3."},
  { term: "", definition: "We reserve the right not to agree or incorporate into these terms and conditions any amendments that You may propose pursuant to clause 9.5.2."},
  { term: "Assignment", definition: ""},
  { term: "", definition: "You may not, without Our prior written consent (such consent not to be unreasonably withheld), assign, transfer, mortgage, charge, declare a trust of or deal in any other manner with this Contract or any of the rights and obligations under or arising out of this Contract (or any document referred to in it), or purport to do any of the same. You may not subcontract or delegate in any manner any or all of Your obligations under this Contract to any third party or agent."},
  { term: "", definition: "We may, at any time, assign (absolutely or by way of security and in whole or in part), transfer, mortgage, charge or deal in any other manner with the benefit of any or all of Our obligations or any benefit arising under or out of this Contract."},
  { term: "Entire Agreement", definition: ""},
  { term: "", definition: "This Contract contains the whole agreement between the parties in respect of the subject matter of this Contract and supersedes and replaces any prior written or oral agreements, representations or understandings between them relating to such subject matter. The parties confirm that they have not entered into this Contract on the basis of any representation that is not expressly incorporated into this Contract."},
  { term: "Waiver", definition: ""},
  { term: "", definition: "No failure or delay by Us in exercising any right, power or privilege under this Contract shall impair the same or operate as a waiver of the same nor shall any single or partial exercise of any right, power or privilege preclude any further exercise of the same or the exercise of any other right, power or privilege. The rights and remedies provided in this Contract are cumulative and not exclusive of any rights and remedies provided by law."},
  { term: "Severance", definition: ""},
  { term: "", definition: "If any provision of this Contract is prohibited by law or judged by a court to be unlawful, void or unenforceable, the provision shall, to the extent required, be severed from this Contract and rendered ineffective as far as possible without modifying the remaining provisions of this Contract, and shall not in any way affect any other circumstances of or the validity or enforcement of this Contract."},
  { term: "Notices", definition: ""},
  { term: "", definition: "Any notice required to be given by Us under this Contract or otherwise, shall be emailed to You at the email address as given to Us by You in accordance with this Contract."},
  { term: "", definition: "Any notice given in accordance with clause 9.10.1 shall be deemed to have been duly received:"},
  { term: "", definition: "if sent by e-mail, when read; or"},
  { term: "", definition: "if posted to Your Dashboard, 14 days after such posting,"},
  { term: "", definition: "whereafter any provisions contained in such notice shall be deemed to take effect immediately save for the provisions of clause 9.5.1."},
  { term: "", definition: "Any notice required to be given by You under this Contract, shall be in writing, signed by a duly authorised representative and shall be sent by pre-paid first-class post or recorded delivery or by commercial courier, to the other party at its address as set out below:"},
  { term: "", definition: "The Managing Director, LinkOrg Networks Limited, 50 Sargent Gardens, Nottingham, England, NG3 2HU"},
  { term: "", definition: "or as otherwise notified by Us in accordance with the provisions of this clause 9.10."},
  { term: "", definition: "Any notice given in accordance with clause 9.10.3 shall be deemed to have been duly received if sent by pre-paid first-class post or recorded delivery, at on the two days after posting; or if delivered by commercial courier, on the date and at the time that the courier's delivery receipt is signed."},
  { term: "Third Parties", definition: ""},
  { term: "", definition: "Save for those rights given to third parties in the Domain Name Conditions, for the purposes of the Contracts (Rights of Third parties) Act 1999 and notwithstanding any other provision of this Contract is not intended to, and does not, give any person who is not a party to it any right to enforce any of its provisions."},
  { term: "Law and Jurisdiction", definition: ""},
  { term: "", definition: "Save as provided in the Domain Name Conditions, this Contract, and any dispute or claim arising out of or in connection with it or its subject matter, shall be governed by, and construed in accordance with, the law of England and Wales."},
  { term: "", definition: "The parties irrevocably agree that the courts of England and Wales shall have exclusive jurisdiction to settle any dispute or claim that arises out of, or in connection with, this Contract or its subject matter."},
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};
