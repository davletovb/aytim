import test from 'node:test';
import assert from 'node:assert/strict';
import { codes } from '../dist/content.mjs';
import { words } from '../dist/words.mjs';
import { newCourse } from '../dist/engine.mjs';
import { questionFor, botWebhook, quickAnswerKeyboard } from '../src/telegram-bot.mjs';
import { practiceWidgetHtml, practiceWidgetData } from '../src/telegram-widgets.mjs';
import { deflateSync } from 'node:zlib';
import { botWebhookSecret, connectTelegramBot, activateTelegramBot } from '../src/telegram-bootstrap.mjs';
import { appKeyboard, dashboardKeyboard, continuationKeyboard, progressKeyboard, miniAppMenuPayload, miniAppUrl, navigationActions } from '../src/telegram-navigation.mjs';
import { stories } from '../dist/stories.mjs';
import { deliverLearningCard, learningCard, TelegramApiError } from '../src/telegram-rich.mjs';
import { startStory, storyCallback, storyRevision } from '../src/telegram-stories.mjs';
import { chatText } from '../src/telegram-copy.mjs';
import { buildChatRound } from '../src/telegram-review.mjs';

function learner(base='uz',target='tr',level=1) {
  const c=newCourse();
  c.journey={level,evidence:{},recent:{},lastActivity:null};
  // Explicitly introduced/eligible words only, never a future level.
  for(const w of words.filter(w=>w.level===1).slice(0,10)) {
    c.cards[w.id]={step:-1,due:0};
    c.vocabProgress??={};
    c.vocabProgress[w.id]={introducedAt:1,attempts:0,correct:0,lastAttemptAt:0,reviewEvidence:{}};
  }
  return {base,target,courses:{[base+'>'+target]:c}};
}

function mockDatabase(prepare) {
  return {
    prepare(sql) {
      if (sql.includes('telegram_update_receipts'))
        return {bind:()=>({first:async()=>({lease_id:'test'}),run:async()=>({success:true})})};
      return prepare(sql);
    }
  };
}

test('progress copy shows the supplied catalog length in all six languages', () => {
  for (const code of codes) assert.match(chatText(code, 'level', { level: 13, total: 20 }), /13\/20/);
});

test('compact widget meets Telegram HTML and state size restrictions',()=>{
  assert.ok(Buffer.byteLength(practiceWidgetHtml)<32768);
  assert.ok(deflateSync(practiceWidgetHtml,{level:9}).length<4096);
  const data=practiceWidgetData({id:'a'.repeat(20),from:'uz',to:'tr',prompt:'oila',
    options:['aile','baba','anne','çocuk']});
  assert.ok(Buffer.byteLength(data)<=1024);
  assert.ok(practiceWidgetHtml.includes('TelegramWidget'));
  assert.ok(practiceWidgetHtml.includes('chatDataChanged'));
  assert.ok(!practiceWidgetHtml.includes('fetch('));
  assert.ok(practiceWidgetHtml.includes('document.createElement('));
  assert.ok(!practiceWidgetHtml.includes('document.getElementById('));
  assert.ok(!practiceWidgetHtml.includes('className'));
  assert.ok(practiceWidgetHtml.indexOf("pending=tg.request(")<
    practiceWidgetHtml.indexOf("busy=true;error='';draw()"),
  'widget query must be initiated before repainting the tapped button');
});

test('questions are restricted to introduced vocabulary in all 30 directed pairs',()=>{
  for(const base of codes)for(const target of codes) {
    if(base===target)continue;
    const state=learner(base,target);
    for(let n=0;n<12;n++){
      const question=questionFor(state,()=>n%2?0.1:0.9);
      assert.ok(question,base+'>'+target);
      assert.ok(words.some(w=>w.id===question.entry&&w.level===1));
      assert.ok(question.options.length===4);
      assert.equal(new Set(question.options).size,4);
      assert.equal(question.options[question.correct],
        words.find(w=>w.id===question.entry).text[question.to]);
      assert.ok(question.from===base||question.from===target);
      assert.notEqual(question.from,question.to);
    }
    const listening=questionFor(state,()=>0.1,Date.now(),{listening:true});
    assert.equal(listening.from,target);
    assert.equal(listening.to,base);
    assert.equal(listening.options[listening.correct],words.find(w=>w.id===listening.entry).text[base]);
  }
});

