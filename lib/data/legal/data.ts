// src/data/legal/end-user-policy.ts

import { type LegalPageData } from '@/types/legal' // Adjust path

// developer privacy
export const developerPolicyData: LegalPageData = {
	pageTagline: 'developer policy',
	pageId: 'developer-policy',
	pageTitle: 'Developer Policy',
	documentTitle: 'Guidelines That Govern Our Relationship With Our Partners.',
	effectiveDate: 'January, 2020',
	sections: [
		{
			id: 'overview',
			title: 'Overview',
			content: [
				{
					type: 'paragraph',
					content:
						"This Developer Policy ('Policy') shall stipulate rules and guidelines that govern access to or use by a Developers ('you' or 'your') of the Okra products API, websites ('Site'), related tools, and other services ( 'our Service(s)') provided by Okra. Any violation of this Policy may result in the suspension or termination of your access to the Service and/or access to end-users' personal and financial information (`End-User Data`).",
				},
				{
					type: 'paragraph',
					content:
						'By accessing and using the Service, you agree to comply with all the terms of this Policy. This Policy will apply each time you access or use the Service. If you are agreeing to the terms of this Policy on behalf of an organisation or entity, you represent and warrant that you are so authorised to agree on behalf of that organisation or entity. This Policy is important; please read it carefully.',
				},
			],
		},
		{
			id: 'registration',
			title: 'Registration',
			content: [
				{
					type: 'paragraph',
					content:
						"To enroll for the Service, a Developer must create an account ('Account') by registering on Okra's Site and providing true, accurate, and complete information about yourself and your use of the Service. A Developer shall be deemed by Okra to have honestly represented its identity or in any information that it may provide for its Account, and to keep the Account information up to date at all times.",
				},
			],
		},
		{
			id: 'lawful-use-and-compliance-with-applicable-laws',
			title: 'Lawful use and compliance with applicable laws',
			content: [
				{
					type: 'paragraph',
					content:
						'In relation to the use of the Service, the Developer undertakes to abide by all applicable local, state, national, and international laws and regulations. The Developer assumes sole responsibility for itself and agents in ensuring that its use of the Service is in compliance with all laws and regulations applicable in this regard.',
				},
				{
					type: 'paragraph',
					content:
						"The Developer undertakes to conspicuously seek the consent of the end-user in using Okra to connect their financial accounts on their application or service. The Developer agrees to keep accurate records of every end user's consent in this regard. The developer also undertakes to inform Okra of all end users who have revoked or intend to revoke all such consent earlier given.",
				},
				{
					type: 'list',
					items: [
						'Account balance, including current and available balance;',
						'Credit accounts, including statement due dates and balances owed, payment amounts and dates, transaction history, and interest rate;',
						'Information about the account owner(s), including name, email address, phone number, and address information; and',
						'Information about loan accounts, including due dates, moratorium periods, balances, payment amounts and dates, interest rate, loan type, payment plan, and terms;',
						'Information about investment accounts, including identifying details about assets, quantity, and cost basis;',
						'Information about the account owner(s), including name, email address, phone number, and address information; and',
						'Information about account transactions, including amount, date, type, quantity, price, involved securities, and a description of the transaction.',
						'The data collected from your financial accounts includes information from all your sub-accounts accessible through a single set of account credentials',
					],
				},
			],
		},
		{
			id: 'how-we-get-your0information',
			title: 'How We Get Your Information',
			content: [
				{
					type: 'paragraph',
					content: [
						{
							type: 'text',
							value:
								'For any of such request in pursuance of such rights, please email us here at ',
						},
						{
							type: 'link',
							value: 'legal@okra.ng',
							href: 'mailto:legal@okra.ng',
						},
						{ type: 'text', value: '.' },
					],
				},
				{
					type: 'paragraph',
					content: [
						{
							type: 'text',
							value:
								'If you object to the processing of your personal information... Please email us at ',
						},
						{
							type: 'link',
							value: 'privacy@okra.ng',
							href: 'mailto:privacy@okra.ng',
						},
						{ type: 'text', value: '.' },
					],
				},
			],
		},
		// ... add all other sections here to get full type safety
	],
}

