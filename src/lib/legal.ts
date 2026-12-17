// The masjid's policies, adapted from a reference masjid's documents and the legal notice and
// privacy policy on the masjid's previous website. The organisation's details come from `org` in lib/site.ts. Each line is a paragraph: "# " starts a section, "## " a sub-heading, "- " and "1. " lists.

import { org } from "./site";

export type LegalPage = { title: string; text: string };

export const legalDate = "Last updated 17 December 2026";

export const privacy: LegalPage = {
  title: "Privacy Policy",
  text: `
# 1. Introduction
${org.name} (the “Organisation”, “Masjid”, “we”, “us” or “our”) is committed to protecting the privacy, dignity and personal information of everyone who interacts with it. The Organisation is a South African non-profit religious organisation (NPO registration number: ${org.npo}). This Policy explains how personal information is collected, received, used, stored, disclosed, retained and destroyed in connection with the Masjid, its classes, religious activities, charitable and welfare programmes, fundraising, projects, volunteers, events and the official website.
We regard personal information as an amanah (trust) and aim to handle it responsibly, transparently and in accordance with South African law and Islamic ethical principles.

# 2. Organisational Scope
This Policy applies to congregants, community members, donors, students attending classes and their parents or guardians, educators, volunteers, employees, contractors, welfare applicants, beneficiaries, event participants and website visitors.
The Masjid and its NPO activities operate as one organisation. The Organisation is responsible for information processing under its control, subject to its legal status and applicable law.

# 3. Legal Framework
This Policy is informed by the Protection of Personal Information Act 4 of 2013 (POPIA), its Regulations, the Promotion of Access to Information Act 2 of 2000 (PAIA), the Constitution of the Republic of South Africa, 1996, the Nonprofit Organisations Act 71 of 1997, the Children's Act 38 of 2005 and other legislation where applicable. The Consumer Protection Act 68 of 2008, Electronic Communications and Transactions Act 25 of 2002 and Income Tax Act 58 of 1962 may apply to particular activities.
Islamic ethical principles informing our approach include Amanah (trust), Sidq (truthfulness), Adl (justice), Hurmat al-Khususiyyah (respect for privacy) and Hifz al-Maal (protection of entrusted property). These principles supplement, and do not replace, South African legal obligations.

# 4. Personal Information We May Collect
Depending on the interaction, we may collect:
## 4.1 Identification and contact information
Names, contact numbers, email and postal or residential addresses, dates of birth where necessary, emergency contacts and parent or guardian details.
## 4.2 Religious and community information
Where lawfully authorised and necessary, information about association with the Masjid, participation in religious programmes, class enrolment and educational participation. Religious beliefs are special personal information under POPIA and receive additional protection.
## 4.3 Donation and financial information
Donor names and contact details, donation amounts and dates, payment references, confirmations, allocation preferences and records required for accounting, audit or reporting. The Organisation accepts EFT/bank-transfer and cash donations recorded administratively. The Organisation does not intend to collect full payment-card details or online-banking credentials through its website.
## 4.4 Class and student information
Student names and dates of birth, parent or guardian details, enrolment and attendance records, educational progress, emergency contacts and relevant medical or accessibility information where genuinely necessary for safety and care.
## 4.5 Welfare and beneficiary information
Information reasonably necessary to assess and administer assistance, which may include household circumstances, financial hardship, employment or income information, supporting documents and relevant health or disability information.
## 4.6 Volunteer, employee and supplier information
Contact details, qualifications, relevant experience, references where appropriate, role information, contractual records and reimbursement information.
## 4.7 Website and technical information
Depending on website functionality, IP address, browser and device information, operating system, the page that referred you, pages visited, access dates and times, cookies and similar technical information. Some of this is recorded automatically in server logs when you visit.

# 5. How Information Is Collected
Information may be collected through website contact forms, class registration, donation forms, event registration, welfare applications, volunteer applications, physical forms, direct telephone/email/messaging communications, donation records and lawful third-party sources. Where information is obtained indirectly, we will take reasonably practicable steps to comply with POPIA notification requirements.
When you use the contact form, we use the details you enter to answer your question and any follow-up questions. We do not share them without your permission unless the law requires or allows it.

# 6. Purposes of Processing
We process information for defined and lawful purposes, including Masjid administration, religious activities, class administration, communication, event organisation, donation and fundraising administration, designated project funds, welfare assessments, volunteer administration, accounting, audit, website security, responding to requests, legal compliance and protecting legitimate rights. Information will not be used for an incompatible purpose unless further processing is permitted by POPIA.

# 7. Lawful Basis
Processing will occur only where a lawful justification under POPIA applies. Depending on the circumstances, this may include consent, contractual necessity, compliance with a legal obligation, protection of the data subject’s legitimate interests, or the legitimate interests of the Organisation or another party where permitted by law. Consent will be obtained where required and may be withdrawn where consent is the basis, subject to legal limitations. A donation, religious attendance or programme registration does not automatically amount to consent for unrelated marketing.

# 8. Special Personal Information
Special personal information includes information about religious or philosophical beliefs, health, race or ethnic origin, political persuasion, trade union membership, sex life, biometric information and certain criminal behaviour information. As a religious institution, the Organisation may need to process religious information, but only where an authorisation or exception under sections 26–33 of POPIA or another legal provision applies. The religious-body authorisation is not unrestricted: its statutory conditions and limitations must be observed. Special personal information will be restricted to authorised persons and protected by appropriate safeguards.

# 9. Children's Personal Information
A child is a person under 18 for POPIA purposes. Information about children may be processed for class registration, education, attendance, communication, safety and safeguarding. The Organisation will establish an applicable authorisation under section 35 of POPIA or another relevant provision, including consent from a competent person where required. Access will be limited, and identifiable photographs or videos of children will not knowingly be used for promotion without an appropriate lawful basis and necessary permissions. Children's statutory protections are not waived by this Policy.

# 10. Donations and Fundraising
Donor information is used for legitimate donation administration, acknowledgement, financial recordkeeping, accounting, audit and reporting. The Organisation will not sell donor lists or publicly identify donors without an appropriate lawful basis. Anonymous-donation preferences will be respected where reasonably possible, subject to banking, accounting and legal requirements. Donor communications about fundraising will comply with POPIA direct-marketing rules. Contributions designated for a particular project will be administered consistently with the communicated purpose, applicable law, the Organisation's founding document and any relevant donor conditions.

# 11. Sharing and Disclosure
Information may be shared where lawful and necessary with authorised office-bearers and administrators, class educators and coordinators, financial institutions, accountants, auditors, legal advisers, website/IT providers, regulators or law-enforcement authorities where legally required, and other parties where valid consent or another lawful basis exists. Operators processing information on our behalf will be subject to appropriate written arrangements and security obligations under section 21 of POPIA. We do not sell, rent or trade personal information.

# 12. Cross-Border Transfers
Some email, hosting, cloud or other digital services may process information outside South Africa. Transfers will only occur where a condition in section 72 of POPIA is met, such as adequate protection in the recipient jurisdiction or another permitted basis. Appropriate contractual safeguards will be used where necessary.

# 13. Cookies and Website Tracking
The website may use essential cookies for functionality and security, and optional cookies or similar technologies for preferences or analytics if enabled. Where required, appropriate notice and consent mechanisms will be used for non-essential tracking. Users can manage cookies through browser settings, although disabling some cookies may affect functionality. At present the website does not use advertising, analytics or tracking cookies. An essential cookie keeps authorised administrators signed in. The contact form uses Cloudflare Turnstile to tell people from automated spam: when you open the form, your browser connects to Cloudflare, which receives your IP address and technical information about your browser. To show Islamic dates, your browser connects to api.salaahtimes.co.za, and to show Islamic occasions and gold and silver prices for the zakaat calculator, it connects to ummahapi.com. These services, and the provider that hosts the website, receive your IP address when your browser connects to them. The zakaat calculator works on your device: amounts you enter are not sent or stored. The website may store a copy of the Islamic calendar in your browser so that it loads faster on your next visit.

# 14. Security Safeguards
The Organisation will implement reasonable technical and organisational safeguards appropriate to the information and risks. Measures may include restricted access, password controls, secure storage, backups, confidentiality obligations, secure disposal, website security and appropriate operator controls. Access to sensitive information will be limited to people who need it for authorised duties. The website is served over an encrypted (HTTPS) connection. Information sent over the internet, such as by email, may still be exposed to security risks, and no electronic system can be guaranteed completely secure.

# 15. Security Compromises
Where there are reasonable grounds to believe that personal information has been accessed or acquired by an unauthorised person, the Organisation will follow section 22 of POPIA. It will investigate, contain and assess the incident, identify affected information and people, take mitigation steps, keep appropriate records and notify the Information Regulator and affected data subjects as soon as reasonably possible in accordance with the Act and any lawful directions. Operators must notify the Organisation immediately of a suspected compromise.

# 16. Retention and Destruction
Contact-form messages are kept until your enquiry has been dealt with, you ask us to delete them or you withdraw your consent, unless the law requires us to keep them for longer. Other information will not be retained longer than necessary for its collection purpose unless retention is required or authorised by law, including for accounting, audit, employment, educational, welfare, regulatory or legal-claims purposes. When no longer required, information will be securely destroyed, deleted or de-identified in a manner that prevents unauthorised reconstruction, subject to lawful backup and archival requirements.

# 17. Data Subject Rights
Subject to POPIA and other applicable laws, individuals may request confirmation of whether we hold their information, access to it, correction or deletion where legally permissible, object to certain processing, withdraw consent where applicable, object to direct marketing and lodge a complaint with the Information Regulator. Requests may be sent to ${org.email}; an informal email is enough to withdraw consent, and withdrawal does not affect processing that was lawful before it. Confirming whether we hold your information is free of charge. We may reasonably verify identity and may retain information where law requires or permits retention. PAIA procedures may apply to formal record-access requests.

# 18. Direct Marketing
Electronic direct marketing will be conducted in accordance with section 69 of POPIA. Where prior consent is required, it will be obtained. Individuals may object or unsubscribe using the mechanism provided or by contacting the Organisation. Essential administrative, educational and transactional communications may continue where another lawful basis exists.
The contact details published on this website may not be used to send us unsolicited advertising or promotional material.

# 19. Photographs, Videos and Publications
Photographs, videos and recordings identifying individuals may constitute personal information. The Organisation will use and publish such material only where an appropriate lawful basis exists and will apply additional safeguards for children. Concerns may be sent to the Organisation using the contact details below.

# 20. Third-Party Websites
External websites, payment platforms and social media services operate independently and may have their own privacy practices. Users should review those services' terms and privacy notices before supplying information. The Organisation is not automatically responsible for independent third-party practices.

# 21. Information Officer
The Organisation will appoint and register an Information Officer and, where appropriate, Deputy Information Officers in accordance with POPIA and applicable regulations. The Information Officer oversees compliance, data-subject requests, awareness, regulator liaison, security-incident coordination and privacy procedures.
Information Officer name: To be confirmed.
Email: ${org.email}
Physical address: ${org.address}

# 22. Complaints
Individuals may first contact the Organisation at ${org.email}. They may also lodge a complaint with the Information Regulator of South Africa through https://inforegulator.org.za/ and its official channels.

# 23. Changes
The Organisation may update this Policy to reflect changes in law, activities, website functionality, processing practices, technology or regulatory requirements. The latest version and its effective date will be published on the official website. Material changes will be communicated where appropriate or legally required.

# 24. Contact Details
${org.name}
NPO Registration Number: ${org.npo}
Physical address: ${org.address}
Email: ${org.email}

# 25. Shariah Commitment
The Organisation recognises information protection as a legal and ethical responsibility. In accordance with Amanah, Adl and Sidq, it undertakes to respect dignity and confidentiality, protect entrusted information, avoid unnecessary collection or disclosure and use information only for legitimate purposes. These commitments operate alongside South African law.

# 26. Acknowledgement
Being given access to this Policy does not itself constitute consent to every form of processing. Any separate consent or authorisation required by law will be obtained separately.
`,
};