test('unintroduced, future-level and empty courses produce no chat quiz',()=>{
  assert.equal(questionFor({base:'uz',target:'tr',courses:{}}),null);
  const s=learner();
  s.courses['uz>tr'].vocabProgress={};
  assert.equal(questionFor(s),null);
  const t=learner();
  for(const w of words.filter(w=>w.level===1).slice(3,10))
    delete t.courses['uz>tr'].cards[w.id];
  assert.equal(questionFor(t),null);
});

test('Telegram quick and graded review preserve earned returning-learner access while blocking unreached future words',()=>{
  const state=learner('uz','tr',13);
  const course=state.courses['uz>tr'];
  course.curriculumVersion=2;
  const introduced=Object.values(course.vocabProgress)[0];
  const moved=words.filter(word=>word.level===16 && word.v1Level===6).slice(0,8);
  course.cards=Object.fromEntries(moved.map(word=>[word.id,{step:-1,due:0}]));
  course.vocabProgress=Object.fromEntries(moved.map(word=>[word.id,introduced]));
  // Without legacyUnlockedV1Level or completed teaching lesson, L16 words stay blocked at L13.
  assert.equal(questionFor(state),null);
  assert.equal(buildChatRound(state),null);
  // With returning v1 L6 grandfathered status, introduced L16 words remain reviewable.
  course.legacyUnlockedV1Level=6;
  assert.ok(questionFor(state,()=>0.4));
  assert.ok(buildChatRound(state,()=>0.4));
  assert.equal(course.journey.level,13);
});

test('Telegram webhook requires a configured secret and matching header',async()=>{
  const body=JSON.stringify({update_id:1,message:{chat:{id:12,type:'private'},from:{id:12},text:'/start'}});
  const env={TELEGRAM_BOT_TOKEN:'123:fake',TELEGRAM_WEBHOOK_SECRET:'test-secret'};
  for(const secret of [null,'wrong']) {
    const headers=secret?{'X-Telegram-Bot-Api-Secret-Token':secret}:{};
    const response=await botWebhook(new Request('https://aytim.test/api/telegram/webhook',{
      method:'POST',headers,body
    }),env);
    assert.equal(response.status,401);
  }
});

test('the default dashboard and continuation expose only vocabulary and the Mini App',()=>{
  const env={PUBLIC_APP_ORIGIN:'https://aytim.example'};
  const buttons=dashboardKeyboard(env).inline_keyboard.flat();
  assert.deepEqual(buttons.map(item=>item.text),['📖 Aytim ilovasini oçiş','🎯 Tezkor maşqlar']);
  assert.equal(buttons[0].web_app.url,'https://aytim.example/');
  assert.equal(buttons[1].callback_data,navigationActions.practice);
  assert.deepEqual(dashboardKeyboard(env,false).inline_keyboard.flat(),[buttons[0]]);
  for(const review of [false,true]){
    const [again,app]=continuationKeyboard(env,{review}).inline_keyboard.flat();
    assert.equal(continuationKeyboard(env,{review}).inline_keyboard.length,2);
    assert.equal(again.callback_data,navigationActions.practice);
    assert.equal(app.web_app.url,'https://aytim.example/');
  }
});