// privacy policy
export const privacyPolicyData: LegalPageData = {
	pageTagline: 'privacy policy',
	pageId: 'privacy-policy',
	pageTitle: 'Privacy Policy',
	documentTitle: 'We’re committed to protecting your data.',
	subtitle: 'How we handle data and privacy with our partners.',
	effectiveDate: 'January, 2020',
	sections: [
		{
			id: 'overview',
			title: 'Overview',
			content: [
				{
					type: 'paragraph',
					content:
						'This Privacy Statement explains the ways Okra collects, uses, and shares personal information about a Visitor or Developer (“you”) in connection with your access to or use of Okra’s websites and our products and services (collectively, “Services”), and in connection with any other information We (“Okra”) collect when you interact with us.',
				},
				{
					type: 'paragraph',
					content:
						'Okra values your privacy and cares about the way in which your personal information is treated. As such, we are committed to safeguarding the privacy of the personal information that is provided to us or collected by us during the course of our business, as well as the personal information we receive from visitors to our website.',
				},
			],
		},
		{
			id: 'type-of-Data-we-collect',
			title: 'Type of Data we collect',
			content: [
				{
					type: 'paragraph',
					content:
						'Okra collects the information you directly provide, such as the information you share when you create a developer account, update your profile, fill out our contact forms, sign up for our emails, request customer support, enroll in billing, execute a services agreement, complete a compliance questionnaire, or otherwise communicate with us. The types of information we collect from you include full name, email address, company name, RC Number, address, phone number, driver’s license, date of birth, taxpayer identification number, and any other information you choose to provide.',
				},
			],
		},
		{
			id: 'lawful-use-and-compliance-with-applicable-laws',
			title: 'Lawful use and compliance with applicable laws',
			content: [
				{
					type: 'paragraph',
					content:
						'In relation to the use of the Service, the Developer undertakes to abide by all applicable local, state, national, and international laws and regulations. The Developer assumes sole responsibility for itself and agents in ensuring that its use of the Service is in compliance with all laws and regulations applicable in this regard.',
				},
				{
					type: 'paragraph',
					content:
						"The Developer undertakes to conspicuously seek the consent of the end-user in using Okra to connect their financial accounts on their application or service. The Developer agrees to keep accurate records of every end user's consent in this regard. The developer also undertakes to inform Okra of all end users who have revoked or intend to revoke all such consent earlier given.",
				},
				{
					type: 'list',
					items: [
						'Account balance, including current and available balance;',
						'Credit accounts, including statement due dates and balances owed, payment amounts and dates, transaction history, and interest rate;',
						'Information about the account owner(s), including name, email address, phone number, and address information; and',
						'Information about loan accounts, including due dates, moratorium periods, balances, payment amounts and dates, interest rate, loan type, payment plan, and terms;',
						'Information about investment accounts, including identifying details about assets, quantity, and cost basis;',
						'Information about the account owner(s), including name, email address, phone number, and address information; and',
						'Information about account transactions, including amount, date, type, quantity, price, involved securities, and a description of the transaction.',
						'The data collected from your financial accounts includes information from all your sub-accounts accessible through a single set of account credentials',
					],
				},
			],
		},
		{
			id: 'how-we-get-your0information',
			title: 'How We Get Your Information',
			content: [
				{
					type: 'paragraph',
					content: [
						{
							type: 'text',
							value:
								'For any of such request in pursuance of such rights, please email us here at ',
						},
						{
							type: 'link',
							value: 'legal@okra.ng',
							href: 'mailto:legal@okra.ng',
						},
						{ type: 'text', value: '.' },
					],
				},
				{
					type: 'paragraph',
					content: [
						{
							type: 'text',
							value:
								'If you object to the processing of your personal information... Please email us at ',
						},
						{
							type: 'link',
							value: 'privacy@okra.ng',
							href: 'mailto:privacy@okra.ng',
						},
						{ type: 'text', value: '.' },
					],
				},
			],
		},
		// ... add all other sections here to get full type safety
	],
}