export const terms: LegalPage = {
  title: "Terms & Conditions",
  text: `
# 1. Introduction and Acceptance
These Terms & Conditions govern access to and use of the official website of ${org.name} and participation in activities, classes, programmes, services, fundraising initiatives and other activities administered by the Organisation. By using relevant website functionality, submitting a form, registering for a programme or participating in an activity governed by these Terms, you agree to comply with them and any additional activity-specific terms. If you do not agree, discontinue the relevant use. A person registering on behalf of a child or another person confirms that they have the necessary authority.

# 2. Organisational Identity
Organisation: ${org.name}
NPO Registration Number: ${org.npo}
Physical address: ${org.address}
Email: ${org.email}
Established: ${org.established}
The Organisation operates for religious, educational, charitable and community purposes. Its income and resources must be applied in accordance with its lawful objectives, founding document and South African law. NPO registration does not automatically establish PBO status, income-tax exemption or authority to issue section 18A tax-deductible receipts.

# 3. Website Access and Acceptable Use
Users must use the website lawfully and responsibly. Users may not use it for unlawful, fraudulent or deceptive purposes; attempt unauthorised access; introduce malicious code; interfere with security or operations; submit false information; impersonate another person; distribute spam or harassment; collect other users' information without authority; or misuse the Organisation's name, logo or materials. The Organisation may restrict access where reasonably necessary to protect its systems, users or legitimate interests.

# 4. General Information Only
This website provides information about the Masjid, including salaah times, services, Madrassah and education, community outreach, events, announcements and donations, for general information and community benefit. Its religious, educational and community content, including the zakaat calculator, is not legal, financial, medical or other professional advice. For specific matters, please consult a qualified professional or the Masjid committee.

# 5. Salaah Times
Salaah times on this website are a guide only. Unless the Masjid has set its own times, they are general start times for the Johannesburg area, provided by salaahtimes.co.za. Islamic dates follow South Africa's moon-sighting calendar, also from salaahtimes.co.za, and Islamic occasions are from ummahapi.com. The positions of the sun and moon in the Salaah Tracker are calculated by the website. Times may vary. Please confirm jamaat, Jumu'ah and Ramadaan times with the Masjid's notice board or announcements. To the extent permitted by law, the Organisation is not liable for reliance on the times displayed here.

# 6. Religious Activities and Masjid Services
Activities may include congregational Salaah, Jumu'ah, lectures, Qur'an study, dhikr, religious gatherings, community outreach and educational programmes. Participants must behave respectfully and observe reasonable rules concerning use of premises, conduct, safety, facilities and respect for worshippers and educators. The Organisation may regulate access where reasonably necessary for safety, security, administration or preservation of the religious environment, subject to applicable law.

# 7. Class Registration and Educational Programmes
Classes may be offered for children, youth and adults. Parents or guardians registering children must provide accurate information, emergency contacts and relevant information necessary for safety, notify the class coordinator of changes and comply with registration procedures and applicable programme arrangements.
## 7.1 Student conduct
Students are expected to respect educators and fellow students, observe reasonable classroom rules and treat facilities and materials responsibly.
## 7.2 Parent and guardian responsibilities
Parents or guardians remain responsible for children's care outside periods and arrangements during which the Organisation has expressly assumed supervision. Relevant collection, emergency and safety arrangements must be communicated.
## 7.3 Programme changes
The Organisation may reasonably adjust class schedules, educators, locations or programme arrangements and will make reasonable efforts to notify affected families of material changes.
## 7.4 Child protection
The Organisation will promote a safe and respectful learning environment and address safeguarding concerns in accordance with South African law and its safeguarding procedures. No provision limits statutory child protections.

# 8. Donations and Charitable Contributions
The Organisation accepts voluntary donations for its lawful religious, educational, operational, welfare and community-development objectives. Donations may be made by EFT/bank transfer or cash recorded through administrative processes. Donation queries may be sent to ${org.email}.
## 8.1 Voluntary nature
Unless a separate agreement states otherwise, donations are voluntary and do not create ownership, governance, investment or financial-return rights.
## 8.2 Donation records
The Organisation may record donor details, amounts, dates, payment references, allocations and information required for accounting, audit and reporting. Donors should retain proof of payment.
## 8.3 Cash donations
Cash donations may be recorded through authorised administrative procedures. Receipts or acknowledgements may be issued where practical.
## 8.4 Designated donations
Where a donation is designated for a specific project or purpose, the Organisation will take reasonable steps to administer it consistently with that designation, subject to law, its founding document and donor conditions. If the purpose becomes impossible, unlawful or impracticable, an alternative will be considered in accordance with law and relevant donor terms, with communication to donors where appropriate.
## 8.5 Mistaken or duplicate payments
A donor should promptly contact ${org.email} with proof and payment references. The Organisation will investigate and determine appropriate corrective action, taking account of banking procedures, applicable law and fund restrictions. Not every donation can be reversed or refunded.
## 8.6 Tax treatment
NPO registration does not automatically authorise section 18A receipts. Such receipts may only be issued if the Organisation has the required SARS approval and the donation qualifies under the Income Tax Act. Donors should not assume tax deductibility unless confirmed.

# 9. Designated Project Funds
The Organisation may fundraise for specific projects, such as the maintenance, improvement or development of Masjid facilities or particular community initiatives. Contributions designated for a project will be administered for the communicated project purposes, subject to law, the founding document and donor conditions. The Organisation will endeavour to record contributions, maintain financial records, apply funds to authorised expenditure, maintain oversight and provide reasonable updates. Project expenses may include materials, labour, professional services, permits, infrastructure, planning and other legitimate project costs. If the project is delayed, changed, suspended or cannot proceed, the Organisation will determine an appropriate course in accordance with law and donor restrictions. No particular completion date or outcome is guaranteed.

# 10. Financial Transparency
The Organisation will endeavour to maintain appropriate records of income, expenditure, donations and other financial activities in accordance with its legal obligations and founding document. This may include donation records, bank and accounting records, expenditure monitoring, payment authorisations and supporting documentation.

# 11. Welfare and Community Assistance
Assistance may include food, essential supplies, financial assistance, emergency relief and other authorised support, depending on available resources and programme criteria. Applicants must provide accurate information and reasonable supporting documents. Applications may be assessed according to need, resources, programme criteria and donor restrictions. An application does not create an automatic entitlement. Decisions may include approval, refusal, deferral or limitation. Welfare information will be handled confidentially and accessed only by authorised persons.

# 12. Events, Classes and Programmes
Where registration is required, participants must provide accurate information and comply with applicable requirements. The Organisation may amend dates, times, venues or content, limit attendance, postpone or cancel activities where reasonably necessary. Where a participant has paid a fee or other consideration for a specific service, cancellations, refunds or rescheduling will be handled in accordance with the relevant agreement and applicable consumer law.

# 13. Volunteers
Volunteers may assist with Masjid administration, religious and educational programmes, fundraising, welfare, events and projects. Volunteers must act honestly, follow reasonable instructions, protect confidential information, respect beneficiaries and students, use resources responsibly and comply with safety requirements. Volunteering does not automatically establish employment; however, the legal substance of an arrangement, not its label, determines whether employment legislation applies.

# 14. Masjid Premises
Users must respect the premises, equipment, furnishings and religious environment. Damage, misuse, unlawful or disruptive conduct, interference with religious activities, unauthorised use of facilities and unauthorised commercial or fundraising activity are prohibited. Reasonable facility rules and access restrictions may apply.

# 15. Photography and Recordings
Photographs, videos and recordings may identify individuals and constitute personal information. Their collection and publication will be handled under the Organisation's Privacy Policy and POPIA. Appropriate lawful bases and additional safeguards will apply, particularly for children. These Terms do not constitute blanket consent.

# 16. Intellectual Property
Unless otherwise indicated, the Organisation's name, logo, branding, original website content, graphics, publications, photographs and other original materials are owned by or lawfully used by the Organisation. Except for personal, non-commercial use, they may not be copied, reproduced, modified, distributed or commercially exploited without the Organisation's prior written permission or another lawful basis. This does not restrict statutory copyright exceptions or third-party rights.

# 17. Third-Party Links
External websites, social media (including Facebook and YouTube), financial institutions and service providers operate independently and may have separate terms and privacy practices. Users should review those terms, and follow external links at their own risk. The Organisation does not automatically endorse or accept responsibility for independent third-party content, availability or practices.

# 18. Website Availability
The Organisation endeavours to maintain a reliable website but does not guarantee uninterrupted or error-free operation. Access may be interrupted by maintenance, technical or hosting issues, connectivity, security incidents, third-party outages or circumstances beyond reasonable control. Website features may be updated, modified, suspended or discontinued where reasonably necessary.

# 19. Limitation of Liability
Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited. To the extent permitted by law, the Organisation is not responsible for losses arising solely from temporary website unavailability, third-party websites, incorrect user-supplied information, third-party misuse or events beyond reasonable control, or for indirect or consequential loss arising from use of, interruption of or reliance on information on this website. The Organisation does not exclude liability for fraud, wilful misconduct, gross negligence or any liability where exclusion would be unlawful. Statutory consumer rights remain unaffected.

# 20. Indemnity
To the extent permitted by law, users are responsible for losses or claims directly arising from their unlawful use of the website, deliberate misconduct or infringement of another person's legal rights. This does not apply to the extent loss results from the Organisation's own unlawful conduct or where an indemnity is prohibited by law.

# 21. Force Majeure
The Organisation will not be regarded as having breached these Terms solely because performance is prevented or delayed by circumstances beyond reasonable control, including natural disasters, severe weather, public emergencies, government restrictions, civil disturbances, infrastructure failures or widespread power and telecommunications interruptions. Reasonable steps will be taken to mitigate effects and resume activities where practicable.

# 22. Complaints and Disputes
Concerns may be submitted to ${org.email}. The Organisation will endeavour to acknowledge, review and respond appropriately. Islamic principles of reconciliation, fairness and justice inform dispute resolution. Where voluntarily agreed, mediation may be considered. Nothing prevents a person from exercising statutory rights, approaching a regulator or seeking relief from a competent South African court.

# 23. Shariah Principles
The Organisation seeks to act in accordance with Amanah (trust), Sidq (truthfulness), Adl (justice), Ihsan (excellence) and Hifz al-Maal (protection of wealth). Donations, resources and confidential information must be handled responsibly. These principles guide ethical and religious conduct and supplement South African law. Mandatory South African legislation prevails where an internal practice conflicts with it.

# 24. Privacy
Personal information is governed by the Organisation's separate Privacy Policy and POPIA. Acknowledging these Terms does not replace any separate consent or authorisation required by law.

# 25. Changes
The Organisation may update these Terms to reflect legal, operational, programme or website changes. The current version and effective date will be published on the website. Material changes will be communicated where appropriate or legally required. Continued use of the website after a change means you accept the updated Terms. Changes do not retrospectively remove accrued rights or override mandatory protections.

# 26. Severability
If a provision is unlawful, invalid or unenforceable, it will be severed or limited to the extent necessary and the remaining lawful provisions will continue.

# 27. Governing Law
These Terms are governed by South African law. Disputes are subject to the competent courts of South Africa, subject to applicable jurisdictional rules and statutory rights.

# 28. Contact
${org.name}
NPO Registration Number: ${org.npo}
${org.address}
${org.email}

# 29. Acknowledgement
By accessing the website, submitting a registration form or participating in an activity governed by these Terms, you acknowledge that you have had an opportunity to review them. Any separate class, welfare, event, volunteer or donation agreement must be read together with these Terms. Nothing waives rights that cannot lawfully be waived under South African law.
`,
};

