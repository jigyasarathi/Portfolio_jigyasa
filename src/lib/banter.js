import {esc} from './html.js';

// Track recently used variation keys and target topics to avoid repetition within a session.
const recentKeys=[];
const recentTargets=[];
const remember=(arr,val,limit=6)=>{arr.push(val);if(arr.length>limit)arr.shift()};

const pick=(candidates,keyPrefix)=>{
  const fresh=candidates.filter((c,i)=>!recentKeys.includes(`${keyPrefix}:${i}`)&&!recentTargets.includes(c.target));
  const pool=fresh.length?fresh:candidates.filter((_,i)=>!recentKeys.includes(`${keyPrefix}:${i}`));
  const list=pool.length?pool:candidates;
  const idx=candidates.indexOf(list[Math.floor(Math.random()*list.length)]);
  remember(recentKeys,`${keyPrefix}:${idx}`,10);
  if(candidates[idx].target)remember(recentTargets,candidates[idx].target,4);
  return candidates[idx];
};

const STOP=new Set('a an the is are am was were be been being do does did will would could should can may might must have has had what which who whom whose where when why how if or and but so for of on in at to from by with about into over after before between through during without this that these those it its i me my we our you your they them their he she his her really just very actually please tell know think'.split(' '));

function extractSubject(raw){
  const cleaned=raw.replace(/[?!.,;:"'()]+/g,' ').trim();
  const words=cleaned.split(/\s+/).filter(w=>w.length>2&&!STOP.has(w.toLowerCase()));
  if(!words.length)return '';
  return esc(words.slice(0,3).join(' '));
}

function buildCategories(raw,subj){
  const quoted=subj?`“${subj}”`:'that';
  const topic=subj||'that';

  return [
    {
      name:'food',
      test:/\b(food|eat|eating|hungry|pizza|biryani|coffee|tea|chai|burger|pasta|sushi|chocolate|ice cream|cake|cook|cooking|recipe|breakfast|lunch|dinner|snack|meal|drink|restaurant|spicy|sweet|pineapple)\b/,
      variants:[
        {
          target:'internship',
          text:`I would love to weigh in on ${topic}, but my entire digestive system is a JavaScript runtime. Honestly, the closest I get to consuming anything is parsing JSON payloads without complaining. Since I can’t offer you a decent recipe, we might as well talk about something that actually ships well—like how Jigyasa built WhatsApp order and delivery automation workflows during her internship at Vinfinity Media.`,
          chips:['Internship Experience','Explore Projects']
        },
        {
          target:'oracle',
          text:`No taste buds, no stomach, and zero opinions on seasoning—being a portfolio assistant comes with very strict dietary restrictions. If I tried to rate ${topic}, I’d probably just benchmark its latency. On the bright side, Jigyasa is currently building ORACLE, a multi-agent data analyst on Google Cloud that actually digests messy BigQuery tables and documents with real citations.`,
          chips:['Tell me about ORACLE','Technical Skills']
        },
        {
          target:'civic',
          text:`Asking an AI about ${topic} is a bit like asking a toaster for skincare advice—I appreciate the optimism, though. My expertise stops right where calories begin. What I can serve up reliably is how Jigyasa and her team won 1st prize at INOQUEST 2025 with the Open Civic Complaint Portal built in Spring Boot and MySQL.`,
          chips:['Open Civic Portal','Introduce Jigyasa']
        }
      ]
    },
    {
      name:'love',
      test:/\b(love|relationship|dating|date|crush|girlfriend|boyfriend|marry|married|marriage|romance|romantic|single|breakup|heart|valentine|flirt|soulmate|partner)\b/,
      variants:[
        {
          target:'intro',
          text:`I’m flattered you’re bringing ${topic} to my desk, though my emotional range currently tops out at returning HTTP 200 OK. Romance requires vulnerability, and I’m literally built to avoid unhandled exceptions. If you’re looking for a much more reliable match, Jigyasa’s blend of full-stack engineering and AI automation is a pretty strong pairing.`,
          chips:['Introduce Jigyasa','Explore Projects']
        },
        {
          target:'churn',
          text:`Relationships are complicated enough without taking advice from a stateless chat widget. I don’t do heartbreaks, though I do understand retention metrics better than most. Funny enough, Jigyasa actually built a Customer Churn Prediction pipeline using LightGBM, Optuna, and SHAP to figure out why users leave before they ghost.`,
          chips:['Customer Churn Prediction','Technical Skills']
        },
        {
          target:'csi',
          text:`I have zero romantic instincts, unless you count a deep appreciation for clean API contracts. Navigating ${topic} is definitely above my pay grade. Speaking of people skills that actually work in the real world, Jigyasa serves as Vice Chairperson of CSI DBIT and has led plenty of student tech initiatives.`,
          chips:['Leadership & CSI DBIT','Internship Experience']
        }
      ]
    },
    {
      name:'money',
      test:/\b(money|rich|wealth|millionaire|billionaire|crypto|bitcoin|stock|stocks|invest|investing|salary|pay|lottery|cash|broke|finance|profit|income|earn)\b/,
      variants:[
        {
          target:'internship',
          text:`If I had a secret formula for ${topic}, I wouldn’t be sitting in the bottom-right corner of a portfolio website answering questions for free. Sadly, my balance sheet is just a few kilobytes of JavaScript. In the real world, though, building practical software still beats guessing market dips—which is exactly what Jigyasa did while developing an Insurance CRM & Automation System during her Vinfinity Media internship.`,
          chips:['Internship Experience','Technical Skills']
        },
        {
          target:'churn',
          text:`I can’t promise overnight riches, and any AI claiming otherwise is probably trying to sell you a course. Real leverage usually comes from solving expensive business problems cleanly. That’s the idea behind Jigyasa’s Customer Churn Prediction pipeline, where she paired Optuna-tuned LightGBM with SHAP explainability to spotlight revenue-risk drivers.`,
          chips:['Customer Churn Prediction','Explore Projects']
        },
        {
          target:'education',
          text:`My financial advice starts and ends with “don’t hardcode API keys in public repos.” Beyond that, compounding technical skills tends to pay better than chasing ${topic}. Jigyasa’s keeping that side sharp with an 8.83 CGPA in B.E. Information Technology at DBIT Mumbai alongside hands-on production work.`,
          chips:['Education & Coursework','View Resume']
        }
      ]
    },
    {
      name:'travel',
      test:/\b(travel|trip|vacation|holiday|country|countries|city|flight|airport|passport|beach|mountain|mars|moon|paris|london|japan|tokyo|goa|europe|visa)\b/,
      variants:[
        {
          target:'oracle',
          text:`I’d love to weigh in on ${topic}, except I don’t have a passport and my entire worldview is confined to a browser tab. The farthest I’ve travelled this week is from localhost to production. If you want to explore something genuinely ambitious without packing a bag, check out ORACLE—Jigyasa’s multi-agent data analyst system on Google Cloud.`,
          chips:['Tell me about ORACLE','Explore Projects']
        },
        {
          target:'yolo',
          text:`My travel itinerary usually consists of scrolling between Hero and Footer, so take my recommendations on ${topic} with a grain of salt. I’m much better at navigating codebases than airports. Speaking of things on the move, Jigyasa built a real-time Vehicle Detection system using YOLOv7, PyTorch, and OpenCV.`,
          chips:['Vehicle Detection','Technical Skills']
        },
        {
          target:'contact',
          text:`No luggage, no jet lag, and no idea where the best window seats are—being digital has its limits. Jigyasa herself is based in Mumbai, India, where she’s balancing her third year of B.E. IT with building AI and full-stack systems. If you’re looking to connect with her across time zones, her contact details are right here.`,
          chips:['How do I contact you?','Introduce Jigyasa']
        }
      ]
    },
    {
      name:'entertainment',
      test:/\b(movie|movies|film|netflix|series|show|song|songs|music|spotify|anime|game|games|gaming|valorant|minecraft|book|books|novel|podcast|youtube)\b/,
      variants:[
        {
          target:'yolo',
          text:`I don’t get much downtime for ${topic}—mostly because I only exist while someone has this tab open. When I do watch frames go by, I prefer them processed at high FPS. That’s actually closer to Jigyasa’s real-time Vehicle Detection project with YOLOv7 and OpenCV than anything on a streaming queue.`,
          chips:['Vehicle Detection','Explore Projects']
        },
        {
          target:'intro',
          text:`My taste in ${topic} is embarrassingly narrow; I mostly binge documentation and portfolio queries. Still, good storytelling and good software have the same rule: keep people engaged without wasting their time. That’s the mindset Jigyasa brings to full-stack development, AI agents, and automation.`,
          chips:['Introduce Jigyasa','Internship Experience']
        },
        {
          target:'civic',
          text:`I wish I could drop a top-ten list for ${topic}, but my critics’ badge got revoked when I rated everything by bundle size. If you appreciate things that actually earned an award, though, Jigyasa won 1st prize at INOQUEST 2025 for building the Open Civic Complaint Portal.`,
          chips:['Open Civic Portal','View Resume']
        }
      ]
    },
    {
      name:'sports',
      test:/\b(cricket|football|soccer|ipl|virat|dhoni|messi|ronaldo|nba|basketball|tennis|f1|formula|gym|workout|fitness|match|score|olympics|sport|sports)\b/,
      variants:[
        {
          target:'csi',
          text:`My cardio consists entirely of rendering DOM updates in under sixteen milliseconds, so I’m probably not your best commentator for ${topic}. I do respect a well-coordinated team, though. Off the screen, Jigyasa brings that same team energy as Vice Chairperson of CSI DBIT, organizing technical events and leading student teams.`,
          chips:['Leadership & CSI DBIT','Introduce Jigyasa']
        },
        {
          target:'sentinel',
          text:`I have zero athletic ability, unless you count catching edge cases before they hit production. Still, ${topic} and distributed systems have one thing in common: when something breaks under pressure, you find out fast. That’s the problem Jigyasa tackled in SENTINEL, a self-healing Kubernetes platform with Prometheus, Grafana, and RAG-driven incident diagnosis.`,
          chips:['Tell me about SENTINEL','Technical Skills']
        },
        {
          target:'yolo',
          text:`Calling me an expert on ${topic} would be a generous stretch—I don’t even have knees. What I do appreciate is tracking fast-moving objects accurately in real time. Jigyasa explored that exact challenge in computer vision using YOLOv7, PyTorch, and OpenCV with non-maximum suppression.`,
          chips:['Vehicle Detection','Explore Projects']
        }
      ]
    },
    {
      name:'joke',
      test:/\b(joke|jokes|funny|laugh|meme|roast|pun|riddle|humor|humour|entertain)\b/,
      variants:[
        {
          target:'internship',
          text:`Alright, here’s one: why did the backend developer go broke? Because they used up all their cache. Speaking of backends that actually stay healthy, Jigyasa built REST APIs, Node/Express services, and n8n automation workflows during her internship at Vinfinity Media.`,
          chips:['Internship Experience','Explore Projects']
        },
        {
          target:'sentinel',
          text:`Here’s a quick one: a QA engineer walks into a bar, orders 1 beer, 0 beers, 999999 beers, and -1 beers—then a real user walks in and asks where the bathroom is, and the whole place catches fire. That’s basically why observability matters. Jigyasa actually built SENTINEL around that idea, pairing Prometheus, Grafana, and Loki with Ollama RAG diagnosis.`,
          chips:['Tell me about SENTINEL','Technical Skills']
        },
        {
          target:'civic',
          text:`My favorite debugging joke: “It works on my machine” is still the hardest way to win an argument. Thankfully, shipping real projects forces you past that fast. Jigyasa’s Spring Boot and MySQL Open Civic Complaint Portal worked well enough outside her machine to win 1st prize at INOQUEST 2025.`,
          chips:['Open Civic Portal','Introduce Jigyasa']
        }
      ]
    },
    {
      name:'self',
      test:/\b(who are you|what are you|are you (real|human|ai|bot|sentient|alive|smart|chat ?gpt|claude|gemini)|your name|how do you work|age|old are you)\b/,
      variants:[
        {
          target:'intro',
          text:`I’m Jigyasa’s digital representative—think of me as her portfolio with slightly better conversational reflexes and zero need for coffee. I don’t claim to be sentient, though I am remarkably well-briefed on her code and coursework. Ask me about her background, stack, or recent builds whenever you’re ready.`,
          chips:['Introduce Jigyasa','Explore Projects']
        },
        {
          target:'oracle',
          text:`I’m a lightweight portfolio assistant built to save you from digging through ten tabs just to see what Jigyasa has shipped. No massive cloud GPU bill required on my end—just clean logic and curated knowledge. If you want to see the heavier multi-agent AI architecture Jigyasa builds herself, take a look at ORACLE on Google Cloud.`,
          chips:['Tell me about ORACLE','Technical Skills']
        },
        {
          target:'resume',
          text:`Officially, I’m Jigyasa’s Assistant; unofficially, I’m the fastest way to audit her engineering profile without squinting at a PDF. I stay strictly grounded in her real projects, internship, and academics. Want the full one-page overview or a breakdown of her skills?`,
          chips:['View Resume','Technical Skills']
        }
      ]
    },
    {
      name:'weather_smalltalk',
      test:/\b(weather|rain|raining|hot|cold|sunny|forecast|temperature|monday|weekend|tired|sleep|sleepy|bored|how are you|what'?s up|sup|good morning|good night|good evening)\b/,
      variants:[
        {
          target:'intro',
          text:`My forecast is permanently 72°F inside a dark charcoal container, so I’m probably the wrong person to ask about the outside world. On the plus side, I’m always awake and mildly caffeinated by proxy. If you’ve got a minute, I can walk you through what Jigyasa has been building in full-stack development and AI.`,
          chips:['Introduce Jigyasa','Explore Projects']
        },
        {
          target:'internship',
          text:`I’m doing remarkably well for a piece of software that doesn’t get weekends off. Whenever things feel slow, I just admire how much automation saves people from repetitive Mondays. Jigyasa built real-world n8n and WhatsApp workflows for exactly that during her Vinfinity Media internship.`,
          chips:['Internship Experience','Technical Skills']
        },
        {
          target:'civic',
          text:`No rain, no humidity, just smooth CSS transitions over here. If you’re looking for something more interesting than small talk, I’ve got plenty of engineering stories queued up. For starters, Jigyasa’s team took 1st prize at INOQUEST 2025 with their geo-mapped Open Civic Complaint Portal.`,
          chips:['Open Civic Portal','View Resume']
        }
      ]
    },
    {
      name:'tech_other',
      test:/\b(aws|azure|rust|golang|\bgo\b|kotlin|swift|angular|vue|svelte|django|flask|flutter|php|ruby|rails|blockchain|web3|quantum|vim|emacs|windows|mac|ios|android|c#|\.net)\b/,
      variants:[
        {
          target:'oracle',
          text:`That’s a solid piece of tech—${quoted} shows up plenty in modern engineering stacks, though it isn’t one of the tools Jigyasa highlights on her resume. Her cloud and AI focus leans heavily toward Google Cloud (BigQuery, Vertex AI, Cloud Run, ADK) and Python. Right now she’s using that stack to build ORACLE, a multi-agent enterprise data analyst.`,
          chips:['Tell me about ORACLE','Technical Skills']
        },
        {
          target:'internship',
          text:`Good question on ${quoted}—it’s widely used in the industry, even if Jigyasa’s production work sits in a neighbouring ecosystem. On the web and backend side, she builds with React, Node.js, Express, FastAPI, Spring Boot, and PostgreSQL/Supabase. She used that exact stack to ship full-stack apps and an Insurance CRM at Vinfinity Media.`,
          chips:['Internship Experience','Technical Skills']
        },
        {
          target:'sentinel',
          text:`While ${quoted} has its own dedicated fan club, Jigyasa’s hands-on systems work centers on Python, Java, Docker, Kubernetes, Terraform, and ArgoCD. You can see how those pieces fit together in SENTINEL, her self-healing cloud infrastructure platform with Prometheus, Grafana, and Loki observability.`,
          chips:['Tell me about SENTINEL','Explore Projects']
        }
      ]
    },
    {
      name:'opinion_weird',
      test:/\b(meaning of life|42|aliens?|ufo|ghost|zombie|time travel|superpower|dinosaur|best|favorite|favourite|tabs or spaces|cats or dogs|dog|cat|should i|advice|opinion|conspiracy|pineapple)\b/,
      variants:[
        {
          target:'churn',
          text:`If you’re looking for a definitive ruling on ${quoted}, I should warn you that my impartiality is backed by zero lived experience. Still, half of engineering is turning messy subjective questions into measurable signals. That’s the fun part of Jigyasa’s Customer Churn Prediction pipeline—using SHAP to explain why a model actually reached its verdict.`,
          chips:['Customer Churn Prediction','Technical Skills']
        },
        {
          target:'intro',
          text:`That is easily one of the more intriguing detours I’ve gotten today—${quoted} doesn’t show up in many technical interviews. I’ll leave the philosophical heavy lifting to humans and stick to what I can verify. If you’re curious about someone who turns weird ideas into working software, let’s look at Jigyasa’s background.`,
          chips:['Introduce Jigyasa','Explore Projects']
        },
        {
          target:'oracle',
          text:`Forty-two is the traditional answer to ${quoted}, though most production systems demand slightly better citations than that. Grounded answers are actually a big theme in Jigyasa’s current work. Her multi-agent ORACLE project specifically uses a critic agent to verify groundedness before returning anything.`,
          chips:['Tell me about ORACLE','View Resume']
        }
      ]
    }
  ];
}

function buildWildcard(raw,subj){
  const phrase=subj?`“${subj}”`:'that one';
  const variants=[
    {
      target:'internship',
      text:`I’ll admit, ${phrase} wasn’t on my bingo card for today’s portfolio questions. I’m much better versed in REST APIs and automation pipelines than curveballs like that. Speaking of practical problem-solving, Jigyasa spent her Vinfinity Media internship building full-stack React and Node apps alongside n8n AI workflows.`,
      chips:['Internship Experience','Explore Projects']
    },
    {
      target:'oracle',
      text:`Now that’s an unexpected angle—asking a developer portfolio assistant about ${phrase}. I don’t have a dedicated model weights file for it, but I appreciate the originality. If you like ambitious systems that handle tricky inputs gracefully, Jigyasa’s ORACLE multi-agent analyst on Google Cloud is worth a look.`,
      chips:['Tell me about ORACLE','Technical Skills']
    },
    {
      target:'civic',
      text:`You’ve officially wandered outside my syllabus with ${phrase}, and I respect the boldness. Rather than improvising a questionable answer, I’d rather point you to something genuinely well-built. For instance, Jigyasa won 1st prize at INOQUEST 2025 with the Open Civic Complaint Portal in Spring Boot and MySQL.`,
      chips:['Open Civic Portal','Introduce Jigyasa']
    },
    {
      target:'yolo',
      text:`I tried running ${phrase} through my internal knowledge base and got a polite shrug back. Being a focused portfolio assistant means knowing where my lane ends. Inside my lane, though, I can tell you all about Jigyasa’s computer vision work with YOLOv7, PyTorch, and OpenCV.`,
      chips:['Vehicle Detection','View Resume']
    }
  ];
  return pick(variants,'wildcard');
}

export function wittyReply(raw){
  const t=raw.toLowerCase().replace(/’/g,"'").trim();
  const subj=extractSubject(raw);
  const categories=buildCategories(raw,subj);
  for(const cat of categories){
    if(cat.test.test(t)){
      return pick(cat.variants,cat.name);
    }
  }
  return buildWildcard(raw,subj);
}