test('the full dashboard can still offer every action without a typed command',()=>{
  const env={PUBLIC_APP_ORIGIN:'https://aytim.example',TELEGRAM_FULL_CHAT:'1'};
  const markup=dashboardKeyboard(env,true);
  const callbackButtons=markup.inline_keyboard.flat().filter(item=>item.callback_data);
  assert.deepEqual(new Set(callbackButtons.map(item=>item.callback_data)),
    new Set([navigationActions.practice,navigationActions.listening,navigationActions.speaking,
      navigationActions.stories,navigationActions.reminders,navigationActions.progress,navigationActions.review,
      navigationActions.skills]));
  const app=markup.inline_keyboard.flat().filter(item=>item.web_app);
  assert.equal(app.length,1);
  assert.equal(app[0].web_app.url,'https://aytim.example/?open=lesson');
  assert.equal(markup.inline_keyboard[0][0],app[0]);
  assert.equal(app[0].style,'primary');
  assert.equal(app[0].text,'📖 Darsni davom ettiriş');
  assert.deepEqual(markup.inline_keyboard.slice(1).map(row=>row.map(button=>button.text)),[
    ['🧠 Luğat takrorlaş'],['🎯 Tezkor maşqlar'],['🎧 Tinglaş','🎙 Gapiriş'],
    ['🧩 Til maşqlari'],['📖 Qisqa hikoyalar'],['📊 Natijalar','🔔 Eslatmalar']
  ]);
  assert.equal(progressKeyboard(env).inline_keyboard[0][0].web_app.url,'https://aytim.example/?open=progress');
  assert.equal(progressKeyboard(env).inline_keyboard[1][0].web_app.url,'https://aytim.example/?open=review');
  assert.equal(continuationKeyboard(env,{review:true}).inline_keyboard[1][0].web_app.url,
    'https://aytim.example/?open=review');
  assert.equal(dashboardKeyboard(env,false).inline_keyboard.flat().length,1);
  assert.deepEqual(continuationKeyboard(env).inline_keyboard[0].map(item=>item.callback_data),
    [navigationActions.practice]);
  assert.deepEqual(progressKeyboard(env).inline_keyboard.at(-1).map(item=>item.callback_data),
    [navigationActions.practice,navigationActions.home]);
  assert.equal(appKeyboard(env).inline_keyboard[0][0].web_app.url,'https://aytim.example/');
  assert.deepEqual(miniAppMenuPayload(env),{
    menu_button:{type:'web_app',text:'Aytim',web_app:{url:'https://aytim.example/'}}
  });
  assert.equal(miniAppUrl({PUBLIC_APP_ORIGIN:'http://example.com'}),null);
  assert.equal(miniAppUrl({PUBLIC_APP_ORIGIN:'https://aytim.example/wrong'}),null);
});

test('hidden exercise commands and buttons return to the companion menu, with voice practice paused',async()=>{
  const id=42;
  const account={id:'test-learner',state_json:JSON.stringify(learner())};
  const seen=[];
  const originalFetch=globalThis.fetch;
  const env={
    TELEGRAM_BOT_TOKEN:'123:fake',TELEGRAM_WEBHOOK_SECRET:'secret',
    PUBLIC_APP_ORIGIN:'https://aytim.example',
    DB:mockDatabase(sql=>{assert.match(sql,/telegram_accounts/);return{
      bind(user){assert.equal(user,String(id));return{first:async()=>account};}
    };})
  };
  globalThis.fetch=async (url,options)=>{
    const method=new URL(url).pathname.split('/').pop();
    seen.push({method,payload:JSON.parse(options.body)});
    return Response.json({ok:true,result:{message_id:51}});
  };
  let nextUpdate=1;
  const post=update=>botWebhook(new Request('https://aytim.example/api/telegram/webhook',{
    method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':'secret'},
    body:JSON.stringify({update_id:nextUpdate++,...update})
  }),env);
  try {
    const start=await post({message:{from:{id},chat:{id,type:'private'},text:'/start'}});
    assert.equal(start.status,200);
    assert.equal(seen.at(-1).method,'sendMessage');
    assert.equal(seen.at(-1).payload.reply_markup.inline_keyboard[0][0].web_app.url,'https://aytim.example/');
    assert.match(seen.at(-1).payload.text,/Ilovada örgangan sözlaringizni/);
    assert.deepEqual(seen.at(-1).payload.entities,[{type:'bold',offset:0,length:5}]);
    for(const text of ['/listen','/speak','/stories','/skills','/dialogue','/recap','/progress','/lesson']){
      seen.length=0;
      assert.equal((await post({message:{from:{id},chat:{id,type:'private'},text}})).status,200);
      assert.deepEqual(seen.map(x=>x.method),['sendMessage']);
      assert.deepEqual(seen[0].payload.reply_markup,dashboardKeyboard(env));
    }
    for(const data of [navigationActions.home,navigationActions.progress,'story:old:quiz','pp:old:1:start']){
      seen.length=0;
      const result=await post({callback_query:{id:'cb'+nextUpdate,from:{id},message:{
        chat:{id,type:'private'},message_id:51,text:'Old menu'},data}});
      assert.equal(result.status,200);
      assert.deepEqual(seen.map(x=>x.method),['answerCallbackQuery','editMessageText']);
      assert.deepEqual(seen[1].payload.reply_markup,dashboardKeyboard(env));
    }
    seen.length=0;
    assert.equal((await post({message:{from:{id},chat:{id,type:'private'},voice:{file_id:'old'}}})).status,200);
    assert.deepEqual(seen,[]);
  } finally {globalThis.fetch=originalFetch;}
});