// okar ims policy
export const okraIMSPolicyData: LegalPageData = {
	pageTagline: 'okra integrated management system',
	pageId: 'okra-ims',
	pageTitle: 'Okra IMS',
	documentTitle:
		'To meet and surpass the expectations of its stakeholders, comply with all relevant regulations and industry requirements.',
	subtitle:
		'Okra is committed to maintaining and improving information security, business continuity and service management processes by adopting an integrated management system',
	description:
		'This provides a framework for integration of the ISO 27001:2022, ISO 22301:2019 and ISO 20000:2018 standards.',
	sections: [
		{
			id: 'overview',
			title: 'Overview',
			content: [
				{
					type: 'paragraph',
					content: 'Objective 1',
				},
				{
					type: 'paragraph',
					content:
						'To ensure uninterrupted availability of all key business resources required to support essential (or critical) business activities.',
				},
				{
					type: 'paragraph',
					content: 'Objective 2',
				},
				{
					type: 'paragraph',
					content:
						'Reduce number of business continuity high priority risks on OKRA TECHNOLOGIES LIMITED’s risk register.',
				},
				{
					type: 'paragraph',
                    content: 'Objective 3',                    
                },
                {                   
					type: 'paragraph',
                    content: 'Provide for an orderly and expedited recovery/continuity of critical business processes after a disruptive incident within 6 hours.',                    
                }, 
                {                   
					type: 'paragraph',
                    content: 'Objective 4',                    
                }, 
                 {                   
					type: 'paragraph',
                    content: 'Provide training in business continuity for key resources.',                    
				},
			],
        },        
		// ... add all other sections here to get full type safety
	],
}

// cookies policy
export const cookiesPolicyData: LegalPageData = {
	pageTagline: 'cookies policy',
	pageId: 'cookies-policy',
	pageTitle: 'Cookies Policy',
	documentTitle: "How we handle your cookies at Okra Kitchen.",
	effectiveDate: 'January, 2020',
	sections: [
		{
			id: 'introduction',
			title: 'Introduction',
			content: [
				{
					type: 'paragraph',
					content:
						'This Cookie Policy ("this Policy") explains how Okra and our affiliates (collectively, "we", "our", or "us"), and trusted third parties, use cookies on our websites and other services (collectively the "Services"), as well as your choices related to those cookies. Please review this Policy to learn more about the types of cookies we use, why we use them, and how you can control or limit the use of cookies. Okra\'s use of "you and your" in this Policy shall admit Entities, Customers, and Visitors using the Okra platform.',
				},				
			],
		},
		{
			id: 'what-are-cookies?',
			title: 'What Are Cookies?',
			content: [
				{
					type: 'paragraph',
					content:
						"Cookies are small data files stored on your browser or device. They can be in the form of session cookies (which expire once you close your web browser) or persistent cookies (which stay on your browser for a set period of time or until you delete them).",
                },
				{
					type: 'paragraph',
					content:
						'Cookies may be served by the entity that operates the website you are visiting ("first-party cookies") or by other companies or entities ("third-party cookies"). For instance, we may use first-party cookies to remember your settings and preferences, such as language and location. We may also integrate third-party analytics cookies, like Google Analytics, onto our platform to help us understand how you are using our websites so that we can improve them.',
				},
			],
		},				
		// ... add all other sections here to get full type safety
	],
}

// end user agreement
export const endUserAgreementData: LegalPageData = {
	pageTagline: 'end user agreement',
	pageId: 'end-privacy-policy',
	pageTitle: 'End User Agreement',
	documentTitle: "Terms and Conditions that Apply to Okra's End-Users",
	effectiveDate: 'January, 2020',
	sections: [
		{
			id: 'background',
			title: 'Background',
			content: [
				{
					type: 'paragraph',
					content:
						'Okra seeks to provide innovators/businesses/government or its agencies with one-stop access to the financial systems/data. Okra’s proprietary software provides an easy way for End-User (“you”) to connect your bank account(s) and other financial accounts to fintech or any other financial service solutions that can help you do things like save for retirement, manage your spending, streamline credit applications, transfer money or provide easier access to KYC information required in order to be connected to the afore mentioned services etc.',
                },		
                {
					type: 'paragraph',
					content:
						'These software applications/solutions are built and provided by our business customers (“Developers”), and powered by Okra. We have collected, translated and standardised high-quality, usable financial account data that enables our developers to focus on building experiences that benefit you.',
				},		
			],
		},
		{
			id: 'your-consent',
			title: 'Your Consent',
			content: [
				{
					type: 'paragraph',
					content:
						"Okra shall only access/collect/display/process your financial information from your Financial Account(s) within the Okra dashboard and transmits such information to an Application Provider (“Developer”) that you have expressly authorised to access your information through/using Okra service. Please refer to the End-User Agreement for more information.",
                },
				{
					type: 'paragraph',
					content:
						'Cookies may be served by the entity that operates the website you are visiting ("first-party cookies") or by other companies or entities ("third-party cookies"). For instance, we may use first-party cookies to remember your settings and preferences, such as language and location. We may also integrate third-party analytics cookies, like Google Analytics, onto our platform to help us understand how you are using our websites so that we can improve them.',
				},
			],
		},				
		// ... add all other sections here to get full type safety
	],
}

