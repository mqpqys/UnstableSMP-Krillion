
// Background and title artwork
function paint(){
let w=sky.width=400,h=sky.height=Math.round(400*innerHeight/innerWidth),c=sky.getContext('2d'),seed=34,r=()=>((seed=seed*16807%2147483647)/2147483647),rect=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(Math.floor(x),Math.floor(y),a,b)}
let g=c.createLinearGradient(0,0,0,h);['#100d29','#32205b','#89418a','#ff9377','#462252','#100b22'].forEach((v,j)=>g.addColorStop([0,.36,.57,.71,.78,1][j],v));rect(0,0,w,h,g)
for(let j=0;j<210;j++)rect(r()*w,r()*h*.55,1,1,'rgba(255,232,252,'+r()+')')
let y=h*.59;for(let n=36;n>=20;n-=4)rect(68-n/2,y-n/2,n,n,n==20?'#fff4bd':'#ffbb781a')
for(let j=0;j<46;j++)rect(r()*w,h*(.46+r()*.26),Math.ceil(r()*44),1+Math.floor(r()*2),'#ffc49833')
;['#713971','#45295f','#271b45','#110d26'].forEach((f,j)=>{
for(let x=0;x<w;x+=3){let t=Math.round((h*(.68+j*.087)-Math.abs(x-200)*.16+Math.sin(x*.064+j*3)*8+Math.sin(x*.18)*3+r()*3)/3)*3;rect(x,t,3,h,f)
if(j>=2&&r()<.25){let a=5+Math.floor(r()*11);rect(x,t-a,1,a,f);for(let i=1;i<5;i++)rect(x-i,t-a-5+i*3,i*2+1,4,f)}
}})
for(let x of [0,400]){for(let u=0;u<95;u+=5){let t=h*.72+Math.floor(u/25)*6;rect(x?395-u:u,t,5,h,'#100c21');rect(x?395-u:u,t,5,2,'#673a79')}}
// Twin fortress silhouettes and contrasting faction colors at sunset.
function tower(x,top,width,color,right) {
  const y=Math.floor(top), base=Math.floor(h*.80);
  rect(x,y,width,base-y,'#17112d');
  rect(x+(right?0:width-5),y,5,base-y,'#42204a');
  for(let a=0;a<width;a+=6) {
    rect(x+a,y-4,4,4,'#191331');
    rect(x+a,y-4,4,1,color);
  }
  rect(x-2,y+1,width+4,3,'#28163b');
  rect(x-2,y+4,width+4,1,'#753455');
  for(let level=y+9;level<base-6;level+=12) {
    for(let k=4;k<width-3;k+=7) {
      rect(x+k,level,2,5,r()>.33?color:'#30203c');
      rect(x+k,level,2,1,'#130e25');
    }
  }
  if(width>20) {
    const m=x+Math.floor(width/2);
    rect(m,y-25,1,25,'#160f2c');
    rect(m-1,y-26,3,2,'#ffe3a1');
    for(let a=0;a<16;a++) {
      rect(m+(right?-a-1:a+1),y-23+Math.floor(Math.sin(a/4)*2),1,9-Math.floor(a/6),color);
    }
  }
}
for (const right of [false,true]) {
  const color=right?'#58dfff':'#ff705d';
  tower(right?318:66,h*.61,16,color,right);
  tower(right?337:41,h*.48,22,color,right);
  tower(right?361:23,h*.56,16,color,right);
  tower(right?378:0,h*.39,22,color,right);
}
let shade=c.createRadialGradient(200,h*.51,0,200,h*.51,165);shade.addColorStop(0,'#140b2af5');shade.addColorStop(1,'#140b2a00');rect(0,0,w,h,shade)
}
if(typeof window!=='undefined'){paint();window.onresize=paint}
function titleArt(){
const font={U:[17,17,17,17,17,17,14],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],L:[16,16,16,16,16,16,31],E:[31,16,16,30,16,16,31],K:[17,18,20,24,20,18,17],R:[30,17,17,30,20,18,17],I:[31,4,4,4,4,4,31],O:[14,17,17,17,17,17,14]}
const c=logo.getContext('2d')
for(let offset of [1,0]) ['UNSTABLE','KRILLION'].forEach((word,row)=>[...word].forEach((letter,i)=>font[letter].forEach((bits,y)=>{
c.fillStyle=offset?'#301941':row?(y<5?'#75ffcf':'#35c5a8'):(y<5?'#fff8e9':'#d8c8eb')
for(let x=0;x<5;x++)if(bits&(16>>x))c.fillRect(i*6+x,row*9+y+offset,1,1)
})))
}
const norm=s=>s.toLowerCase().replace(/^\s*the\s+/,'').replace(/[^a-z0-9]/g,'')
// Each row contains a topic, prompt and distinct answers ordered by rarity.
const questions = [
["World","Name a place on the Unstable SMP.",["Spawn","Capital City","LAW City","Mafia City","Far Lands","Paragon","Proton","BAT Headquarters","Eggchan's Civilization","End Empire","Far Lands Civilization","FlameFrags' Base","Ice Mountain Civilization","Lomedy's Farm","ManePear's Tree","Merchant City","Mysterious Tomb","Newtopia","Northern Council","Pirate City","Purgatory","Redstone Town","Roshambo's Civilization","Skyblock Civilization","Skymore Civilization","Terminus","The Abandoned Civilization","The Amplified","The End Civilization","The Forge","The Great Sea","The Mist","The Underworld","The Wheat Kingdom","The Wonders","Wemmbu's Civilization","Zam Empire"]],
["World","Name a faction or organized group.",["LAW","Invisible Mafia","District 13","NULL","Bounty Assassin Team","Pirates","Warriors","Nether Kingdom","Kingdom of the Caves","Cindercrest","Vanguard","Wraiths","Soul Keepers","Spoke Galactic Empire","Avengers","Treasure Hunters","JumperWho’s Spies","Capitol City Police Force"]],
["World","Name a city, empire or civilization.",["Capital City","LAW City","Mafia City","Eggchan's Civilization","End Empire","Far Lands Civilization","Ice Mountain Civilization","Merchant City","Pirate City","Roshambo's Civilization","Skyblock Civilization","Skymore Civilization","The Abandoned Civilization","The End Civilization","Wemmbu's Civilization","Zam Empire"]],
["World","Name a location with at least two words in its name.",["Capital City","LAW City","Mafia City","Far Lands","BAT Headquarters","Eggchan's Civilization","End Empire","Far Lands Civilization","FlameFrags' Base","Ice Mountain Civilization","Lomedy's Farm","ManePear's Tree","Merchant City","Mysterious Tomb","Northern Council","Pirate City","Redstone Town","Roshambo's Civilization","Skyblock Civilization","Skymore Civilization","The Abandoned Civilization","The Amplified","The End Civilization","The Forge","The Great Sea","The Mist","The Underworld","The Wheat Kingdom","The Wonders","Wemmbu's Civilization","Zam Empire"]],
["Roster","Name anyone who appears on the SMP.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","lezy","R4trick","nezoshoki","MinuteTech","Spongs","RealReeon","Twirps","Naparizel","Pro4d","Ashswag","FerreMC","JamatoP","Roshambogames","WyLL","finiahn","Boosfer","Fymada","Sorhin","Novagriddy","cristalit","4CVIT","Deanthebean9","LuigiToan","Pangi","PlanetLord","Rekrap2","Yungyx","Peentar","Merffinn","SykerMC","Willsion","Dol9hin","_Tai","CoinMonke","Purpled","Hexatope","Mixiku","TeamKalal","What_Max","PukiTV","Nufuli","Reddoons","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Baablu","PikaTM","Baconnwaffles0","DumbIsDumb","Lamibee","meta64","Arachn1d","ReinaDrop","Rejoicin","Saparata","Sharpness","TruOriginal","Tyrad","Sharkilz","Only_A_Squid","Jepexx","ECorridor","SmileyyMC","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","BeckyTronVIII","Dimofyy","Dione4k","Willerhide","RecallingMan","AJTHEBOLD","Epaxialfx","Flowtives","TREELEAF2021","Found2","n3tm3tr1x","Commander","Deputy Ace","MrCube6","NotSkrilley","SargeLAW","ShoeBilly_","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","pheeabee","Kieng","BranzyCraft","Mugm_","YouriBuilds","Quakitus","Wailable","dizzyu","Yeah_Jaron","Straight","iMajesticRose","Bhovis","LifestealAdmin","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","DRWHOCOBY","BitOtter","Ciguato","F1nlo","creakyv","Trail","Lukas","Zeraph","SirPig_","Marlowww","Venpu","Herobanenair","TomLWSM","qCxsh","Kibaxmc","ThatJacky","SargeRaxby","Mistrul","PrinceTetra","Vixuality","DevMCChamp","ItsAli_","InfamousJJ","The_Codmaster14","BanditKing","DylPickleYT","TimeDeo","Antaggg","ItzRealMe","TheG0dofWar","Morr0w_","CorporalPaul","CircusMaximus_","the_Oroboros"]],
["Roster","Name a player whose username starts with A through D.",["Derapchu","ClownPierce","Arcn","Ashswag","Boosfer","cristalit","Deanthebean9","Dol9hin","CoinMonke","Block_Facts","Baablu","Baconnwaffles0","DumbIsDumb","Arachn1d","BeckyTronVIII","Dimofyy","Dione4k","AJTHEBOLD","Commander","Deputy Ace","Chiffoi","BranzyCraft","dizzyu","Bhovis","avatardotpng","CaveUnderscore","Cash","DRWHOCOBY","BitOtter","Ciguato","creakyv","DevMCChamp","BanditKing","DylPickleYT","Antaggg","CorporalPaul","CircusMaximus_"]],
["Roster","Name a player whose username starts with E through I.",["FlameFrags","Horace Altman","Eggchan","Falconu","Fantst","FerreMC","finiahn","Fymada","Hexatope","Its_Dev_","ECorridor","ItsLilKae","Epaxialfx","Flowtives","Found2","Elemental_Man","ItsRyanStuff","iMajesticRose","Hannahxxrose","im_a_squid_kid","F1nlo","Herobanenair","ItsAli_","InfamousJJ","ItzRealMe"]],
["Roster","Name a player whose username starts with J through L.",["JumperWho","LettuceK","Leow0ok","Loppezz","Jaden_MAN","Kenadian","Lomedy","lezy","JamatoP","LuigiToan","Kierrrr","Lamibee","Jepexx","LuckyMixx","Kieng","LifestealAdmin","Lukas","Kibaxmc"]],
["Roster","Name a player whose username starts with M through P.",["ParrotX2","PrinceZam","Mapicc","ManePear","nezoshoki","MinuteTech","Naparizel","Pro4d","Novagriddy","Pangi","PlanetLord","Peentar","Merffinn","Purpled","Mixiku","PukiTV","Nufuli","PikaTM","meta64","Only_A_Squid","n3tm3tr1x","MrCube6","NotSkrilley","pheeabee","Mugm_","madmaruu","PierceTRV","Nico","Marlowww","Mistrul","PrinceTetra","Morr0w_"]],
["Roster","Name a player whose username starts with Q through T.",["SpokeIsHere","TheobaldTheBird","TheSorta","TheRealSquiddo","R4trick","Spongs","RealReeon","Twirps","Roshambogames","Sorhin","Rekrap2","SykerMC","Tai","TeamKalal","Reddoons","Sharooh","Spepticle","ReinaDrop","Rejoicin","Saparata","Sharpness","TruOriginal","Tyrad","Sharkilz","SmileyyMC","Rasplin","RecallingMan","TREELEAF2021","SargeLAW","ShoeBilly_","Quakitus","Straight","Quackenstein123","ThatMidnight","rev3rsalz","Trail","SirPig_","TomLWSM","qCxsh","ThatJacky","SargeRaxby","The_Codmaster14","TimeDeo","TheG0dofWar","the_Oroboros"]],
["Roster","Name a player whose username starts with U through Z.",["Wemmbu","Wifies","Wato1876","WyLL","Yungyx","Willsion","What_Max","Woogiex","youri_mc","YaBoiTae","Willerhide","zyye","YouriBuilds","Wailable","Yeah_Jaron","Yusai_","Wallibear","Zeraph","Venpu","Vixuality"]],
["Roster","Name a player with a number in their username.",["ParrotX2","Leow0ok","Wato1876","R4trick","Pro4d","4CVIT","Deanthebean9","Rekrap2","Dol9hin","Baconnwaffles0","meta64","Arachn1d","Dione4k","TREELEAF2021","Found2","n3tm3tr1x","MrCube6","Quackenstein123","rev3rsalz","F1nlo","The_Codmaster14","TheG0dofWar","Morr0w_"]],
["Roster","Name a player whose username has six or fewer characters.",["Wemmbu","Wifies","Mapicc","Fantst","Lomedy","Arcn","lezy","Spongs","Twirps","Pro4d","WyLL","Fymada","Sorhin","4CVIT","Pangi","Yungyx","_Tai","Mixiku","PukiTV","Nufuli","Baablu","PikaTM","meta64","Tyrad","Jepexx","Found2","zyye","Kieng","Mugm_","dizzyu","Bhovis","Yusai_","Cash","Nico","F1nlo","Trail","Lukas","Zeraph","Venpu","qCxsh"]],
["Roster","Name a player whose username has at least ten characters.",["FlameFrags","SpokeIsHere","Horace Altman","TheobaldTheBird","ClownPierce","TheRealSquiddo","MinuteTech","Roshambogames","Novagriddy","Deanthebean9","PlanetLord","Block_Facts","Baconnwaffles0","DumbIsDumb","TruOriginal","Only_A_Squid","BeckyTronVIII","Willerhide","RecallingMan","TREELEAF2021","Deputy Ace","NotSkrilley","ShoeBilly_","Elemental_Man","ItsRyanStuff","BranzyCraft","YouriBuilds","Yeah_Jaron","iMajesticRose","LifestealAdmin","avatardotpng","CaveUnderscore","Hannahxxrose","im_a_squid_kid","Quackenstein123","ThatMidnight","Herobanenair","SargeRaxby","PrinceTetra","DevMCChamp","InfamousJJ","The_Codmaster14","BanditKing","DylPickleYT","TheG0dofWar","CorporalPaul","CircusMaximus_","the_Oroboros"]],
["Roster","Name a player with a double letter in their username.",["Wemmbu","ParrotX2","LettuceK","Eggchan","Loppezz","Mapicc","TheRealSquiddo","RealReeon","FerreMC","WyLL","Boosfer","Novagriddy","Peentar","Merffinn","Willsion","Reddoons","Sharooh","Woogiex","Kierrrr","Baablu","Baconnwaffles0","Lamibee","Sharpness","Jepexx","ECorridor","SmileyyMC","LuckyMixx","BeckyTronVIII","Dimofyy","Willerhide","RecallingMan","TREELEAF2021","Commander","NotSkrilley","ShoeBilly_","zyye","ItsRyanStuff","Chiffoi","pheeabee","dizzyu","madmaruu","Hannahxxrose","Wallibear","BitOtter","Marlowww","DevMCChamp","InfamousJJ","Antaggg","Morr0w_"]],
["Roster","Name a player whose username starts with a vowel.",["Eggchan","Arcn","Ashswag","Its_Dev_","Arachn1d","Only_A_Squid","ECorridor","ItsLilKae","AJTHEBOLD","Epaxialfx","Elemental_Man","ItsRyanStuff","iMajesticRose","avatardotpng","im_a_squid_kid","ItsAli_","InfamousJJ","Antaggg","ItzRealMe"]],
["Episode","Name someone who appears in “It's Impossible to Catch this Player”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","PrinceZam","Wifies","Loppezz","Mapicc","Derapchu","ManePear","TheRealSquiddo","Fantst","Arcn","RealReeon","JamatoP","Sorhin","LuigiToan","Yungyx","Merffinn","Peentar","SykerMC","TeamKalal","What_Max","Sharooh","ECorridor","Sharkilz","Only_A_Squid","zyye","Elemental_Man","ItsRyanStuff","Chiffoi"]],
["Episode","Name someone who appears in “I Broke into Minecraft's Most Secure Prison”.",["ParrotX2","FlameFrags","JumperWho","Wifies","PrinceZam","Loppezz","Derapchu","ManePear","ClownPierce","Fantst","Kenadian","Sorhin","Rekrap2","Yungyx","4CVIT","Merffinn","SykerMC","Peentar","Willsion","What_Max","Woogiex","SmileyyMC"]],
["Episode","Name someone who appears in “I Created Minecraft's Greatest Civilization”.",["Wemmbu","ParrotX2","FlameFrags","Horace Altman","LettuceK","Eggchan","PrinceZam","Jaden_MAN","ManePear","ClownPierce","TheRealSquiddo","Fantst","Spongs","Twirps","Sorhin","Pangi","Merffinn","Block_Facts","youri_mc","Spepticle","Rejoicin","pheeabee","Kieng"]],
["Episode","Name someone who appears in “I Got Hunted by Minecraft's Deadliest Players”.",["Wemmbu","ParrotX2","FlameFrags","JumperWho","LettuceK","Eggchan","Wifies","Leow0ok","Derapchu","Jaden_MAN","ClownPierce","TheRealSquiddo","Spongs","Twirps","FerreMC","Willsion","Woogiex","Spepticle","Block_Facts","BranzyCraft","Mugm_"]],
["Episode","Name someone who appears in “Why I Destroyed the Unstable SMP”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","Eggchan","Wifies","PrinceZam","Mapicc","ManePear","FerreMC","Roshambogames","Boosfer","Peentar","Kierrrr","Its_Dev_","Woogiex"]],
["Episode","Name someone who appears in “Unstable SMP: The PrinceZam Empire War”.",["Wemmbu","ParrotX2","FlameFrags","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","ManePear","ClownPierce","WyLL","Roshambogames","Sorhin","Pangi","Yungyx","LuigiToan","Merffinn","Dol9hin","Peentar","SykerMC","What_Max","Block_Facts","ItsLilKae","LuckyMixx","ECorridor","Rasplin","YaBoiTae"]],
["Episode","Name someone who appears in “How I Escaped Minecraft's Largest Prison”.",["Wemmbu","Horace Altman","Eggchan","PrinceZam","Loppezz","ClownPierce","Kenadian","Twirps","FerreMC","Pangi","SykerMC","Dol9hin","_Tai","Spepticle","LuckyMixx"]],
["Episode","Name someone who appears in “I Built Minecraft's Safest Civilization”.",["ParrotX2","JumperWho","Horace Altman","LettuceK","Wifies","Kenadian","Fantst","lezy","Twirps","WyLL","Boosfer","Sorhin","Deanthebean9","4CVIT","Dol9hin","_Tai","SykerMC","What_Max","Baablu","Kierrrr","Its_Dev_","PikaTM","youri_mc","YaBoiTae","Quakitus","Wailable"]],
["Episode","Name someone who appears in “I Survived Minecraft's Most Corrupt City”.",["ParrotX2","LettuceK","Wifies","TheSorta","R4trick","Lezy","nezoshoki","Arcn","Naparizel","RealReeon","Ashswag","finiahn","Novagriddy","cristalit","Deanthebean9","LuigiToan","CoinMonke","Dol9hin","Tai","PukiTV","Reddoons","Sharooh","PikaTM","dizzyu"]],
["Episode","Name someone who appears in “I Got Hunted by the Minecraft Mafia”.",["Wemmbu","ParrotX2","SpokeIsHere","JumperWho","PrinceZam","Loppezz","Leow0ok","Mapicc","Derapchu","TheSorta","ManePear","Falconu","TheRealSquiddo","Arcn","R4trick","MinuteTech","Naparizel","RealReeon","Ashswag","Roshambogames","JamatoP","Cristalit","Novagriddy","PlanetLord","Tai","Dol9hin","Baconnwaffles0"]],
["Episode","Name someone who appears in “The Search for Minecraft's Far Lands”.",["ParrotX2","Horace Altman","Wifies","TheSorta","Wato1876","Falconu","R4trick","nezoshoki","RealReeon","Pro4d","finiahn","Sorhin","Deanthebean9","LuigiToan","Tai","PukiTV","DumbIsDumb","Lamibee"]],
["Episode","Name someone who appears in “I Infiltrated The Minecraft Mafia”.",["Wemmbu","ParrotX2","SpokeIsHere","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","Mapicc","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Arcn","MinuteTech","Naparizel","Ashswag","WyLL","cristalit","Novagriddy","PlanetLord","Deanthebean9","Reddoons","Baconnwaffles0","Lamibee","BeckyTronVIII","iMajesticRose","Bhovis","LifestealAdmin"]],
["Episode","Name someone who appears in “I Mastered Minecraft Combat”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","LettuceK","Eggchan","Loppezz","TheobaldTheBird","TheSorta","ManePear","Falconu","Arcn","lezy","Naparizel","RealReeon","WyLL","cristalit","PukiTV"]],
["Episode","Name someone who appears in “Unstable SMP: The First War”.",["ParrotX2","FlameFrags","Horace Altman","Wifies","TheobaldTheBird","TheSorta","Wato1876","Falconu","Kenadian","Fantst","nezoshoki","R4trick","lezy","Arcn","Naparizel","Pro4D","Ashswag","finiahn","Cristalit","Deanthebean9","Purpled","CoinMonke","Lamibee","DumbIsDumb","meta64","PikaTM","Sharooh","Dimofyy","avatardotpng","madmaruu","PierceTRV"]],
["Episode","Name someone who appears in “Unstable SMP: Doomsday”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","Eggchan","Wifies","TheobaldTheBird","Mapicc","Derapchu","TheSorta","Wato1876","Falconu","ClownPierce","Kenadian","TheRealSquiddo","R4trick","lezy","Naparizel","Ashswag","finiahn","Novagriddy","Rekrap2","Hexatope","Yusai_","CaveUnderscore"]],
["Episode","Name someone who appears in “Unstable SMP: The Mafia”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","Eggchan","Wifies","TheobaldTheBird","Loppezz","Mapicc","TheSorta","Wato1876","Falconu","ClownPierce","Kenadian","lezy","Arcn","R4trick","Naparizel","FerreMC","finiahn","Novagriddy"]],
["Episode","Name someone who appears in “The End of the Minecraft Mafia”.",["ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Eggchan","Wifies","TheobaldTheBird","Leow0ok","Mapicc","Derapchu","TheSorta","Wato1876","Falconu","TheRealSquiddo","Kenadian","R4trick","Lezy","MinuteTech","RealReeon","Pro4d","Ashswag","WyLL","finiahn","Novagriddy","cristalit","Rekrap2","Hexatope","Baconnwaffles0","BeckyTronVIII","Tyrad","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz"]],
["Episode","Name someone who appears in “Unstable SMP: The Eggchan Empire”.",["Wemmbu","Horace Altman","Eggchan","Loppezz","Jaden_MAN","TheSorta","Wato1876","Arcn","lezy","R4trick","Nezoshoki","Spongs","Pro4D","FerreMC","finiahn","Pangi","Hexatope","Mixiku","CoinMonke","Dione4k","Willerhide","DRWHOCOBY"]],
["Episode","Name someone who appears in “I Got Hunted by Minecraft Bounty Hunters”.",["ParrotX2","JumperWho","Leow0ok","Derapchu","TheSorta","Wato1876","nezoshoki","RealReeon","Pro4D","Mixiku_","Hexatope","PukiTV","Nufuli","meta64","Dimofyy","BitOtter"]],
["Episode","Name someone who appears in “Orbital Strike Cannon vs Unstable SMP”.",["Wemmbu","FlameFrags","LettuceK","Horace Altman","Loppezz","Jaden_MAN","Falconu","Hexatope","Mixiku","Reddoons","meta64","TREELEAF2021","Trail","Lukas","Zeraph","SirPig_"]],
["Episode","Name someone who appears in “I Became King of the Unstable SMP”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","PrinceZam","TheobaldTheBird","Leow0ok","Jaden_MAN","MinuteTech","Twirps","Boosfer","Fymada","Purpled","Deputy Ace"]],
["Episode","Name someone who appears in “4 Minecraft Pros VS 2500 Players”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","Leow0ok","TheobaldTheBird","Mapicc","Jaden_MAN","Lomedy","MinuteTech","Fymada","Purpled"]],
["Episode","Name someone who appears in “Unstable SMP: The LAW”.",["Wemmbu","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","TheobaldTheBird","Mapicc","Jaden_MAN","Lomedy","MinuteTech","Boosfer","Fymada","Purpled","SargeLAW"]],
["POV","Name someone besides Wemmbu who appears in one of their videos.",["ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","lezy","R4trick","Nezoshoki","Lomedy","RealReeon","Spongs","Twirps","Naparizel","Pro4D","MinuteTech","JamatoP","FerreMC","Roshambogames","WyLL","finiahn","Sorhin","Boosfer","cristalit","Novagriddy","Fymada","LuigiToan","Yungyx","Merffinn","Peentar","SykerMC","Pangi","Dol9hin","_Tai","Hexatope","Mixiku","CoinMonke","Willsion","Purpled","TeamKalal","What_Max","PukiTV","Sharooh","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Woogiex","DumbIsDumb","Reddoons","meta64","Baablu","Tyrad","Sharkilz","Only_A_Squid","ECorridor","Rejoicin","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","TruOriginal","Dione4k","Willerhide","Sharpness","AJTHEBOLD","Epaxialfx","TREELEAF2021","Arachn1d","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","pheeabee","Kieng","Yeah_Jaron","Straight","DRWHOCOBY","Trail","Lukas","Zeraph","SirPig_","SargeRaxby","SargeLAW","InfamousJJ","The_Codmaster14","BanditKing"]],
["POV","Name someone besides ParrotX2 who appears in one of their videos.",["Wemmbu","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","TheRealSquiddo","lezy","R4trick","nezoshoki","Arcn","Lomedy","Spongs","Twirps","Naparizel","RealReeon","Pro4d","MinuteTech","Roshambogames","FerreMC","WyLL","Ashswag","finiahn","Sorhin","Boosfer","Novagriddy","cristalit","Fymada","LuigiToan","Peentar","Merffinn","Rekrap2","Yungyx","4CVIT","SykerMC","Willsion","Deanthebean9","Dol9hin","_Tai","CoinMonke","Purpled","Hexatope","Mixiku_","What_Max","PukiTV","Woogiex","Spepticle","Block_Facts","Kierrrr","Its_Dev_","Baablu","PikaTM","youri_mc","Reddoons","Sharooh","DumbIsDumb","Lamibee","meta64","Nufuli","SmileyyMC","Rejoicin","YaBoiTae","Dimofyy","RecallingMan","TruOriginal","Rasplin","Willerhide","Saparata","ReinaDrop","BranzyCraft","Mugm_","YouriBuilds","Quakitus","Wailable","dizzyu","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","MrCube6","BitOtter","Ciguato","F1nlo","Marlowww","Venpu","Herobanenair","TomLWSM","qCxsh","Kibaxmc","ThatJacky","Deputy Ace","PrinceTetra","ShoeBilly_"]],
["POV","Name someone besides SpokeIsHere who appears in one of their videos.",["Wemmbu","ParrotX2","FlameFrags","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","Wifies","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","TheSorta","Jaden_MAN","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","R4trick","Kenadian","Lezy","Lomedy","MinuteTech","Naparizel","RealReeon","Pro4d","JamatoP","Roshambogames","Ashswag","WyLL","finiahn","Cristalit","Novagriddy","Fymada","PlanetLord","Tai","Dol9hin","Deanthebean9","Rekrap2","Hexatope","Purpled","Baconnwaffles0","Reddoons","Lamibee","Jepexx","BeckyTronVIII","Tyrad","SmileyyMC","TREELEAF2021","Found2","n3tm3tr1x","iMajesticRose","Bhovis","LifestealAdmin","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","Vixuality","DevMCChamp","ItsAli_","DylPickleYT","Commander","TimeDeo"]],
["POV","Name someone besides FlameFrags who appears in one of their videos.",["Wemmbu","ParrotX2","SpokeIsHere","JumperWho","Horace Altman","LettuceK","PrinceZam","TheobaldTheBird","Loppezz","Leow0ok","Jaden_MAN","TheSorta","Falconu","nezoshoki","Lomedy","Pro4D","Spongs","MinuteTech","Twirps","FerreMC","WyLL","Fymada","Willsion","Mixiku","TeamKalal","youri_mc","Sharpness","Epaxialfx","AJTHEBOLD","RecallingMan","Flowtives","Arachn1d","creakyv","NotSkrilley","Mistrul"]],
["Storylines","Name a player from an episode with “Mafia” in the title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Eggchan","PrinceZam","Wifies","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Arcn","R4trick","Kenadian","lezy","nezoshoki","MinuteTech","Naparizel","RealReeon","Pro4d","Ashswag","Roshambogames","JamatoP","WyLL","FerreMC","finiahn","Cristalit","Novagriddy","PlanetLord","Tai","Dol9hin","Deanthebean9","Rekrap2","Hexatope","CoinMonke","Baconnwaffles0","Reddoons","Lamibee","BeckyTronVIII","Tyrad","Rasplin","Willerhide","iMajesticRose","Bhovis","LifestealAdmin","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","Marlowww","Venpu","Herobanenair","TomLWSM","qCxsh","Kibaxmc","ThatJacky"]],
["Storylines","Name a player from an episode with “prison” in the title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","Mapicc","Derapchu","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","Twirps","Spongs","FerreMC","JamatoP","Sorhin","Rekrap2","Yungyx","4CVIT","Merffinn","SykerMC","Peentar","Willsion","Pangi","Dol9hin","_Tai","What_Max","Woogiex","Spepticle","Baablu","SmileyyMC","LuckyMixx","Rejoicin","Found2","n3tm3tr1x","YouriBuilds","SargeRaxby","Vixuality","DevMCChamp","ItsAli_"]],
["Storylines","Name a player from an episode with “bounty hunter” in the title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Leow0ok","Mapicc","Derapchu","TheSorta","Jaden_MAN","Wato1876","Falconu","nezoshoki","RealReeon","Pro4D","Mixiku_","Hexatope","PlanetLord","PukiTV","TeamKalal","Nufuli","meta64","youri_mc","Dimofyy","RecallingMan","Flowtives","SmileyyMC","TREELEAF2021","BitOtter"]],
["Storylines","Name a player from an episode with “Civil War” in the title.",["Wemmbu","ParrotX2","FlameFrags","LettuceK","Horace Altman","TheobaldTheBird","Jaden_MAN","Lomedy","Fymada","4CVIT","Yungyx","Saparata","ReinaDrop","PrinceTetra","ShoeBilly_"]],
["World","Name a place or faction whose name is a single word. Ignore “The”.",["Spawn","Paragon","Proton","Newtopia","Purgatory","Terminus","The Amplified","The Forge","The Mist","The Underworld","The Wonders","LAW","NULL","Pirates","Warriors","Cindercrest","Vanguard","Wraiths","Avengers"]],
["World","Name a faction or location that starts with A through M. Ignore “The”.",["Capital City","LAW City","Mafia City","Far Lands","BAT Headquarters","Eggchan's Civilization","End Empire","Far Lands Civilization","FlameFrags' Base","Ice Mountain Civilization","Lomedy's Farm","ManePear's Tree","Merchant City","Mysterious Tomb","The Abandoned Civilization","The Amplified","The End Civilization","The Forge","The Great Sea","The Mist","LAW","Invisible Mafia","District 13","Bounty Assassin Team","Kingdom of the Caves","Cindercrest","Avengers","JumperWho’s Spies","Capitol City Police Force"]],
["World","Name a faction or location that starts with N through Z. Ignore “The”.",["Spawn","Paragon","Proton","Newtopia","Northern Council","Pirate City","Purgatory","Redstone Town","Roshambo's Civilization","Skyblock Civilization","Skymore Civilization","Terminus","The Underworld","The Wheat Kingdom","The Wonders","Wemmbu's Civilization","Zam Empire","NULL","Pirates","Warriors","Nether Kingdom","Vanguard","Wraiths","Soul Keepers","Spoke Galactic Empire","Treasure Hunters"]],
["World","Name a group or place with City, Empire, Kingdom or Civilization in its name.",["Capital City","LAW City","Mafia City","Eggchan's Civilization","End Empire","Far Lands Civilization","Ice Mountain Civilization","Merchant City","Pirate City","Roshambo's Civilization","Skyblock Civilization","Skymore Civilization","The Abandoned Civilization","The End Civilization","The Wheat Kingdom","Wemmbu's Civilization","Zam Empire","Nether Kingdom","Kingdom of the Caves","Spoke Galactic Empire","Capitol City Police Force"]],
["Storylines","Name a player from an episode with “war” in its title.",["Wemmbu","ParrotX2","FlameFrags","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Loppezz","TheobaldTheBird","TheSorta","Jaden_MAN","Wato1876","ManePear","Falconu","ClownPierce","Kenadian","Fantst","nezoshoki","R4trick","lezy","Arcn","Lomedy","Naparizel","Pro4D","Spongs","Twirps","WyLL","Roshambogames","Ashswag","finiahn","Sorhin","Cristalit","Fymada","Pangi","Yungyx","LuigiToan","Merffinn","Dol9hin","Peentar","SykerMC","Deanthebean9","Purpled","CoinMonke","Willsion","4CVIT","What_Max","TeamKalal","Block_Facts","Lamibee","DumbIsDumb","meta64","PikaTM","Sharooh","ItsLilKae","LuckyMixx","ECorridor","Rasplin","YaBoiTae","Dimofyy","Flowtives","Saparata","ReinaDrop","avatardotpng","madmaruu","PierceTRV","creakyv","NotSkrilley","Mistrul","PrinceTetra","ShoeBilly_"]],
["Storylines","Name a player from an episode with “civilization” in its title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Loppezz","Mapicc","Jaden_MAN","Wato1876","ManePear","ClownPierce","TheRealSquiddo","Fantst","Kenadian","lezy","Arcn","Spongs","Twirps","Naparizel","MinuteTech","Ashswag","Roshambogames","WyLL","JamatoP","Sorhin","Boosfer","Pangi","Merffinn","PlanetLord","Deanthebean9","4CVIT","Dol9hin","_Tai","SykerMC","What_Max","Block_Facts","youri_mc","Spepticle","Baablu","Kierrrr","Its_Dev_","PikaTM","DumbIsDumb","Rejoicin","Jepexx","YaBoiTae","TruOriginal","ItsLilKae","pheeabee","Kieng","Quakitus","Wailable","Yeah_Jaron","Straight","Commander","TimeDeo"]],
["Storylines","Name a player from an episode with “hunted” in its title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Arcn","R4trick","lezy","Nezoshoki","Spongs","Twirps","MinuteTech","Naparizel","RealReeon","Pro4D","FerreMC","Ashswag","Roshambogames","JamatoP","Cristalit","Novagriddy","Willsion","PlanetLord","Tai","Dol9hin","4CVIT","Mixiku_","Hexatope","PukiTV","Woogiex","Spepticle","Block_Facts","Baconnwaffles0","Nufuli","meta64","RecallingMan","Dimofyy","TruOriginal","BranzyCraft","Mugm_","MrCube6","BitOtter","Ciguato","F1nlo"]],
["Storylines","Name a player from an episode with “Unstable SMP” in its title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Loppezz","TheobaldTheBird","Leow0ok","Mapicc","Derapchu","TheSorta","Jaden_MAN","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Kenadian","nezoshoki","R4trick","lezy","Arcn","Lomedy","Naparizel","Pro4D","Spongs","MinuteTech","Twirps","JamatoP","Roshambogames","FerreMC","WyLL","Ashswag","finiahn","Boosfer","Sorhin","Cristalit","Novagriddy","Fymada","Peentar","Pangi","Yungyx","LuigiToan","Merffinn","Dol9hin","SykerMC","Deanthebean9","Purpled","CoinMonke","Rekrap2","Hexatope","Mixiku","Willsion","PlanetLord","4CVIT","What_Max","Kierrrr","Its_Dev_","Woogiex","Block_Facts","Lamibee","DumbIsDumb","meta64","PikaTM","Sharooh","Reddoons","Baablu","ItsLilKae","LuckyMixx","ECorridor","Rasplin","YaBoiTae","Dimofyy","Dione4k","Willerhide","TREELEAF2021","SmileyyMC","Saparata","ReinaDrop","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","DRWHOCOBY","creakyv","Trail","Lukas","Zeraph","SirPig_","SargeRaxby","Deputy Ace","SargeLAW","PrinceTetra","ShoeBilly_"]],
["Storylines","Name a player from an episode with “1000” in its title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Eggchan","TheobaldTheBird","Mapicc","Jaden_MAN","Lomedy","Twirps","MinuteTech","JamatoP","Boosfer","CoinMonke","Purpled","Yungyx","TeamKalal","Flowtives","Found2","n3tm3tr1x","Arachn1d","Dione4k","NotSkrilley","Mistrul","Vixuality","DevMCChamp","ItsAli_","InfamousJJ","The_Codmaster14","BanditKing","DylPickleYT","Commander","TimeDeo"]],
["Storylines","Name a player from an episode with “VS” in its title.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Jaden_MAN","Falconu","nezoshoki","Lomedy","Pro4D","MinuteTech","Boosfer","Fymada","Mixiku","Hexatope","CoinMonke","Purpled","TeamKalal","youri_mc","Reddoons","meta64","RecallingMan","Flowtives","TREELEAF2021","Trail","Lukas","Zeraph","SirPig_"]],
["Storylines","Name a player from the first five episodes.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Wifies","PrinceZam","Leow0ok","Mapicc","Derapchu","ManePear","TheRealSquiddo","Fantst","RealReeon","JamatoP","Roshambogames","PlanetLord","LuigiToan","Peentar","Merffinn","Tyrad","Sharkilz","Only_A_Squid","Jepexx"]],
["Storylines","Name a player from Season 1.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","lezy","R4trick","nezoshoki","RealReeon","Spongs","Twirps","Naparizel","MinuteTech","Pro4d","JamatoP","Roshambogames","FerreMC","Ashswag","WyLL","finiahn","Sorhin","Boosfer","Novagriddy","cristalit","PlanetLord","LuigiToan","Peentar","Merffinn","Yungyx","SykerMC","Rekrap2","4CVIT","Willsion","Pangi","Dol9hin","_Tai","Deanthebean9","CoinMonke","Purpled","Hexatope","TeamKalal","What_Max","PukiTV","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Baablu","PikaTM","Reddoons","Baconnwaffles0","DumbIsDumb","Lamibee","meta64","Tyrad","Sharkilz","Only_A_Squid","Jepexx","ECorridor","SmileyyMC","Rejoicin","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","TruOriginal","BeckyTronVIII","Dimofyy","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","pheeabee","Kieng","BranzyCraft","Mugm_","YouriBuilds","Quakitus","Wailable","dizzyu","Yeah_Jaron","Straight","iMajesticRose","Bhovis","LifestealAdmin","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz"]],
["Storylines","Name someone who appeared in both Season 1 and a later season.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","Falconu","Fantst","Arcn","lezy","R4trick","nezoshoki","MinuteTech","Spongs","RealReeon","Twirps","Pro4D","FerreMC","JamatoP","WyLL","finiahn","Boosfer","4CVIT","Pangi","PlanetLord","Yungyx","Willsion","CoinMonke","Purpled","Hexatope","TeamKalal","PukiTV","Reddoons","youri_mc","Baablu","meta64","TruOriginal","SmileyyMC","Rasplin","Dimofyy"]],
["Roster","Name someone in at least 2 videos in the episode guide.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","lezy","R4trick","nezoshoki","MinuteTech","Spongs","RealReeon","Twirps","Naparizel","Pro4d","Ashswag","FerreMC","JamatoP","Roshambogames","WyLL","finiahn","Boosfer","Fymada","Sorhin","Novagriddy","cristalit","4CVIT","Deanthebean9","LuigiToan","Pangi","PlanetLord","Rekrap2","Yungyx","Peentar","Merffinn","SykerMC","Willsion","Dol9hin","_Tai","CoinMonke","Purpled","Hexatope","Mixiku","TeamKalal","What_Max","PukiTV","Nufuli","Reddoons","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Baablu","PikaTM","Baconnwaffles0","DumbIsDumb","Lamibee","meta64","Arachn1d","ReinaDrop","Rejoicin","Saparata","Sharpness","TruOriginal","Tyrad","Sharkilz","Only_A_Squid","Jepexx","ECorridor","SmileyyMC","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","BeckyTronVIII","Dimofyy","Dione4k","Willerhide","RecallingMan","AJTHEBOLD","Epaxialfx","Flowtives","TREELEAF2021","Found2","n3tm3tr1x"]],
["Roster","Name someone in at least 5 videos in the episode guide.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","lezy","R4trick","nezoshoki","MinuteTech","Spongs","RealReeon","Twirps","Naparizel","Pro4d","Ashswag","FerreMC","JamatoP","Roshambogames","WyLL","finiahn","Boosfer","Fymada","Sorhin","Novagriddy","cristalit","4CVIT","Deanthebean9","LuigiToan","Pangi","PlanetLord","Rekrap2","Yungyx","Peentar","Merffinn","SykerMC","Willsion","Dol9hin","_Tai","CoinMonke","Purpled","Hexatope","Mixiku"]],
["Roster","Name someone in at least 10 videos in the episode guide.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce"]],
["POV","Name someone who appears in videos by both ParrotX2 and Wemmbu.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","lezy","R4trick","Nezoshoki","MinuteTech","Spongs","RealReeon","Twirps","Naparizel","Pro4D","FerreMC","Roshambogames","WyLL","finiahn","Boosfer","Fymada","Sorhin","Novagriddy","cristalit","LuigiToan","Yungyx","Peentar","Merffinn","SykerMC","Willsion","Dol9hin","_Tai","CoinMonke","Purpled","Hexatope","What_Max","PukiTV","Reddoons","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Baablu","DumbIsDumb","meta64","Rejoicin","TruOriginal","Rasplin","YaBoiTae","Willerhide"]],
["POV","Name someone who appears in videos by both ParrotX2 and SpokeIsHere.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","R4trick","Lezy","MinuteTech","RealReeon","Naparizel","Pro4d","Ashswag","Roshambogames","WyLL","finiahn","Fymada","Novagriddy","cristalit","Deanthebean9","Rekrap2","Dol9hin","Tai","Purpled","Hexatope","Reddoons","Lamibee","SmileyyMC"]],
["POV","Name someone who appears in videos by both SpokeIsHere and Wemmbu.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","R4trick","MinuteTech","RealReeon","Naparizel","JamatoP","Roshambogames","WyLL","finiahn","Fymada","Novagriddy","cristalit","Dol9hin","Purpled","Hexatope","Reddoons","Tyrad","TREELEAF2021"]],
["POV","Name someone who appears in videos by both FlameFrags and Wemmbu.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","PrinceZam","Loppezz","TheobaldTheBird","Jaden_MAN","TheSorta","Falconu","Lomedy","MinuteTech","Spongs","Twirps","Pro4D","FerreMC","WyLL","Fymada","Willsion","Mixiku","TeamKalal","youri_mc","Arachn1d","Sharpness","AJTHEBOLD","Epaxialfx"]],
["POV","Name someone who appears in videos by both FlameFrags and ParrotX2.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Jaden_MAN","TheSorta","Falconu","Lomedy","nezoshoki","MinuteTech","Spongs","Twirps","Pro4D","FerreMC","WyLL","Fymada","Willsion","youri_mc","RecallingMan"]],
["POV","Name someone who appears in videos by both FlameFrags and SpokeIsHere.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Jaden_MAN","TheSorta","Falconu","Lomedy","MinuteTech","WyLL","Fymada"]],
["Episode","Name someone in either “How I Stole 10,356,000 Duped Items” or “I Uncovered Minecraft's Greatest Secret”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","Wifies","PrinceZam","Leow0ok","Mapicc","ManePear","TheRealSquiddo","Roshambogames","PlanetLord","LuigiToan","Peentar","Merffinn","Jepexx"]],
["Episode","Name someone in either “I Bankrupted Minecraft's Richest Civilization” or “It's Impossible to Find this Player”.",["Wemmbu","ParrotX2","SpokeIsHere","JumperWho","Wifies","Leow0ok","Mapicc","Jaden_MAN","Derapchu","ManePear","ClownPierce","TheRealSquiddo","Kenadian","Spongs","Ashswag","Roshambogames","Boosfer","PlanetLord","Rekrap2","Kierrrr","Its_Dev_","Jepexx"]],
["Episode","Name someone in either “Escaping Proton: Minecraft's Most Secure Prison” or “How I Solved Minecraft's Largest Escape Room”.",["Wemmbu","ParrotX2","JumperWho","Eggchan","Wifies","PrinceZam","Leow0ok","Derapchu","Wato1876","Falconu","ClownPierce","Kenadian","Spongs","Twirps","Rekrap2","Rejoicin","YouriBuilds"]],
["Episode","Name someone in either “I Discovered a Minecraft Sky Civilization” or “The Search for Minecraft's Far Lands”.",["Wemmbu","ParrotX2","LettuceK","Horace Altman","Wifies","Loppezz","TheSorta","Wato1876","Falconu","Arcn","R4trick","nezoshoki","Spongs","Naparizel","RealReeon","Pro4d","finiahn","Sorhin","Pangi","Deanthebean9","LuigiToan","Tai","PukiTV","DumbIsDumb","Lamibee","TruOriginal","ItsLilKae","Yeah_Jaron","Straight"]],
["Episode","Name someone in either “I Got Hunted by a Minecraft Redstone Genius” or “I Got Hunted by Minecraft Bounty Hunters”.",["ParrotX2","JumperWho","Leow0ok","Derapchu","TheSorta","Wato1876","lezy","Nezoshoki","RealReeon","Pro4D","4CVIT","Mixiku_","Hexatope","PukiTV","Nufuli","meta64","RecallingMan","Dimofyy","MrCube6","BitOtter"]],
["Episode","Name someone in either “SOLO Player VS Minecraft Bounty Hunters” or “I Became a Bounty Hunter on the Unstable SMP”.",["Wemmbu","FlameFrags","SpokeIsHere","LettuceK","Leow0ok","Mapicc","Jaden_MAN","Falconu","nezoshoki","Pro4D","Mixiku","PlanetLord","TeamKalal","youri_mc","RecallingMan","Flowtives","SmileyyMC","TREELEAF2021"]],
["Episode","Name someone in either “I Became King of the Unstable SMP” or “2500 Players VS Minecraft Combat Master”.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","PrinceZam","TheobaldTheBird","Leow0ok","Jaden_MAN","Lomedy","MinuteTech","Twirps","Boosfer","Fymada","Purpled","Deputy Ace"]],
["POV","Name someone who appears in at least two ParrotX2 videos in the guide, besides the creator.",["Wemmbu","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","TheobaldTheBird","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","lezy","R4trick","nezoshoki","Spongs","RealReeon","Twirps","Naparizel","Pro4D","Ashswag","finiahn","Boosfer","Fymada","Sorhin","Novagriddy","4CVIT","Deanthebean9","LuigiToan","Rekrap2","Yungyx","Peentar","Merffinn","SykerMC","Willsion","Dol9hin","CoinMonke","Tai","Purpled","Hexatope","Mixiku_","What_Max","PukiTV","Nufuli","Sharooh","Woogiex","Kierrrr","Its_Dev_","PikaTM","DumbIsDumb","Lamibee","meta64","ReinaDrop","Saparata","Dimofyy"]],
["POV","Name someone who appears in at least two Wemmbu videos in the guide, besides the creator.",["ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","TheobaldTheBird","Mapicc","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","Lomedy","TheRealSquiddo","Arcn","lezy","R4trick","Spongs","RealReeon","Twirps","Naparizel","FerreMC","JamatoP","Roshambogames","WyLL","finiahn","Boosfer","Sorhin","LuigiToan","Pangi","Yungyx","Peentar","Merffinn","SykerMC","Dol9hin","Hexatope","Mixiku","What_Max","Block_Facts","Spepticle","Baablu","Sharkilz","Only_A_Squid","ECorridor","ItsLilKae","LuckyMixx","Dione4k"]],
["POV","Name someone who appears in at least two SpokeIsHere videos in the guide, besides the creator.",["Wemmbu","ParrotX2","FlameFrags","JumperWho","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","TheSorta","Wato1876","ManePear","Falconu","TheRealSquiddo","Arcn","R4trick","MinuteTech","RealReeon","Naparizel","Ashswag","JamatoP","Roshambogames","WyLL","Novagriddy","cristalit","PlanetLord","Baconnwaffles0","Jepexx","BeckyTronVIII","Found2","n3tm3tr1x"]],
["Co-stars","Name another player who appeared in the same episode as ClownPierce.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","Fantst","Kenadian","TheRealSquiddo","Arcn","R4trick","lezy","Spongs","Twirps","MinuteTech","Naparizel","FerreMC","WyLL","Roshambogames","Ashswag","finiahn","Sorhin","Boosfer","cristalit","Novagriddy","Rekrap2","Yungyx","4CVIT","Merffinn","SykerMC","Peentar","Willsion","Pangi","LuigiToan","Dol9hin","_Tai","PlanetLord","Deanthebean9","Hexatope","What_Max","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Reddoons","Baconnwaffles0","Lamibee","SmileyyMC","Rejoicin","ItsLilKae","LuckyMixx","ECorridor","Rasplin","YaBoiTae","BeckyTronVIII","pheeabee","Kieng","BranzyCraft","Mugm_","iMajesticRose","Bhovis","LifestealAdmin","Yusai_","CaveUnderscore"]],
["Co-stars","Name another player who appeared in the same episode as Eggchan.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","PrinceZam","Wifies","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Jaden_MAN","Derapchu","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Kenadian","Arcn","lezy","R4trick","Nezoshoki","Lomedy","Spongs","Twirps","MinuteTech","Naparizel","RealReeon","Pro4d","FerreMC","Roshambogames","WyLL","Ashswag","finiahn","Sorhin","Boosfer","cristalit","Novagriddy","Fymada","Pangi","Merffinn","Willsion","Peentar","Yungyx","LuigiToan","Dol9hin","SykerMC","_Tai","Rekrap2","PlanetLord","Deanthebean9","Hexatope","Mixiku","CoinMonke","Purpled","What_Max","PukiTV","Block_Facts","youri_mc","Spepticle","Woogiex","Kierrrr","Its_Dev_","Reddoons","Baconnwaffles0","Lamibee","Rejoicin","ItsLilKae","LuckyMixx","ECorridor","Rasplin","YaBoiTae","BeckyTronVIII","Tyrad","Dione4k","Willerhide","Arachn1d","pheeabee","Kieng","BranzyCraft","Mugm_","YouriBuilds","iMajesticRose","Bhovis","LifestealAdmin","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","DRWHOCOBY","SargeLAW","InfamousJJ","The_Codmaster14","BanditKing"]],
["Co-stars","Name another player who appeared in the same episode as Wifies.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","lezy","R4trick","nezoshoki","RealReeon","Spongs","Twirps","Naparizel","Pro4d","MinuteTech","JamatoP","FerreMC","Roshambogames","WyLL","Ashswag","finiahn","Sorhin","Boosfer","Novagriddy","cristalit","LuigiToan","Peentar","Merffinn","Yungyx","SykerMC","Rekrap2","4CVIT","Willsion","Pangi","Dol9hin","Deanthebean9","_Tai","CoinMonke","PlanetLord","Purpled","Hexatope","TeamKalal","What_Max","PukiTV","Sharooh","Woogiex","Spepticle","Block_Facts","Kierrrr","Its_Dev_","Baablu","PikaTM","youri_mc","Reddoons","DumbIsDumb","Lamibee","Baconnwaffles0","meta64","ECorridor","Sharkilz","Only_A_Squid","SmileyyMC","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","Rejoicin","BeckyTronVIII","Dimofyy","Tyrad","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","BranzyCraft","Mugm_","YouriBuilds","Quakitus","Wailable","dizzyu","iMajesticRose","Bhovis","LifestealAdmin","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz"]],
["Co-stars","Name another player who appeared in the same episode as PrinceZam.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","R4trick","Lomedy","RealReeon","Spongs","Twirps","MinuteTech","Naparizel","JamatoP","FerreMC","Roshambogames","WyLL","Ashswag","Sorhin","Boosfer","Cristalit","Novagriddy","Fymada","LuigiToan","Peentar","Merffinn","Yungyx","SykerMC","Rekrap2","4CVIT","Willsion","Pangi","Dol9hin","_Tai","PlanetLord","Deanthebean9","Purpled","TeamKalal","What_Max","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Baconnwaffles0","Reddoons","Lamibee","Baablu","ECorridor","Sharkilz","Only_A_Squid","SmileyyMC","Rejoicin","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","BeckyTronVIII","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","pheeabee","Kieng","iMajesticRose","Bhovis","LifestealAdmin","SargeRaxby","Deputy Ace","SargeLAW"]],
["Co-stars","Name another player who appeared in the same episode as LettuceK.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","Eggchan","PrinceZam","Wifies","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Jaden_MAN","Derapchu","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Kenadian","lezy","R4trick","nezoshoki","Arcn","Lomedy","Spongs","Twirps","Naparizel","RealReeon","Pro4D","MinuteTech","FerreMC","WyLL","Ashswag","finiahn","Sorhin","Boosfer","Novagriddy","cristalit","Fymada","Pangi","Merffinn","Willsion","Deanthebean9","4CVIT","Dol9hin","_Tai","SykerMC","LuigiToan","CoinMonke","Mixiku","Hexatope","Purpled","Yungyx","What_Max","PukiTV","TeamKalal","Block_Facts","youri_mc","Spepticle","Woogiex","Baablu","Kierrrr","Its_Dev_","PikaTM","Reddoons","Sharooh","DumbIsDumb","meta64","Rejoicin","YaBoiTae","TruOriginal","ItsLilKae","RecallingMan","Flowtives","TREELEAF2021","Arachn1d","Saparata","ReinaDrop","pheeabee","Kieng","BranzyCraft","Mugm_","Quakitus","Wailable","dizzyu","Yeah_Jaron","Straight","Trail","Lukas","Zeraph","SirPig_","SargeRaxby","Deputy Ace","SargeLAW","PrinceTetra","ShoeBilly_"]],
["Co-stars","Name another player who appeared in the same episode as Ashswag.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","TheSorta","Derapchu","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","R4trick","Lezy","nezoshoki","Arcn","Kenadian","Fantst","Naparizel","RealReeon","MinuteTech","Pro4D","Roshambogames","finiahn","JamatoP","WyLL","Novagriddy","cristalit","PlanetLord","Deanthebean9","LuigiToan","CoinMonke","Dol9hin","Tai","Purpled","Rekrap2","Hexatope","PukiTV","Reddoons","Sharooh","PikaTM","Baconnwaffles0","Lamibee","DumbIsDumb","meta64","Jepexx","BeckyTronVIII","Dimofyy","Tyrad","dizzyu","iMajesticRose","Bhovis","LifestealAdmin","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz"]],
["Co-stars","Name another player who appeared in the same episode as Mapicc.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Leow0ok","Loppezz","TheobaldTheBird","Derapchu","TheSorta","Jaden_MAN","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","R4trick","Kenadian","lezy","Lomedy","RealReeon","MinuteTech","Naparizel","Pro4d","Roshambogames","JamatoP","FerreMC","Ashswag","WyLL","finiahn","Sorhin","Boosfer","Cristalit","Novagriddy","Fymada","PlanetLord","LuigiToan","Yungyx","Merffinn","Peentar","SykerMC","Tai","Dol9hin","Deanthebean9","Rekrap2","Hexatope","Purpled","TeamKalal","What_Max","Sharooh","Kierrrr","Its_Dev_","Woogiex","Baconnwaffles0","Reddoons","Lamibee","Jepexx","ECorridor","Sharkilz","Only_A_Squid","BeckyTronVIII","Tyrad","SmileyyMC","TREELEAF2021","Found2","n3tm3tr1x","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","iMajesticRose","Bhovis","LifestealAdmin","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","SargeLAW","Vixuality","DevMCChamp","ItsAli_","DylPickleYT"]],
["Co-stars","Name another player who appeared in the same episode as Kenadian.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","lezy","nezoshoki","R4trick","Arcn","TheRealSquiddo","Spongs","Twirps","Naparizel","Pro4D","MinuteTech","RealReeon","FerreMC","WyLL","Ashswag","finiahn","Sorhin","Boosfer","Cristalit","Novagriddy","Rekrap2","Yungyx","4CVIT","Merffinn","SykerMC","Peentar","Willsion","Pangi","Dol9hin","_Tai","Deanthebean9","Purpled","CoinMonke","Hexatope","What_Max","Woogiex","Kierrrr","Its_Dev_","Spepticle","Baablu","PikaTM","youri_mc","Lamibee","DumbIsDumb","meta64","Sharooh","Baconnwaffles0","SmileyyMC","LuckyMixx","Rejoicin","YaBoiTae","Dimofyy","BeckyTronVIII","Tyrad","YouriBuilds","Quakitus","Wailable","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz"]],
["Co-stars","Name another player who appeared in the same episode as TheobaldTheBird.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","Mapicc","TheSorta","Derapchu","Jaden_MAN","Wato1876","ManePear","Falconu","ClownPierce","Arcn","lezy","Kenadian","Fantst","nezoshoki","R4trick","TheRealSquiddo","Lomedy","Naparizel","RealReeon","Pro4D","MinuteTech","Twirps","WyLL","Ashswag","finiahn","FerreMC","cristalit","Novagriddy","Boosfer","Fymada","Deanthebean9","Purpled","CoinMonke","Rekrap2","Hexatope","Willsion","4CVIT","Yungyx","PukiTV","Lamibee","DumbIsDumb","meta64","PikaTM","Sharooh","Baconnwaffles0","Dimofyy","BeckyTronVIII","Tyrad","Sharpness","AJTHEBOLD","Epaxialfx","Rasplin","Willerhide","Saparata","ReinaDrop","avatardotpng","madmaruu","PierceTRV","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","Marlowww","Venpu","Herobanenair","TomLWSM","qCxsh","Kibaxmc","ThatJacky","Deputy Ace","SargeLAW","PrinceTetra","ShoeBilly_"]],
["Co-stars","Name another player who appeared in the same episode as Rekrap2.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","Fantst","Kenadian","TheRealSquiddo","R4trick","lezy","Spongs","Twirps","Naparizel","MinuteTech","RealReeon","Pro4d","Ashswag","finiahn","WyLL","Sorhin","Boosfer","Novagriddy","cristalit","Yungyx","4CVIT","Merffinn","SykerMC","Peentar","Willsion","Hexatope","What_Max","Woogiex","Kierrrr","Its_Dev_","Baconnwaffles0","SmileyyMC","Rejoicin","BeckyTronVIII","Tyrad","YouriBuilds","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz"]],
["Co-stars","Name another player who appeared in the same episode as ManePear.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","R4trick","lezy","RealReeon","Spongs","Twirps","MinuteTech","Naparizel","Roshambogames","JamatoP","FerreMC","Ashswag","WyLL","Sorhin","Boosfer","Cristalit","Novagriddy","PlanetLord","LuigiToan","Peentar","Merffinn","Yungyx","SykerMC","Rekrap2","4CVIT","Willsion","Pangi","Dol9hin","Tai","Deanthebean9","TeamKalal","What_Max","PukiTV","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Kierrrr","Its_Dev_","Baconnwaffles0","Reddoons","Lamibee","Jepexx","ECorridor","Sharkilz","Only_A_Squid","SmileyyMC","Rejoicin","ItsLilKae","LuckyMixx","Rasplin","YaBoiTae","BeckyTronVIII","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","pheeabee","Kieng","iMajesticRose","Bhovis","LifestealAdmin"]],
["Co-stars","Name another player who appeared in the same episode as JumperWho.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","lezy","R4trick","Nezoshoki","Lomedy","RealReeon","Spongs","Twirps","MinuteTech","Naparizel","Pro4d","JamatoP","Roshambogames","FerreMC","Ashswag","WyLL","finiahn","Sorhin","Boosfer","Cristalit","Novagriddy","Fymada","LuigiToan","Yungyx","Merffinn","Peentar","SykerMC","Rekrap2","4CVIT","Willsion","PlanetLord","Deanthebean9","Dol9hin","_Tai","Hexatope","Mixiku_","Purpled","TeamKalal","What_Max","PukiTV","Sharooh","Woogiex","Spepticle","Block_Facts","Kierrrr","Its_Dev_","Baablu","PikaTM","youri_mc","Baconnwaffles0","Nufuli","meta64","ECorridor","Sharkilz","Only_A_Squid","SmileyyMC","Jepexx","Rejoicin","YaBoiTae","BeckyTronVIII","Tyrad","RecallingMan","Dimofyy","Found2","n3tm3tr1x","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","BranzyCraft","Mugm_","YouriBuilds","Quakitus","Wailable","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","MrCube6","BitOtter","Deputy Ace","SargeLAW","Vixuality","DevMCChamp","ItsAli_","DylPickleYT"]],
["Co-stars","Name another player who appeared in the same episode as Lomedy.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","TheSorta","Jaden_MAN","nezoshoki","Fantst","Spongs","Pro4D","MinuteTech","Twirps","Fymada","Boosfer","Willsion","Purpled","4CVIT","Yungyx","TeamKalal","Baablu","Arachn1d","Flowtives","Saparata","ReinaDrop","creakyv","SargeRaxby","SargeLAW","NotSkrilley","Mistrul","PrinceTetra","ShoeBilly_"]],
["Co-stars","Name another player who appeared in the same episode as FerreMC.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Kenadian","lezy","Arcn","R4trick","Nezoshoki","Spongs","Twirps","Naparizel","Pro4D","Roshambogames","finiahn","WyLL","Boosfer","Novagriddy","Willsion","Peentar","Pangi","SykerMC","Dol9hin","_Tai","Hexatope","Mixiku","CoinMonke","Woogiex","Spepticle","Block_Facts","Kierrrr","Its_Dev_","LuckyMixx","Dione4k","Willerhide","Sharpness","AJTHEBOLD","Epaxialfx","BranzyCraft","Mugm_","DRWHOCOBY"]],
["Co-stars","Name another player who appeared in the same episode as Boosfer.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","Wifies","PrinceZam","Leow0ok","TheobaldTheBird","Mapicc","Jaden_MAN","Derapchu","ManePear","ClownPierce","Kenadian","Fantst","lezy","Lomedy","Spongs","Twirps","MinuteTech","FerreMC","Roshambogames","WyLL","Sorhin","Fymada","Peentar","Rekrap2","Deanthebean9","4CVIT","Dol9hin","_Tai","SykerMC","CoinMonke","Purpled","What_Max","Kierrrr","Its_Dev_","Woogiex","Baablu","PikaTM","youri_mc","YaBoiTae","Quakitus","Wailable","Deputy Ace","SargeLAW"]],
["Co-stars","Name another player who appeared in the same episode as Reddoons.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Leow0ok","Loppezz","Mapicc","TheSorta","Jaden_MAN","Wato1876","ManePear","Falconu","ClownPierce","R4trick","Lezy","nezoshoki","Arcn","Naparizel","RealReeon","MinuteTech","Ashswag","finiahn","WyLL","Novagriddy","cristalit","Deanthebean9","LuigiToan","CoinMonke","Dol9hin","Tai","PlanetLord","Hexatope","Mixiku","PukiTV","Sharooh","PikaTM","Baconnwaffles0","Lamibee","meta64","BeckyTronVIII","TREELEAF2021","dizzyu","iMajesticRose","Bhovis","LifestealAdmin","Trail","Lukas","Zeraph","SirPig_"]],
["Co-stars","Name another player who appeared in the same episode as Derapchu.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Loppezz","Leow0ok","TheobaldTheBird","Mapicc","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Arcn","Kenadian","R4trick","lezy","Nezoshoki","RealReeon","Spongs","Twirps","MinuteTech","Naparizel","Pro4d","JamatoP","Roshambogames","FerreMC","Ashswag","finiahn","WyLL","Sorhin","Boosfer","Cristalit","Novagriddy","LuigiToan","Yungyx","Merffinn","Peentar","SykerMC","Rekrap2","4CVIT","Willsion","PlanetLord","Tai","Dol9hin","Hexatope","Mixiku_","TeamKalal","What_Max","PukiTV","Sharooh","Woogiex","Spepticle","Block_Facts","Kierrrr","Its_Dev_","Baconnwaffles0","Nufuli","meta64","ECorridor","Sharkilz","Only_A_Squid","SmileyyMC","Rejoicin","BeckyTronVIII","Tyrad","RecallingMan","Dimofyy","TruOriginal","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","BranzyCraft","Mugm_","YouriBuilds","Yusai_","CaveUnderscore","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","MrCube6","BitOtter","Ciguato","F1nlo"]],
["Co-stars","Name another player who appeared in the same episode as Fantst.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Arcn","Kenadian","lezy","nezoshoki","R4trick","Lomedy","RealReeon","Spongs","Twirps","Naparizel","Pro4D","JamatoP","Roshambogames","WyLL","Ashswag","finiahn","Sorhin","Boosfer","Cristalit","LuigiToan","Yungyx","Merffinn","Peentar","SykerMC","Rekrap2","4CVIT","Willsion","Pangi","Deanthebean9","Dol9hin","_Tai","Purpled","CoinMonke","TeamKalal","What_Max","Sharooh","Woogiex","Block_Facts","youri_mc","Spepticle","Baablu","Kierrrr","Its_Dev_","PikaTM","Lamibee","DumbIsDumb","meta64","ECorridor","Sharkilz","Only_A_Squid","SmileyyMC","Rejoicin","YaBoiTae","Dimofyy","zyye","Elemental_Man","ItsRyanStuff","Chiffoi","pheeabee","Kieng","Quakitus","Wailable","avatardotpng","madmaruu","PierceTRV","SargeRaxby"]],
["Co-stars","Name another player who appeared in the same episode as Jaden_MAN.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","Horace Altman","LettuceK","Eggchan","PrinceZam","Wifies","Leow0ok","Loppezz","TheobaldTheBird","Mapicc","Derapchu","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Fantst","Kenadian","Arcn","lezy","R4trick","Nezoshoki","Lomedy","Spongs","Twirps","Pro4D","MinuteTech","FerreMC","finiahn","Sorhin","Boosfer","Fymada","Pangi","Merffinn","Willsion","Rekrap2","Hexatope","Mixiku","CoinMonke","Purpled","4CVIT","Yungyx","TeamKalal","Block_Facts","youri_mc","Spepticle","Woogiex","Kierrrr","Its_Dev_","Reddoons","meta64","Rejoicin","Dione4k","Willerhide","RecallingMan","Flowtives","TREELEAF2021","Saparata","ReinaDrop","Arachn1d","pheeabee","Kieng","BranzyCraft","Mugm_","DRWHOCOBY","Trail","Lukas","Zeraph","SirPig_","Deputy Ace","SargeLAW","PrinceTetra","InfamousJJ","The_Codmaster14","BanditKing"]],
["Co-stars","Name another player who appeared in the same episode as Leow0ok.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","Wifies","PrinceZam","Loppezz","TheobaldTheBird","Mapicc","Derapchu","Jaden_MAN","TheSorta","Wato1876","ManePear","Falconu","ClownPierce","TheRealSquiddo","Kenadian","Arcn","R4trick","Lezy","Nezoshoki","Lomedy","Spongs","Twirps","MinuteTech","Naparizel","RealReeon","Pro4d","Roshambogames","FerreMC","Ashswag","JamatoP","WyLL","finiahn","Boosfer","Cristalit","Novagriddy","Fymada","PlanetLord","Willsion","Rekrap2","Tai","Dol9hin","Deanthebean9","Hexatope","4CVIT","Mixiku_","Purpled","PukiTV","TeamKalal","Woogiex","Spepticle","Block_Facts","Kierrrr","Its_Dev_","Baconnwaffles0","Reddoons","Lamibee","Nufuli","meta64","youri_mc","Jepexx","Rejoicin","BeckyTronVIII","Tyrad","RecallingMan","Dimofyy","TruOriginal","Flowtives","SmileyyMC","TREELEAF2021","BranzyCraft","Mugm_","YouriBuilds","iMajesticRose","Bhovis","LifestealAdmin","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Quackenstein123","ThatMidnight","rev3rsalz","MrCube6","BitOtter","Ciguato","F1nlo","Deputy Ace"]],
["Co-stars","Name another player who appeared in the same episode as Fymada.",["Wemmbu","ParrotX2","FlameFrags","SpokeIsHere","JumperWho","LettuceK","Horace Altman","Eggchan","PrinceZam","TheobaldTheBird","Leow0ok","Mapicc","Jaden_MAN","Lomedy","MinuteTech","Twirps","Boosfer","Purpled","4CVIT","Yungyx","Saparata","ReinaDrop","Deputy Ace","SargeLAW","PrinceTetra","ShoeBilly_"]]
]
// Searchable episode guide
const episodes = [
["How to Destroy the Unstable SMP",["SpokeIsHere","JamatoP","Wemmbu","TheRealSquiddo","Roshambogames","Derapchu","Fantst","JumperWho"],13],
["This Button Destroys the World",["ParrotX2","Wemmbu","Roshambogames","Fantst","JumperWho","Derapchu"],14],
["Breaking Into Minecraft's Most Illegal Vault",["Wemmbu","SpokeIsHere","JamatoP","ParrotX2","Tyrad","RealReeon","Sharkilz","Only_A_Squid"],15],
["How I Stole 10,356,000 Duped Items",["SpokeIsHere","Mapicc","Roshambogames","ManePear","FlameFrags","Leow0ok","TheRealSquiddo","PlanetLord","Jepexx"],16],
["I Uncovered Minecraft's Greatest Secret",["ParrotX2","Wifies","SpokeIsHere","PrinceZam","Wemmbu","FlameFrags","ManePear","LuigiToan","Peentar","Merffinn"],17],
["It's Impossible to Catch this Player",["Wemmbu","PrinceZam","SpokeIsHere","ParrotX2","JamatoP","TheRealSquiddo","Loppezz","LuigiToan","ManePear","FlameFrags","Mapicc","Wifies","Fantst","JumperWho","Derapchu","Yungyx","Horace Altman","ECorridor","Sharooh","Sharkilz","Sorhin","Merffinn","RealReeon","Only_A_Squid","Arcn","TeamKalal","What_Max","zyye","Elemental_Man","Peentar","ItsRyanStuff","SykerMC","Chiffoi"],18],
["I Broke into Minecraft's Most Secure Prison",["ParrotX2","Rekrap2","Derapchu","Fantst","JumperWho","Kenadian","Wifies","PrinceZam","Yungyx","ManePear","FlameFrags","4CVIT","Loppezz","ClownPierce","Merffinn","Sorhin","SykerMC","Woogiex","Peentar","What_Max","SmileyyMC","Willsion"],19],
["I Created Minecraft's Greatest Civilization",["Wemmbu","Eggchan","PrinceZam","Pangi","FlameFrags","ManePear","Horace Altman","ParrotX2","ClownPierce","TheRealSquiddo","LettuceK","Fantst","Rejoicin","Spongs","Jaden_MAN","Sorhin","Merffinn","Block_Facts","youri_mc","pheeabee","Spepticle","Twirps","Kieng"],20],
["I Got Hunted by Minecraft's Deadliest Players",["ParrotX2","ClownPierce","Wifies","Leow0ok","JumperWho","Derapchu","FerreMC","Wemmbu","Eggchan","FlameFrags","Jaden_MAN","Spongs","LettuceK","TheRealSquiddo","BranzyCraft","Woogiex","Mugm_","Willsion","Spepticle","Block_Facts","Twirps"],21],
["Why I Destroyed the Unstable SMP",["Wemmbu","Eggchan","ParrotX2","SpokeIsHere","Mapicc","Wifies","PrinceZam","FlameFrags","ManePear","FerreMC","Boosfer","Roshambogames","Peentar","Kierrrr","Its_Dev_","Woogiex"],22],
["I Bankrupted Minecraft's Richest Civilization",["SpokeIsHere","Mapicc","Ashswag","PlanetLord","TheRealSquiddo","ManePear","JumperWho","Roshambogames","Wemmbu","Jepexx"],23],
["It's Impossible to Find this Player",["ParrotX2","Wifies","Jaden_MAN","Spongs","Boosfer","Wemmbu","ClownPierce","Rekrap2","JumperWho","Kenadian","Derapchu","Leow0ok","Kierrrr","Its_Dev_"],24],
["Unstable SMP: The PrinceZam Empire War",["Wemmbu","Eggchan","ParrotX2","Wifies","PrinceZam","Pangi","ManePear","Yungyx","FlameFrags","Loppezz","LuigiToan","WyLL","Roshambogames","ClownPierce","Horace Altman","ItsLilKae","Block_Facts","LuckyMixx","Sorhin","Merffinn","Dol9hin","ECorridor","Peentar","What_Max","SykerMC","Rasplin","YaBoiTae"],25],
["How I Escaped Minecraft's Largest Prison",["Wemmbu","ClownPierce","PrinceZam","Eggchan","FerreMC","Pangi","Kenadian","Loppezz","Horace Altman","Spepticle","SykerMC","Dol9hin","LuckyMixx","_Tai","Twirps"],26],
["Escaping Proton: Minecraft's Most Secure Prison",["ParrotX2","Kenadian","Wifies","Rekrap2","JumperWho","Derapchu","Leow0ok","Wemmbu","Spongs","Rejoicin","Falconu","Eggchan","Twirps","YouriBuilds"],27],
["I Built Minecraft's Safest Civilization",["ParrotX2","Wifies","Deanthebean9","Kenadian","Horace Altman","4CVIT","Boosfer","Fantst","LettuceK","JumperWho","WyLL","Dol9hin","What_Max","Baablu","Kierrrr","Its_Dev_","Quakitus","_Tai","YaBoiTae","Twirps","Sorhin","SykerMC","Wailable","lezy","PikaTM","youri_mc"],28],
["How I Solved Minecraft's Largest Escape Room",["Wemmbu","PrinceZam","Wato1876","ClownPierce","Eggchan"],29],
["I Survived Minecraft's Most Corrupt City",["ParrotX2","Wifies","Deanthebean9","Reddoons","LuigiToan","Ashswag","LettuceK","CoinMonke","R4trick","finiahn","PukiTV","Lezy","Novagriddy","dizzyu","Dol9hin","cristalit","nezoshoki","Naparizel","Tai","Sharooh","Arcn","PikaTM","RealReeon","TheSorta"],30],
["I Got Hunted by the Minecraft Mafia",["SpokeIsHere","Mapicc","Ashswag","MinuteTech","PlanetLord","TheRealSquiddo","ManePear","Loppezz","Falconu","ParrotX2","Wemmbu","Derapchu","JumperWho","Leow0ok","Roshambogames","PrinceZam","JamatoP","Baconnwaffles0","TheSorta","Arcn","Cristalit","Tai","Novagriddy","Naparizel","Dol9hin","RealReeon","R4trick"],31],
["I Discovered a Minecraft Sky Civilization",["Wemmbu","Pangi","Wato1876","Loppezz","LettuceK","Horace Altman","TruOriginal","Spongs","Yeah_Jaron","Straight","Naparizel","Arcn","DumbIsDumb","ItsLilKae"],32],
["The Search for Minecraft's Far Lands",["ParrotX2","Wifies","Deanthebean9","Falconu","Wato1876","Horace Altman","LuigiToan","R4trick","finiahn","Tai","PukiTV","RealReeon","DumbIsDumb","Sorhin","nezoshoki","TheSorta","Lamibee","Pro4d"],33],
["I Infiltrated The Minecraft Mafia",["SpokeIsHere","Ashswag","PlanetLord","Leow0ok","MinuteTech","Mapicc","ParrotX2","Wifies","Deanthebean9","ManePear","Wemmbu","Reddoons","Eggchan","ClownPierce","PrinceZam","Wato1876","Loppezz","Falconu","WyLL","Baconnwaffles0","iMajesticRose","BeckyTronVIII","Bhovis","LifestealAdmin","cristalit","Lamibee","Novagriddy","TheSorta","Naparizel","Arcn"],34],
["I Mastered Minecraft Combat",["Wemmbu","ManePear","FlameFrags","Eggchan","SpokeIsHere","Loppezz","LettuceK","WyLL","ParrotX2","TheobaldTheBird","Falconu","Arcn","Naparizel","cristalit","lezy","TheSorta","PukiTV","RealReeon"],35],
["Unstable SMP: The First War",["ParrotX2","Wifies","TheobaldTheBird","Kenadian","Wato1876","Deanthebean9","Falconu","Horace Altman","Fantst","Ashswag","FlameFrags","Purpled","Naparizel","Lamibee","Cristalit","nezoshoki","R4trick","lezy","DumbIsDumb","meta64","PikaTM","TheSorta","Pro4D","Dimofyy","CoinMonke","avatardotpng","madmaruu","finiahn","Sharooh","Arcn","PierceTRV"],36],
["Unstable SMP: Doomsday",["ParrotX2","Wifies","Ashswag","SpokeIsHere","Wemmbu","Mapicc","Eggchan","Kenadian","Wato1876","Horace Altman","JumperWho","TheobaldTheBird","Derapchu","Rekrap2","ClownPierce","FlameFrags","TheRealSquiddo","Falconu","R4trick","finiahn","Yusai_","Naparizel","TheSorta","Novagriddy","Hexatope","lezy","CaveUnderscore"],37],
["Unstable SMP: The Mafia",["Wemmbu","Eggchan","ClownPierce","FerreMC","ParrotX2","SpokeIsHere","Wifies","Wato1876","Kenadian","Mapicc","Falconu","TheobaldTheBird","Loppezz","FlameFrags","Naparizel","lezy","TheSorta","Novagriddy","Arcn","finiahn","R4trick"],38],
["The End of the Minecraft Mafia",["SpokeIsHere","Ashswag","Mapicc","MinuteTech","TheRealSquiddo","ParrotX2","Wifies","Kenadian","Wato1876","TheobaldTheBird","JumperWho","Rekrap2","Derapchu","Eggchan","FlameFrags","Leow0ok","Falconu","WyLL","Cash","Nico","Hannahxxrose","im_a_squid_kid","Wallibear","Baconnwaffles0","Quackenstein123","BeckyTronVIII","finiahn","R4trick","RealReeon","Novagriddy","Tyrad","TheSorta","cristalit","ThatMidnight","Hexatope","Lezy","rev3rsalz","Pro4d"],39],
["Unstable SMP: The Eggchan Empire",["Wemmbu","Eggchan","Wato1876","Loppezz","Spongs","Jaden_MAN","FerreMC","Pangi","Horace Altman","Arcn","Dione4k","lezy","R4trick","Pro4D","Nezoshoki","finiahn","TheSorta","Hexatope","Mixiku","CoinMonke","Willerhide","DRWHOCOBY"],43],
["I Got Hunted by a Minecraft Redstone Genius",["ParrotX2","MrCube6","Derapchu","Leow0ok","JumperWho","Nufuli","4CVIT","Wato1876","Mixiku_","lezy","TheSorta","RecallingMan","Nezoshoki"],44],
["I Got Hunted by Minecraft Bounty Hunters",["ParrotX2","JumperWho","Leow0ok","Nufuli","Derapchu","Wato1876","BitOtter","RealReeon","meta64","Pro4D","Mixiku_","Hexatope","Dimofyy","TheSorta","nezoshoki","PukiTV"],47],
["I Got Hunted by a Minecraft Hacker",["ParrotX2","Nufuli","Leow0ok","TruOriginal","Derapchu","4CVIT","Wato1876","Ciguato","R4trick","F1nlo"],53],
["How I SURVIVED a Hardcore Minecraft Tournament",["Wemmbu","FlameFrags","Loppezz","FerreMC","WyLL","TheobaldTheBird","Sharpness","Horace Altman","AJTHEBOLD","Epaxialfx","Willsion"],62],
["Dominating Minecraft's Deadliest PVP Tournament",["FlameFrags","Wemmbu","FerreMC","TheobaldTheBird","Sharpness","WyLL","Loppezz","Horace Altman","Willsion","Epaxialfx","AJTHEBOLD"],63],
["SOLO Player VS Minecraft Bounty Hunters",["FlameFrags","LettuceK","Falconu","Leow0ok","Jaden_MAN","TeamKalal","nezoshoki","RecallingMan","youri_mc","Mixiku","Pro4D","Flowtives"],65],
["Unstable SMP: The Great Farm War",["FlameFrags","Lomedy","Spongs","Willsion","creakyv","Pro4D","TheSorta","nezoshoki"],74],
["Orbital Strike Cannon vs Unstable SMP",["Wemmbu","Loppezz","LettuceK","FlameFrags","Falconu","Jaden_MAN","Horace Altman","Reddoons","Hexatope","Mixiku","meta64","Trail","Lukas","Zeraph","SirPig_","TREELEAF2021"],77],
["I Became a Bounty Hunter on the Unstable SMP",["SpokeIsHere","Leow0ok","Mapicc","FlameFrags","Wemmbu","PlanetLord","SmileyyMC","TREELEAF2021"],82],
["Finding the Tomb of the Minecraft Mafia",["ParrotX2","TheobaldTheBird","Marlowww","Rasplin","CoinMonke","Venpu","Willerhide","Herobanenair","Pro4D","TomLWSM","qCxsh","Kibaxmc","nezoshoki","ThatJacky"],100],
["I Became a Prisoner on the Unstable SMP",["Wemmbu","ParrotX2","SpokeIsHere","FlameFrags","LettuceK","Loppezz","PrinceZam","Fantst","Baablu"],103],
["Escaping Prison on the Unstable SMP",["Wemmbu","SpokeIsHere","PrinceZam","Fantst","Loppezz","LettuceK","Lomedy","Baablu","SargeRaxby"],106],
["2 Minecraft Pros VS 1000 Hunters",["ParrotX2","Wemmbu","LettuceK","TheobaldTheBird","Boosfer","Eggchan","Jaden_MAN","CoinMonke","Purpled"],119],
["I Became King of the Unstable SMP",["ParrotX2","TheobaldTheBird","LettuceK","Boosfer","Wemmbu","FlameFrags","SpokeIsHere","JumperWho","MinuteTech","Jaden_MAN","PrinceZam","Fymada","Horace Altman","Leow0ok","Deputy Ace","Purpled","Twirps"],125],
["4 Minecraft Pros VS 2500 Players",["SpokeIsHere","ParrotX2","Wemmbu","FlameFrags","Leow0ok","JumperWho","Mapicc","PrinceZam","MinuteTech","LettuceK","Eggchan","TheobaldTheBird","Jaden_MAN","Fymada","Horace Altman","Lomedy","Purpled"],126],
["Unstable SMP: The LAW",["Wemmbu","TheobaldTheBird","LettuceK","Boosfer","FlameFrags","SpokeIsHere","JumperWho","MinuteTech","Jaden_MAN","PrinceZam","Fymada","Horace Altman","Lomedy","Mapicc","Eggchan","SargeLAW","Purpled"],127],
["2500 Players VS Minecraft Combat Master",["FlameFrags","TheobaldTheBird","LettuceK","Wemmbu","ParrotX2","SpokeIsHere","JumperWho","MinuteTech","Lomedy","Jaden_MAN","PrinceZam","Fymada","Horace Altman","Leow0ok"],128],
["I Joined the Minecraft LAW",["FlameFrags","LettuceK","Spongs","Wemmbu","Lomedy","Arachn1d","Twirps","TeamKalal"],134],
["1000 Players Simulate MIST War in Minecraft",["FlameFrags","NotSkrilley","Lomedy","Twirps","TeamKalal","Flowtives","Mistrul"],141],
["Unstable SMP: Civil War",["ParrotX2","TheobaldTheBird","FlameFrags","Saparata","Lomedy","Fymada","4CVIT","Yungyx","Wemmbu","Jaden_MAN","LettuceK","ReinaDrop","PrinceTetra"],147],
["1000 Players Simulate PRISON in Hardcore Minecraft",["SpokeIsHere","JamatoP","Mapicc","JumperWho","Vixuality","DevMCChamp","ItsAli_","Found2","n3tm3tr1x"],149],
["Unstable SMP: Civil War FINALE",["ParrotX2","FlameFrags","Wemmbu","TheobaldTheBird","Saparata","Lomedy","Fymada","Horace Altman","LettuceK","ReinaDrop","ShoeBilly_"],152],
["1000 Players Simulate THE PURGE in Minecraft",["Wemmbu","Yungyx","Jaden_MAN","Arachn1d","Eggchan","Dione4k","InfamousJJ","The_Codmaster14","BanditKing"],153],
["1000 Players Simulate HUNGER GAMES in Hardcore Minecraft",["SpokeIsHere","Mapicc","JumperWho","JamatoP","DylPickleYT","Found2","n3tm3tr1x"],155],
["1000 Players Build END Civilization in Hardcore Minecraft",["SpokeIsHere","MinuteTech","JamatoP","Commander","TimeDeo"],160]
]
const aliases = {"wemmbu":["wem","wembu"],"parrotx2":["parrot"],"flamefrags":["flame"],"spokeishere":["spoke"],"wifies":[],"kenadian":[],"jumperwho":["jumper"],"rekrap2":["rekrap"],"theobaldthebird":["theo","theobald"],"derapchu":[],"wato1876":["wato"],"r4trick":["ratrick"],"f1nlo":["finlo"],"lettucek":["lettuce"],"morr0w":["morrow"],"circusmaximus":["circus"],"corporalpaul":["paul"],"sargelaw":["sarge"],"lawcity":[],"capitalcity":["capitol city"],"mafiacity":["invisible mafia city"],"merchantcity":[],"piratecity":[],"law":[],"invisiblemafia":["mafia","invis mafia"],"district13":["d13","resistance"],"null":[],"bountyassassinteam":["bat"],"pirates":[],"warriors":[],"netherkingdom":[],"kingdomofthecaves":["cave kingdom"],"cindercrest":[],"vanguard":[],"wraiths":[],"soulkeepers":[],"spokegalacticempire":["sge"],"avengers":[],"treasurehunters":[],"jumperwhosspies":["jumpers spies"],"capitolcitypoliceforce":["capital city police force"],"eggchan":["egg"],"horacealtman":["horace"],"jadenman":["jaden"],"leow0ok":["leo","leowook"],"therealsquiddo":["squiddo"],"princezam":["zam"],"clownpierce":["clown"],"minutetech":["minute"],"manepear":["mane"],"mapicc":["mapic"],"deputyace":["ace"],"theg0dofwar":["godofwar"],"sargeraxby":["raxby"],"theoroboros":["oroboros","ouroboros"],"notskrilley":["skrilley"],"roshambogames":["roshambo","ro"],"batheadquarters":["bat hq"],"enderpearl":["pearl"],"totemofundying":["totem"],"orbitalstrikecannon":["orbital cannon","orbital strike"],"tntminecart":["tnt cart"],"enderpearlstasischamber":["stasis chamber","stasis"],"windcharge":["wind charges"],"jamatop":["jamato"],"reinadrop":["reina"],"ferremc":["ferre"],"itzrealme":["itz"],"ashswag":["ashswagg","ash"],"farlandscivilization":["farlands civ"]}
const bank=questions.map(([topic,q,names])=>({topic,q,opts:names.map((n,i)=>[n,10+10*Math.round(9*i/(names.length-1)),[n,...(aliases[norm(n)]||[])].map(norm)])}))
function guide(){
window.scrollTo(0,0)
game.className='box'
game.innerHTML='<div class=tag>Unstable SMP</div><h2>Episode guide</h2><p class=muted>Questions use these 53 selected videos and their cast lists. Open a title to see the players, or search for a name.</p>'+menu()+'<input id=filterText placeholder="Search titles or players" aria-label="Search guide" style="margin-top:20px"><div id=results style="text-align:left"></div>'
filterText.oninput=()=>{const matches=episodes.filter(([t,c])=>norm(t+c.join(' ')).includes(norm(filterText.value)))
results.innerHTML=matches.map(([t,c])=>'<details style="border-top:1px solid #584772;padding:12px 0"><summary style="cursor:pointer">'+t+'</summary><p class=tag>'+c[0]+' POV</p><p class=muted>'+c.join(', ')+'</p></details>').join('')||'No matches'}
filterText.oninput()
}
let date=new Date().toDateString(),key='uk100:'+date,deck,mode,clock,end,players,turn,index,active,seed,streak,best,order
function read(k){try{return +localStorage.getItem(k)}catch{return 0}}
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
// Shared UI helpers
const btn=(label,fn,style='')=>'<button class="'+style+'" onclick="'+fn+'">'+label+'</button>'
const escapeName=s=>s.replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
const menu=()=>btn('Back to home','home()','link')
// Original pixel symbols. Each character represents a pixel in the icon.
const pixels = {
  home: ['...X...', '..XXX..', '.XXXXX.', 'XXXXXXX', '.XXXXX.', '.XX.XX.', '.XX.XX.'],
  sun:  ['X..X..X', '.XXXXX.', '.X...X.', 'XX.X.XX', '.X...X.', '.XXXXX.', 'X..X..X'],
  die:  ['XXXXXXX','X.....X','X.X.X.X','X..X..X','X.X.X.X','X.....X','XXXXXXX'],
  loop: ['.......','.......','.XX.XX.','X..X..X','.XX.XX.','.......','.......'],
  duo:  ['.XX.XX.','.XX.XX.','.......','.XX.XX.','XXXXXXX','X.X.X.X','.......'],
  book: ['.......','XXX.XXX','X..X..X','X..X..X','X..X..X','XXXXXXX','...X...']
};