test('typed Uzbek menu words work in the 2026 alphabet and the earlier spelling',async()=>{
  const id=42;
  // No words yet, so practice answers with one fixed message rather than a stored round.
  const account={id:'test-learner',state_json:JSON.stringify({base:'uz',target:'tr',courses:{}})};
  const seen=[];
  const originalFetch=globalThis.fetch;
  const env={
    TELEGRAM_BOT_TOKEN:'123:fake',TELEGRAM_WEBHOOK_SECRET:'secret',PUBLIC_APP_ORIGIN:'https://aytim.example',
    DB:mockDatabase(sql=>({bind:()=>({
      first:async()=>sql.includes('telegram_accounts')?account:null,
      run:async()=>({success:true}),all:async()=>({results:[]})
    })}))
  };
  globalThis.fetch=async (url,options)=>{
    seen.push({method:new URL(url).pathname.split('/').pop(),payload:JSON.parse(options.body)});
    return Response.json({ok:true,result:{message_id:51}});
  };
  let nextUpdate=1;
  // What the bot does with a message: the methods it calls and the heading it sends.
  const reply=async text=>{
    seen.length=0;
    const response=await botWebhook(new Request('https://aytim.example/api/telegram/webhook',{
      method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':'secret'},
      body:JSON.stringify({update_id:nextUpdate++,message:{from:{id},chat:{id,type:'private'},text}})
    }),env);
    assert.equal(response.status,200);
    return JSON.stringify(seen.map(({method,payload})=>[method,String(payload.text??payload.caption??'').split('\n')[0]]));
  };
  try {
    const review=await reply('/review'),menu=await reply('/start');
    assert.notEqual(review,menu);
    for(const text of ['luğat','Lug‘at','lugʻat',"lug'at",'takrorlaş','takrorlash','maşq','mashq','Tezkor maşqlar','tezkor mashqlar'])
      assert.equal(await reply(text),review,text);
    for(const text of ['boş menyu','Bosh menyu'])assert.equal(await reply(text),menu,text);
  } finally {globalThis.fetch=originalFetch;}
});

test('webhook signing secret defaults to a stable private HMAC, while honoring configured secrets',async()=>{
  const env={TELEGRAM_BOT_TOKEN:'12345:test-bot-secret'};
  const a=await botWebhookSecret(env);
  assert.match(a,/^[0-9a-f]{64}$/);
  assert.equal(a,await botWebhookSecret(env));
  assert.notEqual(a,await botWebhookSecret({TELEGRAM_BOT_TOKEN:'12345:another-secret'}));
  assert.equal(await botWebhookSecret({...env,TELEGRAM_WEBHOOK_SECRET:'explicit_secret'}),'explicit_secret');
  assert.equal(await botWebhookSecret({}),null);
});

