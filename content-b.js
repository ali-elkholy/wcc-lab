// Labs 5-8 content, transcribed/summarized faithfully from https://webexcc-sa.github.io/labs/
// Each section: heading, body, steps[], code[], images[{src,alt}], videos[{label,url}], links[{label,url}], notes[]
const _cx = (file, alt) => ({ src: "https://webexcc-sa.github.io/labs/assets/images/CX/" + file, alt });
const _an = (file, alt) => ({ src: "https://webexcc-sa.github.io/labs/assets/images/Analyzer/" + file, alt });
const _em = (file, alt) => ({ src: "https://webexcc-sa.github.io/labs/assets/images/EM/" + file, alt });
const _jds = (file, alt) => ({ src: "https://webexcc-sa.github.io/labs/assets/images/JDS/" + file, alt });

const LABS_CONTENT_B = [
{
  id: 5, title: "Analyzer Deep Dive", difficulty: "MID", duration: "120 min",
  sourceUrl: "https://webexcc-sa.github.io/labs/pages/Analyzer/",
  overview: "Hands-on lab giving fundamental and advanced knowledge of Webex Contact Center data and analytics: data points and metrics across existing and new capabilities, stock reports and dashboards, and step-by-step design/build of analytic Visualizations and Dashboards to capture business & operational KPIs and actionable insights. It also covers new capabilities around the new cloud Data platform, with tips and tricks to mine data for key insights. Topics: Admin Portal Dashboard and Analyzer UIs (EASY, 25 min), Getting Data Insight using Stock Visualizations (EASY, 35 min), Understanding Data and Creating Custom Visualizations (MEDIUM, 60 min), Dashboards (EASY, 20 min), New Data Insights (HARD, 65 min), Agent Data Insights (EASY, 25 min), Supplementary Data Capabilities (EASY, 25 min), Using Data APIs (Read & Understand, MEDIUM, 10 min).",
  objectives: [
    "Familiarize yourself with Analyzer UI features, access controls/permissions and the default Admin Portal dashboards",
    "Execute stock visualizations and use them to create custom visualizations for business requirements",
    "Understand the data repositories (CSR, CAR, ASR, AAR) and create custom realtime/chart visualizations",
    "Run stock dashboards and create a custom dashboard",
    "Explore new data insights: queue-based, global-variable, digital-channel, skill-based and preferred-agent reporting",
    "Share data insights with agents (APS, direct URL, embedded report)",
    "Use supplementary capabilities: export/import templates, scheduler, threshold alerting; understand Data APIs"
  ],
  prerequisites: [
    "A Supervisor user, an Agent user and an Administrator user created (administrator provided; supervisor and agent created in Lab 1 - Admin Experience)",
    "Attendee ID (provided with the admin credentials); enter it and click SAVE so names get your attendee ID as prefix. A tenant/dial number can be shared with colleagues using the same Attendee ID plus a sub-prefix (e.g. attendeeID1_MMP, attendeeID2_MMP)",
    "Generate data including global variables, callback requests and preferred agent routing using the flow template AnalyzerLab_Flow (downloadable from the lab page if missing): copy it in Admin Portal > Routing Strategy > Flows, rename to attendee-id_AnalyzerLab_Flow, update the Queue Contact node with your queue, update the SetAgentEmail node with your supervisor email, save, map it to your Entry Point and make test calls — at least one normal call (agent available & answers), one callback call (agent idle, press 1, then make agent available) and one preferred-agent-routing call (agent idle, press 2, then make agent available)",
    "Digital-channel reporting exercise needs digital (Chat/Email/Social) data first; skip until Lab 12 generates some",
    "For embedding the report in Agent Desktop: copy the Supervisor_Analyzer User Profile (Provisioning > User Profiles) to attendee-idSupervisor_Analyzer, save, then assign that profile to your supervisor user (Provisioning > Users > Edit) and save"
  ],
  sections: [
    {
      heading: "Admin Portal Dashboard and Analyzer User Interfaces",
      body: "Basic understanding of Analyzer, user interface features, access controls and permissions, and the default dashboards in the Admin Portal; goal is familiarization with product, interfaces and terminology. Portal Dashboards (EASY, 10 min), Analyzer User Interface (EASY, 5 min), Access Control (EASY, 10 min).",
      steps: [
        "1. Portal Dashboards: Login to the Webex CC Administration Portal with your supervisor user from Lab 1. Navigate the dashboards via the dropdown to see tenant information and the four dashboard views.",
        "Search all dashboards to find: Contacts in Queue; Total Contacts Handled; Longest Contact Currently in Queue (Realtime); Agent State Data (all logged-in agents with current state); Team Details Real-Time from the Contact Centre Overview - Realtime dashboard.",
        "Return to Entry Point - Site Level Dashboard: in Site Interval Realtime - Chart filter calls for Inbound Connected Count (profile variable next to the gear icon); expand Entry Point Contact Volume – Chart into a separate window; try the Duration filter (top right); open Incoming, Short Contacts - Entry Point in a separate tab and export the data as Excel.",
        "2. Analyzer UI: Login to Webex CC Analyzer via the Analyzer link or cross-launch from Admin Portal via Reporting and Analytics. Explore the home screen; click Visualizations on the left.",
        "In Search, search 'agent': open Agent Realtime and note its path; filter searched items to Visualizations or Folders via the 'Show' dropdown.",
        "Navigate Stock Reports > Real-Time Reports > Agent Reports > Interval Reports; switch to List view (grid icon); sort by clicking a header; note Temporal Scope (Realtime or Historical); ID is unique per report and reports can be searched by ID.",
        "Click the dots icon next to a report > Details; note Date Range and Scheduled Jobs; repeat for a Historical stock report.",
        "Click your username > Help for the Analyzer User Guide (all stock reports, variables and functionalities). Click Threshold Alerts next to the username and check active alerts. Use Tenant Time zone in the header to choose Tenant or Browser timezone for running visualizations.",
        "3. Access Control: Logged into Admin Portal as supervisor, open Analyzer in a new tab. Note the Admin and Stock Reports folders. Create your folder under Visualisations named Team_attendee-id.",
        "In Admin Portal > Provisioning > Users find your user and check its User Profile. Edit that profile (User Profiles > ellipsis > Edit) > Access Rights: set all folders except yours to 'None' (Stock folder cannot be modified, visible to all). Save.",
        "Logout from Admin Portal, close the browser, login back as supervisor, go to Analyzer > Visualizations and verify only Stock Reports and your own folder are visible."
      ],
      code: [],
      images: [_an("dots.png","Dots menu icon"), _an("Copy.png","Copy icon"), _an("Expand.png","Expand icon"), _an("grid.png","Grid/list view icon")],
      videos: [],
      links: [
        {label:"Admin Portal", url:"https://portal.wxcc-us1.cisco.com/"},
        {label:"Agent Desktop", url:"https://desktop.wxcc-us1.cisco.com"},
        {label:"Analyzer", url:"https://analyzer-v2.wxcc-eu1.cisco.com/analyzer/home"}
      ],
      notes: ["Stock Folder cannot be modified and is visible to all.", "Consult the Analyzer User Guide Access Control chapter for complete permissions per user type."]
    },
    {
      heading: "Getting Data Insight using Stock Visualizations",
      body: "Basic understanding of stock visualizations, how to execute them and use them to create custom visualizations. Reports created here are used in later labs to create a custom dashboard. Execute Stock Reports (EASY, 15 min), Execute CCX Transition Reports (EASY, 5 min), Create Custom Visualization using Stock Visualizations (EASY, 15 min).",
      steps: [
        "1. Execute Stock Reports: Visualizations > Stock Reports folder; review the stock report structure (image). Search for and execute Agent Details; update Filters to Today, Hourly interval.",
        "Hamburger menu: check Data summary and Details (Records found, Time to compute, Number of Rows and Columns, Report Duration and Interval).",
        "Settings button shows Row segments and report variables: drag all Row segment fields except Agent name and Interval to Hidden Segments; hide Initial Log In Time and Final Log Out Time via the eye symbol; click Settings again to hide them.",
        "Review Table Summary at the bottom. Note the Analyzer URL: tid = Tenant ID (unique per tenant), rid = report ID; searching e.g. –100 brings up Agent Details.",
        "Find in stock reports: Historical Agent Details with Staff hours; Agent Idle state; Realtime Queue Statistics; Agent Usage Report; Average service level in Card format. Tips: use the Stock folder structure and keyword search.",
        "2. CCX Transition Reports: nine historical stock reports with the same look and feel as CCX reports for migrating customers. Stock Reports > Transition Reports; run/copy/schedule like any historical report. Execute CSQ All Fields Report — it mirrors CCX column headers and uses CCX terminology (CSQ for queues) to smooth transition.",
        "3. Create Custom Visualization from stock: copy a stock report to show Team Performance from yesterday (Team Name, Agent name, Login/logout time, Total contacts handled). Objective queue-level insights: % Service Level, % Abandoned Calls, Number of Total Calls, ASA, Telephony only Contacts.",
        "Find the right report three ways: Stock Report Directory structure (Historical -> Multimedia Report), keyword search ('Service level'), or Analyzer User Guide data point. Queue Service Level matches all three — execute and validate.",
        "Identify changes: Duration to Yesterday, rename field headers, Channel Type = Telephony, remove not-required fields, add missing % Abandoned. Create a copy via dots icon > Create a Copy.",
        "In the copy: Start Time = Today, Interval = None; right-click Channel type and add filter Telephony (filters extract only matching data, applied at report level); remove Channel Type from Row segment (redundant); right-click In Service Level% > Edit > rename %ServiceLevel; hide unnecessary Profile Variables via Eye; unhide % Abandoned (present but hidden).",
        "Preview in Edit mode; Save As '2.3_Queue Service Level' in your folder; Preview. Double-click column lines to auto-fit width (stored across refresh) or drag to resize, e.g. Avg Speed Of Answer."
      ],
      code: ["2.3_Queue Service Level"],
      images: [_an("StockStructure.png","StockStructure"), _an("eye.png","eye")],
      videos: [],
      links: [],
      notes: ["Filters are applied on a variable at report level; e.g. only calls with Channel Type 'telephony' are counted."]
    },
    {
      heading: "Understanding Data and Creating Custom Visualizations",
      body: "Four key repositories: Customer — Customer Session Record (CSR), Customer Activity Record (CAR); Agent — Agent Session Record (ASR), Agent Activity Record (AAR). Understanding the Data (MEDIUM, 20 min), Create Realtime Agent Visualization (MEDIUM, 20 min), Create Chart Visualization with Interval (MEDIUM, 20 min).",
      steps: [
        "1. Understanding the Data: Analyzer > Create New > Visualization (saved in your attendee folder); Type = Customer Session Record; Start Time = Today; Profile variables: add Fields — search 'session', drag Contact Session ID in, select Value of Contact Session ID under Formula.",
        "Similarly add values of DNIS, Entry point, IVR Script Name, Final Queue Name, Team, Agent. Save as 3.1_CSR_Today_ValueReport; Preview.",
        "Click a session ID > Zoom icon; note all Call Activities in the session (Call Activity Records). In Drill Down search Team Name and add it; launch in a separate tab; drag Contact Start Timestamp and Contact End Timestamp next to nextState_s; Export as Excel.",
        "Create a similar Agent Session Record report (Start Time Today) with value fields Agent Session ID, Agent Name, Agent Endpoint (DN), Team Name, Current State, Channel type; save as 3.1_ASR_Today_ValueReport; Preview; hamburger next to Value of Current State: uncheck all states except Idle.",
        "2. Realtime Agent Visualization: custom realtime agent-state report using Fields/Measures, Enhanced Fields, Formulas, Drill-down, Group Summary, On-the-fly filter, Filtering. Objective: telephony agent state with Team, Agent Name, Agent State, Idle Code, total logged-in, Available/Idle counts per team, Duration in State, LOB high-level view + summary, filters by LOB/Idle code, visual indication for long Idle.",
        "Create visualization as Agent Activity Record; Start Time = Realtime; Duration = None (Snapshot); Refresh = 3 Seconds. Row Segment: Team Name, Agent Name, Activity State, Idle Code Name.",
        "Profile Variables: Count of Agent Session ID renamed #Total; add Agent Session ID again as #Available with Activity State filter 'available'; repeat as #Idle with filter 'idle'. Capture State Duration via formula subtracting activity start time from current time. Re-order variables; save as 3.2_AAR_RT_AgentState; Preview.",
        "#Total shows 7 per agent because each agent is multi-channel (1 voice + 6 digital): add Channel Type = Telephony filter in edit mode, save, Preview again.",
        "Output Type = Heatmap. LOB group: right-click Team name > Create Enhanced Field named LOB_Groupingattendee-id; Group1 = your Team only, Group2 = any other team; Save; make it global (right-click field > Save > Save) so other visualizations can use it; add it from Enhanced Fields as top Row Segment.",
        "Summary at LOB level: Show Summary > select LOB_Groupingattendee-id > Customize > LOB_Grouping level > SUM for #Total, #Idle, #Available > Save. On-the-fly filters: Show Filter On Run Mode > select LOB_Grouping and Idle Code Name. Save and Preview.",
        "3. Chart Visualization with Interval: historical chart of total vs abandoned calls. New Visualization, Customer Session Record, Monthly with Start Time = This Month, Compute Interval = Daily.",
        "Profile Variables: Contact Session ID with Count formula renamed Total Calls; add Contact Session ID again as AbandonedCalls with filter Termination Type = Abandoned.",
        "Output type Table -> Line Chart; Hide table; Save as 3.3_CSR_ContactVolume; Run; hover points for values. Optionally re-save as Bar chart (Edit > output type Bar chart > Save/refresh)."
      ],
      code: ["3.1_CSR_Today_ValueReport", "3.1_ASR_Today_ValueReport", "3.2_AAR_RT_AgentState", "3.3_CSR_ContactVolume"],
      images: [_an("DataRepos.png","DataRepos"), _an("zoom.png","Zoom")],
      videos: [],
      links: [],
      notes: ["#Total = 7 per agent before filtering because agents have 7 channels (1 voice, 6 digital); filter Channel Type = Telephony."]
    },
    {
      heading: "Dashboards",
      body: "Dashboards available for Historical, Realtime and Business Metrics; run useful stock dashboards and create a custom one. Stock Dashboards (EASY, 10 min), Creating Custom Dashboards (EASY, 10 min).",
      steps: [
        "1. Stock Dashboards: Analyzer home > Dashboard folder (same folders as Visualizations exist here) > Stock Reports (Historical, Realtime, Business Metrics).",
        "Under Business Metrics run Abandoned Contacts dashboard (double-click); familiarize yourself with its reports. Expand Customer Journey dashboard (blue launch button) and observe contact distribution across IVR, Queue and Agent.",
        "Open Contact Volume Historical Dashboard under Stock reports > Historical > Multimedia; Create a copy (ellipses); remove the Contact Volume dashboard table at the bottom; drag in 3.2_AAR_RT_AgentState from your Team folder on top of the chart and adjust height/width; name/save as 4.1_Contact_Volume_AgentState and execute.",
        "2. Creating Custom Dashboards: objective — contact trend Total vs Abandoned (3.3_CSR_ContactVolume), agent performance today (Team Details Real-Time), customer experience now (Average Service Level Card Real-Time, Longest Contact Currently in Queue Card Real-Time), realtime agent states (3.2_AAR_RT_AgentState).",
        "Dashboards > Create New Dashboard; drag 3.2_AAR_RT_AgentState and 3.3_CSR_ContactVolume from your attendee folder; search and drag Team Details Real-Time, Average Service Level Card Real-Time, Longest Contact Currently in Queue Card Real-Time (tip: drag next to an already-added report if dragging fails).",
        "Arrange/resize presentably; name 'Lab Custom Dashboard'; Save as 4.2_CustomDashboard in your student folder; Preview.",
        "Dashboard filters are newly added (Feature Flag — request via PSM/CSM); depending on reports you can filter e.g. Interval and Duration via Run filter."
      ],
      code: ["4.1_Contact_Volume_AgentState", "4.2_CustomDashboard"],
      images: [],
      videos: [],
      links: [],
      notes: ["Dashboard run filters are controlled by a Feature Flag; request through PSM/CSM."]
    },
    {
      heading: "New Data Insights",
      body: "Queue Based Reporting (EASY, 15 min), Global Variable Reporting (EASY, 10 min), Data Reporting for Digital Channels (EASY, 10 min), Skill Based Reporting (EASY, 15 min), Preferred Agent Reporting (EASY, 15 min).",
      steps: [
        "1. Queue Based Reporting (still in development, not yet GA — discuss with PSM/CSM to enable/test): standard fields/measures aggregated at Queue level (Per Queue & Per Agent metrics): call statistics (presented, handled, abandoned, dequeued) and service-level statistics (Average Queue Time, ASA, Average Abandoned Time). Three new stock reports: Queue Activity by Queue, Queue All Fields Report, Queue Call Distribution Summary.",
        "First make test calls using Preferred Agent Routing (see Pre-requisites). Compare CSR, CAR and Queue Record repositories; Queue Record gives clearer queue-level data points.",
        "Edit 3.1_CSR_Today_ValueReport, add Preferred Agent Name filter = your user, save, Preview; note a call session and Queue Name. Click Session Id > Zoom; note Activities and Queue name across activities.",
        "Create new visualization type Queue Record, Duration = Today; Profile variables: Value of Contact Session ID plus CallLeg ID, CallLeg Start/End Timestamp (Date/Time format), Queue Name, Agent Name, Is Within Service Level, Service Level Threshold (Duration format), Handle Type; save as 5.1_QBR_Today_ValueReport; Preview.",
        "Hamburger next to Customer Session ID: filter for the selected session to see all Call legs. Then Stock Reports > Historical Reports > Queue Reports: preview all three Queue stock reports and note data points.",
        "2. Global Variable Reporting: Global Variables save call-associated/agent-entered/external data into reporting; mark Reportable (max 100). Types: Boolean, String (256 chars), Integer, Decimal, Date Time. First opt for Callback with agent Idle, then go Available so callback is established; note Agent Desktop call data: Global_IsCallback (Integer), Global_AttendeeID (String).",
        "Capture caller-entered IVR digits and number of callback calls per student + SUM: visualization Start Time = Today, Global_StudentID in Row Segments, Measure = Sum of Global_IsCallback (integer, under Measures), Run mode filter for Global_StudentID; save as 5.2_GlobalVariable; Preview — callbacks per Attendee ID.",
        "3. Digital Channels: similar insights for digital interactions (presented/handled/abandoned, In Service Level, ASA, Average Abandoned Time); Global variables also available in Webex Connect flows. Create test digital interactions or skip until Lab 12.",
        "Stock Reports > Historical Reports > Multimedia Reports: run Queue Service Level (3 dots > Run), Duration = This Week, use Channel Type filter (chat/email/social). Run Agent Trace (This Week); notice agent has a different state per channel in their Multimedia Profile.",
        "Create CSR visualization: Start Time = This Week; profile variables Channel Type, ANI, DNIS, Contact Start Timestamp (set Date Time number format via right-click); filter Channel Type to chat, email & social only; save as 5.3_CSR_Digital_Channels; Preview.",
        "4. Skill Based Reporting: new fields CSR/CAR/ASR/AAR — Agent Skill Profile, Agent Skills (ASR/AAR), Contact Required skills, Contact Matched skills, Contact matched Skill profile (CSR/CAR). Skill types: Enum, Proficiency 0-10, Text (40 chars), Boolean.",
        "Build report: Agent Session Record, Realtime 5 sec refresh, Row Segments Agent Skill + Agent Name, Profile Variable Count of Agent, filter Channel Type = Telephony, Agent Skills as Filter on Run Mode; save as 5.4_Agent_RT_SkillCount; Preview; Agent Skills Filter > Custom Select.",
        "5. Preferred Agent Reporting: CSR visualization, Start Time = Today, Row Segments Routing Type, Preferred Agent Name, Final Queue Name; Profile Variable Count of Contact Session ID renamed #CallCount; Report Summary: uncheck Table level, check Routing Type, Customize Routing Type level = SUM, Save; save as 5.5_PrefferedAgent_CallToday; Preview."
      ],
      code: ["5.1_QBR_Today_ValueReport", "5.2_GlobalVariable", "5.3_CSR_Digital_Channels", "5.4_Agent_RT_SkillCount", "5.5_PrefferedAgent_CallToday"],
      images: [_an("Queue1.png","Queue1"), _an("Queue2.png","Queue2"), _an("zoom.png","Zoom")],
      videos: [],
      links: [],
      notes: ["Queue Based Reporting is in development and not yet GA; discuss enabling/testing with PSM/CSM.", "Max 100 reportable Global Variables; String limit 256 characters."]
    },
    {
      heading: "Agent Data Insights",
      body: "Agents also need reporting/statistics, but Analyzer is by default not accessible to agents. Explore Agent Personal Statistics (APS) tab, direct access via URL, and embedding reports on the Agent Desktop. APS (EASY, 10 min), Agent Direct URL Access (EASY, 5 min), Embedding the report into Agent Desktop (EASY, 10 min).",
      steps: [
        "1. APS: login to Agent Desktop as agent; select APS icon on the left menu; navigate APS dashboard tabs. On Summary tab, filters (Team Name, Queue Name, Channel Type) update data and can be saved in cache for next login.",
        "APS tabs are persistent: select Queue Stats – Realtime, click Home, return to APS — Queue Stats – Realtime remains the default tab.",
        "2. Agent Direct URL Access: Analyzer is premium (Supervisors/Administrators), but Share Browser Links lets supervisors share visualizations with Standard/Premium agents. Run 4.2_CustomDashboard as supervisor, copy the browser link, login as agent in separate browser/incognito, paste link — agent sees the dashboard with only statistics they have access to.",
        "3. Embedding into Agent Desktop: Desktop Layout drives Agent Desktop UI (teams mapped to default global layout by default). Run 4.2_CustomDashboard; download/open the provided Custom Desktop Layout JSON file; at Line 114 / 'src' paste the dashboard link as src value; save.",
        "Admin Portal > Provisioning > Desktop Layout: dots > Copy layout, name attendee-id_DesktopLayout, upload saved file, save. Provisioning > Team: edit your team, Advanced settings > Desktop Layout = new layout, save.",
        "Refresh Agent Desktop: Analyzer iFrame Widget appears; click it and the dashboard loads inside Agent Desktop."
      ],
      code: [],
      images: [_an("APS.png","APS"), _an("AgentHome.png","AgentHome"), _an("dots.png","Dots"), _an("DesktopWidget.png","DesktopWidget")],
      videos: [],
      links: [{label:"Custom Desktop Layout JSON File (download on source page)", url:"https://webexcc-sa.github.io/labs/pages/Analyzer/"}],
      notes: []
    },
    {
      heading: "Supplementary Data Capabilities",
      body: "Automating and monitoring: import/export report templates, schedule reports, and create threshold alerts. Export/Import Visualizations Template (EASY, 10 min), Visualization Scheduler (EASY, 5 min), Threshold Alerting (EASY, 10 min).",
      steps: [
        "1. Export/Import Templates: export/import visualizations as a single file or folders; helps reusability across tenants. Administrator-only (not visible for supervisor). Login to Analyzer as administrator in separate browser/incognito; download ImportZIP from the lab page.",
        "Visualizations tab: ellipsis on your student folder > Export Templates > Export; zip of all visualization templates downloads. Note: filter names retained but values are not — filter values blank after export, need re-configuring.",
        "Create subfolder Import in your student folder, open it, click Import, browse Downloads, select ImportZIP.zip, Import; verify success popup. Run imported reports (e.g. Agent Monitor by State): most fail asking for filter details; fill filters (or remove them) to run.",
        "2. Visualization Scheduler: schedule any historical visualization to run and be emailed daily/weekly/monthly. Find 2.3_Queue Service Level; ellipsis > Schedule Job; Job Name '2.3 Daily', start date/time a few minutes ahead, email address + subject; save — job appears under Jobs list; check email after trigger. One-time jobs are deleted after running. Report Details shows number of scheduled jobs (should be 1).",
        "3. Threshold Alerting: Threshold Rules trigger when criteria (e.g. calls in Queue) are met; notify inside Analyzer and via email. Admin Portal > Provisioning > Threshold Rules > New Threshold Rule; name attendee-id_LabQueueThreshold (rules per Agent or Contact records); entity type Queue; select your queue; metric Longest Time in Queue, operand >=, Trigger Value 10 seconds, Trigger Interval 120 seconds; enter email and press Enter to save.",
        "Test: call into queue, keep it queued >10 seconds; check email after a few minutes. In Analyzer check Threshold Alerts (top-right); acknowledge via checkbox + Mark as Read. Alerts can be filtered by Notification Types, Duration, Entity Type; auto-refresh can be turned off; switch Realtime/Historical alerts."
      ],
      code: [],
      images: [_an("Ellipsis.png","Ellipsis"), _an("ThresholdAlert.png","ThresholdAlert"), _an("MarkAsRead.png","MarkAsRead")],
      videos: [],
      links: [{label:"ImportZIP (download on source page)", url:"https://webexcc-sa.github.io/labs/pages/Analyzer/"}],
      notes: ["Export/import templates is Administrator-only.", "Exported templates retain filter names but not values."]
    },
    {
      heading: "Using Data APIs",
      body: "Analyzer utilizes GraphQL for its API capabilities. The GraphQL endpoint searches Contact Center objects such as tasks (= contacts/calls) or agent sessions per the GraphQL schema; queries optionally accept filters and aggregations defined in the schema. Results are paginated, max page size varies per query, maximum 10000 results across pages. SearchTasks API queries raw data directly, not the reports created in Analyzer (unlike previous versions).",
      steps: [
        "Navigate the Developer Documentation and the Cisco DevNet Github Search Task endpoint samples/help videos to familiarize yourself with Data API capabilities.",
        "To learn everything about Reporting and Search APIs, follow and complete Lab 11."
      ],
      code: [],
      images: [],
      videos: [],
      links: [
        {label:"Developer Documentation (developer.webex-cx.com)", url:"https://developer.webex-cx.com"},
        {label:"Cisco DevNet Github page (linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/Analyzer/"}
      ],
      notes: ["SearchTasks API queries raw data, not Analyzer reports.", "Max 10000 results across multiple pages."]
    }
  ]
},
{
  id: 6, title: "CRM Integration", difficulty: "HARD", duration: "90 min",
  sourceUrl: "https://webexcc-sa.github.io/labs/pages/CRM/",
  overview: "Webex Contact Center Agent Desktop integration with the most popular CRM solutions (Salesforce, Microsoft Dynamics 365, Service Now and Zendesk), launching the Agent Desktop from within the CRM for an integrated Agent Experience for inbound and outbound calls. Salesforce integration (MID, 35 min), Microsoft Dynamics 365 integration (MID, 30 min), Service Now integration (MID, TBD), Zendesk integration (MID, 25 min).",
  objectives: [
    "Integrate Agent Desktop with Salesforce (connector, call center, softphone/task layouts, reports, desktop layout, test call)",
    "Integrate with Microsoft Dynamics 365 (Channel Integration Framework + Webex app, channel provider, desktop layout, security policy, screen pop test)",
    "Integrate with ServiceNow developer instance (OpenFrame, update set, system properties, desktop layout, test calls)",
    "Integrate with Zendesk (Marketplace app, desktop layout, customer, screen pop/ticket test calls)"
  ],
  prerequisites: [
    "Administrator access to the organization on Control Hub and Webex Contact Center Management Portal",
    "An agent account with access to Agent Desktop",
    "The respective CRM instance (Salesforce / MS Dynamics Sales / ServiceNow / Zendesk; trial creation steps are given in the lab)",
    "Access to the Webex Contact Center Desktop Layout JSON for the respective CRM (GitHub, linked on the lab page)",
    "Lab 2 (IVR Contact Routing) completed"
  ],
  sections: [
    {
      heading: "Salesforce integration",
      body: "Pre-requisites as above with a Salesforce instance and the Desktop Layout for Salesforce JSON. Optional Salesforce Developer account creation is described first.",
      steps: [
        "Optional Create Salesforce Account: Salesforce Developer Signup Page, complete form, Sign me up (username must be in e-mail form, need not be a real e-mail); verify via confirmation e-mail (Verify Account); set password and security question to create the account and log in.",
        "Part 1 Connector Installation from AppExchange: login to Salesforce > Setup; search AppExchange Marketplace; search 'Webex Contact Center for Salesforce'; open the app > Get It Now > Open Login Screen; login again if prompted and Allow access to appx_api; choose Install in This Org; fill required fields, accept Terms and Conditions; Install for All Users > Install; if asked grant access to third-party site _cpc.ccone.net_ (checkbox > Continue); Done.",
        "Verify: Setup > search Installed Packages; Webex Contact Center should be listed.",
        "Part 2 Call Center Configuration: Setup > search Call Centers > Continue; Edit 'Webex Contact Center Agent Desktop'; optionally update Display Name; set CTI Adapter URL to the Agent Desktop URL for your data center (e.g. https://desktop.wxcc-us1.cisco.com/); Save.",
        "Add Call Center Users: open the Call Center Definition file (not Edit), Manage Call Center Users > Add More Users; filter or Find to list users; select your user > Add to Call Center; user appears in Manage Users.",
        "Part 3 Softphone Layout: Setup > search Softphone Layout > Continue > New; enter Name; check Is Default Layout; under 'Display these salesforce.com objects' remove Lead, add Case; Screen Pop Settings: No matching records = Don't pop any screen, Single-matching = Pop detail page, Multiple-matching = Pop to search page; Save. Adjust Screenpop Settings in the Call Center Configuration if the use-case requires.",
        "Softphone Layout Assignment: Softphone Layout page > Softphone Layout Assignment; assign your layout to System Administrator or your user profile; Save.",
        "Task Layout: Setup > Object Manager > Quick Find 'Task' > Task > Page Layouts > Page Layout Assignment > Edit Assignment; select System Administrator/your profile; Page Layout To Use = Webex Contact Center Task Layout; Save.",
        "Part 4 Reports: App Launcher > Webex Contact Center; Navigation Apps dropdown > Reports (if missing: Edit > Add More Items > add Reports); All Reports shows existing reports — a default call activity report comes with the app installation.",
        "Part 5 Desktop Layout: download latest Custom Desktop Layout from the Github Repo, save as JSON; login to Webex Contact Center Management Portal > Provisioning > Desktop Layout > New Layout; enter Name/Description; add Teams (only agents in those teams get the Salesforce layout); upload the JSON; Save.",
        "Advanced Call Center Definition File customization is covered in the linked 'Integrate Webex Contact Center with Salesforce' help.webex.com document.",
        "Test: Salesforce App Launcher > Webex Contact Center; bottom-left Phone > Sign In with agent credentials (agent must be in the team associated with the Desktop Layout); agent Available; test call to your EP; on accept, screenpop per Call Center Definition file; a Phone Call Activity Record is created per call and associated with the Salesforce Record."
      ],
      code: ["https://desktop.wxcc-us1.cisco.com/"],
      images: [],
      videos: [],
      links: [
        {label:"Control Hub", url:"https://admin.webex.com"},
        {label:"Webex Contact Center Management Portal", url:"https://portal.wxcc-us1.cisco.com"},
        {label:"Agent Desktop", url:"https://desktop.wxcc-us1.cisco.com"},
        {label:"Webex Contact Center Desktop Layout for Salesforce (GitHub, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"},
        {label:"Integrate Webex Contact Center with Salesforce (help.webex.com, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"}
      ],
      notes: ["Salesforce username must be in e-mail form but need not be a real e-mail address.", "A default call activity report is configured with the Webex Contact Center app installation."]
    },
    {
      heading: "Microsoft Dynamics 365 integration",
      body: "Pre-requisites as above with an MS Dynamics Sales instance and the Desktop Layout for Microsoft Dynamics JSON. Optional Dynamics 365 Sales trial creation is described first.",
      steps: [
        "Optional Trial Step 1: Dynamics 365 Free Trial site > Try for free under Dynamics 365 Sales; enter email > Start your free trial (if work-account notification, click set up and follow wizard); verify email > Next; Create account; create password > Next (repeated in lab); enter emailed security code > Next; complete personal details > Next; organization details > Save; enter any random number for Tax ID/PAN > Save; Launch Trial. Do not log out/refresh before getting Microsoft-created user account details.",
        "Trial Step 2: gear icon > Settings > Personalization Settings; scroll down > user information hyperlink; copy/save the Microsoft-created User Name (microsoft domain; may take up to 20 minutes to update if your email ID still shows). Sign in to Power Platform Admin Center with that user name; Forgot my password to create a password; Sign in with new password; Environments should show Sales Trial (Trial subscription-based). If not: Environments > New, Name/Region, Type Trial (subscription-based), Next, Language/Currency, toggle Dynamics 365 apps ON, don't auto-deploy apps, Save, Refresh until Ready.",
        "Part 1 Install apps: Power Platform Admin Center > Environments > Sales Trial > Dynamics 365 apps (Resources) > Open AppSource; search 'channel' > Dynamics 365 Channel Integration Framework > Get it now; sign into AppSource with microsoft-domain username if needed, Get it now again; choose Sales Trial environment, tick both checkboxes, Install; Refresh until status Installed.",
        "Open AppSource again; search 'webex' > Webex Contact Center for Microsoft Dynamics > Get it now; select environment, tick both checkboxes, Install; Refresh until 'Cisco Webex Contact Center for Microsoft Dynamics' is Installed.",
        "Part 2 Configure Channel Integration Framework: Power Platform Admin Center > Environments > Sales Trial > Open Environment > Channel Integration Framework > New channel provider: Name/Label = Webex Contact Center, Channel URL = https://desktop.wxcc-us1.cisco.com, Enable Outbound Communication = Yes, Channel Order = 1, API version = 1.0, Trusted Domain = https://desktop.wxcc-us1.cisco.com; Unified Interface Apps = Customer Services Hub; select relevant roles; Save & Close.",
        "Create Custom Desktop Layout: note the Environment URL from Sales Trial Details (e.g. https://org2a50d69e.crm11.dynamics.com/); open MS Dynamics Layout GitHub page, copy MSDynamics_Desktop_xxxxx.json contents into a text editor; replace 'hostname' value with the Environment URL; save as .json (e.g. MSDynamics_Desktop.json).",
        "Upload layout: Webex Contact Center Management Portal > Provisioning > Desktop Layout > New Layout; name e.g. 'MS Dynamics 365', Upload JSON, confirm validation; Teams: choose team(s) — test agent must be in the chosen team; Save; ensure layout is Active.",
        "Update Security Policy: Control Hub > Contact Center > Settings > Security > Content Security Policy Allowed List; if *.dynamics.com not present, paste and Add.",
        "Sign in: Power Platform Admin Center > Sales Trial > Open Environment (if forwarded to Channel Integration Framework page, click its link near the Dynamics 365 title to reach Apps); Customer Service Hub app; right sidebar icon opens embedded Webex Contact Center app; Sign In with agent credentials (new tab); provide Dial Number/Extension and team (team must have the Dynamics Custom Desktop Layout); set agent Available.",
        "Create contact record: Customer Service Hub Contacts > New; First Name, Last name, Mobile Phone = the calling number you will test from; Save & Close.",
        "Inbound test calls: call from the matching number; answer — screen pop shows the contact; hang up and wrap up; activity record created with 'Call From' pre-populated with contact name. Call from a non-matching number; answer — screen pop 'No results found'; wrap up; activity record with empty 'Call From'. Check both under Activities."
      ],
      code: ["\"hostName\":\"https://org2a50d69e.crm11.dynamics.com/\"", "Channel URL: https://desktop.wxcc-us1.cisco.com", "Enable Outbound Communication: Yes", "Channel Order: 1", "API version: 1.0", "Trusted Domain: https://desktop.wxcc-us1.cisco.com", "*.dynamics.com"],
      images: [],
      videos: [],
      links: [
        {label:"Dynamics 365 Free Trial (dynamics.microsoft.com, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"},
        {label:"Power Platform Admin Center", url:"https://admin.powerplatform.microsoft.com"},
        {label:"MS Dynamics Layout (GitHub, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"}
      ],
      notes: ["Do not log out/refresh during trial setup before obtaining Microsoft-created user details.", "Microsoft-created user name may take up to 20 minutes to appear."]
    },
    {
      heading: "Service Now integration",
      body: "Pre-requisites as above with a ServiceNow instance and the Desktop Layout for Service Now JSON. NOTE: this lab is for Developer Instances only; for Licensed Instances refer to the help.webex.com article 'Integrate Webex Contact Center with ServiceNow' > Integrate tab > Install ServiceNow for licensed enterprise instances.",
      steps: [
        "Optional Start Service Now Trial: Service Now Developer Portal > Sign up and Start Building; fill form, accept Terms and Conditions, Sign Up; verify via email link; login; Request Instance, select region for a Personal Development Instance (PDI); waitlist — email when assigned.",
        "Part 1 Install OpenFrame: sign in to ServiceNow developer portal; Filter navigator > Plugins; search Openframe > Install > Activate; Close & Reload Form. Verify: Filter navigator search OpenFrame shows OpenFrame » Configurations.",
        "Part 2a Commit Update Set: download latest System Update Set XML from the GitHub page (webexcc-servicenow-update-setv(X).xml); ServiceNow Filter navigator > System Update Sets » Update Sets to Commit > Import Update Set from XML > Choose File > Upload; open the loaded Update Set; Preview Update Set > Close; Commit Update Set > Close.",
        "Part 2b Edit System Properties: Filter navigator sys_properties.list; search agentdesktop_url; set value to Agent Desktop URL by region (NA https://desktop.wxcc-us1.cisco.com, UK https://desktop.wxcc-eu1.cisco.com, EU https://desktop.wxcc-eu2.cisco.com, APJC https://desktop.wxcc-anz1.cisco.com); Update.",
        "Part 2c Optional activity table: sys_properties.list > search webexccactivitytable > change value > Update.",
        "Part 2d Optional user groups: Filter navigator Groups (System Security) > create/open group > Edit; move sn_openframe_user from Collection to your group; Save.",
        "Part 3a OpenFrame Configurations: Filter navigator OpenFrame » Configurations > New: Name = Webex Contact Center Desktop, Title = Webex Contact Center, Width = 550 (Recommended), Height = 600 (Recommended); URL field lock button > add agentdesktop.do; Submit.",
        "Part 3b Desktop Layout: download ServiceNow_Desktop_xxxxx.json from GitHub, copy contents, update properties if required, save .json; Management Portal > Provisioning > Desktop Layout > New Layout; name e.g. 'ServiceNow Desktop Layout', Upload JSON, confirm validation; Teams: choose team(s) (test agent must be in it); Save; ensure Active.",
        "Test a (number NOT registered): Filter navigator > Agent Workspace Home; phone icon bottom-left > Sign In as agent (same team as Desktop Layout); agent Available; test call to EP; on accept screenpop with new interaction, 'Opened For' blank (no matching record); Activity details in second vertical section update with interaction; optionally Create Incident (top right); hang up and wrap up.",
        "Test b (number registered; to create a user: Developer Portal > Users under System Security > New): Agent Workspace Home > phone icon > Sign In; Available; test call; screenpop new interaction mapped to matching customer, 'Opened For' pre-populated with customer name; Activity details update; optionally Create Incident; hang up and wrap up."
      ],
      code: ["North America: https://desktop.wxcc-us1.cisco.com", "UK: https://desktop.wxcc-eu1.cisco.com", "EU: https://desktop.wxcc-eu2.cisco.com", "APJC: https://desktop.wxcc-anz1.cisco.com", "agentdesktop.do", "sys_properties.list"],
      images: [],
      videos: [],
      links: [
        {label:"Service Now Developer Portal (developer.servicenow.com, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"},
        {label:"Webex Contact Center Desktop Layout / Update Set for Service Now (GitHub, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"},
        {label:"Integrate Webex Contact Center with ServiceNow (licensed instances)", url:"https://help.webex.com/en-us/article/54vvw/Integrate-Webex-Contact-Center-with-ServiceNow"}
      ],
      notes: ["Developer Instances only in this lab; licensed enterprise instances follow the help.webex.com article."]
    },
    {
      heading: "Zendesk integration",
      body: "Pre-requisites as above with a Zendesk instance and the Desktop Layout for Zendesk JSON. Zendesk free trial is valid for 14 days only — complete configuration and tests within that frame.",
      steps: [
        "Optional Start Zendesk Trial: zendesk.com > Free Trial; enter email; First/Last Name, Phone number (mandatory but not used for verification — any number works), Job title > Next; Company Name, Number of employees, Purpose, Zendesk subdomain, Language, Password > Complete trial signup; verify via 'Welcome to Zendesk: Verify your email' > Verify your account; on Improve your trial experience answer or No thanks; you reach your Zendesk instance.",
        "Install app from Marketplace: sign into https://<your-zendesk-subdomain>.zendesk.com; Admin (gear, bottom of left vertical menu) > Go to Admin Center > Apps and integrations > Marketplace (new tab); search 'Webex' > Webex Contact Center > Install; choose account > Install again; AgentDesktopHostUrl per geography (default https://desktop.wxcc-us1.cisco.com); scroll down > Install; optionally set connector widget height/width (customizable later); wait until 'Webex Contact Center' appears in installed apps.",
        "Create Custom Desktop Layout: Zendesk Layout GitHub page > copy Zendesk_Desktop_xxxxx.json contents, save as .json (e.g. Zendesk_Desktop.json); Management Portal > Provisioning > Desktop Layout > New Layout; name e.g. 'Zendesk Desktop Layout', Upload JSON, confirm validation; Teams: choose team(s) (test agent must be in it); Save; ensure Active.",
        "Create new Customer: Zendesk Customers icon > Add customer; Customer Name and Email ID (optional) > Add; on the info page +add contact and enter the calling number for the test call; check Customers tab (refresh if not visible).",
        "Sign in: Zendesk > Webex icon (grey square, top right) launches embedded agent desktop; Sign In with agent credentials (new tab); Dial Number/Extension and proper team (team must have the Zendesk Custom Desktop Layout); agent Available.",
        "Test a (registered number): call from the customer's number; answer — screen pop with customer details and a new ticket created, Requester pre-populated with customer name; hang up/wrap up; ticket updated with call details.",
        "Test b (NOT registered): call from another number; answer — new customer created, customer details page as screen pop, new ticket with Requester = new customer name; hang up/wrap up; ticket updated. Views icon shows both tickets.",
        "For Custom Desktop Layout configurations, check the linked help.webex docs."
      ],
      code: ["https://<your-zendesk-subdomain>.zendesk.com", "AgentDesktopHostUrl default: https://desktop.wxcc-us1.cisco.com"],
      images: [],
      videos: [],
      links: [
        {label:"Zendesk (www.zendesk.com, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"},
        {label:"Zendesk Layout (GitHub, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"},
        {label:"help.webex docs for Custom Desktop Layout (linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CRM/"}
      ],
      notes: ["Zendesk free trial lasts 14 days only.", "Trial phone number is mandatory but not used for verification/authentication/authorization."]
    }
  ]
},
{
  id: 7, title: "Google CCAI & TTS Integration", difficulty: "MID", duration: "90 min",
  sourceUrl: "https://webexcc-sa.github.io/labs/pages/CCAI/",
  overview: "Setup Contact Center AI with Voice Bot and Text-to-Speech (TTS) capabilities (page title: Lab 7 - Google Dialogflow & TTS). Setup the Google Account (EASY, 20 min), Setup Dialogflow ES Agent & Google Connector (MID, 20 min), Configure TTS, EWT & PIQ (MID, 20 min), Configure Dialogflow ES Virtual Agent (MID, 15 min), Configure Dialogflow CX Virtual Agent (MID, 90 min).",
  objectives: [
    "Configure a Google Dialogflow Agent using CCAI (Contact Center AI) on Webex Contact Center and utilize TTS capabilities",
    "End with a fully functioning bot front-ending Webex Contact Center and text-to-speech prompts",
    "Configure a Dialogflow CX virtual agent (multi-turn conversation: greeting, caller name, agent-vs-estimate branching) and bind it to Webex via Contact Center AI Config",
    "Build a WxCC flow with Virtual Agent V2: Handled path extracts estimate data for Analyzer; Escalated path routes to TAC/Sales queues"
  ],
  prerequisites: [
    "A Google Account created",
    "A credit/debit card (American Express, Mastercard or Visa) to create the Google Billing account (no card will be automatically billed, but a billing account is needed to utilize TTS)",
    "Lab 2 (IVR Contact Routing) completed, as the same call flows will be used and expanded upon"
  ],
  sections: [
    {
      heading: "Setup the Google Account",
      body: "Create Google Cloud project, billing account, enable Cloud Text-to-Speech and Dialogflow APIs, create service accounts and download JSON keys. A video guide is embedded at the top of this section on the source page.",
      steps: [
        "Login to Google Cloud Console; Select a project > NEW PROJECT; name e.g. TS2021-CCAI > CREATE; make sure the project is selected.",
        "Left navigation Billing > LINK A BILLING ACCOUNT > CREATE BILLING ACCOUNT; enter Account Information (Country, Mobile Phone), accept Terms of Service > CONTINUE; enter credit/debit card > START MY FREE TRIAL; CLOSE the pop-up.",
        "Search 'text to speech' > Cloud Text-to-Speech API > ENABLE > CREATE CREDENTIALS (top-right); if prompted choose Cloud Text-to-Speech API, check Application Data and 'No, I'm not using them' > NEXT.",
        "Service account details: name e.g. TS2021_TTS_SA > CREATE AND CONTINUE; Grant access: search/choose DialogFlow API Admin role > CONTINUE > DONE.",
        "Search 'dialogflow API' > Dialogflow API > ENABLE > CREATE CREDENTIALS; if prompted choose Dialogflow API, Application Data, 'No, I'm not using them' > NEXT; service account name e.g. TS2021_CCAI_SA > CREATE AND CONTINUE; role DialogFlow API Admin > CONTINUE > DONE.",
        "Generate JSON keys: click the service account (e.g. ts2021-ccai-sa@ts2021-ccai.iam.gserviceaccount.com) > KEYS tab > ADD KEY > Create new key > JSON > CREATE; save key locally. Via Service Accounts on the left, repeat to download the TTS JSON key."
      ],
      code: ["TS2021-CCAI", "TS2021_TTS_SA", "TS2021_CCAI_SA"],
      images: [],
      videos: [{label:"Setup the Google Account (video embedded on source page)", url:"https://www.youtube-nocookie.com/embed/h2-dWC5yo-U?rel=0"}],
      links: [
        {label:"Control Hub", url:"https://admin.webex.com"},
        {label:"Portal", url:"https://portal.wxcc-us1.cisco.com/portal"},
        {label:"Agent Desktop", url:"https://desktop.wxcc-us1.cisco.com"},
        {label:"Google Cloud Console", url:"https://console.cloud.google.com"},
        {label:"Dialogflow", url:"https://dialogflow.cloud.google.com"}
      ],
      notes: ["Billing account required for TTS; card is not automatically billed."]
    },
    {
      heading: "Setup Dialogflow ES Agent & Google Connector",
      body: "Create the Google connector in Control Hub, download the preconfigured intents, create the Dialogflow ES agent and upload intents, then finish the Virtual Agent feature. Video guide embedded on source page.",
      steps: [
        "Control Hub Admin > Contact Center > Connectors > Set Up on Google connector; name e.g. techsummit_google_tts; Upload Authentication Key (the .json downloaded before) > Done.",
        "Features tab > New template > Virtual Agent; check only Use For Voice > Next; choose 'Yes, I have a preconfigured Dialogflow agent'; Download Intents and save the .zip with the two intents locally.",
        "New tab: Dialogflow page, login with Google credentials > Create an Agent; GOOGLE PROJECT: name e.g. TS_DF_Agent, choose the project created earlier > CREATE.",
        "Dots top-right (next to CREATE INTENT) > Upload Intent; unzip escalation.json & handled.json from Control Hub and upload them.",
        "Back in Control Hub > Next; virtual agent name e.g. TS_CCAI_Agent > Next; upload the CCAI/Dialogflow .json key > Validate > Next; skip avatar > Next; Finish."
      ],
      code: ["techsummit_google_tts", "TS_DF_Agent", "TS_CCAI_Agent", "escalation.json", "handled.json"],
      images: [],
      videos: [{label:"Setup Dialogflow ES Agent & Google Connector (video embedded on source page)", url:"https://www.youtube-nocookie.com/embed/Q0j13mrjKrw?rel=0"}],
      links: [{label:"Control Hub Admin", url:"https://admin.webex.com"}, {label:"Dialogflow", url:"https://dialogflow.cloud.google.com"}],
      notes: []
    },
    {
      heading: "Configure TTS, EWT & PIQ",
      body: "Add personalized TTS, Estimated Wait Time and Position In Queue prompts to Flow 3 from Lab 2. Video guide embedded on source page.",
      steps: [
        "Open Flow 3 in Flow Designer from Lab 2. In the Success Play Message block: Enable Text-to-Speech under Prompt, choose your connector (e.g. techsummit_google_tts), language en-GB-Standard-A; TTS message: Thanks {{Customer_Name}}, we got your information. Test call and verify the personalized name message based on the PIN provided.",
        "EWT: after QueueContact1 add Get Queue info block; Queue Information: Static Queue, enter your queue. On success path add Play Message named EWT_PIQ with the TTS connector and message: You Estimated Wait Time is {{GetQueueInfo.EWT}} and your position in Queue is {{GetQueueInfo.PIQ}}.",
        "Insufficient Information path: add Play Message named PIQ with TTS connector: Your position in Queue is {{GetQueueInfo.PIQ}}.",
        "Save and publish the flow; test and make sure you hear the PIQ prompt (no agent available, otherwise you won't hear it)."
      ],
      code: ["Thanks {{Customer_Name}}, we got your information", "You Estimated Wait Time is {{GetQueueInfo.EWT}} and your position in Queue is {{GetQueueInfo.PIQ}}", "Your position in Queue is {{GetQueueInfo.PIQ}}", "en-GB-Standard-A"],
      images: [],
      videos: [{label:"Configure TTS, EWT & PIQ (video embedded on source page)", url:"https://www.youtube-nocookie.com/embed/0XFQfwzPhzw?rel=0"}],
      links: [],
      notes: ["Make sure no agent is available to hear the PIQ prompt."]
    },
    {
      heading: "Configure Dialogflow ES Virtual Agent",
      body: "New call flow front-ended by the Virtual Agent block with Handled/Escalated outputs. Video guide embedded on source page.",
      steps: [
        "Create a new call flow in Flow Designer; add a Virtual Agent block after New Phone Contact (as in the video guide).",
        "Conversational Experience: add your virtual agent (e.g. TS_CCAI_Agent), enable Make Prompts Interruptible.",
        "Handled output (self-service successful) -> Play Message with TTS 'Call successfully handled by virtual agent!' -> Disconnect Contact.",
        "Escalated output (needs agent) -> Queue Contact with your Queue; add Play Music (music on hold) looped to itself as MOH while waiting.",
        "Map the flow to your entry point; test call: answer 'I don't need any more help' to trigger Handled (call ends after bot message). Second test: 'I need help with billing' triggers Escalated and searches for an available agent.",
        "Optional transcript to agent: Enable Conversation Transcript under Advanced Settings in the Virtual Agent block; create a CAD Variable to save the TranscriptURL output variable and pass it to the desktop.",
        "Play around with various phrases to see how the virtual agent handles them."
      ],
      code: ["I don't need any more help", "I need help with billing", "TranscriptURL"],
      images: [],
      videos: [{label:"Configure Dialogflow ES Virtual Agent (video embedded on source page)", url:"https://www.youtube-nocookie.com/embed/QHkKbr2DsMA?rel=0"}],
      links: [],
      notes: []
    },
    {
      heading: "Dialogflow CX: Introduction, Addresses and Provisioning",
      body: "Webex Contact Center with Google CCAI integrates Google Text-To-Speech, Natural Language Understanding and Virtual Agent technologies. Dialogflow CX is for complex, multi-turn conversations with multiple steps/decision points, conversational flows, context, intents/entities and app integration — typical of phone lines to a Contact Center; the graphical CX flow builder lets developers build without extensive coding (vs Dialogflow Essentials, which would need a lot of surrounding code). Configuration spans Google Cloud Platform/Dialogflow CX, Webex Control Hub and Webex Contact Center. Provisioning objective: obtain Google CCAI licence for Webex Contact Center.",
      steps: [
        "Addresses: Webex Control Hub, Webex Contact Center Management Portal (portal-v2), Google Cloud Portal Console, Google Dialogflow CX.",
        "Provisioning: Google APIs for Dialogflow Virtual Agent and TTS are Dialogflow API, Cloud Speech-to-Text API, Cloud Natural Language API, Cloud Text-to-Speech API. They are not necessarily free and can require a Google Cloud billing account; provisioning creates the billing account between Cisco and Google so user billing goes through Cisco Accounting (user pays Cisco, Cisco pays Google).",
        "The process takes a couple of days, so you will not complete provisioning in this section; the screenshots show the high-level diagram/steps. Read more in the linked 'Provision Google CCAI for WxCC' Cisco article."
      ],
      code: [],
      images: ["2023-12-23_22h21_31.png","2023-12-23_22h22_46.png"].map(f=>_cx(f,"Dialogflow CX provisioning screenshot")),
      videos: [],
      links: [
        {label:"Webex Control Hub", url:"https://admin.webex.com"},
        {label:"Webex Contact Center Management Portal", url:"https://portal-v2.wxcc-us1.cisco.com"},
        {label:"Google Cloud Portal Console", url:"https://console.cloud.google.com"},
        {label:"Google Dialogflow CX", url:"https://dialogflow.cloud.google.com"},
        {label:"Provision Google CCAI for WxCC (www.cisco.com, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/CCAI/"}
      ],
      notes: ["Provisioning takes a couple of days; not completed in this section."]
    },
    {
      heading: "Create Dialogflow CX Virtual Agent",
      body: "Navigate Dialogflow CX and Webex Control Hub to create a new agent and bind it to the Webex environment via a new Contact Center AI Config.",
      steps: [
        "Task 1 Create new Virtual Agent: log into Dialogflow CX, select project CL2024AMS (clear cache/cookies if login issues); Create Agent > Build your own; name {Your Name}_Virtual_Agent, location global (Global serving, data-at-rest in US).",
        "Task 2 Conversation profile (configuration settings defining virtual agent behavior): Menu (top-left) > Agent Assist > Conversation profile (DATA section) > create new profile named {Your Name}_Conversational_Profile; scroll down, enable virtual agent, Agents field = your agent > Create; copy the Conversation Profile ID (needed in Task 4 for the AI config in Control Hub).",
        "Task 3 Google Contact Center AI connector (information only): Control Hub > Contact Center > Connectors shows the Google Contact Center AI card, used specifically for Dialogflow CX agents; only users with Cisco Project permissions can create it, so it is preconfigured (Dialogflow-CX connector for demo).",
        "Task 4 Create Contact Center AI config: Control Hub > Contact Center service > Feature > New > Contact Center AI Config; name {Your Name}_WxCC__Virtual_Agent; Google Contact Center AI Connector = Dialogflow CX; paste the Conversation profile ID from Task 2; Feature is created."
      ],
      code: ["{Your Name}_Virtual_Agent", "{Your Name}_Conversational_Profile", "{Your Name}_WxCC__Virtual_Agent", "CL2024AMS"],
      images: ["2023-12-23_22h25_09.png","2023-12-23_22h27_26.png","2023-12-23_22h28_19.png","2023-12-23_22h29_20.png","2023-12-23_22h30_08 (1).png","2023-12-23_22h30_56.png","2023-12-23_22h31_32.png","2023-12-23_22h32_10.png","2023-12-23_22h32_59.png","2023-12-23_22h33_57.png","2023-12-23_22h34_37.png","2023-12-23_22h35_31.png","2023-12-23_22h36_12.png"].map(f=>_cx(f,"Create Dialogflow CX Virtual Agent screenshot")),
      videos: [],
      links: [{label:"Webex Control Hub", url:"https://admin.webex.com"}],
      notes: ["Google Contact Center AI connector is preconfigured; lab users lack Cisco Project permission to create it."]
    },
    {
      heading: "Configure Dialogflow CX Virtual Agent",
      body: "Configure the Virtual Agent to converse with the caller and decide: send directly to queue with human agents, or collect estimate information and send data to the Analyzer report. A functional diagram screenshot is shown on the source page. Concepts: Page = set of instructions for related conversational turns (one conversation step); Route = mapping between intent and page/flow; Agent responses = messages/actions sent to caller; Parameter = named value extracted from input (usable in Contact Center); Condition = rule for when a route triggers; Intent = mapping of user utterance to action/response; Event handlers handle no-input/unrecognized input.",
      steps: [
        "Task 1 Customize greeting: Dialogflow CX portal, project CL2024AMS, select your Virtual Agent; click Start page; Default Welcome Intent Route: delete default Agent responses, enter customized dialog (e.g. 'Hello! Thank you for calling. Here you know all about Webex Contact Center.'); save the page (CX changes are NOT saved automatically — save after every change); Test Agent with 'Hello'.",
        "Task 2 Caller_Name page: close Start/Test windows, + create page Caller_Name; connect Start -> Caller_Name via Default Welcome Intent route (select Caller_Name as next page, Save); Entry Fulfillment asks caller name (Add, Save); Parameters: Name, entity sys.any, Save; Routes: Condition $page.params.status =\"FINAL\" (moves on once Name is filled, e.g. caller says Nick), Save; test with Test Agent.",
        "Task 3 Agent_or_Estimate page: add page Agent_or_Estimate; connect Caller_Name route to it (Save); Entry Fulfillment: 'Hi $session.params.Name, please let me know if you would like to speak with an agent or if you would to create an estimate?' (if paste fails, type first then paste and delete extra text); Save; Test Agent: Hello, then your name.",
        "Task 4 Route to What_Kind_Of_Agent: on Agent_or_Estimate Create New Route > Create New Intent named Agent_intent with 3-5 training phrases (agent, representative, escalate, real person), save; create page What_Kind_Of_Agent; Agent_or_Estimate Add Route with that Intent, action = move to What_Kind_Of_Agent; add no-input-default Event handlers on Agent_or_Estimate (Add state handler > Event handlers > Apply > Add New Event handlers > No-input default, save) so the system doesn't detect no-input before the caller can speak.",
        "Task 5 Estimate branch: on Agent_or_Estimate + Route > new Intent Estimate_Intent, training phrases (estimate, price calculation, I need to know how much it cost), save; create page Estimate_Details; Agent_or_Estimate Add Route with Estimate_Intent; agent response e.g. 'let me collect some information for the estimate'; transition to Estimate_Details; Save.",
        "Task 6 Estimate_Details parameters/route: Parameter Number_of_agents, entity sys.number, Save; Entry Fulfillment e.g. 'please let me know how many agents you are planning to have in your Contact Center'; new Route with Condition $page.params.status =\"FINAL\"; agent response 'I am putting together the estimate request details for $session.params.Number_of_agents agents.'; add Custom payload (Execute_Request > Data > Params > Estimate_Agents_Count = $session.params.Number_of_agents) and save; Route Transition = End Flow (ends Dialogflow session, call continues from Virtual Agent Handled path in WxCC); test the flow.",
        "Task 7 What_Kind_Of_Agent routes: Manage > Intents (Resources) > Create TAC_Intent (phrases: TAC Engineer, Technical Support) and Sales_Intent (Price, Sales); What_Kind_Of_Agent Add New Route with TAC_Intent, save; add agent response; add Live agent handoff dialog option (call exits via Escalated output of Virtual Agent V2 block); Live agent handoff payload JSON with Type_Of_Agent = TAC for WxCC routing decision; end flow on Dialogflow side.",
        "Repeat for Sales: Add New Route with Sales_Intent, agent response, Live agent handoff, end flow. Entry Fulfillment on What_Kind_Of_Agent: 'please let me if you would like to speak with a Technical Support Engineer or you would like to talk about sales.' Test your Virtual Agent."
      ],
      code: [
        "$page.params.status =\"FINAL\"",
        "Hi $session.params.Name, please let me know if you would like to speak with an agent or if you would to create an estimate?",
        "{\"Execute_Request\":{\"Data\":{\"Params\":{\"Estimate_Agents_Count\":\"$session.params.Number_of_agents\"}}}}",
        "{\"dialogflow.ccai.live-agent-escalation\":{\"Type_Of_Agent\":\"TAC\"}}"
      ],
      images: ["2023-12-27_10h47_01.png","2023-12-23_22h38_41.png","2023-12-23_22h39_19.png","2023-12-23_22h40_10.png","2023-12-23_22h40_56.png","2023-12-23_22h44_11.png","2023-12-23_22h46_25.png","2023-12-23_22h47_09.png","2023-12-23_22h47_44.png","2023-12-23_22h48_24.png","2023-12-23_22h49_33.png","2023-12-23_22h50_16.png","2023-12-23_22h51_16.png","2023-12-23_22h52_03.png","2023-12-23_22h52_45.png","2023-12-23_22h54_20.png","2023-12-23_22h55_05.png","2023-12-23_22h55_56.png","2023-12-23_22h56_39.png","2023-12-23_22h57_12.png","2023-12-23_22h57_50.png","2023-12-23_22h58_23.png","2023-12-23_22h58_57.png","2023-12-23_22h59_34.png","2023-12-23_23h00_31.png","2023-12-23_23h01_08.png","2023-12-23_23h01_43.png","2023-12-23_23h02_22.png","2023-12-23_23h03_07.png","2023-12-23_23h03_39.png","2023-12-23_23h04_25.png","2023-12-23_23h04_55.png","2023-12-23_23h05_26.png","2023-12-23_23h06_08.png","2023-12-25_11h32_46.png","2023-12-25_11h34_03.png","2023-12-25_11h34_59.png","2023-12-25_11h35_26.png","2023-12-25_11h35_51.png","2023-12-25_11h36_35.png","2023-12-25_11h37_10.png","2023-12-25_11h38_06.png","2023-12-25_11h39_35.png","2023-12-25_11h40_34.png","2023-12-25_11h41_16.png","2023-12-25_11h41_42.png","2023-12-25_11h42_11.png","2023-12-25_11h42_47.png","2023-12-25_11h43_17.png","2023-12-25_11h43_53.png","2023-12-25_11h44_32.png","2023-12-25_11h45_02.png"].map(f=>_cx(f,"Configure Dialogflow CX Virtual Agent screenshot")),
      videos: [],
      links: [{label:"Google Dialogflow CX", url:"https://dialogflow.cloud.google.com"}],
      notes: ["Dialogflow CX changes are not saved automatically; save the page after every change.", "Custom payload key Estimate_Agents_Count carries $session.params.Number_of_agents, which changes with caller response."]
    },
    {
      heading: "Configure Flow with Virtual Agent in Webex Contact Center",
      body: "Build the WxCC Flow Builder flow with the Virtual Agent block: queue with live agents, or estimate branch where number-of-agents data is extracted for the Analyzer report.",
      steps: [
        "Task 1 Create flow: WxCC Admin portal Routing Strategy Module > Create New Flow; name {Your Name}_Virtual_Agent_Flow.",
        "Task 2 Handled path: move Virtual Agent V2 into flow, connect to NewPhoneContact; select your Contact Center AI Config (or preconfigured Dan_User1_Virtual_Agent); Advanced Settings: Termination Delay 3 -> 5 seconds (time to let the Dialogflow audio prompt finish before moving to WxCC, else long responses get cut).",
        "Informational: data from Dialogflow arrives as JSON output variables, e.g. VirtualAgentV2.MetaData (click grey canvas, scroll right window) containing your Custom payload (Number_of_Agents -> Estimate_Agents_Count).",
        "Extract to reportable Global Variable: click grey area > Add Global Variable; select Estimate_Number_of_Agents (must be created earlier in WxCC Admin Portal) > Add. Add Parse node: Input Variable VirtualAgentV2.MetaData, Output Variable = that Global Variable, Path $.Params.Estimate_Agents_Count.",
        "Play Message node: Enable Text-to-Speech, select TTS connector and Output Voice; message 'thank you. The estimate request for [agents] agents was created, and your team can reach out to you soon with the results.'; add Disconnect Contact; delete Audio File option; publish.",
        "Task 3 Escalated path: create Flow variable Queue_Routing; Parse node assigns Type_Of_Agent from Dialogflow to Queue_Routing; Case node on Queue_Routing with link Descriptions TAC and Sales.",
        "Play Message (TTS) for TAC e.g. 'Thank ou for waiting. The TAC engineer can be with you shortly.' and similarly for Sales; Queue Contact with TAC_Queue; another Queue Contact with Sales_Queue; Case Default -> Sales Play Message; Validate and Publish the Flow.",
        "Task 4 Entry Point: Entry Points > your Entry Point > three dots Edit; select the flow and required fields, save; configure Entry Point mapping.",
        "Task 5 Test: call the DN related to your Entry Point and test the integration."
      ],
      code: ["{Your Name}_Virtual_Agent_Flow", "VirtualAgentV2.MetaData", "$.Params.Estimate_Agents_Count", "Estimate_Number_of_Agents", "Queue_Routing"],
      images: ["2023-12-25_11h45_58.png","2023-12-25_11h46_25.png","2023-12-25_11h46_58.png","2023-12-25_11h47_31.png","2023-12-25_11h48_04.png","2023-12-25_11h48_43.png","2023-12-25_11h49_14.png","2023-12-25_11h49_48.png","2023-12-25_11h50_19.png","2023-12-25_11h50_52.png","2023-12-25_11h51_27.png","2023-12-25_11h51_58.png","2023-12-25_11h52_40.png","2023-12-25_11h53_14.png","2023-12-25_11h53_44.png","2023-12-25_11h54_25.png","2023-12-25_11h55_03.png","2023-12-25_11h55_36.png","2023-12-25_12h01_53.png","2023-12-25_12h02_38.png","2023-12-25_12h03_13.png","2023-12-25_12h03_52.png","2023-12-25_12h04_54.png"].map(f=>_cx(f,"Configure Flow with Virtual Agent screenshot")),
      videos: [],
      links: [],
      notes: ["Termination Delay: increase 3 to 5 seconds so long Virtual Agent responses are not cut before handoff to WxCC."]
    }
  ]
},
{
  id: 8, title: "Feedback and Journey", difficulty: "EASY", duration: "30 min",
  sourceUrl: "https://webexcc-sa.github.io/labs/pages/JDS_XM/",
  overview: "Configure all required elements to collect and view end-customer feedback using the new Experience Management, then Customer Journey Data Services (JDS): what it is, setup in Control Hub, JDS Desktop widget for agents, API capabilities, and the JDS Use Case library. Introduction to Experience Management (Watch & Understand, EASY, 7 min), Configure Post Call IVR Survey (EASY, 10 min), Configure Post Interaction Digital Survey (EASY, 10 min), Customer Journey Data Services (JDS) Introduction (Watch & Understand, EASY, N/A), JDS Feature Overview (Watch & Understand, EASY, 10 min), Provision JDS (EASY, N/A), Setup Desktop Customer Journey Widget (EASY, 30 min), JDS APIs (MEDIUM, 40 min), JDS Use Case Samples (MEDIUM, 60 min).",
  objectives: [
    "Create a basic survey; upload audio files to the survey; configure the survey in flow designer",
    "Simulate a customer interaction with survey feedback; download and verify survey feedback",
    "Enable JDS feature and the Customer Journey Widget in your tenant",
    "Create and manipulate an end-user database with customer information",
    "Add the Customer Journey Widget to Agent Desktop and use it during a customer interaction",
    "Utilize JDS APIs to enhance the customer journey experience with additional insights & actions"
  ],
  prerequisites: [
    "Lab 1 - Admin Experience completed (Control Hub navigation; for JDS also logging in as administrator)",
    "Lab 2 - IVR Contact Routing completed (creating/modifying flows)",
    "Lab 3 - Agent Desktop completed (logging in as Agent, accepting inbound interactions; for JDS also creating a custom Desktop Layout)",
    "Webex Calling installed on your mobile phone/device, supervisor created in Lab 1, able to make calls to the contact center"
  ],
  sections: [
    {
      heading: "Introduction to Experience Management",
      body: "Experience Management is a next-gen tool facilitating post interaction surveys and outcomes, tracking/measuring customer satisfaction using anchor metrics Net Promoter Score (NPS), Customer Effort Score (CES) and Customer Satisfaction (CSAT). Webex Contact Center integrates Experience Management for post call survey IVR (PCS IVR) and digital channels.",
      steps: [],
      code: [],
      images: [],
      videos: [],
      links: [
        {label:"Control Hub", url:"https://admin.webex.com"},
        {label:"Portal", url:"https://portal.wxcc-us1.cisco.com/"},
        {label:"Agent Desktop", url:"https://desktop.wxcc-us1.cisco.com"},
        {label:"Developer Portal", url:"https://developer.webex-cx.com/documentation/getting-started"}
      ],
      notes: []
    },
    {
      heading: "Configure Post Call IVR Survey",
      body: "Create an IVR survey with audio files, add opt-in Menu + Feedback V2 to the Lab 2 flow, respond to the survey, then download and validate the response.",
      steps: [
        "Create survey: Control Hub > Services > Contact Center > Surveys > Create new survey (top-right); Survey type = IVR; name appended with your Attendee ID; optional additional languages from drop-down; Next.",
        "Audio files (Audio Files link on source page) for Welcome and Thank you notes: pencil icon > Choose a file > upload Welcome.wav; repeat with Thankyou.wav.",
        "Add question: + Add a question > NPS question from drop-down; upload nps.wav; 'Question to show on reporting' column name = NPS Score.",
        "Optional Error handling: upload Invalid Input and Timeout audio (Choose a file each); set maximum invalid inputs/timeouts from drop-down; choose audio for exceeding maximum tries. Save survey (bottom right).",
        "Add feedback activity to flow (refer to Lab 2 if unfamiliar with Flow Designer): open your Lab 2 flow; introduce a Menu between NewPhoneContact and Queue Contact to prompt survey opt-in: Activity Label surveyOptin, Prompt OptinMenu.wav, Make Prompt Interruptible True; Digit 1 Link Description Opt-In; Digit 2 Link Description Opt-Out.",
        "Two Set Variable nodes after Menu for Global_FeedbackSurveyOptin: OptIn node Variable Global_FeedbackSurveyOptin = TRUE; OptOut node = False.",
        "Connect: digit 1 -> Set Variable true; digit 2 and error handling -> Set Variable false; both Set Variable blocks back into flow before Queue Contact (example flow image).",
        "Event Flows tab: add Feedback V2 node connected to AgentDisconnected: Activity Label PCS_IVR, Survey Method Voice Based, select your survey, Timeout 10. Add Disconnect Contact after Feedback V2 (example flow image). Validate and Publish.",
        "Provide survey response (refer to Lab 3 Basic Features if unfamiliar): Agent Desktop login, Available; dial your DN, accept voice interaction; DTMF 1 to opt in; end interaction from Agent Desktop; provide rating 0-9.",
        "Download/validate: Control Hub Surveys page > download button (far right of survey) > date range Last 7 days > Download; verify the excel response matches what you provided on the call."
      ],
      code: ["Global_FeedbackSurveyOptin = TRUE / False", "surveyOptin", "PCS_IVR", "Welcome.wav", "Thankyou.wav", "nps.wav", "OptinMenu.wav"],
      images: [_em("contactCenter.gif","Contact Center in Control Hub"), _em("survey.gif","Surveys"), _em("surveyType.gif","Survey type IVR"), _em("surveyName.gif","Survey name"), _em("languageSupport.png","Language support"), _em("welcomeThankyou.gif","Welcome and Thank you notes"), _em("uploadWelcome.gif","Upload Welcome audio"), _em("addNPS.gif","Add NPS question"), _em("uploadNPS.gif","Upload NPS audio"), _em("NPSReporting.gif","NPS reporting column"), _em("surveyOptin.png","Survey opt-in flow example"), _em("feedbackV2.png","Feedback V2 flow example"), _em("downloadResponse.gif","Download survey response"), _em("downloadDate.gif","Download date range"), _em("surveyReport.png","Survey report excel")],
      videos: [],
      links: [{label:"Audio Files (download linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"}],
      notes: []
    },
    {
      heading: "Configure Post Interaction Digital Survey",
      body: "Coming soon. ETA is December 2024 (as stated on the source page).",
      steps: [],
      code: [],
      images: [],
      videos: [],
      links: [],
      notes: ["Coming soon, ETA December 2024 per source page."]
    },
    {
      heading: "Customer Journey Data Services (JDS): Feature Overview and Provisioning",
      body: "CJDS is an API-first service enabling organizations to Listen (integrate any data source/third-party apps, e.g. customer called Support), Identify (dynamic customer profile with propensity drivers like preferred communication mode/language, e.g. contacts per channel last week), Analyze (aggregation over collected data, e.g. CSAT, channel used), Act (dynamically change WxCC flow/personalize at granular level, insights in real time in Agent Desktop, e.g. bypass queue on third call in 24 hours, offer premium support). Comprehensive summary and first-time enablement guide are in the Developer Portal.",
      steps: [
        "Provision JDS: fill out the linked form (app.smartsheet.com) to have CJDS provisioned — not enabled by default; work with your Customer Success Manager (CSM); Cisco provisions within 72 hours. Note: JDS is already provisioned in the provided lab tenant; follow these steps for your own tenant.",
        "When provisioned, Customer Journey Data tab appears in Control Hub. Set data retention: Control Hub > Customer Journey Data > Settings > number of days > Save (recommend minimum 180 days; default 365 days).",
        "The Customer Journey widget gives a single pane of glass view of the customer's journey across channels/applications, contextual data for personalization and reduced average handling time.",
        "Create journey project & activate connector: projects manage multiple data sources; each has a unique identifier required in CJDS API payloads (project IDs in Control Hub = workspace IDs in APIs). The Webex Contact Center connector captures all customer events into CJDS; once activated in one project it cannot be activated in another — enabled for only one project at a time.",
        "Control Hub > Customer Journey Data > Journey projects; use default Sandbox Project or Create a Journey Project (name + description); select the project; toggle Activate connector in Webex Contact Center section to ON.",
        "Add User Identities: select the project with activated connector > Identities > Add identities > download sample template CSV; add identities [First Name, Last Name, Email Addresses, Phone Numbers, Customers Ids]; each identity needs at least an email, phone number or customer ID or CSV errors; multiple values use pipe ' | ' delimiter (e.g. phone with and without plus); leave Id column empty per row (auto-generated on upload).",
        "Upload the CSV > Next; if valid, import-success window appears > Close; uploaded customer identities are listed."
      ],
      code: [],
      images: [_jds("Provision_JDS.gif","jdsprov"), _jds("jds_activate_connector.gif","jdsactivateconnector"), _jds("jds_created_csv.png","jdscreatedcsv"), _jds("jds_upload_ids.gif","jdsuploadidentities")],
      videos: [],
      links: [
        {label:"Developer Portal", url:"https://developer.webex-cx.com/documentation/getting-started"},
        {label:"JDS provisioning form (app.smartsheet.com, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"}
      ],
      notes: ["JDS is not enabled by default; provisioning within 72 hours after request.", "Connector can be enabled for only one journey project at a time.", "Recommended retention minimum 180 days; default 365 days."]
    },
    {
      heading: "Setup Desktop Customer Journey Widget",
      body: "Enable the Customer Journey Widget on Agent Desktop via a Desktop Layout JSON, or add the CJDS widget code block to an existing layout, then view it as an agent.",
      steps: [
        "Download the Desktop Layout JSON file (JDSDesktopLayout, linked on source page). Control Hub > Contact Center > Desktop Layouts > New Layout; assign an Agent Team; upload the JSON; Save.",
        "Alternatively add the CJDS Widget Code Block (below) to your existing desktop layout; screenshot shows it after IVR_TRASNCRIPT and before WXM_JOURNEY_TAB.",
        "View widget: login as Agent (team layout must have JDS Widget); on Accepting an incoming request the CJDS Widget appears.",
        "Widget displays insights such as how many times the customer called/was contacted across channels in a duration, journey history (wrap-up code, queue name, agent ID, etc.), customizable event history (third-party non-WxCC events, custom icons). Progressive profile aligns different phone numbers/emails under one profile for accurate interaction data."
      ],
      code: ["{\"comp\":\"md-tab\",\"attributes\":{\"slot\":\"tab\",\"class\":\"widget-pane-tab\"},\"children\":[{\"comp\":\"span\",\"textContent\":\"Customer Journey\"}]},{\"comp\":\"md-tab-panel\",\"attributes\":{\"slot\":\"panel\",\"class\":\"widget-pane\"},\"children\":[{\"comp\":\"customer-journey-widget\",\"script\":\"https://journey-widget.webex.com\",\"attributes\":{\"show-alias-icon\":\"true\",\"condensed-view\":\"true\"},\"properties\":{\"interactionData\":\"$STORE.agentContact.taskSelected\",\"bearerToken\":\"$STORE.auth.accessToken\",\"organizationId\":\"$STORE.agent.orgId\",\"dataCenter\":\"$STORE.app.datacenter\"},\"wrapper\":{\"title\":\"Customer Journey Widget\",\"maximizeAreaName\":\"app-maximize-area\"}}]}"],
      images: [_jds("jds_upload_widget.gif","jdsuploadwidget"), _jds("JDS_Widget_Code.png","JDSWidgetCode"), _jds("jds_desktop_widget.gif","JDSWidgetDesktop")],
      videos: [],
      links: [{label:"JDSDesktopLayout JSON (download linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"}],
      notes: []
    },
    {
      heading: "JDS APIs",
      body: "API-first solution with a wide range of APIs in the Developer Portal (request creation, path/query parameters, expected response, sample code). For WxCC APIs & Authentication complete Lab 11. Terms: Project/Workspace (unique JDS config/data sources; only one active per tenant), Subscription (events JDS listens on, e.g. agent state changes/logins/logouts default), Identity/Person (unique customer; all their events under one identity), Alias (email/phone/Customer ID; at least one required), Profile Template (aggregation technique, e.g. contacts last 24h), Progressive Profile (current values for the template), Actions (logical differentiation e.g. call priority for repeat callers, or automated programmatic response e.g. SMS).",
      steps: [
        "JDS API Collection: Cisco's GitHub JDS API Collection is the starting point; import into Postman (or any API platform): GitHub samples page > Download raw file; Postman Import > select downloaded JSON; select root folder > Variables > define values > Save; Authorization > Get New Access Token > Auth page with Admin account used for App creation in dev portal > Authentication complete > Proceed > Use Token. A linked video shows using API combinations to manage JDS profiles/templates.",
        "API Example in Developer Portal (run APIs by updating parameters): add an alias to a previously created user. As Administrator go to Developer Portal Journey API page; first get Person ID (Control Hub auto-generated ID column, or Search For An Identity Via Aliases API page > Try Out; parameters WorkspaceID from Control Hub and aliases e.g. email > Run; note the ID in the response).",
        "Add one/more Identities to a Person API page > Try Out; parameters WorkspaceID + personId; Request Body: delete other parameters, keep only email, add another email > Run. Verify new email on Customer Journey Data page in Control Hub.",
        "Create a new event via API (any event type, e.g. customer visited webpage): Journey Event Posting API page > Try Out > WorkspaceId; Request Body as in code (change ID to another random value if needed) > Run; expect 200 OK.",
        "Make a new contact from this identity in the Agent Session to load the JDS widget; the created event appears in the Journey. The Event API can track any engagement and present it to the agent."
      ],
      code: ["{\"id\":\"9ab65fdf-9643-417f-9974-ad72cae0e10f\",\"specversion\":\"1.0\",\"type\":\"task:new\",\"source\":\"web\",\"identity\":\"testAPI_Alias@test.com\",\"identitytype\":\"email\",\"datacontenttype\":\"application/json\",\"data\":{\"origin\":\"Webpage visited\",\"topic\":\"Support page access\",\"channelType\":\"Web\"}}"],
      images: [_jds("JDS_Dev_Portal.png","JourneyDevPortal"), _jds("JDSDownloadRaw.png","JDSDownloadRaw"), _jds("JDSImport.png","JDSImport"), _jds("JDSSave.png","JDSSave"), _jds("authJDS.gif","JDSAuth"), _jds("TryOut.png","TryOut"), _jds("JDS_IdentityAlias_Response.png","JDS_IdentityAlias_Response"), _jds("JDS_Identity_Response.png","JDS_Identity_Response"), _jds("WebpageVisited.png","WebpageVisited")],
      videos: [],
      links: [
        {label:"Developer Portal (developer.webex-cx.com)", url:"https://developer.webex-cx.com/documentation/getting-started"},
        {label:"JDS API Collection / GitHub samples page (linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"},
        {label:"Journey API (Developer Portal, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"}
      ],
      notes: ["A video linked on the source page shows using API combinations to manage JDS profiles and templates."]
    },
    {
      heading: "JDS Use Case Samples: Journey Based Queue Priority",
      body: "A customer contacted travel service several times in the last couple of days; prioritize the next call if a threshold is met (e.g. contacts on a reservation in last 2 days > 2), using the JDS API Postman Collection. NOTE: example from a specific Lab Tenant — update WorkspaceID, PersonID or aliases for your scenario. More use cases are in the Cisco Webex Contact Center samples GitHub page (bookmark it; more will be added).",
      steps: [
        "Task 1 Total requests for X days/hours: journey profile template aggregates events for a period; ensure lookBackPeriod last 48 hours. Lab Tenant: use JDS_Layout_AdvancedLab with template-id journey-default-template1. Verify via Postman Get Progressive Profile View - journey-default-template2, changing URL parameter to journey-default-template1: /admin/v1/api/profile-view-template/workspace-id//template-id/journey-default-template1.",
        "Different tenant: create the template via Create - journey-default-template2 API in Postman, replacing body with the journey-default-template1 JSON (attributes: contacts last 24 hours limit 100, last 48 hours limit 200, last 7 days limit 700, last 7 days via email/chat/telephony with channelType rules; event task:new, metaData origin, aggregationMode Count, widgetAttributes type table, verbose true).",
        "Get PersonID: Search for an Identity via aliases API; modify URL with +3227045654 after alias: GET /admin/v1/api/person/workspace-id//aliases/3227045654. Save person ID.",
        "Get Progressive Template values against user: URL /v1/api/progressive-profile-view/workspace-id//person-id/65ad476d01e91d3fe3f65e5c/template-name/journey-default-template1; Run; result = total events last 2 days, used for routing decision.",
        "Task 2 Add JDS API requests to Flow Designer (APIs: Get PersonID, Get Progressive Template values): admin account > Control Hub -> Webex CC -> Flows > new flow (map Entry Point and DN as in previous labs). In Postman JDS root folder -> Authorization -> Token, copy access token (temporary tokens expire after 8-12 hours).",
        "Flow logic: 2 Flow Variables Identity (String) and Total_Requests (Integer). HTTPRequest_1: GET https://api-jds.prod-useast1.ciscowxdap.com/v1/api/person/workspace-id/65171e0682b7f52b9209b39d/aliases/{{NewPhoneContact.ANI}}, Header Authorization = Bearer <your access token from Postman>, Content Type Application/JSON, Parse JSON, Output Variable Identity, Path $.data[0].id.",
        "HTTPRequest_2: GET https://api-jds.prod-useast1.ciscowxdap.com/v1/api/progressive-profile-view/workspace-id/65171e0682b7f52b9209b39d/person-id/{{Identity}}/template-name/journey-default-template1, Authorization Bearer token, Content-Type Application/JSON, Parse JSON, Output Variable Total_Requests, Path $.data[0].attributes[1].result.",
        "Condition activity: {{ Total_Requests > 2 }}; two Queue Contact activities with different priorities in General Settings; Publish Flow (Validation toggle, Publish Flow, Live tag).",
        "Task 3 Test: agent Available for that queue; make 3 test calls; Flow Designer DEBUG tool: verify through which queue the 3rd call was delivered."
      ],
      code: [
        "\"template-id\": \"journey-default-template1\"",
        "{\"name\":\"journey-default-template1\",\"attributes\":[{\"version\":\"0.1\",\"event\":\"task:new\",\"metaDataType\":\"string\",\"metaData\":\"origin\",\"limit\":100,\"displayName\":\"No of times contacted in the last 24 hours\",\"lookBackDurationType\":\"hours\",\"lookBackPeriod\":24,\"aggregationMode\":\"Count\",\"rules\":null,\"widgetAttributes\":{\"type\":\"table\"},\"verbose\":true},{\"version\":\"0.1\",\"event\":\"task:new\",\"metaDataType\":\"string\",\"metaData\":\"origin\",\"limit\":200,\"displayName\":\"No of times contacted in the last 48 hours\",\"lookBackDurationType\":\"hours\",\"lookBackPeriod\":48,\"aggregationMode\":\"Count\",\"rules\":null,\"widgetAttributes\":{\"type\":\"table\"},\"verbose\":true},{\"version\":\"0.1\",\"event\":\"task:new\",\"metaDataType\":\"string\",\"metaData\":\"origin\",\"limit\":700,\"displayName\":\"No of times contacted in the last 7 days\",\"lookBackDurationType\":\"days\",\"lookBackPeriod\":7,\"aggregationMode\":\"Count\",\"rules\":null,\"widgetAttributes\":{\"type\":\"table\"},\"verbose\":true},{\"version\":\"0.1\",\"event\":\"task:new\",\"metaDataType\":\"string\",\"metaData\":\"origin\",\"limit\":100,\"displayName\":\"No of times contacted in the last 7 days via email\",\"lookBackDurationType\":\"days\",\"lookBackPeriod\":7,\"aggregationMode\":\"Count\",\"rules\":{\"logic\":\"SINGLE\",\"condition\":\"task:new,channelType,string,Value EQ email\"},\"widgetAttributes\":{\"type\":\"table\"},\"verbose\":true},{\"version\":\"0.1\",\"event\":\"task:new\",\"metaDataType\":\"string\",\"metaData\":\"origin\",\"limit\":100,\"displayName\":\"No of times contacted in the last 7 days via chat\",\"lookBackDurationType\":\"days\",\"lookBackPeriod\":7,\"aggregationMode\":\"Count\",\"rules\":{\"logic\":\"SINGLE\",\"condition\":\"task:new,channelType,string,Value EQ chat\"},\"widgetAttributes\":{\"type\":\"table\"},\"verbose\":true},{\"version\":\"0.1\",\"event\":\"task:new\",\"metaDataType\":\"string\",\"metaData\":\"origin\",\"limit\":100,\"displayName\":\"No of times contacted in the last 7 days via telephony\",\"lookBackDurationType\":\"days\",\"lookBackPeriod\":7,\"aggregationMode\":\"Count\",\"rules\":{\"logic\":\"SINGLE\",\"condition\":\"task:new,channelType,string,Value EQ telephony\"},\"widgetAttributes\":{\"type\":\"table\"},\"verbose\":true}]}",
        "GET /admin/v1/api/person/workspace-id//aliases/3227045654",
        "https://api-jds.prod-useast1.ciscowxdap.com/v1/api/person/workspace-id/65171e0682b7f52b9209b39d/aliases/{{NewPhoneContact.ANI}}",
        "https://api-jds.prod-useast1.ciscowxdap.com/v1/api/progressive-profile-view/workspace-id/65171e0682b7f52b9209b39d/person-id/{{Identity}}/template-name/journey-default-template1",
        "$.data[0].id",
        "$.data[0].attributes[1].result",
        "{{ Total_Requests > 2 }}"
      ],
      images: [_jds("QueueBasedPriority.png","QueueBasedPriority"), _jds("JDS_default_template_1.png","JDS_default_template_1"), _jds("JDS_default_template_2.png","JDS_default_template_2"), _jds("JDS_UseCase1_PersonID.png","JDS_UseCase1_PersonID"), _jds("JDS_UseCase1_Progressive.png","JDS_UseCase1_Progressive"), _jds("JDS_UseCase1_Token.png","JDS_UseCase1_Token"), _jds("JDS_UseCase1_Flow.png","JDS_UseCase1_Flow")],
      videos: [],
      links: [
        {label:"JDS API Postman Collection (GitHub, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"},
        {label:"PersonID API (Developer Portal, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"},
        {label:"Progressive Template values against user (Developer Portal, linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"},
        {label:"Cisco Webex Contact Center samples GitHub page (linked on source page)", url:"https://webexcc-sa.github.io/labs/pages/JDS_XM/"}
      ],
      notes: ["Example values are from a specific Lab Tenant; update WorkspaceID/PersonID/aliases for your scenario.", "Temporary access tokens expire after 8-12 hours."]
    }
  ]
}
];

if (typeof module !== "undefined" && module.exports) module.exports = LABS_CONTENT_B;
