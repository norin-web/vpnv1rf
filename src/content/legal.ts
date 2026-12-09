export type LegalBlock = {type:"heading"|"paragraph";text:string}|{type:"list";items:string[]};
export const legal: Record<"terms"|"privacy",{title:string;blocks:LegalBlock[]}> = {
  "terms": {
    "title": "TERMS OF USE",
    "blocks": [
      {
        "type": "paragraph",
        "text": "These Terms of Use (“Terms”) govern your access to and use of Thanos VPN | Private Internet (the “App”) and the services and functionality made available through the App. By downloading, accessing, or using the App, you agree to these Terms. If you do not agree with these Terms, do not use the App."
      },
      {
        "type": "heading",
        "text": "1. SERVICE DESCRIPTION"
      },
      {
        "type": "paragraph",
        "text": "The App provides virtual private network (“VPN”) functionality designed to help protect your internet connection and improve privacy when accessing online services."
      },
      {
        "type": "paragraph",
        "text": "Depending on availability and your device configuration, the App may allow you to:"
      },
      {
        "type": "list",
        "items": [
          "establish a VPN connection;",
          "connect to available VPN server locations;",
          "encrypt network traffic transmitted through the VPN connection;",
          "use VPN protection on public or other networks;",
          "view basic connection and detected country information; and",
          "use local ad-blocking functionality."
        ]
      },
      {
        "type": "paragraph",
        "text": "The App does not include a built-in web browser."
      },
      {
        "type": "heading",
        "text": "2. VPN FUNCTIONALITY"
      },
      {
        "type": "paragraph",
        "text": "The VPN service is operated using infrastructure maintained for the App. When you activate the VPN, your device routes applicable network traffic through the VPN infrastructure."
      },
      {
        "type": "paragraph",
        "text": "The App uses Apple's Network Extension functionality and requires permission to add and manage a VPN configuration on your device. Certain functionality may not operate unless you grant the required system permission."
      },
      {
        "type": "paragraph",
        "text": "We do not guarantee that any particular VPN server, location, connection speed, website, streaming service, or other online service will always be available or accessible."
      },
      {
        "type": "heading",
        "text": "3. PRIVACY AND VPN ACTIVITY"
      },
      {
        "type": "paragraph",
        "text": "We are committed to providing the VPN service without maintaining records of your browsing activity."
      },
      {
        "type": "paragraph",
        "text": "We do not store logs of:"
      },
      {
        "type": "list",
        "items": [
          "websites you visit;",
          "your browsing history;",
          "DNS requests;",
          "VPN connection timestamps;",
          "selected VPN servers;",
          "traffic volume associated with your VPN activity; or",
          "the content of your internet communications."
        ]
      },
      {
        "type": "paragraph",
        "text": "We also do not maintain user accounts or require registration to use the App."
      },
      {
        "type": "paragraph",
        "text": "Additional information about our privacy practices is provided in our Privacy Policy."
      },
      {
        "type": "heading",
        "text": "4. AD BLOCKING"
      },
      {
        "type": "paragraph",
        "text": "The App may provide functionality intended to reduce certain advertisements or other network content. This functionality operates locally on your device."
      },
      {
        "type": "paragraph",
        "text": "Ad blocking may not identify or block all advertisements or unwanted content and may occasionally affect the functionality or appearance of websites or online services. We do not guarantee complete blocking."
      },
      {
        "type": "heading",
        "text": "5. SUBSCRIPTIONS AND PURCHASES"
      },
      {
        "type": "paragraph",
        "text": "Certain features of the App may require a paid subscription."
      },
      {
        "type": "paragraph",
        "text": "Purchases and subscriptions are processed through Apple's App Store and are subject to the payment terms and conditions associated with your Apple ID and the App Store."
      },
      {
        "type": "paragraph",
        "text": "Subscription management functionality may be supported by Apphud. Apphud does not process your payment card information; payments are processed by Apple."
      },
      {
        "type": "paragraph",
        "text": "Unless otherwise stated in the applicable purchase screen:"
      },
      {
        "type": "list",
        "items": [
          "payment is charged to your Apple ID account upon confirmation of purchase;",
          "subscriptions may automatically renew unless canceled within the period specified by Apple before the end of the current subscription period;",
          "you can manage or cancel subscriptions through your Apple ID subscription settings; and",
          "refunds are handled according to Apple's applicable policies."
        ]
      },
      {
        "type": "paragraph",
        "text": "Prices, subscription periods, trials, and available plans are displayed in the App before purchase."
      },
      {
        "type": "heading",
        "text": "6. ACCEPTABLE USE"
      },
      {
        "type": "paragraph",
        "text": "You may use the App only for lawful purposes and in accordance with these Terms."
      },
      {
        "type": "paragraph",
        "text": "You must not use the App to:"
      },
      {
        "type": "list",
        "items": [
          "violate applicable laws or regulations;",
          "infringe intellectual property or other rights of third parties;",
          "distribute malware or malicious code;",
          "gain unauthorized access to systems, networks, accounts, or data;",
          "interfere with or disrupt networks, servers, or services;",
          "conduct fraudulent or abusive activities; or",
          "use the service in a manner intended to damage or compromise the VPN infrastructure."
        ]
      },
      {
        "type": "paragraph",
        "text": "You are responsible for ensuring that your use of the App and VPN service is permitted under the laws applicable to you."
      },
      {
        "type": "heading",
        "text": "7. THIRD-PARTY SERVICES AND CONTENT"
      },
      {
        "type": "paragraph",
        "text": "The VPN may allow you to access websites, applications, platforms, and services operated by third parties. We do not own or control those services and are not responsible for their availability, content, security, privacy practices, or terms."
      },
      {
        "type": "paragraph",
        "text": "Use of third-party services remains subject to the terms and policies established by their respective operators."
      },
      {
        "type": "heading",
        "text": "8. SERVICE AVAILABILITY"
      },
      {
        "type": "paragraph",
        "text": "We may maintain, modify, update, suspend, restrict, or discontinue any part of the App or VPN infrastructure when reasonably necessary for maintenance, security, technical, operational, or legal reasons."
      },
      {
        "type": "paragraph",
        "text": "VPN performance may depend on factors outside our control, including your internet connection, network congestion, geographic location, device configuration, third-party networks, and server availability."
      },
      {
        "type": "paragraph",
        "text": "Accordingly, we do not guarantee uninterrupted operation, a specific connection speed, or continuous availability of any particular server location."
      },
      {
        "type": "heading",
        "text": "9. SECURITY"
      },
      {
        "type": "paragraph",
        "text": "VPN technology can provide additional protection for network traffic, particularly when using untrusted networks. However, no technology can guarantee complete security, privacy, or anonymity."
      },
      {
        "type": "paragraph",
        "text": "The App should not be treated as a guarantee that your device, communications, identity, or online activities can never be observed, intercepted, compromised, or otherwise affected by third parties."
      },
      {
        "type": "heading",
        "text": "10. INTELLECTUAL PROPERTY"
      },
      {
        "type": "paragraph",
        "text": "The App, including its software, interface, graphics, design, and other proprietary materials, is protected by applicable intellectual property laws."
      },
      {
        "type": "paragraph",
        "text": "Subject to these Terms, you are granted a limited, personal, non-exclusive, non-transferable, and revocable right to use the App for its intended purposes."
      },
      {
        "type": "paragraph",
        "text": "These Terms do not transfer ownership of the App or its intellectual property to you."
      },
      {
        "type": "heading",
        "text": "11. DISCLAIMER OF WARRANTIES"
      },
      {
        "type": "paragraph",
        "text": "To the maximum extent permitted by applicable law, the App and VPN service are provided on an “as is” and “as available” basis."
      },
      {
        "type": "paragraph",
        "text": "We make no warranty that the App will be uninterrupted, error-free, completely secure, or suitable for every purpose, or that use of the VPN will make you completely anonymous online."
      },
      {
        "type": "paragraph",
        "text": "Nothing in these Terms excludes warranties or rights that cannot lawfully be excluded under applicable consumer protection laws."
      },
      {
        "type": "heading",
        "text": "12. LIMITATION OF LIABILITY"
      },
      {
        "type": "paragraph",
        "text": "To the maximum extent permitted by applicable law, we will not be liable for indirect, incidental, special, consequential, or similar damages arising from or related to your use of, or inability to use, the App or VPN service."
      },
      {
        "type": "paragraph",
        "text": "Nothing in these Terms limits or excludes liability where such limitation or exclusion is prohibited by applicable law."
      },
      {
        "type": "heading",
        "text": "13. TERMINATION"
      },
      {
        "type": "paragraph",
        "text": "You may stop using the App at any time."
      },
      {
        "type": "paragraph",
        "text": "We may restrict or terminate access to the service where reasonably necessary because of a material violation of these Terms, unlawful or abusive use, security threats, or legal requirements."
      },
      {
        "type": "paragraph",
        "text": "Termination of access does not automatically cancel an App Store subscription. Subscriptions must be managed through your Apple ID subscription settings."
      },
      {
        "type": "heading",
        "text": "14. CHANGES TO THESE TERMS"
      },
      {
        "type": "paragraph",
        "text": "We may update these Terms when necessary to reflect changes to the App, our practices, legal requirements, or regulatory obligations."
      },
      {
        "type": "paragraph",
        "text": "When material changes are made, the updated Terms will be made available through the App or another appropriate method. The Effective Date above indicates when these Terms were last updated."
      },
      {
        "type": "heading",
        "text": "15. APPLE"
      },
      {
        "type": "paragraph",
        "text": "These Terms are between you and the provider of the App, not Apple Inc. Apple is not responsible for providing or maintaining the App or VPN service except as required under applicable App Store terms."
      },
      {
        "type": "paragraph",
        "text": "Your use of the App must also comply with applicable App Store terms and conditions."
      },
      {
        "type": "heading",
        "text": "16. CONTACT"
      },
      {
        "type": "paragraph",
        "text": "If you have questions about these Terms or require assistance with the App, contact:"
      },
      {
        "type": "paragraph",
        "text": "Email: ivan@gem-cad.best"
      }
    ]
  },
  "privacy": {
    "title": "PRIVACY POLICY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "This Privacy Policy explains how information is handled when you use Thanos VPN | Private Internet (the “App”) and its virtual private network (“VPN”) functionality."
      },
      {
        "type": "paragraph",
        "text": "Our approach is to minimize the collection and retention of information required to provide the service."
      },
      {
        "type": "heading",
        "text": "1. INFORMATION WE DO NOT COLLECT OR STORE"
      },
      {
        "type": "paragraph",
        "text": "We do not require you to create an account or provide personal information in order to use the App."
      },
      {
        "type": "paragraph",
        "text": "We do not collect or store:"
      },
      {
        "type": "list",
        "items": [
          "your name;",
          "your email address;",
          "your physical address;",
          "your contacts;",
          "your precise location;",
          "advertising identifiers;",
          "device identifiers for tracking;",
          "browsing history;",
          "websites you visit;",
          "DNS requests;",
          "the content of your internet communications;",
          "VPN connection timestamps;",
          "selected VPN servers;",
          "traffic volume associated with your VPN activity; or",
          "analytics about your use of the App."
        ]
      },
      {
        "type": "paragraph",
        "text": "The App does not use Firebase or third-party advertising SDKs."
      },
      {
        "type": "paragraph",
        "text": "We do not use App Tracking Transparency (“ATT”) for cross-app tracking and do not use your information for targeted advertising."
      },
      {
        "type": "heading",
        "text": "2. VPN TRAFFIC"
      },
      {
        "type": "paragraph",
        "text": "When the VPN is active, applicable internet traffic is routed through VPN infrastructure operated for the service. This routing is technically necessary to establish and provide the VPN connection."
      },
      {
        "type": "paragraph",
        "text": "The VPN infrastructure is not used to maintain records of the websites you visit or your browsing activity."
      },
      {
        "type": "paragraph",
        "text": "We do not store logs of your IP address, browsing history, DNS requests, connection timestamps, selected servers, traffic volume, or communication content as records associated with your VPN use."
      },
      {
        "type": "paragraph",
        "text": "We do not sell or use VPN traffic for advertising, profiling, or behavioral tracking."
      },
      {
        "type": "heading",
        "text": "3. VPN CONFIGURATION AND NETWORK EXTENSION"
      },
      {
        "type": "paragraph",
        "text": "The App uses Apple's Network Extension framework to provide VPN functionality."
      },
      {
        "type": "paragraph",
        "text": "When you first enable the VPN, iOS may display a system request asking for permission to add a VPN configuration. This permission is required for the VPN functionality to operate."
      },
      {
        "type": "paragraph",
        "text": "The App also uses an App Group capability where necessary to allow components of the App and its Network Extension to communicate and share information required for VPN functionality."
      },
      {
        "type": "paragraph",
        "text": "These Apple system capabilities do not, by themselves, mean that your personal information is collected by us."
      },
      {
        "type": "heading",
        "text": "4. SERVER INFRASTRUCTURE"
      },
      {
        "type": "paragraph",
        "text": "Backend infrastructure is used to operate and provide the VPN service and its servers."
      },
      {
        "type": "paragraph",
        "text": "The backend is not used as remote storage for user profiles, browsing histories, or other user-generated personal information."
      },
      {
        "type": "paragraph",
        "text": "We do not maintain user accounts or remotely store personal user profiles."
      },
      {
        "type": "heading",
        "text": "5. CONNECTION AND COUNTRY INFORMATION"
      },
      {
        "type": "paragraph",
        "text": "The App may display information relating to your current network connection, including a detected country or connection status."
      },
      {
        "type": "paragraph",
        "text": "This functionality is provided for informational and VPN connection purposes and is not used to build a user profile, track you across apps or websites, or maintain a history of your browsing activity."
      },
      {
        "type": "heading",
        "text": "6. AD BLOCKER"
      },
      {
        "type": "paragraph",
        "text": "The App includes ad-blocking functionality designed to reduce certain advertising or unwanted network content."
      },
      {
        "type": "paragraph",
        "text": "Ad-blocking functionality operates locally on your device. Your browsing history is not transmitted to a separate advertising or analytics service for this purpose."
      },
      {
        "type": "heading",
        "text": "7. SUBSCRIPTIONS AND APPHUD"
      },
      {
        "type": "paragraph",
        "text": "The App offers subscriptions through Apple's App Store."
      },
      {
        "type": "paragraph",
        "text": "Payments are processed by Apple. We do not receive or store your full payment card or banking information."
      },
      {
        "type": "paragraph",
        "text": "We use Apphud to support subscription and purchase functionality, such as determining subscription status and managing access to paid features."
      },
      {
        "type": "paragraph",
        "text": "Information processed in connection with an App Store purchase may therefore be handled by Apple and Apphud according to their respective privacy practices."
      },
      {
        "type": "paragraph",
        "text": "We do not use Apphud information for third-party advertising or cross-app behavioral tracking."
      },
      {
        "type": "heading",
        "text": "8. ANALYTICS, ADVERTISING, AND TRACKING"
      },
      {
        "type": "paragraph",
        "text": "We do not operate analytics services within the App."
      },
      {
        "type": "paragraph",
        "text": "The App does not display third-party advertising and does not contain advertising SDKs."
      },
      {
        "type": "paragraph",
        "text": "We do not use information collected through the VPN to track your activity across third-party apps or websites for advertising purposes."
      },
      {
        "type": "heading",
        "text": "9. CRASH AND ERROR LOGS"
      },
      {
        "type": "paragraph",
        "text": "We do not operate a separate crash-reporting or error-monitoring service that collects crash or diagnostic logs from the App."
      },
      {
        "type": "paragraph",
        "text": "Your device or Apple may independently process diagnostic information according to your device settings and Apple's privacy practices. Such processing is controlled by Apple and is not part of our own data collection."
      },
      {
        "type": "heading",
        "text": "10. DATA SHARING AND SALE"
      },
      {
        "type": "paragraph",
        "text": "We do not sell your personal information."
      },
      {
        "type": "paragraph",
        "text": "We do not sell, rent, or disclose your VPN browsing activity to advertisers or data brokers."
      },
      {
        "type": "paragraph",
        "text": "Because we do not maintain browsing-history logs, we do not have stored browsing histories to provide to third parties."
      },
      {
        "type": "paragraph",
        "text": "Information associated with App Store purchases may be processed by Apple and Apphud as necessary to provide purchase and subscription functionality."
      },
      {
        "type": "paragraph",
        "text": "We may also disclose information if required to comply with a binding legal obligation, to the extent that responsive information is actually available to us."
      },
      {
        "type": "heading",
        "text": "11. DATA RETENTION"
      },
      {
        "type": "paragraph",
        "text": "We do not maintain remote user accounts or databases containing your browsing history or VPN activity logs."
      },
      {
        "type": "paragraph",
        "text": "Information stored locally by the App may remain on your device until it is removed through normal use, application data removal, or deletion of the App, depending on the relevant iOS functionality."
      },
      {
        "type": "paragraph",
        "text": "Subscription records maintained independently by Apple or Apphud are subject to their respective retention practices."
      },
      {
        "type": "heading",
        "text": "12. DATA SECURITY"
      },
      {
        "type": "paragraph",
        "text": "We use reasonable technical and organizational measures appropriate to the nature of the service to protect systems under our control."
      },
      {
        "type": "paragraph",
        "text": "However, no internet transmission, VPN technology, server, or electronic storage system can be guaranteed to be completely secure."
      },
      {
        "type": "heading",
        "text": "13. CHILDREN'S PRIVACY"
      },
      {
        "type": "paragraph",
        "text": "The App is not designed to knowingly collect personal information from children."
      },
      {
        "type": "paragraph",
        "text": "Because the App does not require an account and we do not maintain user profiles or browsing histories, we do not intentionally maintain personal profiles of children through the VPN service."
      },
      {
        "type": "paragraph",
        "text": "Parents and guardians should supervise children's internet access as appropriate."
      },
      {
        "type": "heading",
        "text": "14. INTERNATIONAL PROCESSING"
      },
      {
        "type": "paragraph",
        "text": "VPN connections may involve servers located in countries other than the country from which you connect. As a result, network traffic routed through the VPN may technically pass through infrastructure located in another jurisdiction depending on the server location you select."
      },
      {
        "type": "paragraph",
        "text": "We do not use this routing to create or retain a history of your online activity."
      },
      {
        "type": "heading",
        "text": "15. YOUR PRIVACY RIGHTS"
      },
      {
        "type": "paragraph",
        "text": "Depending on where you live, applicable law may provide rights regarding personal information, including rights of access, correction, deletion, restriction, or objection."
      },
      {
        "type": "paragraph",
        "text": "Because we do not maintain user accounts, browsing histories, or VPN activity profiles, we may not hold information that can be identified as belonging to you."
      },
      {
        "type": "paragraph",
        "text": "For privacy-related questions or requests, you may contact us using the information below."
      },
      {
        "type": "heading",
        "text": "16. CHANGES TO THIS PRIVACY POLICY"
      },
      {
        "type": "paragraph",
        "text": "We may update this Privacy Policy to reflect changes to the App, our technical practices, or applicable legal requirements."
      },
      {
        "type": "paragraph",
        "text": "When material changes are made, the updated Privacy Policy will be made available through the App or another appropriate method. The Effective Date above identifies the latest version."
      },
      {
        "type": "heading",
        "text": "17. CONTACT US"
      },
      {
        "type": "paragraph",
        "text": "If you have questions about this Privacy Policy or the privacy practices of the App, contact:"
      },
      {
        "type": "paragraph",
        "text": "Email: ivan@gem-cad.best"
      }
    ]
  }
};