export const popia: LegalPage = {
  title: "POPIA Compliance Policy",
  text: `
# 1. Purpose
This Policy establishes the internal principles, responsibilities, procedures and safeguards for processing personal information by ${org.name} (“the Organisation”). NPO registration number: ${org.npo}. This Policy applies to website, physical, religious, educational, fundraising, welfare, volunteer and administrative activities. It is intended to support compliance; adoption of a policy alone does not establish compliance.

# 2. Organisational Scope
This Policy applies to office-bearers, administrators, educators, employees, volunteers, contractors and operators who process information on behalf of the Organisation. The Masjid and its NPO activities are one organisation.

# 3. Legislative Framework
The principal framework is POPIA 4 of 2013 and its Regulations, PAIA 2 of 2000, the Constitution, the Nonprofit Organisations Act 71 of 1997, the Children's Act 38 of 2005 and other applicable laws. Regulatory guidance and lawful directions of the Information Regulator must be considered.

# 4. Eight Conditions for Lawful Processing
The Organisation adopts the eight POPIA conditions:
## 4.1 Accountability
The Organisation is responsible for compliance and must implement appropriate policies, procedures and oversight.
## 4.2 Processing limitation
Information must be processed lawfully, fairly and reasonably, be adequate and relevant, and not excessive. A lawful basis must exist.
## 4.3 Purpose specification
Information must be collected for specific, explicitly defined and lawful purposes, and individuals must be informed as required.
## 4.4 Further processing limitation
Further use must be compatible with the original purpose or otherwise authorised by POPIA.
## 4.5 Information quality
Reasonable steps must be taken to maintain information that is complete, accurate, not misleading and updated where necessary.
## 4.6 Openness
Individuals must receive applicable notices about the responsible party, purposes, categories, recipients and rights.
## 4.7 Security safeguards
Reasonable technical and organisational measures must protect confidentiality, integrity and availability.
## 4.8 Data subject participation
Individuals must be able to exercise applicable rights of access, correction, objection and deletion.

# 5. Information Categories
The Organisation may process identification and contact details; religious and community participation information; donor and financial records; student and parent information; welfare and beneficiary information; volunteer, employee and supplier records; and website technical information. The specific categories must be limited to those actually needed for each purpose.

# 6. Special Personal Information
Special personal information includes religious beliefs, health, race or ethnic origin, political persuasion, trade union membership, sex life, biometric information and certain criminal behaviour information. Religious information may be processed only where an authorisation under sections 26–33 of POPIA or another lawful basis applies. Section 28's religious-body authorisation is subject to statutory conditions and is not a blanket exemption. Access must be restricted and safeguards applied.

# 7. Children's Information
A child is under 18 for POPIA purposes. Processing must be authorised under section 35 or another applicable provision. Where consent of a competent person is required, it must be obtained. Student records, attendance, emergency information and educational information must be access-controlled. Photographs and recordings require an appropriate lawful basis and additional safeguards. The Children's Act and other child-protection duties remain applicable.

# 8. Collection and Consent
Information may be collected through contact, class registration, donation, event, welfare and volunteer forms, physical records and direct communications. Notices must explain the purpose and other information required by POPIA. Consent must be voluntary, specific and informed where relied upon. General acknowledgement is not a substitute for specific consent where required.

# 9. Internal Access Control
Access must be based on role and legitimate need:
- Management and office-bearers: governance and administration records needed for their duties.
- Class educators and coordinators: student records needed for education, communication and safety.
- Finance administrators: donation and accounting information needed for financial duties.
- Welfare administrators: beneficiary information needed for assessment and assistance.
- Volunteers: no access unless specifically authorised and necessary.
All authorised persons must maintain confidentiality, use information only for authorised purposes, secure records and report suspected incidents. Confidentiality continues after the role ends.

# 10. Security Safeguards
The Organisation will implement safeguards proportionate to risk, which may include locked storage, restricted office access, password protection, access permissions, secure backups, system updates, malware protection, secure communications, confidentiality undertakings, access reviews and secure disposal. Personal devices and messaging channels must not be used for sensitive records unless authorised and appropriately protected.

# 11. Operators and Third Parties
Where an operator processes information on behalf of the Organisation, the Organisation must comply with section 21 of POPIA, including an appropriate written contract requiring confidentiality and security safeguards. Operators must notify the Organisation immediately if they have reasonable grounds to believe information was accessed or acquired by an unauthorised person. The Organisation remains responsible for its statutory duties as responsible party.

# 12. Cross-Border Transfers
Transfers outside South Africa must comply with section 72 of POPIA. Before using a foreign hosting, cloud, email or other provider, the Organisation must establish an applicable statutory condition and use appropriate safeguards where required.

# 13. Retention and Destruction
Retention periods must be determined by purpose and applicable law, including accounting, audit, employment, educational, welfare, regulatory and legal-claim requirements. Information must not be kept indefinitely. When no longer required, it must be securely destroyed, deleted or de-identified, subject to lawful archival and backup requirements.

# 14. Data Subject Requests
Requests may include access, correction, deletion where legally permissible, objection or withdrawal of consent where applicable. Requests should be sent to ${org.email} and include sufficient details to identify the requester, the record and the requested action. Identity may be verified. Requests must be handled within applicable statutory procedures and timeframes. A refusal must be communicated with reasons and information about available remedies. PAIA may govern formal access-to-record requests.

# 15. Security Compromise Response
Any staff member, office-bearer, educator, volunteer or operator who becomes aware of a suspected compromise must report it immediately to the Information Officer. The Organisation must investigate, contain, preserve relevant evidence, assess affected data and people, mitigate harm, record the incident and take corrective action. Under section 22 of POPIA, the responsible party must notify the Information Regulator and affected data subjects as soon as reasonably possible after discovery, subject to statutory provisions and lawful directions. Do not delay notification merely because the incident is believed to be low risk. Operators must notify the Organisation immediately.

# 16. Information Officer
The Organisation must appoint and register an Information Officer in accordance with POPIA and applicable regulations. The Officer oversees compliance, requests, awareness, regulator liaison, incident coordination, PAIA arrangements and privacy procedures. Deputy Information Officers may be designated and registered where appropriate.
Name: To be confirmed.
Email: ${org.email}.
Address: ${org.address}

# 17. PAIA and Record Access
The Organisation will maintain a PAIA Manual and procedures for access requests under PAIA. This Policy is not a substitute for the PAIA Manual. Access may be refused only on a ground permitted by PAIA, including applicable privacy, confidentiality, privilege or other protected-interest grounds.

# 18. Donor and Financial Records
Donor information must be accessed only by authorised persons and used for legitimate donation, financial, accounting, audit and reporting purposes. Cash and EFT records must be handled through authorised procedures. Information about designated project funds must be protected and retained according to applicable requirements and donor restrictions.

# 19. Class and Student Records
Student registration, attendance, educational, parent/guardian, emergency and relevant medical information must be limited to what is necessary, securely stored and accessed only by authorised persons. Information must not be disclosed to unauthorised individuals.

# 20. Welfare Records
Welfare applications may contain sensitive financial, household or health information. Collection must be limited to assessment and administration needs. Access must be restricted to authorised welfare personnel. Beneficiary identities and circumstances must not be disclosed publicly without an appropriate lawful basis.

# 21. Direct Marketing
Electronic direct marketing must comply with section 69 of POPIA. Prior consent must be obtained where required. Objections and unsubscribe requests must be respected. Essential administrative communications may continue where another lawful basis exists.

# 22. Photography and Recordings
Identifiable images, videos and recordings may be personal information. An appropriate lawful basis must exist for collection, use and publication. Additional safeguards apply to children and classes involving children.

# 23. Monitoring and Review
The Organisation should periodically review collection practices, access rights, operator agreements, security safeguards, retention, complaints, incidents and training. Material changes in law or operations should trigger review.

# 24. Training and Awareness
People with access to personal information should receive guidance on POPIA, confidentiality, secure handling, children’s information, donor privacy, welfare records, incident reporting and data-subject requests.

# 25. Complaints
Complaints may be sent to ${org.email}. Individuals may also approach the Information Regulator at https://inforegulator.org.za/ through its official channels.

# 26. Shariah Principles
Amanah (trust), Sidq (truthfulness), Adl (justice), Hifz al-Maal (protection of wealth), Hurmat al-Khususiyyah (respect for privacy) and Ihsan (excellence) inform the Organisation's ethical approach. They supplement, and do not replace, statutory obligations.

# 27. Non-Compliance
Unauthorised access, use or disclosure may result in removal of access, corrective action, disciplinary action where applicable, review of volunteer or service arrangements or referral to authorities where required. Nothing limits statutory rights or remedies.

# 28. Amendments
The Policy may be amended to reflect changes in law, regulatory requirements, organisational activities, technology or security arrangements. The current version should be published with its approval and review dates.

# 29. Organisational Commitment
The Organisation undertakes to respect the privacy, dignity and rights of individuals and to protect personal information through lawful conduct, accountability, appropriate safeguards and continuous improvement, guided by South African law and the principles of Amanah, Adl, Sidq and Ihsan.
`,
};