test('chat follows the saved base language and uses Telegram’s language before sign-in',async()=>{
  let saved={id:'learner-test',state_json:JSON.stringify(learner('de','tr'))};
  const calls=[];
  const env={
    PUBLIC_APP_ORIGIN:'https://aytim.example',TELEGRAM_BOT_TOKEN:'123:fake',TELEGRAM_WEBHOOK_SECRET:'secret',
    DB:mockDatabase(sql=>{
      assert.match(sql,/SELECT l.id,l.state_json FROM telegram_accounts/);
      return {bind:()=>({first:async()=>saved})};
    })
  };
  const originalFetch=globalThis.fetch;
  globalThis.fetch=async (_url,options)=>{
    calls.push(JSON.parse(options.body));
    return Response.json({ok:true,result:{message_id:9}});
  };
  const post=update_id=>botWebhook(new Request('https://aytim.test/api/telegram/webhook',{
    method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':'secret'},
    body:JSON.stringify({update_id,message:{
      text:'/start',from:{id:42,language_code:'en-US'},chat:{id:42,type:'private'}
    }})
  }),env);
  try {
    assert.equal((await post(1)).status,200);
    assert.match(calls[0].text,/Wörter, die du in der App gelernt hast/u);
    assert.match(calls[0].reply_markup.inline_keyboard[1][0].text,/Kurze Übungen/u);
    assert.equal(calls[0].reply_markup.inline_keyboard[1][0].callback_data,'nav:practice');
    saved=null;
    assert.equal((await post(2)).status,200);
    assert.match(calls[1].text,/Open Aytim and sign in with Telegram/u);
    assert.equal(calls[1].reply_markup.inline_keyboard.length,1);
  } finally {globalThis.fetch=originalFetch;}
});

test('Worker registers webhook and Mini App menu without exposing a bot token',async()=>{
  const actualFetch=globalThis.fetch, calls=[];
  globalThis.fetch=async (url,options)=>{
    const method=new URL(url).pathname.split('/').pop();
    const payload=JSON.parse(options.body);
    calls.push({method,payload});
    return Response.json({ok:true,result:method==='getWebhookInfo'?{url:''}:true});
  };
  try{
    const env={TELEGRAM_BOT_TOKEN:'12345:test-bot-secret',PUBLIC_APP_ORIGIN:'https://aytim.example'};
    assert.equal(await connectTelegramBot(env),'connected');
    assert.deepEqual(calls.slice(0, 3).map(row=>row.method),[
      'getWebhookInfo','setWebhook','setChatMenuButton'
    ]);
    const menus = calls.slice(3);
    assert.ok(menus.every(row => row.method === 'setMyCommands'));
    assert.deepEqual(menus.map(row => row.payload.language_code), [undefined, ...codes]);
    assert.deepEqual(menus.find(row => row.payload.language_code === 'en').payload.commands, [
      { command: 'start', description: 'Main menu' }, { command: 'practice', description: 'Quick practice' }
    ]);
    const setup=calls.find(row=>row.method==='setWebhook').payload;
    assert.equal(setup.url,'https://aytim.example/api/telegram/webhook');
    assert.deepEqual(setup.allowed_updates,['message','callback_query','widget_query']);
    assert.equal(setup.secret_token,await botWebhookSecret(env));
    assert.equal(calls.find(row=>row.method==='setChatMenuButton')
      .payload.menu_button.web_app.url,'https://aytim.example/');
    assert.deepEqual(calls.find(row=>row.method==='setMyCommands').payload.commands.map(item=>item.command),['start','practice']);
    assert.ok(!JSON.stringify(calls).includes(env.TELEGRAM_BOT_TOKEN));
    calls.length=0;
    assert.equal(await connectTelegramBot({...env,TELEGRAM_FULL_CHAT:'1'}),'connected');
    assert.ok(calls.find(row=>row.method==='setMyCommands').payload.commands.some(item=>item.command==='listen'));
  }finally{globalThis.fetch=actualFetch;}
});