// end-user privacy policy data
export const endUserPrivacyPolicyData: LegalPageData = {
	pageTagline: 'end user privacy policy',
	pageId: 'end-user-privacy-policy',
	pageTitle: 'End User Privacy Policy',
	documentTitle: "Terms And Conditions That Apply To Okra's End-Users",
	effectiveDate: 'January, 2020',
	sections: [
		{
			id: 'background',
			title: 'Background',
			content: [
				{
					type: 'paragraph',
					content:
						"Okra seeks to provide innovators/businesses/government or its agencies with one-stop access to the financial systems/data. Okra's proprietary software provides an easy way for End-User (“you”) to connect your bank account(s) and other financial accounts to fintech or any other financial service solutions that can help you do things like save for retirement, manage your spending, streamline credit applications, transfer money or provide easier access to KYC information required in order to be connected to the afore mentioned services etc.",
				},
				{
					type: 'paragraph',
					content:
						'These software applications/solutions are built and provided by our business customers (“Developers”), and powered by Okra. We have collected, translated and standardised high-quality, usable financial account data that enables our developers to focus on building experiences that benefit you',
				},
			],
		},
		{
			id: 'your consent',
			title: 'Your Consent',
			content: [
				{
					type: 'paragraph',
					content:
						'Okra shall only access/collect/display/process your financial information from your Financial Account(s) within the Okra dashboard and transmits such information to an Application Provider (“Developer”) that you have expressly authorised to access your information through/using Okra service. Please refer to the End-User Agreement for more information.',
				},
			],
		},
		{
			id: 'information-we-process',
			title: 'Information We Process',
			content: [
				{
					type: 'paragraph',
					content:
						'The information Okra receives from the financial institutions and other financial service providers that maintain your financial accounts varies depending on the specific Okra tools developers use to run their applications, as well as the information made available by those institutions and providers. But, in general, we collect the following types of information from your financial institutions and other financial service providers:',
				},
				{
					type: 'paragraph',
					content:
						'The information Okra receives from the financial institutions and other financial service providers that maintain your financial accounts varies depending on the specific Okra tools developers use to run their applications, as well as the information made available by those institutions and providers. But, in general, we collect the following types of information from your financial institutions and other financial service providers:',
				},
				{
					type: 'list',
					items: [
						'Account balance, including current and available balance;',
						'Credit accounts, including statement due dates and balances owed, payment amounts and dates, transaction history, and interest rate;',
						'Information about the account owner(s), including name, email address, phone number, and address information; and',
						'Information about loan accounts, including due dates, moratorium periods, balances, payment amounts and dates, interest rate, loan type, payment plan, and terms;',
						'Information about investment accounts, including identifying details about assets, quantity, and cost basis;',
						'Information about the account owner(s), including name, email address, phone number, and address information; and',
						'Information about account transactions, including amount, date, type, quantity, price, involved securities, and a description of the transaction.',
						'The data collected from your financial accounts includes information from all your sub-accounts accessible through a single set of account credentials',
					],
				},
			],
		},
		{
			id: 'how-we-get-your0information',
			title: 'How We Get Your Information',
			content: [
				{
					type: 'paragraph',
					content: [
						{
							type: 'text',
							value:
								'For any of such request in pursuance of such rights, please email us here at ',
						},
						{
							type: 'link',
							value: 'legal@okra.ng',
							href: 'mailto:legal@okra.ng',
						},
						{ type: 'text', value: '.' },
					],
				},
				{
					type: 'paragraph',
					content: [
						{
							type: 'text',
							value:
								'If you object to the processing of your personal information... Please email us at ',
						},
						{
							type: 'link',
							value: 'privacy@okra.ng',
							href: 'mailto:privacy@okra.ng',
						},
						{ type: 'text', value: '.' },
					],
				},
			],
		},
		// ... add all other sections here to get full type safety
	],
}