export const paia: LegalPage = {
  title: "PAIA Manual",
  text: `
# 1. Purpose of this Manual
This Manual is prepared for ${org.name} (“the Organisation”) to assist members of the public in understanding the records held by the Organisation and the procedure for requesting access under the Promotion of Access to Information Act 2 of 2000 (PAIA), as amended. It also describes relevant personal-information processing in accordance with POPIA. Access is not automatic: records may be withheld where PAIA permits or requires refusal.

# 2. Organisational Details
Operating name: ${org.name}
NPO Registration Number: ${org.npo}
Physical address: ${org.address}
General email: ${org.email}
The Masjid and its NPO activities operate as one organisation.

# 3. Information Officer
The head of a private body is responsible for PAIA compliance. The Information Officer and any duly designated Deputy Information Officer(s) must be appointed and registered as required by PAIA/POPIA and the applicable Regulations.
Information Officer name: To be confirmed.
Position: Information Officer / Head of the private body, as applicable.
Email for requests: ${org.email}
Physical address: ${org.address}

# 4. Guide on How to Use PAIA
The Information Regulator has published a Guide on how to use PAIA, including information about rights, request procedures and remedies. The Guide is available through the Regulator's PAIA page:
https://inforegulator.org.za/paia/
The Guide is available in the official languages and in Braille. A requester may consult the Regulator's website or contact the Regulator for assistance.

# 5. Purposes for Which the Organisation Processes Personal Information
The Organisation may process personal information for:
- Masjid and religious administration;
- Class enrolment, education, attendance and student safety;
- Donor administration, donation acknowledgements and financial records;
- Fundraising and designated project funds;
- Welfare and charitable assistance assessments;
- Event and programme registration;
- Volunteer and employee administration;
- Responding to enquiries and complaints;
- Legal, regulatory, accounting and audit obligations;
- Website operation, security and communication.
Special personal information, including religious beliefs and health information, may be processed only where an applicable authorisation under POPIA exists. Children's information is subject to the additional requirements of POPIA and other child-protection laws.

# 6. Categories of Data Subjects and Information
## 6.1 Congregants and community members
Names, contact details, enquiries and, where lawfully authorised, religious programme participation or association information.
## 6.2 Donors
Names and contact details, donation amounts, dates, payment references, allocation preferences and accounting records.
## 6.3 Students and parents/guardians
Student names, dates of birth, enrolment, attendance, educational records, parent/guardian details, emergency contacts and necessary safety information.
## 6.4 Welfare applicants and beneficiaries
Contact details, household circumstances, financial hardship information, supporting documents and relevant health information where necessary.
## 6.5 Employees, volunteers and service providers
Identification and contact details, qualifications, references where appropriate, role, contractual, payment and administrative information.
## 6.6 Website users
Contact-form information and technical information such as IP address, browser, device and website interaction data, depending on website configuration.

# 7. Categories of Records Held
The Organisation may hold the following categories of records, subject to whether they are created or retained in practice:
## 7.1 Governance and organisational records
Founding document/constitution, NPO registration records, governance policies, minutes, resolutions, office-bearer records, delegations and organisational correspondence.
## 7.2 Financial and donation records
Budgets, accounting records, bank statements, donation registers, EFT confirmations, cash-receipt records, invoices, expenditure approvals, audit or financial statements and project-fund records.
## 7.3 Class and educational records
Registration forms, attendance registers, class lists, parent communications, educational progress records and relevant safeguarding or emergency records.
## 7.4 Welfare and charitable records
Applications, supporting documents, assessment records, approvals, assistance records and correspondence.
## 7.5 Human resources and volunteer records
Applications, role descriptions, agreements, qualifications, references where lawfully obtained, attendance, training and relevant payment or reimbursement records.
## 7.6 Events and programme records
Event plans, registrations, attendance lists, communications, venue arrangements, photographs and recordings where lawfully obtained.
## 7.7 Contracts and supplier records
Supplier details, service agreements, quotations, invoices, correspondence and operator agreements.
## 7.8 Website and communications records
Contact-form submissions, website administration records, email correspondence, technical logs and records generated by website services.
## 7.9 Legal and compliance records
PAIA requests, POPIA requests, complaints, incident records, regulator correspondence, legal advice and compliance documentation.
This is a description of categories, not a confirmation that every listed record exists. Records may be held in paper or electronic form.

# 8. Records Automatically Available
The Organisation may make certain information available without a formal PAIA request, such as:
- Public website content;
- Public notices, event information and programme announcements;
- Published policies and forms;
- Public fundraising information;
- Public contact details and directions;
- Public reports or summaries that the Organisation has approved for publication.
Availability may be limited to protect personal information, confidential information, safety or other legally protected interests.

# 9. Requesting Access to Records
A requester seeking access to a record of the Organisation must use the current prescribed PAIA request form for a private body (currently Form 2 under the PAIA Regulations), available from the Information Regulator's website. The request should be submitted to the Information Officer at ${org.email} or delivered to the physical address above.
A request should:
1. Identify the record or provide sufficient detail to enable it to be identified.
2. Identify the requester and provide contact details.
3. State the form of access required.
4. Explain the right the requester seeks to exercise or protect and why the record is required for that purpose, where required by section 50.
5. Include proof of authority where the requester acts for another person.
6. Include the prescribed request fee where applicable, after the requester is notified.
The Organisation may ask for clarification where a request is unclear. Requests will be processed within the statutory timeframes, subject to any lawful extension or other provision of PAIA.

# 10. Grounds for Refusal or Partial Access
The Organisation will assess each request individually. Access may be refused or limited only where PAIA permits or requires it. Relevant grounds may include:
- Protection of another person's personal information and unreasonable disclosure of privacy;
- Protection of confidential commercial or financial information;
- Protection of confidential information supplied by a third party;
- Privileged records protected from production in legal proceedings;
- Records whose disclosure would endanger an individual's life or physical safety;
- Protection of research information, where applicable;
- Manifestly frivolous or vexatious requests or substantial and unreasonable diversion of resources, where the Act permits;
- Other mandatory or discretionary grounds in PAIA.
Where reasonably possible, access may be granted to the portion of a record that can be separated from information that must be withheld. The Organisation will provide the prescribed notice of the outcome and reasons.

# 11. Fees
PAIA permits prescribed fees in certain circumstances. Any request fee, access fee, search/reproduction fee or deposit will be determined strictly in accordance with the current PAIA Regulations and applicable fee schedule. The Organisation will notify the requester of fees and payment arrangements before requiring payment. No fee will be invented or charged outside the applicable legal framework. The Information Regulator's website provides current forms and fee information.

# 12. Remedies if Access Is Refused
A requester who is dissatisfied with a decision of the head of the private body may exercise the remedies available under PAIA, including lodging a complaint with the Information Regulator and/or applying to a competent court, subject to the Act's procedural requirements and time limits. The requester should consult the current PAIA Guide and applicable regulations.

# 13. POPIA: Personal Information Processing
The Organisation processes personal information for the purposes set out in section 5 of this Manual. Categories of data subjects and information are described in section 6. Recipients may include authorised administrators, educators, financial institutions, auditors, accountants, legal advisers, website and IT operators, regulators and law-enforcement bodies where legally permitted or required. Operators processing information on the Organisation's behalf must be subject to appropriate written security and confidentiality obligations.

# 14. Cross-Border Transfers
Some email, hosting, cloud or digital service providers may process information outside South Africa. Any cross-border transfer must comply with section 72 of POPIA.

# 15. Security Safeguards
The Organisation will take reasonable technical and organisational steps to protect personal information, including access restrictions, secure storage, password controls, backups, confidentiality obligations, secure disposal and operator agreements. A security compromise will be managed under section 22 of POPIA, including notification to the Information Regulator and affected data subjects as soon as reasonably possible, subject to the Act.

# 16. Availability of this Manual
This Manual should be made available on the Organisation's official website and for inspection at its principal place of business during normal business hours. A copy may be requested by email at ${org.email}. Any charge for a printed copy must be reasonable and consistent with PAIA and applicable regulations.

# 17. Information Regulator Contact
Information Regulator of South Africa
Website: https://inforegulator.org.za/
PAIA information and forms: https://inforegulator.org.za/paia/

# 18. Updating this Manual
The Organisation will review this Manual when its contact details, records, services, processing activities, legal status or applicable law materially change, and otherwise periodically. The current version and revision date should be shown on the website.
`,
};