test('Worker does not take over an unrelated existing Telegram webhook',async()=>{
  const original=globalThis.fetch,calls=[];
  globalThis.fetch=async (url,options)=>{
    calls.push(new URL(url).pathname.split('/').pop());
    return Response.json({ok:true,result:{url:'https://other.example/bot'}});
  };
  try{
    const r=await connectTelegramBot({TELEGRAM_BOT_TOKEN:'123:token',
      PUBLIC_APP_ORIGIN:'https://aytim.example'});
    assert.equal(r,'different-webhook');
    assert.deepEqual(calls,['getWebhookInfo']);
  }finally{globalThis.fetch=original;}
});

test('automatic setup requires the explicit deployment flag',()=>{
  let called=false;
  const ctx={waitUntil(){called=true;}};
  activateTelegramBot({TELEGRAM_BOT_TOKEN:'123:token',
    TELEGRAM_AUTO_CONNECT:'0'},ctx);
  assert.equal(called,false);
});


test('quick practice answer buttons fit Telegram callback data limits',()=>{
  const key='a'.repeat(20);
  const native=quickAnswerKeyboard(key,['one','two','three','four']);
  assert.equal(native.inline_keyboard.length,4);
  native.inline_keyboard.forEach((row,i)=>{
    assert.equal(row[0].text,['one','two','three','four'][i]);
    assert.equal(row[0].callback_data,'a:'+key+':'+i);
    assert.ok(Buffer.byteLength(row[0].callback_data)<=64);
  });
});

test('old Telegram client reveals native answers for the same authenticated widget session',async()=>{
  const originalFetch=globalThis.fetch, calls=[];
  const key='b'.repeat(20),account='42',messageId=33;
  const env={
    TELEGRAM_BOT_TOKEN:'123:fake',TELEGRAM_WEBHOOK_SECRET:'secret',
    DB:mockDatabase(sql=>{
      assert.match(sql,/SELECT \* FROM bot_practice_sessions/);
      return {bind(...args){
        assert.deepEqual(args.slice(0,3),[key,account,messageId]);
        return {first:async()=>({
          id:key,telegram_id:account,message_id:messageId,pair:'uz>ar',
          from_language:'uz',to_language:'ar',question:'xayr',
          options_json:JSON.stringify(['a','b','c','d'])
        })};
      }};
    })
  };
  globalThis.fetch=async (url,options)=>{
    calls.push({method:new URL(url).pathname.split('/').pop(),payload:JSON.parse(options.body)});
    return Response.json({ok:true,result:true});
  };
  try {
    const res=await botWebhook(new Request('https://aytim.test/api/telegram/webhook',{
      method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':'secret'},
      body:JSON.stringify({update_id:1,callback_query:{
        id:'cb-alt',from:{id:42},message:{chat:{id:42,type:'private'},message_id:messageId,widget:{}},
        data:'alt:'+key
      }})
    }),env);
    assert.equal(res.status,200);
    assert.deepEqual(calls.map(x=>x.method),['answerCallbackQuery','editMessageReplyMarkup']);
    assert.equal(calls[1].payload.reply_markup.inline_keyboard.length,4);
    assert.equal(calls[1].payload.reply_markup.inline_keyboard[0][0].callback_data,'a:'+key+':0');
  } finally {globalThis.fetch=originalFetch;}
});

