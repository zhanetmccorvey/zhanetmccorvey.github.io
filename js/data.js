/* Site content, shared by index.html, about.html and fair.html.
   The daily update edits ONLY this file. Keep every array's shape. */
window.D={

/* Homepage journey: one line per year. [year, sentence, image or "", image description] */
journey:[
 ["2019","Speaks up at the Maple Heights school board as a ninth grader.","",""],
 ["2020","Founds FAIR at sixteen.","img/fair-logo.jpg","FAIR logo: gold Lady Justice"],
 ["2021","Elected Educators Rising National Student President.","img/edrising.jpg","Zhane in an Educators Rising video"],
 ["2022","Awards FAIR's first scholarship and starts at Jackson State.","img/scholarship.jpg","Zhane presenting a scholarship check"],
 ["2023","Interns for Congresswoman Shontel Brown; NAACP 1st Vice President at Jackson State.","",""],
 ["2024","White House HBCU Scholar; one of 70 youth leaders at the Allstate Foundation summit.","img/allstate.jpg","Zhane speaking at the Allstate Foundation National Youth Service Summit"],
 ["2025","First Boger Legacy Scholars named; FAIR becomes an Allstate Foundation Changemaker Grantee.","img/boger-map.jpg","Map of where Boger Scholarship applicants come from"],
 ["2026","Student Hall of Fame, Jackson State graduate, and Michigan's inaugural M.A. cohort.","img/halloffame.jpg","Zhane at the Jackson State Student Hall of Fame"]
],

/* Sean M. Boger Legacy Scholars, in order named. The homepage count is the length of this list. */
bogerScholars:["Samantha Peralta","Makenzi Henderson","Isaiah Thomas","Whitney Griffis"],

/* Positions: [organization, role, years or ""] */
roles:[
 ["FAIR (Facing American Inequalities Responsibly)","Founder & Executive Director","2020–"],
 ["University of Michigan","M.A. in Social Impact Leadership, inaugural cohort","2026–"],
 ["Oak View Group","Social impact and cultural engagement","2026"],
 ["Youth250","National Advisory Bureau member",""],
 ["Jackson State University","B.S. in Social Science Education; SGA Chief of Staff; Student Hall of Fame","2022–26"],
 ["White House Initiative on HBCUs","HBCU Scholar, one of two from Jackson State","2024–25"],
 ["Las Vegas HBCU Classic, DREAM Foundation","Social media and communications intern","2025"],
 ["Office of Congresswoman Shontel Brown","Intern","2023"],
 ["Educators Rising","National Student President","2021–22"]
],

/* Full chronology: [year, [[date, sentence], ...]] */
years:[
 ["2019",[["February","Gives feedback at a Maple Heights school board strategic-plan session as a ninth grader."],["May 20","Proposes S.A.F.E. (Safe And Fun Environment), a summer program for ages 10 to 18, to the Board of Education."]]],
 ["2020",[["August 26","Launches a GoFundMe for Black Lives Matter murals in Maple Heights; 96 donors give $2,810."],["August 30","FAIR is incorporated as an Ohio nonprofit; announced September 1."],["November","Unveils FAIR's Lady Justice logo and brand."]]],
 ["2021",[["April 26","Honored by the Maple Heights board after being elected Educators Rising National Student President for 2021–22."],["August 19","Quoted by Cleveland 19 on the need for Black male teachers."],["Fall","Senior class president; profiled in The Herald for founding FAIR."],["November","Guest on the Get Me Hip youth talk show."],["December","Speaks at the Metro Cleveland Alliance of Black School Educators."]]],
 ["2022",[["June","Opens the Educators Rising National Conference in Washington, D.C.; Ethical Dilemma team places 7th in the nation."],["Summer","Awards FAIR's first scholarship, the Bessie Armstrong Justice Scholarship."],["Fall","Starts at Jackson State University; joins SGA and becomes NAACP Political Action Chair."]]],
 ["2023",[["Internship","Interns in the office of Congresswoman Shontel Brown."],["2023–24","Serves as NAACP 1st Vice President at Jackson State."]]],
 ["2024",[["August","Named a White House Initiative HBCU Scholar, one of two from Jackson State."],["September","One of 70 youth leaders, from nearly 500 applicants, at the Allstate Foundation National Youth Service Summit in Chicago."]]],
 ["2025",[["March–October","Social media and communications intern for the Las Vegas HBCU Classic through the DREAM Foundation."],["Summer","TRIO debate team places 2nd at the SAEOPP regional competition."],["August","First Sean M. Boger Legacy Scholars named; FAIR5 campaign launches for FAIR's fifth year."],["2025","FAIR named an Allstate Foundation Changemaker Grantee."],["October","SGA Chief of Staff, welcomed by Mississippi's IHL board."]]],
 ["2026",[["April","Jackson State University Student Hall of Fame; completes student teaching and a B.S. in Social Science Education."],["July–August","Boger Scholarship round 2 draws applicants from 35 states and territories; two more scholars named."],["August 31","Featured in the 18th Edition of Who's Who in Black Cleveland."],["September","Begins the M.A. in Social Impact Leadership at Michigan, inaugural cohort."],["October","Named an HBCUniverse 30 Under 30 honoree in Community & Impact."],["Fall","Launches The HBCU Experience Project at JSU and NC A&T."]]]
],

/* Honors by group: [group, [[title, year or ""], ...]]. "Recognition" is featured on the homepage; "Speaking" appears in Media. */
honors:[
 ["Recognition",[["HBCUniverse 30 Under 30, Community & Impact","2026"],["Who's Who in Black Cleveland, 18th Edition","2026"],["Jackson State University Student Hall of Fame","2026"],["White House HBCU Scholar","2024–25"],["Allstate Foundation Changemaker Grantee (FAIR)","2025"]]],
 ["Leadership",[["Founder & Executive Director, FAIR","2020–"],["Social impact and cultural engagement, Oak View Group","2026"],["Youth250 National Advisory Bureau member",""],["JSU Student Government Association: Freshman Programming, Secretary of Treasury, Senator at Large, Chief of Staff","2022–26"],["NAACP 1st Vice President","2023–24"],["NAACP Political Action Chair","2022–23"],["Men of Excellence","2022–25"],["Resident Assistant","2024–26"],["Educators Rising National Student President","2021–22"]]],
 ["Academic",[["7× Dean's List Scholar",""],["TRIO Ambassador; TRIO debate team, 2nd at SAEOPP regionals","2025"],["Co-creator, Scholar Vision",""],["Writer, Blue & White Flash",""]]],
 ["Policy & advocacy",[["Intern, Congresswoman Shontel Brown",""],["Hollis Watkins Social Justice Fellow, One Voice",""],["Education policy consultant and advocate",""],["Treasurer, JSU College Democrats",""]]],
 ["Service & community",[["Creator, Stop Telling Your Momma Business (STYMB), uplifting single-parent households",""],["Allstate Foundation Changemaker","2024"],["Next Gen Leadership Site Director, Greater Cleveland Neighborhood Connection",""],["People & Culture Fellow, Our Turn",""],["Host, “Balance & Boundaries” workshop",""],["Board member, Youth Advocates For Change",""]]],
 ["Speaking",[["Mississippi State Capitol",""],["United States Congress",""],["State of Black Learning Conference",""],["National speaker: Navigating the Black Student Experience in Today's America",""],["Allstate Foundation National Youth Service Summit, Chicago","2024"],["Metro Cleveland Alliance of Black School Educators","2021"]]]
],

/* Perspectives on the About page: [title, text, [[link text, url], ...]] */
views:[
 ["On starting before you are ready","You do not need a title to begin. FAIR started with a sixteen-year-old, a fundraiser and a city that said no; the institution came from refusing to let the mission stop with the project.",[["Watch the digital story","index.html#media"]]],
 ["On who stands in front of the classroom","My first Black male teacher, in seventh grade, is why I went into education. Students need to see themselves in the people who teach them.",[["Cleveland 19, 2021","https://www.cleveland19.com/2021/08/19/black-male-teachers-cleveland-area-schools-call-more-diversity-local-education-system/"],["It Only Takes One Teacher","https://www.youtube.com/watch?v=iLs0hoMx-Ro"]]],
 ["On the Black student experience","Decisions about students should start with what students say. The HBCU Experience Project pairs a student survey with paid student photographers at JSU and NC A&T.",[["Give to the project","https://www.zeffy.com/en-US/donation-form/homecoming-stories-an-alumni-giving-campaign"]]],
 ["On legacy","My mother and my grandmother are both educators. FAIR's first scholarship carries my grandmother's name, and her advice still holds: never mess with the person with the pen.",[["FAIR's programs","fair.html"]]]
],

/* Substack posts, newest first: [date, title, subtitle, url] */
writing:[
 ["Oct 1, 2026","The Framework that Changed My Impact: Life, Leadership and the Pursuit of Change. PT 1","A simple conversation on the 8th floor of the Administration tower of Jackson State University, that showed me the 8 people I am missing from my impact.","https://zhanemccorvey.substack.com/p/the-framework-that-changed-my-impact"]
],

/* Press, newest first: [date, outlet, headline, url] */
press:[
 ["Aug 14, 2025","HBCU Legends on Sports Illustrated","Las Vegas HBCU Classic partners with DREAM Foundation, announces interns","https://www.si.com/college/hbcu/football/las-vegas-hbcu-classic-partners-with-dream-foundation"],
 ["Jul 10, 2025","Our Mississippi Home","Jackson State TRIO programs win seven awards at regional competition","https://ourmshome.com/jackson-state-trio-programs-win-seven-awards-at-regional-competition/"],
 ["Nov 30, 2024","Jackson Advocate","JSU's McCorvey joins nation's top changemakers at the Allstate Foundation National Youth Service Summit","https://jacksonadvocateonline.com/jsus-mccorvey-joins-nations-top-changemakers-at-the-allstate-foundation-national-youth-service-summit/"],
 ["Aug 26, 2024","Jackson Advocate","McCorvey, Johnson named JSU's 2024 HBCU White House Scholars","https://jacksonadvocateonline.com/mccorvey-johnson-named-jsus-2024-hbcu-white-house-scholars/"],
 ["Oct 2021","The Herald, Maple Heights High School","McCorvey creates non-profit","https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/3578/Mhcs/0b75145e-befe-46ac-80b7-e926eae72029/The_Herald_October_2021_Edition_.pdf"],
 ["Aug 19, 2021","Cleveland 19 (WOIO)","Black male teachers in Cleveland-area schools call for more diversity in local education system","https://www.cleveland19.com/2021/08/19/black-male-teachers-cleveland-area-schools-call-more-diversity-local-education-system/"],
 ["Apr 26, 2021","Maple Heights Board of Education","Board recognizes Zhane McCorvey as National President of Educators Rising","https://s3.amazonaws.com/scschoolfiles/2456/minutes_04-26-21_boe.pdf"],
 ["Board page","Youth Advocates For Change","Board of Directors profile","https://youthadvocatesforchange.org/board-of-directors"]
],

/* Videos: [title, meta, url, thumbnail] */
vids:[
 ["FAIR5: five years of FAIR","2025 · FAIR's YouTube","https://www.youtube.com/watch?v=FjlbMvblmP8","img/mural-site.jpg"],
 ["Educators Rising National President","2021 · Ohio Department of Education","https://www.youtube.com/watch?v=osNr2xAkzmg","img/edrising.jpg"],
 ["It Only Takes One Teacher","2021 · Educators Rising","https://www.youtube.com/watch?v=iLs0hoMx-Ro","img/classroom.jpg"],
 ["Teachers Who Look Like Me","2021 · Educators Rising","https://www.youtube.com/watch?v=NvWty_T0ULk","img/students.jpg"],
 ["Get Me Hip Youth Talk Show, episode 2","2021 · my segment starts at 10:05","https://www.youtube.com/watch?v=-b37b06LnAI&t=605s","img/getmehip.jpg"],
 ["Introducing FAIR's logo and brand","November 2020","https://www.youtube.com/watch?v=jxhXwWwO0Os","img/fair-logo.jpg"]
],

/* Photo strip on the homepage: [file in img/, caption] */
gal:[
 ["cap.jpg","Class of 2026, B.S. Social Science Education"],
 ["allstate.jpg","Allstate Foundation National Youth Service Summit, Chicago, 2024"],
 ["classroom.jpg","Student teaching, spring 2026"],
 ["trio.jpg","Jackson State TRIO, 2nd place in debate, 2025"],
 ["selfie.jpg","Bessie Armstrong Justice Scholarship celebration"],
 ["students.jpg","My student-teaching class, 6B"],
 ["map.jpg","Teaching history, 2026"]
]
};