function icon(name) {
  const blocks = pixels[name].map((row,y) =>
    [...row].map((p,x) => p==='X' ? `M${x} ${y}h1v1h-1z` : '').join('')
  ).join('');
  return `<svg aria-hidden="true" viewBox="0 0 7 7" fill="currentColor" shape-rendering="crispEdges"><path d="${blocks}"/></svg>`;
}

function home() {
  disconnect();clearInterval(clock);
  window.scrollTo(0,0);
  game.className = 'home';
  const daily = read(key);
  const tile = (id,name,note,action,style='') =>
    btn(icon(id)+'<span>'+name+'</span><em>'+note+'</em>', action, 'mode '+style);
  game.innerHTML = `
    <div class="tag">Unstable SMP Trivia</div>
    <h1>
      <span class="flag rebels" aria-hidden="true">D13</span>
      <canvas id="logo" width="47" height="17" aria-label="Unstable Krillion">Unstable Krillion</canvas>
      <span class="flag law" aria-hidden="true">LAW</span>
    </h1>
    ${document.getElementById('protagonists').innerHTML}
    <p>100 questions · 25 seconds per turn<br>Rarer answers earn more points.</p>
    <div class="choices">
      ${tile('sun', daily?'Replay daily':'Daily challenge', daily?(daily-1)+'/700':'7 rounds','start(0)','primary')}
      ${tile('die','Shuffle','7 rounds','start(1)')}
      ${tile('loop','Infinite','Endless','start(2)')}
      ${tile('duo','Multiplayer','2–6 players','multiplayer()')}
      ${tile('book','Episode guide','53 videos','guide()','guide')}
    </div>
    <small>Best score · ${read('uk100Best')} / 700</small>
  `;
  titleArt();
}