test('Telegram server-side widget rejection falls back and retries only after cooldown',async()=>{
  const originalFetch=globalThis.fetch, originalWarn=console.warn;
  const calls=[];
  const row={id:'learner-test',state_json:JSON.stringify(learner())};
  const env={
    TELEGRAM_BOT_TOKEN:'123:fake',TELEGRAM_WEBHOOK_SECRET:'secret',
    PUBLIC_APP_ORIGIN:'https://aytim.test',
    TELEGRAM_PRACTICE_WIDGETS:'1',TELEGRAM_RICH_MESSAGES:'0',
    DB:mockDatabase(sql=>({bind(){return{
      first:async()=>sql.includes('bot_review_sessions')?null:row,run:async()=>({success:true})
    }}}))
  };
  const state=JSON.parse(row.state_json);
  Object.values(state.courses['uz>tr'].cards).forEach(card=>{card.due=Date.now()+86400000;});
  row.state_json=JSON.stringify(state);
  globalThis.fetch=async (url,options)=>{
    const method=new URL(url).pathname.split('/').pop();
    calls.push({method,payload:JSON.parse(options.body)});
    if(method==='sendWidget')return Response.json({
      ok:false,error_code:400,description:'Bad Request: INPUT_MEDIA_WIDGET_NOT_ALLOWED'
    },{status:400});
    return Response.json({ok:true,result:{message_id:51}});
  };
  console.warn=()=>{};
  let nextUpdate=1;
  const sendStart=()=>botWebhook(new Request('https://aytim.test/api/telegram/webhook',{
    method:'POST',headers:{'X-Telegram-Bot-Api-Secret-Token':'secret'},
    body:JSON.stringify({update_id:nextUpdate++,message:{chat:{id:42,type:'private'},from:{id:42},text:'/practice'}})
  }),env);
  try {
    assert.equal((await sendStart()).status,200);
    assert.equal((await sendStart()).status,200);
    assert.equal(calls.filter(x=>x.method==='sendWidget').length,1,
      'blocked widgets are retried after a cooldown, not for every practice question');
    const widget=calls.find(x=>x.method==='sendWidget').payload;
    assert.match(widget.caption,/Tezkor maşq/);
    assert.equal(widget.reply_markup.inline_keyboard.length,4);
    assert.match(widget.reply_markup.inline_keyboard[0][0].callback_data,/^a:[a-f0-9]{20}:0$/);
    const native=calls.filter(x=>x.method==='sendMessage');
    assert.equal(native.length,2);
    assert.equal(native[0].payload.reply_markup.inline_keyboard.length,4);
  } finally {
    globalThis.fetch=originalFetch;
    console.warn=originalWarn;
  }
});

test('rich cards preserve literal bilingual text and use ordinary buttons on API rejection',async()=>{
  const card=learningCard('Luğat', ['UZ → AR',{text:'<b>سلام & döst</b>',bold:true}], {
    inline_keyboard:[[{text:'سلام',callback_data:'a:1',style:'primary'}]]
  });
  const richMode={TELEGRAM_RICH_MESSAGES:'1'};
  const calls=[];
  const call=async(env,method,payload)=>{
    calls.push({method,payload});
    if(method==='sendRichMessage')throw new TelegramApiError(method,400,'private answer omitted');
    return {message_id:51};
  };
  const originalWarn=console.warn;
  const warnings=[];
  console.warn=(...args)=>warnings.push(args);
  try {
    assert.deepEqual(await deliverLearningCard({},call,42,card),{message_id:51});
    assert.deepEqual(calls.map(entry=>entry.method),['sendMessage']);
    assert.deepEqual(await deliverLearningCard(richMode,call,42,card),{message_id:51});
  } finally {
    console.warn=originalWarn;
  }
  assert.deepEqual(calls[1],{method:'sendRichMessage',payload:{
    chat_id:42,
    rich_message:{skip_entity_detection:true,blocks:[
      {type:'heading',size:4,text:'Luğat'},
      {type:'paragraph',text:'UZ → AR'},
      {type:'paragraph',text:{type:'bold',text:'<b>سلام & döst</b>'}},
      {type:'buttons',buttons:card.reply_markup.inline_keyboard[0]}
    ]}
  }});
  assert.deepEqual(calls[0],{method:'sendMessage',payload:{
    chat_id:42,text:card.text,entities:card.entities,reply_markup:card.reply_markup
  }});
  assert.deepEqual(calls[2],calls[0]);
  assert.equal(card.text.slice(card.entities[1].offset,card.entities[1].offset+card.entities[1].length),'<b>سلام & döst</b>');
  assert.doesNotMatch(JSON.stringify(warnings),/private answer|سلام|döst/);

  const methods=[];
  await assert.rejects(deliverLearningCard(richMode,async(env,method)=>{
    methods.push(method);
    throw new TelegramApiError(method,429);
  },42,card),/429/);
  assert.deepEqual(methods,['sendRichMessage']);
});

