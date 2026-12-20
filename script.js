/* millx.lol — rotating quote ticker */
(function () {
  "use strict";

  var QUOTES = [
    { text: "deaf means you cant see idioy", by: "RatWithAFace" },
    { text: "IM BEING SPOILED BY THE MHA WAIFU TIER LIST", by: "Slash" },
    { text: "Medium 40 minutes <-- dryer settings", by: "Millx" },
    { text: "I shape elite spaces with strategic, influential insight.", by: "CTG123456" },
    { text: "He who is right does not always win.", by: "Ssammyk" },
    { text: "Dude, death is like the weirdest thing ever cause its like EVERYTHING is exactly as it should be except for him. Its lit just frozen in time <-- referring to charlie kirk", by: "SysKeyJS" },
    { text: "Froppy is bad.", by: "Mountable" },
    { text: "She slash on my back till I millx on her scent", by: "Ssammyk" },
    { text: "CTG123456 I WILL SEND PACKETS AND PIZZA", by: "CarterPCs" },
    { text: "Legit Playcoins: 94", by: "Millx" },
    { text: "My inner ayanokoji...", by: "Millx" },
    { text: "fella, fella, fella", by: "Millx" },
    { text: "I secretly have a foot fetish.", by: "Mountable" },
    { text: "The rapist is evil.", by: "Middles" },
    { text: 'WINEDLLOVERRIDES="OnlineFix64,SteamOverlay64,winmm,dnet,steam_api64=n,b"', by: "Renascent" },
    { text: "hyprctl --instance 0 'keyword misc:allow_session_lock_restore 1'", by: "Mountable" },
    { text: "Hello! My name is Sid! Sorry for being late!", by: "Moonix" },
    { text: "Hey! It's me, it's nigity!", by: "Slash" },
    { text: "ffmpeg -i in.mp4 -c:v libx264 -crf 28  -c:a copy out.mp4", by: "Renascent" },
    { text: "i love yaemori", by: "Millx" },
    { text: "Kaede Azusagawa is always a baddie.", by: "Mountable" },
    { text: "KAEDE", by: "Mountable" },
    { text: "bro honestly do you think i am stupid or something because lying straight to my face about not knowing what ftg is has to be the dumbest move you could have made. i literally spent time digging through old server logs and found you clearly interacting with slash, ratwithoutaface, and mountable which completely exposes your little act. i have been around the housing scene for over 5 years and i know exactly who the problem players are so pretending you are clueless isn't going to fly here. i explicitly asked you if you knew them just to test your honesty and you failed immediately which makes you look insanely sus. housingclient contains private exploits that i am absolutely not risking getting leaked to that group or patched by admins because some random decided to share it. i can see the screenshots right in front of me showing you in their discord servers so there is no point in trying to deny it now. if you had just been honest from the start maybe i would have considered it but lying proves you are hiding something. i check the background of everyone who wants an access key specifically to prevent people like you from snaking your way in. you are clearly associated with that circle and i am not about to compromise my entire project just because you thought you could trick me. it is actually hilarious that you thought saying \"what is ftg 2085 anyways\" would work when your name is right there in the member lists next to known griefers. i have to be careful because hypixel admins are already watching everything i do and banning my alts left and right. letting someone from ftg get a license is basically asking for the client to get detected instantly. i dont care if you claim you \"just joined\" that server, the association alone is enough for me to deny you permanently. you wasted your chance by trying to play dumb so don't bother asking for a key ever again. go back to slash and tell him his plan didn't work lmfao because i am not falling for it. seriously get lost.", by: "Troaph" },
    { text: "dih cord on some eval tienanmensquare ming", by: "Renascent" },
    { text: "oreimo be hittin", by: "Renascent" },
    { text: "@Slash would you like it if I sensually slipped my hand into your pants.", by: "Ssammyk" },
    { text: "bluesky sounds like a furry platform", by: "Renascent" },
    { text: "i love yaemori btw", by: "Millx" },
    { text: "Lick my balls @kanyewest", by: "Slash" },
    { text: "ONII CHANNNNNNNNN", by: "Renascent" },
    { text: "~/reset_cx.sh", by: "Millx" },
    { text: "Did you know that when you take a photo and then display it on my monitor it infact does not change my monitor quality?", by: "Mountable" },
    { text: "can i buy minecraft with ebt", by: "Slash" },
    { text: "@everyone HOUSING CLIENT HAS BEEN CRACKED", by: "Slash" },
    { text: "please make millx gc owner", by: "Slash" },
    { text: "is there a december 31st this year", by: "Millx" },
    { text: "why deku kinda bad", by: "Slash" },
    { text: "@hourly_shitpost @grok i came on my hamster", by: "Slash" },
    { text: "I REALLY WANNA EDATE SOMEONE ON DISCORD", by: "Slash" },
    { text: "🚨 chronos password is password", by: "Slash" },
    { text: "i have feelings for ctg.", by: "Mountable" },
    { text: "Woah man! That is SO sigma! Only in OHIO!!  😂😂😂 (My family is being held hostage)", by: "Slash" },
    { text: "MILLX THE AUDIOPHILE TRIED MEETING UP WITH A 14 YEAR OLD HEADSET", by: "Slash" },
    { text: "Her brother fucked their cat.", by: "RatWithAFace" },
    { text: "who dat little kid tho 👀", by: "Slash" },
    { text: "i found a really low quality video of her and i busted a nut to it", by: "Slash (referring to a lesbian hallway crush)" },
    { text: "i tap danced in these shitty band shoes and she smiled so i rizzed her up", by: "Slash" },
    { text: "PERRRRSOONA!", by: "RatWithAFace" },
    { text: "i knew a teacher named dick i called him Lil D", by: "Slash" },
    { text: "he got fired for like sexually harassing some gay kid", by: "Slash" },
    { text: "STREAM ONESHIT", by: "Renascent" },
    { text: "-noverifyfiles -nobootstrapupdate -skipinitialbootstrap -norepairfiles -overridepackageurl", by: "Millx" },
    { text: "aploogy y i removed a random device sorry if that was you.", by: "Slash" },
    { text: "how do i sahve my shaft", by: "Millx" },
    { text: "Copyright Disclaimer Under Section 107 of the Copyright Act 1976, allowance is made for \"fair use\" for purposes such as criticism, comment, news reporting, teaching, scholarship, and research. Fair use is a use permitted by copyright statute that might otherwise be infringing. Non-profit, educational or personal use tips the balance in favor of fair use.", by: "Slash" },
    { text: "COMBINED TIGHTNESS ??? 🔥", by: "Slash" },
    { text: "The reported X account @FTG2085 is using my copyrighted self-portrait photograph without my permission. The infringing use appears as the account header/banner image on the @FTG2085 profile. The same copyrighted photograph also appears in posts from the account. The profile URL is included because the copyrighted photograph is being used as the account header/banner image. I took this photograph myself and I am the copyright owner. I have not licensed, assigned, or authorized the reported account or its operator to use, copy, upload, display, or distribute this photograph. I previously contacted the account operator through Discord and directly told them that the image is mine and that they do not have permission to use it. They refused to remove it and continued using the image anyway. I request removal or disabling of access to the unauthorized uses of my copyrighted photograph, including the @FTG2085 account header/banner image and any posts/media attachments from the account that contain the same photograph.", by: "CTG123456" },
    { text: "ngl this might have been the start of my love for piss", by: "Renascent" },
    { text: "kirkinson", by: "Slash" },
    { text: "hollon its piss time brb", by: "Slash" },
    { text: "tell your daddy to contain his piss bottles", by: "Slash" },
    { text: "millx please make out with me to get rid of my cold", by: "Mountable" },
    { text: "so emotional she pissed herself", by: "Renascent" },
    { text: "replay with type plz", by: "Nebra" },
    { text: "helen keller reincarnated as a shota???", by: "Slash" },
    { text: "im tryna install pizza to ctgs house", by: "Millx" },
    { text: "HOW TIGHT IS MIKU ON THE TIGHTNESS SCALE??????????? 🤔 💢", by: "Slash" },
    { text: "i looooove yaemori btw", by: "Millx" },
    { text: "them pixiv goons tho", by: "Slash" },
    { text: "I really really really really really love yaemori btw", by: "Millx" },
    { text: "Much love from Tel Aviv", by: "Ssammyk" },
    { text: "I suppose.", by: "Beatrice" },
    { text: "ily millx", by: "Slash" },
    { text: "nah bro is using const 💀", by: "Millx" },
    { text: "@Millx thanks for being my apple account password", by: "Slash" },
    { text: "Can you make this a quote?", by: "Slash" },
    { text: "HITLER WAS JUST MENTIONED", by: "Millx" },
    { text: "bro the guy on the right has his hands on his balls", by: "Millx" },
    { text: "oshi no ko anime original ending plssssssss 🙏", by: "Mountable" },
    { text: "did you attach?", by: "Renascent" },
    { text: "Toradora is so fucking good", by: "Millx" },
    { text: "Tight ASF bro 💯", by: "Slash" },
    { text: "Who wants free vape...?", by: "Slash" },
    { text: "All of the women you date turn into lesbians.", by: "Mountable" },
    { text: "she looks trans", by: "Renascent" },
    { text: "Thats on some kinky shit tho", by: "Slash" },
    { text: "I FUCKING HATE AI", by: "Slash" },
    { text: "MIKUMIKUMIKUMIKUMIKUMIKUMIKUMIKUMIKUMIKUMIKUMIKU", by: "Slash" },
    { text: "i had a big crush on somebody who turned out to be a lesbian in 7th grade", by: "RatWithAFace" },
    { text: "I still remember my first goon", by: "RatWithAFace" },
    { text: "the first thing i jerked off to was a youtube video", by: "RatWithAFace" },
    { text: "only baddie ik is one w short black sharp hair", by: "Noko (he lowkey right)" },
    { text: "i hav a maga hat", by: "Noko" },
    { text: "dude the fucking epstein ai pic is hilarious", by: "Noko" },
    { text: "rat is acc insanely fucking fine tho", by: "Noko" },
    { text: "opera gx vpn + proton vpn = infinite opsec", by: "Noko" },
    { text: "Hello mountable. I wanted to let you know you are doing a really shitty job at being ratted.", by: "Noko" },
    { text: "I JUST FOUND ULTIMATE 100% BYPASS", by: "Slash" },
    { text: "God I hate Toilet Bound Hanako Kun.", by: "Mountable" },
    { text: "Dis the only tux I know ✌🏿  😭 🤑", by: "Mountable" },
    { text: "IM GONNA KILL MYSLEF", by: "Slash" },
    { text: "SECURITY: kirk", by: "Slash" },
    { text: "I JUST WENT ON NHENTAI WITHOUT A VPN", by: "Slash" },
    { text: "darlking in the dih", by: "Renascent" },
    { text: "lmao little asian boy are you hot", by: "Slash" },
    { text: "this guy rated lesbian space princess the same as the odyssey", by: "Mountable" },
    { text: "#1 edater fan right here", by: "pbsi" },
    { text: "Fortnitwe MIKU!", by: "Slash" },
    { text: "like i would have this in the background when i jerk", by: "Renascent" },
    { text: "pp bounce music", by: "Renascent" },
    { text: "Mao mao is so fucking bad", by: "Noko" },
    { text: "i love feet.", by: "Renascent" },
    { text: "PERSONA 4 REVIVAL PLZ RELEASE EARLY 🙏", by: "Millx" },
    { text: "im sure i commited my api keys to this", by: "Millx" },
    { text: "both jd vance and donald trump public hanging PLZ", by: "Millx" },
    { text: "is $17 for a persona 5 ballpoint pen worth it", by: "Millx" },
    { text: "Don't stop, don't stop till the finish!", by: "Slash" },
    { text: "Lambda and Rena can we have a threesome", by: "Ssammyk" },
    { text: "who want my ip address", by: "jdnnle6" },
    { text: "Beatrice *plap* *plap* *plap* Mhm~ *plap* *plap*", by: "Slash" },
    { text: "Bees have some sturdy poop.", by: "Mountable" },
    { text: "No it didn't happen because nasa built a separate planet out of bee shit and slowly switched us onto it while we were sleeping.", by: "Mountable" },
    { text: "go fuck yourself millx", by: "Slash" },
    { text: "Can't have anything fun happen with these fucking Jews around.", by: "Mountable" },
    { text: "I want shaula to hug me like she hugged meili", by: "LOL" },
    { text: "WAIT DID I CALL HER MOMMY ON MY FRIENDS ACCOUNT", by: "Slash" },
    { text: "i told her to take a look in the mirror and figure out why my hb doesnt want her", by: "Slash" },
    { text: "im actually killing myself dude", by: "Slash" },
    { text: "i highkirk got femboy potential 🤔", by: "Millx" },
    { text: "Girls in ties are hot", by: "Ssammyk" },
    { text: "we are ftg", by: "RatWithAFace" },
    { text: "agreed but also junko is hot", by: "lambda" },
    { text: "And I want to physically pry my skin from my flesh.", by: "LOL" },
    { text: "yo play e33", by: "RatWithAFace" },
    { text: "I'm so silly >w<", by: "Slash" },
    { text: "I'M GOING TO BE NAKED AS FUCK IN FRONT OF YOUR KIDS.", by: "Mountable" },
    { text: "gg fuggin ez", by: "Millx" },
    { text: "yo so i like changed thepower limit on my gpu and now its making a buzzing noise everytime i tab in game", by: "Renascent" },
    { text: "yo gpt 5 fix my aim", by: "Renascent" },
    { text: "linked erectile dysfunction", by: "Millx" },
    { text: "WHY FOES SHE HAVE DOWN SYNDROME!", by: "Mountable" },
    { text: "u need to start working out and learning kung fu and shit", by: "Lambda" },
    { text: "myspacebroke", by: "Renascent" },
    { text: "damn this guy died and his last comment was on nhentai", by: "Renascent" },
    { text: "Yo hop on val crodie 😭✌️", by: "RatWithAFace" },
    { text: "There's got to be at least one lurking for 16 year old girls", by: "Mountable" },
    { text: "lets become val egirls and get someone to gift us", by: "Renascent" },
    { text: "yo they're like 12 and edaters", by: "Mountable" },
    { text: "yeah im a wittle ai whore :3", by: "Millx" },
    { text: "oh my goodness netanyahu has aura", by: "Mountable" },
    { text: "millx do you measure your lifespan in persona releases", by: "Lambda" },
    { text: "oh my goodness i just searched skibidi toilet on youtube", by: "Mountable" },
    { text: "if any girl over the age of 14 that isn't obese actually enjoys this guy's content i will rip off my testicles live", by: "Mountable" },
    { text: "Bro do u watch Infernal Beelzebub Anarchia Cruul de Apokalypsi, the Opposite of Divine, Prince of Suffering and Torment, Master of all Sin, Conqueror of the Underworld, and King of all Demonkind?", by: "Mountable" },
    { text: "W MILLX", by: "Slash" },
    { text: "w millx", by: "Renascent" },
    { text: "this is cbt", by: "Mountable" },
    { text: "I'M GONNA FUCKING DOX THIS FUCKING CHAMBER", by: "Mountable" },
    { text: "helen keller can hit more clips", by: "Noko" },
    { text: "no shot you're sticking your dikc in that", by: "Mountable" },
    { text: "any time my parents touched me i would moan", by: "Slash" },
    { text: "u r a w h o r e m i l l x", by: "Noko" },
    { text: "yeah i'm jerking off with this", by: "Mountable" },
    { text: "get a job millx", by: "Noko" },
    { text: "@Millx go into val with that voice and get rizzy", by: "Noko" },
    { text: "BRO! You cannot ghost me after getting my dog pregnant💯 We need to talk NOW!!!❗️❗️@Slash", by: "Ssammyk" },
    { text: "natsuki is best girl from ddlc no question", by: "Millx" },
    { text: "i literally use drugs to enhance my valorant gameplay", by: "Millx" },
    { text: "broo stop being sussy.", by: "Slash" },
    { text: "i think i might be a girl", by: "Slash" },
    { text: "Weighed in at 600 yesterday u have no right to call anybody fatphobic", by: "Mountable" },
    { text: "i think you have to turn it off and on again", by: "GreenC" },
    { text: "Bro I'm horny", by: "Mountable" },
    { text: "Here is am in a chick fil a parking lot running astra on data", by: "Noko" },
    { text: "chiaki nanami from danganronpa 2 is so bad", by: "Millx" },
    { text: "kotone is wifematerial", by: "Millx" },
    { text: "Neon butt cocaine", by: "Mountable" },
    { text: "Straight hampsters on a wheel circle jerking eachother up there", by: "Noko" },
    { text: "I read hella classroom of the elite dont play with me cuh", by: "Millx" },
    { text: "i love yaemori so muchhh", by: "Millx" },
    { text: "Grief is actually fucking verified", by: "Millx" },
    { text: "@LOL DOGGIE VERIFIED GRIEF", by: "Millx" },
    { text: "Epstein lookalike sends his DNA test that proves he's not Epstein to Israel", by: "Mountable" },
    { text: "Math terms be saying shit like the popycock of the second bisector and it just means sum like X = 1", by: "Noko" },
    { text: "this is why i like black people", by: "RatWithAFace" },
    { text: "dawgington i aint wanna stuyd on some real shit", by: "Millx" },
    { text: "millx i hope you fucking die, i really just hope you fucking die. and honestly—i just hope you die.", by: "RatWithAFace" },
    { text: "@everyone please donate to the mullvad", by: "Slash" },
    { text: "I ACCIDENTLY HIT MY YART", by: "Slash" },
    { text: "Im hotdog flanking radiant", by: "Millx" },
    { text: "im supposed to be an alpha white supremacist nazi…", by: "RatWithAFace" },
    { text: "i love black people", by: "RatWithAFace" },
    { text: "im not racist", by: "RatWithAFace" },
    { text: "@Renascent do the thing where you put your finger in the gay area", by: "Slash" },
    { text: "not now kitten.", by: "Renascent" },
    { text: "The Jews are keeping me from kana arima.", by: "Mountable" },
    { text: "Can we get more little girls on my school district website?", by: "Slash" },
    { text: "I've only jerked off with vaseline really.", by: "Slash" },
    { text: "i mean i had my ear nearly cut off once", by: "RatWithAFace" },
    { text: "I'm gonna go beg my mommy for moisturizer and hope she doesn't think I'm masturbating with it", by: "Mountable" },
    { text: "I can't believe they made it a feature so you can't shoot protesters", by: "Mountable" },
    { text: "heya! im mountable :3 im kind of quirky but i hope we can be friends!", by: "Mountable" },
    { text: "I wish I had orange chicken from panda express", by: "Ssammyk" },
    { text: "there is no perfect 10 in the world", by: "Slash" },
    { text: "you're a poop eating freak.", by: "Noko" },
    { text: "If my burger king played this I'd shoot it up", by: "Mountable" },
    { text: "what are 3d circles called", by: "Mountable" },
    { text: "Am I a teenage girl", by: "Mountable" },
    { text: "to make a game for pedophiles you need to be one.", by: "Noko" },
    { text: "Por favor dumbass? Como estas retard?", by: "Mountable" },
    { text: "Deadass I'm gonna munt your fucking head in", by: "Mountable" },
    { text: "If you don't kill yourself soon I'm gonna be real angry", by: "Mountable" },
  ];

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var sortMode = "shuffle";

  function buildOrder(mode) {
    var arr = QUOTES.slice();
    if (mode === "author") {
      arr.sort(function (a, b) {
        return a.by.toLowerCase().localeCompare(b.by.toLowerCase());
      });
    } else {
      shuffle(arr);
    }
    return arr;
  }

  var order = buildOrder(sortMode);
  var idx = 0;
  var timer = null;
  var INTERVAL = 10000;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var roll = document.getElementById("quote-roll");
  var quoteEl = document.getElementById("quote-text");
  var inner = document.getElementById("quote-text-inner");
  var byEl = document.getElementById("quote-by");
  var counter = document.getElementById("quote-counter");
  if (!quoteEl || !inner || !byEl || !counter) return;

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function render(advance) {
    var q = order[idx];
    counter.textContent = pad(idx + 1) + "/" + pad(order.length);
    var apply = function () {
      inner.textContent = q.text;
      byEl.textContent = "\u2014 " + escapeHtml(q.by);
    };
    if (advance && !reduced) {
      quoteEl.classList.add("is-out");
      setTimeout(function () { apply(); void quoteEl.offsetWidth; quoteEl.classList.remove("is-out"); }, 350);
    } else {
      apply();
    }
  }

  function next(advance) { idx = (idx + 1) % order.length; render(advance); }
  function restart() { if (timer) clearInterval(timer); timer = setInterval(function () { next(true); }, INTERVAL); }

  render(false);
  restart();

  function skip() { next(true); restart(); }
  if (roll) roll.parentElement.addEventListener("click", skip);
  document.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "A" || e.target.tagName === "BUTTON")) return;
    if (e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); skip(); }
  });

  var sortBtn = document.getElementById("quote-sort");
  var SORT_LABELS = {
    shuffle: ["⇄", "shuffle"],
    author: ["⇅", "by author"]
  };
  if (sortBtn) {
    sortBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      sortMode = sortMode === "author" ? "shuffle" : "author";
      order = buildOrder(sortMode);
      idx = 0;
      var l = SORT_LABELS[sortMode];
      sortBtn.querySelector(".ticker__sort-glyph").textContent = l[0];
      sortBtn.querySelector(".ticker__sort-label").textContent = l[1];
      sortBtn.setAttribute("aria-pressed", sortMode === "author" ? "true" : "false");
      render(true);
      restart();
    });
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (timer) { clearInterval(timer); timer = null; } }
    else if (!timer) { restart(); }
  });

  /* after load, the background video starts fading in and reaches
     full opacity over the same ten-second window */
  var bgvideo = document.getElementById("bgvideo");
  var bggif = document.getElementById("bggif");
  if (bgvideo && !reduced) {
    requestAnimationFrame(function () {
      bgvideo.classList.add("is-on");
      document.body.classList.add("is-crying");
      try { bgvideo.play().catch(function () {}); } catch (e) {}
    });
    /* when the cry-video ends, crossfade to the looping gif for good */
    if (bggif) {
      bgvideo.addEventListener("ended", function () {
        bggif.classList.add("is-on");
        document.body.classList.add("is-looping");
        bgvideo.classList.remove("is-on");
      });
    }
  }
})();