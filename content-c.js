// content-c.js — Labs 9-12 extracted/summarised faithfully from https://webexcc-sa.github.io/labs/ (fetched 2026-12-29).
// Lab 10 is explicitly 'Work in progress' on the source page. Lab 12 tail (12.17-12.23) completed from the Digital page tail (lines 3350-4641).
const CONTENT_C = [
  {
    "id": 9,
    "title": "Lab 9 - Outbound Campaign (Preview & Progressive)",
    "difficulty": "MID",
    "duration": "30 min (index); sub-labs: 9.1 EASY 5 min, 9.2 EASY 20 min, 9.3 EASY 20 min, 9.4/9.5 Coming Soon",
    "sourceUrl": "https://webexcc-sa.github.io/labs/pages/Acqueon2/",
    "overview": "Author: Gagarin Sathiyanarayanan (gasathiy@cisco.com), last modified Wed, 16 Apr 2025. Configure Webex Contact Center to manage outbound voice campaigns using the LCM (List and Campaign Manager) application (Acqueon).",
    "objectives": [
      "Configure Webex Contact Centre and LCM (List and Campaign Manager) application",
      "Verify that the Agents can accept outbound campaign calls from the Webex CC Agent Desktop"
    ],
    "prerequisites": [
      "Tenant provisioning and integration already completed in the lab tenant; on a different tenant outbound campaigns require the purchased Acqueon SKU plus completed provisioning/integration.",
      "Able to login to Agent Desktop with your respective team created in previous labs; if not done, create a team and add your agent to it.",
      "Acqueon tenant version v4.2.1.2310 and above (guide based on v4.2.1.2401)."
    ],
    "sections": [
      {
        "heading": "Lab 9.1 Verify Tenant Provisioning",
        "body": "Verification only — these steps are integral to Acqueon provisioning/integration and should already be completed for the lab tenant.",
        "steps": [
          "Login to Control Hub, navigate to Contact Center Settings > Addons and ensure Campaign Management is enabled.",
          "Navigate to Integrations and ensure a custom connector named CampaignManagerCredential is created."
        ],
        "code": [],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.1.1.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.1.2.gif",
            "alt": "Outbound"
          }
        ],
        "videos/links": [
          {
            "label": "Webex Contact Center Ordering Guide (as linked in note)",
            "url": "https://www.cisco.com/c/en/us/partners/tools/collaboration-ordering-guides.html"
          }
        ],
        "links": [
          {
            "label": "Webex Contact Center Ordering Guide (as linked in note)",
            "url": "https://www.cisco.com/c/en/us/partners/tools/collaboration-ordering-guides.html"
          }
        ],
        "notes": [
          "If using a different tenant and any necessary step is missing, consult the Ordering Guide for the relevant SKUs and ordering instructions."
        ]
      },
      {
        "heading": "Lab 9.2 Preview Campaign",
        "body": "End-to-end Preview campaign: flow, outdial queue/entry point, desktop layout, Acqueon campaign group/campaign, contact list upload, then accept on Agent Desktop.",
        "steps": [
          "Step 1-3 Flow: Flows > Manage Flows > Create Flows; provide Flow Name, Start building Flow; connect NewPhoneContact to EndFlow, set Validations On, Publish Flow.",
          "Step 4 Outdial Queue: Queues > Create Queue; Name as desired, Queue Type=Outdial Queue, Outbound Campaign=ON, Queue Routing Type=Longest Available Agent, Call Distribution: Create Group > select the agent's team, set Service Level Threshold / Maximum Time in Queue / Default Music in Queue; Create.",
          "Step 5 Outdial EntryPoint: Channels > Create Channel; Name, Channel Type=Outbound Telephony, Service Level Threshold, Routing Flow=flow from Step 1, Version Label=Latest (or as configured), Outdial Queue=queue from Step 4; Create.",
          "Step 6 Desktop layout for preview: Desktop Layouts > Create Desktop Layout; name it, select the agent's team, download the layout; edit it per the desktop layout customization guide (search agentx-preview-campaign in that article); save as new file, upload, Save; login to Agent Desktop with that team and verify the campaign management icon is visible.",
          "Step 7 Campaign Group (Preview): Contact Center Administration portal > cross-launch Acqueon administration portal; Group > + > Voice Campaign Group; Name, Dialer Name (dialer configured in tenant), Entry Point (Step 5), Pacing Mode=Preview; Next; select ANI; move the agent's team to Assigned Teams; Next; Save; verify group status=Executing.",
          "Step 8 Campaign (Preview): Campaign > Add Campaign; Name, Date Range/Time Range/TimeZone; Next; Dedicated Campaign Group = group from Step 7; Next; contact strategy=Default_Simple_Strategy; Next; leave defaults, Save.",
          "Step 9 Contact list: create CSV text file (see code), save; Contact Lists > + (bottom right) > Upload Contacts; Source Type=Formatted File, File Type=Text/CSV, Delimiter=comma; Choose File; Field Mapping: ZoneName=Campaign Specific TimeZone; Modes Mapping: Mobile=Mobile; Upload; Refresh and verify the list appears; Campaign > Actions > Start.",
          "Step 10 Accept: login to Agent Desktop with agent credentials, select the team used in outdial queue creation; click Campaign Contact and accept the preview contact."
        ],
        "code": [
          "Firstname,Lastname,Phone\nTest,Agent1,<Any US phone number of your choice>"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.1.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.2.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.3.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.4.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.5.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.6.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.7.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.8.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.9.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.11.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.12.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.13.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.14.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.15.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.16.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.17.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.18.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.19.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.20.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.21.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.22.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.23.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.24.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.25.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.31.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.27.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.28.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.29.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.30.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.32.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.33.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.2.34.png",
            "alt": "Outbound"
          }
        ],
        "videos/links": [
          {
            "label": "Desktop layout customization guide (linked as 'here', help.webex.com; search agentx-preview-campaign)",
            "url": "https://help.webex.com"
          }
        ],
        "links": [
          {
            "label": "Desktop layout customization guide (linked as 'here', help.webex.com; search agentx-preview-campaign)",
            "url": "https://help.webex.com"
          }
        ],
        "notes": [
          "A flow must be configured with each campaign, referenced by the outdial entrypoint. The simple flow dictates which variables are shown on Agent Desktop and in which order, via global variables; this lab configures no variables."
        ]
      },
      {
        "heading": "Lab 9.3 Progressive Campaign",
        "body": "Progressive variant, including optional answering-machine/abandoned custom messages via the OutboundCampaignCallResult event handler, CPA/AMD in the campaign group, and 1:N dialing.",
        "steps": [
          "Step 1-3 Flow: same as Preview — Create Flow, name it, connect NewPhoneContact to EndFlow, Validations On, Publish Flow (no variables configured in this lab).",
          "Step 4 [Optional] Custom messages: Event Flows; the OutboundCampaignCallResult handler can play a message when the call terminates at voicemail/answering machine or will be abandoned; if not configured the call simply terminates in those conditions.",
          "Step 4 cont.: Add Case activity with Case1=AMD, Case2=ABANDONED, variable=OutboundCampaignCallResult.CPAResult; add two PlayMessage activities (TTS or audio file) for AMD and ABANDONED; add DisconnectContact and connect PlayMessage outputs and the Case Default outcome to it; connect OutboundCampaignCallResult outcome to Case and Case outcomes to their PlayMessage; Validations On, Publish Flow.",
          "Step 5 Outdial Queue: same settings as Preview Step 4 (Outdial Queue, Outbound Campaign ON, Longest Available Agent, team group, thresholds/music), Create.",
          "Step 6 Outdial EntryPoint: Channels > Create Channel; Outbound Telephony, Routing Flow from Step 1, Version Label Latest, Outdial Queue from Step 5; Create.",
          "Step 7 Campaign Group (Progressive): cross-launch Acqueon; Group > + > Voice Campaign Group; Name, Dialer, Entry Point (Step 6), Pacing Mode=Progressive; Next; select ANI; configure Dial Rate and No Answer Ring Limit; Next; enable CPA, AMD Detection, Terminating Tone Detection; Next; configure Contact Parameters, Save; verify status=Executing.",
          "Step 8 Campaign (Progressive): Campaign > Add Campaign; Name, Business Outcome Group=Default group, Date/Time Range, TimeZone; Next; Dedicated Campaign Group=Step 7 group; Next; Default_Simple_Strategy; Next; defaults, Save.",
          "Step 9 Contact list: same CSV and upload/mapping as Preview Step 9, then Campaign > Actions > Start.",
          "Step 10 Accept: login to Agent Desktop, select the outdial-queue team, set status Available; system places N customer calls (N = Dial Rate from Step 7); live-voice calls connect to agents; abandoned/voicemail invokes the Step 4 flow; verify in the Progressive & Predictive Campaign Realtime Report that both numbers in the contact list were dialed once an agent was available."
        ],
        "code": [
          "Firstname,Lastname,Phone\nTest,Agent1,<Any US phone number of your choice>",
          "Case variable: OutboundCampaignCallResult.CPAResult  (Case1=AMD, Case2=ABANDONED)"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.2.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.3.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.9.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.4.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.5.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.6.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.7.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.8.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.1.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.10.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.11.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.12.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.13.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.14.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.15.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.16.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.17.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.18.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.20.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.21.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.22.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.23.png",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.24.gif",
            "alt": "Outbound"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Acqueon/AE_9.3.25.png",
            "alt": "Outbound"
          }
        ],
        "videos/links": [],
        "links": [],
        "notes": [
          "CPA Parameters tab specifies whether CPA and AMD are needed; considered advanced, not typically modified. CPA is performed by the dialer directly with no agent awareness; it can detect FAX machines, busy signals, invalid numbers, no-answer and answering machines/voicemails.",
          "Demo covers a progressive 1:N dialer with Call Progress Analysis (CPA)."
        ]
      },
      {
        "heading": "Lab 9.4 Predictive Campaign",
        "body": "Stay Tuned. Coming Soon !!! (as stated on the page; TOC: Coming Soon for type/difficulty/length).",
        "steps": [],
        "code": [],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": []
      },
      {
        "heading": "Lab 9.5 Call Guide",
        "body": "Stay Tuned. Coming Soon !!! (as stated on the page; TOC: Coming Soon for type/difficulty/length).",
        "steps": [],
        "code": [],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": []
      }
    ]
  },
  {
    "id": 10,
    "title": "Lab 10 - QM/WFO - Calabrio",
    "difficulty": "TBD",
    "duration": "TBD",
    "sourceUrl": "https://webexcc-sa.github.io/labs/pages/Calabrio/",
    "overview": "Work in progress. (explicitly stated on the page; last-modified Fri, 09 Jun 2023). No lab content, objectives, prerequisites or steps are published on this page.",
    "objectives": [],
    "prerequisites": [],
    "sections": [
      {
        "heading": "Work in progress",
        "body": "The page contains only the heading, 'Last-modified: Fri, 09 Jun 2023', the line 'Work in progress.', and the standard completion line 'Congratulations, you have completed this lab! You can continue with the next one.'",
        "steps": [],
        "code": [],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/gitbook/images/webex.png",
            "alt": ""
          }
        ],
        "videos/links": [],
        "links": [],
        "notes": [
          "Do not treat this lab as available content; QM/WFO - Calabrio guide is not yet written."
        ]
      }
    ]
  },
  {
    "id": 11,
    "title": "Lab 11 - Webex CC APIs",
    "difficulty": "HARD",
    "duration": "90 min (index); sub-labs: Introduction MID 25, Reporting MID 25, Call Recording EASY 15, Configuration MID 20, Search MID 25, Agent Desktop MID 25 min",
    "sourceUrl": "https://webexcc-sa.github.io/labs/pages/API/",
    "overview": "Last modified Mon, 19 Jun 2023. New Webex Contact Center APIs on developer.webex-cx.com using OAuth2 (vs one-time API keys); Legacy APIs (v1) still available and documented later in the lab. Lab assumes the All New APIs.",
    "objectives": [
      "Understand the new Webex CC APIs, application/authorization mechanisms and how to get started",
      "Execute Reporting, Call Recording (Captures), Configuration, Search (GraphQL) and Agent Desktop APIs via developer portal and Postman"
    ],
    "prerequisites": [
      "POD admin account for https://developer.webex-cx.com/ (stated in Reporting/Setup steps)",
      "A Webex integration (client ID, client secret, redirect/callback URL) for OAuth2",
      "Postman for the Postman variants of the exercises"
    ],
    "sections": [
      {
        "heading": "Introduction",
        "body": "Important changes to the API Lab.",
        "steps": [
          "New APIs are on developer.webex-cx.com and use OAuth2 as opposed to One-time API Keys.",
          "Legacy APIs (v1) are still available, documented in the later section.",
          "Lab assumes the All New Webex Contact Center APIs; see Overview / Quick start for a quick start."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "developer.webex-cx.com",
            "url": "https://developer.webex-cx.com"
          }
        ],
        "links": [
          {
            "label": "developer.webex-cx.com",
            "url": "https://developer.webex-cx.com"
          }
        ],
        "notes": []
      },
      {
        "heading": "Introduction to the New Webex CC APIs",
        "body": "Introduction video explains what APIs exist, application and authorization mechanisms, and how to get started. 1. Walkthrough of Auth Flow; 2. Initial Setup of Sample App.",
        "steps": [
          "Build an integration with Webex to develop applications with the new APIs; see Contact Center Dev Portal Docs for details.",
          "API Access: create an Integration — APIs accessed via Webex OAuth2; watch the linked Vidcast video to create an integration and run APIs on Postman; follow the linked Cisco steps.",
          "OAuth2 requires client ID, client secret, callback URL (Redirect URL); use them to obtain access_token for your Org and send it in the Authorization header.",
          "Use refresh_token before expiry to renew access_token and get a new token set; by default access_token valid 12 hours, refresh token 60 days; a simple scheduler can do background refresh for perpetual access.",
          "Implications: one-time onboarding UI ('Login with Webex' button), register one App for N orgs, each Org administrator logs in at least once; once you have an Org's tokens you can access their data.",
          "Token flow: App redirects to authorize (GET webexapis.com/v1/authorize with client_id, response_type=code, redirect_uri, scope e.g. cjp:config_read, state); admin completes login, redirected back with code; App POSTs to webexapis.com/v1/access_token (application/x-www-form-urlencoded: grant_type=authorisation_code OR refresh_token, client_id, client_secret, code, redirect_uri) and receives access_token/expires_in/refresh_token/refresh_token_expires_in.",
          "Sample app: login with POD admin to developer.webex-cx.com > Documentation > API Reference; follow video to request access, clone the GitHub sample repo and run the app."
        ],
        "code": [
          "Authorization: Bearer <access_token>",
          "GET https://webexapis.com/v1/authorize?client_id=______&response_type=code&redirect_uri=_https://your-app/auth___&scope=cjp:config_read&state=set_state_here",
          "GET https://your-app/auth?code=___unique_code_sent",
          "POST https://webexapis.com/v1/access_token  (application/x-www-form-urlencoded)\n{\"access_token\":\"...\",\"expires_in\":1209600,\"refresh_token\":\"...\",\"refresh_token_expires_in\":7776000}"
        ],
        "images": [],
        "videos/links": [
          {
            "label": "Introduction video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/EiCXsxX2EHI?rel=0"
          },
          {
            "label": "Sample app (GitHub)",
            "url": "https://github.com/CiscoDevNet/webex-contact-center-api-samples/tree/main/app-auth-sample"
          },
          {
            "label": "Video: create integration & run APIs on Postman (app.vidcast.io, as linked)",
            "url": "https://app.vidcast.io"
          },
          {
            "label": "Steps to create integration and use on Postman (www.cisco.com, as linked)",
            "url": "https://www.cisco.com"
          }
        ],
        "links": [
          {
            "label": "Introduction video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/EiCXsxX2EHI?rel=0"
          },
          {
            "label": "Sample app (GitHub)",
            "url": "https://github.com/CiscoDevNet/webex-contact-center-api-samples/tree/main/app-auth-sample"
          },
          {
            "label": "Video: create integration & run APIs on Postman (app.vidcast.io, as linked)",
            "url": "https://app.vidcast.io"
          },
          {
            "label": "Steps to create integration and use on Postman (www.cisco.com, as linked)",
            "url": "https://www.cisco.com"
          }
        ],
        "notes": [
          "Example token values on the page are illustrative; expiry is in seconds in the response example."
        ]
      },
      {
        "heading": "Reporting APIs",
        "body": "Video goes through the developer portal and executes first API calls through Postman. Login with POD admin to developer.webex-cx.com > Documentation > API Reference.",
        "steps": [
          "1. Get Tasks: Tasks section > GET Tasks > Try Out; fetch tasks using From Date/time in Epoch milliseconds (epochconverter); enter Org ID and channel type, Run. Postman variant: new collection/request, URL copied from portal (adjust from/to and org ID), Header Authorization=Bearer <token from portal>, Parameters as in video, Send. Example: https://api.wxcc-us1.cisco.com/v1/tasks",
          "2. Get Queue Statistics: Queues section > Get Queue Statistics > Try Out; enter from date, to date, interval; Run. Postman as in previous example.",
          "3. Get Agent Activities: Agents section > get Agent Activities > Try Out; enter required parameters as in video; Run.",
          "4. Get Agent Statistics: Agents section > get Agent Statistics > Try Out; enter required parameters as in video; Run."
        ],
        "code": [
          "Example GET Tasks: https://api.wxcc-us1.cisco.com/v1/tasks",
          "Header: Authorization: Bearer <token copied from developer portal>"
        ],
        "images": [],
        "videos/links": [
          {
            "label": "Reporting APIs video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/CND6N_HpHs8?rel=0"
          },
          {
            "label": "epochconverter",
            "url": "https://www.epochconverter.com"
          }
        ],
        "links": [
          {
            "label": "Reporting APIs video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/CND6N_HpHs8?rel=0"
          },
          {
            "label": "epochconverter",
            "url": "https://www.epochconverter.com"
          }
        ],
        "notes": []
      },
      {
        "heading": "Call Recording APIs",
        "body": "Video concentrates on the Captures API — audio recordings downloadable through API.",
        "steps": [
          "Working with List Captures: run Get Tasks to get required task IDs; Captures section > List Captures > Try Out; parameters orgid, taskids, urlexpiration; Run; use the Filepath in the response to download and listen to the recording. Postman as before."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Call Recording / Captures video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/iehZnNvRzVc?rel=0"
          }
        ],
        "links": [
          {
            "label": "Call Recording / Captures video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/iehZnNvRzVc?rel=0"
          }
        ],
        "notes": []
      },
      {
        "heading": "Configuration APIs",
        "body": "Bonus section: create/change Webex Contact Center settings using Configuration APIs.",
        "steps": [
          "1. Create Sites: Sites section > Create Sites > Try Out; parameters active, orgid, multimediaprofileid, name; Run.",
          "2. Update Site By ID: Sites > Update Site by ID > Try Out; parameters orgid and id (site created previously); request body updates orgid, id, multimediaprofileid, name; Run.",
          "3. Bulk Upload: follow video to use Postman and create multiple sites using a csv file."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Configuration APIs video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/W5C3AvTEYmY?rel=0"
          }
        ],
        "links": [
          {
            "label": "Configuration APIs video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/W5C3AvTEYmY?rel=0"
          }
        ],
        "notes": []
      },
      {
        "heading": "Search API",
        "body": "GraphQL Search endpoint in the developer portal.",
        "steps": [
          "1. Open Search endpoint on Developer Portal > Try out > expand try-out window (box icon top right).",
          "2. Paste the GraphQL query from the GitHub sample into the interactive editor; change To/From to epoch milliseconds for your needs (epochconverter).",
          "3. Run: returns all interaction IDs in that timeframe; run totalCallsByAni.graphql to aggregate calls from a specific phone number (change line 11 to the ANI from your tenant); refer to docs for schema field explanations; other GraphQL samples are linked on GitHub (change filters/aggregation per tenant)."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "totalCallsByAni.graphql (GitHub)",
            "url": "https://github.com/CiscoDevNet/webex-contact-center-api-samples/blob/main/reporting-samples/graphql-sample/totalCallsByAni.graphql"
          },
          {
            "label": "Search endpoint on Developer Portal (developer.webex-cx.com)",
            "url": "https://developer.webex-cx.com"
          },
          {
            "label": "epochconverter",
            "url": "https://www.epochconverter.com"
          }
        ],
        "links": [
          {
            "label": "totalCallsByAni.graphql (GitHub)",
            "url": "https://github.com/CiscoDevNet/webex-contact-center-api-samples/blob/main/reporting-samples/graphql-sample/totalCallsByAni.graphql"
          },
          {
            "label": "Search endpoint on Developer Portal (developer.webex-cx.com)",
            "url": "https://developer.webex-cx.com"
          },
          {
            "label": "epochconverter",
            "url": "https://www.epochconverter.com"
          }
        ],
        "notes": []
      },
      {
        "heading": "Agent Desktop APIs",
        "body": "Websocket subscription plus Login/Logout/Reload/State change APIs, exercised via Postman collection.",
        "steps": [
          "1. Useful links on developer portal: Web socket subscription API, Login, Logout, Reload, State change.",
          "2. Import Postman collection (as in linked video): Postman > Import > Raw Text > Continue; set up OAuth2 on the collection as in section 1.",
          "3. Websocket: Collection > Agent > Register Web socket Subscription; Run to generate websocket URL; copy notification URL; Postman New > WebSocket Request > paste URL > Connect.",
          "4. Login agent: Collection > Agent > Station login; change request body per Login document; Send; agent logged in, idle; websocket receives successful-login event.",
          "5. Change state: Collection > Agent > Change state; body per State change document (to Available); Send; state=Available; websocket event confirms.",
          "6. Reload agent: Collection > Agent > Reload Agent; Send; agent state data (config + task handling) received on websocket.",
          "7. Logout: Collection > tasks > Logout Task; body per Logout document; Send; agent logged out; websocket event received."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Developer portal (Agent Desktop API docs linked from page)",
            "url": "https://developer.webex-cx.com"
          }
        ],
        "links": [
          {
            "label": "Developer portal (Agent Desktop API docs linked from page)",
            "url": "https://developer.webex-cx.com"
          }
        ],
        "notes": [
          "Page ends: 'Congratulations, you have completed this lab! You can continue with the next one.' Only image on page is the Webex footer logo."
        ]
      }
    ]
  },
  {
    "id": 12,
    "title": "Lab 12 - Digital Channels",
    "difficulty": "MID",
    "duration": "560 min (index); 23 sub-labs 12.1-12.23, mostly EASY 10-30 min, bots/webhooks up to HARD, Troubleshooting 60 min",
    "sourceUrl": "https://webexcc-sa.github.io/labs/pages/Digital/",
    "overview": "Last modified Tue, 20 Jun 2023. Digital channels via Webex Connect (Connect + Engage): architecture/provisioning, GUIs, user management, pre-configuration, flow builder, Email/Chat/Facebook Messenger/SMS/WhatsApp channels, templates, Q&A/Task bots, event scheduler, webhooks, troubleshooting, custom nodes, events/triggers, variables, feedback.",
    "objectives": [
      "Provision and verify Webex Connect; understand Connect vs Engage",
      "Configure each digital channel end-to-end (asset, entry point, queue, flow, verification)",
      "Use templates, bots, scheduler/webhooks/events and troubleshoot with logs/transaction IDs"
    ],
    "prerequisites": [
      "Admin credentials for Control Hub and Webex Contact Center administration portal",
      "Connect URL + Connect admin credentials; agent credentials for verification steps",
      "Channel-specific: Gmail/email account (12.7), Facebook account/page (12.9), procured SMS number via PSM (12.10), WhatsApp number via PSM (12.11); Lab 12.5 pre-configuration before channel labs"
    ],
    "sections": [
      {
        "heading": "Lab.12.1 - Architecture Overview and Provisioning (EASY, 15 min)",
        "body": "Objective: introduce digital channels (Webex Connect) platform, architecture and provisioning; verify Connect provisioned successfully. Prereq: admin credentials Control Hub + WxCC admin portal. Connect = entry point for all digital messages (email/chat/SMS/Messenger/WhatsApp) and routing intelligence; hosts flows/assets/bots/scheduled events/webhooks; dedicated URL from provisioning; users managed locally; admins only. Engage = host for media/agents; WxCC agents auto-sync; in CPaaS standalone it provides agent console, with WxCC the native Agent Desktop is used; customize channel cosmetics + templated responses; access via icon in WxCC Management Portal; users auto-sync with Control Hub.",
        "steps": [
          "Provisioning: admin.webex.com > Services > Contact Center > Settings > General; verify Service Details > Digital Channel = IMI Digital (otherwise contact Cisco support before proceeding).",
          "Settings > Digital > Provision Digital Channels; select administrator who becomes Owner of new Webex Connect Tenant > Select; wait ~5 min; owner receives activation email; JOIN THE TEAM; activate + set local password; bookmark Connect URL. Activation valid 24 hours only.",
          "Verification: Settings > Digital verify setup completed; General > Advanced Configuration > Go to Webex Contact Center Management Portal; Administration portal > New Digital Channels cross-launches Engage (seamless, no extra login); Engage Users > Search: Administrator/Premium Agent users replicated as Administrative/Customer Care; logged-in user not shown — expected."
        ],
        "code": [],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Architecture.png",
            "alt": "DC_Architecture"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Provisioning1.png",
            "alt": "DC_Provisioning1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Provisioning2.png",
            "alt": "DC_Provisioning2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Provisioning3.png",
            "alt": "DC_Provisioning3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Invite.png",
            "alt": "DC_Invite"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Provisioned1.png",
            "alt": "DC_Provisioned1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Provisioned2.png",
            "alt": "DC_Provisioned2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Provisioned3.png",
            "alt": "DC_Provisioned3"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.2 - Connect GUI overview (EASY, 15 min)",
        "body": "Read & Understand, no configuration steps. Interface: main menu left, selected object center-right; hover icons, '»' expands menu. Introduction video mentioned on page (no URL in fetched text).",
        "steps": [
          "1 Services: containers for flows; auto-selected after login; CREATE NEW SERVICE; DASHBOARD traffic stats per channel/flow/Messaging API; FLOWS list; RULES triggers; API tab SERVICE ID + SERVICE SECRET for external apps triggering flows; SETTINGS rename/delete/description/Service Locking.",
          "2 Reports: Analyzer remains official CC platform; Connect historical utilization reports: REPORTS > ENTITY service > Channel or Flow > Time Period > GET REPORTS ('No records found.' if empty); Submitted/Rejected/Delivered/Read/Failed.",
          "3 Assets (triggers, like Entry Points): Numbers = SMS numbers (provided by Cisco on request, no admin config); Apps = trigger per channel except SMS, dedicated config; Integrations: default Webex CC Task + Webex CC Engage.",
          "4 Tools: Download SDKs; Templates for flow-triggered templated messages; Export Logs inbound/outbound by service/channel/time > DOWNLOAD, status Ready for download — useful troubleshooting.",
          "5 Debug: Query by Transaction ID (specific conversation, ID from flow designer); Query by Destination ID (outbound to number/email); Historical Log by Channel + date range > SEARCH.",
          "6 Help: Documentation, API Reference, Change Log. 7 App Tray: Bot Builder, Event Scheduler (outbound digital campaigns). 8 Settings: Profile, Tenant Settings (Time Zone/Date Format), Usage, Contact Support, Teammates, Groups/Teams, Logout."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": [
          "Introduction video is referenced in text but no embed URL was returned in fetched page text."
        ]
      },
      {
        "heading": "Lab.12.3 - Engage GUI overview (EASY, 15 min)",
        "body": "Read & Understand. Menu left, config center-right; Admin portal (auto-loaded) + Customer Care portal via user icon top-right. Introduction video mentioned (no URL returned).",
        "steps": [
          "1 Login: Control Hub > Services > Contact Center > Settings > General > Advanced Configuration > Go to WxCC Management Portal; hamburger > New Digital Channels > Engage in new tab.",
          "2 Dashboard: real-time ongoing chats; Select All dropdown; customize views/filters.",
          "3 Settings: attachments per channel; PCI compliant — only text-based files allowed, documents containing images rejected; toggle Enable Attachment + Submit, or pencil per channel to edit size/count/Supported File Formats > OK.",
          "4 Users: licensed CC Admin/Agent users from Control Hub except current login; filter Role Type/Status/search; missing user: check license, else remove license > Synchronize Users (Settings > General) > re-assign license > Synchronize Users again.",
          "5 Assets: Channel Assets synced from Connect (esp. Web Chat widget); Templates for agent quick replies.",
          "6 Customer Care portal: Dashboard real-time conversations/agents, download transcript by conversation ID (from Connect); Settings > MANAGE > Template / Blocklist (blocked words); CONFIGURE > Working Hours (impacts Chat widget layout)."
        ],
        "code": [],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": []
      },
      {
        "heading": "Lab.12.4 - User Management in Connect (EASY, 10 min)",
        "body": "Objective: Connect user management, add administrator users, arrange accesses. Prereq: Connect portal URL, Tenant Owner credentials.",
        "steps": [
          "1 Roles: Owner (first user, full permissions, only 1 per tenant), Full Access (common admin role), Limited Access, Read Only, Restricted; details in official docs. Only Owner can grant Decrypt Log permission (essential for troubleshooting logs). Owner leaving: contact PSM for Owner change. Connect for system administrators only, not agents/supervisors.",
          "2 Organization: Groups/Teams containers; users access config in their container and below, not above. Tenant (users+Groups) > Group (users+Teams) > Team (users only). Settings > Groups/Teams to create.",
          "3 Login to tenant-specific Connect URL with provided credentials (PSM if Owner details unclear).",
          "4 Add user: Settings > Teammates; add working email, Full access role, Invite user.",
          "5 Activation: Join the team link in welcome email; name + password > Next; additional details > Next; auto-login; inform Owner, who edits user in Teammates, checks Decrypt Logs, Save."
        ],
        "code": [],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Login.png",
            "alt": "DC_Login"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_AddUser.png",
            "alt": "DC_AddUser"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_UserActivation.png",
            "alt": "DC_UserActivation"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "User roles and hierarchy docs",
            "url": "https://help.imiconnect.io/docs/user-roles-and-hierarchy"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "User roles and hierarchy docs",
            "url": "https://help.imiconnect.io/docs/user-roles-and-hierarchy"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.5 - Digital Channels Pre-configuration (EASY, 15 min)",
        "body": "General tenant pre-configuration by administrator; prepare tenant for services; end able to log in to agent interface. Prereq: full admin access, agent + supervisor accounts. Connect needs valid access token for WxCC/Engage APIs, generated from Node Runtime Authorization provided during flow configuration.",
        "steps": [
          "1 Node Authorization for Webex CC Task and Engage nodes (configuration-order image + Authorize screenshot).",
          "2 Agents in Management Portal: users cl1agentXXX@ / cl1supXXX@email.carehybrid.com (XXX = POD). Create Multimedia Profile MMP: blended, Voice 1, Chat 3, Email 3, Social 3, Save. Create Site (MMP). Create Team1 + Team2 (Site, Agent Based, MMP, Global Layout). Edit Agent + Supervisor users: Premium Agent User Profile, Contact Center Enabled On, Site, Teams Team1+Team2, Agent Profile, MMP, Save; verify CC Enabled=Yes, Status=Active.",
          "3 RONA timers: Control Hub > Services > Contact Center > Settings > Desktop > RONA Timeouts; Telephony 18 (1-120s), Chat 60, Email 90, Social 60 (1-6000s). RONA = contact returns to queue, agent state Redirection on No Answer.",
          "Verification: Agent Desktop in separate/incognito browser; agent email/password; Station Login Extension e.g. 1000 (dummy, Webex Calling not activated, once only); select Team1, Submit, confirm login."
        ],
        "code": [],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_1.png",
            "alt": "DC_Lab_12.5_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_8.gif",
            "alt": "DC_Lab_12.5_8"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_14.png",
            "alt": "DC_Lab_12.5_14"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_15.png",
            "alt": "DC_Lab_12.5_15"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_16.png",
            "alt": "DC_Lab_12.5_16"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_17.png",
            "alt": "DC_Lab_12.5_17"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_18.png",
            "alt": "DC_Lab_12.5_18"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.5_19.gif",
            "alt": "DC_Lab_12.5_19"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.6 - Flow Builder (EASY, 20 min)",
        "body": "Read & Understand: logic/methodology of flows handling digital conversations; navigate designer, read/configure nodes, execution; no configuration steps.",
        "steps": [
          "Flows summary: freely built per requirements; any Service, admin naming/order; triggered by Assets/Events/Webhooks; functional connected nodes; each new customer message triggers Asset then Flow from starting node; Conversation ID groups multi-message thread; flows do not auto-associate same-user messages — dedicated node required; sample flows per channel importable from GitHub (links in channel labs).",
          "Create flow: Connect > Service > Flows tab > Create Flow; Flow Name, Type=Work Flow, Method=New Flow, Start From Scratch, Create; Select Trigger Category (e.g. Email); canvas opens in first node > Cancel.",
          "Designer: Toolbar top (name/status/settings/save/make live), Canvas middle, Node menu left (drag in). Node: Name (pencil), Configuration tab (required variables, see Connect Help), Transition Actions (before/after, set variables), Node ID, Input Variables (output/custom from previous nodes), Output Variables, Node Outcomes (coloured dots, drag to connect). Variable syntax $(nX.outputvariablename), X=node ID.",
          "Building: collect requirements + draft workflow; clarify distinct vs ongoing conversation; recommended: channel accept node > Resolve Conversation (created/appended/accepted/reopened outcomes) > Queue Task only after created/reopened > Close Task on failures after Append; handle node failures with customer messages. Receive-node exception noted as beyond scope.",
          "Activating: Working Draft; Save lists missing/incorrect connections (node misconfiguration not detected); Make Live > select/modify triggering Application, optional comments; ~2 min Publishing then LIVE; messages meanwhile handled by previous version or rejected if none."
        ],
        "code": [
          "$(nX.outputvariablename)"
        ],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": []
      },
      {
        "heading": "Lab.12.7 - Email Channel Configuration (EASY, 25 min)",
        "body": "Basic email: initiate email to CC, accept/respond as agent. Configure Gmail, Email Asset, Entry Point, workflows. Prereq: admin credentials, email account credentials, Lab 12.5 done. Less Secure Apps disabled May 30, so OAuth 2.0 for outbound Gmail.",
        "steps": [
          "1 Gmail: login cl1webex<ID>@gmail.com (ID=POD, password same as Webex admin; first login Turn off smart features); Settings > See all settings > Forwarding and POP/IMAP enable POP Download + IMAP, Save. Google Developers Console: agree ToS/country, Select a project > NEW PROJECT, default name, Create. Enable Gmail API. OAuth Consent Screen: External, CREATE; App name WebexCCEmails, support + developer email, SAVE AND CONTINUE; Add Or Remove Scopes add https://www.googleapis.com/auth/gmail.send, SAVE AND CONTINUE; ADD USERS add Gmail address, Save and Continue. Credentials > CREATE CREDENTIALS > OAuth client ID; Web application; Authorized redirect URI https://cl1pod<ID>.webexconnect.io/callback; CREATE; download JSON credentials.",
          "2 Email Asset: Connect https://cl1pod<ID>.imiconnect.io/ > Assets > Apps > CONFIGURE NEW APP > Email; Asset Name EmailAsset, Email ID/Username cl1webex<ID>@gmail.com, Auth OAuth 2.0, SMTP smtp.gmail.com, Port 465, Security SSL, Client ID/Secret from JSON, Authorization URL https://accounts.google.com/o/oauth2/auth, Scope https://mail.google.com/ https://www.googleapis.com/auth/gmail.send, Access/Refresh Token URL https://oauth2.googleapis.com/token; GENERATE TOKEN, verify ACCESS + REFRESH TOKEN, SAVE; REGISTER TO WEBEX CC, service My First Service, REGISTER.",
          "Forwarding: copy forwarding address from asset; Gmail Settings > Forwarding and POP/IMAP > Add a forwarding address, paste, Next, Proceed, OK; fetch confirmation via Connect Debug Console > Query Historical Logs Channel=Email, Today/Last Hour, Search; open Message ID (Event Handled), decrypt logs, Trace Details, copy Data, extract verification URL with page's Get URL helper, open URL, Confirm; verify forwarding reflected in Gmail settings.",
          "3 Entry Point/Queues: Management Portal Provisioning > Entry Points/Queues > Entry Point > New: Name Email_EP, Channel Email, Asset EmailASSET, Service Level Threshold 2 hours, Save. Queues: Email_Q (Email, Longest Available Agent, Add Group Team1, SLT 2h, Max Time in Queue 3h) and Email_Q2 (Team2).",
          "4 Flow: download Email Inbound Flow.workflow.zip from GitHub (Webex Connect Flows > v3.0 > Template > Media Specific Workflows), unzip; Connect My First Service > FLOWS > CREATE FLOW, name Email Inbound Flow, Work Flow, Upload a flow, drag .workflow, CREATE, SAVE; Queue Task node QUEUE NAME=Email_Q; Settings > Custom variables bizemailid = Gmail address; Resolve Conversation Flow Id = flowId from address bar; Make Live with created Application/Asset.",
          "5 Verification: send email from personal account to support address; Agent Desktop Available; Accept email, Reply/Reply All, send; wrap-up, close task."
        ],
        "code": [
          "SMTP smtp.gmail.com:465 SSL; Auth URL https://accounts.google.com/o/oauth2/auth; Token URL https://oauth2.googleapis.com/token; Scope https://mail.google.com/ https://www.googleapis.com/auth/gmail.send",
          "Redirect URI: https://cl1pod<ID>.webexconnect.io/callback"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Email_ConfigurationOrder.png",
            "alt": "DC_Lab.12.7_Email_ConfigurationOrder"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Gmail_account_configuration_1.png",
            "alt": "DC_Lab.12.7_Gmail_account_configuration_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Gmail_account_configuration_2.png",
            "alt": "DC_Lab.12.7_Gmail_account_configuration_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create_new_project_at_Google_API_Console_1.png",
            "alt": "DC_Lab.12.7_Create_new_project_at_Google_API_Console_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create_new_project_at_Google_API_Console_2.png",
            "alt": "DC_Lab.12.7_Create_new_project_at_Google_API_Console_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Enable_Gmail_API_1.png",
            "alt": "DC_Lab.12.7_Enable_Gmail_API_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Enable_Gmail_API_2.png",
            "alt": "DC_Lab.12.7_Enable_Gmail_API_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_1.png",
            "alt": "DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_2.png",
            "alt": "DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_3.png",
            "alt": "DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_4.png",
            "alt": "DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_5.png",
            "alt": "DC_Lab.12.7_Configure_OAuth_Consent_Screen_and_Scopes_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Credentials_and_authentication_with_OAuth_2.0_1.png",
            "alt": "DC_Lab.12.7_Credentials_and_authentication_with_OAuth_2.0_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Credentials_and_authentication_with_OAuth_2.0_2.png",
            "alt": "DC_Lab.12.7_Credentials_and_authentication_with_OAuth_2.0_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Credentials_and_authentication_with_OAuth_2.0_3.png",
            "alt": "DC_Lab.12.7_Credentials_and_authentication_with_OAuth_2.0_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC_1.gif",
            "alt": "DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC_2.gif",
            "alt": "DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC.png",
            "alt": "DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC_3.gif",
            "alt": "DC_Lab.12.7_Create_Email_Asset_and_Register_to_WebexCC_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Add_forwarding_Address_1.png",
            "alt": "DC_Lab.12.7_Add_forwarding_Address_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Add_forwarding_Address_2.png",
            "alt": "DC_Lab.12.7_Add_forwarding_Address_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Add_forwarding_Address_3.gif",
            "alt": "DC_Lab.12.7_Add_forwarding_Address_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DebugConsole3.png",
            "alt": "DebugConsole3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/OneTransaction.png",
            "alt": "OneTransaction"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/email_copy_debug.gif",
            "alt": "email_copy_debug"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/emailConfirmation.png",
            "alt": "emailConfirmation"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/CheckPopSetting.png",
            "alt": "CheckPopSetting"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Email_Entry_Point_and_Queue_creation_1.png",
            "alt": "DC_Lab.12.7_Email_Entry_Point_and_Queue_creation_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Email_Entry_Point_and_Queue_creation_2.png",
            "alt": "DC_Lab.12.7_Email_Entry_Point_and_Queue_creation_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Email_Entry_Point_and_Queue_creation_3.png",
            "alt": "DC_Lab.12.7_Email_Entry_Point_and_Queue_creation_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create-Upload_Email_flow_1.png",
            "alt": "DC_Lab.12.7_Create-Upload_Email_flow_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create-Upload_Email_flow_2.png",
            "alt": "DC_Lab.12.7_Create-Upload_Email_flow_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create-Upload_Email_flow_3.png",
            "alt": "DC_Lab.12.7_Create-Upload_Email_flow_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create-Upload_Email_flow_flowid.png",
            "alt": "DC_Lab.12.7_Create-Upload_Email_flow_flowid"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Create-Upload_Email_flow_4.png",
            "alt": "DC_Lab.12.7_Create-Upload_Email_flow_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Verification_-_Send_an_Email_and_accept_the_task_1.png",
            "alt": "DC_Lab.12.7_Verification_-_Send_an_Email_and_accept_the_task_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.7_Verification_-_Send_an_Email_and_accept_the_task_2.png",
            "alt": "DC_Lab.12.7_Verification_-_Send_an_Email_and_accept_the_task_2"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "Gmail",
            "url": "https://mail.google.com"
          },
          {
            "label": "Google Developers Console (console.developers.google.com)",
            "url": "https://console.developers.google.com"
          },
          {
            "label": "GitHub page with Webex Connect Flows (github.com, as linked)",
            "url": "https://github.com"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "Gmail",
            "url": "https://mail.google.com"
          },
          {
            "label": "Google Developers Console (console.developers.google.com)",
            "url": "https://console.developers.google.com"
          },
          {
            "label": "GitHub page with Webex Connect Flows (github.com, as linked)",
            "url": "https://github.com"
          }
        ],
        "notes": [
          "Own Gmail/Office 365/forwarding account optional; instructions Gmail-specific."
        ]
      },
      {
        "heading": "Lab.12.8 - Chat Channel Configuration (EASY, 30 min)",
        "body": "Basic web chat: initiate chat, accept/respond as agent. Service, Chat Asset, Entry Point, Queue, Template, Website, workflows. Prereq: portal/desktop/Connect URLs, admin + agent credentials, Lab 12.5.",
        "steps": [
          "1 [Optional] Service: only if My First Service absent; Connect Services > Create New Service, name My First Service, Create.",
          "2 Chat Asset: Assets > Apps > Configure New App > Mobile / Web; Name Chat_Asset; Live Chat/In-App Messaging ON, Primary MQTT, Secondary Web Socket, Use Secured Port, Save (retry Save on error); Register To Webex Engage > My First Service > Register; verify greyed out; copy App ID for flow.",
          "3 Entry Point: Management Portal Provisioning > Entry Point/Queues > Entry Point > New: Chat_EP, Channel Chat, Asset Chat_Asset, SLT 7200s, Save.",
          "4 Queue: Chat_Q, Chat, Longest Available Agent, Chat Distribution Add Group Team1, SLT 7200s, Max Time 10800s, Save.",
          "5 Template + Website: Connect Tools > Templates > Add new Template: Chat_Template, Live Chat/In-App Messaging, Message Type Form, Title 'Welcome to Webex CC Chat'; fields Name (Text, mandatory) and Email (Email, mandatory); Save. Engage via New Digital Channels > Assets > edit Chat_Asset > Save Changes > Websites > ADD Website: English-US, Display Name Webex CC Chat Demo, Byline 'Web chat of the future', Button Start Chat, First message 'Hello! Welcome to the chat', PCI banner, Domain www.w3schools.com, wait time Disabled, Chat Announcement Enabled; Appearance (color/button/logo optional, Emojis + Attachments enabled); Widget Visibility Show without restrictions, Force Turn Off disabled; Installation Copy script, save in text editor.",
          "7 Inbound Flow: download Live Chat Inbound Flow.workflow.zip from GitHub, unzip; My First Service > Flows > Create Flow 'Chat Inbound Flow', Work Flow, Upload; Save; Pre-chat form + Receive nodes Form Template=Chat_Template; Receive Transition Actions customerName/customerEmail match Output Variables InApp-Form Response ($(NodeID.OutputVariableName), example NodeID 2438); Resolve Conversation Flow Id from URL (example 4464); Queue Task Chat_Q; Settings disable Descriptive logs; Custom variables appId + liveChatDomain=www.w3schools.com; Save, Make Live with Chat_Asset, wait 2-3 min (Forbidden: reopen Make Live and retry).",
          "8 Close Flow: download Live Chat Close Flow.workflow.zip, upload as Chat Close Flow, Save, Make Live with Chat_Asset (same Forbidden retry note). Triggered when end user closes widget thread.",
          "9 Publish Widget: HTML w3school Editor, paste script above </body>, Run, widget icon bottom-right.",
          "10 Verification: Agent Desktop Not Ready; widget Start Chat; provide Name/Email; agent Available, Accept chat card; exchange messages; close chat."
        ],
        "code": [
          "$(NodeID.OutputVariableName)  e.g. customerName / customerEmail from Receive InApp - Form Response"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Service.png",
            "alt": "DC_Lab_12.8._Create_Service"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Asset_1.png",
            "alt": "DC_Lab_12.8._Create_Asset_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Asset_2.png",
            "alt": "DC_Lab_12.8._Create_Asset_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Asset_3.png",
            "alt": "DC_Lab_12.8._Create_Asset_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Asset_4.png",
            "alt": "DC_Lab_12.8._Create_Asset_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Asset_5.png",
            "alt": "DC_Lab_12.8._Create_Asset_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Entry_Point_1.png",
            "alt": "DC_Lab_12.8._Create_Entry_Point_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Entry_Point_2.png",
            "alt": "DC_Lab_12.8._Create_Entry_Point_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Queue_1.png",
            "alt": "DC_Lab_12.8._Create_Queue_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Queue_2.png",
            "alt": "DC_Lab_12.8._Create_Queue_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Queue_3.png",
            "alt": "DC_Lab_12.8._Create_Queue_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Template_1.png",
            "alt": "DC_Lab_12.8._Create_Template_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Template_2.png",
            "alt": "DC_Lab_12.8._Create_Template_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Template_3.png",
            "alt": "DC_Lab_12.8._Create_Template_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Template_4.png",
            "alt": "DC_Lab_12.8._Create_Template_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Template_5.png",
            "alt": "DC_Lab_12.8._Create_Template_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_1.png",
            "alt": "DC_Lab_12.8._Create_Website_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_2.png",
            "alt": "DC_Lab_12.8._Create_Website_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_3.png",
            "alt": "DC_Lab_12.8._Create_Website_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_4.png",
            "alt": "DC_Lab_12.8._Create_Website_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_5.png",
            "alt": "DC_Lab_12.8._Create_Website_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_6.png",
            "alt": "DC_Lab_12.8._Create_Website_6"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_7.png",
            "alt": "DC_Lab_12.8._Create_Website_7"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_8.png",
            "alt": "DC_Lab_12.8._Create_Website_8"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_9.png",
            "alt": "DC_Lab_12.8._Create_Website_9"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_10.png",
            "alt": "DC_Lab_12.8._Create_Website_10"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Website_11.png",
            "alt": "DC_Lab_12.8._Create_Website_11"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_2.png",
            "alt": "DC_Lab_12.8._Create_Flow_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_3_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_3_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_4_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_4_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_5_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_5_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_6_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_6_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_6_2.png",
            "alt": "DC_Lab_12.8._Create_Flow_6_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_7_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_7_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_8_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_8_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_8_2.png",
            "alt": "DC_Lab_12.8._Create_Flow_8_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Flow_9_1.png",
            "alt": "DC_Lab_12.8._Create_Flow_9_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Closed_Flow_1.png",
            "alt": "DC_Lab_12.8._Create_Closed_Flow_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Closed_Flow_2.png",
            "alt": "DC_Lab_12.8._Create_Closed_Flow_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Create_Closed_Flow_3.png",
            "alt": "DC_Lab_12.8._Create_Closed_Flow_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Publish_Widget_1.png",
            "alt": "DC_Lab_12.8._Publish_Widget_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Verify_1.png",
            "alt": "DC_Lab_12.8._Verify_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab_12.8._Verify_2.png",
            "alt": "DC_Lab_12.8._Verify_2"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "HTML w3school Editor (www.w3schools.com)",
            "url": "https://www.w3schools.com"
          },
          {
            "label": "GitHub page with Webex Connect Flows (github.com, as linked)",
            "url": "https://github.com"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "HTML w3school Editor (www.w3schools.com)",
            "url": "https://www.w3schools.com"
          },
          {
            "label": "GitHub page with Webex Connect Flows (github.com, as linked)",
            "url": "https://github.com"
          }
        ],
        "notes": [
          "Further verify screenshots alt: DC_Lab.12.8_Verify_3/4/5 — Page shows further screenshots by alt text only in the fetched text (image URL footnote capped at first 100 images); alt names are listed in notes, src not invented."
        ]
      },
      {
        "heading": "Lab.12.9 - Facebook Messenger Channel Configuration (EASY, 25 min)",
        "body": "Basic FBM integration: initiate Messenger contact, accept/respond as agent. Prereq: admin credentials, Lab 12.5, Facebook account.",
        "steps": [
          "1 Facebook Page: login Facebook, Create a Page (business page), Name + Category, Create Page.",
          "2 Asset: Connect Assets > Apps > Configure New App > Messenger > Add Messenger Page; authenticate FB account, select page, accept default permissions, select Business Page, name, Save; Register to Webex Engage > select service > Register; confirm; note M.Me link + numeric Facebook Page ID in it, and app ID from Assets list — both needed in flow.",
          "3 Entry Point/Queue: FBM_EP (Social Channel, Social Type Facebook Messenger, asset as configured); FBM_Q (Social Channel, Longest Available Agent, Add Group agent teams, Maximum Time in Queue 300).",
          "4 Flow: download Facebook Inbound Flow.workflow.zip from GitHub, unzip; My First Service > FLOWS > CREATE FLOW 'FBM Inbound Flow', Work Flow, Upload, CREATE, SAVE; Save Configure APP Event defaults; gear > Custom Variables FBPageID + appid from Step 2, Save; Queue Task FBM_Q; Resolve Conversation Flow Id from URL; Make Live with asset, wait 2 min, verify published.",
          "5 Verification: Agent Desktop Available; open M.Me URL in same authenticated browser session; start chatting, accept contact on desktop, reply (seen in FBM tab), end contact, wrap-up, close."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "Facebook Business page setup (www.facebook.com)",
            "url": "https://www.facebook.com"
          },
          {
            "label": "GitHub page (github.com, as linked)",
            "url": "https://github.com"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          },
          {
            "label": "Facebook Business page setup (www.facebook.com)",
            "url": "https://www.facebook.com"
          },
          {
            "label": "GitHub page (github.com, as linked)",
            "url": "https://github.com"
          }
        ],
        "notes": [
          "Screenshots alt: DC_Lab_12.9_Facebook_Page_configuration, FM1-FM10, DC_Lab_12.9_Create_Entry_Point_and_Queue, DC_Lab_12.9_Create-Upload_Facebook_Messenger_flow, FC1-FC8 — Page shows further screenshots by alt text only in the fetched text (image URL footnote capped at first 100 images); alt names are listed in notes, src not invented."
        ]
      },
      {
        "heading": "Lab.12.10 - SMS Channel Configuration (EASY, 20 min)",
        "body": "SMS configurations in Connect: initiate SMS contact, accept/respond as agent. Prereq: portal/desktop/Connect URL, admin + agent credentials, SMS procurement completed via PSM, number assigned in tenant.",
        "steps": [
          "1 Procurement: SMS numbers cannot be procured directly from WxCC-integrated Connect tenant, not assigned by default; partners work with PSM; backend operations assigns numbers; complete before proceeding.",
          "2 Asset: Connect Assets > Numbers; select number > Manage > Register to Webex Engage > select service, register. Management Portal Provisioning > Entry Points > New: unique name, channel social, Social Type SMS, Asset from Connect, Save. Provisioning > Queues > New Queue: unique name, Social Channel, required details, Save.",
          "3 Workflow: download SMS Inbound Flow.workflow.zip (webexcc-digital-channels/Webex Connect Flows/v3.0/Template/Media Specific Workflows) from GitHub, unzip; service > FLOWS > CREATE FLOW 'SMS Inbound Flow', Work Flow, Upload, CREATE; select Incoming number, Save.",
          "4 Modify flow: Resolve Conversation Flow ID from URL; Queue Task select created queue; each SMS node enter from Number variable from right pane, Save (repeat all SMS nodes); Save flow, Make Live; agent desktop login, SMS configured number, accept interaction, test conversation, end + Wrapup Code."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": [
          "Screenshots alt: 12.10.1-12.10.12 incl. 12.10.8.1 — Page shows further screenshots by alt text only in the fetched text (image URL footnote capped at first 100 images); alt names are listed in notes, src not invented."
        ]
      },
      {
        "heading": "Lab.12.11 - WhatsApp Channel Configuration (EASY, 25 min)",
        "body": "Basic WhatsApp integration: initiate WhatsApp contact, accept/respond as agent. Prereq: admin credentials, WhatsApp number for tenant, Lab 12.5; numbers cannot be procured directly from tenant — work with PSM/partners for production.",
        "steps": [
          "1 Verify assignment: Connect Assets > App verify number assigned (page text says SMS number); note APP ID; actions Manage; note Number + WABA ID for flow.",
          "2 Register asset: Manage > Register to WebexCC > select service; verify option disabled with registration time/service message.",
          "3 Entry Point/Queue: WhatsApp_EP (Social Channel, Social Type WhatsApp, assigned asset); WhatsApp_Queue (Social Channel, Add Group agent teams, Maximum Time in Queue 300).",
          "4 Flow: download Whatsapp Inbound Flow.workflow.zip from GitHub, unzip; My First Service > FLOWS > CREATE FLOW 'WhatsApp Inbound Flow', Work Flow, Upload, CREATE; Configure WhatsApp Event incoming message trigger, Save; Custom variables WANumber + appid from Step 1; Queue Task WhatsApp_Queue; Resolve Conversation Flow Id from URL; Make Live, wait 2 min, verify Live.",
          "5 Verification: Agent Desktop Available; add WhatsApp number as mobile contact (pod number, screenshot reference only), open WhatsApp, send message; Accept contact, reply, end, wrap-up, close."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": [
          "Screenshots alt: DC_Lab_12.11_Verify_Whatsapp_Number_Assignment, DC_Lab_12.11_Whatsapp_Asset_registration_to_WebexCC1, DC_Lab_12.11_Whatsapp_Entry_Point_and_Queue_creation, DC_Lab_12.11_Create-Upload_Whatsapp_flow, WA1-WA8 — Page shows further screenshots by alt text only in the fetched text (image URL footnote capped at first 100 images); alt names are listed in notes, src not invented."
        ]
      },
      {
        "heading": "Lab.12.12 - Connect Templates (EASY, 20 min)",
        "body": "Connect templates send notifications from flows to end user via digital channels; configuration steps + examples.",
        "steps": [
          "Understanding: referenced in various flows; send flow-to-user messages; text/URLs/forms; parameters differ per channel. Create: Connect Tools > Templates > Add new Template > Manage Template select Channel + parameters.",
          "Chat Form template: Live Chat/In-App Messaging, Name, Message Type Form, Title, Add Field, Preview, Save; use in Pre-chat form + Receive nodes, save + make flow live; user gets form in widget, details forwarded to accepting agent.",
          "Email template: Channel Email, Name, Reference ID, Template Type, Subject, save; Email Composer canvas + building blocks, Save & Exit; insert Email node after Queue Task (Email Type/Template Type/Template), make live; user notified after queueing.",
          "SMS template: Channel SMS, Name, Message Type, Message, Template Type, save; insert SMS node after Queue Task with Template, make live; user notified after queueing."
        ],
        "code": [],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": [
          "Screenshots alt: DC_Lab.12.12_Create_Connect_1/2/5/6_1/6_2/7/8 — Page shows further screenshots by alt text only in the fetched text (image URL footnote capped at first 100 images); alt names are listed in notes, src not invented."
        ]
      },
      {
        "heading": "Lab.12.13 - Engage Templates (EASY, 25 min; TOC sub-items 5 min each)",
        "body": "Engage templates = agent quick replies from Agent Desktop on any digital channel.",
        "steps": [
          "Understanding: usable only after accepting conversation; agent can edit unless prohibited; template groups organize; each template in a group, for one/many channels; bulk upload; categories Start/End/Followup; variables e.g. system.customer_name, system.customer_id, system.customer.mobile_no, system.asset, system.customer_email_address.",
          "[Optional] Group: Engage (New Digital Channels) > Assets > Templates > '+' near TEMPLATE GROUPS, name, Add; delete via bin icon.",
          "Create template: Assets > Templates > group > Add template; example Livechat start template Template ID HelloTemplate, Text 'Hello @@system.customer_name@@, How can I help you today?', Lock Template Disabled (lock prevents agent editing); typing @@ lists variables; edit/delete via Actions.",
          "Bulk upload: Assets > Templates > Upload template > Download sample CSV; fill per Help Notes, delete Help Notes, save; upload file; no conflicts > Proceed; processing > OK; template added.",
          "Verify: start web chat, select template in Agent Desktop, send."
        ],
        "code": [
          "Hello @@system.customer_name@@, How can I help you today?"
        ],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": [
          "Screenshots alt: DC_Lab.12.13_Create_Engage_1-6, DC_Lab.12.13_Bulk_Engage_1-7, DC_Lab.12.13_Validate_1-3 — Page shows further screenshots by alt text only in the fetched text (image URL footnote capped at first 100 images); alt names are listed in notes, src not invented."
        ]
      },
      {
        "heading": "Lab.12.14 - Introduction to BOTs (MED, 20 min)",
        "body": "Bot Builder interface for configuring/orchestrating bots in Connect; Read & Understand, no configuration steps. Prereq: Connect URL, admin credentials.",
        "steps": [
          "Bot Builder: cloud bot creation/testing/hosting/analyzing/editing; flow rules, context retention, omni-channel, live agent handover, orchestration, one-click testing, business-system integration, enterprise security/privacy, analytics, custom reports. Types: Q&A Bots (knowledge base Q&A), Task Bots (multi-turn data collection), NLP Pipelines (customized behavior).",
          "Access: Connect App Tray > Bot Builder; menu left, config center-right; Dashboard bot cards by type (+ New), Analytics utilization/performance, Help opens help.imiconnect.io (APP TRAY > Bot Builder).",
          "Q&A navigation: Dashboard > Q&A bots > + New Q&A Bot; Name/Unique Name, text orientation, optional Allow feedback (thumb up/down), Allow agent handover, Done. Settings Profile/Management (disable, feedback)/Handover. Articles = question utterances (Default Utterance = Title, alternatives) + answer; Categories; edit response; Train then Live; default articles included. Testing one-click; Curation human-in-the-loop for underwhelming cases; Session history CSV download; History version control/revert.",
          "Task navigation: Dashboard > Task bots > + New Task Bot (page text repeats Q&A wording in places); Name/Unique Name, orientation, optional feedback, Done. Settings as above. Training: Intents (utterances) + Entities (List/Time/Date etc.), auto/manual mapping, Slots trigger actions, entities reusable/stored in Responses; Train then Live. Responses Templates per channel/conditions; Update then Live; Agent Handover Response escalates in flow. Testing/Curation/Session/History as Q&A."
        ],
        "code": [],
        "images": [],
        "videos/links": [],
        "links": [],
        "notes": [
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ]
      },
      {
        "heading": "Lab.12.15 - Q&A BOTs (MED, 25 min)",
        "body": "Create QnA bot + article, preview, test cases, curation. Prereq: portal/desktop/IMI Connect URL, admin + agent credentials, sample Facebook Flow configured. (First steps of section 1 were in the rate-limited gap; steps below are the retrieved Preview/Testing/Curation text.)",
        "steps": [
          "Preview: once Article added, click preview top-right and test the BOT; Session to check user input matching with Article.",
          "Bot testing: Connect > BOT Builder > bot created earlier > Testing > add test case > execute > session to validate.",
          "Curation: ensure feedback enabled under sessions; preview inputs; if response unexpected click red down-thumb to downvote; curation menu: admin can change response, add new article, or attach response to existing Article."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Q&A BOTs video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/X2HnaG3PVeo"
          }
        ],
        "links": [
          {
            "label": "Q&A BOTs video (YouTube embed)",
            "url": "https://www.youtube-nocookie.com/embed/X2HnaG3PVeo"
          }
        ],
        "notes": [
          "Gap: opening create-bot steps of 12.15 section 1 not retrieved (429); not invented."
        ]
      },
      {
        "heading": "Lab.12.16 - Task BOTs (HARD, 30 min)",
        "body": "Create Task Bot in Bot Builder, collect customer info, pass to chat agent, incorporate into Connect flow. Prereq: Connect URL/admin, previously built+tested Connect flow, test agent.",
        "steps": [
          "1 Create bot: App Tray > Bot Builder > Dashboard (page says Select 'Q&A bots' > + New Q&A Bot — wording as published); Name/Unique Name, leave other settings, Done. Training > Entities > + Create entity (Name + Entity Type, Save, repeat). Training > Intents > + Create Intent: descriptive name, utterances incl. entity words (auto-highlighted, Slots; mandatory entities need Retries + Template Key prompt; at least 3 alternative utterances with entities recommended); select/create final Response; ${} system variables, ${entity.YOURENTITYNAME} for entity value (required entities only to avoid empty); Save > back > Train (comment mandatory) > Continue > Make Live (comment optional); optional Preview chat test.",
          "2 Add to flow: recommended loop on Task Bot node, interrupted by Branch check or Agent Handover; or no loop = static subsequent actions; add only after Create/Re-open Conversation ID and Task nodes; loop Timeout/Failure to Close Conversation + Close Task. Steps: service Edit > Settings > Custom Variables create BotInputMessage; Incoming Message Transition Actions assign BotInputMessage=$(n2.messenger.message); make space after Create Conversation, remove Successful link, drag Task Bot node, connect Successful to it; edit Task Bot: BOT name, message $(BotInputMessage), channel, PS ID $(n2.messenger.psId); Timeout/Failure to Close Conversation.",
          "Channel node after Task Bot Successful (OnSuccess): copy existing channel config, Message=$(nX.taskbot.text_response); Failure to Close. Branch node: VARIABLE $(nX.taskbot.text_response), Condition Equals, VALUE = Goodbye Response Template text; Failure/Successful(Branch 1) to Close Conversation. Receive node: channel event, MAX TIMEOUT e.g. 120s, channel ID, Event Incoming Message, Transition Action On-leave Set Variable BotInputMessage=$(nX.receive.message); Failure to Close, Successful back to Task Bot (loop). Timeout channel message 'Sorry we didn't hear back from you, please contact us again later' to Close. Agent-handover channel node Message=$(nX.taskbot.text_response) (onAgentHandover auto-selected). Append Conversation: Method Append, Node Runtime Auth predefined, Channel, Conversation ID $(conversationId), Direction Inbound, Text $(nX.taskbot.text_response), Timestamp $(n2.messenger.ts), Attachments $(parseDataAttachment); Timeout/Failure to Close, Successful to Create Task; channel Successful to Append. Save, Make Live.",
          "3 Testing: agent desktop login; send message on preferred channel; converse with bot, provide Entities; escalate to agent; agent converses with customer."
        ],
        "code": [
          "BotInputMessage = $(n2.messenger.message)  /  $(nX.receive.message)",
          "Task Bot message: $(BotInputMessage); PS ID: $(n2.messenger.psId); response: $(nX.taskbot.text_response)",
          "${entity.YOURENTITYNAME}"
        ],
        "images": [],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": [
          "On escalation agent receives only last bot response; put entity values in Agent Handover Response, or add Append Conversation after each Channel/Receive node for full transcript."
        ]
      },
      {
        "heading": "Lab.12.17 - Event Scheduler (MED, 15 min per TOC; sub-items HARD/HARD/EASY)",
        "body": "Objective: what Event Scheduler is, how it works, configuration options. Option 1 SMS Event: send SMS by processing a file, one column must contain recipient phone number(s). Option 2 Custom Event: trigger rules/flows for selected custom event, required variables in file. Try either or both. Prereq: admin credentials, at least one SMS number provisioned, Excel/CSV editor, previous Pre-configuration + Email Configuration labs. TOC: Introduction Read & Understand HARD 5 min, Schedule SMS Event Practical HARD 5 min, Schedule Custom Event Practical EASY 10 min. Event Scheduler sends SMS or schedules execution of Connect rules/live flows by uploading a file (UI or SFTP); App Tray > Event Scheduler (new tab): Scheduler (create/manage), Logs (trigger executions last 6 months), SFTP (external data sources), Settings (Social Hours/business hours and holidays).",
        "steps": [
          "1. Introduction: Webex Connect > App Tray > Event Scheduler; Scheduler/Logs (last 6 months)/SFTP/Settings (Social Hours, holidays).",
          "2. Schedule SMS Event: App Tray > Event Scheduler > Scheduler > Add Schedule > SMS.",
          "2 cont.: Select Service, SMS Type=TEXT, Sender ID=number SMS sent from, Extra Parameters only if in-country regulation requires; Next.",
          "2 cont.: CSV/Excel columns MessageType (at least one 'SMS' and one 'email' entry), Destination (SMS numbers/email addresses), CustomerName; save file.",
          "2 cont.: Upload File (or existing SFTP connection); after import/validation select Recipient Variable = Destination column.",
          "2 cont.: Build Message Body using $(ColumnName) for column values; Next; name the Event; Next; choose schedule; Save.",
          "3. Schedule Custom Event sequence: Create new Integration -> Create a new Flow -> Create a new Schedule. Use case: Appointment Reminder via SMS/Email to a customer list; source file holds destination addresses, names, dates.",
          "3.1 Create Integration: Connect > Assets > Integrations > Add Integrations > Custom Event; name e.g. 'EVENT Appointment Reminder'; parameters type (String), name (String), destination (String); leave rest unchanged; Save.",
          "3.2 Create Flow: Services > desired service > Flows > Create Flow; name e.g. AppointmentReminder, Method=New Flow, Start from Scratch, Create; Trigger Category=Custom Event; Configure Custom Event node: Select Event='EVENT Appointment Reminder' (parameters auto-populate), Save.",
          "3.2 Branch: drag Branch node, connect Configure Custom Event to it, double-click to edit; Branch 1 VARIABLE=Start > customEvent.type, Condition=Equals, VALUE=email, rename EMAIL; Add Branch; Branch 2 VARIABLE=customEvent.type, Equals, VALUE=SMS, rename SMS; Save.",
          "3.2 Nodes: add 2x Email nodes + 1x SMS node. Email#1: Destination Type=Email Id, Destination=$(n2.customEvent.destination), From Name=Booking Reminder, Email Type=Text, Subject='Gentle reminder about your booking', Message='Hi $(n2.customEvent.name), we would like to remind you that your appointment is tomorrow!'; Save.",
          "3.2 SMS node: Destination Type=msisdn, Destination=$(n2.customEvent.destination), From Number=selected SMS number, Message Type=Text, same reminder message; Save.",
          "3.2 Email#2 (error): Destination Type=Email Id, Destination=administrator email, From Name=Booking Error, Email Type=Text, Subject='Error message from AppointmentReminder flow', Message with Type/Name/Destination variables and 'The message has not been delivered.'; Save.",
          "3.2 Settings icon (top-right near Save): enable Descriptive logs, Enabled for=60 (one hour), Save; Save flow.",
          "3.2 Outcomes: drag Successful Outcome of SMS/Email nodes to empty canvas > Node Event=OnSuccess, Flow Result=101 Success, Save; Error Outcome > OnError, Flow Result=102 Error; Error Outcome > OnPolicyFail, Flow Result=102 Error.",
          "3.2 Connect Branch Successful Outcome to Email#1 (select EMAIL), to SMS (select SMS), to Email#2 ('None of the above' auto-selected); Branch Error Outcome to Email#2.",
          "3.2 MAKE LIVE: select preconfigured Email Application (outbound emails), Make Live. Prepare CSV with MessageType/Destination/CustomerName columns as in SMS event; save.",
          "3.3 Create Schedule: App Tray > Event Scheduler > Add Schedule > Custom Event; select Service containing AppointmentReminder flow and 'EVENT Appointment Reminder' in Select Event / Inbound Webhook; Next.",
          "3.3 Upload File: drag/drop spreadsheet; map Custom Event parameters to file column headers; page shows Total/Valid/Invalid/Duplicate rows; Next; name 'Appointment Reminder Schedule'; Next; schedule=Immediate (executed 2 minutes later); Save."
        ],
        "code": [
          "CSV columns: MessageType,Destination,CustomerName  (MessageType entries: SMS / email)",
          "Custom Event parameters: type (String), name (String), destination (String)",
          "Branch: customEvent.type Equals email -> EMAIL; Equals SMS -> SMS",
          "Destination: $(n2.customEvent.destination)  Message: Hi $(n2.customEvent.name), we would like to remind you that your appointment is tomorrow!",
          "Error message variables: Type = $(n2.customEvent.type) / Name = $(n2.customEvent.name) / Destination = $(n2.customEvent.destination)"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.17_Introduction_EventScheduler.png",
            "alt": "DC_Lab.12.17_Introduction_EventScheduler"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.17_Schedule_SMS_Event1.png",
            "alt": "DC_Lab.12.17_Schedule_SMS_Event1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.17_Schedule_Custom_Event.png",
            "alt": "DC_Lab.12.17_Schedule_Custom_Event"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.18 - Inbound Webhooks (HARD, 35 min)",
        "body": "TOC: Creating an Inbound webhook flow Practical MED 15 min, Creating a voice flow in flow control Practical HARD 15 min, Test the Inbound Webhook Practical EASY 5 min. Objective: Inbound Webhooks generate a unique endpoint embedded into applications to notify Webex Connect of events on business systems; lab generates an email to a customer who initiated contact through a voice call. Prereq: admin credentials WxCC + Webex Connect, knowledge of Connect flows and basic troubleshooting.",
        "steps": [
          "1. Create Inbound Webhook: Assets > Integrations (left nav) > Add Integration > Inbound Webhook.",
          "1 cont.: Enter unique name and JSON data (see code), Parse and Save; save the Webhook URL for future reference.",
          "1 cont.: Navigate to Service created earlier, Create blank Flow; unique flow name, Create flow; Trigger Category=Webhook; select the Webhook created, Save.",
          "1 cont.: Drag Email node from left pane, connect the two nodes; double-click Email node, set settings/details as shown on page, Save; Save flow and make Live.",
          "2. Voice flow in Flow Control: login to WxCC management portal > Flow Control; create simple flow sending Outage details as email: main menu prompt takes caller pressing 1 to an HTTP Request node.",
          "2 cont.: HTTP Request node triggers the Webhook with message in request body (see code); Save and publish flow.",
          "3. Test: call Entry Point associated with the voice flow; make selection (1), call disconnects; check destination email inbox entered in Connect flow to confirm email received."
        ],
        "code": [
          "Webhook JSON (as shown): { \"outage\": \"outage notification\", \"maintenance\": \"maintenance notification\" }",
          "HTTP Request Body: { \"outage\": \"Current power outages are applicable for the suburbs 2118, 2456, 2761, 2229\" }"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.1.png",
            "alt": "12.18.1.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.2.png",
            "alt": "12.18.2.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.3.png",
            "alt": "12.18.3.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.4.png",
            "alt": "12.18.4.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.5.png",
            "alt": "12.18.5.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.6.png",
            "alt": "12.18.6.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.7.png",
            "alt": "12.18.7.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.8.png",
            "alt": "12.18.8.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.9.png",
            "alt": "12.18.9.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.10.png",
            "alt": "12.18.10.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.11.png",
            "alt": "12.18.11.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.18.12.png",
            "alt": "12.18.12.png"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.19 - Troubleshooting (MED, 60 min)",
        "body": "TOC: Understanding troubleshooting capabilities Read & Understand MED 15 min, Debugging a flow MED 15 min, Most common issues MED 30 min. Objective: introduce troubleshooting capabilities for digital channels in Webex Connect, examples of most common issues and fixes. Prereq: WxCC Management Portal/Agent Desktop/Connect URLs, admin credentials Management + Engage + Connect, at least one flow created/published. Note: verify all digital channel configuration completed before troubleshooting. Capabilities: Export Logs tool and flow-builder debugger.",
        "steps": [
          "1.1 Export Logs: Connect Portal > Tools > Export Logs; download inbound/outbound events as XLSX for any Service/Asset/Channel and timeframe to check whether message was received/sent.",
          "1.1 Example inbound: Number or App=Chat_asset, Channel Event=Incoming Message, Period=Last 7 days, Download; file shows timestamps, IDs, message text.",
          "1.1 Example outbound: Service=My First Service, Channel=Live Chat / In-App Messaging, Period=Last 7 days, Download; file shows outbound timestamps/IDs/text.",
          "1.2 Flow Debugger: track flow execution start to end; search by timestamp/Transaction ID; per-node result list with unique Node IDs matching canvas; node call parameters, responses, admin troubleshooting variable values.",
          "1.2 Decryption: debug details encrypted by default; need Decryption Access (Owner has it by default; others granted by Owner). Check Settings > Teammates Decryption Access column; Owner: Edit user, tick Decrypt Logs, Save, verify permission shown.",
          "2. Debugging: Services > service > Flows tab > double-click flow > Debug button (right pane); debugger window at bottom, scalable.",
          "2 cont.: Enter timeframe or Transaction ID, Search; each list line = single flow execution; click Transaction ID hyperlink for execution details in its own tab.",
          "2 cont.: Select list item for details (right side); click DECRYPT LOGS to decrypt; logs show node parameters/results, copy icon copies values; Node ID/Node match canvas, clicked item highlights node with blue border; OUTCOME column shows per-node result incl. error/timeout with details on right.",
          "3.1 Engage Asset not linked to Entry Point: debugger onInvalidChoice on Create Task, 'desc: no valid edge found for the async event'. Fix: check app/asset assigned to flow in Connect; WxCC Management > Provisioning > Entry Points/Queues > Entry Point > Edit; select asset in Asset Name dropdown, Save; if asset missing, create/register it in Connect and recheck.",
          "3.2 Engage authorization not working: onInvalidData on Engage node, 'desc: Authorization not found' = NODE RUNTIME AUTHORIZATION of Search Conversation node broken. Fix: if value=undefined (deleted) select another/create new authorization, Save, make live; if incorrect select proper value, Save, make live; if correct but failing, Assets > Integrations > Webex CC Engage > Manage > Node Authorizations > Update (Actions) > Authorize, provide credentials.",
          "3.3 Webex CC authorization not working: onauthorizationfail on Webex CC node, 'desc: unauthorized, integration: Create Task, method: Create Task'. Fix: select proper NODE RUNTIME AUTHORIZATION, Save, make live; or verify account active on Control Hub, then Assets > Integrations > Webex CC Task > Manage > Node Authorizations > Update > Authorize with credentials.",
          "3.4 Variable missing/empty: onError on Create Task, 'desc: value is mandatory, name: task id' (TASK ID variable e.g. $(flid_na) does not exist/empty). Fix: correct variable name and check value; or create variable with proper value; or (not flexible) replace variable with exact value.",
          "3.5 Wrong variable/parameter value: onAppendMessageFailure on Append Conversation, 'Chat ID provided does not exist' with wrong conversationId. Fix: double-click node, correct CONVERSATION ID value, Save, make flow live."
        ],
        "code": [
          "Export Logs inbound example: Number or App=Chat_asset, Channel Event=Incoming Message, Period=Last 7 days",
          "Export Logs outbound example: Service=My First Service, Channel=Live Chat / In-App Messaging, Period=Last 7 days",
          "Errors: onInvalidChoice / no valid edge found for the async event; onInvalidData / Authorization not found; onauthorizationfail / unauthorized, integration: Create Task; onError / value is mandatory, name: task id; onAppendMessageFailure / Chat ID provided does not exist"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Export_Logs_1.png",
            "alt": "DC_Lab.12.19_Export_Logs_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Export_Logs_2.png",
            "alt": "DC_Lab.12.19_Export_Logs_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Export_Logs_3.png",
            "alt": "DC_Lab.12.19_Export_Logs_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Export_Logs_4.png",
            "alt": "DC_Lab.12.19_Export_Logs_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Export_Logs_5.png",
            "alt": "DC_Lab.12.19_Export_Logs_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Flow_Debugger_1.png",
            "alt": "DC_Lab.12.19_Flow_Debugger_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Flow_Debugger_2.png",
            "alt": "DC_Lab.12.19_Flow_Debugger_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Flow_Debugger_3.png",
            "alt": "DC_Lab.12.19_Flow_Debugger_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_1.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_2.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_3.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_4.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_5.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_6.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_6"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_7.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_7"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Debugging_Flow_8.png",
            "alt": "DC_Lab.12.19_Debugging_Flow_8"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_No_EP_1.png",
            "alt": "DC_Lab.12.19_Error_No_EP_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Engage_Auth_1.png",
            "alt": "DC_Lab.12.19_Error_Engage_Auth_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Engage_Auth_2.png",
            "alt": "DC_Lab.12.19_Error_Engage_Auth_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Engage_Auth_3.png",
            "alt": "DC_Lab.12.19_Error_Engage_Auth_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Engage_Auth_4.png",
            "alt": "DC_Lab.12.19_Error_Engage_Auth_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Engage_Auth_5.png",
            "alt": "DC_Lab.12.19_Error_Engage_Auth_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_WebexCC_Auth_1.png",
            "alt": "DC_Lab.12.19_Error_WebexCC_Auth_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_WebexCC_Auth_2.png",
            "alt": "DC_Lab.12.19_Error_WebexCC_Auth_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_WebexCC_Auth_3.png",
            "alt": "DC_Lab.12.19_Error_WebexCC_Auth_3"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_WebexCC_Auth_4.png",
            "alt": "DC_Lab.12.19_Error_WebexCC_Auth_4"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_WebexCC_Auth_5.png",
            "alt": "DC_Lab.12.19_Error_WebexCC_Auth_5"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_No_Value_1.png",
            "alt": "DC_Lab.12.19_Error_No_Value_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_No_Value_2.png",
            "alt": "DC_Lab.12.19_Error_No_Value_2"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Wrong_Value_1.png",
            "alt": "DC_Lab.12.19_Error_Wrong_Value_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/DC_Lab.12.19_Error_Wrong_Value_2.png",
            "alt": "DC_Lab.12.19_Error_Wrong_Value_2"
          }
        ],
        "videos/links": [],
        "links": [],
        "notes": []
      },
      {
        "heading": "Lab.12.20 - Creating Custom Nodes (MED, 30 min)",
        "body": "TOC: Adding a Custom Node Practical MED 15 min, Demo Read & Understand EASY 15 min. Objective: creation of custom node and demo of usage; custom nodes configure reusable integrations with existing business systems/third-party applications using REST/SOAP APIs; sample integrates with WxCC and updates Site name via calling into Entry Point. Prereq: admin credentials Webex Connect portal.",
        "steps": [
          "1.1 Login to Webex Connect portal; left column navigate to Integrations.",
          "1.2 Add Integration > select Custom Node; name it, select 'Custom Nodes' under Node Category, OK; use Attendee ID in name for tracking, e.g. AttendeeID_CustomNode.",
          "1.3 Settings tab REST API (specific to target system): Step 1 Configure Authorization, Step 2 Configure Headers, Step 3 Configure Body, Step 4 Configure Response.",
          "1.4 Node UI tab (optional): settings specific to target business/third-party system.",
          "2. Demo: quick demo via calling EP into Webhook to invoke custom node to update WxCC Site name (diagram/video on page)."
        ],
        "code": [
          "Node Name example: AttendeeID_CustomNode"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.20_CustomNodeIntegrations.png",
            "alt": "Lab12.20_CustomNodeIntegrations"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.20_CustomNodeAddIntegrations.png",
            "alt": "Lab12.20_CustomNodeAddIntegrations"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.20_CustomNodeCreateNew.png",
            "alt": "Lab12.20_CustomNodeCreateNew"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.20_CustomNodeDemo.png",
            "alt": "Lab12.20_CustomNodeDemo"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "Webex Connect Portal (as linked on page)",
            "url": "https://wxcctrainingpod29.us.webexconnect.io"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "Webex Connect Portal (as linked on page)",
            "url": "https://wxcctrainingpod29.us.webexconnect.io"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": [
          "Note on page: the ppt in the video has an error — HTTP Request to Webhook is a POST request; refer to diagram."
        ]
      },
      {
        "heading": "Lab.12.21 - Events and Triggers (MED, 30 min)",
        "body": "Page heading: 'Lab.12.21 - Event and Triggers'. TOC: Creating an Inbound webhook flow Practical MED 15 min, Creating an Event in Webex Engage Portal Practical MED 10 min, Test the Event Trigger Practical EASY 5 min. Objective: configure Events and Triggers in Engage Portal; once configured, invoked by an agent handling digital interactions. Prereq: admin credentials WxCC + Connect, working inbound chat and routed flow, knowledge of Connect flows/basic troubleshooting.",
        "steps": [
          "1. Inbound Webhook flow: Connect > Assets > Integrations > Add Integration > Inbound Webhook; unique name, copy Webhook URL aside, Save.",
          "1 cont.: Relevant Service (left pane) > Create Blank Flow; flow name, Create; Trigger category=Webhook; select Webhook name, paste JSON (see code), Parse, Save.",
          "1 cont.: Drag Email node to canvas, connect nodes; open Email node, enter Destination ID, From Name, Message, Subject; Save; Save flow, make live.",
          "2. Event in Engage: WxCC Management Portal, cross-launch Engage (left pane); Groups > Default > Default Team; Events and Rules > Add new event.",
          "2 cont.: Enter unique name, Method, Webhook URL, payload as Key Value pairs; Add Param to enter parameters (email), repeat to create url parameter.",
          "3. Test: Agent Desktop, initiate chat, accept session, click lightning bolt icon, select trigger, Next; enter email address and url, press Trigger; check recipient mailbox to validate email received."
        ],
        "code": [
          "Webhook JSON (as shown): { \"email\": \"xxx@cisco.com\", \"url\": \"https://www.cisco.com/\" }"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_1.png",
            "alt": "12.21_1"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_2.png",
            "alt": "12.21_2.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_3.png",
            "alt": "12.21_3.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_4.png",
            "alt": "12.21_4.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_5.png",
            "alt": "12.21_5.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_6.png",
            "alt": "12.21_6.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_7.png",
            "alt": "12.21_7.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_8.png",
            "alt": "12.21_8.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_10.png",
            "alt": "12.21_10.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_11.png",
            "alt": "12.21_11.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_12.png",
            "alt": "12.21_12.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_13.png",
            "alt": "12.21_13.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_14.png",
            "alt": "12.21_14.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_15.png",
            "alt": "12.21_15.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_16.png",
            "alt": "12.21_16.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_17.png",
            "alt": "12.21_17.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_18.png",
            "alt": "12.21_18.png"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/12.21_19.png",
            "alt": "12.21_19.png"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.22 - Global and Flow variable support in Digital channels (MED, 45 min)",
        "body": "TOC: Fetching and Reporting Global variable Practical MED 15 min, Configuring Flow variables MED 15 min, Transfer Global and Flow variable values between Webex Connect flows MED 15 min. Objective: Global variables centrally configured/reported in WxCC, fetched via Connect flows; Flow variables configured locally in Connect flows, not reportable; behavior same as telephony; both transferable between flows (chat form entries inbound chat flow -> routed flow on agent accept). Prereq: admin credentials WxCC + Connect, working inbound chat/routed flow, knowledge of Global variables and Analyzer. Note: page text also refers to this as 12.24.3 / Lab12.24 images.",
        "steps": [
          "1.1 WxCC administration portal > Global Variables; create/select variable, Attendee ID in name e.g. AttendeeID_GV: Type=String, Default Value=preferred, Make Reportable=Yes, Make Agent Viewable=Yes, Desktop Label=preferred, Agent Editable=Yes.",
          "1.2 Connect > inbound chat flow > Edit; delete connection Queue Task -> Update Conversation; drag Set Variable between them and connect.",
          "1.2 Configure Set Variable: Method Name=Select Global Variable, Node Runtime Authorization=tenant-configured, Task ID=$(flid), select Global Variable from WxCC, Set Variable=leave default; Save, make live; new chat, observe value in Agent Desktop interaction panel; capture Session ID from Agent Desktop address bar on accept.",
          "1.3 Analyzer: Reporting and Analytics (WxCC left column); new visualization with Session ID + Global Variable (video example DavidGV1), report filter=captured Session ID; Run, observe value.",
          "1.4 Chat session 2: edit Set Variable Global value to non-default before chat, capture Session ID, re-run Analyzer report with Session ID filter, observe reported value.",
          "2.1 Flow Variables: Connect inbound chat flow > Edit; delete Set Variable -> Update Conversation connection; drag second Set Variable between first Set Variable and Update Conversation, connect.",
          "2.1 Configure: Method Name=Select Flow Variable, Node Runtime Authorization=tenant, Task ID=$(flid), Set Variable Name=AttendeeID_FV, Type=String, Value (as shown), enable Make agent viewable, Description/Desktop Label=preferred, check Agent Editable; Save; Save flow, make live; new chat, observe value in interaction panel. Flow variables not reportable in Analyzer.",
          "3. Transfer objective: transfer chat form input + Global variable values from inbound chat flow to channel-agnostic routed flow for Agent Desktop screen pop.",
          "3.2 Routed flow > Edit > gear icon (top right) > Custom Variables; add Global + Flow variables (case-sensitive).",
          "3.2 Double-click Extract Task Variables node; insert JavaScript (see code) under Configuration tab just before last line, adapting italic variable names.",
          "3.2 Same node > Transition Actions (Optional): add Custom variables under Time=On-leave, Action=Set variable, mapped to extracted Global/Flow variables; scroll down, add both variables to Debug Log if required.",
          "3.2 Save; double-click Screen Pop node, add Query Parameters as shown on page image; Save, make live; new chat, observe Screen Pop address bar on Agent Desktop accept — both variables transferred to routed flow."
        ],
        "code": [
          "Global Variable: Name=AttendeeID_GV, Type=String, Reportable=Yes, Agent Viewable=Yes, Agent Editable=Yes; Set Variable Task ID=$(flid)",
          "Flow Variable: Name=AttendeeID_FV, Type=String, Make agent viewable, Agent Editable; Task ID=$(flid)",
          "// function to extract fields into flow usable variables\nfunction extractVariable(varname) {\n  for (var i = 0; i < responseArray.length; i++) {\n    var object = responseArray[i];\n    if (object.name == varname) { return object.value; }\n  }\n}\n//Extracting NatureOfRequest and DavidGV1 variables set in the live chat inbound flow\nvar natureOfRequest = extractVariable(\"NatureOfRequest\");\nvar davidGV1 = extractVariable(\"DavidGV1\");"
        ],
        "images": [
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.1_GVFirst.png",
            "alt": "Lab12.24.1_GVFirst"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.1_GVSecond.png",
            "alt": "Lab12.24.1_GVSecond"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.1_GVThird.png",
            "alt": "Lab12.24.1_GVThird"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.3_TxFirst.png",
            "alt": "Lab12.24.3_TxFirst"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.3_TxBetweenFirstSecond.png",
            "alt": "Lab12.24.3_TxBetweenFirstSecond"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.3_TxAftBetweenFirstSecond.png",
            "alt": "Lab12.24.3_TxAftBetweenFirstSecond"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.3_TxSecond.png",
            "alt": "Lab12.24.3_TxSecond"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.3_TxThird.png",
            "alt": "Lab12.24.3_TxThird"
          },
          {
            "src": "https://webexcc-sa.github.io/labs/assets/images/Lab12.24.3_TxLast.png",
            "alt": "Lab12.24.3_TxLast"
          }
        ],
        "videos/links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "links": [
          {
            "label": "Control Hub",
            "url": "https://admin.webex.com"
          },
          {
            "label": "US Portal",
            "url": "https://portal.wxcc-us1.cisco.com/portal"
          },
          {
            "label": "US Agent Desktop",
            "url": "https://desktop.wxcc-us1.cisco.com"
          },
          {
            "label": "UK Portal",
            "url": "https://portal.wxcc-eu1.cisco.com/portal"
          },
          {
            "label": "UK Agent Desktop",
            "url": "https://desktop.wxcc-eu1.cisco.com"
          },
          {
            "label": "EMEA Portal",
            "url": "https://portal.wxcc-eu2.cisco.com/portal"
          },
          {
            "label": "EMEA Agent Desktop",
            "url": "https://desktop.wxcc-eu2.cisco.com"
          },
          {
            "label": "ANZ Portal",
            "url": "https://portal.wxcc-anz1.cisco.com/portal"
          },
          {
            "label": "ANZ Agent Desktop",
            "url": "https://desktop.wxcc-anz1.cisco.com"
          },
          {
            "label": "Webex Connect Documentation",
            "url": "https://help.imiconnect.io/"
          }
        ],
        "notes": []
      },
      {
        "heading": "Lab.12.23 - Providing Digital Channels feedback (EASY, 5 min)",
        "body": "Providing Digital Channels feedback: 'We are seeking your feedback on the Digital Channel capabilities. By participating in this survey, you will help us to improve the quality of our products' — survey form linked on page. Page ends: 'Congratulations, you have completed this section!'",
        "steps": [
          "Open the feedback survey form linked on the page and submit feedback on Digital Channel capabilities."
        ],
        "code": [],
        "images": [],
        "videos/links": [
          {
            "label": "Digital Channels feedback survey",
            "url": "https://forms.gle/qDRF2hYdkZHr5owa8"
          }
        ],
        "links": [
          {
            "label": "Digital Channels feedback survey",
            "url": "https://forms.gle/qDRF2hYdkZHr5owa8"
          }
        ],
        "notes": []
      }
    ]
  }
];
if (typeof window !== 'undefined') window.CONTENT_C = CONTENT_C;
if (typeof module !== 'undefined' && module.exports) module.exports = CONTENT_C;