if(typeof document!=='undefined'){
document.getElementById('homeButton').innerHTML = icon('home')+'Home';
document.getElementById('homeButton').onclick = home;
document.getElementById('helpButton').onclick = () => help.showModal();
document.getElementById('closeHelp').onclick = () => help.close();

}
function setup(n=2){
window.scrollTo(0,0)
game.className='box';game.innerHTML='<div class=tag>Multiplayer</div><h2>Pass & play</h2><p class=muted>One device, seven questions. Take turns in private. Everyone sees the scores after each round.</p><div class=row style="margin-bottom:16px">'+btn('−','resizeParty(-1)')+'<strong style="min-width:105px" id=count></strong>'+btn('+','resizeParty(1)')+'</div><form id=party><div id=names></div><button class=primary>Start match</button></form>'+menu()
resizeParty(n)
party.onsubmit=e=>{e.preventDefault();start(3,[...names.children].map((el,i)=>escapeName(el.value.trim()||el.placeholder)))}
}
function resizeParty(delta){
let n=Math.min(6,Math.max(2,names.children.length+delta))
while(names.children.length>n)names.lastChild.remove()
while(names.children.length<n)names.insertAdjacentHTML('beforeend','<input maxlength=16 autocomplete=off aria-label="Player '+(names.children.length+1)+'" placeholder="Player '+(names.children.length+1)+'">')
count.textContent=n+' players'
}
// Round selection and scoring
function shuffle(a){for(let i=a.length-1;i>0;i--){seed=seed*16807%2147483647;let j=Math.floor(seed/2147483647*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function draw(){
let pool=shuffle(bank.slice())
if(mode===2){if(pool.at(-1)===active)pool.unshift(pool.pop());return pool}
return shuffle(['World','Co-stars','Roster','Storylines','Episode','Episode','POV'].map(t=>pool.splice(pool.findIndex(q=>q.topic===t),1)[0]))
}
function start(m,list=['You']){
clearInterval(clock);window.scrollTo(0,0)
mode=m;seed=m===0?[...date].reduce((a,b)=>(a*31+b.charCodeAt(0))%2147483647,1):1+Math.floor(Math.random()*2147483646)
players=list.map(name=>({name,score:0,hits:0,answers:[]}));index=streak=best=0;game.className='box';deck=draw();nextRound()
}
function nextRound(){
if(mode!==2&&index===7)return finish()
if(!deck.length)deck=draw()
active=deck.pop();turn=0;order=players.map((_,i)=>players[(i+index)%players.length]);index++;if(mode===3)handoff();else round()
}
const label=()=>'<div class=tag>Round '+index+(mode===2?' / ∞':' / 7')+'</div>'
function handoff(){game.innerHTML=label()+'<h2>'+order[turn].name+'’s turn</h2><p>Pass the device. Other players, look away!</p><p class=muted>Turn '+(turn+1)+' of '+players.length+' · 25 seconds</p>'+btn('I’m ready','round()','primary')+menu()}
function round(){
window.scrollTo(0,0)
clearInterval(clock);let p=order[turn]
game.innerHTML='<div class=row>'+label()+'<b>'+p.score+' pts</b></div><progress id=bar max=25000 value=25000></progress><div class=muted id=secs>25 seconds</div><h2>'+active.q+'</h2><p class=muted>'+active.opts.length+' accepted answers · '+(mode===3?p.name:mode===2?'Streak '+streak:active.topic)+'</p><form id=entry><input id=guess autocomplete=off autocapitalize=off spellcheck=false placeholder="Type one answer" aria-label="Answer"><button class=primary>Lock in answer</button></form><div id=msg role=status></div>'+btn('Pass this round','reveal(null,false)','link')+(mode===2?btn('End run','finish()','link'):'')
guess.focus();end=Date.now()+25000;entry.onsubmit=e=>{e.preventDefault();if(Date.now()>=end)return reveal(null,true)
let v=norm(guess.value),hit=active.opts.find(a=>a[2].includes(v));if(hit)reveal(hit);else{msg.textContent='Not in this answer list. Try again!';guess.select();guess.focus()}}
clock=setInterval(()=>{let left=end-Date.now();if(left<=0)return reveal(null,true);bar.value=left;secs.textContent=Math.ceil(left/1000)+'s left'},80)
}
const line=(a,b)=>'<div class="row line"><span>'+a+'</span><b>'+b+'</b></div>'
const ranking=()=>players.slice().sort((a,b)=>b.score-a.score)
function reveal(hit,timeout){
clearInterval(clock);let name=hit?hit[0]:timeout?'Time’s up':'Passed',pts=hit?hit[1]:0,p=order[turn++];p.answers.push([name,pts]);p.score+=pts;if(pts)p.hits++
if(mode===3&&turn<players.length)return handoff()
if(mode===2){streak=pts?streak+1:0;best=Math.max(best,streak);save('uk100Streak',Math.max(best,read('uk100Streak')));save('uk100Endless',Math.max(read('uk100Endless'),p.score))}
game.innerHTML=(mode===3?label()+'<h2>Round results</h2>'+ranking().map(a=>line(a.name+' · '+a.answers.at(-1)[0],'+'+a.answers.at(-1)[1]+' / '+a.score+' pts')).join(''):'<div class=tag>'+(pts===100?'Legendary':pts>=60?'Rare find':pts?'Correct':'Round over')+'</div><h2>'+name+'</h2><div class=score>+'+pts+'</div>')+'<p class=muted>Top answer · '+active.opts.at(-1)[0]+' (100 pts)</p><details style="margin-bottom:18px"><summary style="cursor:pointer">All '+active.opts.length+' answers</summary><div style="max-height:200px;overflow:auto">'+active.opts.slice().reverse().map(a=>line(a[0],a[1])).join('')+'</div></details>'+btn(index===7&&mode!==2?'See results':'Next round','nextRound()','primary')+(mode===2?btn('End run · '+p.score+' pts','finish()','link'):'')
}
function finish(){
clearInterval(clock);let p=players[0],score=p.score
if(mode===3){let sorted=ranking(),w=sorted.filter(x=>x.score===sorted[0].score);game.innerHTML='<div class=tag>Final standings</div><h2>'+(w.length>1?'Tie! '+w.map(x=>x.name).join(' & '):w[0].name+' wins!')+'</h2>'+sorted.map(x=>line(x.name+' · '+x.hits+'/7 correct',x.score+' pts')).join('')+'<br>'+btn('Rematch','start(3,players.map(p=>p.name))','primary')+menu();return}
if(mode===2){game.innerHTML='<div class=tag>Infinite mode</div><h2>'+score+' points</h2>'+line('Correct',p.hits+' / '+p.answers.length)+line('Longest streak',best)+line('Best streak ever',read('uk100Streak'))+line('Best infinite score',read('uk100Endless'))+'<br>'+btn('New infinite run','start(2)','primary')+menu();return}
if(!mode&&!read(key))save(key,score+1);save('uk100Best',Math.max(score,read('uk100Best')))
game.innerHTML='<div class=tag>'+(mode?'Shuffle':'Daily challenge')+' complete</div><h2>'+score+' / 700 points</h2>'+p.answers.map(([n,s],i)=>line((i+1)+'. '+n,'+'+s)).join('')+'<p class=muted>'+p.hits+' correct · Best '+read('uk100Best')+'</p>'+btn('Play a shuffled run','start(1)','primary')+menu()
}

// Network multiplayer. All devices use the same origin and server clock.
let session=null;
function post(data){
  return fetch('/play',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data),keepalive:data.action==='leave',
    signal:AbortSignal.timeout(7500)}).then(async response=>{
      const state=await response.json();
      if(!response.ok || state.error)throw Error(state.error||'Server unavailable');
      return state;
    });
}
function disconnect(){

  if(!session)return;
  let old=session;
  session=null;
  clearTimeout(old.timer);
  clearInterval(old.tick);
  if(old.token)post({action:'leave',token:old.token}).catch(()=>{});
}
function panel(html){
  game.className='box network';
  game.innerHTML='<div class="tag">Multiplayer</div>'+html;
  window.scrollTo(0,0);
}
function multiplayer(note=''){
  disconnect();
  panel('<h2>Choose a match</h2>'+
    (note?'<p role="alert">'+escapeName(note)+'</p>':'')+
    '<p class="muted">Different devices</p>'+
    btn('Quick Match · Random rival',"connectGame('quick')",'primary')+
    btn('Party · Create or join','partyMenu()')+
    '<p class="muted">One device</p>'+btn('Pass & play · 2–6 players','setup()')+
    (location.protocol==='file:'?serverTip():'')+menu());
}
function serverTip(){
  return '<p class="muted">For separate devices, run <code>node server.js</code> in the game folder on one computer. Open the same network address it prints on every device. Keep the server running.</p>';
}
function partyMenu(){
  panel('<h2>Party room</h2>'+btn('Create party',"connectGame('create')",'primary')+
    '<form id="joinForm"><label for="roomCode">Have a party code?</label><input id="roomCode" autocomplete="off" maxlength="6" minlength="6" required placeholder="ABC123"><button>Join party</button></form>'+
    btn('Back','multiplayer()','link'));
  document.getElementById('joinForm').onsubmit=e=>{
    e.preventDefault();connectGame('join',document.getElementById('roomCode').value);
  };
}
function connectGame(action,code=''){
  if(!/^https?:$/.test(location.protocol)){
    panel('<h2>Start the shared server</h2>'+serverTip()+btn('Back','multiplayer()','link'));return;
  }
  disconnect();
  const s=session={token:null,stamp:'',pending:null};
  panel('<h2>Connecting…</h2>'+btn('Cancel','multiplayer()','link'));
  async function poll(){
    if(session!==s)return;
    s.busy=true;
    let data=s.token?(s.pending||{action:'state'}):{action,code};
    s.pending=null;
    try{
      const state=await post({...data,token:s.token});
      if(session!==s){
        if(!s.token)post({action:'leave',token:state.token}).catch(()=>{});
        return;
      }
      s.token=state.token;
      renderMatch(s,state);
      if(['done','left'].includes(state.phase)){disconnect();return}
      s.busy=false;
      s.timer=setTimeout(poll,s.pending?0:750);
    }catch(error){
      if(session===s) multiplayer(error.message==='Failed to fetch'?'Could not reach the game server. Check your connection.':error.message);
    }
  }
  s.send=data=>{
    s.pending=data;
    if(!s.busy){clearTimeout(s.timer);poll()}
  };
  poll();
}
function renderMatch(s,state){
  const {phase,index,players:group}=state;
  const me=group.find(x=>x.me);
  const cancel=btn('Leave match','multiplayer()','link');
  const stamp=JSON.stringify([phase,index,state.locked,phase==='party'?group:null]);
  const heading='<h2>Round '+(index+1)+' / 7</h2>';
  const names=group.map(x=>line(x.name+(x.me?' (you)':''),x.score+' pts')).join('');
  if(stamp!==s.stamp){
    s.stamp=stamp;
    clearInterval(s.tick);
    if(phase==='queue')panel('<h2>Looking for a rival…</h2><p>You’re '+me.name+'. Waiting for another player to queue on this server.</p>'+cancel);
    if(phase==='party'){
      panel('<h2>Party code</h2><div class="code">'+state.code+'</div><p class="muted">Share this code with friends on this server. '+group.length+' / 6 joined.</p>'+names+
      (state.host&&group.length>=2?btn('Start match',"session.send({action:'start'})",'primary'):'<p>'+(state.host?'Waiting for another player…':'Waiting for the host…')+'</p>')+cancel);
    }
    if(phase==='left')panel('<h2>Match ended</h2><p>The other players disconnected.</p>'+btn('Choose another match','multiplayer()'));
    if(phase==='play'){
      panel('<div class="row"><b>'+me.name+'</b><b>'+me.score+' pts</b></div><progress id="netBar" max="25000"></progress><div id="remaining"></div>'+
        '<p class="muted">Round '+(index+1)+' / 7 · '+state.count+' accepted answers</p><h2>'+state.prompt+'</h2>'+
        (state.locked?'<p>Turn complete. Waiting for the others…</p>':
        '<form id="netForm"><input id="netAnswer" aria-label="Answer" placeholder="Type one answer" maxlength="80" autocomplete="off"><button class="primary">Lock in answer</button></form><div role="status" id="feedback"></div>'+
        btn('Pass this round',"session.send({action:'answer',pass:true,index:"+index+"})",'link'))+cancel);
      if(!state.locked){
        const field=document.getElementById('netAnswer');
        field.focus();
        document.getElementById('netForm').onsubmit=e=>{
          e.preventDefault();s.send({action:'answer',index,guess:field.value});
        };
      }
    }
    if(phase==='results'||phase==='done'){
      const sorted=group.slice().sort((a,b)=>b.score-a.score);
      const winners=sorted.filter(p=>p.score===sorted[0].score);
      const title=phase==='done'?'<h2>'+(winners.length>1?'It’s a tie!':winners[0].name+' wins!')+'</h2>':heading;
      panel(title+sorted.map(x=>line(x.name+(x.me?' (you)':'')+' · '+x.answer.name,'+'+x.answer.points+' / '+x.score+' pts')).join('')+
        '<p class="muted">Top answer · '+state.top+'</p>'+
        (phase==='done'?btn('Play again','multiplayer()','primary')+menu():'<p id="remaining"></p>'+cancel));
    }
  }
  if(state.warning){
    const feedback=document.getElementById('feedback');
    if(feedback){feedback.textContent=state.warning;document.getElementById('netAnswer').select()}
  }
  if(phase==='play'||phase==='results'){
    clearInterval(s.tick);
    const stop=Date.now()+state.ms;
    const tick=()=>{
      const ms=Math.max(0,stop-Date.now());
      document.getElementById('remaining').textContent=(phase==='results'?'Next round in ':'')+Math.ceil(ms/1000)+'s';
      if(phase==='play')document.getElementById('netBar').value=ms;
    };
    tick();s.tick=setInterval(tick,100);
  }
}
if(typeof module!=='undefined')module.exports={bank,norm};
else {
  window.addEventListener('pagehide',disconnect);
  home();
}
