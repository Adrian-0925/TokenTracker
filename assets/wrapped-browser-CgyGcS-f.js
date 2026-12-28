import{_ as ze,a as $e,b as Me,c as Se,d as Le,e as qe,f as Ie,g as je,h as Ne}from"./weekend_alchemist-C0SOjCS4.js";var Pe=Object.create,fe=Object.defineProperty,Re=Object.getOwnPropertyDescriptor,xe=Object.getOwnPropertyNames,Oe=Object.getPrototypeOf,He=Object.prototype.hasOwnProperty,I=(g,s)=>function(){try{return s||(0,g[xe(g)[0]])((s={exports:{}}).exports,s),s.exports}catch(o){throw s=0,o}},Ue=(g,s,B,o)=>{if(s&&typeof s=="object"||typeof s=="function")for(let x of xe(s))!He.call(g,x)&&x!==B&&fe(g,x,{get:()=>s[x],enumerable:!(o=Re(s,x))||o.enumerable});return g},ve=(g,s,B)=>(B=g!=null?Pe(Oe(g)):{},Ue(!g||!g.__esModule?fe(B,"default",{value:g,enumerable:!0}):B,g)),We=I({"wrapped/catalog.json"(g,s){s.exports={token_titan:{title_en:"Light Voyager",title_zh:"光年旅人",order:8,accent:"#edb96e"},night_architect:{title_en:"Midnight Architect",title_zh:"长夜建筑师",order:5,accent:"#bd9eff"},polyglot_conductor:{title_en:"Agent Conductor",title_zh:"群星指挥家",order:7,accent:"#81d4ff"},relentless_builder:{title_en:"Steady Flame",title_zh:"不熄的火种",order:6,accent:"#fea47c"},deep_thinker:{title_en:"Deep Thinker",title_zh:"深思者",order:9,accent:"#a5aaff"},cache_whisperer:{title_en:"Memory Weaver",title_zh:"记忆编织者",order:10,accent:"#71dfc1"},weekend_alchemist:{title_en:"Weekend Alchemist",title_zh:"周末炼金师",order:4,accent:"#fcb672"},frontier_explorer:{title_en:"Frontier Explorer",title_zh:"边界探索者",order:12,accent:"#86bfff"},flow_crafter:{title_en:"Flow Crafter",title_zh:"心流工匠",order:3,accent:"#9ee8dc"}}}}),be=I({"wrapped-locale.js"(g,s){var B=["en","zh-CN","zh-TW","ja","ko","de","fr"];function o(x,r="en"){if(typeof x!="string")return r;const $=x.trim().replace(/_/g,"-").split(/[.@]/)[0].toLowerCase();if(/^zh-(?:hant|tw|hk|mo)\b/.test($))return"zh-TW";if(/^zh(?:-|$)/.test($))return"zh-CN";const v=$.split("-")[0];return B.includes(v)?v:r}s.exports={normalizeWrappedLocale:o,wrappedLocales:B}}}),Ee=I({"wrapped/i18n/awards.json"(g,s){s.exports={"award.title.token_titan":["Light Voyager","光年旅人","光年旅人","光年の旅人","빛의 여행자","Lichtreisender","Voyageur stellaire"],"award.title.night_architect":["Midnight Architect","长夜建筑师","長夜建築師","夜の建築家","밤의 건축가","Nachtarchitekt","Architecte de nuit"],"award.title.polyglot_conductor":["Agent Conductor","群星指挥家","群星指揮家","星々の指揮者","별의 지휘자","Sternendirigent","Chef d’orchestre"],"award.title.relentless_builder":["Steady Flame","不熄的火种","不熄的火種","消えない火","꺼지지 않는 불꽃","Ewige Flamme","Flamme vive"],"award.title.deep_thinker":["Deep Thinker","深思者","深思者","思索家","사색가","Tiefdenker","Esprit profond"],"award.title.cache_whisperer":["Memory Weaver","记忆编织者","記憶編織者","記憶の織り手","기억의 직조가","Erinnerungsweber","Tisseur de mémoire"],"award.title.weekend_alchemist":["Weekend Alchemist","周末炼金师","週末煉金師","週末の錬金術師","주말의 연금술사","Wochenendalchemist","Alchimiste du week-end"],"award.title.frontier_explorer":["Frontier Explorer","边界探索者","邊界探索者","未知の探求者","경계의 탐험가","Grenzgänger","Explorateur"],"award.title.flow_crafter":["Flow Crafter","心流工匠","心流工匠","没頭の匠","몰입의 장인","Flow-Künstler","Artisan du flow"],"award.reason.token_titan":["You used {volume} billion tokens this year.","这一年，你使用了 {volume} 亿 Tokens。","這一年，你使用了 {volume} 億個 Token。","この1年で {volume} 億トークンを使いました。","올해 토큰 {volume}억 개를 사용했어요.","Du hast dieses Jahr {volume} Milliarden Tokens genutzt.","Cette année, tu as utilisé {volume} milliards de tokens."],"award.reason.night_architect":["{share} of your tokens were used between {start} and {end}.","从 {start} 到次日 {end}，你用了全年 {share} 的 Tokens。","從 {start} 到隔天 {end}，你用了全年 {share} 的 Token。","年間使用量の {share} が {start} から翌朝 {end} の間でした。","연간 사용량의 {share}가 {start}부터 이튿날 {end} 사이에 기록됐어요.","Zwischen {start} und {end} Uhr hast du {share} deiner Tokens genutzt.","Tu as utilisé {share} de tes tokens entre {start} et {end}."],"award.reason.polyglot_conductor":["You used {models} models across {tools} tools.","你在 {tools} 个工具里，用过 {models} 个模型。","你在 {tools} 個工具裡，用過 {models} 個模型。","{tools} 個のツールで {models} 種類のモデルを使いました。","도구 {tools}개로 모델 {models}개를 사용했어요.","Du hast {models} Modelle in {tools} Tools genutzt.","Tu as utilisé {models} modèles dans {tools} outils."],"award.reason.polyglot_conductor.one":["You used one model across {tools} tools.","你在 {tools} 个工具里，用过同一个模型。","你在 {tools} 個工具裡，用過同一個模型。","{tools} 個のツールで同じモデルを使いました。","도구 {tools}개에서 같은 모델을 사용했어요.","Du hast ein Modell in {tools} Tools genutzt.","Tu as utilisé un modèle dans {tools} outils."],"award.reason.relentless_builder":["You worked with AI for {days} days in a row.","你连续 {days} 天和 AI 一起创作。","你連續 {days} 天和 AI 一起創作。","{days} 日続けて AI と作業しました。","{days}일 연속 AI와 함께 작업했어요.","Du hast {days} Tage in Folge mit KI gearbeitet.","Tu as travaillé avec l’IA {days} jours de suite."],"award.reason.deep_thinker":["Reasoning accounted for {share} of your tokens.","推理用量占全年 Tokens 的 {share}。","推理用量佔全年 Token 的 {share}。","推論に使ったトークンは全体の {share} でした。","전체 토큰의 {share}를 추론에 사용했어요.","{share} deiner Tokens entfielen auf das Schlussfolgern.","Le raisonnement représente {share} de tes tokens."],"award.reason.cache_whisperer":["{share} of your input came from the cache.","你的输入中，{share} 来自缓存。","你的輸入中，{share} 來自快取。","入力の {share} はキャッシュから読み込みました。","입력의 {share}를 캐시에서 불러왔어요.","{share} deiner Eingaben kamen aus dem Cache.","{share} de tes entrées provenaient du cache."],"award.reason.weekend_alchemist":["You used {share} of your tokens on weekends.","周末占了你全年用量的 {share}。","週末佔了你全年用量的 {share}。","年間使用量の {share} が週末に集中しました。","전체 토큰의 {share}를 주말에 사용했어요.","Am Wochenende hast du {share} deiner Tokens genutzt.","Tu as utilisé {share} de tes tokens le week-end."],"award.reason.frontier_explorer":["You tried {models} models over {days} active days.","{days} 个活跃日里，你试过 {models} 个模型。","{days} 個活躍日裡，你試過 {models} 個模型。","利用した {days} 日間で {models} 種類のモデルを試しました。","{days}일 동안 모델 {models}개를 사용했어요.","An {days} aktiven Tagen hast du {models} Modelle ausprobiert.","Tu as exploré {models} modèles en {days} jours d’activité."],"award.reason.frontier_explorer.days":["You explored AI on {days} days this year.","这一年，你有 {days} 天在探索 AI。","這一年，你有 {days} 天在探索 AI。","この1年で {days} 日、AI を使いました。","올해 {days}일 동안 AI를 사용했어요.","Du hast dieses Jahr an {days} Tagen KI genutzt.","Tu as exploré l’IA pendant {days} jours cette année."],"award.reason.frontier_explorer.day":["You tried {models} models in one day.","一天之内，你试过 {models} 个模型。","一天之內，你試過 {models} 個模型。","1日で {models} 種類のモデルを試しました。","하루에 모델 {models}개를 사용했어요.","An einem Tag hast du {models} Modelle ausprobiert.","Tu as exploré {models} modèles en une journée."],"award.reason.flow_crafter":["You worked with AI on {days} days this year.","这一年，你有 {days} 天和 AI 一起创作。","這一年，你有 {days} 天和 AI 一起創作。","この1年で {days} 日、AI と作業しました。","올해 {days}일 동안 AI와 함께 작업했어요.","Dieses Jahr hast du an {days} Tagen mit KI gearbeitet.","Cette année, tu as travaillé {days} jours avec l’IA."],"award.reason.flow_crafter.one":["Your year with AI began with a single day.","你的 AI 年历，亮起了第一天。","你的 AI 年曆，亮起了第一天。","AI と過ごす最初の1日が記録されました。","AI와 함께한 첫날을 기록했어요.","Ein Tag mit KI steht in deinem Kalender.","Ton calendrier compte une journée avec l’IA."],"award.rule.token_titan":["Use at least {volume} billion tokens in a year.","全年用量至少 {volume} 亿 Tokens。","全年用量至少 {volume} 億個 Token。","年間で {volume} 億トークン以上を使用。","한 해에 토큰 {volume}억 개 이상 사용.","Nutze mindestens {volume} Milliarden Tokens im Jahr.","Utilise au moins {volume} milliards de tokens sur l’année."],"award.rule.night_architect":["Between {start} and {end}, use at least {share} of your yearly tokens.","从 {start} 到次日 {end} 的用量占全年至少 {share}。","從 {start} 到隔天 {end} 的用量佔全年至少 {share}。","{start} から翌朝 {end} までの使用量が年間の {share} 以上。","{start}부터 이튿날 {end}까지의 사용량이 연간 사용량의 {share} 이상.","Nutze zwischen {start} und {end} Uhr mindestens {share} deiner Tokens.","Utilise au moins {share} de tes tokens entre {start} et {end}."],"award.rule.polyglot_conductor":["Use at least {tools} AI tools.","使用至少 {tools} 个 AI 工具。","使用至少 {tools} 個 AI 工具。","AI ツールを {tools} 種類以上使用。","AI 도구 {tools}개 이상 사용.","Nutze mindestens {tools} KI-Tools.","Utilise au moins {tools} outils d’IA."],"award.rule.relentless_builder":["Stay active for at least {days} consecutive days.","连续活跃至少 {days} 天。","連續活躍至少 {days} 天。","{days} 日以上連続で利用。","{days}일 이상 연속 사용.","Sei mindestens {days} Tage in Folge aktiv.","Utilise l’IA au moins {days} jours de suite."],"award.rule.deep_thinker":["Use at least {share} of all tokens for reasoning.","推理用量占全年 Tokens 的比例至少为 {share}。","推理用量佔全年 Token 的比例至少為 {share}。","推論に使ったトークンが全体の {share} 以上。","전체 토큰의 {share} 이상을 추론에 사용.","Nutze mindestens {share} deiner Tokens für das Schlussfolgern.","Consacre au moins {share} de tes tokens au raisonnement."],"award.rule.cache_whisperer":["Read at least {share} of input tokens from cache.","至少 {share} 的输入来自缓存。","至少 {share} 的輸入來自快取。","入力の {share} 以上をキャッシュから読み込み。","입력의 {share} 이상을 캐시에서 불러오기.","Lies mindestens {share} deiner Eingaben aus dem Cache.","Lis au moins {share} de tes entrées depuis le cache."],"award.rule.weekend_alchemist":["Use at least {share} of your tokens on weekends.","周末用量占全年的比例至少为 {share}。","週末用量佔全年的比例至少為 {share}。","週末の使用量が年間の {share} 以上。","주말 사용량이 연간 사용량의 {share} 이상.","Nutze am Wochenende mindestens {share} deiner Tokens.","Utilise au moins {share} de tes tokens le week-end."],"award.rule.frontier_explorer":["Be active for at least {days} days or use at least {models} models.","活跃至少 {days} 天，或使用至少 {models} 个模型。","活躍至少 {days} 天，或使用至少 {models} 個模型。","{days} 日以上利用、または {models} 種類以上のモデルを使用。","{days}일 이상 활동하거나 모델 {models}개 이상 사용.","Sei mindestens {days} Tage aktiv oder nutze mindestens {models} Modelle.","Cumule au moins {days} jours d’activité ou utilise au moins {models} modèles."],"award.rule.flow_crafter":["Record token usage without qualifying for an earlier badge.","全年有使用记录，且不满足前面各项条件。","全年有使用記錄，且不符合前面各項條件。","使用記録があり、上記のいずれにも該当しない場合。","사용 기록은 있지만 앞선 배지 조건에 해당하지 않는 경우.","Du hast Token genutzt und keine der anderen Bedingungen erfüllt.","Tu as utilisé des tokens sans remplir les critères précédents."],"award.edition":["Annual badge","年度徽章","年度徽章","年間バッジ","올해의 배지","Jahresabzeichen","Badge de l’année"],"award.year":["My year in AI","我的 AI 年度回顾","我的 AI 年度回顧","AI と過ごした一年","AI와 함께한 한 해","Mein Jahr mit KI","Mon année avec l’IA"],"award.subtitle":["Annual distinction","年度称号","年度稱號","今年の称号","올해의 칭호","Jahrestitel","Titre de l’année"],"award.unit":["Tokens","Tokens","Token","トークン","토큰","Token","Tokens"],"award.total":["Total tokens","总用量","總用量","総トークン数","총 토큰","Tokens gesamt","Total de tokens"],"award.chats":["Conversations","对话次数","對話次數","対話回数","대화 횟수","Gespräche","Conversations"],"award.active":["Active days","活跃天数","活躍天數","利用日数","활동 일수","Aktive Tage","Jours actifs"],"award.streak":["Streak (days)","最长连续天数","最長連續天數","最長連続日数","최장 연속 일수","Serie (Tage)","Série (jours)"],"award.tools":["Tools","工具","工具","ツール","도구","Tools","Outils"],"award.models":["Models","模型","模型","モデル","모델","Modelle","Modèles"],"award.rank":["All-time rank","社区累计榜","社群累計榜","累計順位","누적 순위","Gesamtrang","Rang cumulé"],"award.brand":["Open source · Local-first","开源 · 本地优先","開源 · 本機優先","オープンソース · ローカル優先","오픈 소스 · 로컬 우선","Open Source · Lokal zuerst","Open source · Priorité au local"]}}}),Ye=I({"wrapped/award-copy.js"(g,s){var{wrappedLocales:B}=be(),o=Ee();function x(r,$={}){const v=o["award."+r];return Object.fromEntries(B.map((l,L)=>{const b=v[L].replace(/\{(\w+)\}/g,(f,w)=>{const D=$[w];if(w==="share")return D.toLocaleString(l,{style:"percent",maximumFractionDigits:1});if(w==="volume"){const i=/^(zh|ja|ko)/.test(l);return(D/(i?1e8:1e9)).toLocaleString(l,{maximumFractionDigits:i?1:2})}return D.toLocaleString(l)});return[l,b]}))}s.exports={awardStrings:x}}}),ke=I({"wrapped-core.js"(g,s){var B=We(),{awardStrings:o}=Ye();function x(i){return typeof i=="number"&&Number.isFinite(i)}function r(i){return x(i)&&i>0?i:0}function $(i){return x(i.billable_total_tokens)?i.billable_total_tokens:x(i.total_tokens)?i.total_tokens:0}function v(i,z){return Array.from(i.entries()).sort((F,a)=>a[1]-F[1]).slice(0,z)}var l=Object.freeze({totalTokens:5e10,nightStart:22,nightEnd:5,nightShare:.32,sources:5,streakDays:30,reasoningShare:.03,cacheHitRatio:.75,weekendShare:.32,activeDays:100,models:8}),L=String(l.nightStart).padStart(2,"0")+":00",b=String(l.nightEnd).padStart(2,"0")+":00";function f({totalTokens:i,sourceCount:z,modelCount:F,activeDays:a,longestStreakDays:C,cacheHitRatio:T,reasoningTokens:E,nightOwlShare:m,weekendShare:M}){function c(p,u,n=""){const d=o("reason."+p+n,u);return{id:p,...B[p],titles:o("title."+p),reasons:d,subtitle_zh:d["zh-CN"],subtitle_en:d.en}}if(i>=l.totalTokens)return c("token_titan",{volume:i});if(m>=l.nightShare)return c("night_architect",{share:m,start:L,end:b});if(z>=l.sources)return c("polyglot_conductor",{tools:z,models:F},F===1?".one":"");if(C>=l.streakDays)return c("relentless_builder",{days:C});const _=E/Math.max(1,i);return _>=l.reasoningShare?c("deep_thinker",{share:_}):T>=l.cacheHitRatio?c("cache_whisperer",{share:T}):M>=l.weekendShare?c("weekend_alchemist",{share:M}):a>=l.activeDays||F>=l.models?F<2?c("frontier_explorer",{days:a},".days"):c("frontier_explorer",{days:a,models:F},a===1?".day":""):c("flow_crafter",{days:a},a===1?".one":"")}function w({year:i,availableYears:z,tzOffsetMinutes:F,personaOnly:a=!1,usageRows:C,modelRows:T=C,hourly:E,costOf:m,savingsOf:M}){const c=new Map,_=new Map,p=new Map,u=E??Array.from({length:24},(e,t)=>({hour:t,tokens:0,conversations:0})),n=Array.from({length:7},(e,t)=>({weekday:t,tokens:0,conversations:0,daysSet:new Set})),d=Array.from({length:12},(e,t)=>({month:t+1,key:`${i}-${String(t+1).padStart(2,"0")}`,tokens:0,conversations:0,cost_usd:0,daysSet:new Set,bySource:new Map,byModel:new Map}));let k=0,j=0,R=0,O=0,G=0,Q=0,ee=0,se=0,ie=0,V=null,K=null;function re(e,t,h,S){if(e.source){let A=c.get(e.source);A||(A={source:e.source,tokens:0,conversations:0,cost_usd:0,models:new Set},c.set(e.source,A)),A.tokens+=t,A.conversations+=h,A.cost_usd+=S,e.model&&A.models.add(e.model)}if(e.model){let A=_.get(e.model);A||(A={model:e.model,tokens:0,conversations:0,cost_usd:0,bySource:new Map},_.set(e.model,A)),A.tokens+=t,A.conversations+=h,A.cost_usd+=S,e.source&&A.bySource.set(e.source,(A.bySource.get(e.source)||0)+t)}}if(T!==C)for(const{row:e}of T)re(e,$(e),r(e.conversation_count),m(e));for(const{row:e,parts:t}of C){const h=$(e),S=x(e.conversation_count)?e.conversation_count:0,A=r(e.input_tokens),N=r(e.output_tokens),W=r(e.cached_input_tokens),De=r(e.cache_creation_input_tokens),Te=r(e.reasoning_output_tokens),Y=m(e),_e=M?.(e,Y)??0;if(k+=h,j+=S,R+=A,O+=N,G+=W,Q+=De,ee+=Te,se+=Y,ie+=_e,T===C&&re(e,h,S,Y),t.day){let y=p.get(t.day);y||(y={day:t.day,tokens:0,conversations:0,cost_usd:0,bySource:new Map,byModel:new Map},p.set(t.day,y)),y.tokens+=h,y.conversations+=S,y.cost_usd+=Y,e.source&&y.bySource.set(e.source,(y.bySource.get(e.source)||0)+h),e.model&&y.byModel.set(e.model,(y.byModel.get(e.model)||0)+h)}if(t.hour!=null&&t.hour>=0&&t.hour<24&&(u[t.hour].tokens+=h,u[t.hour].conversations+=S),t.weekday!=null&&t.weekday>=0&&t.weekday<7){const y=n[t.weekday];y.tokens+=h,y.conversations+=S,t.day&&h>0&&y.daysSet.add(t.day)}if(!a&&t.month>=1&&t.month<=12){const y=d[t.month-1];y.tokens+=h,y.conversations+=S,y.cost_usd+=Y,t.day&&h>0&&y.daysSet.add(t.day),e.source&&y.bySource.set(e.source,(y.bySource.get(e.source)||0)+h),e.model&&y.byModel.set(e.model,(y.byModel.get(e.model)||0)+h)}if(T!==C&&e.models){const y=p.get(t.day),ge=d[t.month-1];for(const[oe,Ce]of Object.entries(e.models))y.byModel.set(oe,Ce),ge.byModel.set(oe,(ge.byModel.get(oe)||0)+Ce)}e.hour_start&&((!V||e.hour_start<V)&&(V=e.hour_start),(!K||e.hour_start>K)&&(K=e.hour_start))}const q=Array.from(p.keys()).filter(e=>p.get(e).tokens>0).sort();let P={days:0,from:null,to:null};if(q.length>0){let e=q[0],t=q[0],h=1;const S=(A,N)=>{const W=new Date(A+"T00:00:00Z");return W.setUTCDate(W.getUTCDate()+N),W.toISOString().slice(0,10)};P={days:1,from:e,to:e};for(let A=1;A<q.length;A++){const N=q[A];N===S(t,1)?(h++,t=N):(e=N,t=N,h=1),h>P.days&&(P={days:h,from:e,to:t})}}const le=R+G+Q,ne=le>0?G/le:0;let ce=0;for(const{hour:e,tokens:t}of u)(e>=l.nightStart||e<l.nightEnd)&&(ce+=t);const te=u.length?k>0?ce/k:0:null,ye=n[0].tokens+n[6].tokens,de=k>0?ye/k:0,pe=f({totalTokens:k,sourceCount:c.size,modelCount:_.size,activeDays:q.length,longestStreakDays:P.days,cacheHitRatio:ne,reasoningTokens:ee,nightOwlShare:te,weekendShare:de});if(a)return{year:i,persona:pe,tokens:k,active_days:q.length,conversations:j};let H=null;for(const e of u)e.tokens>0&&(!H||e.tokens>H.tokens)&&(H={hour:e.hour,tokens:e.tokens});const he=n.map(e=>({weekday:e.weekday,tokens:e.tokens,conversations:e.conversations,active_days:e.daysSet.size}));let Z=null;for(const e of he)e.tokens>0&&(!Z||e.tokens>Z.tokens)&&(Z={weekday:e.weekday,tokens:e.tokens});const me=Array.from(c.values()).sort((e,t)=>t.tokens-e.tokens).slice(0,10).map(e=>({source:e.source,tokens:e.tokens,share:k>0?e.tokens/k:0,conversations:e.conversations,cost_usd:Number(e.cost_usd.toFixed(2)),models_count:e.models.size})),X=Array.from(_.values()).sort((e,t)=>t.tokens-e.tokens).slice(0,10).map(e=>{const t=v(e.bySource,1)[0];return{model:e.model,tokens:e.tokens,share:k>0?e.tokens/k:0,conversations:e.conversations,cost_usd:Number(e.cost_usd.toFixed(2)),primary_source:t?t[0]:null}}),ae=q.map(e=>p.get(e)).sort((e,t)=>t.tokens-e.tokens).slice(0,10).map(e=>{const t=v(e.bySource,1)[0],h=v(e.byModel,1)[0];return{day:e.day,tokens:e.tokens,conversations:e.conversations,cost_usd:Number(e.cost_usd.toFixed(2)),top_source:t?t[0]:null,top_model:h?h[0]:null}}),Ae=d.map(e=>{const t=v(e.bySource,1)[0],h=v(e.byModel,1)[0];return{month:e.month,key:e.key,tokens:e.tokens,conversations:e.conversations,cost_usd:Number(e.cost_usd.toFixed(2)),active_days:e.daysSet.size,top_source:t?t[0]:null,top_model:h?h[0]:null}}),Be=q.map(e=>{const t=p.get(e);return{day:e,tokens:t.tokens,conversations:t.conversations,cost_usd:Number(t.cost_usd.toFixed(2))}}),J=new Map(me.slice(0,5).map(({source:e})=>[e,new Map]));J.set(null,new Map);const we=new Set(X.slice(0,5).map(({model:e})=>e));for(const{row:e}of T){const t=$(e);if(t<=0)continue;const h=J.get(e.source)||J.get(null),S=we.has(e.model)?e.model:null;h.set(S,(h.get(S)||0)+t)}const ue=[];for(const[e,t]of J)for(const[h,S]of t)ue.push({source:e,model:h,tokens:S,share:S/k});ue.sort((e,t)=>t.tokens-e.tokens);const Fe={...pe,metrics:{night_owl_share:te==null?null:Number(te.toFixed(4)),weekend_share:Number(de.toFixed(4)),cache_hit_ratio:Number(ne.toFixed(4)),multi_tool_count:c.size,avg_daily_tokens:q.length>0?Math.round(k/q.length):0}},U=[];if(X.length>0){const e=X[0];U.push(`${e.model} powered ${(e.share*100).toFixed(0)}% of your year.`)}if(ae.length>0){const e=ae[0];U.push(`Your busiest day was ${e.day} (${D(e.tokens)} tokens).`)}if(H){const e=F===0?"UTC":`UTC${F>0?"+":""}${F/60}`;U.push(`You hit peak flow around ${String(H.hour).padStart(2,"0")}:00 ${e}.`)}return P.days>=2&&U.push(`Longest streak: ${P.days} consecutive days of coding with AI.`),c.size>=4&&U.push(`You touched ${c.size} different AI tools — that's range.`),{year:i,tz_offset_minutes:F,available_years:z,range:{from:V,to:K},totals:{tokens:k,conversations:j,sources:c.size,models:_.size,active_days:q.length,input_tokens:R,output_tokens:O,cached_input_tokens:G,cache_creation_input_tokens:Q,reasoning_output_tokens:ee,estimated_cost_usd:Number(se.toFixed(2)),cache_saved_usd:Number(ie.toFixed(2)),cache_hit_ratio:Number(ne.toFixed(4))},top:{sources:me,models:X,days:ae},monthly:Ae,weekday:he,busiest_weekday:Z,hourly:u,daily:Be,flows:ue,peak_hour:H,longest_streak:P,persona:C.length?Fe:null,highlights:U}}function D(i){if(!Number.isFinite(i))return"0";const z=Math.abs(i);return z>=1e12?(i/1e12).toFixed(2).replace(/\.?0+$/,"")+"T":z>=1e9?(i/1e9).toFixed(2).replace(/\.?0+$/,"")+"B":z>=1e6?(i/1e6).toFixed(2).replace(/\.?0+$/,"")+"M":z>=1e3?(i/1e3).toFixed(2).replace(/\.?0+$/,"")+"K":String(Math.round(i))}s.exports={annualThresholds:l,nightStart:L,nightEnd:b,formatCompact:D,safeInt:r,summarizeWrappedYear:w}}}),Ge=I({"wrapped-account.js"(g,s){var{summarizeWrappedYear:B}=ke();function o(){throw Object.assign(new Error("Account usage reports do not cover the same data"),{code:"aggregate_mismatch"})}function x(v){const l=Number(v?.billable_total_tokens??v?.total_tokens);return(!Number.isSafeInteger(l)||l<0)&&o(),l}function r(v){return v.total_cost_usd!=null&&Number.isFinite(Number(v.total_cost_usd))}function $({year:v,from:l,to:L,daily:b,sources:f,hourly:w,devices:D=[],account_sources:i=[]},{tzOffsetMinutes:z=0}={}){(!Number.isInteger(v)||!Array.isArray(b)||!Array.isArray(f))&&o();const F=new Set;let a=0;const C=b.map(u=>{const{day:n}=u,d=new Date(n+"T00:00:00Z");(d.getUTCFullYear()!==v||d.toISOString().slice(0,10)!==n||n<l||n>L||F.has(n))&&o(),F.add(n);const k=x(u);return a+=k,{parts:{day:n,month:d.getUTCMonth()+1,weekday:d.getUTCDay()},row:{...u,billable_total_tokens:k}}});let T=0,E=0,m=0,M=!0;const c=[];for(const u of f){Array.isArray(u.models)||o();let n=0;for(const d of u.models){const{totals:k,pricing:j}=d,R=x(k);n+=R,c.push({row:{...k,source:u.source,model:d.model||d.model_id,billable_total_tokens:R}});const O=Number(k.cached_input_tokens)||0;O<=0||(E+=O,j?.status!=="priced"||!Number.isFinite(j.input)||!Number.isFinite(j.cache_read)?M=!1:m+=O*Math.max(0,j.input-j.cache_read)/1e6)}u.totals&&x(u.totals)!==n&&o(),T+=n}a!==T&&o();const _=[];if(w?.length){(!Array.isArray(w)||w.length!==24)&&o();let u=0;for(const[n,d]of w.entries())(!Number.isSafeInteger(d)||d<0)&&o(),u+=d,_.push({hour:n,tokens:d,conversations:null});u!==a&&o()}const p=B({year:v,availableYears:[v],tzOffsetMinutes:z,usageRows:C,modelRows:c,hourly:_,costOf:u=>r(u)?Number(u.total_cost_usd):0});return b.every(r)||(p.totals.estimated_cost_usd=c.every(({row:u})=>r(u))?Number(c.reduce((u,{row:n})=>u+Number(n.total_cost_usd),0).toFixed(2)):null),p.totals.cache_saved_usd=M&&E>0&&E===p.totals.cached_input_tokens?Number(m.toFixed(2)):null,{...p,scope:"account",from:l,to:L,range:{from:l,to:L},devices:D.filter(u=>u.total_tokens>0).map(u=>({platform:u.platform,tokens:Number(u.total_tokens)})),account_sources:i.filter(u=>u.total_tokens>0).map(u=>({source:u.source,tokens:Number(u.total_tokens)}))}}s.exports={aggregateAccountWrapped:$}}}),Ve=I({"wrapped/i18n/film.json"(g,s){s.exports={"nav.start":["Overture","序曲","序曲","序章","서막","Auftakt","Prélude"],"nav.scale":["Volume","用量","用量","使用量","사용량","Volumen","Volume"],"nav.flow":["Paths","流向","流向","流れ","흐름","Wege","Parcours"],"nav.calendar":["Calendar","年历","年曆","カレンダー","달력","Kalender","Calendrier"],"nav.rhythm":["Rhythm","节律","節奏","リズム","리듬","Rhythmus","Rythme"],"nav.memory":["Memory","记忆","記憶","記憶","기억","Erinnerung","Mémoire"],"nav.devices":["Devices","设备","裝置","デバイス","기기","Geräte","Appareils"],"nav.community":["Community","社区","社群","コミュニティ","커뮤니티","Community","Communauté"],"nav.award":["Badge","徽章","徽章","バッジ","배지","Abzeichen","Badge"],"nav.back":["Back","返回","返回","戻る","뒤로","Zurück","Retour"],"nav.shelf":["Annual badges","年度徽章","年度徽章","年間バッジ","연간 배지","Jahresabzeichen","Badges annuels"],"nav.year":["Year","年份","年份","年","연도","Jahr","Année"],"nav.language":["Language","语言","語言","言語","언어","Sprache","Langue"],"nav.play":["Play","播放","播放","再生","재생","Abspielen","Lire"],"nav.pause":["Pause","暂停","暫停","一時停止","일시 정지","Pause","Pause"],"nav.unmute":["Turn music on","开启音乐","開啟音樂","音楽をオン","음악 켜기","Musik an","Activer la musique"],"nav.mute":["Mute music","关闭音乐","關閉音樂","音楽をオフ","음악 끄기","Musik aus","Couper la musique"],"nav.prev":["Previous chapter","上一幕","上一幕","前の章","이전 장","Zurück","Chapitre précédent"],"nav.next":["Next chapter","下一幕","下一幕","次の章","다음 장","Weiter","Chapitre suivant"],"nav.swipe":["Swipe up or tap to continue","上滑或轻点，继续","上滑或輕點，繼續","上にスワイプまたはタップで次へ","위로 밀거나 탭해서 계속","Nach oben wischen oder tippen","Balayez vers le haut ou touchez pour continuer"],"nav.replay":["Back to the start","回到开头","回到開頭","最初に戻る","처음으로","Zum Anfang","Revenir au début"],"nav.chapters":["Chapters","章节","章節","チャプター","목차","Kapitel","Chapitres"],"unit.tool":["{n} tools","{n} 个工具","{n} 個工具","ツール {n} 種","도구 {n}개","{n} Tools","{n} outils"],"unit.model":["{n} models","{n} 个模型","{n} 個模型","モデル {n} 種","모델 {n}개","{n} Modelle","{n} modèles"],"unit.day":["{n} days","{n} 天","{n} 天","{n}日","{n}일","{n} Tage","{n} jours"],"unit.active day":["{n} active days","活跃 {n} 天","活躍 {n} 天","利用日数 {n} 日","활동일 {n}일","{n} aktive Tage","{n} jours actifs"],"unit.device":["{n} devices","{n} 台设备","{n} 台裝置","{n} 台","기기 {n}대","{n} Geräte","{n} appareils"],"unit.user":["{n} users","{n} 人","{n} 人","{n} 人","{n}명","{n} Nutzer","{n} personnes"],"unit.conversation":["{n} conversations","{n} 次对话","{n} 次對話","対話 {n} 回","대화 {n}회","{n} Gespräche","{n} conversations"],"unit.tokens":["Tokens","Tokens","Tokens","トークン","토큰","Tokens","tokens"],"unit.unpriced":["Unpriced","未计价","未計價","価格未設定","가격 미정","Ohne Preis","Non chiffré"],"cover.title":["My year in AI","我的 AI 年度回顾","我的 AI 年度回顧","AI と過ごした一年","AI와 함께한 한 해","Mein Jahr mit KI","Mon année avec l’IA"],"cover.question":["Answers came faster. Who got the time you saved?","答案来得更快了。你把时间留给了谁？","答案來得更快了。你把時間留給了誰？","答えが早く届くようになった。その時間を、誰と過ごした？","답을 빨리 얻은 만큼, 누구와 더 많은 시간을 보냈나요?","Die Antworten kamen schneller. Für wen blieb mehr Zeit?","Les réponses arrivent plus vite. À qui as-tu consacré ce temps ?"],"cover.account":["All synced devices","全部已同步设备","所有已同步裝置","同期済みの全端末","동기화된 모든 기기","Alle synchronisierten Geräte","Tous les appareils synchronisés"],"cover.local":["This device","本机记录","本機紀錄","この端末","이 기기의 기록","Dieses Gerät","Cet appareil"],"cover.since":["since {date}","{date} 起","{date} 起","{date} から","{date}부터","ab {date}","depuis le {date}"],"cover.chats":["Conversations","对话次数","對話次數","対話回数","대화 횟수","Gespräche","Conversations"],"cover.active":["Active days","活跃天数","活躍天數","利用日数","활동일","Aktive Tage","Jours actifs"],"cover.streak":["Longest streak","最长连续天数","最長連續天數","最長連続日数","최장 연속일","Längste Serie","Jours d’affilée"],"cover.enter":["Play my year","播放年度回顾","播放年度回顧","一年を振り返る","한 해 돌아보기","Mein Jahr","Mon année"],"cover.rank":["All-time rank","社区累计榜","社群累計榜","累計順位","누적 순위","Gesamtrang","Rang cumulé"],"cover.peak":["Peak","峰值","高峰","最多","최고","Spitze","Pic"],"scale.title":["Tokens per active day","活跃日平均用量","活躍日平均用量","利用日あたりの平均","활동일 하루 평균","Tokens pro aktivem Tag","Tokens par jour actif"],"scale.daily":["You averaged {chats} per active day.","每个活跃日，你和 AI 平均有 {chats}。","每個活躍日，你和 AI 平均有 {chats}。","利用日の平均は {chats}。","활동일 하루 평균 {chats}를 나눴어요.","Im Schnitt {chats} pro aktivem Tag.","En moyenne, {chats} par jour actif."],"scale.chats":["You had {chats} with AI.","你和 AI 共有 {chats}。","你和 AI 共有 {chats}。","AI との{chats}。","AI와 {chats}를 나눴어요.","Mit KI waren es {chats}.","Tu as eu {chats} avec l’IA."],"scale.peak":["Your peak was {amount} tokens on {date}.","{date} 用量最高，达到 {amount} Tokens。","{date} 用量最高，達到 {amount} Tokens。","最多は{date}の {amount} トークン。","최고 기록은 {date}, {amount} 토큰이에요.","Am {date} waren es sogar {amount} Tokens.","Ton record du {date} : {amount} tokens."],"scale.total":["Total tokens","总用量","總用量","総使用量","총사용량","Insgesamt","Total"],"scale.average":["Tokens per chat","每次对话均值","每次對話平均","対話あたり","대화당 평균","Tokens je Chat","Par échange"],"scale.cost":["Est. API cost","预估 API 费用","預估 API 費用","推定 API 費用","예상 API 비용","API-Schätzung","Coût API estimé"],"flow.title":["From tools to models","从工具到模型","從工具到模型","ツールからモデルへ","도구에서 모델까지","Von Tools zu Modellen","Des outils aux modèles"],"flow.pick":["Pick a name to follow the light.","点选名称，沿着光看用量去向。","點選名稱，沿著光看用量流向。","名前を選んで流れをたどる。","이름을 눌러 흐름을 확인하세요.","Wähle einen Namen und folge dem Licht.","Choisis un nom pour suivre les flux."],"flow.tools":["Other tools","其他工具","其他工具","その他のツール","기타 도구","Weitere Tools","Autres outils"],"flow.models":["Other models","其他模型","其他模型","その他のモデル","기타 모델","Weitere Modelle","Autres modèles"],"flow.total":["Total","累计用量","累計用量","合計","누적 사용량","Gesamt","Total"],"rhythm.week":["Your busiest day","一周的节律","一週的節奏","一週間のリズム","일주일의 리듬","Dein stärkster Tag","Ton jour le plus actif"],"rhythm.days":["Fold the year into a week.<br>This day held {share} of your tokens.","把一年折成一周，<br>这一天最亮，占全年用量的 {share}。","把一年摺成一週，<br>這一天最亮，佔全年用量的 {share}。","一年を一週間に重ねると、<br>この曜日に全体の {share} が集まります。","한 해를 일주일로 겹쳐 보면<br>이 요일에 전체 사용량의 {share}가 모여요.","Leg alle Wochen übereinander.<br>Auf diesen Tag entfielen {share} deiner Tokens.","Superpose les semaines de l’année.<br>Ce jour concentre {share} de tes tokens."],"rhythm.hour":["Your busiest hour","用量最高的时段","用量最高的時段","最も使った時間帯","가장 많이 쓴 시간대","Deine aktivste Stunde","Ton heure la plus active"],"rhythm.hours":["Fold the year into a day.<br>This hour held {share} of your tokens.","把一年叠成一天，<br>这一个小时，占全年用量的 {share}。","把一年疊成一天，<br>這一小時佔全年用量的 {share}。","一年を一日に重ねると、<br>この一時間に全体の {share} が集まります。","한 해를 하루로 겹쳐 보면<br>이 한 시간에 전체 사용량의 {share}가 모여요.","Leg alle Tage übereinander.<br>In dieser Stunde fielen {share} deiner Tokens an.","Superpose les jours de l’année.<br>Cette heure concentre {share} de tes tokens."],"memory.title":["Echoes","记忆的回声","記憶的回聲","記憶のこだま","기억의 울림","Echos","Échos"],"memory.input":["cached input","输入缓存占比","輸入快取占比","キャッシュ比率","캐시 비율","aus dem Cache","en cache"],"memory.line":["Some things only need saying once.","有些话，说一次就够了。","有些話，說一次就夠了。","一度伝えれば、もう十分なこともある。","한 번만 말해도 되는 이야기가 있어요.","Manches muss man nur einmal sagen.","Certaines choses ne se disent qu’une fois."],"memory.none":["No cached input was recorded.","这一年没有缓存读取记录。","今年沒有快取讀取紀錄。","キャッシュの読み込み記録はありません。","캐시를 읽은 기록이 없어요.","Keine Cache-Lesevorgänge erfasst.","Aucune lecture du cache enregistrée."],"memory.estimate":["At API rates, that saved about {savings}.","按 API 单价估算，缓存节省了 {savings}。","按 API 單價估算，快取節省了 {savings}。","API 単価での節約額は約 {savings}。","API 요금 기준 약 {savings}를 아꼈어요.","Ersparnis nach API-Tarif: ca. {savings}.","Économie estimée au tarif API : {savings}."],"memory.output":["Output tokens","输出 Tokens","輸出 Tokens","出力トークン","출력 토큰","Ausgabe-Tokens","Tokens générés"],"memory.reasoning":["Reasoning tokens","推理 Tokens","推理 Tokens","推論トークン","추론 토큰","Denk-Tokens","Tokens de raisonnement"],"fig.months":["Monthly volume","月度用量","每月用量","月別使用量","월별 사용량","Monatsvolumen","Volume mensuel"],"fig.year":["Twelve months","十二个月的起伏","十二個月的起伏","十二か月の波","열두 달의 흐름","Zwölf Monate","Douze mois"],"fig.days":["By weekday","每周分布","每週分布","曜日別","요일별 분포","Nach Wochentag","Par jour"],"fig.hours":["By hour","每小时分布","每小時分布","時間帯別","시간대별 분포","Nach Uhrzeit","Par heure"],"fig.cache":["Context reuse","上下文复用","上下文重用","文脈の再利用","맥락 재사용","Kontextnutzung","Contexte réutilisé"],"end.title":["My annual badge","我的年度称号","我的年度稱號","今年の称号","올해의 칭호","Mein Abzeichen","Mon badge de l’année"],"share.menu":["Share","分享","分享","共有","공유","Teilen","Partager"],"guest.title":["A year in AI","AI 年度回顾","AI 年度回顧","AI と過ごした一年","AI와 함께한 한 해","Ein Jahr mit KI","Une année avec l’IA"],"guest.play":["Play recap","播放回顾","播放回顧","再生","재생","Abspielen","Lire"],"guest.create":["Create my recap","生成我的年度回顾","產生我的年度回顧","自分の一年を見る","내 연말 결산 보기","Mein Rückblick","Créer ma rétrospective"],"guest.time":["Local time","当地时间","當地時間","現地時間","현지 시간","Ortszeit","Heure locale"],"link.menu":["Share a link","分享链接","分享連結","リンクで共有","링크로 공유","Link teilen","Partager un lien"],"link.login":["Sign in to share a link","登录后分享链接","登入後分享連結","ログインしてリンクを共有","로그인 후 링크 공유","Zum Teilen anmelden","Se connecter pour partager"],"link.notice":["Anyone with the link can view and save daily usage, tools, models and your badge. Costs, devices and account details stay private.","拿到链接的人都能查看和保存每日用量、工具、模型和徽章。不会分享花费、设备和账号信息。","取得連結的人都能查看並儲存每日用量、工具、模型和徽章。不會分享費用、裝置和帳號資訊。","リンクを知っている人は、日別の使用量、ツール、モデル、バッジを閲覧・保存できます。費用、端末、アカウント情報は非公開です。","링크가 있으면 누구나 일별 사용량, 도구, 모델, 배지를 보고 저장할 수 있어요. 비용, 기기, 계정 정보는 공개되지 않아요.","Alle mit dem Link können Tageswerte, Tools, Modelle und Abzeichen ansehen und speichern. Kosten, Geräte und Kontodaten bleiben privat.","Toute personne ayant le lien peut consulter et enregistrer les données par jour, les outils, les modèles et le badge. Coûts, appareils et compte restent privés."],"link.wait":["One moment…","请稍候…","請稍候…","お待ちください…","잠시만요…","Einen Moment…","Un instant…"],"link.create":["Create & copy link","创建并复制链接","建立並複製連結","リンクを作成してコピー","링크 생성 및 복사","Link erstellen und kopieren","Créer et copier le lien"],"link.preview":["View as guest ↗","访客预览 ↗","訪客預覽 ↗","公開版を見る ↗","공개 보기 ↗","Vorschau ↗","Aperçu ↗"],"link.copy":["Copy link","复制链接","複製連結","リンクをコピー","링크 복사","Link kopieren","Copier le lien"],"link.update":["Update recap","更新年鉴","更新年鑑","内容を更新","내용 업데이트","Aktualisieren","Mettre à jour"],"link.revoke":["Revoke","撤销链接","撤銷連結","共有を停止","링크 해제","Widerrufen","Révoquer"],"link.confirmation":["Revoke this link? It will stop working. Saved copies will remain accessible.","确认撤销？链接会失效，已保存的副本仍可查看。","確定要撤銷嗎？連結將失效，已儲存的副本仍可查看。","共有を停止しますか？リンクは無効になります。保存済みのコピーは残ります。","링크를 해제할까요? 링크는 더 이상 열리지 않지만 저장된 사본은 남아요.","Link widerrufen? Er funktioniert dann nicht mehr. Gespeicherte Kopien bleiben erhalten.","Révoquer ce lien ? Il cessera de fonctionner. Les copies déjà enregistrées resteront accessibles."],"link.cancel":["Cancel","取消","取消","キャンセル","취소","Abbrechen","Annuler"],"link.confirm":["Revoke link","确认撤销","確認撤銷","停止する","해제하기","Link widerrufen","Révoquer le lien"],"link.ready":["Your link is ready","链接已就绪","連結已就緒","リンクを共有できます","링크가 준비됐어요","Link ist bereit","Lien prêt à partager"],"link.revoked":["Link revoked","链接已撤销","連結已撤銷","共有を停止しました","링크를 해제했어요","Link widerrufen","Lien révoqué"],"link.error":["Could not verify the link. Check its status again.","暂时无法确认链接状态，请重试。","暫時無法確認連結狀態，請重試。","リンクの状態を確認できません。もう一度お試しください。","링크 상태를 확인할 수 없어요. 다시 시도해 주세요.","Linkstatus konnte nicht geprüft werden. Bitte versuche es erneut.","Impossible de vérifier le lien. Réessaie."],"link.retry":["Retry","重试","重試","再試行","다시 시도","Erneut versuchen","Réessayer"],"link.manual":["Select the link and copy it manually.","请手动复制上面的链接。","請手動複製上方的連結。","上のリンクを手動でコピーしてください。","위 링크를 직접 복사해 주세요.","Kopiere den Link oben manuell.","Copie le lien ci-dessus manuellement."],"share.badge":["Save badge","保存徽章","儲存徽章","バッジを保存","배지 저장","Abzeichen","Mon badge"],"share.clean":["Hide UI","截图模式","截圖模式","撮影モード","캡처 모드","Ausblenden","Masquer"],"share.exit":["Tap anywhere or press Esc to exit","点画面或按 Esc 退出","點選畫面或按 Esc 離開","タップまたは Esc で戻る","화면을 탭하거나 Esc 키로 종료","Zum Beenden klicken oder Esc drücken","Touchez l’écran ou appuyez sur Échap pour quitter"],"share.text":["Copy text","复制文案","複製文案","文章をコピー","문구 복사","Text kopieren","Copier"],"share.png":["Save annual poster","保存年度海报","儲存年度海報","年間ポスターを保存","연간 포스터 저장","Jahresposter speichern","Enregistrer l’affiche"],"share.award":["Save annual badge","保存年度徽章","儲存年度徽章","年間バッジを保存","연간 배지 저장","Abzeichen speichern","Enregistrer le badge"],"share.html":["Download interactive recap","下载互动年鉴","下載互動年鑑","年鑑をダウンロード","연간 리뷰 다운로드","Rückblick herunterladen","Télécharger la rétrospective"],"share.caption":["Copy share text","复制分享文案","複製分享文案","共有文をコピー","공유 문구 복사","Beitrag kopieren","Copier la légende"],"share.cmd":["Copy CLI command","复制生成命令","複製產生命令","生成コマンドをコピー","생성 명령어 복사","CLI-Befehl kopieren","Copier la commande CLI"],"share.privacy":["The HTML file includes daily usage, tools, models and any available cost estimates and public rank. No chat content, code or device names.","下载的 HTML 包含每日用量、工具和模型。如有估算费用或公开名次，也会保留。不含对话内容、代码和设备名称。","下載的 HTML 包含每日用量、工具和模型。如有估算費用或公開名次，也會保留。不含對話內容、程式碼和裝置名稱。","HTML には日別の使用量、ツール、モデル、取得できた推定費用と公開順位が含まれます。会話内容、コード、端末名は含みません。","HTML 파일에는 일별 사용량, 도구, 모델과 확인된 예상 비용 및 공개 순위가 포함돼요. 대화 내용, 코드, 기기 이름은 제외돼요.","Die HTML-Datei enthält Tageswerte, Tools, Modelle und ggf. Kostenschätzungen und öffentliche Ränge. Keine Chats, kein Code, keine Gerätenamen.","Le fichier HTML inclut les totaux par jour, les outils, les modèles et, si disponibles, les coûts estimés et le classement public. Aucun contenu de conversation, code ou nom d’appareil."],"share.badge_ready":["Your badge is ready","徽章图已生成","徽章圖片已產生","バッジを作成しました","배지가 준비됐어요","Abzeichen ist fertig","Badge prêt"],"share.poster_ready":["Poster ready","海报已生成","海報已產生","ポスターを作成しました","포스터가 준비됐어요","Poster ist fertig","Affiche prête"],"share.failed":["Could not save the image","图片导出失败","圖片匯出失敗","画像を保存できませんでした","이미지를 저장하지 못했어요","Bild konnte nicht gespeichert werden","Échec de l’enregistrement"],"share.copied":["Copied","已复制","已複製","コピーしました","복사했어요","Kopiert","Copié"],"share.my_badge":["My {year} badge · {title}","我的 {year} 年度徽章 · {title}","我的 {year} 年度徽章 · {title}","{year} 年のバッジ · {title}","{year}년 나의 배지 · {title}","Mein Abzeichen {year} · {title}","Mon badge {year} · {title}"],"share.streak":["Longest streak: {days}","最长连续 {days}","最長連續 {days}","最長連続 {days}","최장 연속 {days}","Längste Serie: {days}","Meilleure série : {days}"],"about.title":["Ten years from now, open your first year.","十年后，翻开你的第一年。","十年後，翻開你的第一年。","十年後、最初の一年を開こう。","10년 뒤, 첫해를 펼쳐 보세요.","In zehn Jahren dein erstes Jahr aufschlagen.","Dans dix ans, rouvre ta première année."],"about.short":["Open source · Optional sync · No prompts or code uploaded","开源 · 可选多端同步 · 不上传提示词和代码","開源 · 可選跨裝置同步 · 不上傳提示詞和程式碼","オープンソース · 同期は任意 · プロンプトとコードは送信しません","오픈 소스 · 선택적 동기화 · 프롬프트와 코드 전송 없음","Open Source · Sync optional · Prompts und Code bleiben lokal","Open source · Synchro en option · Prompts et code en local"],"about.privacy":["TokenTracker is open source. Usage is recorded locally by default. Even if you sync across devices, TokenTracker never uploads your prompts or code.",`TokenTracker 开源，默认在本地记录用量。
开启多端同步，也不上传提示词和代码。`,`TokenTracker 開源，預設在本機記錄用量。
跨裝置同步時也不上傳提示詞和程式碼。`,"TokenTracker はオープンソースです。使用量は端末に記録し、端末間で同期してもプロンプトやコードは送信しません。","TokenTracker는 오픈 소스입니다. 기본적으로 기기에 사용량을 기록하고, 기기 간 동기화를 켜도 프롬프트와 코드는 전송하지 않습니다.","TokenTracker ist Open Source und erfasst deine Nutzung lokal. Auch wenn du deine Geräte synchronisierst, bleiben Prompts und Code auf deinem Gerät.","TokenTracker est open source. Ton appareil conserve ton historique par défaut. Même si tu synchronises tes appareils, tes prompts et ton code restent en local."],"about.keep":["Save each year as an offline HTML file and back it up with your photos. Twenty years from now, look back at where you started.",`每年存一份离线 HTML，和照片一起备份。
二十年后，再看看自己从哪里出发。`,`每年存一份離線 HTML，和照片一起備份。
二十年後，再看看自己從哪裡出發。`,"毎年の記録をオフラインで読める HTML にして、写真と一緒にバックアップ。二十年後、最初の一歩を振り返ってみよう。","매년 오프라인으로 읽을 수 있는 HTML 파일을 사진과 함께 백업해 두세요. 20년 뒤, 어디서 시작했는지 돌아보세요.","Speichere jedes Jahr als Offline-HTML und sichere die Datei mit deinen Fotos. Schau in zwanzig Jahren zurück, wie alles begann.","Chaque année, garde un fichier HTML lisible hors ligne. Sauvegarde-le avec tes photos. Dans vingt ans, revis tes débuts."],"about.start":["Start my history","开始记录我的一年","開始記錄我的一年","記録を始める","내 기록 시작하기","Aufzeichnung starten","Commencer mon journal"],"about.source":["Source on GitHub","在 GitHub 查看源码","在 GitHub 查看原始碼","GitHub でソースを見る","GitHub에서 소스 보기","Quellcode auf GitHub","Code source sur GitHub"],"about.more":["About TokenTracker","了解 TokenTracker","關於 TokenTracker","TokenTracker について","TokenTracker 소개","Über TokenTracker","À propos de TokenTracker"],"about.close":["Close","关闭","關閉","閉じる","닫기","Schließen","Fermer"],"fig.label":["Fig.","图","圖","図","그림","Abb.","Fig."],"about.home":["Visit TokenTracker","前往 TokenTracker 官网","前往 TokenTracker 官網","公式サイトへ","공식 홈페이지","Zur TokenTracker-Website","Site de TokenTracker"]}}}),Ke=I({"wrapped/i18n/panels.json"(g,s){s.exports={"panels.moons":["A year in moons","月相年历","月相年曆","月の満ち欠け","달로 보는 한 해","Ein Jahr in Monden","Une année en lunes"],"panels.quiet":["{days} without a record.<br>Those days are yours, too.","有 {days} 没有留下记录。<br>日历上的留白，也属于你。","有 {days} 沒有留下紀錄。<br>日曆上的留白，也屬於你。","記録のない日が{days}。<br>その余白も、あなたの時間。","기록이 없는 {days}.<br>그 여백도 당신의 시간이에요.","{days} ohne Eintrag.<br>Auch diese Zeit gehört dir.","{days} sans activité.<br>Ce temps aussi était à toi."],"panels.everyDay":["An entry for every day.<br>Some moments are yours alone.","每一天都有记录。<br>有些时刻，只有你记得。","每一天都有紀錄。<br>有些時刻，只有你記得。","毎日、記録が残りました。<br>あなたにしか残せない記憶も。","매일 기록을 남겼어요.<br>당신만 기억하는 순간도 있겠죠.","Jeder Tag hat einen Eintrag.<br>Manches bleibt allein dir.","Chaque jour a laissé une trace.<br>Certains instants restent à toi."],"panels.activeDay":["active day","个活跃日","個活躍日","日利用","일 사용","aktiver Tag","jour actif"],"panels.activeDays":["active days","个活跃日","個活躍日","日利用","일 사용","aktive Tage","jours actifs"],"panels.streak":["Longest streak","最长连续","最長連續","最長連続","최장 연속 사용","Längste Serie","Plus longue série"],"panels.pickMonth":["More tokens, fuller moon. Pick a month.","用量越高，月亮越圆。点选月份查看每日用量。","用量越高，月亮越圓。點選月份查看每日用量。","使うほど満月に。月を選ぶと日別の記録へ。","사용량이 많을수록 보름달에 가까워져요. 월을 선택하세요.","Mehr Tokens, vollerer Mond. Wähle einen Monat.","Plus de tokens, plus de lumière. Choisis un mois."],"panels.outside":["Outside available history","超出可读范围","超出可讀範圍","記録の範囲外","조회 기간 밖","Außerhalb des Zeitraums","Hors période"],"panels.upcoming":["Upcoming","尚未到来","尚未到來","これから","아직 오지 않은 날","Noch offen","À venir"],"panels.backYear":["Back to the year","返回全年","返回全年","年間表示に戻る","연간 보기로 돌아가기","Zurück zum Jahr","Revenir à l’année"],"panels.year":["Year","全年","全年","年間","연간","Jahr","Année"],"panels.deviceTitle":["Across devices","设备足迹","裝置足跡","デバイスごとの記録","기기별 기록","Auf deinen Geräten","Tes appareils"],"panels.device":["device","台设备","部裝置","台","대","Gerät","appareil"],"panels.devices":["devices","台设备","部裝置","台","대","Geräte","appareils"],"panels.unknownDevice":["Device","设备","裝置","デバイス","기기","Gerät","Appareil"],"panels.previousDevices":["Previous devices","上一组设备","上一組裝置","前のデバイス","이전 기기","Vorherige Geräte","Appareils précédents"],"panels.nextDevices":["Next devices","下一组设备","下一組裝置","次のデバイス","다음 기기","Weitere Geräte","Appareils suivants"],"panels.accountLevel":["Counted by account","按账号单独统计","依帳號單獨統計","アカウント別集計","계정별 집계","Pro Konto gezählt","Par compte"],"panels.dedup":["The annual total counts shared records only once.","多台设备上的重复记录，全年只计一次。","多部裝置上的重複紀錄，全年只計一次。","複数の端末にある同じ記録は、年間合計に一度だけ含まれます。","여러 기기의 중복 기록은 연간 합계에 한 번만 반영돼요.","Die Jahressumme zählt jeden Eintrag nur einmal.","Les doublons ne comptent qu’une fois dans le total annuel."],"panels.ranked":["ranked","人上榜","人上榜","人がランクイン","명 순위권","im Ranking","au classement"],"panels.totalTokens":["Total tokens","累计用量","累計用量","累計使用量","누적 사용량","Tokens gesamt","Total"],"panels.myRank":["My rank","我的名次","我的名次","私の順位","내 순위","Mein Rang","Ma place"],"panels.allTime":["All-time leaderboard","社区累计榜","社群累計榜","コミュニティ総合順位","커뮤니티 누적 순위","Gesamtrangliste","Classement général"],"panels.allTimeUsage":["All-time usage","社区累计用量","社群累計用量","コミュニティ累計","커뮤니티 누적 사용량","Gesamtnutzung","Usage cumulé"],"panels.top":["Top {percent}","跻身前 {percent}","躋身前 {percent}","上位 {percent}","상위 {percent}","Top {percent}","Top {percent}"],"panels.rankedTitle":["Among the stars","你在星光中","你在星光中","星のひとつに","별들 사이에서","Unter den Sternen","Parmi les étoiles"],"panels.skyTitle":["Under one sky","同一片星空","同一片星空","同じ星空の下で","같은 별빛 아래","Ein Himmel für alle","Sous le même ciel"],"panels.asOf":["As of {date}","截至 {date}","截至 {date}","{date}現在","{date} 기준","Stand {date}","Au {date}"],"panels.topRanks":["Top ranks","榜单前列","榜單前列","上位","상위권","Spitze","En tête"],"panels.popular":["Popular tools","热门工具","熱門工具","人気ツール","인기 도구","Top-Tools","Outils phares"],"panels.usage":["Tokens","用量","用量","使用量","사용량","Tokens","Tokens"],"panels.users":["Users","人数","人數","人数","사용자","Nutzer","Membres"],"panels.toggleUsage":["Show token usage","查看累计用量","查看累計用量","累計使用量を表示","누적 사용량 보기","Tokenverbrauch anzeigen","Afficher les tokens"],"panels.toggleUsers":["Show user counts","查看使用人数","查看使用人數","利用者数を表示","사용자 수 보기","Nutzerzahl anzeigen","Afficher le nombre d’utilisateurs"]}}}),Ze=I({"wrapped-brands.js"(g,s){var B=`Lobe Icons
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;function o(b,f="0 0 24 24",w=""){const D=w?`<path opacity=".5" d="${w}"/>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="${f}" aria-hidden="true" fill="currentColor" fill-rule="evenodd">${D}<path d="${b}"/></svg>`}var x=o("M297.714 590.108 C257.738 590.108 235.231 544.152 259.741 512.570 L468.978 242.978 C483.016 224.891 511.998 234.818 511.998 257.714 L511.998 433.891 L726.279 433.891 C766.256 433.891 788.761 479.848 764.251 511.428 L555.015 781.022 C540.977 799.109 511.998 789.181 511.998 766.285 L511.998 590.108 L297.714 590.108 Z","224 208 576 608"),r={antigravity:o("M21.751 22.607c1.34 1.005 3.35.335 1.508-1.508C17.73 15.74 18.904 1 12.037 1 5.17 1 6.342 15.74.815 21.1c-2.01 2.009.167 2.511 1.507 1.506 5.192-3.517 4.857-9.714 9.715-9.714 4.857 0 4.522 6.197 9.714 9.715z"),claude:o("M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z"),codebuddy:o("M18.777 1.647c.28-.02.536.114.972.51 1.018.926 2.437 2.828 3.318 4.452l.34.631.482.24.11.06v3.638a5.206 5.206 0 00-5.32-1.23c-.491.166-1.021.471-2.08 1.082l-6.09 3.516c-1.057.61-1.586.916-1.975 1.259a5.208 5.208 0 00-1.493 5.572c.165.49.471 1.02 1.082 2.08l.315.543h-3.26c-.685 0-1.34-.135-1.939-.377-.169-.956-.009-1.789.469-2.335.158-.18.164-.189.13-.493a11.846 11.846 0 01-.057-1.711l.02-.444-.667-1.18C2.1 15.622 1.445 14.078 1.192 12.9c-.133-.647-.125-.934.04-1.146.1-.128.427-.261.822-.334.994-.175 3.162-.017 5.575.41l.25.043.551-.487c.915-.81 1.522-1.264 2.641-1.962 1.167-.73 2.484-1.331 3.967-1.807l.476-.152.261-.688c.937-2.471 1.896-4.293 2.58-4.9.235-.21.25-.22.422-.23z M12.139 18.2a1.203 1.203 0 011.642.44l1.296 2.243a1.204 1.204 0 01-2.083 1.203l-1.296-2.243a1.203 1.203 0 01.44-1.644zM18.629 14.452a1.203 1.203 0 011.642.44l1.295 2.244a1.203 1.203 0 11-2.083 1.203l-1.295-2.243a1.203 1.203 0 01.44-1.644z"),codex:o("M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z"),copilot:o("M19.245 5.364c1.322 1.36 1.877 3.216 2.11 5.817.622 0 1.2.135 1.592.654l.73.964c.21.278.323.61.323.955v2.62c0 .339-.173.669-.453.868C20.239 19.602 16.157 21.5 12 21.5c-4.6 0-9.205-2.583-11.547-4.258-.28-.2-.452-.53-.453-.868v-2.62c0-.345.113-.679.321-.956l.73-.963c.392-.517.974-.654 1.593-.654l.029-.297c.25-2.446.81-4.213 2.082-5.52 2.461-2.54 5.71-2.851 7.146-2.864h.198c1.436.013 4.685.323 7.146 2.864zm-7.244 4.328c-.284 0-.613.016-.962.05-.123.447-.305.85-.57 1.108-1.05 1.023-2.316 1.18-2.994 1.18-.638 0-1.306-.13-1.851-.464-.516.165-1.012.403-1.044.996a65.882 65.882 0 00-.063 2.884l-.002.48c-.002.563-.005 1.126-.013 1.69.002.326.204.63.51.765 2.482 1.102 4.83 1.657 6.99 1.657 2.156 0 4.504-.555 6.985-1.657a.854.854 0 00.51-.766c.03-1.682.006-3.372-.076-5.053-.031-.596-.528-.83-1.046-.996-.546.333-1.212.464-1.85.464-.677 0-1.942-.157-2.993-1.18-.266-.258-.447-.661-.57-1.108-.32-.032-.64-.049-.96-.05zm-2.525 4.013c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zm5 0c.539 0 .976.426.976.95v1.753c0 .525-.437.95-.976.95a.964.964 0 01-.976-.95v-1.752c0-.525.437-.951.976-.951zM7.635 5.087c-1.05.102-1.935.438-2.385.906-.975 1.037-.765 3.668-.21 4.224.405.394 1.17.657 1.995.657h.09c.649-.013 1.785-.176 2.73-1.11.435-.41.705-1.433.675-2.47-.03-.834-.27-1.52-.63-1.813-.39-.336-1.275-.482-2.265-.394zm6.465.394c-.36.292-.6.98-.63 1.813-.03 1.037.24 2.06.675 2.47.968.957 2.136 1.104 2.776 1.11h.044c.825 0 1.59-.263 1.995-.657.555-.556.765-3.187-.21-4.224-.45-.468-1.335-.804-2.385-.906-.99-.088-1.875.058-2.265.394zM12 7.615c-.24 0-.525.015-.84.044.03.16.045.336.06.526l-.001.159a2.94 2.94 0 01-.014.25c.225-.022.425-.027.612-.028h.366c.187 0 .387.006.612.028-.015-.146-.015-.277-.015-.409.015-.19.03-.365.06-.526a9.29 9.29 0 00-.84-.044z"),cursor:o("M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z"),deepseek:o("M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"),gemini:o("M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"),grok:o("M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815"),kimi:o("M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"),kiro:o("M4.125 20.149c-2.69 5.959 3.036 7.453 7.26 3.966 1.24 3.91 5.898.993 7.569-2.036 3.682-6.678 2.195-13.49 1.813-14.895-2.617-9.582-15.699-9.592-17.95.049-.526 1.687-.535 3.606-.833 5.598-.15 1.005-.256 1.646-.645 2.703-.223.607-.53 1.147-1.014 2.056-.75 1.412-.434 4.138 3.434 2.724v.001ZM11.895 11.332c-1.073 0-1.234-1.283-1.234-2.048 0-.69.124-1.239.358-1.586a1 1 0 0 1 .876-.462c.375 0 .697.158.924.47.259.354.395.9.395 1.578 0 1.283-.493 2.048-1.319 2.048Zm4.416 0c-1.073 0-1.234-1.283-1.234-2.048 0-.69.124-1.239.358-1.586a1 1 0 0 1 .876-.462c.375 0 .697.158.924.47.259.354.396.9.396 1.578 0 1.283-.494 2.048-1.32 2.048Z","0 -1 22 28"),mimo:o("M120 368V144h56l80 120 80-120h56v224h-52V236l-84 124-84-124v132h-52z","112 112 288 288"),minimax:o("M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"),openai:o("M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"),opencode:o("M16 6H8v12h8V6zm4 16H4V2h16v20z"),pi:o("M165.29 165.29 H517.36 V400 H400 V517.36 H282.65 V634.72 H165.29 Z M282.65 282.65 V400 H400 V282.65 Z M517.36 400 H634.72 V634.72 H517.36 Z","136 136 528 528"),qoder:o("M11.617.576a3.904 3.904 0 00-.093-.047c-.016-.009-.033-.016-.05-.024a5.854 5.854 0 00-.166-.077l-.09-.04a4.094 4.094 0 00-.194-.074c-.017-.006-.035-.015-.053-.02l-.013-.005a5.18 5.18 0 00-.277-.088l-.07-.019a4.034 4.034 0 00-.219-.053c-.015-.003-.03-.008-.044-.012L10.253.1l-.057-.011a5.177 5.177 0 00-.225-.036L9.928.047a5.972 5.972 0 00-.191-.022L9.669.02a1.33 1.33 0 00-.058-.005L9.515.009a4.058 4.058 0 00-.111-.005C9.354 0 9.304 0 9.254 0h-.109c-.052 0-.106.004-.16.004L8.884.01A5.32 5.32 0 008.7.022l-.083.006h-.008c-.05.005-.1.013-.15.019l-.12.014c-.056.008-.112.018-.169.028-.037.006-.074.011-.11.018a7.054 7.054 0 00-.572.133l-.63.172c-.111.031-.22.064-.33.1-.037.011-.072.025-.108.037a12.91 12.91 0 00-.345.126c-.067.027-.133.054-.2.083l-.128.055a11.916 11.916 0 00-.318.15 7.376 7.376 0 00-.311.163c-.082.045-.16.092-.24.14a9.424 9.424 0 00-.35.218l-.016.01-.06.04a9.242 9.242 0 00-.51.37 12.54 12.54 0 00-.315.254l-.043.034-.01.007-.045.041c-.09.078-.18.158-.268.24l-.106.101c-.07.067-.139.135-.207.204l-.056.054-.063.067-.153.164-.12.133-.148.17c-.024.03-.049.057-.073.086l-.043.053a5.96 5.96 0 00-.123.155l-.118.151c-.04.053-.08.106-.118.16l-.075.101-.038.056-.107.155-.11.164a9.91 9.91 0 00-.168.265c-.012.02-.023.043-.037.063a12.43 12.43 0 00-.192.335l-.09.168c-.019.034-.04.07-.057.105-.011.022-.02.043-.032.065l-.092.188-.08.167a19.15 19.15 0 00-.083.192c-.017.038-.035.076-.05.115-.008.016-.014.034-.021.051-.035.083-.067.167-.1.253l-.051.134c-.04.11-.077.22-.113.33l-.02.057c0 .002 0 .005-.002.007l-.008.026c-.032.1-.06.2-.09.301l-.023.089c-.027.1-.052.2-.075.301l-.007.03a7.63 7.63 0 00-.057.267l-.008.048c-.015.074-.026.148-.038.223L.082 8.4c-.011.078-.02.156-.029.234-.006.051-.013.103-.017.154a6.57 6.57 0 00-.02.26c-.003.044-.007.086-.009.13-.004.128-.007.257-.007.386v4.056c0 1.478.42 2.741 1.138 3.692A4.75 4.75 0 002.73 18.67l9.015 4.753c-1.656-.874-2.728-2.685-2.73-5.051v-4.056c0-.13.004-.26.01-.39.002-.043.006-.085.01-.128.005-.088.01-.174.019-.261l.017-.155c.01-.077.018-.155.029-.234l.026-.164c.013-.074.025-.15.039-.223.02-.105.04-.21.064-.313l.008-.031c.023-.1.048-.201.075-.301l.023-.088c.028-.1.058-.202.09-.302l.008-.025.021-.063c.036-.11.073-.22.113-.33l.052-.134c.031-.085.065-.169.1-.253.022-.056.047-.111.07-.166a13.856 13.856 0 01.164-.358c.03-.063.06-.126.092-.188l.088-.172a9.22 9.22 0 01.187-.338l.096-.164c.034-.057.069-.112.104-.168l.1-.159a10.49 10.49 0 01.567-.786l.123-.155.116-.139c.05-.057.098-.115.148-.171a14.092 14.092 0 01.272-.297 9.706 9.706 0 01.432-.425c.088-.083.177-.163.268-.241l.054-.048a10.08 10.08 0 01.553-.435l.092-.068c.075-.053.15-.105.226-.156.019-.013.038-.028.06-.04a9.18 9.18 0 01.362-.227c.08-.047.16-.094.241-.139l.11-.058a7.643 7.643 0 01.521-.256l.126-.056a7.509 7.509 0 01.546-.208l.107-.037c.11-.036.22-.069.33-.1l.63-.172c.095-.026.191-.05.287-.072l.097-.02c.062-.014.125-.029.187-.04l.114-.018c.055-.01.11-.02.166-.028.04-.006.08-.01.12-.014.053-.007.105-.014.157-.019l.083-.006c.061-.005.123-.01.184-.013.034-.003.067-.003.101-.004l.16-.006h.11a3.187 3.187 0 01.261.008l.153.01.067.007c.064.006.128.013.192.022l.043.005a5.232 5.232 0 01.281.047l.141.03c.073.016.146.035.218.053l.07.019c.094.026.187.055.278.087l.067.025a4.326 4.326 0 01.449.19l.143.072L11.617.576z","0 0 24 24","M23.376 14.458v-4.056c0-2.304-1.003-4.154-2.748-5.075L11.612.574l-.046.086-.045.086c1.68.886 2.644 2.673 2.644 4.902v4.056a7.928 7.928 0 01-.014.454l-.005.061c-.005.081-.01.164-.018.245a4.897 4.897 0 01-.011.1l-.01.076c-.008.068-.015.135-.025.203l-.018.113-.01.058a9.99 9.99 0 01-.098.513l-.007.03a7.209 7.209 0 01-.074.294l-.024.086c-.027.099-.056.197-.087.296l-.027.085a9.592 9.592 0 01-.111.323l-.033.085-.018.046c-.032.082-.064.166-.098.248-.019.048-.04.096-.061.145l-.007.017a6 6 0 01-.084.187c-.024.056-.05.11-.077.165-.03.061-.058.122-.089.182a9.423 9.423 0 01-.176.332c-.03.056-.062.111-.094.167-.031.053-.062.108-.095.16-.033.055-.066.11-.101.164-.033.053-.065.104-.1.155-.034.055-.07.107-.111.169l-.099.144a15.193 15.193 0 01-.34.457c-.04.05-.08.102-.121.151l-.107.128-.007.008a6.987 6.987 0 01-.262.298l-.149.16-.116.12a9.562 9.562 0 01-.204.198l-.03.03-.072.069a9.05 9.05 0 01-.263.235l-.025.022-.029.026-.042.035a11.7 11.7 0 01-.22.18l-.07.055-.018.013a8.904 8.904 0 01-.194.146c-.029.02-.057.042-.086.063a7.7 7.7 0 01-.22.152l-.057.04a8.865 8.865 0 01-.293.185l-.062.037a10.424 10.424 0 01-.307.173l-.037.02-.196.103-.108.052-.012.006a6.196 6.196 0 01-.315.143c-.065.028-.13.054-.196.08l-.035.014-.086.034c-.07.026-.143.05-.215.075l-.039.014-.064.023a8.056 8.056 0 01-.323.097l-.63.173a7.285 7.285 0 01-.33.08l-.07.015c-.053.012-.104.023-.157.032l-.065.011-.085.015a2.332 2.332 0 01-.194.027l-.085.01a4.715 4.715 0 01-.16.018l-.034.003a4.861 4.861 0 01-.246.016h-.033a2.714 2.714 0 01-.155.005h-.106a3.384 3.384 0 01-.225-.007H4.86l-.15-.012-.066-.006a5.586 5.586 0 01-.187-.02l-.04-.005a5.14 5.14 0 01-.219-.035l-.054-.01a6.943 6.943 0 01-.347-.082l-.03-.008-.038-.01a5.034 5.034 0 01-.269-.086l-.063-.023a4.216 4.216 0 01-.188-.073l-.071-.031-.016-.007a4.959 4.959 0 01-.16-.074l-.026-.013a.164.164 0 00-.014-.007l-.671-.351.486.486h.016l8.995 4.742.093.048.03.014.02.01c.056.026.111.052.169.076l.016.008.073.032.195.076.022.008a.718.718 0 01.03.012l.014.004a4.693 4.693 0 00.323.1l.027.007c.073.02.147.038.22.055l.018.004.027.006.066.013.088.016c.075.014.15.026.226.038l.042.004c.064.009.128.016.193.022l.126.012.06.003.05.002.098.005c.046.002.094.002.14.003h.12c.05 0 .1-.002.161-.005h.033l.07-.004a6.17 6.17 0 00.184-.014l.033-.003a.753.753 0 00.058-.005l.108-.012.081-.01.08-.01.129-.021.082-.014.071-.012c.054-.01.107-.021.16-.033l.066-.013.059-.013c.096-.022.192-.046.287-.073l.63-.172a7.354 7.354 0 00.397-.122l.04-.015c.075-.025.149-.051.222-.078.032-.011.062-.024.093-.037l.03-.012c.067-.027.135-.054.2-.082l.128-.056.195-.09.021-.01.102-.05c.068-.034.135-.069.202-.105l.037-.02.073-.038c.08-.044.16-.092.24-.139l.026-.015a8.086 8.086 0 00.322-.2l.065-.045 1.98.902a1.748 1.748 0 002.472-1.59v-7.33l.004.004z"),qwen:o("M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"),trae:o("M13.235 5.829V4.332H2.758v5.987h1.496v1.496h8.981V5.828Zm-1.497 4.49H4.254V5.83h7.484v4.49Z M6.937 6.993 5.88 8.051 6.937 9.11 7.995 8.05 6.937 6.993ZM9.931 6.992 8.873 8.05 9.931 9.11 10.99 8.05 9.93 6.992Z","2 2 12 12"),xai:o("M6.469 8.776L16.512 23h-4.464L2.005 8.776H6.47zm-.004 7.9l2.233 3.164L6.467 23H2l4.465-6.324zM22 2.582V23h-3.659V7.764L22 2.582zM22 1l-9.952 14.095-2.233-3.163L17.533 1H22z"),zcode:o("M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z"),zed:o("M3.125 2.75C2.9179 2.75 2.75 2.9179 2.75 3.125V11.375H2V3.125C2 2.50368 2.50368 2 3.125 2H13.1723C13.6735 2 13.9244 2.6059 13.5701 2.96025L7.38189 9.14843H9.125V8.375H9.875V9.33593C9.875 9.6466 9.6232 9.8984 9.3125 9.8984H6.63189L5.34282 11.1875H11.1875V6.5H11.9375V11.1875C11.9375 11.6017 11.6017 11.9375 11.1875 11.9375H4.59282L3.28032 13.25H12.875C13.0821 13.25 13.25 13.0821 13.25 12.875V4.625H14V12.875C14 13.4963 13.4963 14 12.875 14H2.82767C2.32653 14 2.07557 13.3941 2.42992 13.0397L8.59468 6.875H6.875V7.625H6.125V6.6875C6.125 6.37684 6.37684 6.125 6.6875 6.125H9.34468L10.6571 4.8125H4.8125V9.5H4.0625V4.8125C4.0625 4.39829 4.39829 4.0625 4.8125 4.0625H11.4071L12.7197 2.75H3.125Z","0 0 16 16")},$=new Map([["claude-code","claude"],["claude-science","claude"],["every-code","codex"],["github-copilot","copilot"],["dsh","deepseek"],["minimax-code","minimax"],["workbuddy","codebuddy"],["workbuddy-ai","codebuddy"]]);function v(b){const f=b.toLowerCase().split("@")[0],w=f.startsWith("pi-")?"pi":$.get(f)||f;return Object.hasOwn(r,w)?r[w]:null}function l(b){const f=b.toLowerCase().split("/").pop();return/^(?:(?:[a-z]+\.)?anthropic\.)?(?:claude|sonnet|opus|haiku|fable)\b/.test(f)?r.claude:/^(?:gpt|o[134]|codex|openai|chatgpt)\b/.test(f)?r.openai:/^grok\b/.test(f)?r.grok:/^xai\b/.test(f)?r.xai:/^gemini\b/.test(f)?r.gemini:/^(?:kimi|moonshot|k[23])\b/.test(f)?r.kimi:/^deepseek\b/.test(f)?r.deepseek:/^minimax\b/.test(f)?r.minimax:/^glm\b/.test(f)?r.zcode:/^qwen(?:\d|\b)/.test(f)?r.qwen:/^mimo\b/.test(f)?r.mimo:null}function L(b){const f=Object.create(null),w=Object.create(null);for(const{source:D,model:i}of[...b.top?.sources||[],...b.top?.models||[],...b.flows||[],...b.community?.tools||[]]){const z=D&&v(D),F=i&&l(i);z&&(f[D]=z),F&&(w[i]=F)}return{bolt:x,sources:f,models:w}}s.exports={brandNotice:B,getWrappedBrands:L}}}),Xe=I({"wrapped-assets.js"(g,s){s.exports.readFilmAssets=()=>({styles:`* { box-sizing:border-box; }
:root {
  --ink:#06080c; --paper:#f5f2e9; --soft:#b9bec7; --muted:#939ba7;
  --gold:#e4c394; --line:#ffffff29;
  --serif:Baskerville,"Iowan Old Style","Times New Roman","Songti SC","Noto Serif CJK SC",SimSun,serif;
  --sans:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Noto Sans CJK SC",sans-serif;
  --ease:cubic-bezier(.22,.68,.16,1);
  --mono:"SF Mono",Menlo,Consolas,monospace;
  --edge:clamp(28px,5.7vw,128px);
  background:var(--ink); color:var(--paper);
  font:16px/1.5 var(--sans);
  -webkit-font-smoothing:antialiased;
}
html:lang(zh-TW) { --serif:Baskerville,"Times New Roman","Songti TC","Noto Serif TC",serif; --sans:-apple-system,"PingFang TC","Noto Sans TC",sans-serif; }
html:lang(ja) { --serif:Baskerville,"Times New Roman","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif; --sans:-apple-system,"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif; }
html:lang(ko) { --serif:Baskerville,"Times New Roman","AppleMyungjo","Noto Serif KR",serif; --sans:-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif; word-break:keep-all; }
body,h1,p,figure,dl,dd { margin:0; }
[hidden] { display:none!important; }
button,select { color:inherit; background:none; border:none; font:inherit; padding:0; cursor:pointer; }
button { display:inline-flex; align-items:center; justify-content:center; gap:9px; transition:color .2s, background .2s,opacity .25s; }
button:focus-visible,select:focus-visible { outline:1px solid var(--gold); outline-offset:4px; }
button:disabled { opacity:.32; cursor:default; }
button:not(:disabled):hover { color:var(--gold); }
button>svg { width:20px; height:20px; stroke:currentColor; fill:none; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; }
#exhibit {
  max-width:2400px; margin:auto; position:relative; isolation:isolate; overflow:hidden;
  height:100vh; height:100dvh; min-height:560px;
  padding:env(safe-area-inset-top) var(--edge) env(safe-area-inset-bottom);
  display:grid; grid-template-columns:minmax(0,1fr); grid-template-rows:clamp(74px,11vh,134px) 1fr clamp(84px,12vh,136px);
  background:radial-gradient(ellipse at 69% 45%,#10192355 0%,transparent 53%);
}
header,footer,.wordmark,.tools,#arrows,.actions,.kicker,#index,figcaption { display:flex; align-items:center; }
header,footer { justify-content:space-between; position:relative; z-index:3; }
.wordmark { font-size:19px; font-weight:600; letter-spacing:-.045em; }
#app-back { width:30px; height:36px; margin-right:10px; }
.bolt { width:24px; height:26px; margin-right:7px; }
.edition { padding-left:16px; margin-left:17px; border-left:1px solid var(--line); text-transform:uppercase; letter-spacing:.16em; font:11px/17px var(--mono); color:var(--muted); }
select { margin-left:12px; font:12px var(--mono); }
.tools { gap:24px; font-size:13px; color:#d6d9dd; }
.tools>button { min-width:32px; min-height:40px; }
#btn-audio[aria-pressed="false"] { color:var(--muted); }
#btn-audio[aria-pressed="true"] { color:var(--gold); }
#btn-share { padding-left:24px; position:relative; }
#btn-share:before { content:""; height:16px; width:1px; background:var(--line); position:absolute; left:0; }
#btn-share svg { width:17px; }
#menu { position:absolute; top:calc(50% + 26px); right:0; width:min(262px,86vw); padding:10px; background:#10141af7; box-shadow:0 16px 70px #0009; border:1px solid var(--line); }
#menu button { justify-content:start; width:100%; min-height:41px; padding:0 12px; }
#menu button:hover { background:#ffffff08; }
#menu p { margin:8px 12px; padding-top:12px; font-size:12px; line-height:1.65; color:var(--muted); border-top:1px solid var(--line); }
main { position:relative; min-height:0; display:flex; align-items:center; }
@media (min-height:558px),(orientation:landscape) and (min-height:375px) {
  main { touch-action:pinch-zoom; overscroll-behavior:contain; }
}
main button { -webkit-tap-highlight-color:transparent; }
.letter { display:inline-block; }
.line { display:block; }

#art { position:absolute; left:72.5%; top:47.5%; width:min(58vw,83vh); aspect-ratio:1; transform:translate(-50%,-50%); transition:opacity .4s; }
#art:before { content:""; position:absolute; inset:0; background:radial-gradient(ellipse 47% 54% at 54% 56%,#22415d52,transparent),radial-gradient(ellipse 40% 46% at 45% 35%,#a77b4820,transparent); filter:blur(20px); }
#sculpture { position:absolute; width:100%; height:100%; display:block; cursor:grab; }
#sculpture:active { cursor:grabbing; }
figcaption { position:absolute; bottom:1%; left:50%; transform:translateX(-50%); white-space:nowrap; gap:14px; color:var(--muted); font-size:11px; letter-spacing:.12em; }
figcaption i { font:italic 15px var(--serif); letter-spacing:.015em; color:var(--gold); }
#stage { position:relative; width:47%; }
.kicker { gap:16px; font:12px/1.6 var(--mono); color:var(--gold); letter-spacing:.18em; margin-bottom:clamp(18px,3.6vh,46px); }
.kicker i { width:43px; height:1px; background:currentColor; opacity:.65; }
.kicker span { font:14px var(--mono); letter-spacing:.12em; }
h1 { font:400 min(7.05vw,12vh)/1.15 var(--serif); letter-spacing:.008em; margin-left:-.045em; }
:is(:lang(en),:lang(de),:lang(fr)) h1 { font-size:min(7.9vw,13vh); line-height:.93; letter-spacing:-.042em; }
h1 em { color:var(--gold); font-weight:400; }
#stage p { color:var(--soft); font-size:clamp(15px,1.26vw,23px); line-height:1.95; letter-spacing:.035em; margin-top:clamp(24px,4.6vh,58px); }
:is(:lang(en),:lang(de),:lang(fr)) #stage p { letter-spacing:0; line-height:1.6; }
b { font-weight:500; color:var(--paper); }
.handle { color:var(--gold); font:13px var(--mono); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; margin-top:15px; }
.primary { font-size:15px; letter-spacing:.02em; gap:15px; margin-top:clamp(26px,6vh,75px); }
.primary span,#arrows button { display:grid; place-items:center; border-radius:50%; }
.primary span { width:56px; height:56px; background:var(--paper); color:var(--ink); transition:background .3s,transform .4s; }
.primary svg { width:23px; height:23px; }
.primary:hover span { background:var(--gold); transform:scale(1.08); }
.primary small { font:11px var(--mono); letter-spacing:.03em; color:var(--muted); }
#stage .number { font:450 min(8.85vw,14vh)/1.12 "Helvetica Neue",-apple-system,BlinkMacSystemFont,sans-serif; letter-spacing:-.042em; white-space:nowrap; }
#stage .number.long { font-size:min(8.3vw,13vh); }
.number small { font:italic clamp(18px,1.55vw,24px) var(--serif); margin-left:17px; color:var(--gold); letter-spacing:0; }
:is(:lang(zh),:lang(ko),:lang(ja)) .number small { font:18px var(--serif); }
dl { display:flex; gap:clamp(24px,3.6vw,75px); margin-top:clamp(25px,6vh,84px); }
dt { color:var(--muted); font-size:12px; }
dd { font:clamp(24px,2.4vw,56px) var(--serif); margin-top:6px; }
.actions { gap:24px; margin-top:clamp(22px,4vh,62px); }
.actions button { padding:10px 0; font-size:14px; border-bottom:1px solid var(--line); }
.actions button:first-child { color:var(--gold); border-color:currentColor; }
.chart { display:flex; justify-content:space-between; gap:6px; width:88%; height:clamp(32px,7vh,90px); margin:clamp(22px,4vh,48px) 0 34px; }
.chart button { position:relative; align-items:end; height:100%; flex:1; border-bottom:1px solid var(--line); }
.chart span { background:#b8cee6a1; width:70%; transition:background .18s; }
.chart .peak span,.chart button:hover span,.chart button:focus-visible span { background:var(--gold); }
.chart small { position:absolute; top:calc(100% + 8px); white-space:nowrap; color:var(--muted); font:11px var(--mono); }
#readout,#flow-detail { color:var(--soft); font:12px/1.5 var(--mono); white-space:pre; }
#dial { position:absolute; inset:5%; pointer-events:none; container-type:inline-size; }
#dial>span { position:absolute; top:50%; left:50%; width:9%; height:100%; transform:translate(-50%,-50%) rotate(calc(var(--hour)*15deg)); text-align:center; font:13px var(--mono); color:var(--soft); }
#dial span button { display:block; pointer-events:auto; width:100%; height:8%; }
#dial span button:before { content:""; display:block; width:1px; height:22%; background:var(--muted); margin:0 auto 5px; }
#dial span b { display:block; font:inherit; color:inherit; transform:rotate(calc(var(--hour)*-15deg)); }
#dial .gold { color:var(--gold); }
#dial .gold button:before { background:var(--gold); height:28%; box-shadow:0 0 5px #fac892; }
#dial span button b { min-height:1em; }
[data-scene="2"] #art { opacity:0; pointer-events:none; }
[data-scene="2"] #stage { width:100%; height:100%; display:grid; grid-template-columns:minmax(0,1fr); grid-template-rows:auto minmax(0,1fr) auto; }
.flow-heading { padding-top:clamp(12px,3vh,44px); }
.flow-heading .kicker { margin-bottom:12px; }
#stage .flow-heading h1 { font-size:min(4.4vw,7vh); }
#stage .flow-heading p { margin-top:10px; font-size:14px; }
.flows { display:grid; grid-template-columns:clamp(185px,18vw,316px) 1fr clamp(185px,18vw,316px); align-items:stretch; min-height:0; margin:clamp(14px,3vh,42px) 0 10px; }
#rivers { width:100%; height:100%; min-width:0; min-height:0; fill:none; overflow:visible; pointer-events:none; }
#rivers g { transition:opacity .33s; }
.current { stroke-dasharray:.05 2.9 .16 4 .3 5.09; stroke-width:1.5; stroke-linecap:round; animation:river 8s linear infinite; }
.trail { stroke:#fff3d9; stroke-linecap:round; stroke-dasharray:.6 39 .15 59.25; animation:river 3.2s linear infinite; }
@keyframes river { to {stroke-dashoffset:-100;} }
#rivers g.dim { opacity:.085; }
.ports { min-width:0; display:flex; flex-direction:column; justify-content:space-around; }
.port { width:100%; min-height:0; min-width:0; position:relative; justify-content:flex-start; text-align:left; flex:1; padding-right:20px; gap:14px; }
.right .port { padding:0 0 0 20px; flex-direction:row-reverse; text-align:right; }
.emblem { flex:none; width:clamp(22px,2vw,32px); aspect-ratio:1; }
.port-text { min-width:0; }
.port strong { display:block; font-size:clamp(14px,1.18vw,22px); font-weight:500; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; line-height:1.5; }
.port small { display:block; font:clamp(11px,.9vw,16px)/1.6 var(--mono); color:var(--muted); }
.port i { position:absolute; right:-3px; width:6px; height:6px; border-radius:50%; background:var(--gold); box-shadow:0 0 10px #d69a4b; }
.right .port i { left:-3px; background:#b1d6fc; box-shadow:0 0 10px #a0cdff; }
.port.dim { opacity:.32; }
.port.traced { color:var(--gold); }
#flow-detail { height:1.5em; text-align:center; color:var(--muted); overflow:hidden; text-overflow:ellipsis; }
footer { gap:26px; }
#btn-auto { width:26px; height:42px; }
#btn-auto svg { width:19px; }
#index { gap:9px; font:12px var(--mono); color:var(--muted); white-space:nowrap; }
#index span { font:13px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; color:var(--soft); min-width:5em; letter-spacing:.08em; margin-left:8px; }
#rail { flex:1; display:flex; gap:6px; }
#rail button { flex:1; height:40px; position:relative; }
#rail i { height:2px; background:#ffffff29; width:100%; position:relative; }
#rail button:hover i { background:#ffffff55; }
#rail .past i { background:#aca394; }
#rail .here i:after { content:""; position:absolute; height:100%; width:var(--fill,100%); background:var(--gold); left:0; }
#arrows { gap:12px; }
#arrows button { width:42px; height:42px; border:1px solid #ffffff3d; }
#arrows button:not(:disabled):hover { border-color:currentColor; }
#toast { position:fixed; left:50%; transform:translate(-50%,10px); bottom:14%; opacity:0; pointer-events:none; background:var(--paper); color:var(--ink); font-size:13px; padding:10px 16px; transition:.25s; white-space:nowrap; }
#toast.shown { opacity:1; transform:translate(-50%,0); }

@media(max-width:960px) {
  :root { --edge:4.6vw; }
  .tools { gap:12px; }
  #btn-share { padding-left:13px; }
  .number small { display:block; margin:6px 0 0 5px; }
  .actions { gap:14px; }
  .actions button { font-size:13px; }
  .chart { width:100%; gap:2px; }
  dl { gap:18px; }
  footer { gap:18px; }
  .port { gap:9px; }
}
@media(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5) {
  :root { --edge:6vw; }
  #exhibit { grid-template-rows:clamp(52px,8vh,82px) minmax(0,1fr) clamp(48px,6.6dvh,62px); min-height:558px; }
  .wordmark { font-size:16px; }
  .bolt { width:20px; height:22px; margin-right:4px; }
  .edition,#btn-share span,figcaption { display:none; }
  .tools { gap:8px; }
  #app-back { width:24px; margin-right:5px; }
  #btn-share { padding-left:6px; }
  #btn-share:before { display:none; }
  main { display:grid; grid-template: minmax(0,1fr) auto / minmax(0,1fr); justify-items:center; padding-bottom:0; gap:1.2vh; }
  [data-scene="2"] #stage { grid-row:1/-1; }
  #stage { width:100%; text-align:center; align-self:center; }
  #art { position:relative; height:100%; width:auto; max-height:min(96vw,49vh); left:auto; top:auto; transform:none; }
  #sculpture { inset:0; }
  .kicker { justify-content:center; margin-bottom:12px; font-size:11px; }
  .kicker span { font-size:12px; }
  h1 { font-size:min(12.5vw,7vh); }
  :is(:lang(en),:lang(de),:lang(fr)) h1 { font-size:min(13vw,7vh); }
  #stage .number,#stage .number.long { font-size:min(15.5vw,9vh); }
  .number small,:is(:lang(zh),:lang(ko),:lang(ja)) .number small { display:inline; margin-left:12px; font-size:16px; }
  #stage p { font-size:14px; line-height:1.75; margin-top:18px; letter-spacing:.01em; }
  .primary { margin-top:18px; font-size:14px; gap:13px; }
  .primary span { width:44px; height:44px; }
  dl,.actions { margin-top:18px; justify-content:center; gap:6vw; }
  dt { font-size:11px; }
  dd { font-size:23px; }
  .handle { margin-top:6px; font-size:11px; }
  [data-scene="2"] #art { display:none; }
  [data-scene="2"] #stage { text-align:left; }
  #stage .flow-heading h1 { font-size:min(8vw,5vh); }
  .flow-heading { padding-top:1vh; }
  .flow-heading .kicker { justify-content:flex-start; }
  #stage .flow-heading p { font-size:13px; }
  .flows { grid-template-columns:35% minmax(0,1fr) 35%; }
  .port { gap:5px; padding-right:8px; }
  .right .port { padding-left:8px; }
  .port strong { font-size:12px; white-space:normal; overflow-wrap:anywhere; line-height:1.3; max-height:2.6em; }
  .port small { font-size:9px; line-height:1.75; white-space:nowrap; }
  .emblem { width:16px; }
  .chart { margin:17px auto 30px; height:35px; }
  #readout,#flow-detail { font-size:11px; }

  footer { gap:10px; }
  #dial>span { font-size:10px; }
}
@media(max-width:365px) {
  .tools { gap:1px; }

  :is(:lang(en),:lang(de),:lang(fr)) #stage .kicker { letter-spacing:.035em; font-size:11px; gap:10px; }
  .port .emblem { width:13px; }
  .port small { font-size:8px; }
  dl,.actions { gap:4vw; }
}
@media(max-height:650px) and (orientation:landscape) {
  #exhibit { grid-template-rows:52px 1fr 56px; min-height:375px; }
  #stage p { margin-top:14px; font-size:13px; }
  .kicker { margin-bottom:10px; }
  dl,.primary,.actions { margin-top:12px; }
  .primary span { width:40px; height:40px; }
  [data-scene="6"] #stage h1 { font-size:min(7vw,10vh); }
  .flow-heading { padding-top:0; }
  #stage .flow-heading p { margin-top:4px; font-size:12px; }
  .flow-heading .kicker { display:none; }
  .flows { margin:4px 0; grid-template-columns:24% 1fr 24%; }
  .port strong { font-size:12px; }
  .port small { font-size:10px; }
  .port { gap:6px; }
  .edition { display:none; }
}
/* Twelve inscribed sectors, one radial stroke per calendar day. */
#calendar { position:absolute; inset:0; pointer-events:none; container-type:inline-size; }
#calendar>svg { width:100%; height:100%; fill:none; stroke:currentColor; overflow:visible; }
#calendar .orbit { stroke:#b3ced54a; stroke-width:.6; }
#calendar .thin { stroke:#a9bfd23d; stroke-dasharray:1 5; stroke-width:1; }
#calendar .satellites { stroke:#c1d6f0aa; stroke-dasharray:1 169.43; stroke-width:2; stroke-linecap:round; animation:rotate 72s linear infinite reverse; }
#calendar .day-bars { stroke-width:1.5; opacity:.7; animation:appear .65s cubic-bezier(.16,1,.3,1) backwards; }
@keyframes appear { from { opacity:0; transform:scale(.86); } }
#hour-value { top:50%; background:none; padding:0; }
#hour-value b { font-size:5.2cqw; }
#calendar [data-sector] { color:#87b3db; transition:color .36s; }
#calendar [data-sector].selected { color:#ffd28d; }
#calendar .arc { stroke-width:1; opacity:.28; }
#calendar .selected .arc { stroke-width:2; opacity:1; }
#calendar .selected .day-bars { opacity:1; }
#calendar .sweep { animation:rotate 14s linear infinite; stroke:var(--gold); }
#calendar .sweep circle { fill:#fff3d8; filter:drop-shadow(0 0 5px #ffd189); }
@keyframes rotate { to { transform:rotate(360deg) } }
.month { position:absolute; width:9%; aspect-ratio:1; font:clamp(10px,2.1cqw,19px) var(--mono); color:#a5b4c7; pointer-events:auto; transform:translate(-50%,-50%); }
.month.selected { color:#f6cf94; text-shadow:0 0 10px #dfb17c69; }
#hour-value,#month-value { position:absolute; left:50%; top:52%; transform:translate(-50%,-50%); display:grid; justify-items:center; background:radial-gradient(ellipse closest-side,#06080ce6,#06080ccd 46%,transparent); padding:11%; text-shadow:0 1px 4px #000; white-space:nowrap; }
#hour-value span,#hour-value small,#month-value span,#month-value small { font:clamp(9px,1.8cqw,16px)/1.5 var(--mono); letter-spacing:.1em; color:var(--gold); }
#hour-value b,#month-value b { font-size:6.2cqw; line-height:1.22; font-weight:500; font-variant-numeric:tabular-nums; letter-spacing:-.05em; text-shadow:0 1px 12px #020608; }
#hour-value small,#month-value small { color:#c5d0dd; font-size:max(8px,1.6cqw); letter-spacing:.18em; }
#month-value b { font-size:8.8cqw; }
[data-scene="0"] #art { width:min(50vw,75vh); top:50%; left:73%; }
[data-scene="0"] #sculpture { transform:scale(.81); }
#sculpture { transition:transform 1.2s cubic-bezier(.25,.85,.3,1); }
[data-scene="0"] figcaption { display:none; }
[data-scene="0"] .kicker { font:500 clamp(14px,1.23vw,23px)/1.45 var(--sans); letter-spacing:.1em; margin-bottom:clamp(12px,2.5vh,36px); }
[data-scene="0"] .kicker span { font-size:1em; }
#stage .total { display:flex; align-items:baseline; white-space:nowrap; font:500 min(10.1vw,16vh)/1.08 "Helvetica Neue",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; letter-spacing:-.042em; }
#stage .total.long { font-size:min(8.65vw,14vh); }
#stage .total small { font:italic .24em var(--serif); margin-left:.6em; letter-spacing:0; color:var(--gold); }
#stage .total:lang(ja) small { font-size:.21em; }
.digit { display:inline-block; height:1.12em; line-height:1.12; padding-inline:.1em; margin-inline:-.1em; vertical-align:bottom; overflow:hidden; font-variant-numeric:tabular-nums; }
.digit>span { display:block; white-space:pre; }
.digit>span:before { content:attr(data-roll); display:block; }
.digits { line-height:1.12; font-variant-numeric:tabular-nums; }
[data-scene="0"] .question { margin-top:12px; font:clamp(16px,1.45vw,27px)/1.65 var(--serif); letter-spacing:.05em; color:#d0d3d6; }
[data-scene="0"] dl { display:grid; grid-template-columns:1.35fr 1fr 1fr; width:91%; gap:0; margin-top:clamp(26px,4.8vh,66px); padding-top:clamp(13px,2.5vh,35px); border-top:1px solid var(--line); }
[data-scene="0"] dl div { display:flex; flex-direction:column-reverse; align-items:start; }
[data-scene="0"] dl div+div { padding-left:clamp(12px,1.6vw,36px); border-left:1px solid var(--line); }
[data-scene="0"] dd { margin:0 0 5px; font:450 clamp(22px,2.45vw,52px)/1.12 "Helvetica Neue",-apple-system,BlinkMacSystemFont,sans-serif; letter-spacing:-.04em; font-variant-numeric:tabular-nums; }
[data-scene="0"] dt { color:var(--soft); font-size:clamp(12px,.93vw,18px); }
#stack,.marks { display:flex; align-items:center; }
#stack { margin-top:clamp(16px,2.8vh,48px); gap:12px; color:var(--soft); font-size:clamp(13px,1vw,20px); padding:5px 0; }
#stack:hover { color:var(--gold); }
#stack>svg { width:15px; height:15px; }
.marks { gap:10px; color:var(--paper); }
.mark { width:clamp(17px,1.5vw,28px); aspect-ratio:1; }
[data-scene="0"] .primary { margin-top:clamp(18px,4.4vh,65px); }
.chart span { animation:grow .8s cubic-bezier(.2,.74,.3,1) both; transform-origin:bottom; }
@keyframes grow { from { transform:scaleY(0); } }
@media(max-width:960px) {
  #stage .total { font-size:9.2vw; }
  [data-scene="0"] dl { width:100%; }
  [data-scene="0"] dt { font-size:11px; }
  #stack { gap:8px; font-size:12px; }
  .marks { gap:7px; }
}
@media(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5) {
  [data-scene="0"] #art { width:auto; max-height:min(88vw,44vh); top:auto; left:auto; }
  [data-scene="0"] .kicker { margin-bottom:5px; font-size:13px; }
  #stage .total,#stage .total.long { justify-content:center; font-size:min(17.5vw,9vh); }
  [data-scene="0"] .question { margin-top:6px; font-size:15px; }
  [data-scene="0"] dl { margin-top:1.8vh; padding-top:1.5vh; max-width:430px; margin-inline:auto; }
  [data-scene="0"] dl div { align-items:center; }
  [data-scene="0"] dl div+div { padding-left:0; }
  [data-scene="0"] dd { font-size:min(6vw,3.2vh); margin-bottom:2px; }
  [data-scene="0"] dt { font-size:11px; }
  #stack { margin:1.4vh auto 0; }
  [data-scene="0"] .primary { margin-top:1.7vh; }
  :is(:lang(en),:lang(de),:lang(fr)) [data-scene="0"] .question { letter-spacing:0; }
}
@media(max-height:650px) and (orientation:landscape) {
  #stage .total { font-size:min(9vw,15vh); }
  [data-scene="0"] .kicker { margin-bottom:4px; font-size:12px; }
  [data-scene="0"] .question { margin-top:3px; font-size:14px; }
  [data-scene="0"] dl { margin-top:12px; padding-top:9px; }
  [data-scene="0"] dd { font-size:19px; }
  [data-scene="0"] .primary,#stack { margin-top:10px; }
}

@media(max-height:645px) and (orientation:portrait) {
  [data-scene="0"] #art { max-height:min(84vw,39vh); }
  [data-scene="0"] .question { font-size:13px; }
  [data-scene="0"] .primary { margin-top:5px; }
  [data-scene="0"] #stack { margin-top:6px; }
  .month { font-size:9px; }
}
#medal { display:none; position:absolute; inset:11%; pointer-events:none; }
#medal canvas { display:block; width:100%; height:100%; }
[data-scene="6"] #medal { display:block; animation:mint 1.5s cubic-bezier(.19,.92,.25,1) both; filter:drop-shadow(0 12px 36px #000a); }
[data-scene="6"] figcaption { display:none; }
[data-scene="6"] #art:before { background:radial-gradient(ellipse closest-side,#61412173,#b8894c1a 73%,transparent); }
#stage .award-name { line-height:1.12; }
#exhibit.clean :is(.tools,#years,footer) { visibility:hidden; }
#exhibit.clean main { cursor:zoom-out; }
#exhibit.clean #sculpture { cursor:inherit; }
@keyframes mint {
  0% { opacity:0; transform:perspective(900px) rotateY(-80deg) scale(.54); }
  60% { opacity:1; transform:perspective(900px) rotateY(9deg) scale(1.035); }
  100% { opacity:1; transform:perspective(900px) rotateY(0) scale(1); }
}
[data-scene="3"] #art { display:none; }
[data-scene="3"] #stage { width:100%; height:100%; min-height:0; grid-row:1/-1; text-align:left; }
@media(prefers-reduced-motion:reduce) {
  *,*:before,*:after { transition:none!important; animation:none!important; }
}

/* Two optional account pages take the whole stage, without a second canvas. */
:is([data-scene="devices"],[data-scene="community"]) #art { display:none; }
:is([data-scene="devices"],[data-scene="community"]) #stage { width:100%; height:100%; grid-row:1/-1; text-align:left; min-width:0; min-height:0; }
.scope-note { margin:5px 0 0; font:12px var(--mono); color:var(--muted); letter-spacing:.06em; }
.launch { display:flex; gap:clamp(18px,3vw,58px); align-items:center; margin-top:clamp(18px,4.4vh,65px); }
[data-scene="0"] .launch .primary { margin:0; }
#rank-link { gap:9px; font:12px var(--mono); color:var(--soft); border-left:1px solid var(--line); padding:0 0 0 clamp(14px,2vw,35px); }
#rank-link b { font:italic 28px var(--serif); color:var(--gold); }
#rank-link:hover b { text-decoration:underline; }
:is(:lang(en),:lang(de),:lang(fr)) #stage h1.weekday-title { font-size:min(6.6vw,10vh); }
@media(max-width:960px) {
  #rank-link { display:grid; gap:2px; text-align:left; }
  #rank-link b { font-size:23px; }
  .launch { gap:16px; }
}
@media(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5) {
  .scope-note { font-size:10px; margin-top:2px; }
  .launch { margin-top:1.7vh; justify-content:center; }
  .launch:has(#rank-link) .primary small { display:none; }
  :is(:lang(en),:lang(de),:lang(fr)) #stage h1.weekday-title { font-size:min(13vw,7vh); }
}
@media(max-height:650px) {
  .launch { margin-top:8px; }
  .scope-note { font-size:10px; margin-top:1px; }
}

#stage :is(p,.question,.verse) { text-wrap:pretty; }
#stage .question { letter-spacing:.025em; text-wrap:balance; }
#stage :is(.kicker, .scope-note, dt, small) { font-kerning:normal; }
#stage :is(.number,.total,.digits) { font-variant-numeric:tabular-nums lining-nums; }
#stage .number,.total { text-rendering:optimizeLegibility; }
#stage .line b { display:inline; color:var(--paper); }
#stage dl { align-items:baseline; gap:clamp(12px,2.7vw,54px); }
#stage dd { white-space:nowrap; font-variant-numeric:lining-nums; }
#stage dl dt { line-height:1.34; }
#stage .kicker i { animation:rule-in .85s var(--ease) both; transform-origin:0 50%; }
@keyframes rule-in { from { transform:scaleX(0); } }
#flow-detail,#readout { font-variant-numeric:tabular-nums; }
#exhibit[data-scene="0"] #stage dl { gap:0; }
#exhibit[data-scene="0"] .question { font-size:clamp(18px,1.52vw,26px); }
#stage .weekday-title { text-transform:none; }
#exhibit[data-scene="6"] .actions { justify-content:flex-start; }
:is(:lang(de),:lang(fr),:lang(en)) #stage .kicker { letter-spacing:.075em; }
:is(:lang(de),:lang(fr),:lang(en)) #stage .question { letter-spacing:0; line-height:1.34; }
:is(:lang(zh),:lang(ja),:lang(ko)) .kicker { font-family:var(--sans); }
#month-value span,#hour-value span { text-transform:uppercase; }
#stage .digits { white-space:nowrap; }
@media(max-width:960px) {
  #stage dl { gap:15px; }
  #stage dd { font-size:clamp(19px,2.6vw,27px); }
}
@media(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5) {
  #stage dl { gap:clamp(14px,5.2vw,32px); }
  #stage dd { font-size:clamp(19px,5.5vw,26px); }
  #exhibit[data-scene="0"] .question { font-size:clamp(15px,4.15vw,23px); }
  #stage .number small { font-size:clamp(12px,3.4vw,18px); }
  #exhibit[data-scene="0"] .kicker { font-size:13px; }
  #exhibit[data-scene="6"] .actions { justify-content:center; }
  #stage dt { font-size:clamp(10px,2.9vw,13px); }
  #stage .line { text-wrap:balance; }

  #stage .flow-heading p { text-wrap:pretty; }
  #stage .chart small { font-family:var(--sans); }
}
@media (max-width:370px) {
  #stage .port small { font-size:8px; letter-spacing:-.035em; }
  #stage .number { font-size:14.5vw; }
}
/* Persistent controls are deliberately small around the artwork. */
#brand { gap:0; font:inherit; letter-spacing:inherit; }
#brand .bolt { transition:color .28s,transform .35s; }
#brand:hover .bolt { transform:translateY(-1px) rotate(-7deg); }
.language { display:flex; gap:6px; align-items:center; position:relative; height:42px; min-width:40px; }
.language svg { width:17px; height:17px; fill:none; stroke:currentColor; stroke-width:1.45; }
.language span { font:12px var(--mono); letter-spacing:.04em; }
.language:is(:focus-within,:hover) { color:var(--gold); }
.language:has(:focus-visible) { outline:1px solid; outline-offset:3px; }
.language select { position:absolute; inset:0; width:100%; height:100%; opacity:0; margin:0; font-size:16px; }
#menu { max-height:calc(100dvh - 100px); overflow:auto; overscroll-behavior:contain; }
#menu:not([hidden]) { animation:unfold .24s var(--ease); }
@keyframes unfold { from { opacity:0; transform:translateY(-5px); } }
#btn-about,#btn-public-link,#btn-sign-in-to-share { color:var(--gold); }
#touch-auto,#swipe-hint { display:none; }
#touch-auto svg { width:17px; }
#swipe-hint { height:46px; width:60px; color:var(--gold); }
#swipe-hint svg { height:23px; width:23px; stroke-width:1.55; }
@keyframes suggest-swipe {
  0%,100% { transform:translateY(2px); opacity:.45; }
  46% { transform:translateY(-3px); opacity:1; }
}
@media(max-width:740px),(max-aspect-ratio:4/5),(pointer:coarse) and (max-width:1024px),(max-width:960px) and (max-height:540px) {
  footer { justify-content:center; }
  #arrows,#index,#btn-auto,#rail { display:none; }
  #swipe-hint { display:inline-flex; }
  #swipe-hint svg { animation:suggest-swipe 2.65s .7s ease-in-out infinite; }
  #exhibit:not([data-scene="0"]) #touch-auto { display:inline-flex; }
  .tools { gap:6px; }
  .tools>button { width:34px; min-width:34px; height:42px; }
  .language { min-width:34px; justify-content:center; }
  .language span { display:none; }
  #btn-share { padding-left:0; }
  #btn-share span,#btn-share:before { display:none; }
  #btn-share svg { width:18px; }
  .wordmark { white-space:nowrap; }
  #years { margin-left:6px; }
  #toast { max-width:94vw; white-space:normal; text-align:center; }
}
@media(max-width:440px) {
  .wordmark:has(#years:not([hidden])) #app-back:not([hidden]) ~ #brand .brand-name { display:none; }
}
@media(max-width:380px) {
  #app-back:not([hidden]) ~ #brand .brand-name { display:none; }
  .tools { gap:1px; }
}

/* A typographic colophon. All external navigation requires an explicit click. */
dialog { background:radial-gradient(ellipse at 15% 0%,#27313d 0,transparent 67%),#0b0f16;
  color:var(--paper); margin:auto; padding:clamp(25px,4vw,48px); border:1px solid var(--line);
  width:min(470px,90vw); max-height:90dvh; box-shadow:0 20px 100px #000a; }
dialog::backdrop { background:#020509bd; backdrop-filter:blur(9px); }
dialog[open] { animation:unfold .36s var(--ease); }
#about-close,#link-close { position:absolute; top:10px; right:10px; width:44px; height:44px; color:var(--soft); border-radius:50%; }
#about-close:hover,#link-close:hover { background:#ffffff0d; }
.about-sign { font-weight:600; font-size:17px; display:flex; align-items:center; letter-spacing:-.035em; }
.about-sign .bolt { color:var(--gold); }
.about-sign small { margin:0 0 0 14px; padding:1px 6px; font:10px var(--mono); letter-spacing:.11em; color:var(--gold); border:1px solid #d8b48160; }
dialog h2 { margin:24px 0 22px; font:400 clamp(28px,4vw,37px)/1.24 var(--serif); text-wrap:balance; }
:is(:lang(zh),:lang(ja),:lang(ko)) dialog h2 { font-size:min(6.2vw,29px); }
dialog p { font-size:14px; text-wrap:pretty; line-height:1.7; margin:.7em 0; color:var(--soft); }
dialog textarea { display:block; width:100%; height:min(40vh,260px); margin-bottom:10px; padding:10px;
  color:var(--paper); font:16px/1.5 var(--sans); background:var(--ink); border:1px solid var(--line); }
dialog textarea + button { color:var(--gold); min-height:44px; }
@media(min-width:365px) { #about p:lang(zh) { white-space:pre-line; } }
#about .about-links { margin-top:1.4em; flex-wrap:wrap; row-gap:2px; }
.about-links { display:flex; align-items:center; gap:20px; font-size:14px; }
.about-links a { display:inline-flex; gap:6px; align-items:center; color:var(--soft); text-decoration:none; min-height:38px; transition:color .25s; }
#about .about-links a:first-child { color:var(--gold); }
.about-links a:hover { color:white; }
.about-links svg { width:14px; height:14px; stroke:currentColor; stroke-width:1.3; fill:none; transition:transform .35s var(--ease); }
.about-links a:hover svg { transform:translate(2px,-2px); }
#link-dialog { overscroll-behavior:contain; }
#link-title { margin-bottom:12px; }
#btn-quick-link { color:var(--gold); }
#btn-quick-link[aria-busy="true"] { opacity:.55; cursor:progress; }
#btn-quick-link svg { width:18px; }
#btn-quick-link:hover { color:var(--paper); }
#award-link { color:var(--gold); }
@media(max-width:960px),(pointer:coarse),(max-aspect-ratio:4/5) {
  #btn-quick-link span { display:none; }
}
@media(max-width:540px) {
  header:has(#btn-quick-link:not([hidden])) #brand .brand-name { display:none; }
}
@media(max-width:365px) {
  header:has(#btn-quick-link:not([hidden])) .tools { gap:0; }
  header:has(#btn-quick-link:not([hidden])) .tools>button { width:31px; min-width:31px; }
}
.link-field { display:flex; align-items:center; gap:12px; }
#link-preview { color:var(--gold); white-space:nowrap; font-size:13px; text-decoration:none; }
#link-preview:hover { text-decoration:underline; }
#link-url { min-width:0; background:transparent; color:var(--paper); width:100%; padding:10px 0; border:0; border-bottom:1px solid var(--line); font:16px var(--mono); }
#link-url:not(:focus) { text-overflow:ellipsis; }
#link-url:focus { outline:0; border-color:var(--gold); }
#link-status { color:var(--gold); font-size:13px; margin:10px 0; }
#link-status:empty { margin:20px 0 0; }
.link-actions { display:flex; flex-wrap:wrap; align-items:center; column-gap:20px; }
.link-actions button { min-height:44px; font-size:14px; }
.link-actions :is(#link-copy,#link-create,#link-retry,#link-cancel) { background:var(--gold); color:var(--ink); padding:8px 18px; font-weight:500; }
.link-actions :is(#link-copy,#link-create,#link-retry,#link-cancel):hover { background:var(--paper); }
.link-actions button:focus-visible { outline-color:var(--gold); }
#link-revoke { color:var(--muted); }
#link-revoke:hover,#link-confirm { color:#ffb6a7; }
.make-own { display:inline-flex; align-items:center; gap:6px; min-height:42px; font-size:14px; line-height:1.3;
  text-wrap:balance; text-decoration:none; color:var(--gold); }
.make-own:hover,.make-own:focus-visible { color:var(--paper); }
.make-own span { transition:transform .35s var(--ease); }
.make-own:hover span { transform:translate(2px,-2px); }
.launch:has(.make-own) .primary small { display:none; }
.invitation a[href$="/wrapped"] { color:var(--gold); font-family:var(--sans); }
@media(max-width:740px),(max-aspect-ratio:4/5) {
  .make-own { font-size:12px; }
}
/* The medal and the three figures form the entire screenshot. */
#exhibit.clean :is(.invitation,#app-back,.actions) { display:none; }
#exhibit.clean #brand { pointer-events:none; }
#stage .award-name { font-size:min(6.5vw,10.6vh); white-space:nowrap; }
[data-scene="6"] .kicker { margin-bottom:2.5vh; }
[data-scene="6"] dl,[data-scene="6"] .actions { margin-top:4vh; }
.invitation { margin-top:2.8vh; gap:22px; font:12px var(--mono); }
.invitation a { color:var(--muted); gap:4px; }
.invitation a:hover { color:var(--gold); }
.invitation svg { width:12px; height:12px; }
@media(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5) {
  #stage .award-name { font-size:min(12.5vw,6.5vh); }
  [data-scene="6"] dl,[data-scene="6"] .actions { margin-top:2.8vh; }
  [data-scene="6"] #art { max-height:min(100vw,48vh); }
  #exhibit.clean #art { max-height:min(105vw,54vh); }
  .invitation { justify-content:center; margin-top:1.6vh; }
}
@media(max-height:700px) {
  [data-scene="6"] .kicker { margin-bottom:1.5vh; }
  [data-scene="6"] dl,[data-scene="6"] .actions { margin-top:2vh; }
  .invitation { margin-top:1vh; }
}

/* The reader keeps the year as a file. The dotted years are an invitation,
   not an account storage forecast. */
.horizon { margin:26px 0 20px; color:var(--gold); }
.horizon svg { width:100%; display:block; height:auto; overflow:visible; }
.horizon-labels { display:flex; justify-content:space-between; margin-top:8px; font:11px var(--mono); font-variant-numeric:tabular-nums; letter-spacing:.12em; }
.horizon-labels span+span { color:var(--soft); }
.horizon-spark { animation:journey 5s var(--ease) infinite; }
@keyframes journey {
  0% { opacity:0; transform:translateX(0); }
  10%,70% { opacity:1; }
  90%,100% { opacity:0; transform:translateX(310px); }
}
#btn-audio[aria-pressed="true"] path { transform-origin:center; animation:equalize .95s ease-in-out infinite alternate; }
#btn-audio[aria-pressed="true"] path:nth-child(2n) { animation-duration:.56s; animation-delay:-.37s; }
#btn-audio[aria-pressed="true"] path:nth-child(3n) { animation-duration:.73s; animation-delay:-.85s; }
@keyframes equalize { from { transform:scaleY(.42); } to { transform:scaleY(1.14); } }
#swipe-hint:active svg { color:var(--paper); }
#stage .total { font-kerning:normal; }
#stage .primary,#rank-link span { white-space:nowrap; }
.launch .primary:active span { transform:scale(.93); }
#stage .question,.verse { text-wrap:balance; }
.digit { mask-image:linear-gradient(transparent,#000 12%,#000 88%,transparent); }
#stage .actions button { position:relative; letter-spacing:.015em; }
.actions button:after { content:""; position:absolute; bottom:-1px; left:0; right:0; height:1px; transform:scaleX(0); transform-origin:left; background:var(--gold); transition:transform .35s var(--ease); }
.actions button:hover:after { transform:scaleX(1); }
#rail i:before { content:""; position:absolute; inset:-4px 0; transform:scaleY(.2); background:var(--gold); opacity:0; transition:opacity .3s,transform .3s; }
#rail button:hover i:before { opacity:.25; transform:scaleY(.65); }
#hour-value b,#month-value b { font-variant-numeric:tabular-nums; }
#month-value small,#hour-value small { text-transform:uppercase; }
#art:has(#calendar:not(:empty)) .month[aria-pressed="true"]:after { content:""; position:absolute; bottom:12%; width:3px; height:3px; border-radius:50%; background:var(--gold); }
@media(max-width:1100px) and (min-width:961px) {
  [data-scene="5"] #stage .number small { font-size:16px; margin-left:12px; }
}
@media(max-width:365px) {
  #stage .primary { font-size:13px; letter-spacing:0; gap:10px; }
  .launch { gap:12px; }
  .launch #rank-link { padding-left:12px; font-size:11px; }
  #stage .launch .primary span { width:40px; height:40px; }
  #exhibit[data-scene="0"] .question { font-size:14px; }
}
@media(max-height:490px) and (orientation:landscape) {
  #exhibit { grid-template-rows:46px minmax(0,1fr) 42px; min-height:345px; }
  #exhibit[data-scene="0"] .question { font-size:14px; line-height:1.3; }
  #exhibit[data-scene="0"] .kicker { font-size:11px; margin-bottom:5px; }
  [data-scene="0"] dl { margin-top:9px; padding-top:7px; }
  #stage .total,#stage .total.long { font-size:min(8vw,13.5vh); }
  #stack { margin-top:7px; }
  #stack,.primary { padding:1px 0; }
  #stage .primary { gap:9px; letter-spacing:0; font-size:13px; }
  .launch .primary small { display:none; }
  .launch { margin-top:5px; }
  #exhibit .launch #rank-link { display:flex; gap:6px; font-size:11px; }
  .launch .primary span { width:34px; height:34px; }
  #stage .award-name { font-size:min(6vw,9vh); }
  [data-scene="6"] .kicker { margin-bottom:4px; }
  [data-scene="6"] #stage dl { margin-top:6px; }
  [data-scene="6"] #stage dd { font-size:19px; margin-top:2px; }
  [data-scene="6"] #stage .actions button { padding:4px 0; }
}

.lunar { display:grid; grid-template-columns:39% minmax(0,1fr); gap:4%; align-items:center; height:100%; }
.lunar .verse { margin-top:3.5vh; color:var(--paper); font:clamp(17px,1.65vw,30px)/1.85 var(--serif); letter-spacing:.035em; }
.lunar .run { color:var(--muted); margin-top:3.8vh; font-size:clamp(13px,1.1vw,18px); }
.lunar .run b { margin:0 .23em; color:var(--gold); font:1.35em var(--serif); }
.lunar .verse { text-wrap:balance; }
:is(:lang(de),:lang(fr),:lang(en)) .lunar .verse { font-style:italic; line-height:1.52; letter-spacing:0; }
.lunar:lang(ko) .verse { word-break:keep-all; }
.moons { width:100%; height:96%; display:grid; grid-template-rows:minmax(0,1fr) auto; justify-items:center; align-items:center; container-type:size; }
.phases { display:grid; grid-template-columns:repeat(4,1fr); grid-template-rows:repeat(3,minmax(0,1fr)); gap:3cqh 2cqw; width:min(100%,124cqh); height:min(94cqh,92cqw); }
.phase { display:flex; flex-direction:column; gap:1.1cqh; align-items:center; min-height:0; min-width:0; color:var(--soft); }
.lunar-motion .rise .phase { animation:moonrise 1s cubic-bezier(.2,.7,.15,1) calc(var(--i)*70ms) backwards; }
@keyframes moonrise { from { opacity:0; transform:translate(0,12px) scale(.9); } }
.moon-face { position:relative; aspect-ratio:1; width:min(20.2cqw,23.5cqh); flex:none; transition:transform .6s; }
.moon-face canvas { position:absolute; left:10%; top:10%; width:80%; height:80%; filter:drop-shadow(0 0 12px #7aa4e026); }
.phase:not(:disabled):is(:hover,:focus-visible) .moon-face { transform:scale(1.08); }
.phase:not(:disabled):is(:hover,:focus-visible) i { background:var(--gold); }
.phase:not(:disabled):is(:hover,:focus-visible) small { color:var(--gold); }
.moon-face i { position:absolute; background:#abc8ef; width:1.55%; aspect-ratio:1; border-radius:50%; transform:translate(-50%,-50%); }
.fullest .moon-face i { background:#f4c586; }
.fullest canvas { filter:drop-shadow(0 0 16px #edb46b4d); }
.fullest { color:var(--gold); }
.phase small { font:clamp(11px,1.88cqw,18px) var(--mono); letter-spacing:.04em; }
.moon-readout { color:var(--muted); font-size:clamp(11px,1.85cqw,16px); letter-spacing:.015em; text-align:center; min-height:1.65em; text-wrap:balance; font-variant-numeric:tabular-nums; }
.lunation { position:relative; height:min(90cqh,99cqw); aspect-ratio:1; }
.lunation .return { width:68%; height:68%; border-radius:50%; flex-direction:column; inset:16%; position:absolute; }
.return canvas { position:absolute; inset:0; width:100%; height:100%; opacity:.55; }
.return b,.return small { text-shadow:0 1px 8px var(--ink); position:relative; }
.return b { font:clamp(30px,7cqw,64px) var(--serif); }
.return small { color:var(--paper); font:clamp(12px,1.8cqw,16px) var(--mono); }
.moon-day { position:absolute; font:clamp(11px,2.1cqw,22px) var(--mono); transform:translate(-50%,-50%); width:8%; height:8%; opacity:var(--intensity); color:#ceecff; }
.moon-day.pinned,.moon-day:focus-visible { color:var(--gold); opacity:1; text-decoration:underline; text-underline-offset:5px; }
.moon-day { -webkit-tap-highlight-color:transparent; }
.lunar-motion .lunation:not([hidden]) .moon-day { animation:trace-days .48s .13s ease-out backwards; }
@keyframes trace-days { from { opacity:0; filter:blur(3px); } }
@media(max-width:740px) and (orientation:portrait),(max-aspect-ratio:4/5) {
  .lunar { grid-template-columns:100%; grid-template-rows:auto minmax(0,1fr); text-align:center; gap:1vh; }
  .almanac { padding-top:1.2vh; }
  .almanac .number { margin-left:0; }
  .almanac .kicker { margin-bottom:6px; }
  .lunar .verse { margin-top:1vh; font-size:clamp(14px,4.3vw,24px); line-height:1.55; }
  .lunar .run { margin-top:1vh; font-size:12px; }
  .moons { height:100%; }
  .phases { grid-template-columns:repeat(3,1fr); grid-template-rows:repeat(4,minmax(0,1fr)); width:min(100%,79cqh); height:min(92cqh,149cqw); gap:1.25cqh 2cqw; }
  .moon-face { width:min(26cqw,17cqh); }
  .phase { gap:.3cqh; }
  .phase small { font-size:10px; }
  .moon-readout { font-size:clamp(10px,2.75cqw,14px); min-height:2.9em; align-content:center; }
}
@media(max-height:570px) and (orientation:landscape) {
  .lunar .verse { font-size:14px; margin-top:10px; }
  .lunar .run { margin-top:12px; }
  .phase small,.moon-readout { font-size:10px; }
  .moon-face { width:20cqh; }
}

.cst {
  width:100%;height:100%;min-height:0;container-type:size;
  color:var(--paper);font-variant-numeric:tabular-nums;
  --blue:#9ecafa;
}
.cst-layout { display:grid; width:100%; height:100%; align-items:center; gap:3%; grid-template-columns:minmax(0,56fr) minmax(0,41fr); }
.cst-devices .cst-layout { grid-template-columns:minmax(0,41fr) minmax(0,56fr); }
.cst-sky { position:relative; isolation:isolate; display:grid; place-items:center; place-self:center; pointer-events:none; width:min(58cqw,103cqh); aspect-ratio:1; }
.cst-sky canvas { position:absolute; width:100%; height:100%; inset:0; z-index:-1; }
.cst-orbit { position:absolute; inset:5.9%; border-radius:50%; border:1px solid #abcae21e; z-index:-1; }
.cst-orbit:after,.cst-orbit:before { content:""; position:absolute; left:50%; top:-3px; width:5px; height:5px; background:var(--gold); border-radius:50%; box-shadow:0 0 8px 1px var(--gold); }
.cst-orbit:after { top:auto; bottom:-3px; background:var(--blue); box-shadow:0 0 8px 1px var(--blue); }
.cst-motion .cst-orbit { animation:cst-revolve 22s linear infinite; }
.cst-motion .cst-sky canvas { animation:cst-arrive 1.7s cubic-bezier(.14,.84,.26,1) both,cst-revolve 116s linear 1.7s infinite; }
.cst-motion.cst-devices canvas { animation-duration:1.7s,86s; }
@keyframes cst-revolve { to { rotate:360deg; } }
@keyframes cst-arrive { from { opacity:0; transform:scale(.8) rotate(-31deg); } }
.cst-core { display:flex; align-items:center; flex-direction:column; justify-content:center; color:var(--paper); text-align:center; container-type:inline-size; width:100%; }
.cst-core small { font:clamp(11px,2.5cqw,26px)/1.3 var(--mono); letter-spacing:.08em; color:var(--gold); }
.cst-core .cst-unit { text-transform:uppercase; letter-spacing:.18em; }
.cst-community .cst-core small { max-width:48%; text-wrap:balance; }
.cst-core b { margin:1cqw 0; font:500 7.5cqw/1.16 "Helvetica Neue",-apple-system,sans-serif; letter-spacing:-.055em; }
.cst-core b+small { font-size:clamp(9px,1.8cqw,17px); color:var(--soft); }
#stage .cst-rank { margin:1cqw 0; display:flex; align-items:baseline; gap:.02em; font:450 min(19cqw,calc(79cqw / var(--len)))/1.12 "Helvetica Neue",-apple-system,sans-serif; letter-spacing:-.045em; color:var(--paper); filter:drop-shadow(0 0 26px #fecb6c36); }
.cst-rank em { font:italic .54em/1 var(--serif); color:var(--gold); margin-right:.1em; }
.cst-mine { margin-top:2.2cqw; font:clamp(11px,2.05cqw,20px) var(--mono); color:var(--soft); }
.cst-copy { min-width:0; text-align:left; }
.cst .kicker { margin-bottom:2.4cqh; }
.cst-title { font:400 min(5.2cqw,8.9cqh)/1.1 var(--serif); letter-spacing:.05em; }
:is(:lang(en),:lang(fr),:lang(de)) .cst-title { letter-spacing:-.025em; }
.cst-title,.cst-note { text-wrap:balance; }
.cst-date,.cst-core { font-variant-numeric:tabular-nums; }
.cst-mode { flex:none; white-space:nowrap; }
.cst-meta,.cst-toggle { gap:6px; line-height:1.3; }
.cst-meta span { text-align:right; }
.cst-mode,.cst-toggle { transition:color .25s ease; }
.cst-date { margin-top:1.7cqh; font:clamp(11px,1.1cqw,19px) var(--mono); color:var(--muted); }
.cst-group { margin-top:4cqh; }
.cst-meta,.cst-toggle { display:flex; align-items:center; justify-content:space-between; width:100%; text-align:left; font-size:clamp(13px,1.22cqw,24px); color:var(--gold); padding:0 0 1cqh; margin-bottom:.5cqh; border-bottom:1px solid var(--line); }
.cst-meta span,.cst-mode { font-size:.9em; color:var(--muted); }
.cst-toggle:hover .cst-mode { color:var(--paper); }
.cst-tool,.cst-peer,.cst-device { width:100%; display:flex; align-items:center; gap:1.2cqw; font-size:clamp(14px,1.45cqw,24px); height:clamp(26px,5.1cqh,72px); }
.cst-peer span:first-child { font:1em var(--mono); }
.cst-mask { letter-spacing:.12em; margin-right:auto; color:var(--muted); font:1em var(--mono); }
.cst-peer b,.cst-tool strong,.cst-device strong { font:normal .92em var(--mono); }
.cst-tool span,.cst-device span { display:flex; align-items:center; gap:.65em; }
.cst-icon svg { width:1.25em; height:1.25em; flex:none; }
.cst-tool i,.cst-device i { flex:1; height:2px; background:#94b4cb24; }
.cst-tool i b,.cst-device i b { height:100%; display:block; background:linear-gradient(to right,#526780,var(--blue)); transition:width .48s; }
.cst-motion :is(.cst-tool,.cst-device) i b { transform-origin:left; animation:cst-trace .88s .34s cubic-bezier(.21,.72,.23,1) backwards; }
@keyframes cst-trace { from { transform:scaleX(0); } }
.cst-device-list { margin:4cqh 0 2cqh; }
.cst-tool,.cst-device { display:grid; grid-template-columns:8em minmax(0,1fr) 5em; text-align:left; }
.cst-tool strong,.cst-device strong { text-align:right; }
.cst-device span,.cst-tool>span { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
.cst-device { color:var(--muted); height:clamp(34px,7.2cqh,95px); }
.cst-device[aria-pressed="true"] { color:var(--gold); }
.cst-device[aria-pressed="true"] i b { background:linear-gradient(to right,#8f724f,var(--gold)); }
.cst-pages { display:flex; align-items:center; gap:12px; font:12px var(--mono); color:var(--muted); }
.cst-pages button { width:32px; height:32px; color:var(--paper); font:24px var(--serif); }
.cst-note span { white-space:nowrap; }
.cst-note { margin-top:2cqh; color:var(--muted); font-size:clamp(12px,1.16cqw,20px); line-height:1.8; }
.cst-motion .cst-title,.cst-motion .cst-core,.cst-motion .cst-group,.cst-motion .cst-device-list,.cst-motion .cst-note { animation:cst-ink .82s .15s cubic-bezier(.22,.68,.16,1) backwards; }
.cst-motion .cst-group,.cst-motion .cst-device-list { animation-delay:.38s; }
.cst-motion .cst-group+.cst-group,.cst-motion .cst-note { animation-delay:.54s; }
@keyframes cst-ink { from { opacity:0; filter:blur(8px); translate:0 8px; } }
@container (aspect-ratio < 11/10) {
  .cst .cst-layout { grid-template-columns:1fr; grid-template-rows:minmax(0,1fr) auto; gap:2cqh; }
  .cst-sky { height:100%; max-height:min(96cqw,49cqh); width:auto; grid-row:1; }
  .cst-copy { grid-row:2; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); width:min(100%,80cqh); margin:auto; column-gap:4cqw; }
  .cst-copy .kicker,.cst-title,.cst-date { grid-column:1/-1; justify-content:center; text-align:center; }
  .cst-copy .kicker { margin-bottom:1cqh; font-size:clamp(10px,3cqw,15px); }
  .cst-title { font-size:min(8.2cqw,5.5cqh); }
  .cst-date { font-size:10px; margin-top:1.2cqh; }
  .cst-group { margin-top:2.5cqh; }
  .cst-single .cst-group { grid-column:1/-1; }
  .cst-meta,.cst-toggle { font-size:clamp(10px,2.95cqw,14px); gap:4px; padding:0 0 .9cqh; min-height:2em; }
  .cst-meta span { white-space:nowrap; }
  .cst-meta span,.cst-mode { font-size:.94em; }
  .cst-peer,.cst-tool { height:5.1cqh; gap:1cqw; font-size:clamp(10px,3.1cqw,17px); white-space:nowrap; }
  .cst-icon svg { width:1.1em; height:1.1em; }
  .cst-tool span { gap:.3em; }
  .cst-tool { grid-template-columns:minmax(0,1fr) auto; }
  .cst-tool span { font-size:.95em; }
  .cst-tool i { display:none; }
  .cst-devices .cst-copy { display:block; text-align:center; }
  .cst-device-list { margin:1.6cqh 0 0; }
  .cst-copy .number small { display:inline; }
  .cst-device { height:5.1cqh; gap:4cqw; }
  .cst-pages { justify-content:center; }
  .cst-note { font-size:clamp(11px,3cqw,16px); margin-top:1.2cqh; line-height:1.5; }
}
@container (height < 510px) {
  .cst-core small { font-size:clamp(9px,2.6cqw,12px); letter-spacing:.07em; }
  .cst-mine { font-size:clamp(9px,2cqw,12px); }
  .cst-community .cst-core small { font-size:clamp(9px,2.55cqw,12px); }
  .cst-note { font-size:10px; line-height:1.35; }
  #stage .cst-devices .number { font-size:min(14vw,15cqh); }
  .cst-devices .number small { display:inline; font-size:14px; }
}
@container (height < 420px) and (aspect-ratio >= 11/10) {
  .cst-meta,.cst-toggle { font-size:11px; }
  .cst-peer,.cst-tool { height:6.6cqh; font-size:12px; }
  .cst .kicker { display:none; }
  .cst-community .kicker { display:flex; margin-bottom:1cqh; font-size:10px; }
  .cst-title { display:none; }
  .cst-group { margin-top:2.8cqh; }
  .cst-device { height:8cqh; }
  .cst-note { font-size:10px; line-height:1.3; }
}
`,script:`// Shared by every scene, both prints and the text exported to the clipboard.
let lang = window.__TOKENTRACKER_WRAPPED__.lang;
function tr(key, params) {
  const template = messages[key][locales.indexOf(lang)];
  if (!params) return template;
  return template.replace(/\\{(\\w+)\\}/g, (_, name) => String(params[name]));
}

const isEastAsian = () => /^(zh|ja|ko)/.test(lang);
const pretty = n => n.toLocaleString(lang);
const percentage = (ratio, digits = 1) => ratio.toLocaleString(lang, {
  style: "percent", maximumFractionDigits: digits, minimumFractionDigits: digits,
});
const usd = n => n == null ? tr("unit.unpriced") : n.toLocaleString(lang, {
  style: "currency", currency: "USD", currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 0, maximumFractionDigits: n >= 1000 ? 0 : 2,
});

// Preserve the dashboard's K/M/B/T scale across locales, including the
// year-to-year comparison on printed cards. Localize the decimal separator.
function compact(n) {
  const magnitude = Math.min(4, Math.floor(Math.log10(Math.max(1,Math.abs(n))) / 3));
  const value = n / 1000 ** magnitude;
  if (magnitude < 4 && Math.abs(value) >= 999.995) return compact(Math.sign(n)*1000**(magnitude+1));
  return value.toLocaleString(lang,{maximumFractionDigits:2}) + ["","K","M","B","T"][magnitude];
}
const monthLabel = (index, style = "short") =>
  new Date(Date.UTC(2024,index,1)).toLocaleDateString(lang,{month:style,timeZone:"UTC"});
function weekdayLabel(i, style="long") {
  const label = new Date(Date.UTC(2023,0,i+1)).toLocaleDateString(lang,{weekday:style,timeZone:"UTC"});
  return style==="long" ? label[0].toLocaleUpperCase(lang)+label.slice(1) : label;
}
function countLabel(n, unit) {
  if (["en","fr","de"].includes(lang) && new Intl.PluralRules(lang).select(n)==="one") {
    const word = {
      en: { tool:"tool", model:"model", device:"device", user:"user", conversation:"conversation", day:"day", "active day":"active day" },
      fr: { tool:"outil", model:"modèle", device:"appareil", user:"personne", conversation:"conversation", day:"jour", "active day":"jour actif" },
      de: { tool:"Tool", model:"Modell", device:"Gerät", user:"Nutzer", conversation:"Gespräch", day:"Tag", "active day":"aktiver Tag" },
    };
    return pretty(n) + " " + word[lang][unit];
  }
  return tr("unit."+unit,{ n:pretty(n) });
}

// One continuous drawing. Each fibre has the same parameterisation in every
// chapter, so a change of subject can move the threads instead of fading out.
function createSculpture(canvas, data) {
  const TAU = Math.PI * 2;
  const { sin, cos, sqrt, pow } = Math;
  const steps = 512;
  const strands = 124;
  const lines = steps * strands;
  const dust = 26000;
  const count = lines + dust;
  const { year, totals, monthly, hourly } = data;
  const normalize = (values) => {
    const max = Math.max(1, ...values);
    return values.map((v) => sqrt(v / max));
  };
  const months = normalize(monthly);
  const hours = normalize(hourly.length ? hourly : data.weekday);
  // Periodic cubic interpolation avoids a seam between December and January.
  function sample(a, t) {
    const u = t * a.length;
    const i = Math.floor(u);
    const f = u - i;
    const v = (offset) => a[(i + offset + a.length) % a.length];
    return v(0) + .5 * f * (v(1)-v(-1) + f * (2*v(-1)-5*v(0)+4*v(1)-v(2)
      + f * (3*(v(0)-v(1)) + v(2)-v(-1))));
  }
  let seed = (year * 731 + totals.tokens) >>> 0;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const attrs = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const speck = i >= lines;
    const u = speck ? rand() : i % steps / (steps - 1);
    const v = speck ? rand() : (Math.floor(i / steps) + .5) / strands;
    const size = speck ? pow(rand(), 5) : 0;
    const scatter = speck ? (rand() - .5) * pow(rand(), 3) : 0;
    attrs.set([u, v, size, scatter], 4 * i);
  }

  function geometry(scene) {
    const points = new Float32Array(count * 4);
    const phase = (totals.active_days % 29) * .014;
    for (let i = 0; i < count; i++) {
      const u = attrs[4*i], v = attrs[4*i+1], scatter = attrs[4*i+3];
      const a = TAU * u;
      const f = v * 2 - 1;
      const b = TAU * v;
      const m = sample(months, u);
      let x, y, z, heat;
      if (scene === 1) {
        // Orbital meridians, grouped into twelve month-weighted waves.
        const latitude = f * 1.47;
        const lon = a + 1.5 * sin(latitude * 2.1) + .22 * m;
        const r = (.68 + .18*m + .045*cos(12*a) + scatter*.32) * cos(latitude);
        x = r * cos(lon);
        z = r * sin(lon);
        y = .8 * sin(latitude) + .16 * cos(lon*2 + 2*latitude)*cos(latitude);
        heat = .48 + .48 * sin(a + latitude*2);
      } else if (scene === 4) {
        // Midnight at the top. The length of the iris follows the 24 hours.
        const density = sample(hours, u);
        const angle = a + .2 * (1-v);
        const r = .32 + v*(.20 + .32*density) + .022*sin(hours.length*a) + scatter*.4;
        x = r * sin(angle);
        y = r * cos(angle);
        z = .20 * sin(3*a + v*4);
        heat = .5 + .5*cos(a - TAU*hours.indexOf(1)/hours.length);
      } else if (scene === 5) {
        // Counter-rotating loops: the cached share opens the inner loop.
        const twist = a + .66 * sin(b);
        const r = .63 + .17 * cos(b) + .08 * cos(2*a+b) + scatter*.5;
        x = r*cos(twist);
        y = r*sin(twist) * (.48 + .5*totals.cache_hit_ratio);
        z = .58*sin(b+a*2);
        heat = .5 + .49*sin(2*a+b);
      } else if (scene === 6) {
        // A solar corona behind the medal, modulated by monthly volume.
        const r=.72+.13*v+.085*sin(8*a + b*1.4 + m) + scatter*.4;
        x=r*cos(a);
        y=r*sin(a);
        z=.19*sin(a*3+b);
        heat=.54+.4*cos(a*2+v);
      } else {
        // The monthly envelope controls the width of this folded annulus.
        const twist = 2*a + .32*sin(2*a+.4) + phase + .28;
        const width = .305 + .12*m;
        const ribbon = f*width + scatter*.50;
        const r = .59 + .064*sin(3*a+.55) + ribbon*cos(twist) + .035*cos(b*2+3*a);
        const height = .28*sin(2*a-.85) + ribbon*sin(twist) + .055*sin(b + 3*a);
        const theta = a + .16 * sin(3*a + b*.55) + .12*f;
        x = r*cos(theta);
        y = r*sin(theta);
        z = height;
        heat = .5+.5*cos(a-1.35 + .7*f + .45*sin(b));
      }
      const angle = [ .78, .29, .6, .05, 0, .84, 0 ][scene];
      const roll = [ .48, -.39, 0, -.06, 0, -.50, 0 ][scene];
      const vertical = y * cos(angle) - z * sin(angle);
      const depth = y * sin(angle) + z * cos(angle);
      points[4*i] = x*cos(roll) - vertical*sin(roll);
      points[4*i+1] = x*sin(roll) + vertical*cos(roll);
      points[4*i+2] = depth;
      points[4*i+3] = heat;
    }
    return points;
  }

  const vertex = \`
    precision highp float;
    attribute vec4 fromPoint, toPoint, seed;
    uniform vec2 scale, orbit, beacon;
    uniform float clock, transition, pixel, pass, motion;
    varying vec4 light;
    void main() {
      float u=seed.x, v=seed.y, phase=6.2831853*u, wave=6.2831853*v;
      float k=smoothstep(0.,1.,clamp(transition*1.28 - v*.28,0.,1.));
      vec4 p=mix(fromPoint,toPoint,k);
      float t=clock*.47;
      float breath=sin(phase*3. + wave*.65 - t) * .048;
      p.xy += motion * (vec2(breath, .048*cos(phase*2. + t + v*3.))
              + p.xy * .033 * sin(t+phase*4.));
      // Twist the strands as the two surfaces cross, settling exactly on both shapes.
      float crossing=4.*k*(1.-k);
      float bend=crossing*(.14+.09*sin(wave));
      p.xy=mat2(cos(bend),-sin(bend),sin(bend),cos(bend))*p.xy;
      p.xy+=crossing*vec2(cos(phase+wave),sin(phase+wave))*.155;
      if (pass>.5) {
        // A small wake breaks away from the surface on the lit folds.
        float wake=sin(phase*7. + t + wave)*seed.w;
        p.xy+=motion*wake*vec2(cos(phase+t),sin(phase+t))*.42;
      }
      float c=cos(orbit.x), s=sin(orbit.x);
      p.xz=mat2(c,-s,s,c)*p.xz;
      c=cos(orbit.y); s=sin(orbit.y);
      p.yz=mat2(c,-s,s,c)*p.yz;
      float lens=1./(1.-p.z*.16);
      vec2 clip=p.xy*scale*lens;
      float bearing=dot(clip/max(.001,length(clip)),beacon);
      float lit=smoothstep(.90,1.,bearing);
      gl_Position=vec4(clip,0.,1.);
      float front=smoothstep(-.74,.72,p.z);
      float sheen=pow(.5+.5*cos(phase*3.-t*1.9+v*3.4 + sin(phase*4.)),7.);
      float pulse=pow(.5+.5*cos(phase*4.-t*3.+wave*.32),28.);
      float filaments=pow(.5+.5*cos(wave*9.+phase*2.+sin(phase*3.)*1.9),3.);
      float single=fract(sin(floor(v*124.)*14.51)*3542.353);
      float shimmer=(.48+.52*filaments)*(.56+.44*single);
      vec3 ice=mix(vec3(.14,.32,.67),vec3(.67,.88,1.),.25+.65*front);
      vec3 honey=mix(vec3(.81,.36,.115),vec3(1.,.86,.65), .2+.69*front);
      vec3 col=mix(ice, honey, smoothstep(.51,.94,p.w));
      // A wave of light runs out through the fibres under the selected month or hour.
      float ripple=lit*pow(.5+.5*cos(length(clip)*21.-clock*4.),3.);
      col=mix(col,vec3(1.,.82,.52),lit*.66+crossing*sheen*.32);
      float lum=(.36+.64*front)*(.61+sheen*1.35+pulse*.78+lit*.34+ripple*.84)*shimmer;
      if(pass<.5) {
        light=vec4(col,lum*.50*pixel);
        gl_PointSize=1.;
      } else if(pass<1.5) {
        gl_PointSize=pixel*(1.15+1.6*seed.z)*lens;
        light=vec4(col,(.24+.76*front)*(.32+seed.z+sheen+ripple)*(.78+.22*sin(t*5.+wave*17.)));
      } else {
        gl_PointSize=pixel*(17.+seed.z*23.);
        light=vec4(col,.051*lum);
      }
      light.a*=1.-smoothstep(.88,.998,max(abs(clip.x),abs(clip.y)));
    }\`;
  const fragment = \`
    precision highp float;
    varying vec4 light;
    uniform float pass;
    void main() {
      float alpha=light.a;
      if(pass>.5) {
        vec2 d=gl_PointCoord*2.-1.;
        alpha*=max(0.,1.-dot(d,d));
        if(pass>1.5) alpha*=pow(max(0.,1.-dot(d,d)),2.);
      }
      gl_FragColor=vec4(light.rgb,alpha);
    }\`;

  let scene = 0, current = geometry(scene), previous = current;
  let gl, uniforms, origin, target;
  function init() {
    gl = canvas.getContext("webgl", { alpha: true, antialias: true, depth: false });
    if (!gl) return;
    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    uniforms = {};
    for (const n of ["scale","orbit","beacon","clock","transition","pixel","pass","motion"]) {
      uniforms[n] = gl.getUniformLocation(program, n);
    }
    function attribute(name, values) {
      const loc = gl.getAttribLocation(program, name);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
      return buffer;
    }
    attribute("seed", attrs);
    origin = attribute("fromPoint", previous);
    target = attribute("toPoint", current);
    const indices = new Uint16Array(strands*(steps-1)*2);
    for (let i=0, offset=0; i<lines; i++) {
      if ((i+1) % steps === 0) continue;
      indices[offset++]=i;
      indices[offset++]=i+1;
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  function ink(ctx, shape, side) {
    ctx.save();
    ctx.translate(side*.5,side*.5);
    ctx.scale(side*.455,-side*.455);
    ctx.globalCompositeOperation="lighter";
    ctx.lineWidth=1.8/side;
    for (let j=0; j<strands; j++) {
      for(let k=0;k<steps;k+=16) {
        const start=j*steps+k;
        const offset=(start+8)*4;
        ctx.beginPath();
        for(let i=start;i<=Math.min(start+16,(j+1)*steps-1);i++) {
          const lens=1/(1-.16*shape[i*4+2]);
          ctx.lineTo(shape[i*4]*lens,shape[i*4+1]*lens);
        }
        ctx.globalAlpha=.13+.06*cos(j*.32)+.08*shape[offset+2];
        ctx.strokeStyle=shape[offset+3]>.68?"#e9b875":"#75aff0";
        ctx.stroke();
      }
    }
    ctx.globalAlpha=.55;
    for(let i=lines;i<count;i+=2) {
      const lens=1/(1-.16*shape[i*4+2]);
      const r=(1.4+attrs[4*i+2]*2.4)/side;
      ctx.fillStyle=shape[4*i+3]>.68?"#f6d19b":"#9dcdff";
      ctx.fillRect(shape[i*4]*lens,shape[i*4+1]*lens,r,r);
    }
    ctx.restore();
  }

  let flat;
  function fallback() {
    gl = null;
    flat = document.createElement("canvas");
    canvas.replaceWith(flat);
    flat.id=canvas.id;
    flat.width=flat.height=1100;
    ink(flat.getContext("2d"),current,flat.width);
  }
  try { init(); } catch(err) { console.error(err); gl=null; }
  if (!gl) fallback();
  canvas.addEventListener("webglcontextlost", () => { if (gl) fallback(); });
  function resize() {
    if (!gl) return;
    const side=Math.min(1800,Math.round(canvas.clientWidth*Math.max(1.4,Math.min(2,window.devicePixelRatio||1))));
    if (side && side!==canvas.width) canvas.width=canvas.height=side;
    gl.viewport(0,0,canvas.width,canvas.height);
  }
  function setScene(next) {
    if (next===scene || next===2 || next===3) return;
    scene=next;
    previous=current;
    current=geometry(scene);
    if (gl) {
      gl.bindBuffer(gl.ARRAY_BUFFER,origin);
      gl.bufferData(gl.ARRAY_BUFFER,previous,gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER,target);
      gl.bufferData(gl.ARRAY_BUFFER,current,gl.STATIC_DRAW);
    } else {
      flat.getContext("2d").clearRect(0,0,flat.width,flat.height);
      ink(flat.getContext("2d"),current,flat.width);
    }
  }
  function draw(time, mix=1, yaw=0, pitch=0, light=[0,0]) {
    if (!gl) return;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uniforms.clock,time);
    gl.uniform1f(uniforms.transition,mix);
    gl.uniform1f(uniforms.pixel,canvas.width/720);
    gl.uniform1f(uniforms.motion,scene===4?0:1);
    gl.uniform2f(uniforms.orbit,yaw,pitch);
    gl.uniform2f(uniforms.beacon,light[0],light[1]);
    gl.uniform2f(uniforms.scale,.89,.89);
    gl.uniform1f(uniforms.pass,0);
    gl.drawElements(gl.LINES,strands*(steps-1)*2,gl.UNSIGNED_SHORT,0);
    gl.uniform1f(uniforms.pass,1);
    gl.drawArrays(gl.POINTS,lines,dust);
    gl.uniform1f(uniforms.pass,2);
    gl.drawArrays(gl.POINTS,lines,3600);
  }
  function paint(ctx,x,y,side) {
    ctx.save();
    ctx.translate(x,y);
    if (gl) {
      const restore=scene;
      setScene(0);
      canvas.width=canvas.height=1400;
      gl.viewport(0,0,1400,1400);
      draw(2.5);
      ctx.drawImage(canvas,0,0,side,side);
      setScene(restore);
      resize();
      draw(2.5);
    } else {
      ink(ctx,geometry(0),side);
    }
    ctx.restore();
  }
  return {setScene,resize,draw,paint,get animated(){return !!gl;}};
}

// Engraving and print use the same distinction as the Wrapped API.
function distinction({ persona }, lang) {
  const zh = lang.startsWith("zh");
  const titleKey = "award.title." + persona.id;
  return {
    title: Object.hasOwn(messages, titleKey) ? tr(titleKey) : tr("award.year"),
    subtitle: tr("award.subtitle"),
    reason: persona.reasons?.[lang] || (zh ? persona.reasonZh : persona.reasonEn) || "",
  };
}

// The same dial feeds the offline Canvas print and the lit WebGL surface.
// Only the central relief comes from the artwork. The year and individual
// daily cuts in the chapter ring are always engraved from this report.
function engraveMedal(plate, image, { persona, daily = [], year }, bolt) {
  const c = plate.getContext("2d");
  c.translate(600, 600);
  function disk(radius, color) {
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }
  function ring(radius, width, color) {
    c.beginPath();
    c.arc(0, 0, radius, 0, Math.PI * 2);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  const gold = c.createLinearGradient(-421, -414, 420, 410);
  const stops = ["#8b7157","#ffefd1","#a98b6b","#44372c","#eed9b9","#fff1dc",
    "#987853","#69533c","#d9c3a2","#755336","#e9d2b4"];
  stops.forEach((color, i) => gold.addColorStop(i / (stops.length - 1), color));
  disk(594, gold);
  ring(592, 2, "#fff2dbb0");
  for (let r = 575; r < 591; r += 1.5) {
    ring(r, .58, "#22130755");
  }
  ring(574, 3, "#201912");
  ring(571, 1, gold);
  const steel = c.createLinearGradient(-410, -385, 430, 400);
  steel.addColorStop(0, "#262424");
  steel.addColorStop(.55, "#100f10");
  steel.addColorStop(1, "#292727");
  disk(570, steel);
  // Reserve the lower arc for the year. Jan 1 is at 12 o'clock.
  const peak = Math.max(1, ...daily);
  const arc = Math.PI * 2 - .40;
  daily.forEach((amount, day) => {
    const angle = arc * day / daily.length;
    const value = Math.sqrt(amount / peak);
    c.save();
    c.rotate(angle > arc / 2 ? angle + .40 : angle);
    c.fillStyle = "#09080a";
    const length = 5 + 35 * value;
    c.fillRect(-1.6, -521, 3.5, -length);
    c.fillStyle = value ? "#efd5b0" : "#756957";
    c.globalAlpha = .58 + .42 * value;
    c.fillRect(-.6, -521, 1.15 + value * 1.2, -length);
    c.restore();
  });
  c.font = '34px Georgia, "Times New Roman", serif';
  c.textAlign = "center";
  Array.from(String(year)).forEach((ch, i) => {
    c.save();
    c.rotate((1.5 - i) * .076);
    c.fillStyle = "#030204";
    c.fillText(ch, 1, 558);
    c.fillStyle = "#e1c7a5";
    c.fillText(ch, 0, 556);
    c.restore();
  });
  disk(519, "#090909");
  if (image) {
    const { cx, cy, radius } = persona.emblem;
    const size = image.naturalWidth;
    c.save();
    c.clip();
    c.drawImage(image, (cx - radius) * size, (cy - radius) * size,
      radius * 2 * size, radius * 2 * size, -519, -519, 1038, 1038);
    c.restore();
  } else {
    const mark = new DOMParser().parseFromString(bolt, "image/svg+xml").documentElement;
    const box = mark.viewBox.baseVal;
    c.save();
    c.scale(480 / box.width, 480 / box.height);
    c.translate(-box.x - box.width / 2, -box.y - box.height / 2);
    c.fillStyle = gold;
    c.fill(new Path2D(mark.querySelector("path").getAttribute("d")));
    c.restore();
  }
  ring(519, 2, "#050405");
  ring(520, 1, "#f7d3a85c");
  if (image && persona.id === "token_titan") {
    // The voyager's star projects over the chapter ring. Keep its two points
    // from being cut flat by the circular aperture (coordinates on the die).
    const { cx, cy, radius } = persona.emblem;
    const scale = 519 / (radius * image.naturalWidth);
    c.save();
    c.beginPath();
    c.arc(0, 0, 593, 0, Math.PI * 2);
    c.clip();
    c.scale(scale, scale);
    c.translate(-cx * image.naturalWidth, -cy * image.naturalHeight);
    c.clip(new Path2D("M884 275 Q944 237 998 178 L953 276 L1028 306 L939 298 L899 312Z"));
    c.drawImage(image, 0, 0);
    c.restore();
  }
}

function createMedal(host, data, bolt) {
  const plate = document.createElement("canvas");
  const canvas = document.createElement("canvas");
  for (const el of [plate, canvas]) el.width = el.height = 1200;
  const gl = canvas.getContext("webgl", { alpha:true, depth:false, antialias:true });
  let clock, tilt;
  function setup() {
    const program=gl.createProgram();
    function compile(type,source){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    compile(gl.VERTEX_SHADER,\`
      attribute vec2 pos;
      varying vec2 uv;
      void main(){uv=pos;gl_Position=vec4(pos,0.,1.);}\`);
    compile(gl.FRAGMENT_SHADER,\`
      precision highp float;
      uniform float t;
      uniform vec2 tilt;
      uniform vec3 alloy;
      uniform sampler2D face;
      varying vec2 uv;
      float heightAt(vec2 p){return dot(texture2D(face,p).rgb,vec3(.36,.54,.1));}
      void main(){
        // Intersect the view ray with the inclined face. The edge is the
        // projection of the same disc swept backwards along its axis.
        vec3 axis=normalize(vec3(tilt,1.));
        vec3 right=normalize(vec3(axis.z,0.,-axis.x));
        vec3 up=cross(axis,right);
        vec3 eye=vec3(0.,0.,4.);
        vec3 ray=vec3(uv,-4.);
        vec3 hit=eye-ray*(dot(axis,eye)/dot(axis,ray));
        vec2 p=vec2(dot(hit,right),dot(hit,up))/.86;
        float r=length(p);
        float a=atan(p.y,p.x);
        vec2 tex=.5+.5*p*vec2(1.,-1.);
        vec4 surface=texture2D(face,tex);
        if(surface.a<.5){
          vec2 rim=p+tilt*.08;
          if(texture2D(face,.5+.5*rim*vec2(1.,-1.)).a<.5) discard;
          float edge=.55+.35*cos(a*240.+18.*r);
          gl_FragColor=vec4(alloy*edge,1.);
          return;
        }
        vec3 base=surface.rgb;
        vec2 d=vec2(.002,0.);
        vec2 reliefSlope=vec2(heightAt(tex-d)-heightAt(tex+d),heightAt(tex+d.yx)-heightAt(tex-d.yx));
        // Vary only the incident light and the viewing angle. The relief and
        // engraving share one rigid face. Raking light catches the bevels.
        float edge=smoothstep(.95,.965,r)-smoothstep(.979,.993,r);
        vec2 slope=reliefSlope*.6+p*(.08+.3*edge);
        vec3 normal=normalize(axis+right*slope.x+up*slope.y);
        vec3 view=normalize(-ray);
        vec3 sun=normalize(vec3(-.48+.56*sin(t*.62),.42+.24*cos(t*.78),1.));
        vec3 ref=reflect(-view,normal);
        float shine=pow(max(dot(ref,sun),0.),34.);
        float sweep=pow(.5+.5*cos(ref.x*4.+ref.y*2.+p.x*2.+t*.88),14.);
        float metal=smoothstep(.07,.64,dot(base,vec3(.45,.45,.1)));
        vec3 result=base*(.86+.16*max(dot(normal,sun),0.));
        result+=mix(alloy,vec3(1.),.38)*(shine*.23+sweep*.15)*metal;
        result+=alloy*pow(.5+.5*cos(2.*a-t*.9),18.)*.32*edge;
        gl_FragColor=vec4(result,1.);
      }\`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const loc=gl.getAttribLocation(program,"pos");
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,plate);
    gl.uniform3f(gl.getUniformLocation(program,"alloy"),.94,.78,.59);
    clock=gl.getUniformLocation(program,"t");
    tilt=gl.getUniformLocation(program,"tilt");
  }
  function draw(t,x=0,y=0) {
    if(!clock) return;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(clock,t);
    gl.uniform2f(tilt,.085*Math.sin(t*.7)+x*.47,.07*Math.cos(t*.56)-y*.47);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  function paint(ctx,x,y,side) {
    if(clock) {draw(1.4);ctx.drawImage(canvas,x,y,side,side);}
    else ctx.drawImage(plate,x+.07*side,y+.07*side,.86*side,.86*side);
  }
  async function prepare() {
    let image;
    if (data.persona.emblem?.src) {
      image = new Image();
      image.src = data.persona.emblem.src;
      await image.decode();
    }
    engraveMedal(plate, image, data, bolt);
    if (gl) {
      try { setup(); } catch (error) { console.error(error); }
    }
    host.replaceChildren(clock ? canvas : plate);
    // Reduced-motion playback may have stopped requesting frames before decode.
    draw(0);
  }
  canvas.addEventListener("webglcontextlost", () => {
    clock = null;
    host.replaceChildren(plate);
  });
  return { paint, draw, ready: prepare() };
}

// One relief map, twelve light angles. This is a data portrait, not an
// astronomical calendar. The lit fraction follows each month's token volume.
function moonRelief(size, year) {
  let seed=year;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const heights=new Float32Array(size*size);
  for(let step=64;step>=1;step/=2) {
    const length=Math.ceil(size/step)+1;
    const layer=Float32Array.from({length:length*length},random);
    for(let y=0;y<size;y++){
      const row=Math.floor(y/step)*length, v=y%step/step;
      for(let x=0;x<size;x++) {
        const idx=row+Math.floor(x/step),u=x%step/step;
        const top=layer[idx]*(1-u)+layer[idx+1]*u;
        const bottom=layer[idx+length]*(1-u)+layer[idx+length+1]*u;
        heights[y*size+x]+=(top*(1-v)+bottom*v-.5)*Math.pow(step,.48);
      }
    }
  }
  for(let i=0;i<420;i++){
    const cx=random()*size,cy=random()*size;
    const radius=1+Math.pow(random(),9)*11;
    const extent=Math.ceil(radius*1.3);
    for(let y=Math.max(0,Math.floor(cy)-extent);y<Math.min(size,cy+extent);y++){
      for(let x=Math.max(0,Math.floor(cx)-extent);x<Math.min(size,cx+extent);x++){
        const d=Math.hypot(x-cx,y-cy)/radius;
        heights[y*size+x]+=Math.sqrt(radius)*(.45*Math.exp(-Math.pow((d-.9)*7,2))-.75*Math.max(0,1-d*d));
      }
    }
  }
  return heights;
}

function drawMoon(canvas, terrain, fraction, peak, angle) {
  const n=canvas.width, ctx=canvas.getContext("2d");
  const image=ctx.createImageData(n,n);
  const sunZ=2*fraction-1;
  const sunX=Math.sqrt(Math.max(0,1-sunZ*sunZ));
  const tint=peak?[255,211,149]:[188,217,243];
  const dirX=Math.cos(angle),dirY=Math.sin(angle);
  for(let y=1;y<n-1;y++){
    for(let x=1;x<n-1;x++) {
      const a=(x-n/2)/(n*.486), b=(y-n/2)/(n*.486);
      const d=a*a+b*b;
      if(d>=1)continue;
      const i=y*n+x, z=Math.sqrt(1-d);
      const relief=(terrain[i-1]-terrain[i+1])*dirX+(terrain[i-n]-terrain[i+n])*dirY;
      const surface=(a*dirX+b*dirY)*sunX+z*sunZ;
      const light=Math.max(0,surface+.078*relief*Math.min(1,Math.max(0,surface+.1)*7));
      const albedo=Math.max(.28,.9+.06*terrain[i]);
      const value=(.083+1.02*Math.sqrt(light))*albedo+.22*Math.pow(d,13);
      for(let c=0;c<3;c++) image.data[4*i+c]=tint[c]*value;
      image.data[4*i+3]=Math.min(255,(1-d)*n*65);
    }
  }
  ctx.putImageData(image,0,0);
}

function buildYearGrid({host,data,lang,reduced}) {
  const {year,daily,monthly,totals,longest_streak:streak}=data;
  const start=Date.UTC(year,0,1), ms=86400000;
  const elapsed=Math.min(daily.length,Math.max(0,1+(Date.parse(data.asOf)-start)/ms));
  const firstAvailable=data.from ? Math.max(0,(Date.parse(data.from)-start)/ms) : 0;
  const quiet=daily.slice(firstAvailable,elapsed).filter(value=>!value).length;
  const unitName=tr("unit.tokens");
  const max=Math.max(1,...monthly), peak=monthly.indexOf(max);
  const line=quiet ? tr("panels.quiet",{days:countLabel(quiet,"day")}) : tr("panels.everyDay");
  host.innerHTML=\`<section class="lunar">
    <div class="almanac">
      <div class="kicker"><span>\${year}</span><i></i>\${tr("panels.moons")}</div>
      <h1 class="number"><span class="digits">\${totals.active_days}</span><small>\${totals.active_days===1?tr("panels.activeDay"):tr("panels.activeDays")}</small></h1>
      <div class="verse">\${line}</div>
      <div class="run">\${tr("panels.streak")} <b>\${countLabel(streak.days,"day")}</b></div>
    </div>
    <div class="moons\${reduced?"":" lunar-motion"}">
      <div class="phases rise"></div>
      <div class="lunation" hidden></div>
      <div class="moon-readout" role="status"></div>
    </div>
  </section>\`;
  const phases=host.querySelector(".phases");
  const detail=host.querySelector(".lunation");
  const readout=host.querySelector(".moon-readout");
  const terrain=moonRelief(240,year);
  const monthButtons=[];
  const instructions=tr("panels.pickMonth");
  readout.textContent=instructions;
  const point=(index,count,radius)=>{
    const a=2*Math.PI*index/count;
    return \`left:\${50+radius*Math.sin(a)}%;top:\${50-radius*Math.cos(a)}%;\`;
  };
  // The moon stays on the same visual path when the day ring opens and closes.
  function glideMoon(from,canvas) {
    const to=canvas.getBoundingClientRect();
    const x=from.left-to.left+(from.width-to.width)/2;
    const y=from.top-to.top+(from.height-to.height)/2;
    canvas.animate([
      {transform:\`translate(\${x}px,\${y}px) scale(\${from.width/to.width})\`},
      {transform:"none"}
    ],{duration:480,easing:"cubic-bezier(.18,.8,.2,1)"});
  }
  let activeMonth=0;
  function close() {
    const source=detail.querySelector("canvas").getBoundingClientRect();
    detail.hidden=true;detail.replaceChildren();phases.hidden=false;
    if(!reduced) glideMoon(source,monthButtons[activeMonth].querySelector("canvas"));
    readout.textContent=instructions;
    monthButtons[activeMonth].focus({preventScroll:true});
  }
  function openMonth(i,offset,series) {
    activeMonth=i;
    const source=monthButtons[i].querySelector("canvas").getBoundingClientRect();
    phases.classList.remove("rise");
    phases.hidden=true;
    detail.hidden=false;
    const totalDays=series.length;
    const peakDay=Math.max(firstAvailable-offset,series.indexOf(Math.max(...series)));
    let selected=peakDay;
    const dateFormat=new Intl.DateTimeFormat(lang,{month:"short",day:"numeric",weekday:"short",timeZone:"UTC"});
    const name=d=>dateFormat.format(start+(offset+d)*ms);
    const value=d=>offset+d<firstAvailable?tr("panels.outside"):
      offset+d>=elapsed&&!series[d]?tr("panels.upcoming"):pretty(series[d])+" "+unitName;
    detail.innerHTML=\`<button class="return" aria-label="\${tr("panels.backYear")}"><canvas width="240" height="240"></canvas>
      <b>\${monthLabel(i)}</b><small>← \${tr("panels.year")}</small></button>\`+
      series.map((tokens,d)=>\`<button class="moon-day" style="\${point(d,totalDays,45)}--intensity:\${tokens ? .47+.53*Math.sqrt(tokens/Math.max(1,series[peakDay])):.28}"
        aria-label="\${name(d)} · \${value(d)}">\${d+1}</button>\`).join("");
    const back=detail.querySelector(".return");
    back.querySelector("canvas").getContext("2d").drawImage(monthButtons[i].querySelector("canvas"),0,0);
    if(!reduced) glideMoon(source,back.querySelector("canvas"));
    back.onclick=close;
    const buttons=detail.querySelectorAll(".moon-day");
    function inspect(d) {
      readout.textContent=name(d)+"   /   "+value(d);
      buttons.forEach((b,k)=>b.classList.toggle("pinned",d===k));
    }
    buttons.forEach((button,d)=>{
      button.onpointerenter=button.onfocus=()=>inspect(d);
      button.onpointerleave=()=>inspect(selected);
      button.onclick=()=>{selected=d;inspect(d);};
    });
    detail.onkeydown=event=>{
      if(event.key==="Escape") {event.stopPropagation();close();return;}
      const diff={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[event.key];
      if(!diff)return;
      event.stopPropagation();event.preventDefault();
      selected=(selected+diff+totalDays)%totalDays;
      buttons[selected].focus();
    };
    inspect(selected);
    back.focus({preventScroll:true});
  }
  monthly.forEach((amount,i)=>{
    const offset=(Date.UTC(year,i,1)-start)/ms;
    const end=(Date.UTC(year,i+1,1)-start)/ms;
    const series=daily.slice(offset,end);
    const active=series.filter(Boolean).length;
    const dayMax=Math.max(1,...series);
    const fraction=amount ? .10+.88*Math.pow(amount/max,.8):0;
    const button=document.createElement("button");
    button.disabled=end<=firstAvailable;
    button.className="phase"+(i===peak?" fullest":"");
    button.style.setProperty("--i",i);
    const label=monthLabel(i)+"  /  "+(button.disabled?tr("panels.outside"):
      offset>=elapsed&&!amount?tr("panels.upcoming"):countLabel(active,"day")+"  /  "+pretty(amount)+" "+unitName);
    button.setAttribute("aria-label",label);
    button.innerHTML=\`<span class="moon-face"><canvas width="240" height="240"></canvas>\${
      series.map((tokens,d)=>\`<i style="\${point(d,series.length,48)}opacity:\${tokens ? .32+.52*Math.sqrt(tokens/dayMax):.06}"></i>\`).join("")}
      </span><small>\${monthLabel(i)}</small>\`;
    drawMoon(button.querySelector("canvas"),terrain,fraction,i===peak,-.76+i*.12);
    button.onfocus=button.onpointerenter=()=>{if(!phases.hidden)readout.textContent=label;};
    button.onblur=button.onpointerleave=()=>{if(!phases.hidden)readout.textContent=instructions;};
    button.onclick=()=>openMonth(i,offset,series);
    phases.appendChild(button);monthButtons.push(button);
  });
}

// Two account-only plates. Rankings describe the public all-time snapshot,
// while devices refer to the selected year's deduplicated account report.
function buildConstellation({ host, data, lang, reduced, kind, brands, index }) {
  const positive = n => Number.isSafeInteger(n) && n > 0;
  const pad = n => String(n).padStart(2, "0");
  const unitName = tr("unit.tokens");
  const escape = value => String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const heading = text => \`<div class="kicker"><span>\${pad(index)}</span><i></i>\${text}</div>\`;
  const motion = reduced ? "" : " cst-motion";
  const names = {
    claude:"Claude Code", codex:"Codex", cursor:"Cursor", gemini:"Gemini", kimi:"Kimi",
    antigravity:"Antigravity", opencode:"OpenCode", "trae-cn":"TRAE CN", trae:"TRAE",
    codebuddy:"CodeBuddy", copilot:"Copilot", grok:"Grok", deepseek:"DeepSeek", qwen:"Qwen", zcode:"ZCode",
  };
  const sourceName = id => Object.hasOwn(names,id) ? names[id] : escape(id);
  const mark = source => brands?.sources && Object.hasOwn(brands.sources,source)
    ? \`<span aria-hidden="true" class="cst-icon">\${brands.sources[source]}</span>\` : "";

  // Paint high-frequency detail once. Only the transparent plates rotate.
  // This stays visible without WebGL and never leaves a RAF after a page turn.
  function illuminate(canvas, orbitCount, active) {
    const ctx = canvas.getContext("2d");
    const pi = Math.PI, tau = 2*pi;
    const { sin, cos, pow } = Math;
    let seed = 37;
    const rnd = () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0) / 4294967296;
    const ice = "#8ccaff", gold = "#ffd999";
    ctx.save();
    ctx.clearRect(0,0,1000,1000);
    ctx.translate(500,500);
    ctx.globalCompositeOperation = "lighter";
    function glow(x,y,r,color,alpha) {
      const halo=ctx.createRadialGradient(x,y,0,x,y,r);
      halo.addColorStop(0,color);
      halo.addColorStop(.24,color+"56");
      halo.addColorStop(1,color+"00");
      ctx.fillStyle=halo;
      ctx.globalAlpha=alpha;
      ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    function star(x,y,r,alpha,color) {
      ctx.globalAlpha=alpha;
      ctx.fillStyle=color;
      ctx.fillRect(x-r/2,y-r/2,r,r);
    }
    function flare(x,y,r,color) {
      glow(x,y,r,color,.6);
      glow(x,y,r*.25,color,.78);
      star(x,y,r*.09,1,"#fff9e7");
      for (let j=0;j<25;j++){
        const u=(j-12)/12;
        const brightness=.52*pow(1-Math.abs(u),2);
        star(x+r*.74*u,y,r*.025,brightness,color);
        star(x,y+r*.38*u,r*.025,brightness,color);
      }
    }
    glow(0,0,490,ice,.09);
    for(let i=0;i<2600;i++) {
      const a=tau*rnd(),r=180+310*rnd();
      star(r*cos(a),r*sin(a),.8+1.8*rnd(),rnd()*.45*(1-r/510),ice);
    }
    if (orbitCount) {
      // The selected orbit is distinguished by focus and hue, not a percentage.
      for(let k=0;k<orbitCount;k++){
        const bright=k===active;
        const tilt=k*pi/orbitCount+.48;
        const axis=216+21*k;
        const color=bright?gold:ice;
        ctx.save();ctx.rotate(tilt);
        for(let j=0;j<50;j++){
          const w=(j-25)*.92;
          ctx.strokeStyle=color;
          ctx.globalAlpha=(bright ? .24:.115)*(.4+.6*rnd());
          ctx.lineWidth=j===25?2:.68;
          ctx.beginPath();
          for(let m=0;m<=360;m++) {
            const a=tau*m/360;
            const x=(410+w*sin(a*2+k))*cos(a);
            const y=(axis+w*cos(a*2+k))*sin(a);
            ctx.lineTo(x,y);
          }
          ctx.stroke();
        }
        for(let j=0;j<3700;j++){
          const a=tau*rnd();
          const w=(rnd()-.5)*pow(rnd(),2)*128;
          star((410+w)*cos(a),(axis+w)*sin(a),1+rnd()*2.2,rnd()*(bright ? .83:.4),color);
        }
        const sign=k%2?-1:1;
        flare(sign*410,0,bright?86:44,color);
        ctx.restore();
      }
    } else {
      // Fine radial rays catch light along two opposed arcs. Leave the middle
      // dark to make the user's rank the most legible part of the frame.
      for(let i=0;i<1090;i++){
        const a=tau*i/1090;
        const intensity=pow(.5+.5*cos(2*a+1.3),3);
        const len=4+pow(rnd(),3)*(20+intensity*112);
        const r=313+9*sin(a*5)+15*sin(a*2+1);
        ctx.beginPath();
        ctx.moveTo(r*cos(a),r*sin(a));
        ctx.lineTo((r+len)*cos(a),(r+len)*sin(a));
        ctx.lineWidth=.75+rnd();
        ctx.strokeStyle=sin(a-.24)<0?gold:ice;
        ctx.globalAlpha=.09+rnd()*.45;
        ctx.stroke();
      }
      for(let i=0;i<80;i++){
        const v=i/79;
        ctx.strokeStyle=v<.55?gold:ice;
        ctx.lineWidth=.73;
        ctx.globalAlpha=.06+.15*rnd();
        ctx.beginPath();
        for(let j=0;j<=560;j++){
          const a=j/560*tau;
          const r=315+43*sin(3*a+4*v)+21*cos(5*a-2*v)+14*sin(7*a+v);
          ctx.lineTo(r*cos(a),r*sin(a));
        }
        ctx.stroke();
      }
      for(let j=0;j<20500;j++){
        const a=tau*rnd();
        const r=319+17*sin(a*2+1)+(rnd()-.5)*(28+210*pow(rnd(),3));
        star(r*cos(a),r*sin(a),.9+1.8*rnd(),.15+.7*rnd(),sin(a-.24)<0?gold:ice);
      }
      flare(273,-196,74,gold);
      flare(-275,187,49,ice);
    }
    ctx.restore();
  }

  const sky = \`<canvas width="1000" height="1000" aria-hidden="true"></canvas><i class="cst-orbit" aria-hidden="true"></i>\`;
  if (kind==="devices") {
    const devices=(data.devices||[]).filter(device=>positive(device.tokens));
    if (!devices.length) return;
    const system=name=>{
      const key=String(name||"").toLowerCase();
      const labels={macos:"macOS",darwin:"macOS",mac:"macOS",windows:"Windows",win32:"Windows",win:"Windows",
        linux:"Linux",freebsd:"FreeBSD",android:"Android",ios:"iOS",ipados:"iPadOS",web:"Web",wsl:"WSL"};
      return Object.hasOwn(labels,key)?labels[key]:tr("panels.unknownDevice");
    };
    const count=devices.length;
    const shared=(data.account_sources||[]).filter(s=>positive(s.tokens));
    const caption=shared.map(s=>\`<span>\${sourceName(s.source)} \${compact(s.tokens)}</span>\`).join(" · ");
    const limit=4;
    host.innerHTML=\`<section class="cst cst-devices\${motion}"><div class="cst-layout">
      <div class="cst-copy">
        \${heading(tr("panels.deviceTitle"))}
        <h1 class="number"><span class="digits">\${count}</span><small>\${count===1?tr("panels.device"):tr("panels.devices")}</small></h1>
        <div class="cst-device-list"></div>
        \${count>limit?\`<div class="cst-pages"><button type="button" aria-label="\${tr("panels.previousDevices")}">‹</button><span></span><button type="button" aria-label="\${tr("panels.nextDevices")}">›</button></div>\`:""}
        <div class="cst-note">\${caption?\`\${tr("panels.accountLevel")} · \${caption}<br>\`:""}\${tr("panels.dedup")}</div>
      </div>
      <div class="cst-sky">\${sky}<div class="cst-core" aria-live="polite"></div></div>
    </div></section>\`;
    let page=0;
    const list=host.querySelector(".cst-device-list");
    const center=host.querySelector(".cst-core");
    const pages=host.querySelector(".cst-pages");
    const title=i=>\`\${system(devices[i].platform)} · \${pad(i+1)}\`;
    function renderGroup() {
      const start=page*limit;
      const group=devices.slice(start,start+limit);
      const largest=Math.max(...devices.map(d=>d.tokens));
      list.innerHTML=group.map(({tokens},i)=>\`<button type="button" title="\${pretty(tokens)} \${unitName}" class="cst-device">
        <span>\${title(start+i)}</span><i><b style="width:\${100*tokens/largest}%"></b></i><strong>\${compact(tokens)}</strong>
        </button>\`).join("");
      let selected=-1;
      const buttons=list.querySelectorAll("button");
      function pick(i) {
        if(i===selected)return;
        selected=i;
        buttons.forEach((node,n)=>node.setAttribute("aria-pressed",n===i));
        center.innerHTML=\`<small>\${title(start+i)}</small><b>\${compact(group[i].tokens)}</b><small class="cst-unit">\${unitName}</small>\`;
        if(!reduced) center.querySelector("b").animate(
          [{opacity:.15,translate:"0 5px"},{opacity:1,translate:"0 0"}],
          {duration:330,easing:"ease-out"});
        illuminate(host.querySelector("canvas"),group.length,i);
      }
      buttons.forEach((node,i)=>{node.onpointerenter=node.onfocus=node.onclick=()=>pick(i);});
      pick(0);
      if(pages){
        const [back,next]=pages.querySelectorAll("button");
        back.disabled=page===0;
        next.disabled=start+limit>=count;
        pages.querySelector("span").textContent=\`\${page+1} / \${Math.ceil(count/limit)}\`;
        back.onclick=()=>{page--;renderGroup();};
        next.onclick=()=>{page++;renderGroup();};
      }
    }
    renderGroup();
    return;
  }

  const {rank,total_entries:total,my_tokens:mine,to,tools=[],peers=[]}=data.community;
  const ranked=positive(rank)&&positive(total)&&rank<=total;
  const crowd=tr("panels.ranked");
  const people=n=>countLabel(n,"user");
  const unit=tr("panels.totalTokens");
  const central=ranked?rank:positive(total)?total:null;
  const hero=central?pretty(central):"";
  const standing=ranked?tr("panels.myRank"):tr("panels.allTime");
  const subtitle=ranked?\`\${pretty(total)} \${crowd}\`:positive(total)?crowd:tr("panels.popular");
  const rows=peers.filter(peer=>positive(peer.rank)&&positive(peer.total_tokens)&&peer.rank!==rank).slice(0,3);
  const podium=rows.map(peer=>\`<div class="cst-peer">
    <span>\${"#"+pad(peer.rank)}</span><span class="cst-mask">***</span>
    <b title="\${pretty(peer.total_tokens)} \${unitName}">\${compact(peer.total_tokens)}</b></div>\`).join("");
  const list=tools.filter(tool=>positive(tool.tokens)&&positive(tool.users)).slice(0,3);
  const standingPercent=ranked?Math.ceil(100*rank/total):null;
  const headline=ranked && standingPercent<=10
    ? tr("panels.top",{percent:percentage(standingPercent/100,0)})
    : ranked?tr("panels.rankedTitle"):tr("panels.skyTitle");
  const date = new Date(to+"T00:00:00Z").toLocaleDateString(lang,{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"});
  const lead=list[0];
  host.innerHTML=\`<section class="cst cst-community\${motion}"><div class="cst-layout">
    <div class="cst-sky">\${sky}
      <div class="cst-core">
        \${central?\`<small>\${standing}</small>
        <h1 class="cst-rank" style="--len:\${hero.length+(ranked?1:0)}">\${ranked?"<em>#</em>":""}<span class="digits">\${hero}</span></h1>\`:""}
        \${!central&&lead?\`<small>\${sourceName(lead.source)}</small><b>\${compact(lead.tokens)}</b><small class="cst-unit">\${unitName}</small>\`:\`<small>\${subtitle}</small>\`}
        \${ranked&&positive(mine)?\`<div class="cst-mine">\${compact(mine)} \${unitName}</div>\`:""}
      </div>
    </div>
    <div class="cst-copy\${podium&&list.length?"":" cst-single"}">
      \${heading(central?tr("panels.allTime"):tr("panels.allTimeUsage"))}
      <div class="cst-title">\${headline}</div>
      <div class="cst-date">\${tr("panels.asOf",{date})}</div>
      \${podium?\`<div class="cst-group">
        <div class="cst-meta">\${tr("panels.topRanks")}<span>\${unit}</span></div>\${podium}
      </div>\`:""}
      \${list.length?\`<div class="cst-group">
        <button type="button" class="cst-toggle" aria-pressed="false">
          <span>\${tr("panels.popular")}</span><span class="cst-mode"></span>
        </button>
        \${list.map(tool=>\`<div class="cst-tool">
          <span>\${mark(tool.source)}\${sourceName(tool.source)}</span><i><b></b></i><strong></strong>
        </div>\`).join("")}
      </div>\`:""}
    </div>
  </div></section>\`;
  illuminate(host.querySelector("canvas"),0,0);
  if(list.length) {
    const control=host.querySelector(".cst-toggle");
    let showUsers=false;
    function drawBars() {
      const key=showUsers?"users":"tokens";
      const largest=Math.max(...list.map(item=>item[key]));
      control.setAttribute("aria-pressed",showUsers);
      control.title=showUsers?tr("panels.toggleUsage"):tr("panels.toggleUsers");
      control.setAttribute("aria-label",control.title);
      control.querySelector(".cst-mode").textContent=(showUsers?tr("panels.users"):tr("panels.usage"))+" ⇄";
      host.querySelectorAll(".cst-tool").forEach((row,i)=>{
        const value=list[i][key];
        row.querySelector("b").style.width=100*value/largest+"%";
        row.querySelector("strong").textContent=showUsers?pretty(value):compact(value);
        row.title=people(list[i].users)+" · "+pretty(list[i].tokens)+" "+unitName;
      });
    }
    control.onclick=()=>{showUsers=!showUsers;drawBars();};
    drawBars();
  }
}

// Both offline prints use the same paper, masthead, metrics and signature.
function posterSheet({ data, lang, handle, bolt }, award) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext("2d");
  const eastAsian = /^(zh|ja|ko)/.test(lang);
  const ivory = "#f5f2e9";
  const gold = "#e4c394";
  const soft = "#b3bbc6";
  const localSerif = { ja: '"Hiragino Mincho ProN", "Yu Mincho"', ko: '"AppleMyungjo", Batang',
    "zh-TW": '"Songti TC", "PMingLiU"' }[lang] || '"Songti SC", SimSun';
  const serif = \`Baskerville, "Times New Roman", \${localSerif}, serif\`;
  const mono = '"SF Mono", Menlo, Consolas, monospace';
  const sans = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const left = 72, right = canvas.width - left;
  // Fit a longer translation uniformly, keeping the glyph proportions intact.
  function fit(text, width, size, family) {
    ctx.font = \`\${size}px \${family}\`;
    const measured = ctx.measureText(text).width;
    if (measured > width) ctx.font = \`\${Math.floor(size * width / measured)}px \${family}\`;
  }

  ctx.fillStyle = "#06080c";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const centerY = award ? 510 : 741;
  const halo = ctx.createRadialGradient(600, centerY, 0, 600, centerY, 540);
  halo.addColorStop(0, award ? "rgba(236,183,97,.3)" : "rgba(140,190,229,.16)");
  halo.addColorStop(0.66, "rgba(91,145,202,.06)");
  halo.addColorStop(1, "rgba(91,145,202,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Only read the local mark's geometry. No image or font requests during export.
  const svg = new DOMParser().parseFromString(bolt, "image/svg+xml").documentElement;
  const box = svg.viewBox.baseVal;
  ctx.save();
  ctx.fillStyle = ivory;
  ctx.translate(left - 2, 59);
  ctx.scale(42 / box.height, 42 / box.height);
  ctx.translate(-box.x, -box.y);
  ctx.fill(new Path2D(svg.querySelector("path").getAttribute("d")));
  ctx.restore();
  ctx.fillStyle = ivory;
  ctx.font = \`600 32px \${sans}\`;
  ctx.fillText("TokenTracker", left + 48, 91);
  ctx.textAlign = "right";
  ctx.fillStyle = gold;
  ctx.font = \`26px \${eastAsian ? sans : mono}\`;
  ctx.letterSpacing = "2px";
  const edition = tr(award ? "award.edition" : data.scope==="shared" ? "guest.title" : "award.year").toLocaleUpperCase(lang);
  ctx.fillText(\`\${data.year}  /  \${edition}\`, right, 89, 700);

  function finish(stats) {
    ctx.textAlign = "left";
    stats.forEach(([x, label, value], i) => {
      const width = (stats[i + 1] ? stats[i + 1][0] - 30 : right) - x;
      ctx.letterSpacing = "0px";
      ctx.fillStyle = ivory;
      fit(value, width, 76, serif);
      ctx.fillText(value, x, 1287, width);
      ctx.fillStyle = soft;
      ctx.letterSpacing = eastAsian ? "1px" : "0px";
      fit(label, width, 24, sans);
      ctx.fillText(label, x, 1338, width);
    });

    ctx.fillStyle = "#313a44";
    ctx.fillRect(left, 1387, right - left, 1);
    ctx.letterSpacing = "0px";
    const name = Array.from((handle || "").trim().replace(/^@/, ""));
    const board = data.community;
    if (board?.rank) {
      const rank = tr("award.rank").toLocaleUpperCase(lang) + "   #" + pretty(board.rank);
      ctx.fillStyle = gold;
      ctx.font = \`600 28px \${sans}\`;
      ctx.fillText(rank, left, 1431, 370);
      ctx.font = \`21px \${sans}\`;
      ctx.fillStyle = soft;
      const date = new Date(board.to + "T00:00:00Z").toLocaleDateString(lang, {
        year:"numeric", month:"short", day:"numeric", timeZone:"UTC",
      });
      ctx.fillText(date, left, 1466, 370);
    }
    if (name.length) {
      const before = name.length;
      const maxWidth = board?.rank ? 280 : 600;
      ctx.font = \`23px \${mono}\`;
      ctx.fillStyle = gold;
      while (name.length && ctx.measureText("@" + name.join("") + "…").width > maxWidth) name.pop();
      ctx.fillText("@" + name.join("") + (name.length < before ? "…" : ""), board?.rank ? left+392 : left, 1449);
    }
    const signatureX = name.length || board?.rank ? right : 600;
    ctx.textAlign = name.length || board?.rank ? "right" : "center";
    ctx.fillStyle = ivory;
    ctx.font = \`24px \${mono}\`;
    ctx.fillText("www.tokentracker.cc", signatureX, 1431);
    ctx.fillStyle = soft;
    fit(tr("award.brand"), 345, 21, sans);
    ctx.fillText(tr("award.brand"), signatureX, 1466, 345);
    // Chrome defers PNG encoding on a still page. Keep frame callbacks active
    // only during encoding, without moving the artwork in reduced-motion mode.
    let frame;
    function tick() { frame = requestAnimationFrame(tick); }
    tick();
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("PNG export failed")), "image/png");
    }).finally(() => cancelAnimationFrame(frame));
  }
  return { ctx, eastAsian, centerY, ivory, gold, soft, serif, mono, sans, left, right, fit, finish };
}

async function makePoster({ data, lang, handle, bolt, paint }) {
  const { ctx, centerY, ivory, gold, soft, serif, mono, left, finish } =
    posterSheet({ data, lang, handle, bolt }, false);
  const { tokens, conversations, active_days, sources, models } = data.totals;
  ctx.textAlign = "left";
  ctx.fillStyle = ivory;
  ctx.letterSpacing = "0px";
  const unitFont = \`italic 60px \${serif}\`;
  ctx.font = unitFont;
  const unit = tr("award.unit");
  const unitWidth = ctx.measureText(unit).width;
  ctx.letterSpacing = "-6px";
  ctx.font = \`168px \${serif}\`;
  const total = compact(tokens);
  const width = Math.min(780, ctx.measureText(total).width);
  const start = (ctx.canvas.width - width - 26 - unitWidth) / 2;
  ctx.fillText(total, start, 257, width);
  ctx.font = unitFont;
  ctx.letterSpacing = "0px";
  ctx.fillText(unit, start + width + 26, 253);

  // Match the opening dial: one mark per day, December at twelve o'clock.
  ctx.save();
  ctx.translate(600, centerY);
  paint(ctx, -351, -384, 748);
  const peak = Math.max(1, ...data.monthly);
  const maximum = Math.max(1, ...data.daily);
  const months = new Intl.DateTimeFormat(lang, { month: "short", timeZone:"UTC" });
  ctx.textAlign = "center";
  let day = 0;
  data.monthly.forEach((amount, i) => {
    const angle = (i + 1) * Math.PI / 6;
    const count = new Date(Date.UTC(data.year, i + 1, 0)).getUTCDate();
    const color = amount === peak ? gold : "#9dc9f1";
    ctx.save();
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.arc(0, 0, 346, -Math.PI / 2 - .25, -Math.PI / 2 + .25);
    ctx.strokeStyle = color;
    ctx.globalAlpha = .48;
    ctx.stroke();
    ctx.fillStyle = color;
    for (let j = 0; j < count; j++) {
      const strength = Math.sqrt(data.daily[day++] / maximum);
      ctx.save();
      ctx.rotate(((j + .5) / count - .5) * Math.PI / 6);
      ctx.globalAlpha = strength ? 0.5 + 0.5 * strength : 0.18;
      ctx.fillRect(-1, -354, 2, -3 - 37 * strength);
      ctx.restore();
    }
    ctx.restore();
    const x = Math.sin(angle) * 472;
    const y = -Math.cos(angle) * 432;
    ctx.font = \`20px \${mono}\`;
    ctx.fillStyle = amount === peak ? gold : soft;
    ctx.fillText(months.format(new Date(Date.UTC(data.year,i,1))).toLocaleUpperCase(lang), x, y - 6, 120);
    ctx.font = \`24px \${mono}\`;
    ctx.fillStyle = amount === peak ? gold : ivory;
    ctx.fillText(compact(amount), x, y + 24);
  });
  ctx.restore();

  return finish([
    [left, tr("award.chats"), pretty(conversations)],
    [390, tr("award.active"), pretty(active_days)],
    [603, tr("award.streak"), pretty(data.longest_streak.days)],
    [828, tr("award.tools"), pretty(sources)],
    [998, tr("award.models"), pretty(models)],
  ]);
}

// Keep the figures below the inscription distinct from the achievement itself.
function awardStats(data) {
  const { tokens, conversations, active_days, models, sources } = data.totals;
  const id = data.persona.id;
  return [
    id !== "token_titan" && [tr("award.total"), compact(tokens)],
    [tr("award.chats"), pretty(conversations)],
    !["frontier_explorer", "flow_crafter"].includes(id) && [tr("award.active"), pretty(active_days)],
    id !== "relentless_builder" && [tr("award.streak"), pretty(data.longest_streak.days)],
    id !== "frontier_explorer" && [tr("award.models"), pretty(models)],
    [tr("award.tools"), pretty(sources)],
  ].filter(Boolean);
}

async function makeAwardPoster({ data, lang, handle, bolt, paint, title, subtitle, reason }) {
  const { ctx, eastAsian, centerY, ivory, gold, soft, serif, mono, sans, left, right, fit, finish } =
    posterSheet({ data, lang, handle, bolt }, true);
  const span = right - left;
  ctx.save();
  paint(ctx, 180, centerY - 420, 840);
  ctx.restore();

  ctx.textAlign = "center";
  ctx.font = \`24px \${mono}\`;
  ctx.letterSpacing = "6px";
  ctx.fillStyle = gold;
  const inscription = subtitle.toLocaleUpperCase(lang);
  const offset = ctx.measureText(inscription).width / 2 + 35;
  ctx.fillText(inscription, 603, 944, span - 280);
  ctx.fillRect(600 - offset - 94, 935, 94, 1);
  ctx.fillRect(600 + offset, 935, 94, 1);

  ctx.fillStyle = ivory;
  ctx.letterSpacing = eastAsian ? "8px" : "-2px";
  fit(title, span, 132, serif);
  ctx.fillText(title, eastAsian ? 604 : 599, 1080, span);
  ctx.fillStyle = soft;
  ctx.letterSpacing = eastAsian ? "1px" : "0px";
  fit(reason, span, 33, sans);
  ctx.fillText(reason, 600, 1160, span);
  const stats = awardStats(data);
  return finish([left, 383, 692, 910].map((x, i) => [x, ...stats[i]]));
}

const audio = {
  ctx: null, master: null, enabled: false, timer: null, step: 0,
  chords: [
    [110.0, 164.81, 220.0, 293.66],
    [98.0, 146.83, 220.0, 246.94],
    [130.81, 196.0, 246.94, 329.63],
    [87.31, 130.81, 196.0, 261.63],
  ],
  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 920;
    this.master.connect(lp);
    lp.connect(this.ctx.destination);
  },
  start() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    this.enabled = true;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(0.14, now, 0.7);
    if (!this.timer) {
      this.pad();
      this.timer = setInterval(() => { if (this.enabled && !document.hidden) this.pad(); }, 5000);
    }
    updateChrome();
  },
  stop() {
    this.enabled = false;
    clearInterval(this.timer);
    this.timer = null;
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.3);
    }
    updateChrome();
  },
  toggle() { this.enabled ? this.stop() : this.start(); },
  pad() {
    if (!this.ctx || !this.enabled) return;
    const ch = this.chords[this.step++ % this.chords.length];
    const now = this.ctx.currentTime;
    ch.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(idx === 0 ? 0.24 : 0.09, now + 1.6);
      g.gain.exponentialRampToValueAtTime(0.0006, now + 5.2);
      osc.connect(g); g.connect(this.master);
      osc.start(now); osc.stop(now + 5.3);
    });
  },
  chime(i) {
    if (!this.ctx || !this.enabled) return;
    const scale = [220, 261.63, 293.66, 329.63, 392, 440, 523.25];
    const f = scale[i % scale.length];
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0005, now + 1.1);
    osc.connect(g); g.connect(this.master);
    osc.start(now); osc.stop(now + 1.15);
  },
};

const $ = (selector) => document.querySelector(selector);
const { data, handle, brands } = window.__TOKENTRACKER_WRAPPED__;
const shared = data.scope === "shared";
function signalAction(action) {
  if (window.parent !== window) window.parent.postMessage({ttWrapped:action}, "*");
}
const { year, totals, monthly, daily, hourly, weekday, peakHour, longest_streak } = data;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const play = '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M7 4.7c0-.8.85-1.2 1.53-.8l11 7.3q1 .8 0 1.6l-11 7.3c-.68.4-1.53 0-1.53-.8z"/></svg>';
const pause = '<svg viewBox="0 0 24 24"><path stroke-width="3.2" d="M8 5v14m8-14v14"/></svg>';
let updateCalendar, light = [0,0], targetLight = [0,0];
let medal;
const stage = $("#stage");
const art = $("#art");
const menu = $("#menu");
const extras = [];
if (data.devices.length > 1) extras.push("devices");
if (data.community) extras.push("community");
const chapters = [0, 1, 2, 3, 4, 5, ...extras, 6];
const hasHours = hourly.length === 24 && peakHour != null;
const elapsed = [0, 10, 12, 10, 10, 10, ...extras.map(() => 12), 0];
const last = elapsed.length - 1;
const names=()=>["start","scale","flow","calendar","rhythm","memory",...extras,"award"]
  .map(key=>tr("nav."+key));
const hasSculpture = () => ![2,3,"devices","community"].includes(chapters[scene]);
const clockLabel = pad(peakHour)+":00";
const zone = "UTC" + (data.tz ? (data.tz>0?"+":"−")+Math.floor(Math.abs(data.tz)/60)+(data.tz%60?":"+pad(Math.abs(data.tz%60)):"") : "");
const user = handle ? "@" + esc(handle.replace(/^@/,"")) : "";
let scene = window.__TOKENTRACKER_WRAPPED__.startAtAward ? last : Math.min(last, Number(/scene=(\\d+)/.exec(location.hash)?.[1] || 0));
let auto = false, time = 0, progress = 0, morph = 1;
let destination = scene, leaving = null, direction = 1;
let yaw = 0, pitch = 0, aimX = 0, aimY = 0;
let sculpture, frame, original;
let focused = false;

// Calendar dial. Each month gets an equal sector. Days occupy their actual
// fraction of that month, including February 29 when present.
function yearDial() {
  const r = 231;
  const maximum = Math.max(1,...daily);
  const peak = monthly.indexOf(Math.max(...monthly));
  const months = [], buttons = [];
  let cursor = 0;
  for(let i=0; i<12; i++){
    const degree = (i+1)*30;
    const theta = degree * Math.PI/180;
    const count = new Date(Date.UTC(year,i+1,0)).getUTCDate();
    let marks = "";
    for(let j=0; j<count; j++){
      const tokens = daily[cursor++];
      const length = 2 + 30 * Math.sqrt(tokens/maximum);
      const angle = (j+.5)/count*30-15;
      marks += \`<path transform="rotate(\${angle.toFixed(3)})" opacity="\${tokens?1:.17}" d="M0 -\${r}v-\${length.toFixed(2)}"/>\`;
    }
    months.push(\`<g data-sector="\${i}" transform="rotate(\${degree})">
        <path class="arc" d="M-56 -217A224 224 0 0 1 56 -217"/>
        <g class="day-bars" style="animation-delay:\${i*50}ms">\${marks}</g>
      </g>\`);
    const name = monthLabel(i,"long");
    buttons.push(\`<button class="month" data-month="\${i}" style="left:\${50+46.5*Math.sin(theta)}%;top:\${50-46.5*Math.cos(theta)}%" aria-label="\${name} · \${pretty(monthly[i])} \${tr("unit.tokens")}">\${pad(i+1)}</button>\`);
  }
  const dial=$("#calendar");
  dial.innerHTML = \`<svg viewBox="-300 -300 600 600" aria-hidden="true">
    <circle class="orbit" r="212"/>
    <circle class="orbit thin" r="266"/>
    <circle class="satellites" r="217"/>
    <g class="sweep"><path d="M-91 -191A212 212 0 0 1 0 -212"/><circle cx="0" cy="-212" r="2.7"/></g>
    \${months.join("")}</svg>
    \${buttons.join("")}
    <div id="month-value"></div>\`;
  const output=$("#month-value");
  const sectors=dial.querySelectorAll("[data-sector]");
  const nodes=dial.querySelectorAll(".month");
  let selected = -1, held = false, pinned = -1;
  function show(i){
    if (i===selected) return;
    selected=i;
    aimAt((i+1)/12);
    nodes.forEach((n,j)=>{
      n.classList.toggle("selected",j===i);
      sectors[j].classList.toggle("selected",j===i);
    });
    const label = monthLabel(i).toLocaleUpperCase(lang);
    const value = compact(monthly[i]);
    output.innerHTML=\`<span>\${label}\${i===peak ? " · "+tr("cover.peak") : ""}</span>
      <b>\${value}</b><small>\${tr("unit.tokens")}</small>\`;
    if(!reduced) output.animate(
      [{opacity:.22,translate:"0 4px"},{opacity:1,translate:"0 0"}],{duration:420,easing:"ease-out"});
  }
  show(peak);
  nodes.forEach((node,i)=>{
    node.onpointerenter = ev=>{if(ev.pointerType==="mouse"){held=true;show(i);}};
    node.onpointerleave = ()=>{held=false;if(pinned!==-1)show(pinned);};
    node.onfocus = ()=>{held=true;show(i);};
    node.onblur = ()=>{held=false;};
    node.onclick = ()=>{
      pinned = pinned===i ? -1 : i;
      held=false;
      nodes.forEach((button,j)=>button.setAttribute("aria-pressed",j===pinned));
      show(i);
    };
  });
  let since=0;
  return (delta)=>{
    if (held || pinned!==-1) {since=0;return;}
    since+=delta;
    if(since>3.65) {
      since=0;
      show((selected+1)%12);
    }
  };
}

// Move each glyph through its own short numeric strip. Layout and the final
// accessible value stay fixed throughout the reveal.
function rollNumbers() {
  if(reduced) return;
  for(const node of stage.querySelectorAll(".digits, dd")) {
    const value=node.textContent;
    node.setAttribute("aria-label",value);
    const glyphs = Array.from(value,(char,i)=>{
      if(!/\\d/.test(char)) return document.createTextNode(char);
      const windowEl = document.createElement("span");
      windowEl.className="digit";
      windowEl.setAttribute("aria-hidden","true");
      const strip = document.createElement("span");
      const length=5+i%4;
      strip.dataset.roll=Array.from({length:length-1},(_,j)=>(+char+11+j-length)%10).join("\\n");
      strip.textContent=char;
      windowEl.appendChild(strip);
      strip.animate([{transform:"translateY(0)"},{transform:\`translateY(-\${100/length*(length-1)}%)\`}],
        {duration:675+i*46,delay:(node.tagName==="DD"?555:140)+i*32,easing:"cubic-bezier(.16,.78,.2,1)",fill:"both"});
      return windowEl;
    });
    node.replaceChildren(...glyphs);
  }
}

function hourDial() {
  const dial = $("#dial");
  dial.innerHTML = hourly.map((tokens,h)=>
    \`<span style="--hour:\${h}" class="\${peakHour===h?"gold":""}">
      <button data-hour="\${h}" aria-label="\${pad(h)}:00 · \${pretty(tokens)} \${tr("unit.tokens")}"><b>\${h%3===0||h===peakHour?pad(h):""}</b></button></span>\`
  ).join("")+'<div id="hour-value"></div>';
  const marks=dial.querySelectorAll("button");
  const output=$("#hour-value");
  let pinned=peakHour;
  function inspect(h) {
    aimAt(h/24);
    marks.forEach((mark,i)=>{
      mark.parentElement.classList.toggle("gold",i===h);
      mark.setAttribute("aria-pressed",i===pinned);
    });
    output.innerHTML=\`<span>\${pad(h)}:00</span><b>\${compact(hourly[h])}</b><small>\${tr("unit.tokens")}</small>\`;
  }
  marks.forEach((button,h)=>{
    button.onpointerenter=e=>{if(e.pointerType==="mouse")inspect(h);};
    button.onfocus=()=>inspect(h);
    button.onpointerleave=button.onblur=()=>inspect(pinned);
    button.onclick=()=>{ pinned=h;inspect(h);if(auto)toggle(); };
  });
  inspect(pinned);
}
function aimAt(turn) {
  const angle=turn*Math.PI*2;
  targetLight=[Math.sin(angle),Math.cos(angle)];
  if(reduced) {light=targetLight;requestFrame();}
}

function chapter(key) {
  return \`<div class="kicker"><span>\${pad(scene+1)}</span><i></i>\${tr(key)}</div>\`;
}
function figureTitle(value, unit) {
  return \`<h1 class="number\${String(value).length>6?" long":""}"><span class="digits">\${value}</span><small>\${unit}</small></h1>\`;
}
function metrics(entries) {
  return \`<dl>\${entries.map(([name,value])=>\`<div><dt>\${name}</dt><dd>\${value}</dd></div>\`).join("")}</dl>\`;
}
function histogram(series, labels) {
  const max = Math.max(1,...series);
  return \`<div class="chart">\${series.map((tokens,i)=>\`<button data-bar="\${i}" aria-label="\${labels[i]} · \${pretty(tokens)} \${tr("unit.tokens")}" class="\${max===tokens?"peak":""}">
    <span style="height:\${100*tokens/max}%;animation-delay:\${i*45}ms"></span><small>\${labels[i]}</small></button>\`).join("")}</div>
    <div id="readout"></div>\`;
}
function recordDate(index) {
  return new Date(Date.UTC(year,0,index+1)).toLocaleDateString(lang,
    {month:"long",day:"numeric",timeZone:"UTC"});
}

function buildScene() {
  const conversations = pretty(totals.conversations);
  const days = totals.active_days;
  const average = Math.round(totals.tokens / Math.max(1,days));
  const volume = compact(totals.tokens);
  const week = weekday.map((_,i)=>weekdayLabel(i,"short"));
  const stack = [countLabel(totals.sources,"tool"),countLabel(totals.models,"model")].join(" · ");
  const duration = elapsed.reduce((a,b)=>a+b,0);
  const timeLabel = \`\${pad(Math.floor(duration/60))}:\${pad(duration%60)}\`;
  const tokens = tr("unit.tokens");
  switch (chapters[scene]) {
    case 0: {
      const topTools=columns[0].filter(item=>item.key && Object.hasOwn(brands.sources,item.key)).slice(0,4);
      const marks=topTools.map(({key})=>\`<span class="mark" title="\${esc(label("source",key))}">\${brands.sources[key]}</span>\`).join("");
      const scope = shared ? "" : tr(data.scope==="account" ? "cover.account" : "cover.local");
      const scopeText = data.from && data.from!==year+"-01-01"
        ? scope+" · "+tr("cover.since",{date:esc(data.from)}) : scope;
      const rank = data.community?.rank;
      return \`<div class="kicker"><span>\${year}</span><i></i>\${tr(shared?"guest.title":"cover.title")}</div>
        <h1 class="total\${volume.length>6?" long":""}" title="\${pretty(totals.tokens)} \${tokens}"><span class="digits">\${volume}</span><small>\${tokens}</small></h1>
        \${scopeText ? \`<div class="scope-note">\${scopeText}</div>\` : ""}
        <div class="question">\${tr("cover.question")}</div>
        \${user ? \`<div class="handle">\${user}</div>\` : ""}
        \${metrics([[tr("cover.chats"),conversations],
                  [tr("cover.active"),days],
                  [tr("cover.streak"),longest_streak.days]])}
        <button id="stack">\${marks?\`<span class="marks">\${marks}</span>\`:""}
          <span>\${stack}</span>
          <svg viewBox="0 0 24 24"><path d="m6 18 12-12M6 6h12v12"/></svg>
        </button>
        <div class="launch"><button class="primary" id="btn-enter"><span>\${play}</span>\${tr(shared?"guest.play":"cover.enter")}<small>\${timeLabel}</small></button>
          \${shared ? \`<a class="make-own" href="\${homepage}wrapped" target="_blank" rel="noopener noreferrer">\${tr("guest.create")}<span aria-hidden="true">↗</span></a>\` : ""}
          \${rank ? \`<button id="rank-link"><span>\${tr("cover.rank")}</span><b>#\${pretty(rank)}</b></button>\` : ""}
        </div>\`;
    }
    case 1: {
      const peak=Math.max(...daily);
      const lines=[];
      if(totals.conversations) {
        const perDay=days>1 && totals.conversations>=days;
        const count=perDay ? Math.round(totals.conversations/days) : totals.conversations;
        lines.push(tr(perDay?"scale.daily":"scale.chats",{chats:\`<b>\${countLabel(count,"conversation")}</b>\`}));
      }
      if(peak && days>1) {
        lines.push(tr("scale.peak",{date:recordDate(daily.indexOf(peak)),amount:\`<b>\${compact(peak)}</b>\`}));
      }
      return chapter("scale.title") + figureTitle(compact(average),tokens) +
        (lines.length ? \`<p>\${lines.join("<br>")}</p>\` : "") +
        metrics([[tr("scale.total"),volume],
                 [tr("scale.average"),totals.conversations ? compact(Math.round(totals.tokens / totals.conversations)) : "∅"],
                 shared ? [tr("cover.peak"),compact(peak)] : [tr("scale.cost"),usd(totals.estimated_cost_usd)]]);
    }
    case 2:
      return \`<div class="flow-heading">\${chapter("nav.flow")}
        <h1>\${tr("flow.title")}</h1>
        <p>\${stack} · \${tr("flow.pick")}</p></div>
        <div class="flows"><div class="ports left"></div><svg id="rivers" aria-hidden="true"></svg><div class="ports right"></div></div>
        <div id="flow-detail"></div>\`;
    case "devices":
    case "community":
    case 3: return "";
    case 4: {
      const best=weekday.indexOf(Math.max(...weekday));
      const qty=hasHours?hourly[peakHour]:weekday[best];
      const share=\`<b>\${percentage(qty / Math.max(1,totals.tokens))}</b>\`;
      return chapter(hasHours?"rhythm.hour":"rhythm.week") +
        (hasHours ? figureTitle(clockLabel,shared?tr("guest.time"):zone) : \`<h1 class="weekday-title">\${weekdayLabel(best)}</h1>\`) +
        \`<p>\${tr(hasHours?"rhythm.hours":"rhythm.days",{share})}</p>\` + histogram(weekday,week);
    }
    case 5: {
      const line=tr(totals.cache_hit_ratio?"memory.line":"memory.none");
      const estimate=totals.cache_saved_usd>0 ? tr("memory.estimate",{savings:\`<b>\${usd(totals.cache_saved_usd)}</b>\`}) : "";
      return chapter("memory.title") + figureTitle(percentage(totals.cache_hit_ratio,2),tr("memory.input")) +
        \`<p>\${line}\${estimate ? "<br>"+estimate : ""}</p>\` +
        metrics([[tr("memory.output"),compact(totals.output_tokens)],
                 [tr("memory.reasoning"),compact(totals.reasoning_output_tokens)]]);
    }
    case 6: {
      const award=distinction(data,lang);
      return \`<div class="kicker"><span>\${year}</span><i></i>\${tr(shared?"award.subtitle":"end.title")}</div>
        <h1 class="award-name">\${esc(award.title)}</h1>
        \${user ? \`<div class="handle">\${user}</div>\` : ""}
        \${metrics(awardStats(data).slice(0,3))}
        <div class="actions">
          <button id="award-png">\${tr("share.badge")}</button>
          <button id="award-link" hidden>\${tr("link.menu")}</button>
          <button id="clean">\${tr("share.clean")}</button>
        </div>
        <aside class="invitation about-links">\${productLinks("tokentracker.cc")}</aside>\`;
    }
  }
}

const homepage = "https://www.tokentracker.cc/";
const repository = "https://github.com/xiufengsun/TokenTracker";
function productLinks(homeLabel=tr("about.start")) {
  const link=(url,label,title)=>\`<a href="\${url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" title="\${title}">
    \${label}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a>\`;
  const first=shared ? link(homepage+"wrapped",tr("guest.create"),tr("guest.create")) : link(homepage,homeLabel,tr("about.home"));
  return first + link(repository,"GitHub",tr("about.source"));
}
function openAbout() {
  setMenu(false);
  if(auto) toggle();
  const about=$("#about");
  $("#about-title").textContent=tr("about.title");
  $("#about-privacy").textContent=tr("about.privacy");
  $("#about-keep").textContent=tr("about.keep");
  about.querySelector(".about-links").innerHTML=productLinks();
  about.showModal();
}

// Only the signed-in dashboard installs these actions. A status check never publishes.
let openLinkModal = null;
let linkPending = false;
function installLinkDialog() {
  if (shared) return;
  const dialog=$("#link-dialog"), field=$("#link-url"), notice=$("#link-notice");
  const status=$("#link-status");
  const buttons=dialog.querySelectorAll(".link-actions button");
  const preview=$("#link-preview"), quick=$("#btn-quick-link");
  const shareErrorCodes = /^(unsupported_share_host|wrapped_account_changed|wrapped_share_unavailable|invalid_share_id|revoke_failed)$/;
  let returnFocusEl = null;
  function setPending(active, shortcut=false) {
    linkPending=active;
    if (!quick) return;
    if (shortcut && active) {
      quick.disabled=true;
      quick.setAttribute("aria-busy","true");
    } else if (!active) {
      quick.disabled=false;
      quick.removeAttribute("aria-busy");
    }
  }
  function errorSuffix(err) {
    if (Number.isInteger(err?.status) && err.status >= 400 && err.status < 600) return \` (HTTP \${err.status})\`;
    if (shareErrorCodes.test(err?.message || "")) return \` (\${err.message})\`;
    return "";
  }
  function show(actions,message="") {
    const confirming=actions.includes("confirm");
    field.hidden=!actions.includes("copy");
    preview.hidden=field.hidden;
    if (field.hidden) preview.removeAttribute("href");
    else preview.href=field.value;
    notice.textContent=tr(confirming?"link.confirmation":"link.notice");
    status.textContent=message;
    for (const button of buttons) {
      const action=button.id.slice(5);
      button.hidden=!actions.includes(action);
      button.textContent=tr("link."+action);
    }
  }
  function ready(message) {
    show(field.value ? ["copy","update","revoke"] : ["create"],message);
  }
  async function copyLink(url, shortcut=false) {
    try {
      await navigator.clipboard.writeText(url);
      signalAction("share_copy");
      if(shortcut) toast(tr("share.copied"));
      else status.textContent=tr("share.copied");
    } catch {
      if (!dialog.open) dialog.showModal();
      field.focus();
      field.select();
      status.textContent=tr("link.manual");
    }
  }
  async function request(action, shortcut=false) {
    if(linkPending) return;
    setPending(true, shortcut);
    show([],tr("link.wait"));
    try {
      const updating=action==="publish" && Boolean(field.value);
      const url=await window.wrappedLinks[action]();
      if(action==="publish") signalAction(updating?"share_update":"share_create");
      if(action==="revoke") signalAction("share_revoke");
      field.value=action==="revoke" ? "" : url || "";
      ready(action==="publish" ? tr("link.ready") : action==="revoke" ? tr("link.revoked") : "");
      if(shortcut && !url) {
        dialog.showModal();
        $("#link-create").focus();
      }
      if(shortcut && url) await copyLink(url,true);
      else if(action==="publish" && !updating) {
        if(dialog.open) await copyLink(url,false);
        else toast(tr("link.ready"));
      }
    } catch (err) {
      // A failed response does not imply that the mutation failed. Read back first.
      show(["retry"],tr("link.error")+errorSuffix(err));
      if(shortcut && !dialog.open) dialog.showModal();
      $("#link-retry").focus();
    } finally {
      setPending(false, shortcut);
    }
  }
  function openLinks(shortcut, opener=null) {
    if(!window.wrappedLinks || linkPending) return;
    returnFocusEl = opener || null;
    if(auto) toggle();
    setMenu(false);
    $("#link-title").textContent=tr("link.menu");
    $("#link-close").setAttribute("aria-label",tr("about.close"));
    field.setAttribute("aria-label",tr("link.menu"));
    preview.textContent=tr("link.preview");
    if(!shortcut) dialog.showModal();
    request("status",shortcut);
  }
  openLinkModal = openLinks;
  quick.onclick=()=>openLinks(true, quick);
  $("#btn-public-link").onclick=()=>openLinks(false, $("#btn-share"));
  $("#link-create").onclick=$("#link-update").onclick=()=>request("publish");
  $("#link-revoke").onclick=()=>{
    show(["cancel","confirm"]);
    $("#link-cancel").focus();
  };
  $("#link-cancel").onclick=()=>{ready();$("#link-copy").focus();};
  $("#link-confirm").onclick=()=>request("revoke");
  $("#link-retry").onclick=()=>request("status");
  field.onclick=()=>field.select();
  field.addEventListener("copy",()=>signalAction("share_copy"));
  $("#link-copy").onclick=()=>copyLink(field.value);
  $("#link-close").onclick=()=>{if(!linkPending) dialog.close();};
  dialog.addEventListener("cancel",event=>{if(linkPending) event.preventDefault();});
  dialog.onclose=()=>{
    const target = returnFocusEl?.isConnected ? returnFocusEl : $("#btn-share");
    returnFocusEl = null;
    target?.focus();
  };
}

// The SVG spans exactly the gap between the label columns. Endpoints are
// measured from the laid-out ports, never from the orbiting sculpture.
const tools = {claude:"Claude Code",codex:"Codex",cursor:"Cursor",antigravity:"Antigravity",kimi:"Kimi",opencode:"OpenCode",gemini:"Gemini",grok:"Grok",xai:"xAI"};
function label(type, key) {
  if (!key) return tr(type==="source"?"flow.tools":"flow.models");
  if (type==="source") return Object.hasOwn(tools,key) ? tools[key] : key;
  return key.replace(/^claude-(\\w+)-(\\d+)-(\\d+)$/i,(_,family,a,b)=>family[0].toUpperCase()+family.slice(1)+" "+a+"."+b)
            .replace(/^gpt-/i,"GPT-").replace(/^grok-/i,"Grok ").replace(/-astra$/," Astra");
}
function endpoints(type) {
  const map = new Map();
  for (const f of data.flows) map.set(f[type], (map.get(f[type])||0)+f.tokens);
  return Array.from(map, ([key,tokens])=>({key,tokens})).sort((a,b)=>!a.key?1:!b.key?-1:b.tokens-a.tokens);
}
const columns = [endpoints("source"), endpoints("model")];
let locked = null;
function highlight(node) {
  const selected = node || locked;
  focused = !!selected;
  if (!focused && auto) requestFrame();
  const id = selected?.dataset.id;
  const active = new Set();
  const connected = new Map();
  for (const edge of document.querySelectorAll("#rivers g")) {
    const match = !id || [edge.dataset.left,edge.dataset.right].includes(id);
    edge.classList.toggle("dim", !match);
    if (match) {
      active.add(edge.dataset.left);
      active.add(edge.dataset.right);
      const other = id === edge.dataset.left ? edge.dataset.right : edge.dataset.left;
      connected.set(other, (connected.get(other)||0)+Number(edge.dataset.tokens));
    }
  }
  for (const port of document.querySelectorAll(".port")) {
    port.classList.toggle("dim",!!id && !active.has(port.dataset.id));
    port.classList.toggle("traced",port===selected);
    port.setAttribute("aria-pressed",port===locked);
    const value = port.querySelector("small");
    const tokens = connected.get(port.dataset.id);
    if (!value.dataset.full) value.dataset.full = value.textContent;
    value.textContent = id && tokens ? compact(tokens)+" "+tr("unit.tokens") : value.dataset.full;
  }
  $("#flow-detail").textContent = selected?.title || \`\${tr("flow.total")}   \${pretty(totals.tokens)} \${tr("unit.tokens")}\`;
}
function buildFlow() {
  locked = null;
  ["source","model"].forEach((type,side)=>{
    const icons = side?brands.models:brands.sources;
    const rail = $(side?".right":".left");
    rail.innerHTML = columns[side].map(({key,tokens},i)=>{
      const mark = key && Object.hasOwn(icons,key) ? icons[key] : '<svg viewBox="0 0 20 20"><path d="M2 10h3m3 0h3m3 0h3" stroke="currentColor" stroke-width="2"/></svg>';
      const share = tokens/Math.max(1,totals.tokens);
      return \`<button data-id="\${side}-\${i}" class="port" title="\${esc(key||label(type,key))} · \${pretty(tokens)} \${tr("unit.tokens")}">
       <span class="emblem">\${mark}</span><span class="port-text"><strong>\${esc(label(type,key))}</strong>
       <small>\${compact(tokens)} · \${share<.001?"&lt;"+percentage(.001):percentage(share)}</small></span><i></i></button>\`;
    }).join("");
    rail.querySelectorAll(".port").forEach((node)=>{
      node.onpointerenter=(ev)=>{ if(ev.pointerType==="mouse") highlight(node); };
      node.onpointerleave=()=>highlight(null);
      node.onfocus=()=>highlight(node);
      node.onblur=()=>highlight(null);
      node.onclick=()=>{locked=locked===node?null:node; highlight(null);};
    });
  });
}
function drawFlow() {
  const svg = $("#rivers");
  if (!svg) return;
  const {top,width:w} = svg.getBoundingClientRect();
  const paths = data.flows.map((edge,i)=>{
    const points = columns.map((col,side)=>{
      const idx = col.findIndex(node=>node.key===edge[side?"model":"source"]);
      const id = side+"-"+idx;
      const r = $('[data-id="'+id+'"] i').getBoundingClientRect();
      return {id,y:r.top+r.height/2-top};
    });
    const [a,b] = points;
    const size = Math.sqrt(edge.tokens/Math.max(1,totals.tokens));
    const weight = (w>300?54:24)*size;
    const d = (spread)=>\`M0 \${a.y} C\${w*.43} \${a.y+spread},\${w*.57} \${b.y+spread},\${w} \${b.y}\`;
    const paths = Array.from({length:Math.ceil(2+size*28)},(_,n)=>{
      const spread = Math.sin(n*5.83)*weight;
      const path = d(spread);
      const base = \`<path d="\${path}" opacity=".\${n%3+2}" stroke-width=".85"/>\`;
      if(n%3) return base;
      return base + \`<path class="current" d="\${path}" pathLength="100" style="animation-delay:-\${n*.27+i*.4}s"/>\`;
    }).join("");
    return \`<g data-tokens="\${edge.tokens}" data-left="\${a.id}" data-right="\${b.id}" stroke="url(#strand)">
      \${paths}<path d="\${d(0)}" class="trail" pathLength="100" stroke-width="1.6" style="animation-delay:-\${i*.43}s"/></g>\`;
  });
  svg.innerHTML = \`<defs><linearGradient id="strand" gradientUnits="userSpaceOnUse" x1="0" x2="\${w}">
    <stop stop-color="#e4ba83"/><stop offset=".5" stop-color="#ece9d9"/><stop offset="1" stop-color="#94c6fb"/>
    </linearGradient></defs>\${paths.join("")}\`;
  highlight(null);
}

function showHistogram() {
  const cells=stage.querySelectorAll("[data-bar]");
  const labels=weekday.map((_,i)=>weekdayLabel(i));
  const read = i=>{
    cells.forEach((cell,index)=>cell.classList.toggle("peak",i===index));
    $("#readout").textContent = labels[i]+"   /   "+pretty(weekday[i])+" "+tr("unit.tokens");
  };
  read(weekday.indexOf(Math.max(...weekday)));
  cells.forEach((el,i)=>{ el.onpointerenter=el.onfocus=el.onclick=()=>read(i); });
}
function updateChrome() {
  const sound=$("#btn-audio");
  sound.setAttribute("aria-pressed",audio.enabled);
  const label=(el,text)=>{el.title=text;el.setAttribute("aria-label",text);};
  for (const button of [$("#btn-auto"),$("#touch-auto")]) {
    button.innerHTML=auto?pause:play;
    label(button,tr(auto?"nav.pause":"nav.play"));
  }
  $("#btn-prev").disabled=scene===0;
  $("#swipe-hint").hidden=scene===last;

  $("#btn-lang").value=lang;
  $(".language span").textContent=({en:"EN","zh-CN":"简","zh-TW":"繁",ja:"日",ko:"한",de:"DE",fr:"FR"})[lang];
  for (const [sel,key] of [
    ["#btn-audio",audio.enabled?"nav.mute":"nav.unmute"],["#btn-lang","nav.language"],
    ["#btn-prev","nav.prev"],["#btn-next",scene===last?"nav.replay":"nav.next"],
    ["#btn-quick-link","link.copy"],["#btn-share","share.menu"],["#years","nav.year"],["#swipe-hint","nav.swipe"],
    ["#app-back","nav.back"],["#brand","about.more"],["#about-close","about.close"],
  ]) label($(sel),tr(key));
  $("#rail").setAttribute("aria-label",tr("nav.chapters"));
  $("#btn-cmd").hidden=data.scope!=="local";
  $("#privacy").hidden=shared;
  for (const [sel,key] of [
    ["#btn-public-link","link.menu"],["#btn-sign-in-to-share","link.login"],
    ["#btn-quick-link span","link.copy"],["#btn-share span","share.menu"],["#btn-award","share.award"],["#btn-png","share.png"],
    ["#btn-html","share.html"],["#btn-copy","share.caption"],["#btn-cmd","share.cmd"],
    ["#app-awards","nav.shelf"],["#btn-about","about.more"],["#privacy","share.privacy"],
  ]) $(sel).textContent=tr(key);
}

// The captions come into focus independently of the moving canvas. Preserve
// the final layout while animating so measured flow endpoints never move.
function revealChapter() {
  if (reduced) return;
  const reveal=(el, delay, blur=9, dy=10, duration=680)=>{
    el.animate([
      {opacity:0,filter:\`blur(\${blur}px)\`,translate:\`0 \${direction*dy}px\`},
      {opacity:.8,filter:"blur(1.6px)",translate:\`0 \${direction*2}px\`,offset:.64},
      {opacity:1,filter:"blur(0)",translate:"0 0"},
    ],{duration,delay,fill:"backwards",easing:"cubic-bezier(.22,.68,.16,1)"});
  };
  const cue=(selector,start,step=0,blur,dy)=>{
    stage.querySelectorAll(selector).forEach((el,i)=>reveal(el,start+i*step,blur,dy));
  };
  cue(".kicker",0,0,6,6);
  cue(".number,.total,.cst-rank",100,0,12,14);
  for(const heading of stage.querySelectorAll(".award-name,.flow-heading h1")){
    const value=heading.textContent;
    heading.setAttribute("aria-label",value);
    const words=isEastAsian()?Array.from(value):value.split(/(\\s+)/);
    let index=0;
    heading.replaceChildren(...words.map(word=>{
      if(!word.trim()) return document.createTextNode(word);
      const span=document.createElement("span");
      span.className="letter";
      span.textContent=word;
      span.setAttribute("aria-hidden","true");
      reveal(span,90+index++*48,13,12,770);
      return span;
    }));
  }
  // Preserve embedded emphasis, punctuation and intentional line breaks.
  for(const paragraph of stage.querySelectorAll("p,.verse,.question")){
    const lines=[document.createElement("span")];
    for(const node of Array.from(paragraph.childNodes)){
      if(node.nodeName==="BR") lines.push(document.createElement("span"));
      else lines.at(-1).appendChild(node);
    }
    paragraph.replaceChildren(...lines);
    lines.forEach((line,i)=>{
      line.className="line";
      reveal(line,330+i*160,8,9,760);
    });
  }
  cue(".scope-note,.handle,.weekday-title",250,85,6,6);
  cue("dl>div,.run",570,80,6,8);
  cue("#stack,.primary,#rank-link,.make-own,.actions button",800,75,5,6);
  cue(".invitation",960,0,5,5);
  cue(".port-text",480,36,6,0);
  cue(".chart small",460,45,5,5);
  cue("#flow-detail,#readout,.moon-readout",850,0,5,0);
  reveal($("figcaption"),460,5,0);
  reveal($("#index span"),30,5,3,450);
}


function render() {
  focused=false;
  document.documentElement.lang=lang;
  $("#exhibit").dataset.scene=String(chapters[scene]);
  stage.innerHTML=buildScene();
  if(typeof chapters[scene]==="string"){
    buildConstellation({host:stage,data,lang,reduced,kind:chapters[scene],brands,index:scene+1});
  }
  targetLight=[0,0];
  if(reduced) light=targetLight;
  $("#calendar").replaceChildren();
  updateCalendar = null;
  if (scene===0) {
    $("#btn-enter").onclick=toggle;
    const rankLink=$("#rank-link");
    if(rankLink)rankLink.onclick=()=>navigate(chapters.indexOf("community"));
    $("#stack").onclick=()=>navigate(2);
    updateCalendar=yearDial();
  }
  if (scene===3) {
    buildYearGrid({host:stage,data,lang,reduced});
    const months=$(".moons");
    const hold=()=>{if(auto) toggle();};
    months.addEventListener("click",hold);
    months.addEventListener("keydown",hold);
  }
  rollNumbers();
  if (scene===2) buildFlow();
  if (scene===last) {
    getMedal();
    $("#award-png").onclick=saveAward;
    const awardLink=$("#award-link");
    if (awardLink) {
      awardLink.hidden=shared || !window.wrappedLinks;
      awardLink.onclick=()=>openLinkModal?.(false, awardLink);
    }
    $("#clean").title=tr("share.exit");
    $("#clean").onclick=(event)=>{
      event.stopPropagation();
      $("#exhibit").classList.add("clean");
      $("#toast").classList.remove("shown");
      repaint();
    };
  }
  $("#dial").replaceChildren();
  if(scene===4 && hasHours) hourDial();
  const labelKey = ["fig.months","fig.year",null,null,hasHours?"fig.hours":"fig.days","fig.cache"][chapters[scene]];
  const figureLabel = labelKey ? tr(labelKey) : "";
  $("figcaption").innerHTML=\`<i>\${tr("fig.label")} \${pad(scene+1)}</i><span>\${figureLabel}</span>\`;
  art.setAttribute("aria-label",figureLabel);
  if (scene===4) showHistogram();
  $("#index").innerHTML=\`<b>\${pad(scene+1)}</b> / \${pad(last+1)} <span>\${names()[scene]}</span>\`;
  $("#rail").innerHTML=names().map((name,i)=>
    \`<button class="\${i<scene?"past":i===scene?"here":""}" data-j="\${i}" aria-label="\${name}" aria-current="\${i===scene?"step":"false"}" title="\${name}"><i></i></button>\`
  ).join("");
  $("#rail").querySelectorAll("button").forEach((el,i)=>el.onclick=()=>navigate(i));
  updateChrome();
  repaint();
  revealChapter();
}

function navigate(next, playOn=false) {
  $("#exhibit").classList.remove("clean");
  destination=Math.max(0,Math.min(last,next));
  auto=playOn && destination!==last;
  if(leaving) return;
  if (reduced || scene===destination) return enterChapter();
  direction=destination>scene ? 1 : -1;
  leaving=stage.animate([
    {opacity:1,filter:"blur(0)",translate:"0 0"},
    {opacity:0,filter:"blur(5px)",translate:\`0 \${-direction*7}px\`},
  ],{duration:165,easing:"ease-in",fill:"forwards"});
  leaving.onfinish=enterChapter;
  requestFrame();
}
function enterChapter() {
  leaving?.cancel();
  leaving=null;
  const next=destination;
  if(next===last && scene!==last) signalAction("complete");
  if (scene!==next) {
    morph=reduced || !hasSculpture() || [2,3].includes(next) ? 1 : 0;
    audio.chime(next);
  }
  scene=next;
  focused=false;
  aimX=aimY=0;
  progress=0;
  if(hasSculpture()) sculpture.setScene(chapters[scene]);
  render();
}
function toggle() {
  if(leaving) return;
  if (!scene || scene===last) return navigate(1,true);
  auto=!auto;
  if(auto && scene===2) {locked=null;highlight(null);}
  updateChrome();
  requestFrame();
}
function setMenu(open) {
  menu.hidden=!open;
  $("#btn-share").setAttribute("aria-expanded",open);
  if (open && auto) toggle();
}
let toastTimer;
function toast(message) {
  const node=$("#toast");
  node.textContent=message;
  node.classList.add("shown");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>node.classList.remove("shown"),2600);
}
function download(blob, ext, prefix="wrapped") {
  const a = document.createElement("a");
  a.download="tokentracker-"+prefix+"-"+year+"."+ext;
  a.href = URL.createObjectURL(blob);
  document.body.appendChild(a);
  a.click();
  signalAction(ext==="html"?"html":prefix==="award"?"badge":"poster");
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  setMenu(false);
}
function getMedal() {
  if (!medal) medal=createMedal($("#medal"),data,brands.bolt);
  return medal;
}
async function saveAward() {
  try {
    await getMedal().ready;
    const blob=await makeAwardPoster({data,lang,handle,bolt:brands.bolt,paint:getMedal().paint,...distinction(data,lang)});
    download(blob,"png","award");
    toast(tr("share.badge_ready"));
  } catch { toast(tr("share.failed")); }
}
async function poster() {
  try {
    const blob=await makePoster({data, lang, handle, bolt:brands.bolt, paint:sculpture.paint});
    repaint();
    download(blob,"png");
    toast(tr("share.poster_ready")+" · 1200 × 1500");
  } catch { toast(tr("share.failed")); }
}
function saveHtml() {
  // Start with the pristine document. No transient SVG paths, dashboard year
  // options, open menu or playback state can leak into the shared version.
  const copy=original.cloneNode(true);
  copy.lang=document.documentElement.lang;
  copy.querySelector("script").textContent=copy.querySelector("script").textContent
     .replace(/,"lang":"[a-zA-Z-]+","handle":/,',"lang":"'+lang+'","handle":');
  copy.querySelector("script").textContent=copy.querySelector("script").textContent.replace(/,"startAtAward":true}/,',"startAtAward":false}');
  download(new Blob(["<!DOCTYPE html>\\n",copy.outerHTML],{type:"text/html;charset=utf-8"}),"html");
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast(tr("share.copied"));
  } catch {
    // The public viewer intentionally disallows browser prompts. Keep the
    // caption selectable even in a sandbox or with clipboard access denied.
    const dialog=document.createElement("dialog");
    dialog.setAttribute("aria-label",tr("share.text"));
    const field=document.createElement("textarea");
    field.readOnly=true;
    field.setAttribute("aria-label",tr("share.text"));
    field.value=text;
    const close=document.createElement("button");
    close.textContent=tr("about.close");
    close.onclick=()=>dialog.close();
    dialog.onclose=()=>{dialog.remove();$("#btn-share").focus();};
    dialog.append(field,close);
    document.body.appendChild(dialog);
    dialog.showModal();
    field.select();
  }
  setMenu(false);
}
function caption() {
  const achievement=distinction(data,lang).title;
  const stats=[
    countLabel(totals.active_days,"active day"),
    totals.conversations && countLabel(totals.conversations,"conversation"),
    \`\${compact(totals.tokens)} \${tr("unit.tokens")}\`,
    longest_streak.days>1 && tr("share.streak",{days:countLabel(longest_streak.days,"day")}),
    data.community?.rank && \`\${tr("cover.rank")} #\${pretty(data.community.rank)}\`,
  ].filter(Boolean).join(" · ");
  const title=shared ? [year,tr("award.edition"),achievement].join(" · ") : tr("share.my_badge",{year,title:achievement});
  return copy([title,stats,"",
    tr("about.title"),"TokenTracker · "+tr("about.short"),homepage,repository].join("\\n"));
}

function requestFrame() {
  if (!frame && !document.hidden) frame=requestAnimationFrame(animate);
}
function paint() {
  const still = reduced || scene===4;
  if (scene===last) medal.draw(time,yaw,pitch);
  if (hasSculpture()) sculpture.draw(time,morph,still?0:yaw+.095*Math.sin(time*.23),still?0:pitch+.07*Math.sin(time*.24),light);
  if (progress && !focused && auto) $("#rail .here").style.setProperty("--fill",100*progress+"%");
}
function repaint() {
  // Long word marks (notably German) should stay on one line on small screens.
  const title=stage.querySelector(".award-name");
  if (title) {
    title.style.removeProperty("font-size");
    if (title.clientWidth && title.scrollWidth > title.clientWidth) {
      const size=parseFloat(getComputedStyle(title).fontSize);
      title.style.fontSize=Math.floor(size*title.clientWidth/title.scrollWidth)+"px";
    }
  }
  sculpture.resize();
  drawFlow();
  paint();
  requestFrame();
}
let lastTime=0;
function animate(now) {
  frame=null;
  const delta=lastTime?(now-lastTime)/1000:0;
  lastTime=now;
  if (auto && !leaving && !focused && elapsed[scene]) {
    progress+=delta/elapsed[scene];
    if (progress>=1-(reduced?0:.165/elapsed[scene])) return navigate(scene+1,true);
  }
  if (!reduced) {
    if (updateCalendar) updateCalendar(delta);
    time+=Math.min(.12,delta);
    for (let i=0;i<2;i++) light[i]+=(targetLight[i]-light[i])*(1-Math.exp(-delta*5));
    morph=Math.min(1,morph+delta/1.35);
    yaw+=(aimX-yaw)*(1-Math.exp(-delta*5));
    pitch+=(aimY-pitch)*(1-Math.exp(-delta*5));
  }
  paint();
  if ((!reduced && hasSculpture() && (sculpture.animated || updateCalendar || scene===last)) || (auto && !focused)) requestFrame();
  else lastTime=0;
}

document.addEventListener("DOMContentLoaded",()=>{
  document.addEventListener("click",event=>{
    const link=event.target.closest("a");
    if(link?.href===repository) signalAction("github_click");
    if(shared && link?.href===homepage+"wrapped") signalAction("create_click");
  });
  original=document.documentElement.cloneNode(true);
  sculpture=createSculpture($("#sculpture"),data);
  if(hasSculpture()) sculpture.setScene(chapters[scene]);
  render();
  $("#btn-audio").onclick=()=>audio.toggle();
  $("#btn-auto").onclick=toggle;
  $("#btn-lang").onchange=event=>{
    const next=event.target.value;
    if(!locales.includes(next) || next===lang) return;
    lang=next;
    setMenu(false);
    render();
  };
  $("#touch-auto").onclick=toggle;
  installLinkDialog();
  $("#swipe-hint").onclick=()=>navigate(destination+1);
  $("#brand").onclick=$("#btn-about").onclick=openAbout;
  $("#about-close").onclick=()=>$("#about").close();
  $("#about").onclick=$("#link-dialog").onclick=event=>{
    if(event.target!==event.currentTarget) return;
    if(event.currentTarget.id==="link-dialog" && linkPending) return;
    const {top,bottom,left,right}=event.currentTarget.getBoundingClientRect();
    if(event.clientX<left || event.clientX>right || event.clientY<top || event.clientY>bottom) event.currentTarget.close();
  };
  $("#btn-prev").onclick=()=>navigate(destination-1);
  $("#btn-next").onclick=()=>navigate(destination===last?0:destination+1);
  $("#btn-share").onclick=()=>setMenu(menu.hidden);
  $("#btn-png").onclick=poster;
  $("#btn-award").onclick=saveAward;
  $("#btn-html").onclick=saveHtml;
  $("#btn-copy").onclick=caption;
  $("#btn-cmd").onclick=()=>copy("npx tokentracker-cli wrapped --html "+(data.scope==="account"?"--account":"--local"));
  document.addEventListener("click",e=>{
    if(!e.target.closest("#menu,#btn-share")) setMenu(false);
    if($("#exhibit").classList.contains("clean")) {
      $("#exhibit").classList.remove("clean");
      repaint();
    }
  });
  window.addEventListener("resize",repaint);
  document.addEventListener("visibilitychange",()=>{
    lastTime=0;
    if (document.hidden) {
      cancelAnimationFrame(frame);frame=null;
      if (audio.enabled) audio.ctx.suspend();
    } else {
      if (audio.enabled) audio.ctx.resume();
      repaint();
    }
  });
  window.addEventListener("keydown",e=>{
    if (e.defaultPrevented || $("dialog[open]")) return;
    if (e.key==="Escape") {
      if ($("#exhibit").classList.contains("clean")) { $("#exhibit").classList.remove("clean");repaint();return; }
      if (!menu.hidden) {setMenu(false);$("#btn-share").focus();}
      else if(scene===2){locked=null;highlight(null);}
      return;
    }
    if (e.target.matches("select,input") || e.metaKey || e.ctrlKey || e.altKey || !menu.hidden) return;
    if (["ArrowRight","PageDown"].includes(e.key)) navigate(destination+1);
    else if (["ArrowLeft","PageUp"].includes(e.key)) navigate(destination-1);
    else if (e.key===" " && !e.target.closest("button")) toggle();
    else if (e.key.toLowerCase()==="m") audio.toggle();
    else return;
    e.preventDefault();
  });
  let wheelLock=0;
  window.addEventListener("wheel",e=>{
    const now=performance.now();
    if (scene===3 && stage.scrollHeight>stage.clientHeight+1) return;
    if ($("dialog[open]") || !menu.hidden || document.documentElement.scrollHeight>innerHeight+1 || Math.abs(e.deltaY)<25 || now-wheelLock<800) return;
    wheelLock=now;
    navigate(scene+Math.sign(e.deltaY));
  },{passive:true});
  let touch;
  const main=$("main");
  main.addEventListener("touchstart",event=>{
    touch=event.touches.length===1 && menu.hidden ? event.touches[0] : null;
  },{passive:true});
  main.addEventListener("touchcancel",()=>{touch=null;},{passive:true});
  main.addEventListener("touchend",event=>{
    const start=touch;
    touch=null;
    if(!start || !menu.hidden || event.touches.length || window.visualViewport?.scale>1) return;
    const end=event.changedTouches[0];
    const dx=start.clientX-end.clientX, dy=start.clientY-end.clientY;
    const vertical=Math.abs(dy)>Math.abs(dx);
    const distance=vertical?dy:dx;
    if(Math.abs(distance)<48 || Math.abs(distance)<1.3*Math.abs(vertical?dx:dy)) return;
    if(vertical && document.documentElement.scrollHeight>innerHeight+1) return;
    // Treat a swipe starting on a calendar cell as navigation, never as a tap.
    if(event.cancelable) event.preventDefault();
    const direction=vertical && destination===0 ? 1 : Math.sign(distance);
    navigate(destination+direction);
  },{passive:false});

  art.onpointermove=e=>{
    if(e.pointerType==="touch" || reduced) return;
    const rect=art.getBoundingClientRect();
    aimX=((e.clientX-rect.left)/rect.width-.5)*(e.buttons?1.3:.46);
    aimY=((e.clientY-rect.top)/rect.height-.5)*(e.buttons ? .9 : .36);
  };
  art.onpointerleave=()=>{aimX=aimY=0;};
});
`})}}),Je=I({"wrapped-html.js"(g,s){var{formatCompact:B}=ke(),{normalizeWrappedLocale:o,wrappedLocales:x}=be(),r={...Ve(),...Ke(),...Object.fromEntries(Object.entries(Ee()).filter(([a])=>!/^award\.(?:reason|rule)\./.test(a)))},$={en:"English","zh-CN":"简体中文","zh-TW":"繁體中文",ja:"日本語",ko:"한국어",de:"Deutsch",fr:"Français"},{getWrappedBrands:v,brandNotice:l}=Ze(),{readFilmAssets:L,inlineEmblem:b}=Xe(),{styles:f,script:w}=L();function D(a){return JSON.stringify(a).replace(/</g,"\\u003c").replace(/>/g,"\\u003e").replace(/&/g,"\\u0026").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function i(a){const C=n=>Number.isSafeInteger(n)&&n>0?n:null,T=n=>typeof n=="string"&&/^[a-z0-9][\w-]{0,63}$/i.test(n),E=n=>/^\d{4}-\d{2}-\d{2}$/.test(n)?n:null,m=a.community,M=(m?.tools||[]).filter(n=>T(n.source)&&C(n.tokens)&&C(n.users)).slice(0,3).map(({source:n,tokens:d,users:k})=>({source:n,tokens:d,users:k}));if(a.scope==="shared"){const n=M.length&&E(m.to)?{period:"total",to:m.to,tools:M}:null;return{scope:"shared",devices:[],account_sources:[],community:n}}const c={darwin:"macOS",macintel:"macOS",macarm64:"macOS",osx:"macOS",mac:"macOS",macos:"macOS",ios:"iOS",win32:"Windows",win:"Windows",windows:"Windows",linux:"Linux",android:"Android",wsl:"WSL",freebsd:"FreeBSD"},_=(a.devices||[]).filter(n=>C(n.tokens)).map(n=>{const d=String(n.platform||"").toLowerCase();return{platform:Object.hasOwn(c,d)?c[d]:"Device",tokens:n.tokens}}),p=(a.account_sources||[]).filter(n=>["cursor","trae-cn"].includes(n.source)&&C(n.tokens)).map(({source:n,tokens:d})=>({source:n,tokens:d}));let u=null;if(m?.period==="total"&&E(m.to)){const n=C(m.rank)&&m.rank<=C(m.total_entries)?m.rank:null;(n||M.length)&&(u={period:"total",from:E(m.from),to:E(m.to),total_entries:C(m.total_entries),rank:n,my_tokens:n?C(m.my_tokens):null,peers:(m.peers||[]).filter(d=>C(d.rank)&&C(d.total_tokens)&&d.rank!==n).slice(0,3).map(({rank:d,total_tokens:k})=>({rank:d,total_tokens:k})),tools:M})}return{scope:a.scope==="account"?"account":"local",devices:_,account_sources:p,community:u,from:E(a.from),to:E(a.to)}}function z(a,C){const T=Number.isInteger(a.year)?a.year:new Date().getUTCFullYear(),E=Date.UTC(T,0,1),m=Array((Date.UTC(T+1,0,1)-E)/864e5).fill(0);for(const{day:p,tokens:u}of a.daily||[]){const n=(Date.parse(p)-E)/864e5;Number.isInteger(n)&&n>=0&&n<m.length&&(m[n]=u)}const M={};for(const p of["tokens","conversations","active_days","sources","models","output_tokens","reasoning_output_tokens","cache_hit_ratio","cache_saved_usd","estimated_cost_usd"])a.scope==="shared"&&p.endsWith("_usd")||(M[p]=a.totals?.[p]??(p.endsWith("_usd")?null:0));const c=(p,u)=>Array.from({length:u},(n,d)=>p?.[d]?.tokens||0),_=a.scope==="shared"?void 0:a.tz_offset_minutes||0;return{year:T,totals:M,daily:m,...i(a),asOf:new Date(Date.now()+(_||0)*6e4).toISOString().slice(0,10),monthly:c(a.monthly,12),weekday:c(a.weekday,7),hourly:a.hourly?.length===24?c(a.hourly,24):[],peakHour:a.peak_hour?.hour??null,tz:_,longest_streak:{days:a.longest_streak?.days||0,from:a.longest_streak?.from||null,to:a.longest_streak?.to||null},persona:{id:a.persona?.id,en:a.persona?.title_en,zh:a.persona?.title_zh,reasonEn:a.persona?.subtitle_en,reasonZh:a.persona?.subtitle_zh,reasons:a.persona?.reasons,order:a.persona?.order,tint:a.persona?.accent,emblem:C(a.persona?.id)},flows:(a.flows||[]).map(({source:p,model:u,tokens:n})=>({source:p?.split("@")[0]||null,model:u?.split("/").pop()||null,tokens:n}))}}function F(a,C={},T=b){const E=z(a||{},T),m=o(C.lang),M=E.scope!=="shared"&&typeof C.handle=="string"?C.handle.trim().slice(0,48):"",c=v(E),_=`TokenTracker Wrapped ${E.year} · ${B(E.totals.tokens)} tokens`;return`<!DOCTYPE html>
<html lang="${m}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="dark">
<title>${_}</title>
<meta property="og:title" content="${_}">
<!-- ${l} -->
<style>${f}</style>
</head>
<body>
<div id="exhibit">
  <header>
    <div class="wordmark">
      <button id="app-back" hidden><svg viewBox="0 0 24 24"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>
      <button id="brand" aria-haspopup="dialog"><span class="bolt">${c.bolt}</span><span class="brand-name">TokenTracker</span></button>
      <span class="edition">Wrapped</span><select hidden id="years"></select>
    </div>
    <div class="tools">
      <button id="btn-audio"><svg viewBox="0 0 24 24"><path d="M3 10v4"/><path d="M7.5 6v12"/><path d="M12 3v18"/><path d="M16.5 7v10"/><path d="M21 10v4"/></svg></button>
      <button id="touch-auto" type="button"></button>
      <label class="language">
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
        <span aria-hidden="true"></span>
        <select id="btn-lang">${x.map(p=>`<option value="${p}" lang="${p}">${$[p]}</option>`).join("")}</select>
      </label>
      <button id="btn-quick-link" hidden aria-haspopup="dialog" aria-controls="link-dialog">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 15l6-6m-4-3 2-2a5 5 0 0 1 7 7l-3 3m-4 4-2 2a5 5 0 0 1-7-7l3-3"/></svg><span></span>
      </button>
      <button id="btn-share" aria-expanded="false" aria-controls="menu">
        <svg viewBox="0 0 24 24"><path d="M12 15V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"/></svg><span></span>
      </button>
      <div id="menu" hidden>
        <button id="btn-public-link" hidden aria-haspopup="dialog" aria-controls="link-dialog"></button>
        <button id="btn-sign-in-to-share" hidden></button>
        <button id="btn-png"></button>
        <button id="btn-award"></button>
        <button id="btn-html"></button>
        <button id="btn-copy"></button>
        <button id="btn-cmd"></button>
        <button id="app-awards" hidden></button>
        <button id="btn-about" aria-haspopup="dialog"></button>
        <p id="privacy"></p>
      </div>
    </div>
  </header>
  <main>
    <figure id="art">
      <canvas id="sculpture" aria-hidden="true"></canvas>
      <div id="dial"></div>
      <div id="calendar"></div>
      <div id="medal"></div>
      <figcaption></figcaption>
    </figure>
    <article id="stage" aria-live="polite"></article>
  </main>
  <footer>
    <button id="swipe-hint" type="button">
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 15 7-6 7 6"/></svg>
    </button>
    <button id="btn-auto"></button>
    <div id="index"></div>
    <nav id="rail"></nav>
    <div id="arrows">
      <button id="btn-prev"><svg viewBox="0 0 24 24"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button>
      <button id="btn-next"><svg viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button>
    </div>
  </footer>
</div>
<dialog id="link-dialog" aria-labelledby="link-title" aria-describedby="link-notice">
  <button id="link-close" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
  <div class="about-sign"><span class="bolt">${c.bolt}</span>TokenTracker<small>${E.year}</small></div>
  <h2 id="link-title"></h2>
  <p id="link-notice"></p>
  <div class="link-field">
    <input id="link-url" type="url" dir="ltr" readonly hidden />
    <a id="link-preview" hidden target="_blank" rel="noopener noreferrer"></a>
  </div>
  <p id="link-status" role="status"></p>
  <div class="link-actions">
    <button id="link-create" hidden></button>
    <button id="link-copy" hidden></button>
    <button id="link-update" hidden></button>
    <button id="link-revoke" hidden></button>
    <button id="link-confirm" hidden></button>
    <button id="link-cancel" hidden></button>
    <button id="link-retry" hidden></button>
  </div>
</dialog>
<dialog id="about" aria-labelledby="about-title">
  <button id="about-close" type="button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg></button>
  <div class="about-sign"><span class="bolt">${c.bolt}</span>TokenTracker<small>MIT</small></div>
  <h2 id="about-title"></h2>
  <div class="horizon" aria-hidden="true">
    <svg viewBox="0 0 310 26">
      <path d="M0 13h310" stroke="currentColor" opacity=".26"/>
      ${Array.from({length:21},(p,u)=>{const n=u%10===0?10:u%5===0?6:3;return`<path stroke="currentColor" opacity="${u%10===0?1:.48}" d="M${u*15.5} ${13-n}v${n*2}"/>`}).join("")}
      <circle class="horizon-spark" r="2.3" cy="13" fill="currentColor"/>
    </svg>
    <div class="horizon-labels"><span>${E.year}</span><span>${E.year+10}</span><span>${E.year+20}</span></div>
  </div>
  <p id="about-privacy"></p>
  <p id="about-keep"></p>
  <div class="about-links"></div>
</dialog>
<div id="toast" role="status"></div>
<script>
window.__TOKENTRACKER_WRAPPED__ = ${D({data:E,lang:m,handle:M,brands:c,startAtAward:!!C.startAtAward})};
<\/script>
<script>
(function() {
"use strict";
const locales = ${D(x)};
const messages = ${D(r)};
${w}
})();
<\/script>
</body>
</html>`}s.exports={renderWrappedHtml:F,serializeForScript:D}}}),Qe=ve(Ge()),en=ve(Je()),sn=Qe.aggregateAccountWrapped,nn=en.renderWrappedHtml;const tn=[{id:"token_titan",title_en:"Light Voyager",title_zh:"光年旅人",order:8,accent:"#edb96e",emblem:{path:"token_titan.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Light Voyager","zh-CN":"光年旅人","zh-TW":"光年旅人",ja:"光年の旅人",ko:"빛의 여행자",de:"Lichtreisender",fr:"Voyageur stellaire"},rules:{en:"Use at least 50 billion tokens in a year.","zh-CN":"全年用量至少 500 亿 Tokens。","zh-TW":"全年用量至少 500 億個 Token。",ja:"年間で 500 億トークン以上を使用。",ko:"한 해에 토큰 500억 개 이상 사용.",de:"Nutze mindestens 50 Milliarden Tokens im Jahr.",fr:"Utilise au moins 50 milliards de tokens sur l’année."},rule_zh:"全年用量至少 500 亿 Tokens。",rule_en:"Use at least 50 billion tokens in a year."},{id:"night_architect",title_en:"Midnight Architect",title_zh:"长夜建筑师",order:5,accent:"#bd9eff",emblem:{path:"night_architect.webp",cx:.492,cy:.498,radius:.403},titles:{en:"Midnight Architect","zh-CN":"长夜建筑师","zh-TW":"長夜建築師",ja:"夜の建築家",ko:"밤의 건축가",de:"Nachtarchitekt",fr:"Architecte de nuit"},rules:{en:"Between 22:00 and 05:00, use at least 32% of your yearly tokens.","zh-CN":"从 22:00 到次日 05:00 的用量占全年至少 32%。","zh-TW":"從 22:00 到隔天 05:00 的用量佔全年至少 32%。",ja:"22:00 から翌朝 05:00 までの使用量が年間の 32% 以上。",ko:"22:00부터 이튿날 05:00까지의 사용량이 연간 사용량의 32% 이상.",de:"Nutze zwischen 22:00 und 05:00 Uhr mindestens 32 % deiner Tokens.",fr:"Utilise au moins 32 % de tes tokens entre 22:00 et 05:00."},rule_zh:"从 22:00 到次日 05:00 的用量占全年至少 32%。",rule_en:"Between 22:00 and 05:00, use at least 32% of your yearly tokens."},{id:"polyglot_conductor",title_en:"Agent Conductor",title_zh:"群星指挥家",order:7,accent:"#81d4ff",emblem:{path:"polyglot_conductor.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Agent Conductor","zh-CN":"群星指挥家","zh-TW":"群星指揮家",ja:"星々の指揮者",ko:"별의 지휘자",de:"Sternendirigent",fr:"Chef d’orchestre"},rules:{en:"Use at least 5 AI tools.","zh-CN":"使用至少 5 个 AI 工具。","zh-TW":"使用至少 5 個 AI 工具。",ja:"AI ツールを 5 種類以上使用。",ko:"AI 도구 5개 이상 사용.",de:"Nutze mindestens 5 KI-Tools.",fr:"Utilise au moins 5 outils d’IA."},rule_zh:"使用至少 5 个 AI 工具。",rule_en:"Use at least 5 AI tools."},{id:"relentless_builder",title_en:"Steady Flame",title_zh:"不熄的火种",order:6,accent:"#fea47c",emblem:{path:"relentless_builder.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Steady Flame","zh-CN":"不熄的火种","zh-TW":"不熄的火種",ja:"消えない火",ko:"꺼지지 않는 불꽃",de:"Ewige Flamme",fr:"Flamme vive"},rules:{en:"Stay active for at least 30 consecutive days.","zh-CN":"连续活跃至少 30 天。","zh-TW":"連續活躍至少 30 天。",ja:"30 日以上連続で利用。",ko:"30일 이상 연속 사용.",de:"Sei mindestens 30 Tage in Folge aktiv.",fr:"Utilise l’IA au moins 30 jours de suite."},rule_zh:"连续活跃至少 30 天。",rule_en:"Stay active for at least 30 consecutive days."},{id:"deep_thinker",title_en:"Deep Thinker",title_zh:"深思者",order:9,accent:"#a5aaff",emblem:{path:"deep_thinker.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Deep Thinker","zh-CN":"深思者","zh-TW":"深思者",ja:"思索家",ko:"사색가",de:"Tiefdenker",fr:"Esprit profond"},rules:{en:"Use at least 3% of all tokens for reasoning.","zh-CN":"推理用量占全年 Tokens 的比例至少为 3%。","zh-TW":"推理用量佔全年 Token 的比例至少為 3%。",ja:"推論に使ったトークンが全体の 3% 以上。",ko:"전체 토큰의 3% 이상을 추론에 사용.",de:"Nutze mindestens 3 % deiner Tokens für das Schlussfolgern.",fr:"Consacre au moins 3 % de tes tokens au raisonnement."},rule_zh:"推理用量占全年 Tokens 的比例至少为 3%。",rule_en:"Use at least 3% of all tokens for reasoning."},{id:"cache_whisperer",title_en:"Memory Weaver",title_zh:"记忆编织者",order:10,accent:"#71dfc1",emblem:{path:"cache_whisperer.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Memory Weaver","zh-CN":"记忆编织者","zh-TW":"記憶編織者",ja:"記憶の織り手",ko:"기억의 직조가",de:"Erinnerungsweber",fr:"Tisseur de mémoire"},rules:{en:"Read at least 75% of input tokens from cache.","zh-CN":"至少 75% 的输入来自缓存。","zh-TW":"至少 75% 的輸入來自快取。",ja:"入力の 75% 以上をキャッシュから読み込み。",ko:"입력의 75% 이상을 캐시에서 불러오기.",de:"Lies mindestens 75 % deiner Eingaben aus dem Cache.",fr:"Lis au moins 75 % de tes entrées depuis le cache."},rule_zh:"至少 75% 的输入来自缓存。",rule_en:"Read at least 75% of input tokens from cache."},{id:"weekend_alchemist",title_en:"Weekend Alchemist",title_zh:"周末炼金师",order:4,accent:"#fcb672",emblem:{path:"weekend_alchemist.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Weekend Alchemist","zh-CN":"周末炼金师","zh-TW":"週末煉金師",ja:"週末の錬金術師",ko:"주말의 연금술사",de:"Wochenendalchemist",fr:"Alchimiste du week-end"},rules:{en:"Use at least 32% of your tokens on weekends.","zh-CN":"周末用量占全年的比例至少为 32%。","zh-TW":"週末用量佔全年的比例至少為 32%。",ja:"週末の使用量が年間の 32% 以上。",ko:"주말 사용량이 연간 사용량의 32% 이상.",de:"Nutze am Wochenende mindestens 32 % deiner Tokens.",fr:"Utilise au moins 32 % de tes tokens le week-end."},rule_zh:"周末用量占全年的比例至少为 32%。",rule_en:"Use at least 32% of your tokens on weekends."},{id:"frontier_explorer",title_en:"Frontier Explorer",title_zh:"边界探索者",order:12,accent:"#86bfff",emblem:{path:"frontier_explorer.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Frontier Explorer","zh-CN":"边界探索者","zh-TW":"邊界探索者",ja:"未知の探求者",ko:"경계의 탐험가",de:"Grenzgänger",fr:"Explorateur"},rules:{en:"Be active for at least 100 days or use at least 8 models.","zh-CN":"活跃至少 100 天，或使用至少 8 个模型。","zh-TW":"活躍至少 100 天，或使用至少 8 個模型。",ja:"100 日以上利用、または 8 種類以上のモデルを使用。",ko:"100일 이상 활동하거나 모델 8개 이상 사용.",de:"Sei mindestens 100 Tage aktiv oder nutze mindestens 8 Modelle.",fr:"Cumule au moins 100 jours d’activité ou utilise au moins 8 modèles."},rule_zh:"活跃至少 100 天，或使用至少 8 个模型。",rule_en:"Be active for at least 100 days or use at least 8 models."},{id:"flow_crafter",title_en:"Flow Crafter",title_zh:"心流工匠",order:3,accent:"#9ee8dc",emblem:{path:"flow_crafter.webp",cx:.494,cy:.498,radius:.405},titles:{en:"Flow Crafter","zh-CN":"心流工匠","zh-TW":"心流工匠",ja:"没頭の匠",ko:"몰입의 장인",de:"Flow-Künstler",fr:"Artisan du flow"},rules:{en:"Record token usage without qualifying for an earlier badge.","zh-CN":"全年有使用记录，且不满足前面各项条件。","zh-TW":"全年有使用記錄，且不符合前面各項條件。",ja:"使用記録があり、上記のいずれにも該当しない場合。",ko:"사용 기록은 있지만 앞선 배지 조건에 해당하지 않는 경우.",de:"Du hast Token genutzt und keine der anderen Bedingungen erfüllt.",fr:"Tu as utilisé des tokens sans remplir les critères précédents."},rule_zh:"全年有使用记录，且不满足前面各项条件。",rule_en:"Record token usage without qualifying for an earlier badge."}],an=Object.assign({"../../src/lib/wrapped/artwork/cache_whisperer.webp":Ne,"../../src/lib/wrapped/artwork/deep_thinker.webp":je,"../../src/lib/wrapped/artwork/flow_crafter.webp":Ie,"../../src/lib/wrapped/artwork/frontier_explorer.webp":qe,"../../src/lib/wrapped/artwork/night_architect.webp":Le,"../../src/lib/wrapped/artwork/polyglot_conductor.webp":Se,"../../src/lib/wrapped/artwork/relentless_builder.webp":Me,"../../src/lib/wrapped/artwork/token_titan.webp":$e,"../../src/lib/wrapped/artwork/weekend_alchemist.webp":ze});async function un(g){const s=tn.find(l=>l.id===g)?.emblem;if(!s?.path?.endsWith(".webp"))return s;const{path:B,...o}=s,x=an[`../../src/lib/wrapped/artwork/${B}`];if(!x)throw new Error("Missing Wrapped artwork");const r=await fetch(x,{credentials:"omit"});if(!r.ok)throw new Error(`Unable to load Wrapped artwork (HTTP ${r.status})`);const $=await r.blob(),v=await new Promise((l,L)=>{const b=new FileReader;b.onload=()=>l(b.result),b.onerror=()=>L(b.error),b.readAsDataURL($)});return{...o,src:v}}async function rn(g,s){const B=await un(g?.persona?.id);return nn(g,s,()=>B)}export{sn as aggregateAccountWrapped,tn as annualCatalog,rn as renderWrappedHtml};