test('Telegram story sessions record a content revision and expire when the revision is missing or stale',async()=>{
  const survey=stories.find(item=>item.id==='survey-decision');
  const currentRevision=await storyRevision(survey);
  assert.match(currentRevision,/^[a-f0-9]{64}$/);
  assert.equal(await storyRevision(survey),currentRevision);
  const modified={...survey,lines:survey.lines.map((line,index)=>index===0
    ?{...line,text:{...line.text,en:'Different opening sentence.'}}:line)};
  assert.notEqual(await storyRevision(modified),currentRevision);

  const state=learner('uz','en',19);
  let stored=null;
  let updates=0;
  const db={
    prepare(sql){
      return {
        bind(...args){
          return {
            async first(){
              if(sql.includes('SELECT story_id'))return {story_id:'library-hours-pilot'};
              if(sql.includes('SELECT s.*, l.state_json')){
                const [id,telegramId,messageId,now]=args;
                if(!stored||stored.id!==id||stored.telegram_id!==telegramId||
                    stored.message_id!==messageId||stored.expires_at<=now)return null;
                return {...stored,state_json:JSON.stringify(state)};
              }
              if(sql.includes('SET selected_index')){
                updates++;
                const [choice,id,telegramId,messageId,revision,now]=args;
                if(!stored||stored.id!==id||stored.telegram_id!==telegramId||
                    stored.message_id!==messageId||stored.story_revision!==revision||
                    stored.expires_at<=now)return null;
                stored.selected_index??=choice;
                return {selected_index:stored.selected_index};
              }
              return null;
            },
            async run(){
              if(sql.includes('INSERT INTO bot_story_sessions')){
                const [id,telegram_id,learner_id,pair,story_id,story_revision,option_order,created_at,expires_at]=args;
                stored={id,telegram_id,learner_id,pair,story_id,story_revision,option_order,
                  selected_index:null,message_id:null,created_at,expires_at};
              } else if(sql.includes('SET message_id=?')){
                const [messageId,id]=args;
                if(stored&&stored.id===id)stored.message_id=messageId;
              }
              return {success:true};
            }
          };
        }
      };
    },
    async batch(statements){
      const results=[];
      for(const statement of statements)results.push(await statement.run());
      return results;
    }
  };
  const calls=[];
  const call=async(env,method,payload)=>{
    calls.push({method,payload});
    return method==='answerCallbackQuery'?true:{message_id:77};
  };
  const env={DB:db};
  await startStory(env,call,'42',{id:'reader'},state,'uz');
  assert.equal(stored.story_id,'survey-decision');
  assert.equal(stored.story_revision,currentRevision);
  assert.equal(stored.message_id,77);

  const tap=(action,id='tap-1')=>storyCallback(env,call,'42',{
    id,data:`story:${stored.id}:${action}`,from:{id:42},message:{message_id:77}
  });
  for(const stale of [null,'previous-story-revision']){
    stored.story_revision=stale;
    const beforeCalls=calls.length;
    assert.equal(await tap('0','tap-stale'),true);
    assert.equal(calls.length,beforeCalls+1);
    assert.equal(calls.at(-1).method,'answerCallbackQuery');
    assert.match(calls.at(-1).payload.text,/Hikoya eskirgan/);
    assert.equal(updates,0);
    assert.equal(stored.selected_index,null);
  }

  stored.story_revision=currentRevision;
  const beforeFresh=calls.length;
  assert.equal(await tap('1','tap-fresh'),true);
  assert.equal(updates,1);
  assert.equal(stored.selected_index,1);
  assert.deepEqual(calls.slice(beforeFresh).map(entry=>entry.method),['answerCallbackQuery','editMessageText']);
});
